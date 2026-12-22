const fs=require('fs'),assert=require('assert')
for(const name of ["custom_components/pikoultimateha/frontend/board.js"]){
const bind=new Function('performance',fs.readFileSync(name,'utf8').replace(/^import .*$/m,'').replaceAll('export function','function')+';return bind')({now:()=>t})
let t=0
for(const kind of ['touch','pen','mouse','long','cancel','drag','leave','outside','keyboard','double']){
let log=[],b={isConnected:true,update(){},getBoundingClientRect:()=>({left:0,right:100,top:0,bottom:100})}
const card={cfg:{},getRootNode:()=>null,deck:{contains:()=>true},h:{states:{},callService:(d,m)=>log.push(m)}}
const act=m=>({action:'perform-action',perform_action:'cover.'+m})
bind(card,b,{tap_action:act('open_cover'),hold_action:act('stop_cover'),double_tap_action:kind==='double'?act('close_cover'):null},0)
for(let i=0;i<(kind==='double'?2:1);i++){
const e={pointerType:kind==='mouse'?'mouse':kind==='pen'?'pen':'touch',button:0,clientX:5,clientY:5,isPrimary:true,detail:1}
if(kind==='keyboard'){b.onclick({detail:0});break}
b.onpointerdown(e)
t+=kind==='long'?650:50
if(kind==='cancel')b.onpointercancel()
if(kind==='drag')b.onpointermove({...e,clientX:40})
if(kind==='leave')b.onpointerleave()
b.onpointerup?.({...e,clientX:kind==='outside'?-1:5})
if(kind!=='mouse')b.onpointerleave()
if(!process.env.NOCLICK||kind==='mouse')b.onclick(e)
}
console.log(kind,log)
assert.deepStrictEqual(log,['cancel','drag','leave','outside'].includes(kind)?[]:[kind==='long'?'stop_cover':kind==='double'?'close_cover':'open_cover'])
}
}
