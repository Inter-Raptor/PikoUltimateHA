import unittest
from test_yaml import fixture,parse,dump
from standalone.engine import Pet,normalize
from standalone.progression import state,change,GIFTS,DAY

class Life(unittest.TestCase):
 def test_growth(self):
  p=Pet(fixture(),0)
  for t in (0,69,70,100,364,365,3640,3650,10000):
   s=state(p,t*DAY)
   self.assertEqual(s["stage"],min(t//70,52))
   self.assertEqual(s["age"],min(t,3650))
 def test_freeze(self):
  p=Pet(fixture(),0);state(p,DAY*100);p.cfg['growth']=False
  self.assertEqual(state(p,DAY*300)['age'],100)
  p.cfg['fixed_age']=3600
  self.assertEqual(state(p,DAY*301)['age'],3600)
  p.cfg['growth']=True
  self.assertEqual(state(p,DAY*302)['age'],101)
 def test_gifts(self):
  p=Pet(normalize({'gift_speed':10}),0)
  self.assertEqual(state(p,9*DAY)['pending'],1)
  self.assertEqual(state(p,10*DAY)['pending'],2)
  with self.assertRaises(ValueError):change(p,10*DAY,0,20,0,'wear')
  for j,(_,s,i) in enumerate(GIFTS):
   change(p,3650*DAY,s,i,j,'put')
   with self.assertRaises(ValueError):change(p,3650*DAY,s,i,j,'store')
  self.assertEqual(state(p,3650*DAY)['pending'],0)
  p=Pet(p.cfg,4000*DAY,p.d)
  self.assertEqual(state(p,4000*DAY)['wear'],[20]*5+[8,20,12,20])
 def test_level(self):
  p=Pet(normalize({}),0)
  for k in ['wash','wash','play','food']:p.care(k,1)
  self.assertEqual(state(p,2)['level'],2)
 def test_migration(self):
  p=Pet(fixture(),0);del p.d['life'];p.d['levels']['food']=33
  p=Pet(p.cfg,500,p.d)
  self.assertEqual(p.d['levels']['food'],33)
  self.assertEqual(state(p,500)['age'],0)
 def test_yaml(self):
  cfg=normalize(dict(language='es',fixed_age=144,growth=False,gift_speed=10))
  self.assertEqual(parse(dump(cfg,'full',0),'full',False),cfg)
 def test_free(self):
  p=Pet(normalize({}),0)
  change(p,0,5,1,0,'put')
  p.cfg["unlock_all"]=True
  for s,n in enumerate([20]*5+[8,20,12,20]):
   for i in range(n+1):change(p,0,s,i,1,'wear')
   with self.assertRaises(ValueError):change(p,0,s,n+1,1,'wear')
  p=Pet(p.cfg,31*DAY,p.d)
  self.assertEqual(state(p,31*DAY)["pending"],0)
  self.assertEqual(state(p,31*DAY)["plants"][-1],30)
  p.cfg["unlock_all"]=False
  x=state(p,31*DAY)
  self.assertEqual(x["wear"],[0]*5+[1,1,1,0])
  self.assertEqual(x["opened"],1)
  self.assertGreater(x["pending"],1)
  with self.assertRaises(ValueError):change(p,31*DAY,5,8,1,'wear')
  p.cfg["unlock_all"]=True
  self.assertEqual(state(p,31*DAY)["wear"],[20]*5+[8,20,12,20])
  self.assertEqual(parse(dump(p.cfg,'full',0),'full',False),p.cfg)
 def test_090(self):
  from standalone.progression import PREVIOUS
  p=Pet(normalize({}),0)
  v=p.d["life"];v.pop("claimed");v.pop("plants")
  v.update(opened=105,wear=[20]*5+[8])
  x=state(p,365*DAY)
  self.assertEqual(x["claimed"],list(map(list,PREVIOUS)))
  self.assertEqual(x["pending"],49)
  self.assertEqual(x["wear"],[20]*5+[8,1,1,0])
if __name__=='__main__':unittest.main()
