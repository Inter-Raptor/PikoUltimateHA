"""State transitions. Only confirmed cycle state survives loss of observations."""
from datetime import datetime, timedelta
import math
import re

OPS = 'eq ne gt ge lt le range outside in contains available unavailable'.split()
EDGES = 'enter leave from_to changed rising falling first last cycle_start cycle_end'.split()
TRIGGERS = ['state','cycle_active',*EDGES]

def available(x):
    return x not in (None,'','unknown','unavailable')

def number(x):
    try:
        v=float(x)
        if math.isfinite(v):return v
    except (ValueError,TypeError,OverflowError):pass
    return None

def matches(v,c):
    op=c['op']
    if op=='available':return available(v)
    if op=='unavailable':return not available(v)
    if not available(v):return None
    a=str(c['target'])
    if op=='eq':return v==a
    if op=='ne':return v!=a
    if op=='in':return v in [s.strip() for s in a.split(',')]
    if op=='contains':return a.casefold() in str(v).casefold()
    x=number(v)
    if x is None:return None
    a=float(a)
    b=float(c.get('upper',0))
    return dict(gt=x>a,lt=x<a,ge=x>=a,le=x<=a,range=a<=x<=b,outside=x<a or x>b)[op]

def condition(c):
    op=c['op']
    a=str(c.get('target','')).strip()
    b=number(c.get('upper',0))
    if op in ('available','unavailable'):a='*'
    if (op not in OPS or not a or len(a)>255 or b is None or
        op in ('gt','lt','ge','le','range','outside') and number(a) is None or
        op in ('range','outside') and float(a)>b):
        raise ValueError('Condition invalide')
    return dict(op=op,target=a,upper=b)

def validate(r):
    a=r.get('advanced',{})
    if not isinstance(a,dict) or set(a)-set('trigger group count before start_w stop_w start_s stop_s cooldown messages variants mixed start end days date sun person wake mute_sleep presence color duration snooze interrupt resume queue debug'.split()):
        raise ValueError('Options avancées invalides')
    for key,opts in [('trigger',TRIGGERS),('group',['groups','any','all','none','count']),('sun',['','day','night'])]:
        if key in a and a[key] not in opts:raise ValueError(key)
    for k in 'mixed wake mute_sleep duration interrupt resume queue debug'.split():
        if k in a and type(a[k])!=bool:raise ValueError(k)
    for k,lo,hi in [('count',1,30),('start_s',0,86400),('stop_s',0,86400),('snooze',1,86400),('cooldown',0,604800)]:
        if k in a and (type(a[k])!=int or not lo<=a[k]<=hi):raise ValueError(k)
    for k in 'before start end date person presence color'.split():
        if not isinstance(a.get(k,''),str) or len(a.get(k,''))>120:raise ValueError(k)
    for k in ('start','end'):
        if a.get(k) and not re.fullmatch(r'([01]\d|2[0-3]):[0-5]\d',a[k]):raise ValueError(k)
    if a.get('date'):datetime.strptime('2000-'+a['date'],'%Y-%m-%d')
    if 'days' in a and (not isinstance(a['days'],list) or not all(type(d)==int and 0<=d<=6 for d in a['days'])):raise ValueError('days')
    if a.get('presence') and not re.fullmatch(r'[a-z0-9_]+\.[a-z0-9_]+',a['presence']):raise ValueError('presence')
    if a.get('color') and not re.fullmatch('#[0-9a-fA-F]{6}',a['color']):raise ValueError('color')
    trig=a.get('trigger','state')
    if a.get('mixed') and len(r['choices'])>1 and 'sleep' in r['choices']:raise ValueError('sleep')
    if trig.startswith('cycle'):
        if len(r['sources'])!=1 or any(number(a.get(k)) is None for k in ('start_w','stop_w')) or float(a['start_w'])<=float(a['stop_w']):raise ValueError('Cycle · W')
    if trig=='from_to' and not a.get('before'):raise ValueError('A → B')
    if trig in ('rising','falling') and number(r['target']) is None:raise ValueError('Seuil')
    if a.get('group')=='count' and a.get('count',1)>len(r['sources']):raise ValueError('count')
    if trig in EDGES:
        r.update(mode='once',repeat=0,gain_mode='instant')
    variants=a.get('variants',{})
    if not isinstance(variants,dict) or set(variants)-set(r['choices']):raise ValueError('variants')
    for v in [a,*variants.values()]:
        if not isinstance(v,dict) or (v is not a and set(v)-{'amount','messages'}):raise ValueError('variants')
        if 'amount' in v and (type(v['amount'])!=int or abs(v['amount'])>100):raise ValueError('amount')
        lines=v.get('messages',[])
        if not isinstance(lines,list) or len(lines)>25 or any(not isinstance(x,str) or len(x)>120 for x in lines):raise ValueError('messages')

