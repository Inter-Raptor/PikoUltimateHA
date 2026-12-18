"""Server-owned lifetime and wardrobe. Nothing here resets the pet."""
import math

DAY = 86400
MAX_AGE = 3650
SIZES = (20, 20, 20, 20, 20, 8, 20, 12, 20)
START = ((0,1),(1,1),(3,1),(6,1),(7,1),(8,1))
def schedule():
    dates=[]
    for slot in range(len(SIZES)):
        for item in range(1,SIZES[slot]+1):
            if (slot,item) in START:
                continue
            if slot==6:
                day=math.floor((item-1)**1.73*1.95+0.5)
            elif slot==7:
                day=(item-1)*30
            elif slot==8:
                day=math.floor((item-1)**1.73*2+14)
            elif slot==4:
                day=[0,2,5,11,19,30,43,59,76,96,116,137,159,182,206,231,256,282,308,335,364][item]
            elif slot==5:
                day=[0,0,10,35,75,125,185,265,365][item]
            else:
                day=1 if item==1 else math.floor((item-1)**1.73*2+slot*2)
            dates.append((day,slot,item))
    return sorted(dates)

GIFTS=schedule()
PREVIOUS=[(s,i) for _,s,i in GIFTS if s<6]

def tick(pet,t):
    cfg=pet.cfg
    if "life" not in pet.d:
        pet.d["life"]=dict(clock=t,age=0,days=0,opened=0,wear=[0]*6,xp=0,care=[],care_day=0)
        pet.dirty=True
    v=pet.d["life"]
    if "claimed" not in v:
        v.update(claimed=[list(x) for x in PREVIOUS[:v["opened"]]],plants=[0]*20)
        v["wear"]=v["wear"][:6]+[1,1,0]
        pet.dirty=True
    elapsed=max(0,t-v["clock"])
    v["clock"]=max(t,v["clock"])
    if cfg["growth"]:
        v["age"]=min(MAX_AGE*DAY,v["age"]+elapsed)
    if pet.cfg["unlock_all"] and "free" not in v:
        v["free"]=v["wear"][:]
        pet.dirty=True
    plant=v["free" if pet.cfg["unlock_all"] else "wear"][6]
    if plant:
        v["plants"][plant-1]=min(30*DAY,v["plants"][plant-1]+elapsed)
    v["days"]+=elapsed/cfg["gift_speed"]
    return v

def credit(pet,need,t):
    if not need:return
    v=tick(pet,t)
    day=int(t/DAY)
    if day>v["care_day"]:
        v.update(care_day=day,care=[])
    if len(v["care"])<2 and need not in v["care"]:
        v["care"].append(need)
        v["xp"]+=5
        pet.dirty=True

def state(pet,t):
    v=tick(pet,t)
    day=int(v["age"]/DAY)
    fixed=pet.cfg["fixed_age"]
    if not pet.cfg["growth"] and fixed>=0:
        day=fixed
    seen=set(map(tuple,v["claimed"]))
    due=[[s,i] for day0,s,i in GIFTS if day0*DAY<=v["days"] and (s,i) not in seen]
    count=v["opened"]
    free=pet.cfg["unlock_all"]
    if free:due=[]
    return dict(unlock_all=free,age=day,stage=min(day//70,52),level=1+v["xp"]//10,xp=v["xp"],
                wear=v["free" if free else "wear"][:],opened=count,pending=len(due),claimed=v["claimed"][:],
                plants=[int(p/DAY) for p in v["plants"]],
                next=due[0] if due else None)

def change(pet,t,slot,item,opened,operation):
    if operation not in ("put","wear","store") or not 0<=slot<len(SIZES) or not 0<=item<=SIZES[slot]:
        raise ValueError("Invalid collection item")
    v=tick(pet,t)
    snapshot=state(pet,t)
    if opened!=v["opened"]:
        raise ValueError("La collection a changé. Réessaie.")
    if operation in ("store","put"):
        if snapshot["next"]!=[slot,item]:
            raise ValueError("Colis indisponible")
        v["claimed"].append([slot,item])
        v["opened"]+=1
    if operation!="store":
        if item and not snapshot["unlock_all"] and (slot,item) not in START and [slot,item] not in v["claimed"]:
            raise ValueError("Objet non débloqué")
        v["free" if snapshot["unlock_all"] else "wear"][slot]=item
    pet.dirty=True
