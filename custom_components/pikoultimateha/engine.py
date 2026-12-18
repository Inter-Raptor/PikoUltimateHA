from datetime import datetime, timedelta

def degrees(value, unit):
    try:
        n = float(value)
        return round((n-32)*5/9 if unit in ('°F','F') else n,1)
    except (TypeError, ValueError):
        return None

def outlook(rows, now, unit, daily=False):
    temperatures, conditions = [], []
    for row in rows:
        try:
            dt = datetime.fromisoformat(row['datetime'])
            if dt.tzinfo:
                dt = dt.astimezone(now.tzinfo)
            else:
                dt = dt.replace(tzinfo=now.tzinfo)
            if dt.date()!=now.date() or (not daily and dt+timedelta(hours=1)<=now):
                continue
        except (ValueError,TypeError,KeyError):
            continue
        temp = degrees(row.get('temperature'),unit)
        if temp is not None:
            temperatures.append(temp)
        if row.get('condition'):
            conditions.append(row['condition'])
    return dict(high=max(temperatures,default=None), sky=list(dict.fromkeys(conditions)))

def matches(v,r):
    if v in (None,'unknown','unavailable',''):
        return None
    if r['op']=='eq':
        return v==r['target']
    try:
        x=float(v)
        a=float(r['target'])
        return {'gt': x>a,'lt':x<a,'range':a<=x<=float(r.get('upper',0))}[r['op']]
    except (ValueError,TypeError):
        return None

class Brain:
    def __init__(self):
        self.memory={}
        self.log=[]

    def run(self, rules, values, now):
        active=[]
        for i,r in enumerate(rules):
            pairs=[(k,matches(values.get(k),r)) for k in r['sources']]
            hits=[k for k,b in pairs if b]
            mem=self.memory.setdefault(i,dict(start=None,last=None,ready=False))
            if not hits or (r.get('all') and len(hits)!=len(pairs)):
                if all(b is not None for k,b in pairs):
                    mem.update(start=None,last=None,ready=True)
                else:
                    mem.update(start=None,ready=False)
                continue
            if mem['start'] is None:
                mem['start']=now
            if now-mem['start']<r.get('delay',0):
                continue
            if r['action']=='hello' and not mem['ready']:
                continue
            period=r.get('repeat',0)*60
            if mem['last'] is None or (period and now-mem['last']>=period):
                mem['last']=now
                text=r['message'].replace('{valeur}',str(values[hits[0]]))
                self.log.insert(0,dict(at=now,action=r['action'],text=text))
                del self.log[20:]
            if r.get('hold') or now-mem['last']<r.get('seconds',12):
                active.append(dict(priority=r['priority'],at=mem['last'],action=r['action'],
                    text=r['message'].replace('{valeur}',str(values[hits[0]]))))
        return sorted(active,key=lambda a:(a['priority'],a['at']),reverse=True)
