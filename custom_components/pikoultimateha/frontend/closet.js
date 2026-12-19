import {names,starter,gifts,art} from './catalog.js?v=094'
export function closet(card){
 const host=card.q('article'), layer=document.createElement('div')
 layer.className='closet'
 const css=document.createElement('style')
 css.textContent=`
 .fitting>header,.fitting>footer,.fitting>.meters,.fitting>.fx,.fitting>.veil,.fitting>b,.fitting>output:not(.danger){visibility:hidden}
 .fitting>output.danger{z-index:9;pointer-events:none}
 .zoomFit>iframe{transform:scale(1.38);transform-origin:50% 56%}
 .closet.tryOn{background:none;inset:0;padding:4cqw}
 .tryOn .row{padding:1cqw;background:#102f34ec;border-radius:4cqw}
 .tryOn .focus{font-size:4cqw}
 .tryOn .row:last-child button{flex:1}
 .closet{position:absolute;inset:1.6%;background:#102f34f7;border-radius:4cqw;padding:3cqw;z-index:7;color:#fff9dd;display:flex;flex-direction:column;gap:2cqw;box-sizing:border-box;font:650 4cqw system-ui}
 .closet button{display:flex;align-items:center;justify-content:center;flex-direction:column;font:inherit;min-width:0;min-height:0;overflow:hidden;padding:1cqw;background:#245659;border-radius:3cqw;line-height:1.15}
 .closet button:focus-visible{outline:2px solid white}.closet button:hover,.closet button.chosen{background:#ffdf75;color:#132f35}
 .closet .grid{flex:1;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);gap:1cqw;min-height:0}
 .closet .cats{flex:1;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);font-size:3.3cqw;gap:2cqw}
 .closet .row{display:flex;align-items:center;justify-content:space-between;gap:1cqw;min-height:10cqw}
 .closet .row button{padding:2cqw 3cqw;min-width:10cqw}
 .closet img{object-fit:contain;max-height:100%;max-width:100%}
 .closet .reveal{display:grid;place-items:center;flex:1;min-height:0;text-align:center;font-size:5cqw}
 .closet .reveal img{width:37cqw}
 .closet .reveal i{font:normal 22cqw system-ui}
 .closet .cats i{font:normal 9cqw system-ui}
 .closet .grid button{font-size:7cqw}.closet .focus{flex:1;text-align:center;font-size:3.2cqw;overflow-wrap:anywhere}
 `
 card.shadowRoot.append(css)
 const cats=['Tête','Yeux','Dos','Cou','Compagnons','Tenues','Plantes','Lieux','Jouets'],icons=['🧢','👓','🎒','🧣','🐸','👕','🌻','🏝️','⚽']
 let section=-1,page=0,busy=false,opened=false,focus=null
 const node=(p,tag,cl='',text='')=>{let e=document.createElement(tag);e.className=cl;e.textContent=text;p.append(e);return e}
 const btn=(p,label,fn)=>{const b=node(p,'button','',label);b.onclick=()=>{if(!busy)fn()};return b}
 function preview(slot,item){
   card.fitting=slot==null?null:{slot,item}
   host.classList.toggle('fitting',!!card.fitting)
   host.classList.toggle('zoomFit',[0,1,2,3,5].includes(slot))
   layer.classList.toggle('tryOn',!!card.fitting)
   card.send()
 }
 const close=()=>{layer.remove();preview();section=-1;opened=false;focus=null;card.q('.closetBtn').focus()}
 layer.onkeydown=e=>{if(e.key==='Escape')close()}
 function draw(){
  const v=card.wardrobe,T=card.tr
  if(!v)return close()
  if(section===9&&!v.next||section!==9&&!card.showShop)return close()
  const trial=section===9?opened:focus!=null
  if(!trial&&card.fitting)preview()
  layer.replaceChildren()
  const top=node(layer,'div','row')
  if(section!==-1&&card.showShop)btn(top,'‹',()=>{if(focus!=null)focus=null;else section=-1;opened=false;draw()}).title=T('Retour')
  const title=node(top,'div','focus',T(section===-1?'Garde-robe':section===9?'Cadeaux':cats[section]))
  btn(top,'×',close).title=T('Fermer')
  const pic=(p,s,i)=>{
    if(!i)node(p,'i','','⊘')
    else if(s>=7||s===0&&i>40)node(p,'i','',art[s][i])
    else {const img=node(p,'img');const alt=s<5&&i>20;img.src=art[s][alt?i-20:i];if(alt)img.style.filter='sepia(.4) saturate(1.7) hue-rotate('+[300,130,220,175][(s+i)%4]+'deg)';img.alt=T(names[s][i])}
  }
  async function send(op,slot,item){
    if(busy)return
    busy=true
    try{
     const updated=await card.h.callWS({type:'pikoultimateha/wardrobe',op,slot,item,opened:v.opened})
     card.wardrobe=updated;card.send();card.updateCloset?.()
     opened=false
     if(op==='store'&&updated.pending){section=9;draw()}
     else close()
    }catch{node(layer,'div','focus',T('Action impossible, réessaie.'))}
    finally{busy=false}
  }
  if(section===-1){
    const c=node(layer,'div','cats')
    cats.forEach((key,s)=>{
      const b=btn(c,'',()=>{section=s;page=0;focus=null;draw()})
      node(b,'i','',icons[s]);node(b,'span','',T(key))
    })
    if(v.pending)btn(layer,'🎁 '+T('Cadeaux')+' · '+v.pending,()=>{section=9;opened=false;draw()}).style.minHeight='11cqw'
  }else if(section===9){
    if(!v.next){section=-1;return draw()}
    const [s,i]=v.next,area=node(layer,'div','reveal')
    if(!opened){
      node(area,'i','','🎁');btn(area,T('Ouvrir')+' · '+v.pending,()=>{opened=true;draw()}).className='chosen'
    }else{
      preview(s,i);title.textContent=T(cats[s])+' · '+T(names[s][i])
      const row=node(layer,'div','row')
      btn(row,T('Ranger'),()=>send('store',s,i))
      btn(row,T('Équiper'),()=>send('put',s,i)).className='chosen'
    }
  }else if(focus!=null){
    const s=section,i=focus
    preview(s,i)
    title.textContent=T(names[s][i])+(s===6&&i?' · '+v.plants[i-1]+'/30':'')
    node(layer,'div','reveal')
    const row=node(layer,'div','row')
    btn(row,T('Retour'),()=>{focus=null;draw()})
    btn(row,T(i?'Équiper':'Retirer'),()=>send('wear',s,i)).className='chosen'
  }else{
    const s=section,ids=[0,...starter.concat(v.unlock_all?gifts:(v.claimed??gifts.slice(0,v.opened))).filter(x=>x[0]===s).map(x=>x[1])].sort((a,b)=>a-b),grid=node(layer,'div','grid')
    ids.slice(page*16,page*16+16).forEach(i=>{
      const b=btn(grid,'',()=>{focus=i;draw()})
      b.title=T(names[s][i]);b.setAttribute('aria-label',b.title);pic(b,s,i)
      if(i===(focus??v.wear[s]))b.className='chosen'
    })
    const row=node(layer,'div','row')
    if(page)btn(row,'‹',()=>{page--;focus=null;draw()})
    node(row,'div','focus',T(names[s][focus??v.wear[s]])+(s===6&&(focus??v.wear[s])?' · '+v.plants[(focus??v.wear[s])-1]+'/30':''))
    if(ids.length>16*(page+1))btn(row,'›',()=>{page++;focus=null;draw()})
  }
 }
 return {dismiss(){if(layer.isConnected)close()},show(gift){focus=null;section=gift?9:-1;opened=false;host.append(layer);draw();layer.querySelector('button')?.focus()},refresh(){if(layer.isConnected){focus=null;opened=false;draw()}}}
}
