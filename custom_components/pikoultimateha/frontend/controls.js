import {illustrated,setIcon} from './illustrations.js?v=101'
import {ops} from './smart.js?v=101'
const palette=['#d94347','#ffd04a','#128459','#2468c9','#233f40']
const icons='cat dog paw food-drumstick food-apple bowl bowl-mix fish window-shutter window-shutter-open blinds blinds-open blinds-horizontal stop stop-circle pause arrow-up arrow-down lightbulb lightbulb-on lightbulb-group lightbulb-group-off floor-lamp lamp led-strip-variant power power-plug power-socket-eu fireplace fire sofa moon-waning-crescent weather-night weather-sunny home home-automation lock lock-open door door-open garage fan air-conditioner thermometer radiator water water-pump television music speaker play play-pause volume-high bell alarm coffee washing-machine dishwasher robot-vacuum car flash solar-power battery charging-station camera cctv shield menu heart gamepad-variant dinosaur-t-rex'.split(' ')
const asList=x=>x==null?[]:Array.isArray(x)?x:[x]
function typed(value){
 const v=value.trim()
 if(!v)return ''
 if(/^[\[\{"]/.test(v)||/^(true|false|null|-?(0|[1-9]\d*)(\.\d+)?)$/.test(v))return JSON.parse(v)
 return v
}
export function controls(p,index,o={}){
 const q=p.q,t=x=>p.t(x),root=q('fields'),services=p.h.services||{}
 const create=(el,tag,txt='',cls='')=>{let x=document.createElement(tag);x.textContent=txt;x.className=cls;el.append(x);return x}
 const row=el=>create(el,'div','','row')
 const input=(el,v='',kind='text')=>{const x=create(el,'input');x.type=kind;if(kind==='checkbox')x.checked=!!v;else x.value=v;return x}
 const label=(el,s)=>create(el,'label',t(s))
 const field=(el,s,v,kind)=>input(label(el,s),v,kind)
 const pick=(el,s,opts,v)=>{const x=create(label(el,s),'select');for(const [k,n] of Object.entries(opts))x.add(new Option(t(n),k));x.value=v;return x}
 const section=(el,s,open=false)=>{const b=create(el,'details','','actionBox');create(b,'summary',t(s));b.open=open;return b}
 const btn=(el,s,fn)=>{const b=create(el,'button',t(s));b.onclick=()=>{p.dirty=true;fn()};return b}
 const del=el=>btn(el,'×',()=>el.remove())
 const entity=(el,v)=>{const f=input(el,v);f.setAttribute('list','available');f.placeholder=t('Entité');return f}
 const css=create(root,'style');css.textContent='.actionBox{border:1px solid #397073;border-radius:12px;padding:0 10px 8px;margin:9px 0}.actionBox input[type=color]{height:40px;padding:4px}.actionBox .row>button{flex:0 0 auto}.actionBox .row>label{min-width:100px}.actionBox .entry{padding:8px;background:#102e32;border-radius:12px}.actionBox .row input{min-width:74px}.swatch{padding:4px;display:grid;grid-template-columns:repeat(6,1fr);gap:4px}.swatch button{padding:5px}.actionBox summary{color:#ffe486}.buttonDemo{width:96px;aspect-ratio:1;margin:8px auto;display:flex;flex-direction:column;justify-content:center;align-items:center;font-size:13px;font-weight:bold;box-shadow:inset 0 -4px 0 #0002;border:2px solid #ffffff99;overflow:hidden}'
 const fields=['tap','hold','double_tap']
 const old={}
 for(const k of ['tap','hold','path','target','confirm','icon']){old[k]=q('f_'+k);old[k].parentElement.hidden=true}
 const visual=section(root,'Apparence',true)
 const shape=pick(visual,'Forme',{round:'Rond',tile:'Tuile'},o.shape||(o.type?'tile':'round'))
 const demo=row(visual)
 const iconFields=[]
 for(const [key,title,def] of [['','Au repos',palette[index%5]],['active_','Actif','#ffde79']]){
  const block=create(demo,'div'),wrap=create(block,'div','','buttonDemo'),hi=create(wrap,'ha-icon'),name=create(wrap,'span')
  const color=field(block,title,o[key+'color']||(!key&&o.type&&o.shape!=='round'?'#163e40':def),'color')
  const icon=field(block,'Icône',o[key+'icon']||o.icon||'mdi:flash')
  const chooser=section(block,'Choisir')
  const grid=create(chooser,'div','','swatch');grid.style.gridTemplateColumns='repeat(auto-fit,minmax(32px,1fr))'
  chooser.ontoggle=()=>{if(!chooser.open||grid.children.length)return
    for(const n of [...illustrated,...icons.map(k=>'mdi:'+k)]){const b=btn(grid,'',()=>{icon.value=n;paint();chooser.open=false});b.title=n;setIcon(create(b,'ha-icon'),n)}
  }
  iconFields.push({key,icon,color,hi,name,wrap})
 }
 const options=row(visual),showName=field(options,'Afficher le nom',o.show_name!==false,'checkbox'),showValue=field(options,'Afficher la valeur',o.show_value!==false,'checkbox')
 const timer=field(visual,'Verrouillage local (s)',o.cooldown||0,'number');timer.min=0;timer.max=86400
 function paint(){
  for(const {icon,hi,name,wrap,color} of iconFields){
   setIcon(hi,icon.value);name.textContent=showName.checked?q('f_name').value||t('Titre'):''
   wrap.style.borderRadius=shape.value==='round'?'50%':'14px'
   wrap.style.background=color.value
   wrap.style.color=parseInt(color.value.slice(3,5),16)>168?'#112f32':'white'
  }
 }
 root.addEventListener('input',paint);paint()
 function groups(el,source){
  const area=create(el,'div')
  function group(items){
   const g=create(area,'div','','entry'),lines=create(g,'div')
   const line=(c={})=>{
    const f=create(lines,'div'),a=row(f),id=entity(a,c.entity||''),attr=input(a,c.attribute||'');attr.placeholder=t('Attribut facultatif')
    const b=row(f),op=pick(b,'Condition',Object.fromEntries(['eq','ne','gt','ge','lt','le','in'].map(k=>[k,ops[k]])),c.op||'eq'),val=input(b,c.value??'on')
    del(b).onclick=()=>{p.dirty=true;f.remove();if(!lines.children.length)g.remove()}
    f.read=()=>({entity:id.value.trim(),...(attr.value?{attribute:attr.value.trim()}:{}),op:op.value,value:val.value.trim()})
   }
   for(const c of items)line(c)
   btn(g,'+ ET',()=>line())
   g.read=()=>Array.from(lines.children,f=>f.read())
  }
  for(const items of source||[])group(items)
  btn(el,'+ Groupe OU',()=>group([{}]))
  return ()=>Array.from(area.children,g=>g.read())
 }
 const feedback=section(visual,'Conditions de retour')
 const readFeedback=groups(feedback,o.active_conditions)
 const names=Object.entries(services).flatMap(([domain,entries])=>Object.keys(entries).map(k=>domain+'.'+k)).sort()
 const catalog=create(root,'datalist');catalog.id='haActions'
 for(const k of names)catalog.append(new Option(k,k))
 const compact=section(root,'Commandes classiques')
 for(const k of ['target','path','confirm']){const l=old[k].parentElement;l.hidden=false;compact.append(l)}
 function editor(el,init={},nested=false){
  const kinds={'cover-cycle':'Cycle des volets',none:'Rien','perform-action':'Action Home Assistant',toggle:'Inverser','more-info':'Plus d’informations',navigate:'Naviguer'}
  if(!nested)kinds.conditional='Selon les conditions'
  const mode=pick(el,'Action',kinds,init.action==='call-service'?'perform-action':init.action||'none')
  const body=create(el,'div')
  const ask=field(el,'Demander confirmation',!!init.confirmation,'checkbox')
  const question=input(el,init.confirmation?.text||'');question.placeholder=t('Texte de confirmation')
  ask.onchange=()=>question.hidden=!ask.checked;ask.onchange()
  let build
  function draw(v={}){
   body.replaceChildren()
   const kind=mode.value
   if(kind==='conditional'){
    const cond=groups(body,v.conditions)
    const yes=editor(section(body,'Si vrai',true),v.then,true),no=editor(section(body,'Sinon',true),v.else,true)
    build=()=>({conditions:cond(),then:yes(),else:no()})
   }else if(kind==='cover-cycle'){
    const targets=create(body,'div')
    const add=(id='')=>{
     const r=row(targets),f=entity(r,id)
     del(r);r.read=()=>f.value.trim()
    }
    const ids=asList(v.target?.entity_id)
    if(ids.length)ids.forEach(add);else add()
    btn(body,'+ Cible',()=>add())
    build=()=>({target:{entity_id:Array.from(targets.children,r=>r.read())}})
   }else if(kind==='perform-action'){
    const svc=field(body,'Action Home Assistant',v.perform_action||v.service||'')
    svc.setAttribute('list','haActions');svc.placeholder='number.set_value'
    const note=create(body,'p','','hint'),targets=create(body,'div'),params=create(body,'div')
    const addTarget=(key='entity_id',value='')=>{
     const b=row(targets),type=pick(b,'Cible',{entity_id:'Entité',area_id:'Pièce',device_id:'Appareil',floor_id:'Étage',label_id:'Étiquette'},key)
     const id=entity(b,value)
     type.onchange=()=>{id.setAttribute('list',type.value==='entity_id'?'available':'');id.placeholder=type.value}
     type.onchange();del(b)
     b.read=()=>[type.value,id.value.trim()]
    }
    const addParam=(key='',value='')=>{
     const r=row(params),k=input(r,key),f=input(r,typeof value==='string'&&value===''?'':JSON.stringify(value))
     k.placeholder=t('Paramètre');f.placeholder=t('Valeur');del(r)
     if(value==='')f.value=''
     r.read=()=>[k.value.trim(),typed(f.value)]
    }
    for(const [key,ids] of Object.entries(v.target||{}))for(const id of asList(ids))addTarget(key,id)
    for(const [key,val] of Object.entries(v.data||v.service_data||{}))addParam(key,val)
    const tools=row(body)
    btn(tools,'+ Cible',()=>addTarget());btn(tools,'+ Paramètre',()=>addParam())
    const suggestions=create(body,'div','','row')
    svc.oninput=()=>{
     const [d,n]=svc.value.trim().split('.'),desc=services[d]?.[n]
     note.textContent=desc?.description||desc?.name||''
     suggestions.replaceChildren()
     for(const [key,field] of Object.entries(desc?.fields||{})){
      const b=btn(suggestions,'+ '+(field.name||key),()=>addParam(key,field.default??''))
      b.title=field.description||key
     }
    }
    svc.oninput()
    build=()=>{
     const target={},data={}
     for(const r of targets.children){
      const [k,v]=r.read();if(!v)throw Error(t('Cible requise'))
      target[k]=target[k]?[...asList(target[k]),v]:v
     }
     for(const r of params.children){
      const [k,v]=r.read()
      if(!k||['__proto__','prototype','constructor'].includes(k)||Object.hasOwn(data,k))throw Error(t('Paramètre invalide'))
      data[k]=v
     }
     if(names.length&&!names.includes(svc.value.trim()))throw Error(t('Action inconnue')+' '+svc.value)
     return {perform_action:svc.value.trim(),target,data}
    }
   }else if(kind==='navigate'){
    const path=field(body,'Chemin local pour naviguer',v.navigation_path||'/energy')
    build=()=>({navigation_path:path.value})
   }else if(['toggle','more-info'].includes(kind)){
    const id=entity(body,v.entity||'')
    build=()=>id.value?{entity:id.value.trim()}:{}
   }else build=()=>({})
  }
  draw(init);mode.onchange=()=>draw()
  return ()=>({action:mode.value,...build(),...(ask.checked?{confirmation:question.value||init.confirmation?.title?{...(init.confirmation?.title?{title:init.confirmation.title}:{}),text:question.value}:true}:{})})
 }
 const gestures={}
 for(const [i,k] of fields.entries()){
  const key=k+'_action',v=o[key]
  const detail=section(root,['Appui court','Appui long','Double appui'][i],!i)
  const classic=old[k]
  if(classic){
   classic.parentElement.hidden=false;detail.append(classic.parentElement)
   classic.add(new Option(t('Personnaliser'),'custom'))
   if(v||!o.type)classic.value='custom'
  }
  const area=create(detail,'div')
  if(classic){classic.onchange=()=>area.hidden=classic.value!=='custom';classic.onchange()}
  const read=editor(area,v)
  gestures[key]=()=>!classic||classic.value==='custom'?read():null
 }
 return base=>{
  const data={...base,shape:shape.value,show_value:showValue.checked,show_name:showName.checked,cooldown:+timer.value}
  for(const {key,icon,color} of iconFields){data[key+'icon']=icon.value.trim();data[key+'color']=color.value}
  const cond=readFeedback()
  if(cond.length)data.active_conditions=cond
  for(const [key,get] of Object.entries(gestures)){
   const spec=get()
   if(spec){data[key]=spec;if(key!=='double_tap_action')data[key.split('_')[0]]='none'}
  }
  return data
 }
}
