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


def matches(v, r):
    if v in (None, "unknown", "unavailable", ""):
        return None
    if r["op"] == "eq":
        return v == r["target"]
    try:
        x = float(v)
        a = float(r["target"])
        return {"gt": x > a, "lt": x < a, "range": a <= x <= float(r.get("upper", 0))}[
            r["op"]
        ]
    except (ValueError, TypeError):
        return None


NEEDS = ["food", "water", "rest", "wash", "play"]
RATES = dict(zip(NEEDS, [4, 5, 4, 2, 3]))
GAINS = dict(zip(NEEDS, [30, 30, 40, 40, 25]))
LINK = {**{k: k for k in NEEDS}, "coffee": "water", "music": "play", "sleep": "rest"}
LINK.update({'pizza': 'food', 'burger': 'food', 'sandwich': 'food', 'soup': 'food', 'pasta': 'food', 'cereal': 'food', 'icecream': 'food', 'tea': 'water', 'cocoa': 'water', 'milk': 'water', 'juice': 'water', 'soda': 'water', 'brush': 'wash', 'bath': 'wash', 'dryer': 'wash', 'bed': 'rest', 'hammock': 'rest', 'sofa': 'rest', 'tree': 'rest', 'console': 'play', 'pc': 'play', 'ballgame': 'play', 'rope': 'play', 'car': 'play', 'book': 'play', 'tv': 'play', 'guitar': 'play', 'draw': 'play', 'dance': 'play', 'cook': '', 'mop': '', 'diy': '', 'garden': '', 'iron': '', 'umbrella': '', 'snowman': '', 'sunbathe': '', 'bike': ''})
ACTIONS = set(LINK) | set(
    [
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
            or r["op"] not in ("gt", "lt", "range", "eq")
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
        options = r.get("choices", [a])
        if (not isinstance(options, list) or not options or len(options)>len(ACTIONS)
                or a not in options or any(not isinstance(x,str) or x not in ACTIONS or
                LINK.get(x,"") != LINK.get(a,"") for x in options)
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
        r["target"] = str(r["target"]).strip()
        r["upper"] = float(r.get("upper") or 0)
        if (
            not math.isfinite(r["upper"])
            or not r["target"]
            or (r["op"] != "eq" and not math.isfinite(float(r["target"])))
            or (r["op"] == "range" and float(r["target"]) > r["upper"])
        ):
            raise ValueError("Vérifie les seuils.")
        r["label"] = str(r.get("label","")).strip()[:60]
        custom = r.get("conditions", {})
        if not isinstance(custom, dict):
            raise ValueError("Conditions invalides")
        conditions = {}
        for source in r["sources"]:
            part = custom.get(source, r)
            op = part["op"]
            target = str(part["target"]).strip()
            upper = float(part.get("upper") or 0)
            if (op not in ("gt","lt","range","eq") or not target or not math.isfinite(upper)
                or (op != "eq" and not math.isfinite(float(target)))
                or (op == "range" and float(target) > upper)):
                raise ValueError("Condition invalide pour " + source)
            conditions[source] = {"op":op,"target":target,"upper":upper}
        r["conditions"] = conditions
        r["message"] = str(r.get("message", "")).strip()
        r["icon"] = str(r.get("icon", ""))
        if not r["message"] or len(r["message"]) > 120 or len(r["icon"]) > 16:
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
        if not r["need"] or a == "info":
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
                self.change(k, rule["amount"] * elapsed / seconds)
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
        if a == "rest":
            waking = self.d["until"] > t
            self.d["until"] = 0 if waking else t + 60 * self.cfg["nap"]
            self.manual = None
            if not waking: credit(self,a,t)
            self.log(t, a, self.care_text("wake" if waking else "sleep"))
            return
        if self.d["until"] > t:
            raise ValueError(self.care_text("error"))
        credit(self,a,t)
        self.change(a, self.cfg["gains"][a])
        text = self.care_text(a)
        self.manual = {"at": t, "action": a, "text": text, "priority": 3}
        self.log(t, a, text)

    def run(self, values, units, t):
        self.advance(t)
        previous = self.progress
        self.progress = None
        active = []
        if self.manual and t - self.manual["at"] < 9:
            active.append(self.manual)
        if self.d["until"] > t:
            active.append(
                {
                    "at": self.d["until"] - self.cfg["nap"] * 60,
                    "action": "sleep",
                    "priority": 3,
                    "text": f"{self.care_text('left')} {math.ceil((self.d['until'] - t) / 60)} min",
                }
            )
        # Each lane has its own winner, in saved order.
        winners = set()
        for r in self.cfg["rules"]:
            if not r["enabled"]:
                continue
            mem = self.d["memory"].setdefault(
                r["id"], {"start": None, "last": None, "ready": False}
            )
            checks = {k: matches(values.get(k), r["conditions"][k]) for k in r["sources"]}
            hits = next((g for g in r["groups"] if all(checks[k] for k in g)), None)
            if not hits:
                definite = all(any(checks[k] is False for k in g) for g in r["groups"])
                if definite:
                    if mem["start"] is not None or not mem["ready"]:
                        self.dirty = True
                    mem.update(start=None, last=None, ready=True)
                elif mem["last"] is None:
                    mem.update(start=None, ready=False)
                continue
            if mem["start"] is None:
                mem["start"] = t
                self.dirty = True
            if t - mem["start"] < r["delay"] or (
                r["action"] == "hello" and not mem["ready"]
            ):
                continue
            text = (
                r["message"]
                .replace("{valeur}", str(values[hits[0]]))
                .replace("{unité}", units.get(hits[0]) or "")
            )
            # Only the rising edge affects needs. Timed reminders are visual.
            options = r.get("choices", [r["action"]])
            if mem["last"] is None or mem.get("picked") not in options:
                candidates = [x for x in options if x != mem.get("picked")]
                mem["picked"] = random.choice(candidates or options)
                self.dirty = True
            selected = mem["picked"]
            text = text[:160]
            lane = "alerts" if r["action"] == "info" else "reactions"
            first = mem["last"] is None
            if first or (r["repeat"] and t - mem["last"] >= r["repeat"] * 60):
                mem["last"] = t
                self.dirty = True
                if lane not in winners:
                    if first and r["gain_mode"] == "instant":
                        self.change(r["need"], r["amount"])
                    if first and r["amount"]>0 and lane=="reactions": credit(self,r["need"],t)
                    self.log(t, selected, text)
            if lane in winners:
                continue
            if r["mode"] == "hold" or t - mem["last"] < r["seconds"]:
                winners.add(lane)
                if r["gain_mode"] != "instant":
                    self.progress = r
                active.append(
                    {
                        "rule_id": r["id"],
                        "at": mem["last"],
                        "action": selected,
                        "priority": r["priority"],
                        "icon": r["icon"],
                        "text": text,
                    }
                )
        if previous is not self.progress:
            self.dirty = True
        return sorted(active, key=lambda e: (e["priority"] == 5, e["action"] == "info", e["priority"], e["at"]), reverse=True)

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
