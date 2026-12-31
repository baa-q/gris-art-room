import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {readPNG} from './check-color-boundaries.mjs';
import {READER_PREVIEW_BOXES} from '../gris-reader-preview.mjs';
const root=process.argv[2]||'.',N=640;
const read=p=>readFileSync(join(root,p));
const audit=JSON.parse(read('assets/revised/audit.json'));
assert.equal(audit.length,363);
const symbols=JSON.parse(read("content/easy-symbol-art.json")).additions;
assert.deepEqual(Object.keys(READER_PREVIEW_BOXES).sort(),[...audit.map(a=>a.id),...symbols.map(a=>a.id)].sort());
const source=read('index.html').toString(),embedded={};
for(const m of source.matchAll(/<script src="\.\/([^"]+data[^"]+\.js)"/g)){
 const src=read(m[1]).toString(),payload=src.split('Object.assign(globalThis.__SAEK_ASSETS,')[1].trim();
 Object.assign(embedded,JSON.parse(payload.replace(/\);?$/,'')));
}
let minRatio=1,maxRatio=0,violations=[];
for(const a of [...audit,...symbols]){
 const [x,y,side]=READER_PREVIEW_BOXES[a.id];
 assert(side>0&&side<=N&&Number.isFinite(x)&&Number.isFinite(y));
 const file='assets/art/'+a.id+'-ink.png';
 const raw=embedded[file]?Buffer.from(embedded[file].split(',')[1],'base64'):read(file);
 const ink=readPNG(raw);let l=N,t=N,r=-1,b=-1;
 for(let k=0;k<N*N;k++){
  const p=k*ink.channels,alpha=ink.channels===4||ink.channels===2?ink.px[p+ink.channels-1]/255:1;
  const shade=ink.channels===1||ink.channels===2?ink.px[p]:.2126*ink.px[p]+.7152*ink.px[p+1]+.0722*ink.px[p+2];
  if(shade*alpha+255*(1-alpha)>220)continue;
  const xx=k%N,yy=Math.floor(k/N);l=Math.min(l,xx);r=Math.max(r,xx);t=Math.min(t,yy);b=Math.max(b,yy);
 }
 if(l<x-0.1 || t<y-0.1 || r+1>x+side+.1 || b+1>y+side+.1)violations.push([a.id,[l,t,r+1,b+1],[x,y,side]]);
 const ratio=Math.max(r+1-l,b+1-t)/side;minRatio=Math.min(minRatio,ratio);maxRatio=Math.max(maxRatio,ratio);
}
assert.equal(violations.length,0,JSON.stringify(violations.slice(0,20)));
assert(minRatio>=.95&&maxRatio<=1.001,JSON.stringify({minRatio,maxRatio}));
console.log('Reader preview: 363 original + '+symbols.length+' new symbol ink extents preserved, visible side occupancy '+(100*minRatio).toFixed(2)+'–'+(100*maxRatio).toFixed(2)+'%');
