// YAML is converted and validated by the admin-only Home Assistant endpoint.
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const stable=value=>JSON.stringify(value,(_,o)=>o&&typeof o==='object'&&!Array.isArray(o)?Object.fromEntries(Object.keys(o).sort().map(k=>[k,o[k]])):o)
function differences(a,b,path='',out=[]){
 if(stable(a)===stable(b))return out
 if(a&&b&&typeof a==='object'&&typeof b==='object'){
   for(const k of new Set([...Object.keys(a),...Object.keys(b)]))differences(a[k],b[k],path+(path?'.':'')+k,out)
 }else out.push(path+' · '+(a===undefined?'∅':stable(a))+' → '+(b===undefined?'∅':stable(b)))
 return out
}
const scopeName={full:'Configuration complète',animal:'Animal',rule:'Règle',reactions:'Réactions',alerts:'Alertes',dashboard:'Tableau des cases',element:'Case'}
export async function yamlEditor(panel,scope,idx=0,opt={}){
 const call=args=>panel.h.callWS({type:'pikoultimateha/yaml',scope,index:idx,alert:!!opt.alert,...args})
 const initial=panel.data.settings, rev=panel.data.revision
 const modal=document.createElement('dialog')
 panel.shadowRoot.append(modal)
 modal.innerHTML=`<style>
 dialog.yam{width:min(850px,95vw);max-width:95vw;max-height:92dvh;background:#113336;color:#fff9de;border:1px solid #40867e;border-radius:20px;padding:16px;box-sizing:border-box}
 dialog.yam::backdrop{background:#021e22bd} .yam h2{margin:0}.yam button{padding:9px;font-size:14px}.yam pre{margin:0}
 .yam .sourcebox{position:relative;background:#081e26;border-radius:12px;overflow:hidden;height:42dvh}
 .yam textarea,.yam .paint,.yam .nums{position:absolute;inset:0;box-sizing:border-box;white-space:pre;tab-size:2;font:14px/21px monospace;padding:12px 10px 24px;margin:0;border:none;overflow:auto}
 .yam textarea,.yam .paint{left:46px;width:calc(100% - 46px);height:100%}.yam textarea{resize:none;caret-color:white;color:transparent;background:transparent;-webkit-text-fill-color:transparent}.yam textarea::selection{background:#318bb966}
 .yam .paint,.yam .nums{pointer-events:none;color:#ffdd93;scrollbar-width:none}.yam .nums{width:46px;text-align:right;background:#0d292e;color:#79a5a9;overflow:hidden}
 .yam .paint b{color:#65dfce}.yam .paint i{color:#a0b7bc}.yam .result{white-space:pre-wrap;overflow-wrap:anywhere;max-height:23vh;overflow:auto;color:#fce7ab;font-size:14px}
 .yam .bad{color:#ffb6a0}.yam input[type=file]{display:none}
 </style><h2></h2><p class=hint>Les modifications restent en brouillon jusqu’à l’enregistrement. Vérifie le résumé avant de valider.</p>
 <div class=row><button id=copy>Copier</button><button id=paste>Coller</button><button id=import>Importer</button><input id=file type=file accept=".yaml,.yml,.txt"><button id=download>Exporter</button><button id=undo>↶ Annuler</button><button id=redo>↷ Rétablir</button></div>
 <div class=sourcebox><pre class=nums aria-hidden=true></pre><pre class=paint aria-hidden=true></pre><textarea aria-label="Code YAML" wrap=off autocapitalize=off autocomplete=off spellcheck=false></textarea></div>
 <div class=row><select id=strategy aria-label="Mode d’import"></select><button id=check>Vérifier</button></div>
 <div role=status class=result></div><div class=row><button id=cancel>Fermer</button><button id=form>Vers le formulaire</button><button class=gold disabled id=commit>Enregistrer</button></div>`
 modal.className='yam'
 const q=s=>modal.querySelector(s),t=q('textarea'),status=q('.result'),mode=q('#strategy')
 q('h2').textContent='YAML · '+panel.t(scopeName[scope])
 const list=['alerts','reactions'].includes(scope)
 const single=scope==='rule'||scope==='element'
 const alert=scope==='alerts'||opt.alert
 const tab=scope==='animal'?'home':scope==='full'?'yamlTab':['dashboard','element'].includes(scope)?'links':alert?'alerts':'rules'
 q('#form').hidden=!opt.form
 mode.add(new Option(single&&opt.new?'Ajouter':'Remplacer cette section','replace'))
 if(list||single&&!opt.new)mode.add(new Option('Ajouter une copie','append'))
 if(list)mode.add(new Option('Fusionner par identifiant','merge'))
 if(opt.partial){mode.value='merge';mode.options[0].disabled=true}
 mode.hidden=mode.length===1
 const show=(s,bad=false)=>{status.textContent=panel.t(s);status.classList.toggle('bad',bad)}
 let base='',dirty=false,checked=null,epoch=0
 function invalidate(){checked=null;epoch++;q('#commit').disabled=true;show('')}
 function sync(){q('.paint').scrollTop=q('.nums').scrollTop=t.scrollTop;q('.paint').scrollLeft=t.scrollLeft}
 function paint(){
   invalidate();dirty=t.value!==base
   const lines=t.value.split('\n')
   q('.nums').textContent=lines.map((_,i)=>i+1).join('\n')+'\n '
   q('.paint').innerHTML=lines.map(line=>esc(line).replace(/^(\s*(?:-\s+)*[\w.-]+:)(?=\s|$)/,'<b>$1</b>').replace(/^(\s*#.*)$/,'<i>$1</i>')).join('\n')+'\n '
   sync()
 }
 const close=()=>{modal.close();modal.remove()}
 q('#cancel').onclick=()=>{if(!dirty||confirm(panel.t('Abandonner ce brouillon YAML ?')))close()}
 modal.oncancel=e=>{e.preventDefault();q('#cancel').click()}
 modal.showModal();t.readOnly=true
 try{
  base=await call(opt.history!=null?{history:opt.history}:{settings:opt.cfg||initial})
  t.value=base;paint();t.readOnly=false
 }catch(e){show(e.message,true);return}
 t.oninput=paint;t.onscroll=sync;mode.onchange=invalidate
 const insert=s=>{t.focus();document.execCommand('insertText',false,s);paint()}
 t.onkeydown=e=>{if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();insert('  ')}}
 for(const a of ['undo','redo'])q('#'+a).onclick=()=>{t.focus();document.execCommand(a);paint()}
 q('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(t.value)}catch{t.focus();t.select();if(!document.execCommand('copy'))return show('Utilise Ctrl+C sur la sélection.')}show('YAML copié')}
 q('#paste').onclick=async()=>{try{insert(await navigator.clipboard.readText())}catch{t.focus();show('Colle directement dans le texte avec Ctrl+V ou le menu du téléphone.')}}
 q('#import').onclick=()=>q('#file').click()
 q('#file').onchange=async e=>{const f=e.target.files[0];if(!f)return;if(f.size>1500000)return show('Fichier trop volumineux',true);const s=await f.text();t.select();insert(s);e.target.value=''}
 q('#download').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t.value],{type:'text/yaml;charset=utf-8'}));a.download='puiko-'+scope+'.yaml';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}
 async function check(){
  invalidate();const ticket=epoch;show('Validation…')
  try{
   const obj=await call({text:t.value})
   if(ticket!==epoch)return
   let c=structuredClone(scope==='element'&&opt.cfg?opt.cfg:initial)
   if(scope==='full')c=obj
   if(scope==='animal')Object.assign(c,obj)
   if(scope==='dashboard')c.dashboard=obj
   if(scope==='element'){
    let es=c.dashboard.elements
    while(es.length<idx)es.push({type:'empty'});if(mode.value==='append')es.push(obj);else es[idx]=obj
    if(es.length>c.dashboard.slots)throw Error(panel.t('Plus de place. Augmente le nombre de cases.'))
   }
   if(scope==='rule'){
    if(mode.value==='append'||opt.new){delete obj.id;c.rules.push(obj)}
    else {obj.id=c.rules[idx].id;c.rules[idx]=obj}
   }
   if(list){
    const same=r=>(r.action==='info')===!!alert
    let lane=c.rules.filter(same)
    if(mode.value==='replace')lane=obj
    else for(const row of obj){
      const i=lane.findIndex(x=>x.id===row.id)
      if(mode.value==='merge'&&i>=0)lane[i]=row
      else {if(mode.value==='append')delete row.id;lane.push(row)}
    }
    c.rules=[...c.rules.filter(r=>!same(r)),...lane]
   }
   if(c.rules.length>100)throw Error('Maximum 100 règles')
   const ids=c.rules.map(r=>r.id).filter(Boolean)
   if(new Set(ids).size!==ids.length)throw Error('Identifiant déjà utilisé dans une autre liste.')
   const extra=[]
   const gather=g=>g?.flat().forEach(x=>extra.push(x.entity))
   for(const tile of c.dashboard.elements){
     gather(tile.active_conditions)
     for(const key of ['tap_action','double_tap_action','hold_action']){
       const spec=tile[key]
       if(!spec)continue
       gather(spec.conditions)
       for(const action of spec.action==='conditional'?[spec.then,spec.else]:[spec]){
         const ids=action.target?.entity_id||action.data?.entity_id||action.service_data?.entity_id||action.entity
         if(ids)extra.push(...[ids].flat())
         const name=action.perform_action||action.service
         if(name&&panel.h.services&&Object.keys(panel.h.services).length){
           const [d,n]=name.split('.')
           if(!panel.h.services[d]?.[n])throw Error(panel.t('Action inconnue')+' '+name)
         }
       }
     }
   }
   const missing=[...new Set([...extra,c.weather,...c.rules.flatMap(r=>[...r.sources,r.advanced?.presence]),...c.dashboard.elements.flatMap(x=>[x.entity,x.target,x.state_entity])].filter(s=>s&&!panel.h.states[s]))]
   const summary=[]
   const seen=new Set()
   for(const {id,label,...rule} of c.rules){
     const key=stable(rule)
     if(seen.has(key))summary.push('⚠ '+panel.t('Doublon')+' · '+(label||rule.action))
     seen.add(key)
   }
   for(const [name,oldRows,rows] of [['Réactions',initial.rules.filter(r=>r.action!=='info'),c.rules.filter(r=>r.action!=='info')],['Alertes',initial.rules.filter(r=>r.action==='info'),c.rules.filter(r=>r.action==='info')]]){
    const find=r=>oldRows.find(x=>x.id===r.id)
    const plus=rows.filter(r=>!find(r)),minus=oldRows.filter(x=>!rows.some(r=>r.id===x.id)),changed=rows.filter((r,i)=>find(r)&&(find(r)!==oldRows[i]||stable(r)!==stable(find(r))))
    summary.push(panel.t(name)+' · '+panel.t('Ajouts')+' +'+plus.length+' · '+panel.t('Modifications ou déplacements')+' '+changed.length+' · '+panel.t('Suppressions')+' −'+minus.length)
    for(const [sign,items] of [['+',plus],['−',minus],['~',changed]])for(const r of items)summary.push(sign+' '+(r.label||r.message))
   }
   const {rules:oldRules,...before}=initial,{rules:newRules,...after}=c
   summary.push(...differences(before,after))
   for(const r of newRules){
     const old=oldRules.find(x=>x.id===r.id)
     if(old)summary.push(...differences(old,r,r.label||r.message))
   }
   summary.push(c.name+' · '+c.animal+' · '+c.dashboard.elements.length+' '+panel.t('Cases')+' · '+c.dashboard.layout)
   if(missing.length)summary.push(panel.t('Entités absentes de cet écran ·')+' '+missing.join(', '))
   checked={c,obj};q('#commit').disabled=false;show(summary.join('\n'));return checked
  }catch(e){if(ticket===epoch)show(e.message||String(e),true)}
 }
 q('#check').onclick=check
 q('#form').onclick=async()=>{const data=await check();if(data){close();opt.form(data.obj)}}
 q('#commit').onclick=async()=>{
  if(!checked||rev!==panel.data.revision)return show('Recharge les réglages avant de continuer.',true)
  if(!confirm(panel.t('Appliquer les modifications vérifiées ? La configuration précédente sera conservée.')))return
  const c=checked.c; q('#commit').disabled=true
  if(await panel.save(c,tab))close()
  else {show(panel.q('toast').textContent||panel.t('Recharge les réglages.'),true);q('#commit').disabled=false}
 }
}
