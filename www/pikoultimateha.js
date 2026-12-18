const icons={hello:'👋',done:'✅',clean:'🧹',coffee:'☕',mail:'✉️',fire:'🔥',air:'🫧',sneeze:'🌾',cold:'🧣',heat:'🌡️',info:'💬',power:'⚡',toilet:'🧻',charge:'🔋',leak:'💧',food:'🍎',wash:'🧼',clock:'⏰',music:'🎵',play:'🎮'}
const skies={sunny:'Soleil','clear-night':'Nuit claire',partlycloudy:'Éclaircies',cloudy:'Nuageux',fog:'Brouillard',snowy:'Neige','snowy-rainy':'Pluie et neige',pouring:'Forte pluie',rainy:'Pluie',lightning:'Orage','lightning-rainy':'Pluie et orages',windy:'Vent','windy-variant':'Vent',hail:'Grêle',exceptional:'Temps exceptionnel'}
class Ultimate extends HTMLElement{
 static getStubConfig(){return {entity:'sensor.pikoultimateha',animal:'dino'}}
 getCardSize(){return 7}
 setConfig(c){
 this.cfg=c
 if(!this.shadowRoot){
 const root=this.attachShadow({mode:'open'})
 this.q=s=>root.querySelector(s)
 root.innerHTML=`<style>
 :host{display:block;color:#fff9e6;font:600 14px system-ui}
 article{position:relative;overflow:hidden;border-radius:5cqw;background:#124542;container-type:inline-size;aspect-ratio:1}
 iframe,.veil,.fx{position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:none}
 .snow{background:#a3ceff28}.hot{background:linear-gradient(#ff922595,#ffdb5b22 70%)}.rain{background:#34446944}
 .fx i{position:absolute;top:-10%;animation:fall linear infinite;color:white;font-style:normal;text-shadow:0 1px 5px #3477}
 @keyframes fall{to{transform:translate(5cqw,115cqw) rotate(60deg)}}
 header,footer{position:absolute;left:4%;right:4%;display:flex;align-items:center;justify-content:space-between;gap:2cqw}
 header{top:4%}footer{bottom:4%}
 header div,footer,button,aside{background:#0b3739ed;color:#fff8df;border-radius:4cqw;padding:2.5cqw 3.5cqw;font-size:3.4cqw}
 button{border:0;cursor:pointer;font:inherit;font-size:3.4cqw}
 strong{display:block;font-size:4.3cqw}small{font-size:2.9cqw;color:#a6f3db}
 output{position:absolute;top:23%;left:7%;right:7%;text-align:center;color:#113e41;background:#fffae4;border-radius:4cqw;padding:2.4cqw;font:750 4cqw/1.2 system-ui;overflow-wrap:anywhere;max-height:24%;overflow:auto}
 output:empty,b:empty{display:none}output.danger{background:#a92334;color:white}
 b{position:absolute;left:65%;top:48%;font-size:10cqw;animation:bob 1.5s ease-in-out infinite alternate}
 @keyframes bob{to{transform:translateY(-2cqw) rotate(10deg)}}
 aside{position:absolute;inset:3%;overflow:auto}aside button{float:right;background:#ffffff20}p{border-top:1px solid #ffffff36;padding-top:2cqw}
 </style><article><iframe sandbox="allow-scripts" title="Piko en 3D"></iframe><div class="veil"></div><div class="fx"></div><header><div><small>MAINTENANT</small><strong></strong></div><button>Journal ☰</button></header><output aria-live="polite"></output><b></b><footer><span></span><small></small></footer><aside hidden><button>Fermer</button><h3>Journal de la maison</h3><div></div></aside></article>`
 this.q('header button').onclick=()=>this.q('aside').hidden=false
 this.q('aside button').onclick=()=>this.q('aside').hidden=true
 this.q('iframe').onload=()=>this.send()
 this.q('iframe').src=new URL('piko-stage.html?v=01',import.meta.url).href
 }
 this.prev=null
 if(this.h)this.hass=this.h
 }
 send(){this.q('iframe').contentWindow?.postMessage({ultimate:true,act:this.act||'',pet:Math.max(0,['dino','chat','capybara'].indexOf(this.cfg.animal))},'*')}
 set hass(h){
 this.h=h;if(!this.cfg)return
 const state=h.states[this.cfg.entity||'sensor.pikoultimateha']
 if(state===this.prev)return
 this.prev=state
 const q=this.q,a=state?.attributes||{},sky=a.sky||[],cur=a.current,events=a.events||[],ex=events[0]
 const has=(...keys)=>keys.some(k=>sky.includes(k)),snow=has('snowy','snowy-rainy')||cur?.includes('snowy'),hot=Math.max(a.temp??-100,a.high??-100)>=a.limit
 const rain=['rainy','pouring','lightning-rainy'].includes(cur)||has('rainy','pouring','lightning-rainy')
 const kind=snow?'snow':hot?'hot':rain?'rain':''
 if(kind!==this.kind){
 this.kind=kind;q('.veil').className='veil '+kind
 q('.fx').replaceChildren()
 if(snow||kind==='rain')for(let j=0;j<36;j++){
 let el=document.createElement('i');el.textContent=snow?'❄':'╱'
 el.style.cssText='left:'+((j*37)%99)+'%;font-size:'+(2+j%3)+'cqw;animation-duration:'+(snow?6+j%5:1.6)+'s;animation-delay:-'+j*.71+'s'
 q('.fx').append(el)}
 }
 q('strong').textContent=[skies[cur]||(a.weather_set?'Indisponible':'Maison'),a.temp!=null?a.temp+' °C':''].join(' ')
 let title=sky.length||a.high!=null?[has('snowy','snowy-rainy')?'Neige prévue':has('lightning','lightning-rainy')?'Orages prévus':hot?'Forte chaleur':has('rainy','pouring')?'Pluie prévue':skies[sky[0]]||'Prévisions',a.high!=null?'jusqu’à '+a.high+' °C':''].filter(Boolean).join(' · '):a.weather_set?'Prévisions indisponibles':'PikoUltimateHA'
 q('footer span').textContent=title
 q('footer small').textContent=a.forecast_type?'Aujourd’hui':''
 const bad=!state||['unknown','unavailable'].includes(state.state)
 q('output').textContent=bad?'Vérifie le capteur PikoUltimateHA':ex?ex.text+(events.length>1?' (+'+(events.length-1)+')':''):hot?'Forte chaleur · Pense à boire !':a.missing?.length?'Capteur indisponible · Voir journal':''
 q('output').className=ex?.priority>=5?'danger':''
 this.act=ex?.action||(hot?'heat':'')
 q('b').textContent=icons[this.act]||''
 this.send()
 let list=q('aside div');list.replaceChildren()
 const line=t=>{let p=document.createElement('p');p.textContent=t;list.append(p)}
 for(let e of events)line('En cours · '+e.text)
 for(let s of a.missing||[])line('Indisponible · '+s)
 for(let e of a.journal||[])line(new Date(e.at*1000).toLocaleTimeString('fr-FR')+' · '+e.text)
 if(!list.children.length)line('Aucun événement')
 }
}
if(!customElements.get('piko-ultimate-ha')){
 customElements.define('piko-ultimate-ha',Ultimate)
 window.customCards=window.customCards||[]
 window.customCards.push({type:'piko-ultimate-ha',name:'PikoUltimateHA',description:'La maison racontée par Piko'})
}
