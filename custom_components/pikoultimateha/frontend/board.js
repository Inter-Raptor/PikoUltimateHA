export function board(card,d,h){
 const root=card.shadowRoot
 if(!card.deck){
   const style=document.createElement('style')
   style.textContent=`
    .deck{display:grid;gap:4px;grid-template-columns:repeat(4,minmax(0,1fr));container-type:inline-size}
    .deck.side{grid-template-rows:repeat(4,minmax(0,1fr));min-height:0}
    .deck button{border:1px solid #34706e;background:#163e40;color:#effefc;display:flex;flex-direction:column;justify-content:center;align-items:center;font:600 clamp(10px,3cqw,16px)/1.2 system-ui;gap:3px;overflow:hidden;padding:4px;min-width:0;border-radius:12px;min-height:0;touch-action:manipulation;user-select:none;position:relative}
    .deck:not(.side) button{aspect-ratio:1;width:100%}
    .deck.side button{font-size:clamp(10px,9cqw,16px)}
    .deck button.on{background:#ffde79;color:#12383a}.deck button:active{filter:brightness(1.3)}
    .deck button.missing{color:#b0bebf;background:#344347}
    .deck button>*{max-width:100%;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
    .deck strong{font:inherit;font-weight:700}.deck .ring{aspect-ratio:1;width:44%;max-height:44%;border-radius:100%;background:conic-gradient(#57dbc2 var(--pct),#07292a 0);mask:radial-gradient(circle,transparent 48%,black 50%)}
    .deck .bar{width:90%;height:7px;border-radius:6px;background:linear-gradient(to right,#57dbc2 var(--pct),#07292a var(--pct))}
    .deck ha-icon{--mdc-icon-size:clamp(16px,10cqw,30px)}
   `
   card.deck=document.createElement('div')
   if(!root.querySelector("style[data-deck]")){style.dataset.deck="1";root.append(style)};root.append(card.deck)
 }
 const deck=card.deck,key=JSON.stringify([card.trLang,d])
 if(card.boardKey!==key){
  card.boardKey=key;deck.replaceChildren()
  const side=['left','right'].includes(d.layout)
  const width=d.slots===8?'2fr':'1fr'
  card.style.display='grid';card.style.gap='4px'
  card.style.gridTemplateColumns=side?(d.layout==='left'?width+' 4fr':'4fr '+width):'minmax(0,1fr)'
  deck.style.order=['left','top'].includes(d.layout)?'-1':'1'
  deck.className=side?'deck side':'deck'
  deck.style.gridTemplateColumns='repeat('+(side?d.slots/4:4)+',minmax(0,1fr))'
  for(let i=0;i<d.slots;i++){
    const o=d.elements[i]
    if(!o||o.type==='empty'){deck.append(document.createElement('div'));continue}
    const b=document.createElement('button')
    b.innerHTML='<ha-icon></ha-icon><div></div><strong></strong><span></span>'
    const [icon,meter,title,val]=b.children
    icon.icon=o.icon;icon.hidden=['gauge','bar'].includes(o.type)
    meter.className=o.type==='gauge'?'ring':o.type==='bar'?'bar':''
    meter.hidden=!meter.className
    b.disabled=!!card.cfg.editor
    let at=0
    b.onpointerdown=e=>{at=performance.now()}
    b.onpointercancel=()=>at=0
    b.oncontextmenu=e=>{if(o.hold!=='none')e.preventDefault()}
    b.onclick=async e=>{
      if(card.cfg.editor||card.cfg.preview||b.disabled)return
      const act=(e.detail&&at&&performance.now()-at>=550&&o.hold!=='none')?o.hold:o.tap
      at=0
      const id=o.target||o.entity
      if(act==='none'||o.confirm&&!confirm(card.tr('Confirmer ·')+' '+(o.name||id||o.path)+' ?'))return
      if(act==='more-info')return card.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}))
      if(act==='navigate'){history.pushState(null,'',o.path);window.dispatchEvent(new Event('location-changed'));return}
      const domain=id.split('.')[0]
      if(!card.h.states[id]||['unknown','unavailable'].includes(card.h.states[id].state))return card.q('output').textContent=card.tr('Cible indisponible')
      b.disabled=true
      try{await card.h.callService(domain,act==='press'?'press':act==='run'?'turn_on':'toggle',{entity_id:id})}
      catch{card.q('output').textContent=card.tr('Commande refusée ou indisponible')}
      finally{b.disabled=false}
    }
    b.update=states=>{
      const s=states[o.entity],feedback=states[o.state_entity||o.entity]
      if(b.src===s&&b.feedback===feedback&&b.ready)return
      b.ready=true;b.src=s;b.feedback=feedback
      const missing=!!o.entity&&(!s||['unknown','unavailable'].includes(s.state))
      const stale=!!o.state_entity&&(!feedback||['unknown','unavailable'].includes(feedback.state))
      b.classList.toggle('on',!stale&&!missing&&feedback?.state===o.active_state)
      b.classList.toggle('missing',missing||stale)
      title.textContent=o.name||s?.attributes.friendly_name||o.target||card.tr('Action')
      val.textContent=missing||stale?card.tr('Indispo.'):s?[s.state,s.attributes.unit_of_measurement].filter(Boolean).join(' '):''
      if(o.type==='toggle'&&!missing&&!stale)val.textContent=feedback?.state===o.active_state?card.tr('Actif'):card.tr('Inactif')
      b.title=title.textContent+' '+val.textContent
      const percent=100*(Number(s?.state)-o.min)/(o.max-o.min)
      meter.style.setProperty('--pct',(Number.isFinite(percent)?Math.min(100,Math.max(0,percent)):0)+'%')
    }
    deck.append(b)
  }
 }
 for(const b of deck.children)b.update?.(h.states)
}
