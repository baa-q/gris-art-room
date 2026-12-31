const {chromium}=require(process.env.PLAYWRIGHT_PATH||"playwright");
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const base=process.argv[2]||"http://127.0.0.1:8814/";
const capture=process.env.GRI_BOUNDARY_QA_DIR;
if(capture)fs.mkdirSync(capture,{recursive:true});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:["--no-sandbox"]});
 for(const dims of [[390,844],[844,390],[1280,800],[280,800],[320,568],[568,320]]){
  const p=await b.newPage({viewport:{width:dims[0],height:dims[1]},reducedMotion:"reduce"});const errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  await p.goto(base,{waitUntil:"domcontentloaded"});
  async function enter(){
   await p.getByRole("button",{name:"책 고르기"}).click();
   await p.getByRole("button",{name:"동물 마을"}).click();
   const hard=p.getByRole("button",{name:"어려움",exact:true});await hard.waitFor({state:"visible"});await hard.click();
   await p.waitForFunction(()=>[...document.querySelectorAll(".reader button")].some(b=>b.textContent.trim()==="어려움"&&b.getAttribute("aria-pressed")==="true"));
   const title=p.getByRole("button",{name:"수달이 지키는 연못의 아기 오리",exact:true});
   for(let i=0;i<12&&!(await title.isVisible());i++){
    await p.locator(".open-leaves:not([aria-busy=true])").waitFor({state:"visible"});
    const out=p.locator(".reader-nav output"),before=await out.innerText(),next=p.getByRole("button",{name:"다음 장",exact:true});
    assert(await next.isEnabled(),"otter not reached: "+before);
    await next.click();await p.waitForFunction(prev=>document.querySelector(".reader-nav output")?.textContent.trim()!==prev.trim(),before);
   }
   await p.waitForTimeout(250);await title.click();
   await p.waitForFunction(()=>document.querySelector('[data-action="save"]')?.disabled===false);
  }
  async function storeLegacy(){
   return p.evaluate(()=>new Promise((res,rej)=>{
    const q=indexedDB.open("saek7nol2",1);
    q.onupgradeneeded=()=>{for(const n of ["drafts","works"])if(!q.result.objectStoreNames.contains(n))q.result.createObjectStore(n,{keyPath:"id"})};
    q.onsuccess=()=>{const db=q.result,t=db.transaction("drafts","readwrite");t.objectStore("drafts").put({id:"animals-r20",format:2,ops:[{type:"fill",region:1,color:"#112233"},{type:"fill",region:59,color:"#df5b58"}]});t.oncomplete=()=>{db.close();res()};t.onerror=()=>rej(t.error)};
    q.onerror=()=>rej(q.error);
   }));
  }
  await enter();assert(await p.locator(".restart-paint-action").isDisabled());assert.equal(await p.locator(".board").getAttribute("data-boundary-crop"),"true");assert.equal(await p.locator(".board").getAttribute("data-ink-resolution"),"1280");
  const canvas=p.locator(".board canvas");const at=(x,y)=>canvas.evaluate((c,[a,b])=>[...c.getContext("2d").getImageData(a,b,1,1).data],[x,y]);
  async function hit(x,y){const r=await canvas.boundingBox();await p.mouse.click(r.x+(x+.3)*r.width/640,r.y+(y+.3)*r.height/640);}
  const rgb=[71,143,197,255];
  await p.getByRole("button",{name:"파랑",exact:true}).click();await hit(284,509);
  assert.deepEqual(await at(284,509),rgb);assert.deepEqual(await at(121,255),[0,0,0,0]);assert.deepEqual(await at(509,252),[0,0,0,0]);
  await p.getByRole("button",{name:"초록",exact:true}).click();await hit(121,255);
  assert.deepEqual(await at(121,255),[64,141,100,255]);assert.deepEqual(await at(509,252),[0,0,0,0]);
  await p.getByRole("button",{name:"노랑",exact:true}).click();await hit(509,252);assert.deepEqual(await at(509,252),[246,214,77,255]);
  const bytes=await canvas.evaluate(c=>c.toDataURL());if(capture)await p.screenshot({path:path.join(capture,dims.join("x")+"-native.png")});
  await p.reload({waitUntil:"domcontentloaded"});await enter();assert.equal(await canvas.evaluate(c=>c.toDataURL()),bytes);
  await p.getByRole("button",{name:"그림 저장",exact:true}).click();await p.getByRole("button",{name:"내 그림책에 저장",exact:true}).click();await p.locator("dialog").waitFor({state:"hidden"});
  const works=await p.evaluate(()=>new Promise((res,rej)=>{const q=indexedDB.open("saek7nol2",1);q.onsuccess=()=>{const d=q.result;const r=d.transaction("works").objectStore("works").getAll();r.onsuccess=()=>{d.close();res(r.result)};r.onerror=()=>rej(r.error)};q.onerror=()=>rej(q.error)}));
  assert.equal(works.length,1);assert.equal(works[0].boundaryRevision,1);assert.deepEqual(works[0].ops.map(o=>o.region),[87,86,88]);assert(works[0].ops.every(o=>o.boundaryRevision===1));
  // Gallery and PNG export must use the same revised ink and native crop.
  await p.getByRole("button",{name:"뒤로"}).click();
  await p.getByRole("button",{name:"뒤로"}).click();
  await p.getByRole("button",{name:"내 그림책 열기"}).click();
  await p.getByRole("button",{name:"수달이 지키는 연못의 아기 오리",exact:true}).click();
  await p.getByRole("button",{name:"기기에 저장",exact:true}).waitFor();
  await p.waitForFunction(()=>document.querySelector('[data-action=export]')?.disabled===false);
  const exportPreview=await p.locator(".work-art canvas").evaluate(c=>({w:c.width,h:c.height,url:c.toDataURL()}));
  const download=p.waitForEvent("download");
  await p.getByRole("button",{name:"기기에 저장",exact:true}).click();
  const exported=await download;const png=fs.readFileSync(await exported.path());
  assert.equal(png.readUInt32BE(16),640);assert.equal(png.readUInt32BE(20),640);
  assert.equal(exportPreview.w,640);assert.equal(exportPreview.h,640);
  // Existing works/drafts retain their original map and 640 coordinates (including previously painted margin).
  await storeLegacy();await p.reload({waitUntil:"domcontentloaded"});await enter();
  assert.equal(await p.locator(".board").getAttribute("data-boundary-crop"),null);assert.equal(await p.locator(".board").getAttribute("data-ink-resolution"),"640");
  for(const xy of [[284,509],[121,255],[509,252],[20,20]])assert.deepEqual(await at(...xy),[17,34,51,255]);
  assert.deepEqual(await at(189,357),[223,91,88,255]);
  if(capture)await p.screenshot({path:path.join(capture,dims.join("x")+"-legacy.png")});
  // Save and reopen the legacy draft with no revision marker, then export the original 640x640 view.
  await p.getByRole("button",{name:"그림 저장",exact:true}).click();
  await p.getByRole("button",{name:"내 그림책에 저장",exact:true}).click();
  await p.locator("dialog").waitFor({state:"hidden"});
  const legacyWork=await p.evaluate(()=>new Promise((res,rej)=>{const q=indexedDB.open("saek7nol2",1);q.onsuccess=()=>{const d=q.result;const r=d.transaction("works").objectStore("works").getAll();r.onsuccess=()=>{d.close();res(r.result.find(w=>w.ops?.some(op=>op.color==="#112233")))};r.onerror=()=>rej(r.error)};q.onerror=()=>rej(q.error)}));
  assert(legacyWork);assert.equal(legacyWork.boundaryRevision,undefined);
  assert(legacyWork.ops.every(o=>o.boundaryRevision===undefined));
  await p.getByRole("button",{name:"뒤로"}).click();await p.getByRole("button",{name:"뒤로"}).click();
  await p.getByRole("button",{name:"내 그림책 열기"}).click();
  await p.locator('[data-action="work"][data-key="'+legacyWork.id+'"]').click();
  await p.waitForFunction(()=>document.querySelector('[data-action=export]')?.disabled===false);
  assert.deepEqual(await p.locator(".work-art canvas").evaluate(c=>[...c.getContext("2d").getImageData(20,20,1,1).data]),[17,34,51,255]);
  const legacyDownload=p.waitForEvent("download");
  await p.getByRole("button",{name:"기기에 저장",exact:true}).click();
  const oldPNG=fs.readFileSync(await (await legacyDownload).path());
  assert.equal(oldPNG.readUInt32BE(16),640);assert.equal(oldPNG.readUInt32BE(20),640);
  if(capture)await p.screenshot({path:path.join(capture,dims.join("x")+"-legacy-gallery.png")});
  // Existing draft is never reset automatically. The visible action must fit
  // the art/controls without changing the square board or obscuring it.
  await p.reload({waitUntil:"domcontentloaded"});await enter();
  assert(!(await p.locator("dialog").isVisible()),"legacy opens without forced modal");
  const restart=p.locator(".restart-paint-action"),confirm=p.locator('dialog [data-action="modal-ok"]');
  assert(await restart.isVisible());assert(await restart.isEnabled());
  const geo=await p.evaluate(()=>{
   const r=e=>{const x=e.getBoundingClientRect();return {x:x.x,y:x.y,r:x.right,b:x.bottom,w:x.width,h:x.height}};
   return {restart:r(document.querySelector(".restart-paint-action")),board:r(document.querySelector(".board")),others:[...document.querySelectorAll('.painter button:not(.restart-paint-action)')].filter(e=>e.getClientRects().length).map(r),w:innerWidth,h:innerHeight};
  });
  const overlap=(a,b)=>a.x<b.r-.5&&a.r>b.x+.5&&a.y<b.b-.5&&a.b>b.y+.5;
  assert(geo.restart.x>=0&&geo.restart.y>=0&&geo.restart.r<=geo.w+.5&&geo.restart.b<=geo.h+.5&&geo.restart.w>=30&&geo.restart.h>=30,JSON.stringify(geo));
  assert(!overlap(geo.restart,geo.board)&&geo.others.every(o=>!overlap(geo.restart,o)),JSON.stringify(geo));
  assert(Math.abs(geo.board.w-geo.board.h)<=1);
  const read=()=>p.evaluate(()=>new Promise((resolve,reject)=>{
   const q=indexedDB.open("saek7nol2",1);q.onsuccess=()=>{const d=q.result,t=d.transaction(["works","drafts"]);const wr=t.objectStore("works").getAll(),dr=t.objectStore("drafts").get("animals-r20");t.oncomplete=()=>{d.close();resolve({works:wr.result,draft:dr.result})};t.onerror=()=>reject(t.error)};
   q.onerror=()=>reject(q.error);
  }));
  const beforeRestart=await read();
  assert.equal(beforeRestart.works.length,2);
  assert.deepEqual(beforeRestart.draft.ops.map(o=>o.region),[1,59]);
  await restart.click();
  assert.equal(await p.locator("dialog .dialog-message").innerText(),"지금 색칠한 그림은 지워져요. 내 그림책에 저장한 그림은 그대로예요.");
  await p.getByRole("button",{name:"그대로 색칠",exact:true}).click();
  assert.deepEqual(await read(),beforeRestart);assert.deepEqual(await at(20,20),[17,34,51,255]);
  await restart.click();
  if(dims[0]===390){
   // Intentional durable write failure must leave both original draft and works intact.
   await p.evaluate(()=>{window.__originalPut=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(...args){if(this.name==="drafts")throw new DOMException("test failure","QuotaExceededError");return window.__originalPut.apply(this,args);};});
   await confirm.click();await p.waitForFunction(()=>document.querySelector("#toast").textContent.includes("지우지 못했어요"));
   assert.deepEqual(await read(),beforeRestart,"failed reset changed stored records");
   assert.deepEqual(await at(20,20),[17,34,51,255]);assert.deepEqual(await at(189,357),[223,91,88,255]);
   await p.evaluate(()=>{IDBObjectStore.prototype.put=window.__originalPut;delete window.__originalPut;});
   // A different tab may have saved edits meanwhile. Refuse a stale overwrite.
   const writeDraft=draft=>p.evaluate(draft=>new Promise((resolve,reject)=>{
    const q=indexedDB.open("saek7nol2",1);q.onsuccess=()=>{const d=q.result,t=d.transaction("drafts","readwrite");t.objectStore("drafts").put(draft);t.oncomplete=()=>{d.close();resolve()};t.onerror=()=>reject(t.error);};
    q.onerror=()=>reject(q.error);
   }),draft);
   const concurrent={...beforeRestart.draft,ops:[...beforeRestart.draft.ops,{type:"fill",region:61,color:"#778899"}]};
   await writeDraft(concurrent);
   await confirm.click();await p.waitForFunction(()=>!document.querySelector('dialog [data-action=modal-ok]').disabled);
   assert.deepEqual((await read()).draft,concurrent,"restart overwrote another tab's newer drawing");
   assert.deepEqual((await read()).works,beforeRestart.works);
   await writeDraft(beforeRestart.draft);
  }
  if(capture)await p.screenshot({path:path.join(capture,dims.join("x")+"-restart-confirm.png")});
  await confirm.click();
  await p.waitForFunction(()=>document.querySelector(".board")?.dataset.boundaryCrop==="true"&&document.querySelector(".board")?.dataset.paintState==="ready");
  const afterRestart=await read();
  assert.deepEqual(afterRestart.works,beforeRestart.works);
  assert.deepEqual(afterRestart.draft.ops,[]);
  assert(await restart.isDisabled());
  assert.equal(await p.locator(".board").getAttribute("data-ink-resolution"),"1280");
  for(const xy of [[284,509],[121,255],[509,252],[20,20],[189,357]])assert.deepEqual(await at(...xy),[0,0,0,0]);
  await p.reload({waitUntil:"domcontentloaded"});await enter();
  assert.equal(await p.locator(".board").getAttribute("data-boundary-crop"),"true");
  assert.deepEqual(await read(),afterRestart);
  await p.getByRole("button",{name:"초록",exact:true}).click();await hit(121,255);
  assert.deepEqual(await at(121,255),[64,141,100,255]);assert.deepEqual(await at(284,509),[0,0,0,0]);assert.deepEqual(await at(509,252),[0,0,0,0]);
  if(capture)await p.screenshot({path:path.join(capture,dims.join("x")+"-new-after-restart.png")});
  // A current-version draft uses the same visible action, without gallery clutter.
  await restart.click();await confirm.click();
  await p.waitForFunction(()=>document.querySelector(".board")?.dataset.paintState==="ready"&&document.querySelector('[data-action="undo"]')?.disabled);
  const normal=await read();assert.deepEqual(normal.draft.ops,[]);assert.deepEqual(normal.works,beforeRestart.works);
  await p.reload({waitUntil:"domcontentloaded"});await enter();
  assert.deepEqual(await read(),normal);
  assert.deepEqual(await at(121,255),[0,0,0,0]);
  if(dims[0]===390){
   // Reproduce the precise reported chain with a one-shot storage write failure.
   // No application code or actual user browser data is modified.
   await p.getByRole("button",{name:"파랑",exact:true}).click();await hit(284,509);
   let durable=await read();
   for(let attempt=0;attempt<30&&durable.draft.ops.length!==1;attempt++){await p.waitForTimeout(50);durable=await read();}
   assert.deepEqual(durable.draft.ops.map(o=>o.region),[87]);
   await p.evaluate(()=>{
    const original=IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put=function(...args){
     if(this.name==="drafts"){IDBObjectStore.prototype.put=original;throw new DOMException("QA one-shot simulated write failure","UnknownError");}
     return original.apply(this,args);
    };
   });
   await p.getByRole("button",{name:"초록",exact:true}).click();await hit(121,255);
   await p.waitForFunction(()=>document.querySelector("#toast").textContent.includes("자동 저장하지 못했어요"));
   assert.deepEqual(await at(121,255),[64,141,100,255],"failed save remains visible in memory");
   assert.deepEqual(await read(),durable,"failed autosave altered durable draft or gallery");
   await restart.click();await confirm.click();
   await p.waitForFunction(()=>document.querySelector("#toast").textContent.includes("지우지 못했어요"));
   assert.deepEqual(await read(),durable,"failed restart mutated previously saved data");
   assert.deepEqual(await at(121,255),[64,141,100,255],"failed restart erased in-memory work");
   await p.getByRole("button",{name:"그대로 색칠",exact:true}).click();
   await p.reload({waitUntil:"domcontentloaded"});await enter();
   assert.deepEqual(await at(284,509),rgb,"previously durable color must survive reload");
   assert.deepEqual(await at(121,255),[0,0,0,0],"failed unsaved color is absent after reload");
   assert.deepEqual(await read(),durable);
   await p.getByRole("button",{name:"초록",exact:true}).click();await hit(121,255);
   let recovered=await read();
   for(let attempt=0;attempt<30&&recovered.draft.ops.length!==2;attempt++){await p.waitForTimeout(50);recovered=await read();}
   assert.deepEqual(recovered.draft.ops.map(o=>o.region),[87,86]);
   await restart.click();await confirm.click();
   await p.waitForFunction(()=>document.querySelector(".board")?.dataset.paintState==="ready"&&document.querySelector('[data-action="undo"]')?.disabled);
   const recoveredReset=await read();
   assert.deepEqual(recoveredReset.works,durable.works);assert.deepEqual(recoveredReset.draft.ops,[]);
   console.log("AUTOSAVE_RESTART_CHAIN",JSON.stringify({injected:"UnknownError (synthetic)",autosaveToast:true,restartRefused:true,previousDurableColorPreserved:true,unsavedColorLostOnReload:true,normalRetryAndRestart:true,galleryPreserved:true}));
  }
  // Already saved gallery work, including the legacy red otter, remains intact.
  await p.getByRole("button",{name:"뒤로"}).click();await p.getByRole("button",{name:"뒤로"}).click();
  await p.getByRole("button",{name:"내 그림책 열기"}).click();
  await p.locator('[data-action="work"][data-key="'+legacyWork.id+'"]').click();
  await p.waitForFunction(()=>document.querySelector('[data-action=export]')?.disabled===false);
  const archivedAt=(x,y)=>p.locator(".work-art canvas").evaluate((c,[x,y])=>[...c.getContext("2d").getImageData(x,y,1,1).data],[x,y]);
  assert.deepEqual(await archivedAt(20,20),[17,34,51,255]);assert.deepEqual(await archivedAt(189,357),[223,91,88,255]);
  assert.deepEqual(errors,[]);await p.close();console.log(dims.join("x"),"legacy cancel, confirmed durable restart/reload, independent fill, gallery intact, normal restart and layout verified");
 }
 // New map bundles are genuinely loaded for non-pilot drawings, including a manual
 // visible contour repair, an uncropped map-only repair, and square native crop.
 const audits=require("../assets/revised/audit.json");
 const samples=[
  ["space-1","우주 탐험","쉬움","달에 내린 로켓",false],
  ["european-folktales-m02","유럽 옛이야기","보통","나무집 앞의 늑대",true],
  ["aesop-fables-m10","이솝우화","보통","물병에 넣는 첫 돌",true],
  ["travel-h07","세계 문화 여행","어려움","이집트 · 기자의 피라미드",true]
 ];
 for(const [id,book,level,title,next] of samples){
  const a=audits.find(x=>x.id===id),pair=a.manualReview?a.checks.at(-1):a.checks.sort((x,y)=>Math.min(...y.areas)-Math.min(...x.areas))[0];
  const p=await b.newPage({viewport:{width:768,height:1024},reducedMotion:"reduce"});let errors=[];p.on("pageerror",e=>errors.push(e.message));
  await p.goto(base,{waitUntil:"domcontentloaded"});await p.getByRole("button",{name:"책 고르기"}).click();
  if(next){await p.getByRole("button",{name:/오른쪽 책장/}).click();await p.locator(".shelf-carousel:not(.shelf-in-motion)").waitFor();}
  await p.getByRole("button",{name:book,exact:true}).click();
  await p.locator(".reader:not(.is-book-arriving)").waitFor();
  await p.getByRole("button",{name:level,exact:true}).click();
  await p.waitForTimeout(350);
  const target=p.getByRole("button",{name:title,exact:true});
  for(let i=0;i<15&&!(await target.isVisible());i++){await p.getByRole("button",{name:"다음 장"}).click();await p.waitForTimeout(130);}
  await target.click();await p.waitForFunction(()=>document.querySelector('[data-action="save"]')?.disabled===false);
  const canvas=p.locator(".board canvas"),at=(x,y)=>canvas.evaluate((c,[a,b])=>[...c.getContext("2d").getImageData(a,b,1,1).data],[x,y]);
  const hit=async([x,y])=>{const r=await canvas.boundingBox();await p.mouse.click(r.x+(x+.5)*r.width/640,r.y+(y+.5)*r.height/640);};
  if(a.patchPixels>0)await p.locator(".board img").evaluate(img=>img.decode());
  await p.getByRole("button",{name:"파랑",exact:true}).click();await hit(pair.points[0]);
  assert.deepEqual(await at(...pair.points[0]),[71,143,197,255],id);
  assert.deepEqual(await at(...pair.points[1]),[0,0,0,0],id+" leaked fill");
  await p.getByRole("button",{name:"초록",exact:true}).click();await hit(pair.points[1]);
  assert.deepEqual(await at(...pair.points[1]),[64,141,100,255],id);
  assert.deepEqual(await at(...pair.points[0]),[71,143,197,255],id);
  if(capture)await p.screenshot({path:path.join(capture,id+".png")});
  assert.deepEqual(errors,[]);await p.close();console.log(id,"independent visible revision map regions");
 }
 await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
