const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path');
const {selectDrawing}=require('./difficulty-nav.cjs');
const base=process.argv[2]||'http://127.0.0.1:8814/';
const out=process.env.GRI_ZOOM_QA_DIR;
if(out)fs.mkdirSync(out,{recursive:true});
const probes=[[284,509],[121,255],[509,252]],red=[223,91,88,255],blue=[71,143,197,255],blank=[0,0,0,0];
(async()=>{
 const {clampZoom,startPinch,movePinch}=await import('../gris-paint-zoom.mjs');
 assert.deepEqual(clampZoom(5,-9,1),{scale:4,x:-3,y:0});
 assert.deepEqual(clampZoom(.5,-9,1),{scale:1,x:0,y:0});
 const z=movePinch(startPinch({scale:1,x:0,y:0},{x:.3,y:.5},{x:.7,y:.5}),{x:.1,y:.5},{x:.9,y:.5});
 assert(Math.abs(z.scale-2)<.001&&Math.abs(z.x+.5)<.001&&Math.abs(z.y+.5)<.001);
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox']});
 for(const [w,h] of [[320,760],[844,390],[1363,936],[670,720]]){
  const context=await browser.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  const p=await context.newPage(),cdp=await context.newCDPSession(p),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const canvas=p.locator('.board canvas'),board=p.locator('.board'),reset=p.getByRole('button',{name:'원래 크기',exact:true});
  const enter=async(id)=>{await p.getByRole('button',{name:'책 고르기'}).tap();await p.getByRole('button',{name:'동물 마을'}).tap();await p.locator('.reader:not(.is-book-arriving)').waitFor();await (await selectDrawing(p,id)).tap();await p.locator('.board[data-paint-state=ready]').waitFor();};
  const load=async(id)=>{await p.goto(base,{waitUntil:'domcontentloaded'});await enter(id);};
  const bytes=()=>canvas.evaluate(c=>c.toDataURL());
  const read=xy=>canvas.evaluate((c,xy)=>[...c.getContext('2d').getImageData(...xy,1,1).data],xy);
  const scale=async()=>Number(await board.getAttribute('data-zoom'));
  const boxes=()=>p.evaluate(()=>['.board','.tool-case','.paint-pans','.custom-paint-row','.actions'].map(s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.x,r.y,r.width,r.height]}));
  const touch=(type,points=[])=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y],id)=>({x,y,id,radiusX:2,radiusY:2,force:1}))});
  const positions=async(points)=>{let b=await board.boundingBox();return points.map(([x,y])=>[b.x+x*b.width,b.y+y*b.height])};
  const sourceToScreen=async([x,y])=>{let r=await canvas.boundingBox();return [r.x+(x+.25)*r.width/640,r.y+(y+.25)*r.height/640]};
  const tapSource=async xy=>{const q=await sourceToScreen(xy);const target=await p.evaluate(([x,y])=>document.elementFromPoint(x,y)?.tagName,q);assert.equal(target,'CANVAS','target inside actual canvas, not over control');await p.touchscreen.tap(...q)};
  const pinch=async(start,end,firstAlone=false)=>{
   let a=await positions(start),b=await positions(end);
   if(firstAlone)await touch('touchStart',[a[0]]);
   await touch('touchStart',a);
   for(let n=1;n<=5;n++)await touch('touchMove',a.map((xy,i)=>xy.map((v,j)=>v+(b[i][j]-v)*n/5)));
   await touch('touchEnd');
  };
  const stored=async(id)=>p.evaluate(id=>new Promise((resolve,reject)=>{
   const q=indexedDB.open('saek7nol2',1);q.onsuccess=()=>{const d=q.result,r=d.transaction('drafts').objectStore('drafts').get(id);r.onsuccess=()=>{d.close();resolve(r.result?.ops||[])};r.onerror=()=>reject(r.error)};q.onerror=()=>reject(q.error);
  }),id);
  const id='animals-r20';
  await load(id);
  assert.equal(await scale(),1);assert(await reset.isHidden());assert.equal(await board.getAttribute('data-boundary-crop'),'true');
  const before=await bytes(),geo=await boxes();
  assert(Math.abs(geo[0][2]-geo[0][3])<1);
  // Start with a single finger on the source, add second, pinch to exactly 4x.
  // The initially pending fill must never persist.
  await pinch([[.36,.83],[.50,.83]],[[.14,.56],[.70,.56]],true);
  assert((await scale())>3.8&&(await scale())<=4);assert.deepEqual(await boxes(),geo);
  assert(await reset.isVisible());assert.equal(await bytes(),before);assert.deepEqual(await stored(id),[]);
  const q=await sourceToScreen(probes[0]),b=await board.boundingBox();
  assert(q[0]>b.x&&q[0]<b.x+b.width&&q[1]>b.y&&q[1]<b.y+b.height);
  await tapSource(probes[0]);assert.deepEqual(await read(probes[0]),red);assert.deepEqual(await read(probes[1]),blank);assert.deepEqual(await read(probes[2]),blank);
  const filled=await bytes();
  await p.waitForFunction(()=>new Promise(resolve=>{const q=indexedDB.open('saek7nol2',1);q.onsuccess=()=>{const db=q.result,r=db.transaction('drafts').objectStore('drafts').get('animals-r20');r.onsuccess=()=>{db.close();resolve(r.result?.ops?.length===1)}}}));
  assert.equal((await stored(id))[0].region,87);
  // Two-finger pan, same scale, no accidental fill. Clamped layer always covers paper.
  const old=await canvas.boundingBox();
  await pinch([[.35,.65],[.65,.65]],[[.55,.55],[.85,.55]]);
  const moved=await canvas.boundingBox();assert(Math.abs(old.x-moved.x)>1||Math.abs(old.y-moved.y)>1,'pan position changed');
  assert.equal(await bytes(),filled);assert.deepEqual(await boxes(),geo);
  const layer=await p.locator('.paint-zoom-layer').boundingBox();assert(layer.x<=b.x+.5&&layer.y<=b.y+.5&&layer.x+layer.width>=b.x+b.width-.5&&layer.y+layer.height>=b.y+b.height-.5);
  if(out)await p.screenshot({path:path.join(out,w+'x'+h+'-fill-zoom.png')});
  // Pinch inward then back outward. View changes must not affect durable art.
  await pinch([[.20,.55],[.80,.55]],[[.46,.55],[.54,.55]]);
  assert.equal(await scale(),1);assert(await reset.isHidden());assert.equal(await bytes(),filled);
  await pinch([[.36,.83],[.50,.83]],[[.14,.56],[.70,.56]],true);
  assert((await scale())>3.8);assert.equal(await bytes(),filled);
  // Undo/redo and reset are view-only; a save at zoom exports the full artwork.
  await p.getByRole('button',{name:'되돌리기',exact:true}).tap();assert.equal(await bytes(),before);
  await p.getByRole('button',{name:'다시 적용',exact:true}).tap();assert.equal(await bytes(),filled);
  await p.getByRole('button',{name:'그림 저장',exact:true}).tap();const preview=await p.locator('.sheet-image canvas').evaluate(c=>({w:c.width,h:c.height,p:c.toDataURL()}));assert.equal(preview.w,300);assert.equal(preview.h,300);
  await p.getByRole('button',{name:'저장 창 닫기',exact:true}).tap();await reset.tap();assert.equal(await scale(),1);assert.equal(await bytes(),filled);
  await p.getByRole('button',{name:'그림 저장',exact:true}).tap();assert.equal(await p.locator('.sheet-image canvas').evaluate(c=>c.toDataURL()),preview.p);await p.getByRole('button',{name:'내 그림책에 저장',exact:true}).tap();await p.locator('dialog').waitFor({state:'hidden'});
  // Brush tentatively draws when first contact goes down. Adding finger must
  // cancel every tentative pixel and suppress the rest of the gesture.
  await p.getByRole('button',{name:'붓으로',exact:true}).tap();
  const brushGeo=await boxes();
  // True staggered lift: end one finger, move the remaining finger, then end.
  // A retained contact must not become a brush stroke.
  const fingers=await positions([[.4,.6],[.6,.6]]),spread=await positions([[.25,.6],[.75,.6]]);
  const f=(p,id)=>({x:p[0],y:p[1],id,radiusX:2,radiusY:2,force:1});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[f(fingers[0],0),f(fingers[1],1)]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[f(spread[0],0),f(spread[1],1)]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[f(spread[0],0)]});
  const residual=(await positions([[.85,.7]]))[0];
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[f(residual,1)]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  assert.equal(await bytes(),filled);assert.equal((await stored(id)).length,1);await reset.tap();
  await pinch([[.38,.62],[.56,.62]],[[.22,.57],[.78,.57]],true);
  assert((await scale())>2);assert.equal(await bytes(),filled);assert.deepEqual(await boxes(),brushGeo);
  const brushStart=await positions([[.40,.50],[.55,.50],[.65,.53]]);
  const r=await canvas.boundingBox(),expected=[Math.round((brushStart[0][0]-r.x)*640/r.width),Math.round((brushStart[0][1]-r.y)*640/r.height)];
  await p.getByRole('button',{name:'파랑',exact:true}).tap();
  await touch('touchStart',[brushStart[0]]);await touch('touchMove',[brushStart[1]]);await touch('touchMove',[brushStart[2]]);await touch('touchEnd');
  assert.notEqual(await bytes(),filled);assert.deepEqual(await boxes(),brushGeo);assert((await scale())>2);
  await p.waitForFunction(()=>new Promise(resolve=>{const q=indexedDB.open('saek7nol2',1);q.onsuccess=()=>{const db=q.result,r=db.transaction('drafts').objectStore('drafts').get('animals-r20');r.onsuccess=()=>{db.close();resolve(r.result?.ops?.length===2)}}}));
  const ops=await stored(id);assert.equal(ops.length,2);assert.equal(ops[1].type,'brush');
  assert(Math.abs(ops[1].points[0][0]-expected[0])<=2&&Math.abs(ops[1].points[0][1]-expected[1])<=2,'scaled brush stored original coordinates');
  if(out)await p.screenshot({path:path.join(out,w+'x'+h+'-brush-zoom.png')});
  const brushed=await bytes();
  // Rotate/resize: normalized viewport retained, art not stretched.
  if(w===320){await p.setViewportSize({width:844,height:390});const g=await boxes();assert(Math.abs(g[0][2]-g[0][3])<1);assert((await scale())>2);assert.equal(await bytes(),brushed);}
  await p.reload({waitUntil:'domcontentloaded'});await enter(id);
  assert.equal(await scale(),1);assert.equal(await bytes(),brushed);assert(await reset.isHidden());
  // Legacy layers have different crop/IDs; a fresh legacy draft must still
  // retain its old coordinates and pigment after pinching.
  await p.evaluate(()=>new Promise((res,rej)=>{const q=indexedDB.open('saek7nol2',1);q.onsuccess=()=>{const db=q.result,t=db.transaction('drafts','readwrite');t.objectStore('drafts').put({id:'animals-r20',format:2,ops:[{type:'fill',region:1,color:'#112233'}]});t.oncomplete=()=>{db.close();res()};t.onerror=()=>rej(t.error)};q.onerror=()=>rej(q.error)}));
  await load(id);assert.equal(await board.getAttribute('data-boundary-crop'),null);
  const legacy=await bytes();await pinch([[.42,.5],[.58,.5]],[[.15,.5],[.85,.5]],true);assert((await scale())>3.5);assert.equal(await bytes(),legacy);assert.equal((await stored(id)).length,1);
  await reset.tap();assert.equal(await scale(),1);assert.equal(await bytes(),legacy);
  // New 1280px symbol uses a different immutable asset path but same 640 map.
  await load('animals-symbol-01');const sym=require('../content/easy-symbol-art.json').additions.find(x=>x.id==='animals-symbol-01');
  const target=[sym.probes[0].x,sym.probes[0].y],center=target.map(x=>x/640);
  const cx=Math.max(.12,Math.min(.88,center[0])),cy=Math.max(.1,Math.min(.9,center[1]));
  await pinch([[cx-.06,cy],[cx+.06,cy]],[[.20,.5],[.80,.5]],true);
  assert.equal(await board.getAttribute('data-ink-resolution'),'1280');await tapSource(target);assert.deepEqual(await read(target),red);
  assert.deepEqual(errors,[]);await context.close();console.log('ZOOM_UI',w,h,'actual pinch/paint/pan/cancel/undo/redo/save/reload/rotation/legacy/new symbol passed');
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
