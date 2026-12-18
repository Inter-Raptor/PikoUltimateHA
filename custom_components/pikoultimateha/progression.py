"""Server-owned lifetime and wardrobe. Nothing here resets the pet."""
import math

DAY = 86400
MAX_AGE = 3650
SIZES = (20, 20, 20, 20, 20, 8)
START = ((0,1),(1,1),(3,1))
def schedule():
    dates=[]
    for slot in range(6):
        for item in range(1,SIZES[slot]+1):
            if (slot,item) in START:
                continue
            if slot==4:
                day=[0,2,5,11,19,30,43,59,76,96,116,137,159,182,206,231,256,282,308,335,364][item]
            elif slot==5:
                day=[0,0,10,35,75,125,185,265,365][item]
            else:
                day=1 if item==1 else math.floor((item-1)**1.73*2+slot*2)
            dates.append((day,slot,item))
    return sorted(dates)

GIFTS=schedule()

def tick(pet,t):
    cfg=pet.cfg
    if "life" not in pet.d:
        pet.d["life"]=dict(clock=t,age=0,days=0,opened=0,wear=[0]*6,xp=0,care=[],care_day=0)
        pet.dirty=True
    v=pet.d["life"]
    elapsed=max(0,t-v["clock"])
    v["clock"]=max(t,v["clock"])
    if cfg["growth"]:
        v["age"]=min(MAX_AGE*DAY,v["age"]+elapsed)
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
    due=sum(day0*DAY<=v["days"] for day0,_,_ in GIFTS)
    count=v["opened"]
    return dict(age=day,stage=min(day//70,52),level=1+v["xp"]//10,xp=v["xp"],
                wear=v["wear"][:],opened=count,pending=due-count,
                next=list(GIFTS[count][1:]) if due>count else None)

def change(pet,t,slot,item,opened,operation):
    v=tick(pet,t)
    snapshot=state(pet,t)
    if opened!=v["opened"]:
        raise ValueError("La collection a changé. Réessaie.")
    if operation in ("store","put"):
        if snapshot["next"]!=[slot,item]:
            raise ValueError("Colis indisponible")
        v["opened"]+=1
    if operation!="store":
        if item and (slot,item) not in START and not any((s,i)==(slot,item) for _,s,i in GIFTS[:v["opened"]]):
            raise ValueError("Objet non débloqué")
        v["wear"][slot]=item
    pet.dirty=True
