"""Optional dashboard. Validate without executing any Home Assistant action."""
import math
import re

ICON=r"(?:mdi:[a-z0-9-]+|puiko:(?:cat|shutters|closed|fire|bulb|stop))"
ENTITY = re.compile(r"[a-z0-9_]+\.[a-z0-9_]+")
def keys(o,allowed):
    if not isinstance(o,dict) or set(o)-set(allowed.split()):
        raise ValueError("Champs attendus — "+allowed)

GESTURES=("tap_action","hold_action","double_tap_action")

def internal(path):
    if not isinstance(path,str) or not re.fullmatch(r"/(?!/)[A-Za-z0-9_./?&=%#~-]+",path):
        raise ValueError("Chemin interne requis")

def check_data(value,depth=0):
    if depth>8:raise ValueError("Paramètres trop imbriqués")
    if type(value) in (str,int,bool,type(None)):return
    if isinstance(value,float) and math.isfinite(value):return
    if isinstance(value,list):
        for v in value:check_data(v,depth+1)
        return
    if isinstance(value,dict):
        for k,v in value.items():
            if not isinstance(k,str) or k in ("__proto__","prototype","constructor") or not k:raise ValueError("Clé incorrecte")
            check_data(v,depth+1)
        return
    raise ValueError("Valeur incorrecte")

def conditions(groups):
    if not isinstance(groups,list) or not 1<=len(groups)<=30:raise ValueError("Groupes OU invalides")
    for group in groups:
        if not isinstance(group,list) or not 1<=len(group)<=30:raise ValueError("Conditions ET invalides")
        for c in group:
            keys(c,"entity attribute op value")
            if not ENTITY.fullmatch(c.get("entity","")) or not re.fullmatch("[a-zA-Z0-9_]*",c.get("attribute","")):raise ValueError("Vérifie la condition")
            op=c.get("op","eq")
            if op not in ("eq","ne","ge","gt","le","lt","in"):raise ValueError("Comparaison inconnue")
            if type(c.get("value")) not in (str,float,int,bool) or c['value']=="":raise ValueError("Valeur requise")
            if op in ("ge","gt","le","lt") and not math.isfinite(float(c["value"])):raise ValueError("Seuil incorrect")

def interaction(o,branch=False):
    if not isinstance(o,dict):raise ValueError("Action invalide")
    a=o.get('action')
    common='action confirmation '
    confirm=o.get('confirmation',False)
    if type(confirm)!=bool:
        keys(confirm,'text title')
        if not all(isinstance(s,str) for s in confirm.values()):raise ValueError("Confirmation invalide")
    if a=='conditional' and not branch:
        keys(o,common+'conditions then else')
        conditions(o.get('conditions'))
        for k in ('then','else'):interaction(o.get(k),True)
    elif a=='cover-cycle':
        keys(o,common+'target')
        target=o.get('target',{})
        keys(target,'entity_id')
        ids=target.get('entity_id')
        if isinstance(ids,str):ids=[ids]
        if not isinstance(ids,list) or not ids or not all(isinstance(v,str) and re.fullmatch(r'cover\.[a-z0-9_]+',v) for v in ids) or len(set(ids))!=len(ids):
            raise ValueError('Choisis un ou plusieurs volets distincts')
    elif a in ('perform-action','call-service'):
        legacy=a=='call-service'
        keys(o,common+'target data '+('service service_data' if legacy else 'perform_action'))
        service=o.get('service' if legacy else 'perform_action','')
        if not ENTITY.fullmatch(service):raise ValueError("Action attendue au format domaine.action")
        if 'data' in o and 'service_data' in o:raise ValueError("Utilise data ou service_data")
        data=o.get('data',o.get('service_data',{}))
        target=o.get('target',{})
        keys(target,'entity_id area_id device_id floor_id label_id')
        if not isinstance(data,dict):raise ValueError("Objet data requis")
        check_data(data)
        for k in ['entity_id','area_id','device_id','floor_id','label_id']:
            if k in data and k in target:raise ValueError("Cible en double")
            if k not in target and k not in data:continue
            val=target.get(k,data.get(k))
            ids=val if isinstance(val,list) else [val]
            if not ids or any(not isinstance(i,str) or not (ENTITY.fullmatch(i) if k=='entity_id' else re.fullmatch('[a-zA-Z0-9_-]+',i)) for i in ids):
                raise ValueError("Cible invalide")
        if service in ('number.set_value','input_number.set_value') and type(data.get('value')) not in (int,float):
            raise ValueError("data.value doit être un nombre")
        if service in ('light.turn_on','light.turn_off','light.toggle','switch.toggle','input_boolean.toggle','input_boolean.turn_off','cover.open_cover','cover.close_cover','cover.toggle','cover.stop_cover','number.set_value','button.press','script.turn_on','scene.turn_on') and not target and not any(k in data for k in ('entity_id','area_id','device_id','floor_id','label_id')):
            raise ValueError("Cible requise")
    elif a in ('toggle','more-info','none','navigate'):
        keys(o,common+('navigation_path' if a=='navigate' else 'entity'))
        if a=='navigate':internal(o.get('navigation_path'))
        if 'entity' in o and not ENTITY.fullmatch(o['entity']):raise ValueError("Entité incorrecte")
    else:raise ValueError("Action non prise en charge")

def tile(o):
    if isinstance(o,dict) and 'action' in o:o={'tap_action':o}
    if isinstance(o,dict) and any(k in o for k in GESTURES):o={'type':'button',**o}
    keys(o,"name type entity icon min max state_entity active_state tap hold target path confirm shape active_icon color active_color show_name show_value active_conditions cooldown tap_action hold_action double_tap_action")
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
    if not re.fullmatch(ICON,d["icon"]):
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
    for k in GESTURES:
        if k in d:
            interaction(d[k])
            for act in [d[k]] if d[k]['action']!='conditional' else [d[k]['then'],d[k]['else']]:
                if act['action'] in ('toggle','more-info') and not (act.get('entity') or d['entity'] or d['target']):
                    raise ValueError("Entité requise")
    if 'active_conditions' in d:conditions(d['active_conditions'])
    if d.get('shape','tile') not in ('tile','round'):raise ValueError("Forme incorrecte")
    if 'active_icon' in d and not re.fullmatch(ICON,d['active_icon']):raise ValueError("Icône active invalide")
    for k in ('color','active_color'):
        if k in d and not re.fullmatch('#[0-9a-fA-F]{6}',d[k]):raise ValueError('Couleur invalide')
    for k in ('show_name','show_value'):
        if type(d.get(k,True))!=bool:raise ValueError(k)
    if type(d.get('cooldown',0))!=int or not 0<=d.get('cooldown',0)<=86400:raise ValueError('Délai invalide')
    return d

def dashboard(raw):
    keys(raw,"layout slots elements")
    layout=raw.get("layout","off")
    n=raw.get("slots",4)
    elements=raw.get("elements",[])
    if layout not in ("off","left","right","top","bottom") or type(n)!=int or n not in (4,5,8,10) or not isinstance(elements,list) or len(elements)>n:
        raise ValueError("Disposition invalide ou trop de cases (4, 5, 8 ou 10)")
    return dict(layout=layout,slots=n,elements=[tile(o) for o in elements])

def services(d):
    for item in d['elements']:
        for k in GESTURES:
            a=item.get(k,{})
            for action in (a['then'],a['else']) if a.get('action')=='conditional' else (a,):
                if action.get('action')=='cover-cycle':
                    yield from ('cover.open_cover','cover.stop_cover','cover.close_cover')
                if action.get('action') in ('perform-action','call-service'):
                    yield action.get('perform_action') or action['service']
