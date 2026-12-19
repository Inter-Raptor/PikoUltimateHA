"""Clock-driven pet and rules. No Home Assistant imports or device commands."""

import math
if __package__:
    from .progression import tick, credit
else:
    from progression import tick, credit
import random
import uuid
from datetime import datetime, timedelta


def degrees(value, unit):
    try:
        n = float(value)
        return round((n - 32) * 5 / 9 if unit in ("°F", "F") else n, 1)
    except (TypeError, ValueError):
        return None


def outlook(rows, now, unit, daily=False):
    temperatures, conditions = [], []
    for row in rows:
        try:
            dt = datetime.fromisoformat(row["datetime"])
            if dt.tzinfo:
                dt = dt.astimezone(now.tzinfo)
            else:
                dt = dt.replace(tzinfo=now.tzinfo)
            if dt.date() != now.date() or (
                not daily and dt + timedelta(hours=1) <= now
            ):
                continue
        except (ValueError, TypeError, KeyError):
            continue
        temp = degrees(row.get("temperature"), unit)
        if temp is not None:
            temperatures.append(temp)
        if row.get("condition"):
            conditions.append(row["condition"])
    return {
        "high": max(temperatures, default=None),
        "sky": list(dict.fromkeys(conditions)),
    }


if __package__:
    from . import smart
else:
    import smart
matches=smart.matches

NEEDS = ["food", "water", "rest", "wash", "play"]
RATES = dict(zip(NEEDS, [4, 5, 4, 2, 3]))
GAINS = dict(zip(NEEDS, [30, 30, 40, 40, 25]))
LINK = {**{k: k for k in NEEDS}, "coffee": "water", "music": "play", "sleep": "rest"}
LINK.update({'pizza': 'food', 'burger': 'food', 'sandwich': 'food', 'soup': 'food', 'pasta': 'food', 'cereal': 'food', 'icecream': 'food', 'tea': 'water', 'cocoa': 'water', 'milk': 'water', 'juice': 'water', 'soda': 'water', 'brush': 'wash', 'bath': 'wash', 'dryer': 'wash', 'bed': 'rest', 'hammock': 'rest', 'sofa': 'rest', 'tree': 'rest', 'console': 'play', 'pc': 'play', 'ballgame': 'play', 'rope': 'play', 'car': 'play', 'book': 'play', 'tv': 'play', 'guitar': 'play', 'draw': 'play', 'dance': 'play', 'cook': '', 'mop': '', 'diy': '', 'garden': '', 'iron': '', 'umbrella': '', 'snowman': '', 'sunbathe': '', 'bike': ''})
ACTIONS = set(LINK) | set(
    [
        "shopping",
        "hello",
        "clean",
        "leak",
        "fire",
        "air",
        "sneeze",
        "heat",
        "cold",
        "power",
        "charge",
        "clock",
        "toilet",
        "mail",
        "done",
        "info",
        "sun",
    ]
)


def integer(x, a, b):
    if (
        type(x) not in (int, float)
        or not math.isfinite(x)
        or int(x) != x
        or not a <= x <= b
    ):
        raise ValueError(f"Valeur attendue de {a} à {b}")
    return int(x)


