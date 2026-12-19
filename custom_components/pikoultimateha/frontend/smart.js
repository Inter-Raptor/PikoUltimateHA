// Controls shared by the two rule editors. Input values never become markup.
export const ops={eq:'=',gt:'>',lt:'<',range:'[ … ]',ne:'≠',ge:'≥',le:'≤',outside:'Hors plage',in:'Parmi (a,b,c)',contains:'Contient',available:'Disponible',unavailable:'Indisponible'}
export const numeric=k=>['gt','lt','ge','le','range','outside'].includes(k)
export const bounds=k=>['range','outside'].includes(k)
export function hit(x,f){
 if(!f)return false
 const ok=x!=null&&!['unknown','unavailable',''].includes(x)
 if(f.op==='available')return ok
 if(f.op==='unavailable')return !ok
 if(!ok||numeric(f.op)&&!Number.isFinite(+x))return false
 const a=f.target,b=f.upper
 return {eq:x===a,ne:x!==a,in:a.split(',').map(s=>s.trim()).includes(x),contains:x.toLowerCase().includes(a.toLowerCase()),gt:+x>+a,lt:+x<+a,ge:+x>=+a,le:+x<=+a,range:+x>=+a&&+x<=b,outside:+x<+a||+x>b}[f.op]
}
const triggers={state:'Condition continue',enter:'Devient',leave:'Quitte',from_to:'Passe de A à B',changed:'Change de valeur',rising:'Franchit ↑',falling:'Franchit ↓',first:'Première activation',last:'Dernière extinction',cycle_start:'Cycle · début',cycle_active:'Cycle · en cours',cycle_end:'Cycle · fin'}
export function advanced(p,r,alerts,picked,actions,groups,ui){
 const q=p.q,t=k=>p.t(k),a=r?.advanced||{},cfg=p.data.settings
 const add=(parent,tag,text='',cls='')=>{let el=document.createElement(tag);el.className=cls;el.textContent=text;parent.append(el);return el}
 const box=add(q('advanced'),'div')
 const fields={},controls={}
 function field(parent,k,label,kind,init='',max=86400,min=0){
  const wrap=add(parent,'label',t(label)),select=typeof kind==='object'
  const f=add(wrap,select?'select':'input');f.id='adv_'+k
  if(select)for(const [v,n] of Object.entries(kind))f.add(new Option(t(n),v))
  else f.type=kind
  if(kind==='checkbox')f.checked=a[k]??init
  else f.value=a[k]??init
  if(kind==='number'){f.min=min;f.max=max;f.step=k.endsWith('_w')?'any':1}
  fields[k]=()=>kind==='checkbox'?f.checked:kind==='number'?+f.value:f.value.trim()
  controls[k]=wrap
  return f
 }
 const row=b=>add(b,'div','','row')
 function timer(input){
  const slot=row(input.parentElement);slot.append(input)
  const scale=add(slot,'select')
  for(const [v,n] of [[1,'s'],[60,'min'],[3600,'h']])scale.add(new Option(n,v))
  scale.onchange=()=>{input.max=Math.floor((input.id==='delay'?86400:604800)/+scale.value)}
  return ()=>+input.value*+scale.value
 }
 const delay=timer(q('delay'))
 const cool=timer(field(box,'cooldown','Délai avant réactivation','number',0,604800))
 add(box,'p',t('Une fermeture avant le délai annule le décompte.'),'hint')
 const tr=field(box,'trigger','Déclenchement',triggers,'state')
 const hint=add(box,'p','','hint')
 const before=field(box,'before','État de départ A','text')
 const gp=field(box,'group','Groupe',{groups:'ET / OU',any:'Au moins une',all:'Toutes',none:'Aucune',count:'Nombre exact'},'groups')
 field(box,'count','Nombre exact','number',1,30,1)
 const cycle=add(box,'div','','source')
 for(const [k,l,v,s] of [['start','Début ≥ W',20,120],['stop','Fin ≤ W',5,300]]){
  const b=row(cycle)
  field(b,k+'_w',l,'number',v,10000000,-10000000)
  field(b,k+'_s','Confirmation (s)','number',s)
 }
 const schedule=add(box,'details')
 add(schedule,'summary',t('Calendrier'))
 let b=row(schedule)
 field(b,'start','De','time');field(b,'end','À','time')
 const days=add(schedule,'div','','row')
 const weekdays=Array.from({length:7},(_,i)=>{
  let label=add(days,'label',new Intl.DateTimeFormat(cfg.language,{weekday:'short'}).format(new Date(2024,0,1+i)))
  const f=add(label,'input');f.type='checkbox';f.checked=a.days?.includes(i)??false;return f
 })
 b=row(schedule)
 for(const [label,start,end] of [['Lun–Ven',0,5],['Week-end',5,7],['Tous les jours',0,7]]){
  add(b,'button',t(label)).onclick=()=>{weekdays.forEach((f,i)=>f.checked=i>=start&&i<end);p.dirty=true}
 }
 field(schedule,'date','Date annuelle (MM-JJ)','text').placeholder='12-25'
 field(schedule,'sun','Soleil',{'':'—',day:'Jour',night:'Nuit'})
 field(box,'person','Personne','text')
 const flags=add(box,'details');add(flags,'summary',t('Priorité et diagnostic'))
 for(const [key,label,init] of [['interrupt','Interrompre',true],['resume','Reprendre',true],['queue','Attendre son tour',false],['debug','Historique technique',false]])field(flags,key,label,'checkbox',init)
 if(alerts){
  field(box,'duration','Afficher la durée','checkbox',false)
  field(box,'snooze','Suspension (s)','number',600,86400,1)
  const pr=field(box,'presence','Rappel sur présence (off → on)','text')
  const list=add(box,'datalist');list.id='motionList';pr.setAttribute('list',list.id)
  for(const k of Object.keys(p.h.states))if(k.startsWith('binary_sensor.'))list.append(new Option(p.h.states[k].attributes.friendly_name||k,k))
  field(box,'color','Couleur','color','#ffb54d')
 }else{
  field(box,'wake','Animer le réveil','checkbox',false)
  field(box,'mute_sleep','Bloquer pendant le sommeil','checkbox',false)
 }
 const pool=q('messages')
 function line(value=''){
  const group=row(pool),f=add(group,'input');f.maxLength=120;f.value=value;f.placeholder=t('Message')
  add(group,'button','×').onclick=()=>{group.remove();p.dirty=true}
  return f
 }
 for(const v of a.messages||[])line(v)
 q('moreMessages').onclick=()=>{if(pool.children.length<25)line().focus()}
 let target=q('message')
 q('body').addEventListener('focusin',e=>{if(e.target===q('message')||pool.contains(e.target)&&e.target.tagName==='INPUT')target=e.target})
 const tokens=q('tokens')
 for(const k of ['valeur','unité','nom','animal','heure','durée','ancienne_valeur','personne','zone']){
  add(tokens,'button','{'+k+'}').onclick=()=>{
   if(!target.isConnected)target=q('message')
   target.setRangeText('{'+k+'}',target.selectionStart,target.selectionEnd,'end');target.focus();target.dispatchEvent(new Event('input',{bubbles:true}))
  }
 }
 const variants=structuredClone(a.variants||{})
 let refresh=()=>{}
 if(!alerts){
  const mixed=field(box,'mixed','Mélanger les catégories','checkbox',false)
  const section=add(box,'div')
  const other=add(section,'select')
  other.add(new Option(t('Ajouter une animation'),''))
  for(const [cat,[label,...list]] of Object.entries(groups)){
   const group=add(other,'optgroup');group.label=t(label)
   for(const k of list)if(!['hello','fire','leak','sleep'].includes(k))group.append(new Option(t(actions[k][0]),k))
  }
  const specs=add(box,'div')
  other.onchange=()=>{if(other.value)picked.add(other.value);other.value='';refresh()}
  mixed.onchange=()=>{if(!mixed.checked)for(const k of picked)if(!groups[q('category').value].includes(k))picked.delete(k);refresh()}
  refresh=()=>{
   const base=q('action').value
   mixed.disabled=['hello','fire','leak','sleep'].includes(base)
   if(mixed.disabled)mixed.checked=false
   section.hidden=!mixed.checked
   other.disabled=!mixed.checked
   q('impact').hidden=mixed.checked
   specs.replaceChildren()
   for(const k of picked){
    const [, ,need]=actions[k],v=variants[k]??={}
    const item=add(specs,'details')
    add(item,'summary',t(actions[k][0])+(mixed.checked&&need?' · '+t(groups[need]?.[0]||need):''))
    if(mixed.checked&&need){
     const f=add(add(item,'label',t('Points par action')),'input')
     f.type='number';f.min=-100;f.max=100;f.value=v.amount??cfg.gains[need]
     f.oninput=()=>v.amount=+f.value
    }
    const lines=add(add(item,'label',t('Messages spécifiques · un par ligne')),'textarea')
    lines.style.cssText='width:100%;box-sizing:border-box;color:inherit;background:#102e32;padding:8px'
    lines.value=(v.messages||[]).join('\n')
    lines.oninput=()=>v.messages=lines.value.split('\n').map(s=>s.trim()).filter(Boolean)
    if(k!==base)add(item,'button',t('Retirer')).onclick=()=>{picked.delete(k);p.dirty=true;refresh()}
   }
   for(const b of q('thumbnails')?.children||[]){
    const on=picked.has(b.dataset.key);b.setAttribute('aria-pressed',String(on));b.classList.toggle('gold',on)
    b.lastChild.textContent=(on?'✓ ':'')+t(actions[b.dataset.key][0])
   }
   q('selection').textContent=[...picked].map(k=>t(actions[k][0])).join(' / ')
  }
 }
 function update(){
  const k=tr.value,isCycle=k.startsWith('cycle'),state=k==='state',event=!state&&k!=='cycle_active'
  cycle.hidden=!isCycle;controls.before.hidden=k!=='from_to'
  controls.group.hidden=!state;controls.count.hidden=!state||gp.value!=='count'
  hint.textContent=t(isCycle?'Une seule entité en watts. Les seuils ci-dessous remplacent sa condition.':state?'La condition doit rester vraie pendant tout le délai.':['first','last'].includes(k)?'Toutes les entités forment un groupe.':'Première entité · cible B ou seuil. Les suivantes sont obligatoires.')
  if(event){q('mode').value='once';q('gain_mode').value='instant'}
  q('mode').parentElement.hidden=event
  ui()
  for(const [i,el] of [...q('selected').querySelectorAll('.condition')].entries()){
   const single=!state&&!['first','last'].includes(k)&&i===0
   const op=el.querySelector('select')
   if(!op)continue
   op.parentElement.hidden=single&&(isCycle||k==='changed')
   op.hidden=single
   if(single&&!isCycle&&k!=='changed'){
    if(op.value!=='eq'){op.value='eq';el.oninput()}
    el.querySelector('input').placeholder=k==='from_to'?'B':t('État ou seuil')
   }
  }
  if(event)q('gainBox').hidden=true
  if(controls.wake)controls.wake.hidden=q('action').value!=='sleep'
  refresh()
 }
 tr.onchange=gp.onchange=update
 update()
 return {update,variants,read(o){
  const d=Object.fromEntries(Object.entries(fields).map(([k,f])=>[k,f()]))
  d.cooldown=cool();o.delay=delay()
  if(d.trigger==='from_to'&&!d.before)throw Error(t('État de départ A'))
  if(!d.trigger.startsWith('cycle'))for(const k of ['start_s','start_w','stop_s','stop_w'])delete d[k]
  if(d.group!=='count')delete d.count
  if(d.trigger!=='from_to')delete d.before
  d.days=weekdays.flatMap((f,i)=>f.checked?[i]:[])
  d.messages=[...pool.querySelectorAll('input')].map(e=>e.value.trim()).filter(Boolean)
  if(!d.mixed&&!a.variants)for(const v of Object.values(variants))delete v.amount
  if(d.mixed&&picked.size>1&&picked.has('sleep'))throw Error(t('Dormir'))
  d.variants=Object.fromEntries([...picked].filter(k=>variants[k]).map(k=>[k,variants[k]]))
  if(d.trigger.startsWith('cycle')&&o.sources.length!==1)throw Error(t('Une seule entité en watts. Les seuils ci-dessous remplacent sa condition.'))
  if(!['state','cycle_active'].includes(d.trigger)){o.mode='once';o.gain_mode='instant'}
  o.advanced=d
 }}
}
export function diagnostics(p,list,rows){
 const t=k=>p.t(k)
 const details=document.createElement('details'),logs=document.createElement('div')
 details.innerHTML='<summary></summary>';details.firstChild.textContent=t('Historique technique')
 details.append(logs);list.after(details)
 const fields=rows.map(([el,r])=>{const f=document.createElement('p');f.className='hint';el.append(f);return [r,f]})
 const tick=async()=>{
  if(!list.isConnected)return
  try{
   const data=await p.h.callWS({type:'pikoultimateha/status'})
   if(!list.isConnected||!data?.last)return
   for(const [r,f] of fields){
    const last=data.last[r.id],wait=data.wait[r.id]
    const text=(wait?t('Dans')+' '+Math.max(0,Math.ceil(wait-data.now))+' s · ':'')+t('Dernier déclenchement')+' · '+(last?new Date(last*1000).toLocaleString(p.data.settings.language):'—')
    if(f.textContent!==text)f.textContent=text
   }
   if(details.open)logs.replaceChildren(...data.logs.map(x=>{
    const el=document.createElement('p')
    el.textContent=[new Date(x.at*1000).toLocaleString(p.data.settings.language),x.label,x.source,x.value,x.action,x.text,Math.round(x.points*100)/100+' pts',t(x.reason)].filter(Boolean).join(' · ')
    return el
   }))
   setTimeout(tick,Object.keys(data.wait).length?1000:5000)
  }catch{}
 }
 details.ontoggle=()=>{if(details.open)logs.textContent='…'}
 tick()
}
