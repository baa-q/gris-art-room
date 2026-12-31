import assert from "node:assert/strict";
import {strokeSample,paintSegment,legacySegment,canonicalPaintColor,addCustomPaint} from "../gris-paint-strokes.mjs";
function widths(tool,period,pressure=0,type="touch",base=28){
 const state={};const pts=[];
 for(let i=0;i<25;i++)pts.push(strokeSample([20+i*4,80],i*period,pressure,type,tool,base,state));
 return pts.map(p=>p[2]);
}
const slow=widths("brush",70),fast=widths("brush",5);
assert(slow.at(-1)>fast.at(-1)*1.5,{slow,fast});
assert(slow.every(w=>w>=8&&w<=36));
assert(widths("brush",25,.9,"pen").at(-1)>widths("brush",25,.1,"pen").at(-1));
assert.equal(new Set(widths("pen",5)).size,1);
assert.equal(widths("pen",5).at(-1),widths("pen",70).at(-1));
assert.equal(widths("pencil",5,0,"touch",12).at(-1),widths("pencil",5,0,"touch",55).at(-1));
function makeCtx(){const ops=[];return [new Proxy({},{
 get(o,k){if(k==="ops")return ops;return (...a)=>ops.push([k,...a])},
 set(o,k,v){ops.push([k,v]);return true}
}),ops]}
const run=(op,points)=>{const [ctx,calls]=makeCtx();for(let i=0;i<points.length;i++)paintSegment(ctx,op,points[Math.max(0,i-1)],points[i]);return calls;};
const sample=[[10,10,3],[40,30,10],[68,32,5]];
assert.deepEqual(run({tool:"pencil",size:55,color:"#ffaa12"},sample),run({tool:"pencil",size:55,color:"#ffaa12"},sample));
assert(run({tool:"pencil",size:55,color:"#ffaa12"},sample).length>run({tool:"pencil",size:12,color:"#ffaa12"},sample).length);
const [oldCtx,oldCalls]=makeCtx();legacySegment(oldCtx,"#123456",28,[10,10],[20,20]);const [newCtx,newCalls]=makeCtx();paintSegment(newCtx,{type:"brush",color:"#123456",size:28,points:[[10,10],[20,20]]},[10,10],[20,20]);assert.deepEqual(newCalls,oldCalls);
assert.equal(canonicalPaintColor("hsl(180 100% 50%)"),"#00ffff");assert.equal(canonicalPaintColor("#AABBCC"),"#aabbcc");
assert.deepEqual(addCustomPaint(["#aabbcc"],"#AABBCC"),["#aabbcc"]);assert.deepEqual(addCustomPaint([],"#ffffff",["#ffffff"]),[]);assert.deepEqual(addCustomPaint([], "hsl(0 100% 50%)"),["#ff0000"]);
console.log("Speed, normalized width, pen pressure, pencil intensity, deterministic replay, legacy strokes, exact custom color dedup: PASS");
