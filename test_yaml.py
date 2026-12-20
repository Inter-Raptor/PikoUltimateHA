import os,sys,types,json,unittest
from pathlib import Path
m=types.ModuleType('standalone');m.__path__=[str(Path(__file__).parent/'custom_components/pikoultimateha')];sys.modules['standalone']=m
from standalone.yaml_io import parse,dump,convert
from standalone.engine import normalize
from standalone.dashboard import tile
fridge="""label: Frigo
animations: [pizza, burger, sandwich]
message: Bon appétit
mode: hold
amount: 10
groups:
  - - entity: binary_sensor.frigo
      target: on
"""
def fixture():
 return normalize(dict(rules=[parse(fridge,"rule",False),parse("message: PC chaud\ngroups: [[{entity: sensor.pc, op: gt, target: 39}]]","rule",True)],dashboard=dict(layout='right',slots=4,elements=[dict(type='gauge',name='Maison',entity='sensor.maison',min=0,max=5000,tap='navigate',path='/energy',hold='more-info'),dict(type='toggle',name='Salon',icon='mdi:lightbulb',entity='light.salon',tap='toggle')])))
class Yaml(unittest.TestCase):
 def test_roundtrip(self):
  cfg=fixture()
  self.assertEqual(cfg,parse(dump(cfg,'full',0),'full',False))
  self.assertEqual(cfg['rules'][0]['conditions']['binary_sensor.frigo']['target'],'on')
 def test_sections(self):
  c=fixture()
  for s,x in [('dashboard',c['dashboard']),('element',c['dashboard']['elements'][0]),('rule',c['rules'][0]),('alerts',c['rules'][1:]),('reactions',c['rules'][:1])]:
   self.assertEqual(x,parse(dump(c,s,0),s,False))
 def test_bad(self):
  for bad in ['name: Test\nname: Bis','name: !include foo','animal: &a [*a]','x: 4','show: nope','name: [']:
   with self.assertRaises(ValueError):parse(bad,'animal',False)
 def test_unsafe(self):
  for bad in ['//example.org','https://example.org','/\\evil','javascript:alert(1)']:
   with self.assertRaises(ValueError):tile(dict(type='button',path=bad,tap='navigate'))
 def test_migration(self):
  self.assertEqual(normalize({})['dashboard']['layout'],'off')
 def test_duplicate(self):
  c=fixture();c['rules']*=2
  with self.assertRaises(ValueError):parse(dump(c,'full',0),'full',False)
if __name__=='__main__':unittest.main()
