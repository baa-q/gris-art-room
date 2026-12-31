import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {readPNG,reaches} from './check-color-boundaries.mjs';
import {createHash} from 'node:crypto';
const root=process.argv[2]||'.',N=640;
const read=p=>readFileSync(join(root,p)),json=p=>JSON.parse(read(p));
const manifest=json('assets/revised/manifest.json'),audit=json('assets/revised/audit.json');
const source=read('index.html').toString(),embedded={};
for(const m of source.matchAll(/<script src="\.\/([^"]+data[^"]+\.js)"/g)){
 const src=read(m[1]).toString(),payload=src.split('Object.assign(globalThis.__SAEK_ASSETS,')[1].trim();
 Object.assign(embedded,JSON.parse(payload.replace(/\);?$/,'')));
}
const art=(id,kind)=>{
 const file='assets/art/'+id+'-'+kind+'.png';
 return embedded[file]?Buffer.from(embedded[file].split(',')[1],'base64'):read(file);
};
const M=(m,i)=>m.channels===4&&m.px[i*m.channels+3]===0?0:m.px[i*m.channels]+256*m.px[i*m.channels+1];
const isWhite=(im,i)=>{
 const p=i*im.channels,alpha=im.channels===4||im.channels===2?im.px[p+im.channels-1]/255:1;
 const shade=im.channels===1||im.channels===2?im.px[p]:.2126*im.px[p]+.7152*im.px[p+1]+.0722*im.px[p+2];
 return shade*alpha+255*(1-alpha)>155;
};
const sha=b=>createHash('sha256').update(b).digest('hex');
assert.equal(audit.length,363);
assert.equal(new Set(audit.map(x=>x.id)).size,363);
assert.deepEqual(Object.keys(manifest).sort(),audit.filter(x=>x.status==='repaired').map(x=>x.id).sort());
const app=read('gris-v152-app.js').toString();assert(app.includes('Object.freeze(/*REVISED_MANIFEST*/'+JSON.stringify(manifest)+')'));
// Check the exact published page inventory, not just the expected total.
const literal=name=>JSON.parse(app.match(new RegExp('const '+name+'\\s*=\\s*([\\s\\S]*?);\\n'))[1]);
const base=['animals','sea','space','dino','rides','treats'].flatMap(id=>[1,2,3,4].map(n=>id+'-'+n));
const publicIds=[...base,...Object.values(literal('NEW_ART')).flat().map(x=>x[0]),...literal('SPORTS_ART').map(x=>x[0]),...literal('TRAVEL_ART').map(x=>x[0]),...Object.values(literal('STORY_ART')).flat().map(x=>x[0])];
assert.deepEqual(audit.map(x=>x.id).sort(),publicIds.sort(),'실제 공개 도안과 전수 검사 목록 불일치');
let verified=0,checks=0;
const bundles={};
function boundaryItem(b,id){
 const name=b.bundle;if(!bundles[name])bundles[name]=JSON.parse(read('assets/revised/'+name+'.mjs').toString().trim().replace(/^export default /,'').replace(/;$/,''));
 const item=bundles[name][id];assert(item,id+' missing bundle entry');
 return item;
}
const decodeData=src=>Buffer.from(src.split(',')[1],'base64');
for(const a of audit){
 const ib=art(a.id,'ink'),mb=art(a.id,'map');
 assert.equal(sha(ib),a.inkSourceSha256,a.id+' original ink changed');
 assert.equal(sha(mb),a.mapSourceSha256,a.id+' original region map changed');
 const ink=readPNG(ib),legacyMap=readPNG(mb);
 if(!manifest[a.id]){
  continue;
 }
 const b=manifest[a.id];assert.equal(b.w,b.h);assert(b.x>=0&&b.y>=0&&b.w>0&&b.x+b.w<=N&&b.y+b.h<=N);
 const item=boundaryItem(b,a.id),map=readPNG(decodeData(item.map));
 const patch=b.patch?readPNG(decodeData(item.boundary)):null;
 const w=new Uint8Array(N*N);let added=0;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const k=y*N+x,inside=x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h,ps=patch&&patch.px[k*patch.channels+3]>0;
  if(ps){added++;assert(inside,a.id+' patch outside native crop');assert(!isWhite(patch,k),a.id+' visible closure is not ink');}
  if(!inside){assert.equal(M(map,k),0,a.id+' map outside crop');assert(isWhite(ink,k),a.id+' original ink cropped');}
  w[k]=inside&&isWhite(ink,k)&&!ps;
 }
 assert.equal(added,a.patchPixels,a.id+' patch size mismatch');assert(added<=1200+(a.manualPatchPixels||0),a.id+' excessive ink addition');
 const tests=a.checks.slice();
 if(a.id==='animals-r20')tests.push({points:[[284,509],[121,255]],newIds:[87,86]},{points:[[121,255],[509,252]],newIds:[86,88]});
 for(const t of tests){
  const [x,y]=t.points[0],[u,v]=t.points[1],i=y*N+x,j=v*N+u;
  assert(w[i]&&w[j],a.id+' test point not on white source/patch region');
  assert.notEqual(M(map,i),M(map,j),a.id+' same revised region');
  assert.equal(M(map,i),t.newIds[0],a.id+' unexpected revised ID');assert.equal(M(map,j),t.newIds[1]);
  assert(!reaches(w,i,j,N),a.id+' invisible barrier / open contour; no approved correction');
  checks++;
 }
 verified++;
}
console.log('전수 도안 원본 보존 검사 363장, 별도 교정 지도 '+verified+'장, 실제 픽셀 폐합·독립 영역 '+checks+'쌍 통과');
