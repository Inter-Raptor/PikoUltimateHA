const fs=require('node:fs'),assert=require('node:assert/strict')
const path='custom_components/pikoultimateha/frontend/'
const layoutCSS=fs.readFileSync(path+'pikoultimateha.js','utf8');assert(layoutCSS.includes('60cqw - 9px')&&layoutCSS.includes('var(--puiko-wide-height,360px)')&&layoutCSS.includes('shopOpen .meters'));
const source=fs.readFileSync(path+'closet.js','utf8').replace(/^import .*$/m,'').replace('export function closet','function closet')
class Node{
 constructor(tag,parent=null){this.tag=tag;this.parent=parent;this.children=[];this.events={};this.style={};this.classes=new Set();this.classList={toggle:(k,on)=>on?this.classes.add(k):this.classes.delete(k),add:k=>this.classes.add(k),remove:k=>this.classes.delete(k)}}
 get isConnected(){return this.parent?this.parent.isConnected:this.root===true}
 append(x){x.remove();x.parent=this;this.children.push(x)}
 remove(){if(this.parent){this.parent.children=this.parent.children.filter(x=>x!==this);this.parent=null}}
 replaceChildren(){for(let c of this.children)c.parent=null;this.children=[]}
 setAttribute(){}
 focus(){}
 addEventListener(k,f){this.events[k]=f}
 querySelector(tag){for(const c of this.children){if(c.tag===tag)return c;const n=c.querySelector(tag);if(n)return n}return null}
 getContext(){return {font:'',measureText:t=>({width:String(t).length*60||60})}}
}
let now=0,timers=new Map(),seq=0,setTimer=(fn,n)=>{let k=++seq;timers.set(k,{fn,at:now+n});return k},clearTimer=k=>timers.delete(k);
const tick=ms=>{let until=now+ms;while(1){const next=[...timers].filter(([,v])=>v.at<=until).sort((a,b)=>a[1].at-b[1].at)[0];if(!next)break;now=next[1].at;timers.delete(next[0]);next[1].fn()}now=until};
const names=Array.from({length:9},()=>Array.from({length:42},(_,i)=>'item '+i)),art=names,starter=[[0,1]],gifts=[[1,1]];
const document={createElement:t=>new Node(t)},make=new Function('document','names','art','starter','gifts','setTimeout','clearTimeout',source+';return closet')(document,names,art,starter,gifts,setTimer,clearTimer)
const host=new Node('article');host.root=true;const side=new Node('div');host.append(side);let sent=0,ws=0;
const card={q:s=>s==='article'?host:s==='.side'?side:new Node('button'),shadowRoot:{append(){}},landscape:true,wardrobe:{stage:1,wear:Array(9).fill(0),plants:Array(20).fill(0),pending:1,opened:0,next:[0,1],unlock_all:true},showShop:true,tr:x=>x,trLang:'fr',send(){sent++},h:{callWS:async()=>{ws++;return card.wardrobe}}}
const wardrobe=make(card)
wardrobe.show(false);let layer=host.children[1];assert(layer.isConnected);assert(host.classes.has('shopOpen'))
tick(119000);assert(layer.isConnected);layer.events.pointerdown();tick(2000);assert(layer.isConnected);tick(118000);assert(!layer.isConnected);assert(!host.classes.has('shopOpen'));assert.equal(ws,0)
wardrobe.show(false);layer=host.children[1];const cats=layer.children.find(x=>x.className==='cats');cats.children[0].onclick();const grid=layer.children.find(x=>x.className==='grid');grid.children[1].onclick();assert.deepEqual(card.fitting,{slot:0,item:1});assert(layer.isConnected)
const close=layer.children[0].children.at(-1);close.onclick();assert(!layer.isConnected);assert.equal(card.fitting,null);assert.equal(ws,0)
wardrobe.show(true);assert(host.children[1].isConnected);wardrobe.dismiss();assert.equal(host.children.length,1);assert.equal(timers.size,0)
card.landscape=false;wardrobe.show(false);assert(host.children[1].isConnected);wardrobe.dismiss();assert.equal(host.children.length,1);assert.equal(timers.size,0)
assert(sent>0);console.log('PASS: right-side wardrobe, fitting, manual close, gift, two-minute inactivity reset, square fallback, no unattended commands')
