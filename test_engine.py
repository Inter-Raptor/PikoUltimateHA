"""Lancer avec python test_engine.py, sans dépendance externe."""

import sys
import unittest
from datetime import datetime
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent / "custom_components/pikoultimateha"))
from engine import NEEDS, Pet, normalize, outlook


def states(**values):
    return {"sensor." + k: v for k, v in values.items()}


def pet(**kw):
    r = {
        "sources": ["sensor.a", "sensor.b"],
        "action": "coffee",
        "message": "PC {valeur} {unité}",
        "op": "range",
        "target": "75",
        "upper": 95,
        "amount": 10,
    }
    r.update(kw)
    return Pet(
        normalize({"rules": [r], "auto": False, "rates": dict.fromkeys(NEEDS, 0)}), 0
    )


class Test(unittest.TestCase):
    def test_fridge(self):
        p = pet(action="pizza", choices=["pizza","sandwich"], mode="hold")
        run = lambda t,v="80": p.run(states(a=v,b="0"),{},t)
        first = run(0)[0]["action"]
        self.assertIn(first,["pizza","sandwich"])
        self.assertEqual(run(60)[0]["action"],first)
        self.assertEqual(p.d["levels"]["food"],90)
        self.assertFalse(run(62,"0"))
        self.assertNotEqual(run(65)[0]["action"],first)
        self.assertEqual(p.d["levels"]["food"],100)

    def test_reboot_reminder(self):
        p = pet(action="pizza",choices=["pizza","sandwich","soup"],mode="repeat",repeat=1,seconds=5)
        v = states(a="80",b="0")
        first = p.run(v,{},0)[0]["action"]
        p = Pet(normalize(p.cfg),10,p.d)
        self.assertFalse(p.run(v,{},12))
        self.assertEqual(p.run(v,{},60)[0]["action"],first)
        self.assertEqual(p.d["levels"]["food"],90)

    def test_disconnected(self):
        p = pet(action="pizza",choices=["pizza","sandwich"],mode="hold")
        v = states(a="80",b="0")
        first = p.run(v,{},0)[0]["action"]
        self.assertFalse(p.run({}, {},2))
        self.assertEqual(p.run(v,{},5)[0]["action"],first)
        self.assertEqual(p.d["levels"]["food"],90)

    def test_bad_choices(self):
        for choices in [[], ["pizza","milk"], ["pizza","pizza"],["soup"],["pizza","info"]]:
            with self.assertRaises(ValueError):
                pet(action="pizza",choices=choices)

    def test_multiple_per_minute(self):
        p=pet(action="bath",choices=["bath","wash"],amount=2,gain_mode="minute")
        v=states(a="80",b="80")
        first=p.run(v,{},0)[0]["action"]
        self.assertEqual(first,p.run(v,{},90)[0]["action"])
        self.assertEqual(p.d["levels"]["wash"],83)


    def test_repeat(self):
        p = pet(mode="repeat", repeat=60, seconds=10)

        def run(t, v="75"):
            return p.run(states(a=v, b="0"), states(a="°C"), t)

        self.assertEqual(run(0)[0]["text"], "PC 75 °C")
        self.assertEqual(run(9, "95")[0]["text"], "PC 95 °C")
        self.assertFalse(run(10))
        self.assertFalse(run(3599))
        self.assertTrue(run(3600))
        self.assertEqual(p.d["levels"]["water"], 90)
        self.assertFalse(run(3601, "96"))
        self.assertTrue(run(3602))
        self.assertEqual(p.d["levels"]["water"], 100)

    def test_delay(self):
        p = pet(all=True, mode="hold", delay=4)
        self.assertFalse(p.run(states(a="80"), {}, 0))
        for t in (1, 4):
            self.assertFalse(p.run(states(a="80", b="88"), {}, t))
        self.assertTrue(p.run(states(a="80", b="81"), {}, 5))
        self.assertFalse(p.run(states(a="unknown", b="81"), {}, 6))
        self.assertTrue(p.run(states(a="80", b="81"), {}, 70))
        self.assertEqual(p.d["levels"]["water"], 90)

    def test_sleep(self):
        p = Pet(normalize({"auto": False}), 0)
        p.d["levels"]["rest"] = 5
        p.care("rest", 0)
        with self.assertRaises(ValueError):
            p.care("food", 2)
        p = Pet(p.cfg, 1800, p.d)
        self.assertEqual(p.run({}, {}, 1800)[0]["action"], "sleep")
        self.assertEqual(p.d["levels"]["rest"], 25)
        self.assertFalse(p.run({}, {}, 7200))
        self.assertAlmostEqual(p.d["levels"]["rest"], 41)
        self.assertEqual(p.d["levels"]["water"], 70)

    def test_manual_wake(self):
        p = pet()
        p.care("rest", 0)
        p.care("rest", 900)
        p.advance(3600)
        self.assertEqual(p.d["levels"]["rest"], 90)

    def test_autonomy(self):
        p = Pet(normalize({}), 0)
        p.advance(86400 * 3)
        self.assertTrue(all(35 <= x <= 100 for x in p.d["levels"].values()))
        for k in NEEDS:
            if k != "rest":
                for _ in range(10):
                    p.care(k, 86400 * 3)
                self.assertEqual(p.d["levels"][k], 100)

    def test_hello(self):
        p = pet(action="hello", target="home", op="eq", sources=["sensor.a"])
        for t, v in enumerate(["home", "unavailable", "home", "not_home"]):
            self.assertFalse(p.run(states(a=v), {}, t))
        self.assertTrue(p.run(states(a="home"), {}, 4))

    def test_negative(self):
        p = pet(need="wash", amount=-90)
        p.run(states(b="80"), {}, 5)
        self.assertEqual(p.d["levels"]["wash"], 0)

    def test_weather(self):
        now = datetime.fromisoformat("2026-12-18T12:00:00+01:00")
        rows = [
            {"datetime": "2026-12-18T02:00:00Z", "condition": "snowy"},
            {
                "datetime": "2026-12-18T14:00:00Z",
                "condition": "sunny",
                "temperature": 95,
            },
            {"datetime": "2026-12-18T23:00:00Z", "condition": "snowy"},
        ]
        self.assertEqual(outlook(rows, now, "°F"), {"high": 35, "sky": ["sunny"]})
        self.assertEqual(outlook(rows[:1], now, "°C", True)["sky"], ["snowy"])

    def test_validation(self):
        for bad in [
            {"target": 105},
            {"mode": "repeat", "repeat": 1, "seconds": 61},
            {"sources": []},
            {"amount": 101},
            {"target": "NaN"},
        ]:
            with self.assertRaises(ValueError):
                pet(**bad)

    def test_priority(self):
        p = pet(priority=5)
        p.care("food", 6)
        self.assertEqual(p.run(states(b="80"), {}, 7)[0]["action"], "coffee")


