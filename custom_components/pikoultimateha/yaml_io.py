"""Puiko YAML 1. No includes, custom tags, aliases or silent overwrites."""
import re
import yaml
from .engine import normalize, NEEDS
from .dashboard import keys, tile, dashboard, ENTITY

class Loader(yaml.SafeLoader):
    depth=0
    count=0
    def compose_node(self,parent,index):
        self.depth+=1
        self.count+=1
        event=self.peek_event()
        if self.depth>18 or self.count>36000 or getattr(event,"anchor",None) or getattr(event,"tag",None):
            raise ValueError(f"Ligne {event.start_mark.line+1} — profondeur, taille, ancre ou balise non autorisée")
        node=super().compose_node(parent,index)
        self.depth-=1
        return node

    def construct_mapping(self,node,deep=False):
        seen=set()
        for k,_ in node.value:
            if k.tag!="tag:yaml.org,2002:str" or k.value in seen or k.value in ("__proto__","constructor","prototype"):
                raise ValueError(f"Ligne {k.start_mark.line+1} — clé invalide ou répétée {k.value}")
            seen.add(k.value)
        return super().construct_mapping(node,deep)

Loader.yaml_implicit_resolvers={k:[a for a in v if not a[0].endswith((':bool',':timestamp',':int',':float'))] for k,v in yaml.SafeLoader.yaml_implicit_resolvers.items()}
Loader.add_implicit_resolver('tag:yaml.org,2002:bool',re.compile('^(?:true|false)$'),list('tf'))
Loader.add_implicit_resolver('tag:yaml.org,2002:int',re.compile('^-?(?:0|[1-9][0-9]*)$'),list('-0123456789'))
Loader.add_implicit_resolver('tag:yaml.org,2002:float',re.compile(r'^-?[0-9]+\.[0-9]+(?:[eE][+-]?[0-9]+)?$'),list('-0123456789'))

FIELDS="advanced id label enabled message icon need amount gain_mode mode seconds repeat delay priority"
ANIMAL="language show_journal show_shop gifts_enabled unlock_all growth fixed_age gift_speed name animal weather heat auto show nap rates gains message_seconds"
def rule_out(r):
    row={k:r[k] for k in FIELDS.split() if k in r}
    row["animations"]=r.get("choices",[r["action"]])
    row["groups"]=[[{"entity":s,**r["conditions"][s]} for s in g] for g in r["groups"]]
    return row

def rule_in(o,alert):
    keys(o,FIELDS+" animations groups")
    d={k:v for k,v in o.items() if k in FIELDS.split()}
    acts=o.get("animations",["info"] if alert else [])
    if not isinstance(acts,list) or not acts or any(not isinstance(a,str) or a=="rest" for a in acts) or (acts[0]=="info")!=alert:
        raise ValueError("Vérifie la liste animations et la catégorie")
    if type(o.get("enabled",True))!=bool or any(not isinstance(o.get(k,""),str) for k in ("label","message","icon","id")) or len(o.get("label",""))>60:
        raise ValueError("Nom, texte, identifiant ou activation invalide")
    if not isinstance(o.get("groups"),list) or not o["groups"]:
        raise ValueError("Ajoute au moins un groupe de conditions")
    cond={}
    groups=[]
    for group in o["groups"]:
        if not isinstance(group,list) or not group:
            raise ValueError("Chaque groupe contient une liste de conditions")
        ids=[]
        for c in group:
            keys(c,"entity op target upper")
            s=c["entity"]
            if not isinstance(s,str) or not ENTITY.fullmatch(s) or s in cond:
                raise ValueError("Entité incorrecte ou répétée — "+str(s))
            if "target" not in c and (c.get("op") in ("available","unavailable") or o.get("advanced",{}).get("trigger") in ("cycle_start","cycle_active","cycle_end","changed")):c["target"]="*"
            if type(c.get("target")) not in (str,int,float):
                raise ValueError("Cible invalide. Entoure les états texte de guillemets.")
            ids.append(s)
            cond[s]=dict(op=c.get("op","eq"),target=str(c["target"]),upper=c.get("upper",0))
        groups.append(ids)
    d.update(action=acts[0],choices=acts,groups=groups,sources=list(cond),conditions=cond,all=len(groups)==1,**next(iter(cond.values())))
    d.setdefault("message",o.get("label") or acts[0])
    return normalize({"rules":[d]})["rules"][0]

def extract(cfg,scope,index):
    if scope=="element":return cfg["dashboard"]["elements"][index]
    if scope=="rule":return rule_out(cfg["rules"][index])
    if scope=="dashboard":return cfg[scope]
    if scope=="animal":return {k:cfg[k] for k in ANIMAL.split() if k in cfg}
    if scope in ("reactions","alerts"):
        return [rule_out(r) for r in cfg["rules"] if (r["action"]=="info")== (scope=="alerts")]
    return {"puiko":{"version":1,**{k:extract(cfg,k,0) for k in ("animal","reactions","alerts","dashboard")}}}

def parse(text,scope,alert):
    if len(text)>750000:raise ValueError("Fichier trop grand")
    try:
        o=yaml.load(text,Loader=Loader)
    except yaml.YAMLError as exc:
        mark=getattr(exc,"problem_mark",None)
        raise ValueError((f"Ligne {mark.line+1}, colonne {mark.column+1} — " if mark else "")+str(getattr(exc,"problem",None) or "YAML invalide")) from exc
    return convert(o,scope,alert)

def convert(o,scope,alert=False):
    if scope=="element":return tile(o)
    if scope=="rule":return rule_in(o,alert)
    if scope=="dashboard":return dashboard(o)
    if scope=="animal":
        keys(o,ANIMAL)
        for k in ("auto","show"):
            if k in o and type(o[k])!=bool:raise ValueError(k+" attend true ou false")
        for k in ("rates","gains"):keys(o.get(k,{})," ".join(NEEDS))
        return extract(normalize(o),"animal",0)
    if scope in ("reactions","alerts"):
        if not isinstance(o,list) or len(o)>100:raise ValueError("Liste de 100 règles maximum attendue")
        result=[]
        for i,row in enumerate(o):
            try:result.append(rule_in(row,scope=="alerts"))
            except (TypeError,KeyError,ValueError) as e:raise ValueError(f"{scope} · règle {i+1} — {e}") from e
        return normalize({"rules":result})["rules"]
    keys(o,"puiko")
    p=o["puiko"]
    keys(p,"version animal reactions alerts dashboard")
    if type(p.get("version"))!=int or p["version"]!=1:raise ValueError("Version YAML attendue — 1")
    return normalize({**convert(p["animal"],"animal"),"rules":convert(p["reactions"],"reactions")+convert(p["alerts"],"alerts"),"dashboard":convert(p["dashboard"],"dashboard")})

def dump(cfg,scope,index):
    return yaml.safe_dump(extract(cfg,scope,index),allow_unicode=True,sort_keys=False,width=120)
