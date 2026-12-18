"""Optional dashboard. Only local navigation and explicit toggle targets."""
import math
import re

ENTITY = re.compile(r"[a-z0-9_]+\.[a-z0-9_]+")
def keys(o,allowed):
    if not isinstance(o,dict) or set(o)-set(allowed.split()):
        raise ValueError("Champs attendus — "+allowed)

def tile(o):
    keys(o,"name type entity icon min max state_entity active_state tap hold target path confirm")
    d=dict(type="value", name="", entity="", icon="mdi:flash", min=0, max=100,
           state_entity="",active_state="on",tap="none",hold="none",target="",path="",confirm=False)
    d.update(o)
    if d["type"] not in ("value","button","gauge","bar","toggle","empty"):
        raise ValueError("Type de case inconnu")
    for k in ("entity","target","state_entity"):
        if not isinstance(d[k],str) or (d[k] and not ENTITY.fullmatch(d[k])):
            raise ValueError("Entité incorrecte — "+k)
    for k in ("name","active_state","path","icon"):
        if not isinstance(d[k],str) or len(d[k])>200:
            raise ValueError("Texte invalide — "+k)
    if not re.fullmatch("mdi:[a-z0-9-]+",d["icon"]):
        raise ValueError("Icône attendue au format mdi:lightbulb")
    if type(d["confirm"])!=bool or any(type(d[k]) not in (int,float) or not math.isfinite(d[k]) for k in ("min","max")) or d["max"]<=d["min"]:
        raise ValueError("Vérifie confirmation, minimum et maximum")
    if d["type"] in ("value","gauge","bar","toggle") and not d["entity"]:
        raise ValueError("Choisis une entité à afficher")
    for a in (d["tap"],d["hold"]):
        if a not in ("none","toggle","more-info","navigate","press","run"):
            raise ValueError("Action inconnue")
        if a=="navigate" and not re.fullmatch(r"/(?!/)[A-Za-z0-9_./?&=%#~-]+",d["path"]):
            raise ValueError("Chemin interne requis, par exemple /energy")
        dest=d["target"] or d["entity"]
        if a not in ("none","navigate") and not dest:
            raise ValueError("Cible requise")
        if a in ("run","press","toggle") and dest.partition(".")[0] not in {"run":["script","scene"],"press":["button","input_button"],"toggle":["light","switch","input_boolean","fan"]}[a]:
            raise ValueError("La cible ne prend pas en charge cette action")
    return d

def dashboard(raw):
    keys(raw,"layout slots elements")
    layout=raw.get("layout","off")
    n=raw.get("slots",4)
    elements=raw.get("elements",[])
    if layout not in ("off","left","right","top","bottom") or type(n)!=int or n not in (4,8) or not isinstance(elements,list) or len(elements)>n:
        raise ValueError("Disposition invalide ou trop de cases (4 ou 8)")
    return dict(layout=layout,slots=n,elements=[tile(o) for o in elements])