class TestMessages(unittest.TestCase):
    def test_fifo(self):
        from engine import Messages
        m=Messages()
        m.add("A","💻",8,0)
        m.add("B","🎵",2,1)
        self.assertEqual(m.current(1,False)["text"],"A")
        self.assertIsNone(m.current(3,True))
        self.assertEqual(m.current(40,False)["text"],"A")
        self.assertEqual(m.current(45,False)["text"],"B")
        self.assertIsNone(m.current(47,False))

    def test_limit(self):
        from engine import Messages
        m=Messages()
        for i in range(20):
            m.add(str(i),"💻",1,0)
        with self.assertRaises(ValueError):
            m.add("extra","🎵",2,1)

    def test_default(self):
        self.assertEqual(normalize({})["message_seconds"],12)
        with self.assertRaises(ValueError):
            normalize({"message_seconds":0})

class Multi(unittest.TestCase):
    def make(self,require_all=False):
        rules={
          'sensor.a':dict(op='gt',target='800'),
          'sensor.b':dict(op='eq',target='on'),
          'sensor.c':dict(op='eq',target='brewing'),
          'sensor.d':dict(op='range',target='70',upper=95)}
        return pet(sources=list(rules),conditions=rules,all=require_all,mode='hold')
    def test_any(self):
        p=self.make()
        for i,v in enumerate([('801','off','idle','0'),('0','on','idle','0'),('0','off','brewing','0'),('0','off','idle','95')]):
            self.assertTrue(p.run(states(**dict(zip('abcd',v))),{},i))
        self.assertEqual(p.d['levels']['water'],90)
        self.assertFalse(p.run(states(a='0',b='off',c='idle',d='96'),{},5))
        self.assertTrue(p.run(states(a='0',b='on',c='idle',d='96'),{},6))
        self.assertEqual(p.d['levels']['water'],100)
    def test_all(self):
        p=self.make(True)
        self.assertFalse(p.run(states(a='900',b='on',c='idle',d='80'),{},1))
        self.assertTrue(p.run(states(a='900',b='on',c='brewing',d='80'),{},2))
    def test_old(self):
        p=pet()
        self.assertEqual(p.cfg['rules'][0]['conditions']['sensor.b']['upper'],95)
        self.assertEqual(p.cfg,normalize(p.cfg))
    def test_bad_range(self):
        with self.assertRaises(ValueError):
            pet(conditions={'sensor.b':dict(op='range',target=100,upper=2)})

