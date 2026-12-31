const {chromium}=require('playwright');const assert=require('node:assert/strict');const fs=require('node:fs');
const base=process.argv[2]||'http://127.0.0.1:8814/';
const report=require('../content/difficulty-v2/animals-1.json');
const id='animals-1',title='우산 쓴 오리';
const PAINT=[223,91,88,255],BLUE=[71,143,197,255];
(async()=>{
 const browser=await chromium.launch({headless:true});
 for(const [width,height,legacy] of [[390,844,false],[1920,959,true]]){
  const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce',acceptDownloads:true,hasTouch:width<500});
  const p=await context.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const dbCall=(action,arg)=>p.evaluate(({action,arg})=>new Promise((resolve,reject)=>{
   const q=indexedDB.open('saek7nol2',1);q.onsuccess=()=>{
    const db=q.result,t=db.transaction(['drafts','works'],action==='seed'?'readwrite':'readonly');
    const d=t.objectStore('drafts'),w=t.objectStore('works');
    if(action==='seed'){
     d.put(arg.draft);w.put(arg.work);t.oncomplete=()=>{db.close();resolve(true)};
    }else{
     const dr=d.get('animals-1'),wr=w.getAll();t.oncomplete=()=>{db.close();resolve({draft:dr.result,works:wr.result})};
    }
    t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error);
   };q.onerror=()=>reject(q.error)
  }),{action,arg});
  const enter=async()=>{
   await p.getByRole('button',{name:'책 고르기'}).click();
   await p.getByRole('button',{name:'동물 마을',exact:true}).click();
   await p.locator('.reader:not(.is-book-arriving)').waitFor();
   const leaf=p.locator('[data-action="paint"][data-key="animals-1"]');
   await leaf.waitFor();
   await p.waitForFunction(()=>document.querySelector('[data-action="paint"][data-key="animals-1"] img')?.style.visibility!=='hidden');
   const src=await leaf.locator('.leaf-ink').getAttribute('src');
   await leaf.click();
   await p.waitForFunction(()=>document.querySelector('.board')?.dataset.paintState==='ready');
   return src;
  };
  const read=()=>dbCall('read');
  await p.goto(base,{waitUntil:'domcontentloaded'});
  let before=null;
  if(legacy){
   await p.waitForFunction(()=>!!indexedDB);
   // Ensure app's initial IndexedDB has both stores before seeding the isolated context.
   await p.evaluate(()=>new Promise((resolve,reject)=>{const q=indexedDB.open('saek7nol2',1);q.onsuccess=()=>{q.result.close();resolve()};q.onerror=()=>reject(q.error)}));
   const ops=[{type:'fill',region:1,color:'#112233',boundaryRevision:1}];
   const old={draft:{id,format:2,ops},work:{id:'legacy-test',page:id,format:2,ops,boundaryRevision:1,caption:'legacy',created:1}};
   await dbCall('seed',old);
   before=await read();
  }
  const src=await enter();
  const board=p.locator('.board'),cv=p.locator('.board canvas');
  const at=([x,y])=>cv.evaluate((c,[x,y])=>[...c.getContext('2d').getImageData(x,y,1,1).data],[x,y]);
  const hit=async([x,y])=>{const r=await cv.boundingBox();const px=r.x+(x+.5)*r.width/640,py=r.y+(y+.5)*r.height/640;
    if(width<500)await p.touchscreen.tap(px,py);else await p.mouse.click(px,py);
  };
  if(legacy){
   assert(!src.includes('difficulty-v2'));assert.equal(await board.getAttribute('data-difficulty-revision'),null);
   await p.locator('.restart-paint-action').click();await p.getByRole('button',{name:'그대로 색칠'}).click();
   assert.deepEqual(await read(),before);
   await p.locator('.restart-paint-action').click();await p.locator('dialog [data-action="modal-ok"]').click();
   await p.waitForFunction(()=>document.querySelector('.board')?.dataset.difficultyRevision==='2'&&document.querySelector('.board')?.dataset.paintState==='ready');
   assert.deepEqual((await read()).works,before.works);assert.deepEqual((await read()).draft.ops,[]);
  }else assert(src.includes('difficulty-v2'));
  assert.equal(await board.getAttribute('data-difficulty-revision'),'2');
  assert.equal(await board.getAttribute('data-ink-resolution'),'1280');
  assert.equal(await board.getAttribute('data-boundary-crop'),'true');
  const size=await board.boundingBox();assert(Math.abs(size.width-size.height)<=1);
  assert.equal(report.regions.length,12);
  for(const [i,r] of report.regions.entries()){
   const color=i%2===0?PAINT:BLUE;
   await p.getByRole('button',{name:i%2===0?'빨강':'파랑',exact:true}).click();
   await hit(r.point640);
   assert.deepEqual(await at(r.point640),color,'missing fill region '+r.id);
   if(i+1<report.regions.length)assert.deepEqual(await at(report.regions[i+1].point640),[0,0,0,0],'cross-region fill leak');
  }
  await p.getByRole('button',{name:'되돌리기',exact:true}).click();
  assert.deepEqual(await at(report.regions.at(-1).point640),[0,0,0,0]);
  await p.getByRole('button',{name:'다시 적용',exact:true}).click();
  assert.deepEqual(await at(report.regions.at(-1).point640),BLUE);
  await p.getByRole('button',{name:'그림 저장'}).click();
  await p.getByRole('button',{name:'내 그림책에 저장'}).click();
  await p.locator('dialog').waitFor({state:'hidden'});
  const saved=await read();assert.equal(saved.draft.ops.length,12);
  assert(saved.draft.ops.every(o=>o.difficultyRevision===2));
  const newWork=saved.works.find(w=>w.difficultyRevision===2);assert(newWork);assert(newWork.ops.every(o=>o.difficultyRevision===2));
  if(legacy)assert.deepEqual(saved.works.find(w=>w.id==='legacy-test'),before.works[0]);
  await p.reload({waitUntil:'domcontentloaded'});assert((await enter()).includes('difficulty-v2'));
  for(const [i,r] of report.regions.entries())assert.deepEqual(await at(r.point640),i%2===0?PAINT:BLUE);
  await p.getByRole('button',{name:'뒤로'}).click();await p.getByRole('button',{name:'뒤로'}).click();await p.getByRole('button',{name:'내 그림책 열기'}).click();
  for(const work of saved.works){
   await p.locator('[data-action="work"][data-key="'+work.id+'"]').click();
   await p.waitForFunction(()=>document.querySelector('[data-action=export]')?.disabled===false);
   const downloading=p.waitForEvent('download');await p.getByRole('button',{name:'기기에 저장',exact:true}).click();
   const png=fs.readFileSync(await (await downloading).path());assert.equal(png.readUInt32BE(16),640);assert.equal(png.readUInt32BE(20),work.caption?728:640);
   await p.getByRole('button',{name:'뒤로'}).click();
  }
  assert.deepEqual(errors,[]);
  console.log('DIFFICULTY_V2',JSON.stringify({width,height,legacy,regions:12,durableDraft:true,galleryPreserved:true,export:true}));
  await context.close();
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