def normalize(raw):
    if __package__:
        from .dashboard import dashboard
    else:
        from dashboard import dashboard
    name = str(raw.get("name", "Puiko")).strip()
    animal = raw.get("animal", "dino")
    weather = raw.get("weather") or ""
    if (
        not name
        or len(name) > 22
        or animal not in ("dino", "chat", "capybara")
        or (weather and not weather.startswith("weather."))
    ):
        raise ValueError("Vérifie le prénom, l’animal et la météo.")
    for key in ("show_journal","show_shop","gifts_enabled"):
        if key in raw and type(raw[key]) is not bool:
            raise ValueError(key+" — true / false")
    if type(raw.get("unlock_all",False))!=bool or type(raw.get("growth",True))!=bool or raw.get("gift_speed",5) not in (1,5,10) or type(raw.get("gift_speed",5))!=int:
        raise ValueError("Vérifie la croissance et la vitesse des cadeaux")
    if raw.get("language","fr") not in ("fr","en","es","de"): raise ValueError("Langue incorrecte")
    cfg = {
        "language":raw.get("language","fr"),
        "unlock_all":raw.get("unlock_all",False),
        "show_journal":raw.get("show_journal",False),
        "show_shop":raw.get("show_shop",True),
        "gifts_enabled":raw.get("gifts_enabled",True),
        "growth":raw.get("growth",True),
        "fixed_age":integer(raw.get("fixed_age",-1),-1,3650),
        "gift_speed":raw.get("gift_speed",5),
        "dashboard": dashboard(raw.get("dashboard",{})),
        "name": name,
        "animal": animal,
        "weather": weather,
        "heat": integer(raw.get("heat", 32), 15, 55),
        "auto": bool(raw.get("auto", True)),
        "show": bool(raw.get("show", True)),
        "message_seconds": integer(raw.get("message_seconds", 12), 1, 3600),
        "nap": integer(raw.get("nap", 60), 1, 720),
        "rules": [],
    }
    for field, defaults, low in [("rates", RATES, 0), ("gains", GAINS, 1)]:
        cfg[field] = {
            k: integer(raw.get(field, {}).get(k, v), low, 100)
            for k, v in defaults.items()
        }
    for rule in raw.get("rules", []):
        r = dict(rule)
        a = r["action"]
        if (
            a not in ACTIONS
            or r["op"] not in smart.OPS
            or not isinstance(r["sources"], list)
            or not 1 <= len(r["sources"]) <= 30
        ):
            raise ValueError(
                "Choisis une action, une condition et au moins une entité."
            )
        if any(
            not isinstance(s, str) or "." not in s or len(s) > 255 for s in r["sources"]
        ):
            raise ValueError("Entité invalide")
        if not isinstance(r.get("advanced",{}),dict):raise ValueError("advanced")
        options = r.get("choices", [a])
        if (not isinstance(options, list) or not options or len(options)>len(ACTIONS)
                or a not in options or any(not isinstance(x,str) or x not in ACTIONS or
                (LINK.get(x,"") != LINK.get(a,"") and not r.get("advanced",{}).get("mixed")) for x in options)
                or len(set(options)) != len(options)
                or (len(options)>1 and any(x in ("info","hello","fire","leak","rest") for x in options))):
            raise ValueError("Choisis des animations de la même catégorie.")
        r["choices"] = options
        r["id"] = r.get("id") or uuid.uuid4().hex
        if (
            not isinstance(r["id"], str)
            or len(r["id"]) > 64
            or any(j["id"] == r["id"] for j in cfg["rules"])
        ):
            raise ValueError("Identifiant de règle invalide")
        r["mode"] = r.get("mode") or (
            "hold" if r.get("hold") else "repeat" if r.get("repeat") else "once"
        )
        if r["mode"] not in ("hold", "repeat", "once"):
            raise ValueError("Mode invalide")
        r.update(smart.condition(r))
        r["label"] = str(r.get("label","")).strip()[:60]
        custom = r.get("conditions", {})
        if not isinstance(custom, dict):
            raise ValueError("Conditions invalides")
        conditions = {}
        for source in r["sources"]:
            part = custom.get(source, r)
            conditions[source]=smart.condition(part)
        r["conditions"] = conditions
        r["message"] = str(r.get("message", "")).strip()
        r["icon"] = str(r.get("icon", ""))
        if (a=="info" and not r["message"] and not r.get("advanced",{}).get("messages")) or len(r["message"]) > 120 or len(r["icon"]) > 16:
            raise ValueError("Message ou icône invalide")
        r["need"] = r.get("need", LINK.get(a, ""))
        if r["need"] not in NEEDS + [""]:
            raise ValueError("Besoin inconnu")
        for k, v, minval, maxval in [
            ("priority", 2, 1, 5),
            ("delay", 0, 0, 86400),
            ("seconds", 12, 1, 3600),
            ("amount", cfg["gains"].get(r["need"], 0), -100, 100),
        ]:
            r[k] = integer(r.get(k, v), minval, maxval)
        r["gain_mode"] = r.get("gain_mode", "instant")
        if r["gain_mode"] not in ("instant", "minute", "hour"):
            raise ValueError("Mode de gain invalide")
        if (not r["need"] and not r.get("advanced",{}).get("mixed")) or a == "info":
            r["gain_mode"] = "instant"
        if r["gain_mode"] != "instant":
            r["mode"] = "hold"
        r["repeat"] = (
            integer(r.get("repeat", 1), 1, 1440) if r["mode"] == "repeat" else 0
        )
        if r["repeat"] and r["seconds"] > 60 * r["repeat"]:
            raise ValueError("Durée supérieure à la période.")
        r["enabled"] = bool(r.get("enabled", True))
        r["all"] = bool(r.get("all", False))
        sources = r["sources"]
        default_groups = [sources] if r["all"] else [[k] for k in sources]
        groups = r.get("groups", default_groups)
        if (not isinstance(groups, list) or not groups or
            any(not isinstance(g, list) or not g for g in groups) or
            [k for g in groups for k in g] != sources):
            raise ValueError("Groupes de conditions invalides")
        r["groups"] = groups
        r["all"] = len(groups)==1
        smart.validate(r)
        cfg["rules"].append(r)
    if len(cfg["rules"]) > 100:
        raise ValueError("Maximum de 100 règles")
    return cfg