def schedule(a,now,values):
    start,end=a.get('start') or '00:00',a.get('end') or '24:00'
    if not any(a.get(k) for k in ('start','end','date','sun','days')):return True
    hm=now.strftime('%H:%M')
    if start<end and not start<=hm<end:return False
    if start>end:
        if end<=hm<start:return False
        if hm<end:now-=timedelta(days=1)
    if a.get('days') and now.weekday() not in a['days']:return False
    if a.get('date') and now.strftime('%m-%d')!=a['date']:return False
    return not a.get('sun') or values.get('sun.sun')==('above_horizon' if a['sun']=='day' else 'below_horizon')

def cycle(a,m,x,t):
    running=m.get('running',False)
    w=number(x)
    if w is None or not (w<=float(a['stop_w']) if running else w>=float(a['start_w'])):
        m.pop('since',None)
        return None if w is None else ''
    delay=a.get('stop_s',300) if running else a.get('start_s',120)
    if t-m.setdefault('since',t)<delay:return ''
    m.pop('since',None)
    m['running']=not running
    return 'cycle_end' if running else 'cycle_start'

def evaluate(r,m,values,old,t,now):
    a=r.get('advanced',{})
    kind=a.get('trigger','state')
    src=r['sources']
    key=src[0]
    x,y=values.get(key),old.get(key)
    tests={k:matches(values.get(k),r['conditions'][k]) for k in src}
    hits=[k for k in src if tests[k]]
    known=None not in tests.values()
    policy=a.get('group','groups')
    if kind.startswith('cycle'):
        edge=cycle(a,m,x,t)
        ok=None if edge is None else m.get('running',False) if kind=='cycle_active' else kind==edge
    elif kind in ('first','last'):
        prev=[matches(old.get(k),r['conditions'][k]) for k in src]
        valid=known and None not in prev and all(available(old.get(k)) and available(values.get(k)) for k in src)
        ok=valid and ((not any(prev) and bool(hits)) if kind=='first' else (any(prev) and not hits))
        key=next((k for k in src if values.get(k)!=old.get(k)),key)
    elif kind in EDGES:
        target=r['target']
        ok=available(x) and available(y) and x!=y
        if ok:
            if kind=='enter':ok=x==target
            elif kind=='leave':ok=y==target
            elif kind=='from_to':ok=y==a['before'] and x==target
            elif kind in ('rising','falling'):
                u,v=number(y),number(x)
                ok=u is not None and v is not None and (u<float(target)<=v if kind=='rising' else u>float(target)>=v)
            ok=ok and all(tests[k] for k in src[1:])
    else:
        if policy=='groups':
            group=next((g for g in r['groups'] if all(tests[k] for k in g)),[])
            ok=True if group else False if all(any(tests[k] is False for k in g) for g in r['groups']) else None
            hits=group
        elif policy=='any':ok=True if hits else False if known else None
        elif policy=='all':ok=False if False in tests.values() else True if known else None
        elif policy=='none':ok=False if hits else True if known else None
        else:ok=len(hits)==a.get('count',1) if known else None
        key=next((k for k in hits if old.get(k)!=values.get(k)),(hits or [key])[0])
    if not schedule(a,now,values):ok=False
    return ok,key,kind

def render(template,src,value,units,meta,pet,now,t,m,a):
    seconds=int(t-m['start'])
    name=meta.get(src,src)
    fields={'valeur':value,'unité':units.get(src) or '', 'animal':pet.cfg['name'],'nom':name,
            'heure':now.strftime('%H:%M'),'durée':duration(seconds),'ancienne_valeur':m.get('old') or '',
            'personne':a.get('person') or name,'zone':meta.get('zone:'+str(value),value)}
    return re.sub(r'\{([^{}]+)\}',lambda x:str(fields.get(x[1],x[0])),template)[:240]

def duration(n):
    return f'{n//3600} h {n%3600//60} min' if n>=3600 else f'{n//60} min' if n>=60 else f'{n} s'
