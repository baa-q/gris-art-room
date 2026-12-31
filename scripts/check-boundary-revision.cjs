const {chromium}=require(process.env.PLAYWRIGHT_PATH||"playwright");
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const base=process.argv[2]||"http://127.0.0.1:8814/";
const capture=process.env.GRI_BOUNDARY_QA_DIR;
if(capture)fs.mkdirSync(capture,{recursive:true});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:["--no-sandbox"]});
 for(const dims of [[390,844],[844,390],[1280,800]]){
  const p=await b.newPage({viewport:{width:dims[0],height:dims[1]},reducedMotion:"reduce"});const errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  await p.goto(base,{waitUntil:"domcontentloaded"});
  async function enter(){
   await p.getByRole("button",{name:"책 고르기"}).click();
   await p.getByRole("button",{name:"동물 마을"}).click();
   await p.getByRole("button",{name:"어려움",exact:true}).waitFor({state:"visible"});await p.waitForTimeout(250);await p.getByRole("button",{name:"어려움",exact:true}).click();await p.waitForTimeout(250);
   const title=p.getByRole("button",{name:"수달이 지키는 연못의 아기 오리",exact:true});
   for(let i=0;i<12&&!(await title.isVisible());i++){await p.getByRole("button",{name:"다음 장"}).click();await p.waitForTimeout(100);}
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
  await enter();assert.equal(await p.locator(".board").getAttribute("data-boundary-crop"),"true");assert.equal(await p.locator(".board").getAttribute("data-ink-resolution"),"1280");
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
  await p.getByRole("button",{name:"그대로 색칠",exact:true}).click();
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
  // Restart existing pre-revision artwork only after explicit confirmation; save the
  // whole legacy work and the new empty draft atomically. Reopen proves durable.
  await p.reload({waitUntil:"domcontentloaded"});await enter();
  const restart=p.getByRole("button",{name:"보관하고 새로 색칠",exact:true});
  await restart.waitFor();
  const read=()=>p.evaluate(()=>new Promise((resolve,reject)=>{
   const q=indexedDB.open("saek7nol2",1);q.onsuccess=()=>{const d=q.result,t=d.transaction(["works","drafts"]);const wr=t.objectStore("works").getAll(),dr=t.objectStore("drafts").get("animals-r20");t.oncomplete=()=>{d.close();resolve({works:wr.result,draft:dr.result})};t.onerror=()=>reject(t.error)};
   q.onerror=()=>reject(q.error);
  }));
  const beforeRestart=await read();
  assert.equal(beforeRestart.works.length,2);
  assert.deepEqual(beforeRestart.draft.ops.map(o=>o.region),[1,59]);
  // Intentional storage failure is fail-closed: neither archive nor draft is replaced.
  if(dims[0]===390){
   await p.evaluate(()=>{window.__originalAdd=IDBObjectStore.prototype.add;IDBObjectStore.prototype.add=function(...args){if(this.name==="works")throw new DOMException("test failure","QuotaExceededError");return window.__originalAdd.apply(this,args);};});
   await restart.click();await p.waitForFunction(()=>document.querySelector("#toast").textContent.includes("보관하지 못했어요"));
   assert.deepEqual(await read(),beforeRestart,"failed archive changed stored records");
   assert.deepEqual(await at(20,20),[17,34,51,255]);assert.deepEqual(await at(189,357),[223,91,88,255]);
   await p.evaluate(()=>{IDBObjectStore.prototype.add=window.__originalAdd;delete window.__originalAdd;});
  }
  await restart.click();
  await p.waitForFunction(()=>document.querySelector(".board")?.dataset.boundaryCrop==="true"&&document.querySelector(".board")?.dataset.paintState==="ready");
  const afterRestart=await read(), archived=afterRestart.works.find(w=>!beforeRestart.works.some(old=>old.id===w.id));
  assert(archived&&archived.id!==legacyWork.id);
  assert.deepEqual(archived.ops,beforeRestart.draft.ops);
  assert.equal(archived.boundaryRevision,undefined);
  assert.deepEqual(afterRestart.works.find(w=>w.id===legacyWork.id),legacyWork);
  assert.deepEqual(afterRestart.draft.ops,[]);
  assert.equal(await p.locator(".board").getAttribute("data-ink-resolution"),"1280");
  for(const xy of [[284,509],[121,255],[509,252],[20,20],[189,357]])assert.deepEqual(await at(...xy),[0,0,0,0]);
  await p.reload({waitUntil:"domcontentloaded"});await enter();
  assert.equal(await p.locator(".board").getAttribute("data-boundary-crop"),"true");
  assert.deepEqual(await read(),afterRestart);
  await p.getByRole("button",{name:"초록",exact:true}).click();await hit(121,255);
  assert.deepEqual(await at(121,255),[64,141,100,255]);assert.deepEqual(await at(284,509),[0,0,0,0]);assert.deepEqual(await at(509,252),[0,0,0,0]);
  if(capture)await p.screenshot({path:path.join(capture,dims.join("x")+"-new-after-restart.png")});
  // New-version/non-legacy drafts also can be archived/restarted using the existing help.
  await p.getByRole("button",{name:"그리의 도움말",exact:true}).click();
  await p.getByRole("button",{name:"새 그림으로 색칠하기",exact:true}).click();
  await p.getByRole("button",{name:"그대로 색칠",exact:true}).click();
  assert.deepEqual(await at(121,255),[64,141,100,255]);
  await p.getByRole("button",{name:"그리의 도움말",exact:true}).click();
  await p.getByRole("button",{name:"새 그림으로 색칠하기",exact:true}).click();
  await restart.click();await p.waitForFunction(()=>document.querySelector(".board")?.dataset.paintState==="ready"&&document.querySelector('[data-action="undo"]')?.disabled);
  const normal=await read(),normalArchive=normal.works.find(w=>!afterRestart.works.some(old=>old.id===w.id));
  assert.equal(normalArchive.boundaryRevision,1);assert.deepEqual(normalArchive.ops,[{type:"fill",region:86,color:"#408d64",boundaryRevision:1}]);
  assert.deepEqual(normal.draft.ops,[]);assert(normal.works.some(w=>w.id===archived.id));assert(normal.works.some(w=>w.id===legacyWork.id));
  // Open archived legacy art in the gallery and prove its original margin and red otter remain.
  await p.getByRole("button",{name:"뒤로"}).click();await p.getByRole("button",{name:"뒤로"}).click();
  await p.getByRole("button",{name:"내 그림책 열기"}).click();
  await p.locator('[data-action="work"][data-key="'+archived.id+'"]').click();
  await p.waitForFunction(()=>document.querySelector('[data-action=export]')?.disabled===false);
  const archivedAt=(x,y)=>p.locator(".work-art canvas").evaluate((c,[x,y])=>[...c.getContext("2d").getImageData(x,y,1,1).data],[x,y]);
  assert.deepEqual(await archivedAt(20,20),[17,34,51,255]);assert.deepEqual(await archivedAt(189,357),[223,91,88,255]);
  assert.deepEqual(errors,[]);await p.close();console.log(dims.join("x"),"new native view separated, legacy map preserved, atomic restart + reload + archived work verified");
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
