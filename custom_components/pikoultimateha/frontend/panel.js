import './pikoultimateha.js?v=060'
const needs = {
  food: '🍎 Faim',
  water: '💧 Soif',
  rest: '🌙 Repos',
  wash: '🧼 Propreté',
  play: '❤️ Joie'
}
const actions = {
  food: ['Repas', 'Bon appétit !', 'food'],
  water: ['Boire', 'Un peu d’eau !', 'water'],
  coffee: ['Café', 'Pause café', 'water', 'gt', '800'],
  sleep: ['Dormir', 'Bonne nuit !', 'rest'],
  wash: ['Douche', 'Sous la douche', 'wash'],
  play: ['Jouer', 'On joue !', 'play'],
  music: ['Musique', 'En musique !', 'play', 'eq', 'playing'],
  toilet: ['Toilettes', 'Petite pause…','wash'],
  hello: ['Arrivée', 'Bonjour !', '', 'eq', 'home'],
  clean: ['Aspirateur', 'Nettoyage en cours', '', 'eq', 'cleaning'],
  power: ['Électricité', 'Maison · {valeur} {unité}', '', 'gt', '4000'],
  charge: ['En charge', 'Téléphone en charge'],
  clock: ['Réveil', 'Debout !'],
  mail: ['Courrier', 'Du courrier !'],
  done: ['Cycle terminé', 'Cycle terminé !'],
  sun: ['Soleil', 'Grand soleil'],
  heat: ['Chaleur', 'Il fait chaud', '', 'gt', '27'],
  cold: ['Froid', 'Brrr…', '', 'lt', '18'],
  air: ['Air / CO₂', 'CO₂ · {valeur} {unité}', '', 'gt', '1200'],
  sneeze: ['Pollen', 'Atchoum !', '', 'gt', '3'],
  leak: ['Fuite', 'Fuite d’eau détectée'],
  fire: ['Fumée', 'Fumée détectée'],
  info: ['Message personnalisé', 'Température du PC · {valeur} {unité}', '', 'gt', '75']
}
const groups = {
 food:['🍎 Faim','food'], water:['💧 Soif','water','coffee'], wash:['🧼 Hygiène','wash','toilet'],
 rest:['🌙 Repos','sleep'],play:['❤️ Joie','play','music'],
 other:['✨ Divers',...Object.keys(actions).filter(a=>!['info','food','water','coffee','wash','toilet','sleep','play','music'].includes(a))]
}
const buckets=(sources,joins)=>sources.reduce((out,id,i)=>{
  if(!i||joins[id]!=='and')out.push([])
  out[out.length-1].push(id)
  return out
},[])
const category=a=>Object.keys(groups).find(k=>groups[k].slice(1).includes(a))
const library={
 Informatique:'💻 🖥️ 📱 🖨️ ⌨️ 🖱️ 📡 🔌 🔋 🪫 🎮 📷 📺 🎧 💾 🖲️',
 Maison:'🏠 🪟 🚪 🔒 🔑 🛋️ 🛏️ 🛁 🚿 🚽 🧹 🧺 💡 🪴 🛎️ 🧯',
 Climat:'🌡️ ☀️ 🌤️ 🌧️ 🌩️ ❄️ 🌬️ 🌪️ 💧 ☔ 🌈 🌙 🌫️ 🥵 🥶 🌊',
 Énergie:'⚡ 🔥 🔆 🕯️ 🛢️ ⛽ 🪵 💶 📊 📈 📉 ⚙️ 🛠️ 🧲 🔧 🏭',
 Cuisine:'☕ 🍵 🥛 🍕 🍎 🍞 🍽️ 🥐 🍰 🥘 🍳 🥤 🧊 🫖 🧁 🥗',
 Jardin:'🌱 🌻 🌳 🍂 🌵 🐾 🐶 🐱 🦖 🐟 🐝 🦋 🐦 🌷 🐢 🐸',
 Trajets:'🚗 🚲 🚌 🚂 🛵 🚚 ✈️ 🏍️ 🚦 🅿️ 🛞 🛣️ 🚶 🏃 🏁 🧭',
 Messages:'🔔 ⏰ 📦 📬 💬 📅 ⏳ ✅ ⚠️ 🚨 📢 🎵 ❤️ 🎂 💤 📝'
}

