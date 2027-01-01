const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const root = __dirname
const stagePath = fs.existsSync(path.join(root,'stage.html')) ? path.join(root,'stage.html') : path.join(root,'custom_components/pikoultimateha/frontend/piko-stage.html')
const cardPath = fs.existsSync(path.join(root,'card.mjs')) ? path.join(root,'card.mjs') : path.join(root,'custom_components/pikoultimateha/frontend/pikoultimateha.js')
const stage = fs.readFileSync(stagePath,'utf8')
const card = fs.readFileSync(cardPath,'utf8')
const resizeCode = stage.match(/let renderReady=false,contextLost=false,lastWidth=0,lastHeight=0\nfunction resize\(\)\{[\s\S]*?\n\}/)[0]
const env = {w:0,h:0,header:480,headerHeight:480,sizes:[],projections:0}
// Run the actual resize closure with live dimensions supplied by getters.
const live = new Function('env','let innerWidth=0,innerHeight=0; const $=()=>({clientWidth:env.header,clientHeight:env.headerHeight}),C={updateProjectionMatrix(){env.projections++;assertFinite(C.right,C.left)}},R={setSize(...a){env.sizes.push(a)}};function assertFinite(...n){if(n.some(v=>!Number.isFinite(v)))throw Error("bad camera")}\n'+resizeCode+'\nreturn ()=>{innerWidth=env.w;innerHeight=env.h;return resize()}')(env)
assert.equal(live(),false)
assert.equal(env.sizes.length,0)
env.w=500;env.h=400
assert.equal(live(),true)
assert.deepEqual(env.sizes,[[480,350,false]])
assert.equal(live(),true)
assert.equal(env.sizes.length,1)
env.header=0
assert.equal(live(),false)
env.header=600
assert.equal(live(),true)
assert.deepEqual(env.sizes.at(-1),[600,350,false])
env.headerHeight=720
assert.equal(live(),true)
assert.deepEqual(env.sizes.at(-1),[600,526,false])
const checkCode=card.match(/  checkStage\(\) \{[\s\S]*?\n  \}/)[0].replace('import.meta.url',"'https://example.test/card.js'")
let rect={width:0,height:0,bottom:0,top:0,right:0,left:0}
let loads=0
const iframe={getBoundingClientRect:()=>rect,set src(v){loads++;assert.match(v,/piko-stage\.html\?v=103&retry=/)}}
const doc={hidden:false}
const make=new Function('document','innerWidth','innerHeight','return class {\n'+checkCode+'\n}')(doc,1000,800)
const instance=new make()
instance.q=()=>iframe
instance.isConnected=true
for(let i=0;i<30;i++)instance.checkStage()
assert.equal(loads,0)
rect={width:400,height:400,bottom:400,top:0,right:400,left:0}
doc.hidden=true
for(let i=0;i<30;i++)instance.checkStage()
assert.equal(loads,0)
doc.hidden=false
instance.stageReady=true
for(let i=0;i<30;i++)instance.checkStage()
assert.equal(loads,0)
instance.stageReady=false
for(let i=0;i<14;i++)instance.checkStage()
assert.equal(loads,0)
instance.checkStage()
assert.equal(loads,1)
for(let i=0;i<60;i++)instance.checkStage()
assert.equal(loads,1)
assert.ok(stage.includes('(!visible&&renderReady)'))
assert.ok(stage.includes('webglcontextrestored'))
assert.ok(stage.includes('reportStage(true)'))
assert.ok(card.includes('e.source!==this.q?.(\'iframe\')?.contentWindow'))
console.log('PASS: zero-size startup, resize, hidden/ready iframe, bounded recovery')
