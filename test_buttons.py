import unittest
from pathlib import Path
from test_yaml import parse,dump,tile
from standalone.dashboard import dashboard,services

class Controls(unittest.TestCase):
 def test_roundtrip(self):
  d=parse((Path(__file__).parent/'docs/v09/buttons.yaml').read_text(),'dashboard',False)
  self.assertEqual(len(d['elements']),5)
  self.assertIn('cover.close_cover',list(services(d)))
  self.assertEqual(parse(dump(dict(dashboard=d),'dashboard',0),'dashboard',False),d)
 def test_legacy(self):
  for n in (4,5,8,10):
   d=dashboard(dict(layout='right',slots=n,elements=[dict(type='button',target='switch.light',tap='toggle')]*n))
   self.assertEqual(d['elements'][-1]['tap'],'toggle')
 def test_gestures(self):
  a=dict(action='perform-action',perform_action='number.set_value',data=dict(value=1),target=dict(entity_id='number.food'),confirmation=True)
  self.assertEqual(tile(a)['tap_action'],a)
  t=tile(dict(tap_action=a,hold_action=dict(action='none'),double_tap_action=a))
  self.assertEqual(tile(t),t)
 def test_invalid(self):
  for a in [dict(action='perform-action',perform_action='cover.open_cover'),dict(action='conditional',conditions=[],then={},**{'else':{}}),dict(action='navigate',navigation_path='//example.com'),dict(action='perform-action',perform_action='number.set_value',target={'entity_id':'number.food'},data={'value':'1'})]:
   with self.assertRaises(ValueError):tile(a)