const css = `
:host{display:block;height:100%;background:#102e32;color:#f8f6df;font:15px/1.36 system-ui;overflow:auto;--primary-text-color:#f8f6df}
*{box-sizing:border-box}[hidden]{display:none!important}
header{height:56px;padding:0 16px;display:flex;align-items:center;gap:12px;background:#11393c;position:sticky;top:0;z-index:10}
header strong{flex:1;font-size:18px}header button{background:transparent;font-size:21px;padding:6px}
a{color:#97ead4;text-decoration:none;font-weight:bold}
main{width:min(1120px,100%);margin:auto;padding:20px;display:grid;grid-template-columns: minmax(0,1fr) minmax(0,1.12fr);gap:22px;align-items:start}
section{min-width:0}section:first-child{position:sticky;top:76px}
.game{width:min(calc(100% - 24px),calc(100dvh - 90px),850px);margin:14px auto}
.box{background:#194346;border-radius:20px;padding:18px;margin:12px 0}
h2,h3,p{margin:0 0 9px}h2{font-size:21px}h3{font-size:17px}
small,.hint{color:#aae1d7;font-size:13px;font-weight:450;overflow-wrap:anywhere}
label{display:block;font-weight:600;margin:10px 0 4px;color:#c7eee6;font-size:14px}
input,select,button{box-sizing:border-box;min-width:0;padding:11px 10px;border-radius:11px;border:1px solid #3c6869;background:#102e32;color:white;font:inherit}
input,select{width:100%}input[type=checkbox]{width:19px;height:19px;vertical-align:middle;accent-color:#ffe486}
button{cursor:pointer;background:#245658;font-weight:650;border:0}button:hover{filter:brightness(1.2)}
button:disabled{opacity:.5}.gold,[aria-pressed=true]{background:#ffe486;color:#102e32}
.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:7px 0}.row>*{flex:1;min-width:0}.row button{flex:auto}
.nav{display:flex;gap:4px;padding:4px;background:#0b2226;border-radius:14px}.nav button{flex:1;white-space:nowrap;padding:10px 2px;font-size:14px}
.join{color:#ffe486;font-weight:bold;border:1px solid #aa9853}.condition{padding:10px;margin:9px 0;background:#103638;border-radius:12px;overflow-wrap:anywhere}
.condition select{flex:1.55}.condition input{flex:1}#returnList{margin-bottom:14px}#stopTest{width:100%;margin-top:8px;color:#ffe486}
.icons{display:grid;grid-template-columns:repeat(8,1fr);gap:4px}.icons button{font-size:21px;padding:5px 0}
.need{display:grid;grid-template-columns:1.28fr 1fr 1fr;gap:8px;align-items:center;margin-top:8px}
#results{max-height:180px;overflow:auto}#results button,.source{display:block;text-align:left;width:100%;margin:4px 0;overflow-wrap:anywhere}
.source{background:#28625b}.notice{background:#fff5cb;color:#12383a;padding:12px;border-radius:12px;overflow-wrap:anywhere}
#toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:20;box-shadow:0 4px 22px #0005;width:max-content;max-width:90%}
#toast:empty{display:none}.entry{margin:14px 0;border-top:1px solid #437173;padding-top:12px;overflow-wrap:anywhere}
summary{cursor:pointer;font-weight:bold;margin:10px 0}code{display:block;white-space:pre-wrap;overflow-wrap:anywhere;background:#102e32;padding:10px;border-radius:10px}
@media(max-width:420px){.nav button{font-size:12px}}@media(max-width:800px){main{grid-template-columns:100%;padding:12px;gap:8px}section:first-child{position:static}section:first-child puiko-ultimat-card{max-width:310px;margin:auto}.box{padding:13px}header{padding:0 9px}input,select{font-size:16px}.game{margin:10px auto}}
`
class Panel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({
      mode: 'open'
    });
    this.q = id => this.shadowRoot.getElementById(id)
  }
  set hass(h) {
    this.h = h
    if (!this.card) this.start()
    if (!this.testing) this.card.hass = h
    if (this.q('reading')) this.reading()
  }
  start() {
    const admin = this.localName === 'puiko-reglages'
    this.shadowRoot.innerHTML = '<style>' + css + '</style><header><button aria-label="Menu" id="menu">☰</button><strong>Puiko Ultimat</strong>' + (admin ? '<a href="/puiko-ultimat">Voir le jeu</a>' : this.h.user?.is_admin ? '<a href="/puiko-reglages">Réglages</a>' : '') + '</header><div class="notice" role="status" id="toast"></div>' + (admin ?
      '<main><section><puiko-ultimat-card></puiko-ultimat-card><button hidden id=stopTest>■ Arrêter le test · aucun point ajouté</button><div class="hint" style="margin-top:10px">Aperçu en direct · les boutons agissent sur ton animal.</div></section><section><div class="nav"><button id="home">Animal</button><button id="rules">Réactions</button><button id="alerts">Alertes</button><button id="links">Ma carte</button></div><div id="body" class="box">Chargement…</div></section></main>' : '<div class="game"><puiko-ultimat-card></puiko-ultimat-card></div>')
    this.q('menu').onclick = () => this.dispatchEvent(new CustomEvent('hass-toggle-menu', {
      bubbles: true,
      composed: true
    }))
    this.card = this.shadowRoot.querySelector('puiko-ultimat-card');
    this.card.setConfig({})
    if(admin){this.q('stopTest').onclick=()=>this.stopTest();this.load()}
  }
  toast(message) {
    clearTimeout(this.timer);
    this.q('toast').textContent = message;
    this.timer = setTimeout(() => this.q('toast').textContent = '', 4700)
  }
  async load() {
    try {
      this.data = await this.h.callWS({
        type: 'pikoultimateha/config'
      })
      for (const k of ['home', 'rules', 'alerts', 'links']) this.q(k).onclick = () => this.navigate(k)
      this.navigate('home')
    } catch (e) {
      this.q('body').textContent = e.message || 'Puiko indisponible. Recharge la page.'
    }
  }
  stopTest(){
    if(!this.testing)return
    clearTimeout(this.testing)
    this.testing=null
    this.card.cfg.preview=false
    this.card.hass=this.h
    this.q('stopTest').hidden=true
  }
  test(r){
    const id=this.data.entity, live=this.h.states[id]
    if(!live)return this.toast("Puiko est indisponible")
    this.stopTest()
    const hitGroup=r.groups?.find(g=>g.every(k=>this.hit(this.h.states[k],r.conditions[k])))
    const source=this.h.states[hitGroup?.[0]||r.sources[0]]
    const text=r.message.replaceAll('{valeur}',source?.state??'…').replaceAll('{unité}',source?.attributes.unit_of_measurement||'')
    const event={action:r.action,icon:r.icon,text,at:Date.now()/1000,priority:2}
    this.card.cfg.preview=true
    this.card.q('aside').hidden=true
    this.card.hass={states:{[id]:{...live,attributes:{...live.attributes,events:[event],pet_name:'TEST · '+live.attributes.pet_name}}}}
    this.q('stopTest').hidden=false
    this.testing=setTimeout(()=>this.stopTest(),9000)
    if(innerWidth<=800)this.card.scrollIntoView({block:'center',behavior:'smooth'})
  }
  navigate(tab) {
    if (this.dirty && !confirm('Quitter sans enregistrer les changements ?')) return
    this.stopTest()
    this.dirty = false
    for (const k of ['home', 'rules', 'alerts', 'links']) this.q(k).setAttribute('aria-pressed', k === tab)
    this[tab]()
    this.q('body').oninput = e => {
      if (!['search','testText','testTime'].includes(e.target.id)) this.dirty = true
    }
  }
  async save(cfg, tab) {
    if (this.busy) return
    this.busy = true
    try {
      this.data = await this.h.callWS({
        type: 'pikoultimateha/config',
        revision: this.data.revision,
        settings: cfg
      })
      this.dirty = false;
      this.navigate(tab);
      this.toast('Enregistré dans Home Assistant')
    } catch (e) {
      this.toast(e.message || 'Enregistrement impossible')
    } finally {
      this.busy = false
    }
  }
  home() {
    const q = this.q,
      c = this.data.settings
    q('body').innerHTML = `<h2>Mon animal</h2><p class=hint>Les soins sont partagés entre les écrans de la maison.</p>
 <div class=row><label>Prénom<input id=name maxlength=22></label><label>Animal<select id=animal><option value=dino>Dinosaure</option><option value=chat>Chaton</option><option value=capybara>Capybara</option></select></label></div>
 <label><input id=auto type=checkbox> Soins autonomes</label><p class=hint>Sous 35 %, Puiko remonte tout seul à 65 %. Aucun besoin de jouer.</p>
 <label><input id=show type=checkbox> Afficher les cinq boutons et les jauges</label>
 <h3 style="margin-top:18px">Rythme de vie</h3><div class="need hint"><span>Besoin</span><span>Perte / h</span><span>Gain / soin</span></div>
 <div id=levels></div><label>Durée d’une sieste en minutes<input type=number min=1 max=720 id=nap></label>
 <p class=hint>Valeurs en points sur 100. Mets la perte à 0 pour figer un besoin. Le gain de repos est réparti sur la sieste.</p>
 <label>Météo facultative<select id=weather><option value="">Aucune</option></select></label>
 <label>Forte chaleur à partir de (°C)<input id=heat type=number min=15 max=55></label>
 <div class=row><button class=gold id=apply>Enregistrer</button></div>`
    for (const [k, n] of Object.entries(needs)) {
      const row = document.createElement('div');
      row.className = 'need';
      row.textContent = n
      for (const field of ['rates', 'gains']) {
        const inp = document.createElement('input');
        inp.type = 'number';
        inp.min = field === 'rates' ? 0 : 1;
        inp.max = 100;
        inp.id = field + k;
        inp.value = c[field][k];
        inp.setAttribute('aria-label', n + (field === 'rates' ? ' perte' : ' gain'));
        row.append(inp)
      }
      q('levels').append(row)
    }
    for (const s of Object.keys(this.h.states).filter(k => k.startsWith('weather.'))) q('weather').add(new Option(this.h.states[s].attributes.friendly_name || s, s))
    if (c.weather && !this.h.states[c.weather]) q('weather').add(new Option(c.weather + ' · indisponible', c.weather))
    for (const k of ['weather', 'name', 'animal', 'nap', 'heat']) q(k).value = c[k]
    for (const k of ['auto', 'show']) q(k).checked = c[k]
    q('apply').onclick = () => {
      for (const input of this.q('body').querySelectorAll('input[type=number]'))
        if (!input.value || !input.reportValidity()) return this.toast('Vérifie les champs numériques.')
      let d = structuredClone(c)
      for (const k of ['weather', 'name', 'animal']) d[k] = q(k).value
      for (const k of ['auto', 'show']) d[k] = q(k).checked
      for (const k of ['nap', 'heat']) d[k] = q(k).valueAsNumber
      for (const k of Object.keys(needs))
        for (const f of ['rates', 'gains']) d[f][k] = q(f + k).valueAsNumber
      this.save(d, 'home')
    }
  }
  links() {
    this.q('body').innerHTML = '<h2>Ma carte</h2><p>Le jeu est déjà dans la barre latérale. Pour le placer aussi dans un tableau de bord personnel, ajoute cette ressource comme module JavaScript une seule fois.</p><code>/puiko-ultimat-assets/pikoultimateha.js?v=060</code><p>Ajoute ensuite une carte manuelle avec ce YAML.</p><code id=yaml></code><p class=hint>Puiko Ultimat · 0.6.0 · Les réglages sont partagés par toutes les cartes.</p>'
    this.q('yaml').textContent = 'type: custom:puiko-ultimat-card\nentity: ' + this.data.entity
  }
  alerts(){this.rules(true)}
  rules(alerts=false) {
    this.isAlert=alerts
    const tab=alerts?'alerts':'rules'

    const q = this.q,
      c = this.data.settings
    q('body').innerHTML = alerts ?
    `<h2>Alertes</h2><p class=hint>Affiche une information sans interrompre l’animation ni modifier les jauges.</p>
    <div class=row><button id=add class=gold>+ Ajouter une alerte</button></div><div id=list></div>
    <hr><h3>Messages de Node-RED et des automatisations</h3>
    <code>pikoultimateha.message</code>
    <label>Durée par défaut en secondes<input id=defaultTime type=number min=1 max=3600></label>
    <div class=row><button id=saveTime>Enregistrer la durée</button></div>
    <label>Tester sur Puiko<input id=testText maxlength=160 value="Le four est prêt !"></label>
    <div class=row><input aria-label="Durée du test" id=testTime type=number placeholder="Défaut" min=1 max=3600><button id=testMsg>Envoyer</button></div>
    <p class=hint>Les messages s’affichent à la suite. Le test utilise la durée enregistrée si le champ est vide.</p>` :
    `<h2>Réactions</h2><p class=hint>Choisis un besoin, puis l’animation que déclenchera ton appareil.</p>
    <div class=row><button id=add class=gold>+ Ajouter une réaction</button></div><div id=list></div>`
    if(alerts){
      q('defaultTime').value=c.message_seconds
      q('saveTime').onclick=()=>{if(q('defaultTime').reportValidity()&&q('defaultTime').value)this.save({...c,message_seconds:q('defaultTime').valueAsNumber},tab)}
      q('testMsg').onclick=async()=>{
        const data={message:q('testText').value.trim()}
        if(!data.message||!q('testTime').reportValidity())return this.toast('Vérifie le message et sa durée.')
        if(q('testTime').value)data.duration=q('testTime').valueAsNumber
        try{await this.h.callService('pikoultimateha','message',data);this.toast('Message envoyé')}
        catch(err){this.toast(err.message||'Envoi impossible')}
      }
    }
    const indices=c.rules.map((r,i)=>(r.action==='info')===alerts?i:-1).filter(i=>i>=0)
    const count=indices.length
    q('list').insertAdjacentHTML('beforebegin','<h3>Mes '+(alerts?'alertes':'réactions')+' ('+count+')</h3>')
    if(count)q('list').insertAdjacentHTML('beforebegin','<p class=hint>La première règle active de cette liste est prioritaire. Les flèches enregistrent immédiatement le nouvel ordre.</p>')
    q('add').onclick=()=>this.edit(-1)
    if(!c.rules.some(r=>(r.action==='info')===alerts))q('list').textContent=alerts?'Aucune alerte configurée.':'Aucune réaction configurée.'
    c.rules.forEach((r, i) => {
      if((r.action==='info')!==alerts)return
      const el = document.createElement('div');
      el.className = 'entry'
      el.innerHTML = '<h3></h3><div></div><small></small><div class=row><button>Modifier</button><button></button><button>Supprimer</button></div>'
      el.querySelector('h3').textContent = (alerts?(r.icon||'💬'):groups[category(r.action)][0]+' ·') + ' ' + actions[r.action][0] + (r.enabled ? '' : ' · en pause')
      el.querySelector('div').textContent = r.message
      if(r.label)el.querySelector('h3').textContent=r.label+' · '+el.querySelector('h3').textContent
      const rank=indices.indexOf(i)
      el.querySelector('h3').prepend((rank+1)+'. ')
      const order=document.createElement('div')
      order.className='row'
      for(const delta of [-1,1]){
        const btn=document.createElement('button'),j=indices[rank+delta]
        btn.textContent=delta<0?'↑ Monter':'↓ Descendre'
        btn.disabled=j===undefined
        btn.onclick=async()=>{
          if(this.busy)return
          const d=structuredClone(c)
          ;[d.rules[i],d.rules[j]]=[d.rules[j],d.rules[i]]
          await this.save(d,tab)
          q('list')?.children[rank+delta]?.scrollIntoView({block:'nearest'})
        }
        order.append(btn)
      }
      el.append(order)
      const summary=el.querySelector('small')
      summary.style.whiteSpace='pre-line'
      summary.textContent=r.groups.map(group=>group.map(id=>{
        const f=r.conditions?.[id]||r
        return id+' '+({gt:'>',lt:'<',eq:'=',range:'entre'})[f.op]+' '+f.target+(f.op==='range'?' et '+f.upper:'')
      }).join(' ET ')).join('\nOU ')+'\n'+({
        hold: 'En continu',
        once: r.seconds + ' s',
        repeat: r.seconds + ' s toutes les ' + r.repeat + ' min'
      })[r.mode]
      if(r.need)summary.textContent+=' · '+needs[r.need]+' '+(r.amount>0?'+':'')+r.amount+({instant:' pts',minute:' pts/min',hour:' pts/h'})[r.gain_mode]
      const [edit, pause, remove] = el.querySelectorAll('button')
      edit.onclick = () => this.edit(i);
      pause.textContent = r.enabled ? 'Suspendre' : 'Activer'
      pause.onclick = () => {
        let d = structuredClone(c);
        d.rules[i].enabled = !r.enabled;
        this.save(d, this.isAlert?'alerts':'rules')
      }
      remove.onclick = () => {
        if (confirm('Supprimer « '+(r.label||r.message)+' » ?')) {
          let d = structuredClone(c);
          d.rules.splice(i, 1);
          this.save(d, this.isAlert?'alerts':'rules')
        }
      }
      const run=document.createElement('button'),copy=document.createElement('button')
      run.textContent='▶ Tester';run.onclick=()=>this.test(r)
      copy.textContent='Dupliquer';copy.onclick=()=>this.edit(i,true)
      el.querySelector('.row').append(run,copy)
      q('list').append(el)
    })
  }
  edit(i,copy=false) {
    this.stopTest()
    const q = this.q,
      c = this.data.settings,
      r = c.rules[i]
    this.sources = r ? [...r.sources] : []
    q('body').innerHTML = `<button id=returnList>‹ Mes ${this.isAlert?'alertes':'réactions'} (${c.rules.filter(x=>(x.action==='info')===this.isAlert).length})</button>
 <h2>${this.isAlert?'Alerte':'Réaction'}</h2><input placeholder="Nom facultatif de la règle" maxlength=60 id=ruleName><div id=animFields><label>Catégorie<select id=category></select></label><label>Animation<select id=action></select></label></div>
 <div class=row><button class=gold id=try>▶ ${this.isAlert?'Tester l’alerte':'Tester l’animation'}</button></div><div class=hint>9 secondes ici seulement · sans modifier les jauges</div><label id=collection>Bibliothèque · 128 icônes<select id=family></select></label>
 <div id=icons class=icons></div><label>Capteurs et appareils</label>
 <div id=selected></div><input id=search placeholder="+ Ajouter un capteur ou un appareil…" autocomplete=off><div id=results></div>
 <div id=allBox class=hint>ET complète le groupe. OU démarre un autre groupe. Un seul groupe complet suffit.</div>
 <div hidden><label>Condition<select id=op><option value=eq>État exact</option><option value=gt>Supérieur à</option><option value=lt>Inférieur à</option><option value=range>Entre deux valeurs incluses</option></select></label>
 <div class=row><input aria-label="État ou seuil" id=target placeholder="on, off, 75…"><input type=number step=any id=upper aria-label="Borne haute"></div>
 </div><div id=reading class=hint></div>
 <label>Message<input id=message maxlength=120></label>
 <div class=row><button id=value>+ Valeur</button><button id=unit>+ Unité</button></div><div class=notice id=preview></div>
 <div id=impact class=row><label>Besoin associé<select id=need><option value="">Aucun</option></select></label><label id=effect><span id=amountLabel>Points par action</span><input id=amount type=number min=-100 max=100></label></div>
 <label id=gainBox>Gain de la jauge<select id=gain_mode><option value=instant>Une fois au déclenchement</option><option value=minute>Par minute d’activité</option><option value=hour>Par heure d’activité</option></select></label>
 <p id=points class=hint>Les points sont appliqués une seule fois à chaque déclenchement. Les rappels répètent seulement l’affichage.</p>
 <label>Affichage<select id=mode><option value=hold>En continu pendant la condition</option><option value=once>Une fois par déclenchement</option><option value=repeat>À intervalles réguliers</option></select></label>
 <div class=row><label id=period>Toutes les (min)<input type=number id=repeat min=1 max=1440></label><label id=duration>Pendant (s)<input type=number id=seconds min=1 max=3600></label></div>
 <details><summary>Délai et signalement</summary><div class=row><label>Condition stable (s)<input type=number min=0 max=86400 id=delay></label><label>Signalement<select id=priority><option value=1>Discret</option><option value=2>Normal</option><option value=3>Normal +</option><option value=4>Important</option><option value=5>Critique</option></select></label></div></details>
 <div class=row><button id=back>Annuler</button><button id=save class=gold>Enregistrer</button></div>`
    const alerts=this.isAlert
    q('animFields').hidden=alerts
    q('collection').hidden=!alerts
    q('points').hidden=q('impact').hidden=alerts&&!r?.need
    for(const [key,[name]] of Object.entries(groups))q('category').add(new Option(name,key))
    q('category').value=r&&!alerts?category(r.action):'food'
    const populate=()=>{
      q('action').replaceChildren()
      for(const k of alerts?['info']:groups[q('category').value].slice(1))q('action').add(new Option(actions[k][0],k))
    }
    populate()
    q('category').onchange=()=>{populate();q('action').onchange()}
    for(const k of Object.keys(library))q('family').add(new Option(k,k))
    q('family').value=Object.keys(library).find(k=>library[k].split(' ').includes(r?.icon))||'Informatique'

    for (let [k, n] of Object.entries(needs)) q('need').add(new Option(n, k))
    const pick = v => {
      this.icon = v;
      for (let b of q('icons').children) b.setAttribute('aria-pressed', b.textContent === v);
      this.reading()
    }
    q('family').onchange=()=>{
    q('icons').replaceChildren()
    for (const v of library[q('family').value].split(' ')) {
      let b = document.createElement('button');
      b.textContent = v;
      b.onclick = () => {
        this.dirty = true;
        pick(v)
      };
      b.setAttribute('aria-pressed',v===this.icon)
      q('icons').append(b)
    }}
    q('family').onchange()
    const ui = () => {
      q('upper').hidden = q('op').value !== 'range';
      const hasGain=!!q('need').value&&!alerts
      q('gainBox').hidden=!hasGain
      const rate=hasGain?q('gain_mode').value:'instant'
      q('amountLabel').textContent={instant:'Points par action',minute:'Points / minute',hour:'Points / heure'}[rate]
      const continuous=rate!=='instant'
      if(continuous)q('mode').value='hold'
      q('mode').disabled=continuous
      q('points').textContent=continuous?'Gain au prorata du temps actif, sans perte naturelle sur cette jauge. L’animation continue à 100 %.':'Gain unique au déclenchement. Les rappels répètent seulement l’affichage.'
      q('period').hidden = q('mode').value !== 'repeat';
      q('duration').hidden = q('mode').value === 'hold';
      q('need').disabled=!alerts&&q('category').value!=='other'&&q('need').value===q('category').value
      q('effect').hidden = !q('need').value;
      q('icons').hidden = q('action').value !== 'info'
      this.reading()
    }
    const fields = ['gain_mode', 'action', 'op', 'message', 'mode', 'need', 'target', 'upper', 'amount', 'seconds', 'repeat', 'delay', 'priority']

    function fill(o) {
      for (let f of fields) q(f).value = o[f] ?? 0
      q('repeat').value = o.repeat || 1;
      pick(o.icon || '💻');
      ui()
    }
    q('action').onchange = () => {
      const a = q('action').value,
        [, message, need = '', op = 'eq', target = 'on'] = actions[a],
        alarm = ['fire', 'leak'].includes(a)
      fill({
        action: a,
        message,
        need,
        op,
        target,
        upper: a === 'info' ? 95 : 100,
        gain_mode: a==='wash'?'minute':a==='sleep'?'hour':'instant',
        amount: a==='wash'?2:a==='sleep'?12:c.gains[need]||0,
        priority: alarm ? 5 : 2,
        delay: a === 'coffee' ? 5 : 0,
        seconds: 12,
        repeat: 10,
        mode: a === 'sneeze' ? 'repeat' : alarm || ['clean', 'info', 'sleep'].includes(a) ? 'hold' : 'once'
      })
    }
    q('need').onchange = () => {
      q('amount').value = c.gains[q('need').value] || 0;
      ui()
    }
    for (let k of ['gain_mode','mode', 'op', 'upper', 'message', 'target']) q(k).oninput = ui
    for (let k of ['value', 'unit']) q(k).onclick = () => {
      let m = q('message');
      m.setRangeText(k === 'value' ? '{valeur}' : '{unité}', m.selectionStart, m.selectionEnd, 'end');
      m.focus();
      this.dirty = true;
      ui()
    }
    const joins=this.joins={}
    for(const group of r?.groups||[])group.forEach((id,j)=>joins[id]=j?'and':'or')
    const conditions=this.conditions=structuredClone(r?.conditions||{})
    q('ruleName').value=(copy?'Copie · ':'')+(r?.label||'')
    q('returnList').onclick=()=>q('back').click()
    q('try').onclick=()=>this.test({action:q('action').value,message:q('message').value,icon:alerts?this.icon:'',sources:this.sources,conditions,groups:buckets(this.sources,joins)})
    const chosen = () => {
      q('selected').replaceChildren()
      q('allBox').hidden=this.sources.length<2
      this.sources.forEach((id,index)=>{
        if(index){
          const link=document.createElement('select')
          link.className='join'
          link.setAttribute('aria-label','Lien avant '+id)
          link.innerHTML='<option value=and>ET · même groupe</option><option value=or>OU · autre groupe</option>'
          link.value=joins[id]||'or'
          link.onchange=()=>{joins[id]=link.value;this.dirty=true;this.reading()}
          q('selected').append(link)
        }
        const cond=conditions[id]??={op:q('op').value,target:q('target').value,upper:+q('upper').value}
        const row=document.createElement('div')
        row.className='condition'
        row.innerHTML='<button style="float:right" title="Retirer ce capteur">×</button><strong></strong><br><small></small><div class=row><select aria-label="Condition"></select><input aria-label="État ou seuil"><input aria-label="Borne haute" type=number step=any></div><small class=status></small>'
        row.querySelector('strong').textContent=this.h.states[id]?.attributes.friendly_name||id
        row.querySelector('small').textContent=id
        const op=row.querySelector('select'),[target,upper]=row.querySelectorAll('input')
        op.innerHTML=q('op').innerHTML
        op.value=cond.op;target.value=cond.target;upper.value=cond.upper
        upper.hidden=cond.op!=='range'
        row.oninput=()=>{
          upper.hidden=op.value!=='range'
          Object.assign(cond,{op:op.value,target:op.value==='eq'?target.value.trim():target.value.trim().replace(',','.'),upper:upper.hidden?0:upper.valueAsNumber})
          this.reading()
        }
        row.querySelector('button').onclick=()=>{
          if(index+1<this.sources.length&&joins[id]!=='and')joins[this.sources[index+1]]='or'
          this.sources.splice(index,1);delete joins[id];delete conditions[id];this.dirty=true;chosen()
        }
        q('selected').append(row)
      })
      this.reading()
    }
    const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    q('search').onfocus = q('search').oninput = () => {
      let text = norm(q('search').value),
        box = q('results');
      box.replaceChildren()
      for (let s of Object.values(this.h.states)) {
        const id = s.entity_id,
          n = s.attributes.friendly_name || id
        if (s.attributes.puiko_version || this.sources.includes(id) || !norm(n + ' ' + id).includes(text)) continue
        let b = document.createElement('button');
        b.textContent = n + ' · ' + s.state + ' ' + (s.attributes.unit_of_measurement || '')
        let sub = document.createElement('small');
        sub.textContent = id;
        b.append(document.createElement('br'), sub)
        b.onclick = () => {
          this.sources.push(id);
          this.dirty = true;
          q('search').value = '';
          box.replaceChildren();
          chosen()
        }
        box.append(b);
        if (box.children.length === 25) break
      }
      if (!box.children.length) box.textContent = 'Aucune entité trouvée.'
    }

    if (r) fill(r);
    else q('action').onchange()
    chosen()
    q('back').onclick = () => this.navigate(this.isAlert?'alerts':'rules')
    q('save').onclick = () => {
      for (const input of this.q('body').querySelectorAll('input[type=number]'))
        if (!input.closest('[hidden]') && (!input.value || !input.validity.valid)) return this.toast('Vérifie les nombres, la durée et la priorité.')
      if (!this.sources.length) return this.toast('Sélectionne un capteur dans la liste.')
      let o = {
        ...r,
        sources: this.sources,
        groups:buckets(this.sources,joins),
        all:buckets(this.sources,joins).length===1,
        icon: q('action').value === 'info' ? this.icon : ''
      }
      for (let f of fields) o[f] = q(f).type === 'number' ? q(f).valueAsNumber : q(f).value.trim()
      o.priority=Number(o.priority)
      o.label=q('ruleName').value.trim()
      o.conditions=conditions
      for(const id of this.sources){
        const f=conditions[id]
        if(!f.target||(f.op!=='eq'&&!Number.isFinite(+f.target))||(f.op==='range'&&(!Number.isFinite(f.upper)||+f.target>f.upper)))return this.toast('Vérifie la condition de '+id)
      }
      Object.assign(o,conditions[this.sources[0]])
      if(copy)delete o.id
      if (o.op !== 'eq') o.target = o.target.replace(',', '.')
      if (o.op !== 'range') o.upper = 0;
      else if (!Number.isFinite(o.upper)) return this.toast('Saisis la borne haute.')
      if (o.mode === 'hold') o.seconds = 12
      if (!o.need) o.amount = 0
      const d = structuredClone(c);
      if (r&&!copy) d.rules[i] = o;
      else d.rules.push(o)
      this.save(d, this.isAlert?'alerts':'rules')
    }
  }
  hit(s,f){
    const x=s?.state
    if(!f?.target||!x||['unknown','unavailable'].includes(x))return false
    return {eq:x===f.target,gt:+x>+f.target,lt:+x<+f.target,range:+x>=+f.target&&+x<=f.upper}[f.op]
  }
  reading() {
    const q=this.q,v=this.sources.map(id=>this.h.states[id])
    const hits=v.map((s,i)=>this.hit(s,this.conditions?.[this.sources[i]]))
    const groups=buckets(this.sources,this.joins)
    const found=groups.findIndex(g=>g.every(k=>hits[this.sources.indexOf(k)]))
    const first=this.h.states[groups[found]?.[0]]||v[0]
    q('selected').querySelectorAll('.status').forEach((el,i)=>{
      const state=v[i]
      el.textContent=(state?state.state+' '+(state.attributes.unit_of_measurement||''):'Indisponible')+' · '+(hits[i]?'Condition remplie':'Inactive')
    })
    q('reading').textContent=v.length?groups.map((g,i)=>'Groupe '+(i+1)+' · '+(g.every(k=>hits[this.sources.indexOf(k)])?'validé':'inactif')).join('  /  '):'Ajoute une ou plusieurs sources, chacune avec sa condition.'
    q('preview').textContent = (q('action').value === 'info' ? this.icon + ' ' : '') + q('message').value.replaceAll('{valeur}', first?.state ?? '…').replaceAll('{unité}', first?.attributes.unit_of_measurement || '')
  }
}
for (let name of ['puiko-ultimat', 'puiko-reglages'])
  if (!customElements.get(name)) customElements.define(name, class extends Panel {})
