#!/usr/bin/env node
import {readFileSync,existsSync,realpathSync} from 'node:fs';
import {join,resolve,relative} from 'node:path';
import {createHash} from 'node:crypto';
import {inflateSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {verifyColorBoundaries,testColorBoundaries} from './check-color-boundaries.mjs';
const BASE=['animals','sea','space','dino','rides','treats'];
const LEVELS=['easy','medium','hard'];
const SIGNATURE='89504e470d0a1a0a';
const fail=(msg)=>{throw new Error(msg)};
function decode(buf,rgba=false){
 if(buf.subarray(0,8).toString('hex')!==SIGNATURE)fail('PNG 형식이 아닙니다');
 const w=buf.readUInt32BE(16),h=buf.readUInt32BE(20);
 if(!w||!h||w>8192||h>8192)fail('PNG 크기가 잘못됐습니다');
 if(!rgba)return {w,h};
 if(w!==448||h!==448||buf[24]!==8||buf[25]!==6||buf[28]!==0)fail('표지는 448×448, 8bit RGBA, 비인터레이스 PNG여야 합니다');
 const parts=[];for(let i=8;i+12<=buf.length;){const n=buf.readUInt32BE(i),name=buf.toString('ascii',i+4,i+8);if(i+12+n>buf.length)fail('잘린 PNG');if(name==='IDAT')parts.push(buf.subarray(i+8,i+8+n));i+=12+n;}
 const stride=w*4,raw=inflateSync(Buffer.concat(parts),{maxOutputLength:(stride+1)*h});
 if(raw.length!==(stride+1)*h)fail('잘못된 PNG 행 크기');
 let prev=new Uint8Array(stride),now=new Uint8Array(stride);
 const alpha=new Uint8Array(w*h);
 for(let y=0;y<h;y++){
  const row=y*(stride+1),f=raw[row];if(f>4)fail('PNG 필터 오류');
  for(let i=0;i<stride;i++){
   const a=i>=4?now[i-4]:0,b=prev[i],c=i>=4?prev[i-4]:0,p=a+b-c;
   const bias=f===1?a:f===2?b:f===3?(a+b)>>1:f===4?(Math.abs(p-a)<=Math.abs(p-b)&&Math.abs(p-a)<=Math.abs(p-c)?a:Math.abs(p-b)<=Math.abs(p-c)?b:c):0;
   now[i]=(raw[row+i+1]+bias)&255;
   if(i%4===3)alpha[y*w+(i>>2)]=now[i];
  }
  [prev,now]=[now,prev];
 }
 return {w,h,alpha};
}
function checkCover(buf){
 const {w,h,alpha}=decode(buf,true);
 let x0=w,y0=h,x1=-1,y1=-1,body=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const a=alpha[y*w+x];
  if((x<8||x>=w-8||y<8||y>=h-8)&&a!==0)fail('표지 테두리의 투명 여백에 픽셀이 남아 있습니다');
  if(a>=128){x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1);body++;}
 }
 const bw=x1-x0+1,bh=y1-y0+1;
 if(bh<396||bh>416||y1<421||y1>433||bw/bh<.96||bw/bh>1.05||body/(bw*bh)<.92)
  fail('책 높이, 선반에 닿는 기준선 또는 정면 표지 비율이 기준에서 벗어났습니다');
 // A second fully opaque island is a stray pigment or background fragment, not the book.
 const seen=new Uint8Array(alpha.length);let components=0;
 for(let i=0;i<alpha.length;i++)if(alpha[i]>=128&&!seen[i]){
  let n=0;const stack=[i];seen[i]=1;
  while(stack.length){
   const p=stack.pop();n++;
   for(const q of [p%w?p-1:-1,p%w<w-1?p+1:-1,p>=w?p-w:-1,p<alpha.length-w?p+w:-1])if(q>=0&&alpha[q]>=128&&!seen[q]){seen[q]=1;stack.push(q);}
  }
  if(n>=8)components++;
 }
 if(components!==1)fail('책 밖에 분리된 불투명 조각이 있습니다');
}
function safeRead(root,local){
 if(typeof local!=='string'||!local||local.startsWith('/')||local.includes('\\'))fail('저장소 내부 상대 경로가 필요합니다');
 const base=realpathSync(root),path=realpathSync(resolve(base,local)),rel=relative(base,path);
 if(rel.startsWith('..')||!rel)fail('저장소 밖 파일을 참조했습니다');
 return readFileSync(path);
}
function getIds(src){
 const s=src.match(/const THEMES=\[([\s\S]*?)\]\.map\s*\(/)?.[1];if(!s)fail('THEMES 선언을 읽을 수 없습니다');
 return [...s.matchAll(/^\s*\["([a-z][a-z0-9-]*)",/gm)].map(m=>m[1]);
}
function validateMeta(b){
 assert.match(b.id,/^[a-z][a-z0-9-]*$/);
 if(b.state!=='approved')fail(b.id+': 승인 전인 책은 출시 등록할 수 없습니다');
 if(typeof b.approvalReceiptSha256!=='string'||!(/^[a-f0-9]{64}$/).test(b.approvalReceiptSha256))fail(b.id+': 확인한 승인 기록의 해시가 필요합니다');
 for(const k of ['watercolorComparedWithExisting','closedColorRegionsTested','shelfAndOpeningPreviewed'])
  if(b.review?.[k]!==true)fail(b.id+': '+k+' 검수를 마쳐야 합니다');
 if(!(/^[a-f0-9]{64}$/).test(b.review.previewSha256||''))fail(b.id+': 비교 시안 파일의 해시가 필요합니다');
 const pages=b.pages;
 if(!pages||Object.keys(pages).length!==3||LEVELS.some(l=>!Array.isArray(pages[l]))||LEVELS.reduce((sum,l)=>sum+pages[l].length,0)!==30)fail(b.id+': 전체 30장이 필요합니다 (난이도별 수량은 자유)');
 if(b.cover!=='assets/ui/gris-cover-'+b.id+'.png')fail(b.id+': 가로·세로가 공유하는 표지 경로를 사용하세요');
 return pages;
}
function verify(root){
 const mobile=existsSync(join(root,'web-src/app.js')),prefix=mobile?'web-src/':'';
 const src=readFileSync(join(root,mobile?'web-src/app.js':'gris-v152-app.js'),'utf8');
 const m=JSON.parse(readFileSync(join(root,'content/book-release.json'),'utf8'));
 const gradePath=join(root,'content/art-difficulty-levels.json');const grades=existsSync(gradePath)?JSON.parse(readFileSync(gradePath,'utf8')):null;
 assert.equal(m.schema,1);assert.ok(Array.isArray(m.extensions));
 const ids=getIds(src),extensions=m.extensions.map(x=>x.id);
 assert.deepEqual([...new Set(ids)],ids,'책 ID 중복');
 assert.deepEqual([...new Set(extensions)],extensions,'승인 책 ID 중복');
 assert.deepEqual([...ids].sort(),[...BASE,...extensions].sort(),'새 책은 검수·승인 기록과 함께 등록하세요');
 const gate=readFileSync(join(root,prefix+'book-release.js'),'utf8');
 assert.ok(gate.includes('Object.freeze('+JSON.stringify(extensions)+')'),'런타임 허용 목록과 승인 기록이 다릅니다');
 assert.match(src,/\.filter\(t=>canDisplayBook\(t\.id\)\)/,'런타임 승인 필터가 없습니다');
 for(const id of BASE)checkCover(safeRead(root,prefix+'assets/ui/gris-cover-'+id+'.png'));
 for(const b of m.extensions){
  const pages=validateMeta(b);
  checkCover(safeRead(root,prefix+b.cover));
  const hashes=new Set(),pageIds=new Set();
  for(const level of LEVELS)for(const p of pages[level]){
   if(typeof p?.id!=='string'||!p.id.startsWith(b.id+'-')||pageIds.has(p.id))fail(b.id+': 도안 ID 중복 또는 잘못된 책 연결');
   pageIds.add(p.id);
   if(grades){const n=grades[p.id];if(!Number.isInteger(n)||n<1||n>9||(n<=3?'easy':n<=6?'medium':'hard')!==level)fail(p.id+': 공개 목록과 공통 난이도 등급이 다릅니다');}
   const art='assets/art/'+p.id;
   if(p.ink!==art+'-ink.png'||p.map!==art+'-map.png')fail(p.id+': 실제 앱이 읽는 도안·지도 경로를 사용하세요');
   const buf=safeRead(root,prefix+p.ink);
   const map=safeRead(root,prefix+p.map);
   try{verifyColorBoundaries(buf,map,p.boundaryChecks)}catch(e){fail(p.id+': '+e.message);}
   const sig=createHash('sha256').update(buf).digest('hex');
   if(hashes.has(sig))fail(p.id+': 같은 도안 파일을 다시 사용했습니다');
   hashes.add(sig);
  }
 }
 const symbols=JSON.parse(readFileSync(join(root,"content/easy-symbol-art.json"),"utf8"));
 assert.equal(symbols.schema,1);const allSymbolIds=new Set();
 for(const a of symbols.additions){
  assert(ids.includes(a.theme));assert.match(a.id,/^[a-z-]+-symbol-\d{2}$/);assert(a.id.startsWith(a.theme+"-symbol-"));assert(!allSymbolIds.has(a.id));allSymbolIds.add(a.id);
  assert(grades&&grades[a.id]>=1&&grades[a.id]<=3);
  assert.equal(a.ink,"assets/art/"+a.id+"-ink.png");assert.equal(a.map,"assets/art/"+a.id+"-map.png");
  verifyColorBoundaries(safeRead(root,a.ink),safeRead(root,a.map),a.boundaryChecks);
 }
 console.log('책 출시 검사 통과: 기본 '+BASE.length+'권, 승인한 새 책 '+extensions.length+'권, 기존 363장 + 상징 도안 '+symbols.additions.length+'장');
}
if(process.argv.includes('--self-test')){
 testColorBoundaries();
 const valid={id:'test',state:'approved',approvalReceiptSha256:'a'.repeat(64),cover:'assets/ui/gris-cover-test.png',review:{watercolorComparedWithExisting:true,closedColorRegionsTested:true,shelfAndOpeningPreviewed:true,previewSha256:'b'.repeat(64)},pages:Object.fromEntries(LEVELS.map(l=>[l,Array.from({length:10},(_,i)=>({id:l+i}))]))};
 assert.doesNotThrow(()=>validateMeta(valid));
 assert.throws(()=>validateMeta({...valid,state:'draft'}),/승인 전/);
 assert.throws(()=>validateMeta({...valid,review:{...valid.review,watercolorComparedWithExisting:false}}),/watercolor/);
 assert.throws(()=>validateMeta({...valid,pages:{...valid.pages,easy:[]}}),/30장/);
 assert.doesNotThrow(()=>validateMeta({...valid,pages:{easy:[],medium:[],hard:LEVELS.flatMap(l=>valid.pages[l])}}));
 const cfg=process.argv[process.argv.indexOf('--self-test')+1];
 if(cfg)verify(resolve(cfg));
}else verify(resolve(process.argv[2]||process.cwd()));
