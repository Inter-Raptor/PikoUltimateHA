from datetime import datetime
from custom_components.pikoultimateha.engine import Brain, outlook

now=datetime.fromisoformat('2026-12-18T12:00:00+01:00')
rows=[dict(datetime='2026-12-18T02:00:00Z',condition='snowy'),dict(datetime='2026-12-18T14:00:00Z',condition='sunny',temperature=95),dict(datetime='2026-12-18T23:00:00Z',condition='snowy')]
assert outlook(rows,now,'°F')==dict(high=35,sky=['sunny'])
assert outlook(rows[:1],now,'°C',True)['sky']==['snowy']
assert outlook([],now,'°C')['high'] is None
r=dict(action='hello',message='Bonjour',op='eq',target='home',sources=['person'],priority=2)
b=Brain()
assert not b.run([r],{'person':'home'},10)
assert not b.run([r],{'person':'not_home'},11)
assert b.run([r],{'person':'home'},12)
assert not b.run([r],{'person':'home'},30)
b=Brain()
rules=[dict(r,action='sneeze',repeat=10,op='gt',target='3',sources=['a','b'],delay=5),
       dict(r,action='leak',target='on',priority=5,hold=True,sources=['water'])]
v=dict(a='unavailable',b='4',water='off')
assert not b.run(rules,v,0)
assert b.run(rules,v,5)[0]['action']=='sneeze'
assert not b.run(rules,v,604)
v['water']='on'
assert [x['action'] for x in b.run(rules,v,605)]==['leak','sneeze']
assert b.run(rules,v,690)[0]['action']=='leak'
v.update(water='off',b='2')
assert not b.run(rules,v,700)
print('OK')
