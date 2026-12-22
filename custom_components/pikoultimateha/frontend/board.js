import {setIcon} from './illustrations.js?v=101'
const unknown=x=>x==null||['unknown','unavailable',''].includes(x)
const list=x=>x==null?[]:Array.isArray(x)?x:[x]
// One direction for the whole group. Never toggle each cover independently.
const movements=new Map()
function cycleKey(ids){return 'puiko-cover:'+JSON.stringify([...ids].sort())}
function remember(key,entry){
 movements.set(key,entry)
 try{localStorage.setItem(key,JSON.stringify(entry))}catch{}
}
export function coverStep(ids,states,previous,now=Date.now()){
 const covers=ids.map(id=>states[id])
 if(covers.some(s=>unknown(s?.state)))return null
 const moving=covers.find(s=>['opening','closing'].includes(s.state))
 const open=covers.every(s=>Number(s.attributes?.current_position)>=95)
 const exact=covers.every(s=>Number(s.attributes?.current_position)===100)
 const closed=covers.every(s=>s.state==='closed'||String(s.attributes?.current_position)==='0')
 const age=now-previous?.time
 const recent=age>=0&&age<30000
 const opposite=d=>d==='open_cover'?'close_cover':'open_cover'
 const stop=d=>({method:'stop_cover',direction:d})
 const go=d=>({method:d,direction:d})
 if(recent&&previous.method==='stop_cover'&&age<3000)return go(opposite(previous.direction))
 if(recent&&previous.method==='open_cover'&&age<1500&&!exact)return stop(previous.direction)
 if(moving){
  if(recent&&previous.method!=='stop_cover'&&age<3000)return stop(previous.direction)
  return stop(moving.state==='opening'?'open_cover':'close_cover')
 }
 if(recent&&previous.method==='open_cover'&&!open)return stop(previous.direction)
 if(recent&&previous.method==='close_cover'&&!closed)return stop(previous.direction)
 if(open)return go('close_cover')
 if(closed)return go('open_cover')
 if(previous?.method==='open_cover')return go('close_cover')
 if(previous?.method==='stop_cover')return go(opposite(previous.direction))
 return go('open_cover')
}
function plan(a,states){
 const ids=list(a.target.entity_id),key=cycleKey(ids)
 let prior=movements.get(key)
 try{prior=JSON.parse(localStorage.getItem(key))||prior}catch{}
 const step=coverStep(ids,states,prior)
 return step&&{...step,key,prior}
}
export function evaluate(groups,states){
 // Fail closed on missing state or position, including the fallback branch.
 let result=false
 for(const group of groups){
  let match=true
  for(const c of group){
   const s=states[c.entity]
   const x=c.attribute?s?.attributes?.[c.attribute]:s?.state
   if(unknown(s?.state)||unknown(x))return null
   const y=c.value,op=c.op||'eq'
   if(['gt','lt','ge','le'].includes(op)&&!Number.isFinite(+x))return null
   const eq=String(x)===String(y)
   match=match&&({eq,ne:!eq,in:String(y).split(',').map(s=>s.trim()).includes(String(x)),gt:+x>+y,lt:+x<+y,ge:+x>=+y,le:+x<=+y})[op]
  }
  result=result||match
 }
 return result
}
function actionOf(o,gesture){
 const a=o[gesture+'_action']
 if(a)return a
 const id=o.target||o.entity,legacy=o[gesture]||'none'
 if(legacy==='navigate')return {action:'navigate',navigation_path:o.path}
 if(['press','run'].includes(legacy))return {action:'perform-action',perform_action:id.split('.')[0]+'.'+(legacy==='press'?'press':'turn_on'),target:{entity_id:id}}
 return {action:legacy,entity:id}
}
function preview(card){
 if(card.preview===true||card.isPreview===true||card.cfg.editor||card.cfg.preview)return true
 for(let node=card;node;node=node.parentElement||node.getRootNode()?.host){
  if(['hui-card-preview','hui-dialog-edit-card','hui-card-picker','hui-card-element-editor'].includes(node.localName))return true
 }
 return false
}
const blocked=(card,b)=>!b.isConnected||preview(card)||b.disabled||!card.deck?.contains(b)
function readable(color){
 const v=color.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
 return .2126*v[0]+.7152*v[1]+.0722*v[2]>.37?'#112f32':'#fff'
}
function bind(card,b,o,index){
 let down=null,single=null,ignore=false
 const enabled=k=>actionOf(o,k).action!=='none'
 const notify=msg=>{card.q('output').textContent=card.tr(msg)}
 async function run(gesture){
  if(blocked(card,b))return
  const root=actionOf(o,gesture),h=card.h
  let a=root
  if(root.action==='conditional'){
   const truth=evaluate(root.conditions,h.states)
   if(truth==null)return notify('Cible indisponible')
   a=truth?root.then:root.else
  }
  if(a.action==='none')return
  const key='puiko:'+index+':'+(o.name||o.entity)
  let until=b.until||0
  if(o.cooldown){try{until=Math.max(until,Number(localStorage.getItem(key))||0)}catch{}
   if(Date.now()<until)return notify('Patiente encore un instant')}
  const check=a.confirmation||root.confirmation||o.confirm
  const id=a.entity||o.target||o.entity
  const cycle=a.action==='cover-cycle'
  const step=cycle?plan(a,h.states):null
  if(cycle&&!step)return notify('Cible indisponible')
  const service=cycle?'cover.'+step.method:a.perform_action||a.service
  if(check&&!confirm(check.text||[check.title||card.tr('Confirmer ·'),o.name||id,service||''].join(' ')+' ?'))return
  if(blocked(card,b))return
  if(a.action==='more-info')return card.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}))
  if(a.action==='navigate'){history.pushState(null,'',a.navigation_path);window.dispatchEvent(new Event('location-changed'));return}
  const toggle=a.action==='toggle'
  const [domain,method]=toggle?[id.split('.')[0],'toggle']:service.split('.')
  const target=toggle?{entity_id:id}:a.target
  const data=a.data||a.service_data||{}
  for(const k of list(target?.entity_id||data.entity_id)){
   const s=h.states[k]
   if(!s||s.state==='unavailable'||unknown(s.state)&&!['button','input_button','scene'].includes(k.split('.')[0]))return notify('Cible indisponible')
   if(method==='set_value'&&['number','input_number'].includes(domain)&&(data.value<s.attributes.min||data.value>s.attributes.max))return notify('Valeur hors limites')
  }
  // The next command must remain available while HA acknowledges motion.
  const heldStop=domain==='cover'&&method==='stop_cover'&&o.tap_action?.action==='cover-cycle'&&
    cycleKey(list(target?.entity_id))===cycleKey(list(o.tap_action.target.entity_id))?plan(o.tap_action,h.states):null
  const motion=step||(heldStop?.method==='stop_cover'?heldStop:null)
  const ticket=b.request=(b.request||0)+1
  const sent={method,direction:motion?.direction,time:Date.now()}
  if(motion)remember(motion.key,sent)
  const interruptible=cycle&&method!=='stop_cover'
  b.pending=!interruptible
  b.update(card.h.states)
  if(interruptible){
   for(const delay of [1550,30050])setTimeout(()=>{
    if(b.request===ticket&&b.isConnected)b.update(card.h.states)
   },delay)
  }
  try{
   await h.callService(domain,method,structuredClone(data),target?structuredClone(target):undefined)
   if(ticket!==b.request)return
   if(o.cooldown){b.until=Date.now()+1000*o.cooldown;try{localStorage.setItem(key,String(b.until))}catch{}}
  }catch{
   if(ticket!==b.request)return
   if(motion&&movements.get(motion.key)===sent){
    let current
    try{current=JSON.parse(localStorage.getItem(motion.key))}catch{}
    if(!current||current.time===sent.time&&current.method===sent.method)remember(motion.key,motion.prior||null)
   }
   notify('Commande refusée ou indisponible')
  }
  finally{if(ticket===b.request){b.pending=false;b.update(card.h.states)}}
 }
 const clear=()=>{clearTimeout(single);single=null}
 b.oncontextmenu=e=>{if(enabled('hold'))e.preventDefault()}
 b.onpointerdown=e=>{
  if(e.button!==0||e.isPrimary===false)return
  ignore=false;down={id:e.pointerId,at:performance.now(),x:e.clientX,y:e.clientY}
  if(single)clearTimeout(single)
  const tap=o.tap_action,hold=o.hold_action
  if(tap?.action==='cover-cycle'&&!enabled('double_tap')&&!o.confirm&&!tap.confirmation&&!o.cooldown&&
     (!enabled('hold')||(hold?.perform_action==='cover.stop_cover'&&!hold.confirmation&&
     JSON.stringify(hold.target)===JSON.stringify(tap.target)))&&plan(tap,card.h.states)?.method==='stop_cover'){
    ignore=true;down=null;clear();run('tap')
  }
 }
 const cancel=()=>{ignore=true;down=null;clear()}
 b.onpointermove=e=>{if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>15)cancel()}
 b.onpointercancel=()=>cancel()
 // Touch devices can emit pointerleave after release, before click.
 b.onpointerup=e=>{
  if(!down||e.pointerId!==down.id||e.isPrimary===false||e.button!==0)return
  const r=b.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>=r.right||e.clientY<r.top||e.clientY>=r.bottom||
     Math.hypot(e.clientX-down.x,e.clientY-down.y)>15)return b.onpointercancel()
  down.released=performance.now()
  if(e.pointerType==='touch'||e.pointerType==='pen'){
   ignore=true
   activate(true)
  }
 }
 b.onpointerleave=()=>{if(down&&down.released==null)cancel()}
 b.onclick=e=>{
  if(blocked(card,b))return report("Bouton bloqué")
  if(ignore&&(e.detail||e.pointerType))return
  activate(!!e.detail)
 }
 function activate(detail){
  const long=down&&detail&&(down.released??performance.now())-down.at>=550
  down=null
  if(long&&enabled('hold')){clear();return run('hold')}
  if(!enabled('double_tap')||!detail)return run('tap')
  if(single){clear();return run('double_tap')}
  single=setTimeout(()=>{single=null;run('tap')},320)
 }
}
export function board(card,d,h){
 const root=card.shadowRoot
 if(!card.deck){
   const style=document.createElement('style')
   style.textContent=`
    .deck{display:grid;gap:4px;grid-template-columns:repeat(4,minmax(0,1fr));container-type:inline-size}
    .deck.side{contain:size;grid-template-rows:repeat(4,minmax(0,1fr));min-height:0}
    .deck button{border:1px solid #34706e;background:#163e40;color:#effefc;display:flex;flex-direction:column;justify-content:center;align-items:center;font:600 clamp(10px,3cqw,16px)/1.2 system-ui;gap:3px;overflow:hidden;padding:4px;min-width:0;border-radius:12px;min-height:0;touch-action:manipulation;user-select:none;position:relative}
    .deck:not(.side)>div,.deck:not(.side) button{aspect-ratio:1;width:100%}
    .deck.side button{font-size:clamp(10px,9cqw,16px)}
    .deck button.on{background:#ffde79;color:#12383a}.deck button:active{filter:brightness(1.3)}
    .deck button.missing{color:#b0bebf;background:#344347}
    .deck button>*{max-width:100%;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
    .deck strong{font:inherit;font-weight:700}.deck .ring{aspect-ratio:1;width:44%;max-height:44%;border-radius:100%;background:conic-gradient(#57dbc2 var(--pct),#07292a 0);mask:radial-gradient(circle,transparent 48%,black 50%)}
    .deck .bar{width:90%;height:7px;border-radius:6px;background:linear-gradient(to right,#57dbc2 var(--pct),#07292a var(--pct))}
    .deck .round{border-radius:50%;aspect-ratio:1;align-self:center;justify-self:center;width:96%;height:auto;max-height:100%;border:2px solid #fff9;box-shadow:inset 0 -4px 0 #0002,inset 0 2px 0 #fff2,0 3px 6px #0003;padding:3%;gap:3%;font-weight:800}
    .deck .round ha-icon{--mdc-icon-size:clamp(17px,8cqw,40px);filter:drop-shadow(0 1px 1px #0003)}
    .deck.side .round ha-icon{--mdc-icon-size:clamp(16px,31cqw,42px)}
    .deck .round strong{font-weight:800;line-height:1.2}
    .deck .round:active{transform:translateY(2px)}
    .deck .round.missing{background:#46565c!important;color:white!important}
    .deck button[disabled]{opacity:.85}
    .deck button [hidden]{display:none}
    .deck ha-icon{--mdc-icon-size:clamp(16px,10cqw,30px)}
   `
   card.deck=document.createElement('div')
   if(!root.querySelector("style[data-deck]")){style.dataset.deck="1";root.append(style)};root.append(card.deck)
 }
 const deck=card.deck,key=JSON.stringify([card.trLang,d])
 if(card.boardKey!==key){
  card.boardKey=key;deck.replaceChildren()
  const side=['left','right'].includes(d.layout)
  const rows=d.slots%5===0?5:4,cols=d.slots/rows,width=cols+'fr'
  deck.style.gridTemplateRows=side?'repeat('+rows+',minmax(0,1fr))':''
  deck.style.setProperty('--cols',side?cols:rows)
  card.style.display='grid';card.style.gap='4px'
  card.style.gridTemplateColumns=side?(d.layout==='left'?width+' minmax(0,'+rows+'fr)':'minmax(0,'+rows+'fr) '+width):'minmax(0,1fr)'
  deck.style.order=['left','top'].includes(d.layout)?'-1':'1'
  deck.className=side?'deck side':'deck'
  deck.style.gridTemplateColumns='repeat('+(side?cols:rows)+',minmax(0,1fr))'
  for(let i=0;i<d.slots;i++){
    const o=d.elements[i]
    if(!o||o.type==='empty'){deck.append(document.createElement('div'));continue}
    const b=document.createElement('button')
    b.innerHTML='<ha-icon></ha-icon><div></div><strong></strong><span></span>'
    const [icon,meter,title,val]=b.children
    icon.icon=o.icon;icon.hidden=['gauge','bar'].includes(o.type)
    meter.className=o.type==='gauge'?'ring':o.type==='bar'?'bar':''
    meter.hidden=!meter.className
    b.disabled=!!card.cfg.editor||!!card.cfg.preview
    if(o.shape==='round'){
      b.classList.add('round')
      b.style.setProperty('--art','clamp(16px,calc(41cqw / var(--cols)),48px)')
      b.style.fontSize='clamp(8px,calc(14cqw / var(--cols)),16px)'
      icon.style.setProperty('--mdc-icon-size','clamp(15px,calc(34cqw / var(--cols)),42px)')
    }
    bind(card,b,o,i)
    b.update=states=>{
      b.disabled=!!card.cfg.editor||!!card.cfg.preview||!!b.pending
      const s=states[o.entity],feedback=states[o.state_entity||o.entity]
      const missing=!!o.entity&&(!s||s.state==='unavailable'||unknown(s.state)&&!['button','scene','input_button'].includes(o.entity.split('.')[0]))
      const active=o.active_conditions?evaluate(o.active_conditions,states):feedback?.state===o.active_state
      const cycle=o.tap_action?.action==='cover-cycle'
      const next=cycle?plan(o.tap_action,states):null
      const stale=(cycle&&!next)||active===null||!!o.state_entity&&unknown(feedback?.state)
      b.classList.toggle('on',!!active&&!missing&&!stale)
      b.classList.toggle('missing',missing||stale)
      const palette=['#d94347','#ffd04a','#128459','#2468c9','#233f40']
      const color=active?o.active_color||'#ffde79':o.color||(o.shape==='round'?palette[i%5]:'#163e40')
      b.style.backgroundColor=missing||stale?'':color
      b.style.color=missing||stale?'':readable(color)
      if(!icon.hidden)setIcon(icon,active&&o.active_icon||o.icon)
      title.hidden=o.show_name===false
      val.hidden=o.show_value===false&&!(stale||missing)
      title.textContent=o.name||s?.attributes.friendly_name||o.target||card.tr('Action')
      val.textContent=missing||stale?card.tr('Indispo.'):s?[s.state,s.attributes.unit_of_measurement].filter(Boolean).join(' '):''
      if(o.type==='toggle'&&!missing&&!stale)val.textContent=active?card.tr('Actif'):card.tr('Inactif')
      if(next){
        const label=card.tr({stop_cover:'Arrêter',open_cover:'Ouvrir',close_cover:'Fermer'}[next.method])
        if(!o.name)title.textContent=label
        if(next.method==='stop_cover'&&!icon.hidden)setIcon(icon,'puiko:stop')
        b.title=o.name?o.name+' · '+label:label
      }else b.title=title.textContent+' '+val.textContent
      b.setAttribute('aria-label',b.title)
      if(o.shape==='round')title.style.fontSize='clamp(7px,calc('+Math.min(14,138/Math.max(1,title.textContent.length))+'cqw / var(--cols)),16px)'
      const percent=100*(Number(s?.state)-o.min)/(o.max-o.min)
      meter.style.setProperty('--pct',(Number.isFinite(percent)?Math.min(100,Math.max(0,percent)):0)+'%')
    }
    deck.append(b)
  }
 }
 for(const b of deck.children)b.update?.(h.states)
}
