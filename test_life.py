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
  self.assertEqual(state(p,4000*DAY)['wear'],[20]*5+[8])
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
if __name__=='__main__':unittest.main()
