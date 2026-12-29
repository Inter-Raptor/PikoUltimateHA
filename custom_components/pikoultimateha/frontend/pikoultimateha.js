import {translator} from './i18n.js?v=101'
const icons = {
  hello: '👋',
  done: '✅',
  clean: '🧹',
  coffee: '☕',
  mail: '✉️',
  fire: '🔥',
  air: '🫧',
  sneeze: '🌾',
  cold: '🧣',
  heat: '🌡️',
  info: '💬',
  power: '⚡',
  toilet: '🧻',
  charge: '🔋',
  leak: '💧',
  food: '🍎',
  wash: '🧼',
  clock: '⏰',
  music: '🎵',
  play: '🎮'
}
const skies = {
  sunny: 'Soleil',
  'clear-night': 'Nuit claire',
  partlycloudy: 'Éclaircies',
  cloudy: 'Nuageux',
  fog: 'Brouillard',
  snowy: 'Neige',
  'snowy-rainy': 'Pluie et neige',
  pouring: 'Forte pluie',
  rainy: 'Pluie',
  lightning: 'Orage',
  'lightning-rainy': 'Pluie et orages',
  windy: 'Vent',
  'windy-variant': 'Vent',
  hail: 'Grêle',
  exceptional: 'Temps exceptionnel'
}
class Ultimate extends HTMLElement {
  static getStubConfig() {
    return {
      entity: 'sensor.puiko_ultimat',
    }
  }
  getGridOptions() {
    return {
      columns: 12,
      rows: 'auto',
      min_columns: 6
    }
  }
  getCardSize() {
    return this.landscape ? Math.max(2, Math.ceil(this.landscapeHeight / 50)) : 7
  }
  setConfig(c) {
    this.cfg = c
    const px = typeof c.height === 'number' ? c.height : /^\d+(?:\.\d+)?px$/.test(c.height || '') ? Number.parseFloat(c.height) : 180
    this.landscape = c.layout === 'landscape'
    this.landscapeHeight = Number.isFinite(px) ? Math.min(360, Math.max(150, px)) : 180
    if (!this.shadowRoot) {
      const root = this.attachShadow({
        mode: 'open'
      })
      this.q = s => root.querySelector(s)
      root.innerHTML = `<style>
 :host{display:block;color:#fff9e6;font:600 14px system-ui}
 article{position:relative;overflow:hidden;border-radius:5cqw;background:#124542;container-type:inline-size;aspect-ratio:1}
 iframe,.veil,.fx{position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:none}
 .snow{background:#a3ceff28}.hot{background:linear-gradient(#ff922595,#ffdb5b22 70%)}
 .fx .drop{top:-8%;width:var(--size);height:calc(var(--size)*1.58);animation:pour var(--time) linear infinite;opacity:var(--opacity)}
 .drop svg{width:100%;height:100%;overflow:visible}
 @keyframes pour{0%{transform:translate(0,0) rotate(9deg)}100%{transform:translate(-14cqw,110cqw) rotate(9deg)}}
 .fx .splash{top:var(--y);height:1.3cqw;width:5cqw;border:1.5px solid #d4faff;border-radius:100%;animation:ripple 1.65s ease-out infinite}
 @keyframes ripple{0%{opacity:0;transform:scale(.1)}12%{opacity:.9}52%,100%{opacity:0;transform:scale(1.15)}}
 .rain{background:linear-gradient(#2c517318,#21587907 60%,#0d34490b)}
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
 .meters{display:flex;gap:1cqw;position:absolute;inset:auto 3% 3%;height:15%}
 .meters button{flex:1;min-width:0;background:#0b3739ee;border-radius:3cqw;font-size:2.9cqw;padding:1cqw .65cqw;line-height:1.15}
 .meters button:active{transform:scale(.94)}.meters button:disabled{opacity:.68}
 .meters em{display:block;font:normal 4.7cqw system-ui}
 .meters i{display:block;height:1.25cqw;border-radius:2cqw;background:#071e23;margin:.8cqw .5cqw;overflow:hidden}
 .meters span{display:block;height:100%;border-radius:2cqw}
 footer{bottom:20%;font-size:3.1cqw;padding:1.45cqw 2.6cqw;left:8%;right:8%}
 .compact footer{bottom:4%}.compact .meters{display:none}
 aside{z-index:5}article{width:100%}output{top:21%;font-size:3.6cqw}
 .corner{display:flex;gap:1cqw;align-items:center}.corner button{padding:1.75cqw;border-radius:4cqw;font-size:3.3cqw}.corner .closetBtn,.corner .giftBtn{font-size:5cqw;min-width:10cqw;min-height:10cqw;color:#ffefb6}.corner .giftBtn{background:#ffdf75;color:#12383a}.corner button[hidden]{display:none}
 /* Opt-in 60/40 panoramic card. The scene uses the full left viewport. */
 article.landscape{--edge:6px;--stage-width:calc(60cqw - 9px);--panel-left:calc(60cqw + 3px);--info-h:clamp(45px,18cqh,80px);--gift-h:clamp(34px,min(10cqw,24cqh),96px);--journal-h:clamp(24px,6cqh,42px);--commands-h:calc(var(--gift-h) + var(--journal-h) + 3px);container-type:size;aspect-ratio:auto;height:var(--puiko-wide-height);border-radius:12px;background:linear-gradient(115deg,#124542,#174c4d)}
 .landscape iframe,.landscape .veil,.landscape .fx{inset:var(--edge) auto auto var(--edge);width:var(--stage-width);height:calc(100% - 2*var(--edge));border-radius:9px;overflow:hidden}
 .landscape .fx{container-type:size}
 .landscape header{display:contents}
 .landscape header>div,.landscape footer,.landscape .meters,.landscape .corner{position:absolute;left:var(--panel-left);right:var(--edge)}
 .landscape header>div{top:var(--edge);height:var(--info-h);background:#0b3739ed;padding:5px 8px;box-sizing:border-box;line-height:1.12;border-radius:6px;overflow:hidden}
 .landscape header small{display:block;font-size:clamp(11px,min(2.1cqw,4.6cqh),20px);line-height:1.12;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .landscape header strong{font-size:clamp(14px,min(2.7cqw,6cqh),25px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .landscape footer{top:calc(var(--edge) + var(--info-h) - clamp(13px,5cqh,24px));bottom:auto;height:clamp(13px,5cqh,24px);box-sizing:border-box;font-size:clamp(10px,min(1.7cqw,4cqh),17px);padding:0 8px;background:none;border-radius:0;gap:3px;line-height:1}
 .landscape footer small{display:none}
 .landscape footer span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 .landscape .meters{top:calc(var(--edge) + var(--info-h) + 4px);bottom:calc(var(--edge) + var(--commands-h) + 4px);height:auto;flex-direction:column;gap:2px;padding:4px;background:#0b3739ed;border-radius:6px;box-sizing:border-box}
 .landscape.compact .meters{display:none}
 .landscape .meters button{display:grid;grid-template-columns:clamp(16px,3.8cqw,34px) minmax(0,1fr) minmax(25px,1.2fr);align-items:center;gap:5px;text-align:left;background:transparent;font-size:clamp(11px,min(2.25cqw,5.2cqh),23px);border-radius:4px;padding:0 3px;box-sizing:border-box;line-height:1;min-height:0;overflow:hidden}
 .landscape .meters button:active{background:#ffffff24;transform:none}
 .landscape .meters em{font-size:clamp(13px,min(3.1cqw,7cqh),32px);line-height:1}
 .landscape .meters label{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .landscape .meters i{height:clamp(7px,4cqh,18px);margin:0;border-radius:99px}
 .landscape .corner{bottom:var(--edge);height:var(--commands-h);display:grid;grid-template-columns:1fr 1fr;grid-template-rows:var(--journal-h) var(--gift-h);gap:3px}
 .landscape .corner button,.landscape .corner .giftBtn,.landscape .corner .closetBtn{font-size:clamp(12px,min(2.3cqw,5.4cqh),22px);min-width:0;min-height:0;padding:3px 5px;border-radius:6px;line-height:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
 .landscape .corner button:first-child{grid-column:1/-1;grid-row:1}
 .landscape .corner .giftBtn{grid-column:1;grid-row:2}
 .landscape .corner .closetBtn{grid-column:2;grid-row:2}
 .landscape .corner :is(.giftBtn,.closetBtn){width:100%;height:100%;max-width:calc(2 * var(--gift-h));justify-self:center;box-sizing:border-box;aspect-ratio:2/1;border-radius:clamp(8px,1.4cqw,16px);font-size:clamp(12px,min(2.1cqw,5.5cqh),22px)}
 .landscape .corner .closetBtn::after{content:' ' attr(title);font-size:inherit}
 .landscape .corner .giftBtn[hidden]+.closetBtn{grid-column:1/-1}
 .landscape .corner:has(.closetBtn[hidden]) .giftBtn{grid-column:1/-1}
 article.landscape:has(.corner button:first-child[hidden]){--commands-h:var(--gift-h)}
 .landscape .corner:has(button:first-child[hidden]){grid-template-rows:1fr}
 .landscape .corner:has(button:first-child[hidden]) :is(.giftBtn,.closetBtn){grid-row:1}
 article.landscape:not(:has(.corner button:not([hidden]))){--commands-h:0px}
 .landscape .corner:not(:has(button:not([hidden]))){display:none}
 .landscape.compact footer{bottom:auto}
 .landscape b{left:28%;top:46%;font-size:24px}
 .landscape output{z-index:4;top:10px;left:10px;right:calc(40% + 10px);max-height:calc(100% - 20px);font-size:clamp(12px,2cqw,21px);padding:6px;border-radius:7px;box-sizing:border-box}
 .landscape output button{font-size:11px!important;padding:4px 6px!important;margin:2px!important;border-radius:5px!important}
 .wide-overlay:popover-open{position:fixed;inset:0;margin:auto;width:min(92vw,86dvh,560px);height:min(92vw,86dvh,560px);max-height:none;max-width:none;aspect-ratio:1;border:0;padding:0;color:#fff9e6;box-shadow:0 12px 50px #0007}
 .wide-overlay::backdrop,.wide-dialog::backdrop{background:#092528b5}
 .wide-dialog{padding:0;border:0;border-radius:20px;max-width:none;width:min(92vw,86dvh,560px);max-height:92dvh;background:transparent;color:inherit;overflow:visible}
 @container (max-width:380px){.landscape .meters button{grid-template-columns:14px minmax(0,1fr) minmax(20px,1fr);gap:2px;font-size:10px}.landscape .corner .closetBtn::after{display:none}}
 </style><article><iframe sandbox="allow-scripts" title="Piko en 3D"></iframe><div class="veil"></div><div class="fx"></div><header><div><small>MAINTENANT</small><strong></strong></div><section class="corner"><button hidden>Journal</button><button class="giftBtn" hidden></button><button class="closetBtn" hidden>☰</button></section></header><output aria-live="polite"></output><b></b><footer><span></span><small></small></footer><div class="meters"></div><aside hidden><button>Fermer</button><h3>Journal de la maison</h3><div></div></aside></article>`
      this.stats = [
        ['food', '🍎', 'Faim', '#ffac67', 'Nourrir'],
        ['water', '💧', 'Soif', '#54cffa', 'Donner à boire'],
        ['rest', '🌙', 'Repos', '#b69dfa', 'Dormir'],
        ['wash', '🧼', 'Propreté', '#55dfcb', 'Laver'],
        ['play', '❤️', 'Joie', '#ff8097', 'Jouer']
      ]
      for (const [key, icon, label, color] of this.stats) {
        const btn = document.createElement('button');
        btn.dataset.key = key
        btn.innerHTML = '<em>' + icon + '</em><label>' + label + '</label><i><span style="background:' + color + '"></span></i>'
        btn.onclick = async () => {
          if (this.pending) return;
          this.pending = true
          try {
            await this.h.callWS({
              type: 'pikoultimateha/care',
              action: key
            })
          } catch (e) {
            this.q('output').textContent = e.message || this.tr('Soin indisponible')
          } finally {
            this.pending = false
          }
        }
        this.q('.meters').append(btn)
      }
      this.q('header button').onclick = () => {
        this.q('aside').hidden = false
        this.openWideOverlay()
      }
      this.q('aside button').onclick = () => {
        this.q('aside').hidden = true
        this.syncWideOverlay()
      }
      this.q('article').addEventListener('keydown', e => {
        if (e.key === 'Escape' && this.wideOverlay) {
          e.preventDefault()
          this.dismissWideOverlay()
        }
      })
      const openCloset=async gift=>{
        try{
          this.closet??=(await import('./closet.js?v=101')).closet(this)
          this.closet.show(gift)
          if (this.q('.closet')) this.openWideOverlay()
        }catch(e){this.syncWideOverlay();this.q('output').textContent=this.tr('Action impossible, réessaie.')}
      }
      this.q('.closetBtn').onclick=()=>openCloset(false)
      this.q('.giftBtn').onclick=()=>openCloset(true)
      this.updateCloset=()=>{
        let v=this.wardrobe,b=this.q('.giftBtn')
        b.hidden=!v?.pending;b.textContent='🎁 '+(v?.pending||0)
        b.title=this.tr('Cadeaux')
        this.q('.closetBtn').title=this.tr('Garde-robe')
        this.q('.closetBtn').hidden=!v||!this.showShop
      }
      this.q('iframe').onload = () => this.send()
      this.q('iframe').src = new URL('piko-stage.html?v=101-landscape2', import.meta.url).href
    }
    if (!this.landscape && this.wideOverlay) this.dismissWideOverlay()
    this.q('article').classList.toggle('landscape', this.landscape && !this.wideOverlay)
    this.style.setProperty('--puiko-wide-height', this.landscapeHeight + 'px')
    this.style.minHeight = this.landscape ? this.landscapeHeight + 'px' : ''
    this.prev = null
    if (this.h) this.hass = this.h
  }
  // The animated scene fills the panoramic viewport. Complex
  // controls temporarily open the same native article in the top layer;
  // no second pet instance, duplicated actions, or altered shared settings.
  openWideOverlay() {
    if (!this.landscape || this.wideOverlay) return
    const article = this.q('article')
    this.wideOverlay = true
    article.classList.remove('landscape')
    article.classList.add('wide-overlay')
    if (typeof article.showPopover === 'function') {
      article.setAttribute('popover', 'manual')
      try { article.showPopover() } catch { article.removeAttribute('popover') }
    }
    if (!article.hasAttribute('popover')) {
      const dialog = document.createElement('dialog')
      dialog.className = 'wide-dialog'
      dialog.addEventListener('cancel', e => { e.preventDefault(); this.dismissWideOverlay() })
      this.shadowRoot.append(dialog)
      dialog.append(article)
      this.wideDialog = dialog
      dialog.showModal()
    }
    article.querySelector('.closet button:not([hidden]), aside:not([hidden]) button')?.focus()
    this.wideObserver = new MutationObserver(() => this.syncWideOverlay())
    this.wideObserver.observe(article, {childList:true})
    this.wideObserver.observe(this.q('aside'), {attributes:true,attributeFilter:['hidden']})
  }
  syncWideOverlay() {
    if (!this.wideOverlay || !this.q('aside').hidden || this.q('.closet')) return
    this.closeWideOverlay()
  }
  dismissWideOverlay() {
    this.closet?.dismiss()
    this.q('aside').hidden = true
    this.closeWideOverlay()
  }
  closeWideOverlay() {
    if (!this.wideOverlay) return
    this.wideObserver?.disconnect()
    const article = this.q('article')
    if (article.hasAttribute('popover')) {
      try { article.hidePopover() } catch {}
      article.removeAttribute('popover')
    }
    if (this.wideDialog) {
      this.wideDialog.close()
      this.shadowRoot.append(article)
      this.wideDialog.remove()
      this.wideDialog = null
    }
    this.wideOverlay = false
    article.classList.remove('wide-overlay')
    article.classList.toggle('landscape', this.landscape)
  }
  disconnectedCallback() {
    if (this.wideOverlay) this.dismissWideOverlay()
  }
  send() {
    const fitting=this.fitting
    let wardrobe=this.wardrobe
    if(fitting&&wardrobe){
      const wear=wardrobe.wear.slice()
      wear[fitting.slot]=fitting.item
      wardrobe={...wardrobe,wear}
    }
    this.q('iframe').contentWindow?.postMessage({
      ultimate:true,wardrobe,fitting:fitting?.slot??-1,
      act:fitting?(fitting.slot===8?'play':''):(this.act||''),
      pet: Math.max(0, ['dino', 'chat', 'capybara'].indexOf(this.cfg.animal || this.pet))
    }, '*')
  }
  set hass(h) {
    this.h = h;
    if (!this.cfg) return
    const state = this.cfg.entity ? h.states[this.cfg.entity] : h.states['sensor.puiko_ultimat'] || Object.values(h.states).find(x => x.attributes?.puiko_version)
    const previousLang=this.trLang
    this.trLang=state?.attributes?.language;this.tr=translator(this.trLang)
    // Optional home-control tiles belong to the shared square layout.
    // The panoramic card contains only the pet and its native controls.
    const layout=this.landscape?null:state?.attributes?.dashboard
    const side=['left','right'].includes(layout?.layout),vertical=['top','bottom'].includes(layout?.layout)
    const n=layout?.slots||4,count=n%5===0?5:4,ratio=1+n/(count*count)
    this.style.setProperty('--aspect',side?ratio:vertical?1/ratio:1)
    this.style.setProperty('--offset',vertical?(4*n/(count*count))+'px':'0px')
    this.style.setProperty('--extra',side?'4px':'0px')
    if(this.cfg.fit_screen===true&&!this.landscape){
      this.style.width='min(100%, calc((100dvh - var(--header-height,56px) - 16px - var(--offset))*var(--aspect) + var(--extra)))'
      this.style.margin='0 auto'
      this.fitted=true
    }else if(this.fitted){this.style.width=this.style.margin='';this.fitted=false}
    this.latestBoard=layout
    if(layout&&layout.layout!=="off"){
      if(this.boardFn)this.boardFn(this,layout,h)
      else if(!this.loadingBoard)this.loadingBoard=import('./board.js?v=101').then(({board})=>{
        this.boardFn=board
        if(this.latestBoard&&this.latestBoard.layout!=="off")board(this,this.latestBoard,this.h)
      }).catch(()=>{this.loadingBoard=null;this.q("output").textContent=this.tr('Cases indisponibles')})
    }else if(this.deck){
      this.deck.remove();this.deck=null;this.boardKey=null
      for(const k of ["display","gridTemplateColumns","gap"])this.style[k]=""
    }
    if (state === this.prev) return
    this.prev = state
    const attrs = state?.attributes || {}
    const T=this.tr=translator(attrs.language)
    const previous=this.wardrobe
    if(this.showShop&&!attrs.show_shop&&attrs.show_shop===false)this.closet?.dismiss()
    this.showShop=attrs.show_shop!==false
    this.q('header button').hidden=!attrs.show_journal
    if(!attrs.show_journal)this.q('aside').hidden=true
    this.wardrobe=attrs.wardrobe
    this.updateCloset()
    if(previousLang!==this.trLang||previous?.pending!==this.wardrobe?.pending||previous?.unlock_all!==this.wardrobe?.unlock_all||previous?.opened!==this.wardrobe?.opened)this.closet?.refresh()
    this.q('header button').textContent=T('Journal')
    this.q('aside h3').textContent=T('Journal')
    this.q('aside button').textContent=T('Fermer')
    this.pet = attrs.animal
    this.q('article').classList.toggle('compact', !attrs.show)
    for (const [key, icon, label, color, action] of this.stats) {
      const btn = this.q('[data-key=' + key + ']'),
        n = attrs.levels?.[key] ?? 0
      btn.querySelector('span').style.width = n + '%'
      btn.querySelector('label').textContent = key === 'rest' && attrs.sleeping ? T('Réveil') : T(label)
      btn.title = (key === 'rest' && attrs.sleeping ? T('Réveiller') : T(action)) + ' · ' + n + ' %'
      btn.setAttribute('aria-label', btn.title)
      btn.disabled = attrs.linked_sleep || !attrs.levels || !!attrs.sleeping && key !== 'rest' || !!this.cfg.preview
    }
    this.q('header small').textContent = attrs.pet_name || 'Puiko'

    const q = this.q,
      a = state?.attributes || {},
      sky = a.sky || [],
      cur = a.current,
      events = a.events || [],
      ex = events.find(e=>e.action==='info'&&e.rule_id&&e.priority===5)||events[0], animation = events.find(e => e.action !== "info")
    const has = (...keys) => keys.some(k => sky.includes(k)),
      snow = has('snowy', 'snowy-rainy') || cur?.includes('snowy'),
      hot = Math.max(a.temp ?? -100, a.high ?? -100) >= a.limit
    const rain = ['rainy', 'pouring', 'lightning-rainy'].includes(cur) || has('rainy', 'pouring', 'lightning-rainy')
    const kind = snow ? 'snow' : hot ? 'hot' : rain ? 'rain' : ''
    if (kind !== this.kind) {
      this.kind = kind;
      q('.veil').className = 'veil ' + kind
      q('.fx').replaceChildren()
      if (snow)
        for (let j = 0; j < 36; j++) {
          let el = document.createElement('i');
          el.textContent = '❄'
          el.style.cssText = 'left:' + ((j * 37) % 99) + '%;font-size:' + (2 + j % 3) + 'cqw;animation-duration:' + (6 + j % 5) + 's;animation-delay:-' + j * .71 + 's'
          q('.fx').append(el)
        }
      if (kind === 'rain') {
        for (let j = 0; j < 52; j++) {
          let el = document.createElement('i'),
            d = (j * 31 % 53) / 53
          el.className = 'drop'
          el.style.cssText = 'left:' + ((j * 41) % 114) + '%;--size:' + (1.12 + d * 1.52) + 'cqw;--opacity:' + (.39 + d * .57) + ';--time:' + (2.2 - d * 1.04) + 's;animation-delay:-' + j * .373 + 's'
          el.innerHTML = '<svg viewBox="0 0 16 26"><path d="M8 1C6 8 1 12 1 18a7 7 0 0 0 14 0C15 12 10 8 8 1Z" fill="#40c5ef" stroke="#bcefff" stroke-width="1.1"/><path d="M3 19Q8 24 13 17Q12 23 8 23Q4 23 3 19" fill="#117bbc"/><path d="M5 18Q4 16 7 11" fill="none" stroke="white" stroke-width="2.1" stroke-linecap="round"/><circle cx="10" cy="21" r="1.1" fill="#a2fbff"/></svg>'
          q('.fx').append(el)
        }
        for (let j = 0; j < 10; j++) {
          let el = document.createElement('i');
          el.className = 'splash';
          el.style.cssText = 'left:' + (17 + j * 7) + '%;--y:' + (76 + 3 * Math.sin(j)) + '%;animation-delay:-' + j * .43 + 's';
          q('.fx').append(el)
        }
      }
    }
    q('strong').textContent = [T(skies[cur]) || (a.weather_set ? T('Indisponible') : T('Maison')), a.temp != null ? a.temp + ' °C' : ''].join(' ')
    let title = sky.length || a.high != null ? [has('snowy', 'snowy-rainy') ? T('Neige prévue') : has('lightning', 'lightning-rainy') ? T('Orages prévus') : hot ? T('Forte chaleur') : has('rainy', 'pouring') ? T('Pluie prévue') : T(skies[sky[0]]) || T('Prévisions'), a.high != null ? T('jusqu’à')+' ' + a.high + ' °C' : ''].filter(Boolean).join(' · ') : a.weather_set ? T('Prévisions indisponibles') : a.levels ? this.stats.map(([k, _, label]) => [T(label), a.levels[k]]).sort((a, b) => a[1] - b[1])[0].join(' · ') + ' %' : 'Puiko Ultimat'
    q('footer span').textContent = title
    q('footer small').textContent = a.forecast_type ? T('Aujourd’hui') : !a.weather_set && a.levels ? (a.autonomous ? T('Autonome') : T('Manuel')) : ''
    const bad = !state || ['unknown', 'unavailable'].includes(state.state)
    q('output').textContent = bad ? this.tr('Vérifie le capteur Puiko Ultimat') : ex ? ex.text + (events.length > 1 ? ' (+' + (events.length - 1) + ')' : '') : hot ? this.tr('Forte chaleur · Pense à boire !') : a.missing?.length ? this.tr(attrs.show_journal?'Capteur indisponible · Voir journal':'Capteur indisponible') : ''
    q('output').className = ex?.priority >= 5 ? 'danger' : ''
    this.act = animation?.action || (hot ? 'heat' : cur === 'sunny' ? 'sun' : '')
    const info = ex?.action === 'info'
    if (info) q('output').textContent = (ex.icon || '💬') + '  ' + ex.text
    const out=q('output')
    out.style.borderLeft=info&&ex.color?'1.8cqw solid '+ex.color:''
    if(info&&ex.rule_id&&!this.cfg.preview){
      const row=document.createElement('div')
      for(const [pause,label] of [[false,T('Acquitter')],[true,T('Suspendre')+' '+(ex.snooze%60?ex.snooze+' s':ex.snooze/60+' min')]]){
        const b=document.createElement('button')
        b.style.cssText='padding:1.6cqw;margin:1cqw;font-size:3cqw;border-radius:2cqw'
        b.textContent=label;b.onclick=async()=>{try{await h.callWS({type:'pikoultimateha/notice',rule:ex.rule_id,at:ex.at,pause})}catch{b.textContent=T('Action impossible, réessaie.')}}
        row.append(b)
      }
      out.append(row)
    }
    q('b').textContent = info || ['coffee','heat','wash','sun','food','play','water'].includes(this.act) ? '' : animation?.icon || icons[this.act] || ''
    if (!info && ((!ex && hot && !bad) || (['coffee','heat','wash'].includes(this.act) && ex?.priority < 5 && ['Pause café','Sous la douche','Il fait chaud','Il fait chaud au salon'].includes(ex.text)))) q('output').textContent=''
    const frameKey = [this.pet,this.wardrobe?.stage,this.wardrobe?.plants?.join(","),...(this.wardrobe?.wear||[]), this.act, animation?.at].join(':')
    if (this.frameKey !== frameKey) {
      this.frameKey = frameKey;
      this.send()
    }
    let list = q('aside div');
    list.replaceChildren()
    const line = t => {
      let p = document.createElement('p');
      p.textContent = t;
      list.append(p)
    }
    if (a.levels) line(this.stats.map(([k, _, label]) => T(label) + ' ' + a.levels[k] + ' %').join(' · '))
    for (let e of events) line(T('En cours')+' · ' + e.text)
    for (let s of a.missing || []) line(T('Indisponible')+' · ' + s)
    for (let e of a.journal || []) line(new Date(e.at * 1000).toLocaleTimeString(this.trLang) + ' · ' + e.text)
    if (!list.children.length) line(T('Aucun événement'))
  }
}
if (!customElements.get('puiko-ultimat-card')) {
  customElements.define('puiko-ultimat-card', Ultimate)
  window.customCards = window.customCards || []
  window.customCards.push({
    type: 'puiko-ultimat-card',
    name: 'Puiko Ultimat',
    description: 'La maison racontée par Piko'
  })
}
