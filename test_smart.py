import unittest
from datetime import datetime
from test_yaml import parse,dump
from standalone.engine import Pet,normalize,NEEDS,matches

def rule(action="coffee",**kw):
    d=dict(action=action,message="{ancienne_valeur} → {valeur}",target="on",op="eq",sources=["sensor.a"],seconds=5)
    d.update(kw)
    return d

def make(*rules):
    return Pet(normalize(dict(auto=False,rates=dict.fromkeys(NEEDS,0),rules=list(rules))),0)

def run(p,t,x="on",y="off",**kw):
    return p.run({"sensor.a":x,"sensor.b":y},{"sensor.a":"W"},t,**kw)

class Smart(unittest.TestCase):
 def test_ops(self):
    for op,k,v in [('ge','5','5'),('le','5','5'),('outside','5','4'),('ne','none','usb'),('contains','us','USB'),('in','ac, usb','usb'),('available','*','on')]:
        c=dict(op=op,target=k,upper=8)
        self.assertTrue(matches(v,c))
        for bad in ['unknown','unavailable',None]:self.assertFalse(matches(bad,c))
    self.assertTrue(matches('unknown',dict(op='unavailable')))
 def test_events(self):
    for key,x,y,z in [('enter','off','on','on'),('leave','on','off','on'),('from_to','off','on','on'),('changed','a','b','*'),('rising','3','4','4'),('falling','6','4','4')]:
        p=make(rule(target=z,advanced={'trigger':key,'before':x}))
        self.assertFalse(run(p,0,x));self.assertTrue(run(p,1,y))
        self.assertEqual(run(p,3,y)[0]['text'],x+' → '+y)
        self.assertFalse(run(p,6,y))
        self.assertFalse(run(p,7,y))
        self.assertFalse(run(p,20,'unknown'));self.assertFalse(run(p,21,y))
        p=Pet(p.cfg,22,p.d)
        self.assertFalse(run(p,23,y))
 def test_groups(self):
    for trigger,index in [('first',1),('last',4)]:
        p=make(rule(advanced=dict(trigger=trigger),sources=['sensor.a','sensor.b']))
        for i,(a,b) in enumerate([('off','off'),('on','off'),('on','on'),('off','on'),('off','off'),('unknown','off'),('on','off')]):
            self.assertEqual(bool(run(p,i*6,a,b)),i==index)
 def test_aggregate(self):
    for gp,expected in [('all',[2]),('any',[1,2]),('none',[0]),('count',[1])]:
        p=make(rule(mode='hold',advanced=dict(group=gp,count=1),sources=['sensor.a','sensor.b']))
        self.assertEqual([i for i in range(3) if run(p,i,'on' if i else 'off','on' if i==2 else 'off')],expected)
 def test_delay(self):
    p=make(rule('info',mode='hold',delay=60))
    for t,x,y in [(0,'on',0),(30,'off',0),(55,'on',0),(114,'on',0),(115,'on',1),(116,'off',0)]:self.assertEqual(len(run(p,t,x)),y)
 def test_cooldown(self):
    p=make(rule(advanced=dict(cooldown=300)))
    for t in (0,60,180,360):
        self.assertEqual(bool(run(p,t)),t in (0,360));run(p,t+1,'off')
 def test_cycle(self):
    p=make(rule(advanced=dict(trigger='cycle_end',start_w=20,stop_w=5,start_s=120,stop_s=300)))
    for t,v in [(0,0),(500,0),(501,40),(600,0),(901,50),(1021,40),(1100,2),(1350,40),(1400,0)]:
        self.assertFalse(run(p,t,str(v)))
    p=Pet(p.cfg,1550,p.d)
    for t,x in [(1551,'0'),(1800,'unavailable'),(1950,'0'),(2249,'0')]:self.assertFalse(run(p,t,x))
    self.assertTrue(run(p,2250,'0'))
    self.assertFalse(run(p,3000,'0'))
 def test_running(self):
    for kind in ['cycle_start','cycle_active']:
        p=make(rule(mode='hold',advanced=dict(trigger=kind,start_w=20,stop_w=5,start_s=2,stop_s=3)))
        self.assertFalse(run(p,0,'30'));self.assertTrue(run(p,2,'30'))
        self.assertEqual(bool(run(p,8,'1')),kind=='cycle_active')
        self.assertFalse(run(p,11,'1'))
 def test_mixed(self):
    p=make(rule('milk',choices=['milk','sandwich'],advanced=dict(mixed=True,variants={'sandwich':dict(amount=3,messages=['miam']),'milk':dict(amount=5,messages=['glou'])})))
    a=run(p,0)[0];run(p,2,'off');b=run(p,3)[0]
    self.assertNotEqual(a['action'],b['action'])
    self.assertEqual({a['text'],b['text']},{'miam','glou'})
    self.assertEqual((p.d['levels']['food'],p.d['levels']['water']),(83,85))
    self.assertEqual(parse(dump(p.cfg,'full',0),'full',False),p.cfg)
 def test_words(self):
    p=make(rule(message='A',mode='hold',advanced=dict(messages=['B'])))
    a=run(p,1)[0];self.assertEqual(run(p,200)[0],a)
    run(p,201,'off');self.assertNotEqual(run(p,202)[0]['text'],a['text'])
    self.assertEqual(run(make(rule(message='')),1)[0]['text'],'')
 def test_overnight(self):
    p=make(rule(mode='hold',advanced=dict(days=[0],date='01-01',start='22:00',end='06:00')))
    for t,day,h,ok in [(0,1,21,0),(1,1,23,1),(2,2,4,1),(3,2,6,0)]:
        self.assertEqual(len(run(p,t,now=datetime(2024,1,day,h))),ok)
 def test_alert(self):
    p=make(rule('info',mode='hold',advanced=dict(snooze=20,duration=True)))
    e=run(p,0)[0]
    self.assertTrue(p.dismiss(e['rule_id'],0,1,True))
    self.assertFalse(run(p,20));self.assertIn('21 s',run(p,21)[0]['text'])
    self.assertTrue(p.dismiss(e['rule_id'],21,22,False))
    self.assertFalse(run(p,26));run(p,30,'off');self.assertTrue(run(p,31))
 def test_sleep(self):
    p=make(rule('pizza',advanced=dict(mute_sleep=True)),rule('sleep',mode='hold',advanced=dict(wake=True),amount=12,gain_mode='hour',sources=['sensor.a','sensor.b'],all=True),rule('info',mode='hold'))
    self.assertEqual([x['action'] for x in run(p,0,'on','on')],['info','sleep'])
    self.assertIn('clock',[x['action'] for x in run(p,1800)])
    self.assertAlmostEqual(p.d['levels']['rest'],86)
 def test_resume(self):
    p=make(rule('wash',mode='hold',sources=['sensor.b']),rule('coffee',mode='hold',amount=5))
    run(p,0);run(p,1,'on','on');self.assertEqual(run(p,2)[0]['action'],'coffee')
    self.assertEqual(p.d['levels']['water'],85)
 def test_queue(self):
    p=make(rule('wash',mode='hold',sources=['sensor.b']),rule('coffee',advanced=dict(queue=True,debug=True)))
    run(p,0,'on','on')
    self.assertEqual(run(p,10)[0]['action'],'coffee')
    self.assertEqual(p.d['technical'][-1]['reason'],'priority')
 def test_presence(self):
    p=make(rule('info',advanced=dict(presence='sensor.b')))
    run(p,0);self.assertFalse(run(p,10))
    self.assertTrue(run(p,20,'on','on'))
 def test_dynamic(self):
    p=make(rule(message='{personne} {animal} {nom} {zone} {valeur}{unité} {heure} {durée} {ancienne_valeur}',advanced=dict(person='Lou',trigger='enter')))
    run(p,1,'off')
    self.assertEqual(run(p,2,meta={'sensor.a':'Prise','zone:on':'Maison'},now=datetime(2026,1,1,13,35))[0]['text'],'Lou Puiko Prise Maison onW 13:35 0 s off')
 def test_sun(self):
    p=make(rule(advanced=dict(sun='night')))
    self.assertFalse(run(p,1))
    self.assertTrue(p.run({'sensor.a':'on','sun.sun':'below_horizon'},{},2))
 def test_no_false_cycle(self):
    p=make(rule(advanced=dict(trigger='cycle_end',start_w=20,stop_w=5,start_s=10,stop_s=0)))
    for t,v in enumerate(['30','unknown','1','unavailable','1']):self.assertFalse(run(p,t,v))
 def test_invalid(self):
    for a in [dict(trigger='cycle_end',start_w=10,stop_w=11),dict(trigger='from_to'),dict(cooldown=-2),dict(start='25:00'),dict(messages='abc'),dict(days=[7]),dict(variants={'burger':{}})]:
        with self.assertRaises(ValueError):make(rule(advanced=a))
 def test_no_interrupt(self):
    p=make(rule('dance',sources=['sensor.b'],advanced=dict(interrupt=False,queue=True)),rule('milk',seconds=4))
    run(p,0)
    self.assertEqual(run(p,2,'on','on')[0]['action'],'milk')
    self.assertEqual(run(p,4,'on','on')[0]['action'],'dance')
 def test_guide_examples(self):
    import re
    from pathlib import Path
    guide=(Path(__file__).parent/'docs/v09/RULES.md').read_text()
    blocks=re.findall(r"```yaml\n(.*?)```",guide,re.S)
    self.assertEqual(len(blocks),2)
    for i,b in enumerate(blocks):
        r=parse(b,'rule',bool(i))
        cfg=normalize(dict(rules=[r]))
        self.assertEqual(parse(dump(cfg,'full',0),'full',False),cfg)