class Pet:
    def __init__(self, cfg, now, saved=None):
        self.cfg = cfg
        self.d = saved or {
            "levels": {k: 80 for k in NEEDS},
            "last": now,
            "until": 0,
            "memory": {},
            "journal": [],
        }
        self.observed={}
        self.edges=set()
        self.previous={}
        self.waiting={}
        self.auto_sleep=self.wake=False
        for m in self.d['memory'].values():
            m.pop('since',None)
            if m.get('last') is None:m['start']=None
        self.sleep_sources=set()
        self.manual = None
        # The previous observed state only covers time while Core was running.
        self.progress = None
        self.dirty = False
        tick(self,now)

    def change(self, k, n):
        if k:
            self.d["levels"][k] = max(0, min(100, self.d["levels"][k] + n))

    def advance(self, t):
        """Split elapsed time at wake-up so offline sleep never counts twice."""
        tick(self,t)
        d = self.d
        if t <= d["last"]:
            return
        sleep = max(0, min(t, d["until"]) - d["last"])
        elapsed = t - d["last"]
        for k, rate in self.cfg["rates"].items():
            if self.progress and self.progress["need"] == k:
                rule = self.progress
                seconds = 60 if rule["gain_mode"] == "minute" else 3600
                before=d["levels"][k]
                self.change(k, rule["amount"] * elapsed / seconds)
                if rule.get("advanced",{}).get("debug"):
                    for row in d.get("technical",[]):
                        if row["id"]==rule["id"] and not row["reason"]:
                            row["points"]+=d["levels"][k]-before
                            break
            elif k == "rest":
                self.change(k, self.cfg["gains"][k] * sleep / (self.cfg["nap"] * 60))
                self.change(k, -rate * (elapsed - sleep) / 3600)
            else:
                self.change(k, -rate * elapsed / 3600)
            if self.cfg["auto"] and d["levels"][k] < 35:
                credit(self,k,t)
                d["levels"][k] = 65
                self.dirty = True
        d["last"] = t

    def log(self, t, a, text):
        self.d["journal"].insert(0, {"at": t, "action": a, "text": text})
        del self.d["journal"][20:]
        self.dirty = True

    def care_text(self,key):
        return {
            "food": ("Bon appétit !","Enjoy your meal!","¡Buen provecho!","Guten Appetit!"),
            "water": ("Un peu d’eau !","Some water!","¡Un poco de agua!","Etwas Wasser!"),
            "wash": ("Sous la douche","In the shower","En la ducha","Unter der Dusche"),
            "play": ("On joue !","Let's play!","¡A jugar!","Spielen wir!"),
            "wake": ("Réveil","Wake up","Despertar","Aufwachen"),
            "sleep": ("Sieste","Nap","Siesta","Schlaf"),
            "left": ("Sieste · encore","Nap · time left","Siesta · quedan","Schlaf · noch"),
            "error": ("Réveille ton animal avant ce soin.","Wake your pet first.","Despierta primero a tu mascota.","Wecke zuerst dein Tier."),
        }[key][("fr","en","es","de").index(self.cfg["language"])]

    def care(self, a, t):
        self.advance(t)
        if self.auto_sleep:raise ValueError(self.care_text("error"))
        if a == "rest":
            waking = self.d["until"] > t
            self.d["until"] = 0 if waking else t + 60 * self.cfg["nap"]
            self.manual = None
            if not waking: credit(self,a,t)
            self.log(t, a, self.care_text("wake" if waking else "sleep"))
            return
        if self.d["until"] > t or self.auto_sleep:
            raise ValueError(self.care_text("error"))
        credit(self,a,t)
        self.change(a, self.cfg["gains"][a])
        text = self.care_text(a)
        self.manual = {"at": t, "action": a, "text": text, "priority": 3}
        self.log(t, a, text)

    def detail(self,r,m,t,reason,points=0):
        if not r.get('advanced',{}).get('debug'):return
        if reason and m.get('reason')==reason:return
        m['reason']=reason
        logs=self.d.setdefault('technical',[])
        logs.insert(0,dict(at=t,id=r['id'],label=r['label'] or r['action'],source=m.get('source'),value=str(m.get('value',''))[:100],action=m.get('picked'),text=m.get('text',''),points=points,reason=reason))
        del logs[60:]
        self.dirty=True

    def dismiss(self,key,at,now,pause):
        r=next((r for r in self.cfg['rules'] if r['id']==key and r['action']=='info'),None)
        m=self.d['memory'].get(key)
        if not r or not m or m.get('ack') or m.get('last')!=at:return False
        if pause:m['pause']=now+r.get('advanced',{}).get('snooze',600)
        else:m['ack']=True
        self.dirty=True
        return True

    def candidate(self,r,values,units,t,now,meta):
        m=self.d['memory'].setdefault(r['id'],dict(start=None,last=None,ready=False))
        a=r.get('advanced',{})
        running=m.get('running')
        ok,key,kind=smart.evaluate(r,m,values,self.observed,t,now)
        if running!=m.get('running'):self.dirty=True
        edge=kind in smart.EDGES
        if edge:
            if not smart.schedule(a,now,values):
                self.edges.discard(r['id'])
                return
            if ok:
                if t<m.get('cool',0):
                    self.detail(r,dict(m,source=key,value=values.get(key)),t,'cooldown')
                else:
                    m.update(start=t,last=None,ready=True,ack=False,pause=0,source=key,old=self.observed.get(key),value=values.get(key))
                    self.edges.add(r['id'])
                    self.dirty=True
            if r['id'] not in self.edges:return
            if m['last'] is not None and t-m['last']>=r['seconds'] and not m.get('pause'):
                self.edges.discard(r['id'])
                return
        elif not ok:
            if ok is False:
                if m['start'] is not None or not m['ready']:self.dirty=True
                m.update(start=None,last=None,ready=True,ack=False,pause=0,blocked=False)
            elif m['last'] is None:
                m.update(start=None,ready=False)
            if ok is None and r['action']=='hello' and m['last'] is None:m['ready']=False
            return
        elif m['start'] is None:
            m.update(start=t,source=key,old=self.observed.get(key),value=values.get(key),blocked=t<m.get('cool',0))
            self.dirty=True
        elif not edge:
            if m.get('source') not in r['sources'] or not smart.matches(values.get(m['source']),r['conditions'][m['source']]):
                m['source']=key
            m['value']=values.get(m['source'])
        if m.get('blocked') and not edge:
            self.detail(r,m,t,'cooldown')
            return
        if t-m['start']<r['delay'] or (r['action']=='hello' and not m['ready'] and not edge):return
        if m.get('ack') or t<m.get('pause',0):return
        presence=a.get('presence')
        remind=m.get('pause',0)>0 or (presence and self.observed.get(presence)=='off' and values.get(presence)=='on')
        if m.get('pause'):m.update(pause=0,last=t)
        first=m['last'] is None
        due=first or remind or (r['repeat'] and t-m['last']>=60*r['repeat'])
        if not due and r['mode']!='hold' and t-m['last']>=r['seconds']:return
        return r,m,first,due

    def run(self,values,units,t,now=None,meta=None):
        self.advance(t)
        now=now or datetime.fromtimestamp(t)
        previous=self.progress
        self.progress=None
        active=[]
        if self.manual and t-self.manual['at']<9:active.append(self.manual)
        if self.d['until']>t:
            active.append(dict(at=self.d['until']-self.cfg['nap']*60,action='sleep',priority=3,
                text=f"{self.care_text('left')} {math.ceil((self.d['until']-t)/60)} min"))
        candidates=[res for r in self.cfg['rules'] if r['enabled'] and (res:=self.candidate(r,values,units,t,now,meta))]
        self.observed=values.copy()
        sleepers=[r for r,m,_,_ in candidates if r['action']=='sleep' and r['mode']=='hold']
        asleep=bool(sleepers) or self.d['until']>t
        if self.auto_sleep and not asleep and self.wake and all(smart.available(values.get(k)) for k in self.sleep_sources):
            self.manual=dict(at=t,action='clock',text=self.care_text('wake'),priority=2)
            active.append(self.manual)
        self.sleep_sources={k for r in sleepers for k in r["sources"]}
        self.auto_sleep=bool(sleepers)
        self.wake=any(r.get('advanced',{}).get('wake') for r in sleepers)
        self.waiting={r['id']:m['start']+r['delay'] for r in self.cfg['rules'] if (m:=self.d['memory'].get(r['id'])) and m['start'] is not None and m['last'] is None and not m.get('blocked') and m['start']+r['delay']>t}
        for alert in (False,True):
            rows=[row for row in candidates if (row[0]['action']=='info')==alert]
            winner=None
            for r,m,first,due in rows:
                a=r.get('advanced',{})
                if not alert and asleep and a.get('mute_sleep') and r['action']!='sleep':
                    if first and r['mode']!='hold':m.update(last=t,skipped=True)
                    self.detail(r,m,t,'sleep')
                    continue
                if m.get('skipped') and not first and (r['mode']!='hold' or not a.get('resume',True)) and not due:continue
                if winner is None:
                    winner=r
                    if not a.get('interrupt',True):
                        winner=next((x for x,*_ in rows if x['id']==self.previous.get(alert) and not (asleep and x.get('advanced',{}).get('mute_sleep'))),r)
                if r is not winner:
                    if first and not a.get('queue'):
                        m['last']=t
                        m['skipped']=True
                    if not first and (r['mode']!='hold' or not a.get('resume',True)):m['skipped']=True
                    self.detail(r,m,t,'priority')
                    continue
                if first:m['skipped']=False

                if first or m.get('picked') not in r['choices'] or 'template' not in m:
                    choices=r['choices']
                    selected=random.choice([x for x in choices if x!=m.get('picked')] or choices)
                    spec=a.get('variants',{}).get(selected,{})
                    lines=spec.get('messages') or ([r['message']] if r['message'] else [])+a.get('messages',[]) or ['']
                    m.update(picked=selected,template=random.choice([x for x in lines if x!=m.get('template')] or lines))
                selected=m['picked']
                spec=a.get('variants',{}).get(selected,{})
                need=LINK.get(selected,'') if a.get('mixed') else r['need']
                amount=spec.get('amount',self.cfg['gains'].get(need,0) if a.get('mixed') else r['amount'])
                text=smart.render(m['template'],m.get('source',r['sources'][0]),m.get('value'),units,meta or {},self,now,t,m,a)
                if a.get('duration') and '{durée}' not in m['template']:text+=' · '+smart.duration(int(t-m['start']))
                if due:
                    m.update(last=t,fired=t,text=text)
                    if first:m['cool']=t+a.get('cooldown',0)
                    applied=0
                    if first and r['gain_mode']=='instant' and need and not alert:
                        before=self.d['levels'][need]
                        self.change(need,amount)
                        applied=self.d['levels'][need]-before
                    if first and amount>0 and not alert:credit(self,need,t)
                    self.log(t,selected,text)
                    self.detail(r,m,t,'',applied)
                if r['gain_mode']!='instant' and need:
                    self.progress=dict(r,need=need,amount=amount)
                active.append(dict(rule_id=r['id'],at=m['last'],action=selected,priority=r['priority'],icon=r['icon'],text=text,
                                   color=a.get('color',''),snooze=a.get('snooze',600)))
        self.previous={e['action']=='info':e['rule_id'] for e in active if 'rule_id' in e}
        if previous!=self.progress:self.dirty=True
        return sorted(active,key=lambda e:(e['priority']==5,e['action']=='info',e['priority'],e['at']),reverse=True)

class Messages:
    """Transient FIFO. Time spent behind a critical alert does not count."""
    def __init__(self):
        self.items = []
        self.last = None
        self.paused = False

    def add(self, text, icon, seconds, now):
        if len(self.items) >= 20:
            raise ValueError("File pleine (20 messages).")
        if not self.items:
            self.last = now
        self.items.append(({"text": text, "icon": icon, "at": now,
                            "priority": 4, "action": "info"}, seconds))

    def current(self, now, critical):
        if not self.items:
            return None
        event, left = self.items[0]
        if not self.paused:
            left -= max(0, now - self.last)
        self.paused = critical
        self.last = now
        if left <= 0:
            self.items.pop(0)
        else:
            self.items[0] = event, left
        return self.items[0][0] if self.items and not critical else None