class GroupPriority(unittest.TestCase):
    def make_coffee(self):
        names=['sensor.plug','light.kitchen','sensor.kettle','binary_sensor.door']
        cond={k:dict(op=o,target=v) for k,(o,v) in zip(names,[('gt','20'),('eq','on'),('gt','400'),('eq','on')])}
        return pet(sources=names,groups=[names[:2],names[2:]],conditions=cond,mode='hold')

    def test_all_combinations(self):
        from itertools import product
        for a,b,c,d in product([False,True],repeat=4):
            p=self.make_coffee()
            v=dict(zip(p.cfg['rules'][0]['sources'],['21' if a else '20','on' if b else 'off','401' if c else '400','on' if d else 'off']))
            fired=p.run(v,{},5)
            self.assertEqual(bool(fired),(a and b) or (c and d))
            self.assertEqual(p.d['levels']['water'],90 if fired else 80)
            if fired:self.assertEqual(fired[0]['text'],'PC 21 ' if a and b else 'PC 401 ')

    def test_independent_lanes(self):
        rules=[]
        for i,action in enumerate(['coffee','info','food','info']):
            rules.append(dict(action=action,message=str(i),op='eq',target='on',mode='hold',
                 sources=['sensor.a'],priority=1 if i<2 else 5,amount=10))
        p=Pet(normalize(dict(rules=rules,rates=dict.fromkeys(NEEDS,0))),0)
        self.assertEqual({e['text'] for e in p.run(states(a='on'),{},1)}, {'0','1'})
        self.assertEqual(p.d['levels']['food'],80)
        self.assertEqual(p.d['levels']['water'],90)
        p.cfg['rules'].reverse()
        self.assertEqual({e['text'] for e in p.run(states(a='on'),{},2)}, {'2','3'})
        self.assertEqual(p.d['levels']['food'],80)
        self.assertEqual(p.d['levels']['water'],90)

    def test_invalid_group(self):
        with self.assertRaises(ValueError):
            pet(groups=[['sensor.a'],[]])

class Progressive(unittest.TestCase):
    def make(self,**changes):
        settings=dict(action='wash',gain_mode='minute',amount=2,op='eq',target='on')
        settings.update(changes)
        p=pet(**settings)
        p.cfg['rates']['wash']=2
        return p

    def test_shower(self):
        p=self.make()
        for t,a,b,n in [(0,'on','off',80),(30,'on','on',81),(60,'off','on',82),(300,'off','on',90),(600,'on','on',100),(720,'off','on',100),(750,'off','off',100)]:
            active=p.run(states(a=a,b=b),{},t)
            self.assertEqual(bool(active),a=='on' or b=='on')
            self.assertAlmostEqual(p.d['levels']['wash'],n)
        p.advance(4350)
        self.assertAlmostEqual(p.d['levels']['wash'],98)

    def test_delay_and_cancel(self):
        p=self.make(delay=10)
        p.cfg['rates']['wash']=0
        p.run(states(a='on'),{},0)
        p.run(states(a='on'),{},10)
        p.run(states(a='unavailable'),{},55)
        p.advance(1000)
        self.assertAlmostEqual(p.d['levels']['wash'],81.5)

    def test_hour(self):
        p=self.make(action='sleep',amount=12,gain_mode='hour')
        p.run(states(a='on'),{},0)
        p.run(states(a='off',b='off'),{},1800)
        self.assertAlmostEqual(p.d['levels']['rest'],86)

    def test_legacy(self):
        p=self.make(gain_mode='instant')
        p.run(states(a='on'),{},0)
        self.assertEqual(p.d['levels']['wash'],82)
        self.assertEqual(pet().cfg['rules'][0]['gain_mode'],'instant')

if __name__ == "__main__":
    unittest.main()
