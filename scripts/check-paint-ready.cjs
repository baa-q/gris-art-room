const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const base=process.argv[2]||'http://127.0.0.1:8814/';
const output=process.env.GRI_PAINT_READY_QA_DIR;if(output)fs.mkdirSync(output,{recursive:true});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox']});
 for(const [width,height] of [[390,844],[844,390],[1280,800]]){
  const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'});let errors=[];
  p.on('pageerror',e=>errors.push(e.message));const hdRequests=[];p.on("request",r=>{if(r.url().includes("/assets/hd/"))hdRequests.push(r.url())});
  await p.goto(base,{waitUntil:'domcontentloaded'});
  await p.getByRole('button',{name:'책 고르기'}).click();
  await p.getByRole('button',{name:'동물 마을'}).click();
  await p.locator('.reader:not(.is-book-arriving)').waitFor();
  await p.getByRole('button',{name:'어려움',exact:true}).click();
  const target=p.getByRole('button',{name:'왜가리를 바라보는 여우',exact:true});
  for(let i=0;i<12&&!(await target.isVisible());i++){await p.getByRole('button',{name:'다음 장'}).click();await p.locator('.open-leaves:not([aria-busy])').waitFor();}
  let release,request;const released=new Promise(r=>release=r),requested=new Promise(r=>request=r);
  await p.route('**/assets/revised/animals.mjs',async route=>{request();await released;await route.continue();});
  assert.equal(hdRequests.length,0,"no HD requests while browsing pages");
  await target.click();await p.locator('.board[data-paint-state=loading]').waitFor();await requested;
  const inspect=()=>p.locator('.board').evaluate(b=>{
   const c=b.querySelector('canvas'),img=b.querySelector('img'),r=b.getBoundingClientRect(),ink=img.getBoundingClientRect();
   return {state:b.dataset.paintState,crop:b.dataset.boundaryCrop||null,board:[r.width,r.height],ink:[ink.width,ink.height],natural:img.naturalWidth,visible:getComputedStyle(img).visibility,canvasVisible:getComputedStyle(c).visibility,save:!document.querySelector('[data-action=save]').disabled,status:b.querySelector('.paint-board-status').hidden};
  });
  const loading=await inspect();assert.equal(loading.visible,'hidden');assert.equal(loading.canvasVisible,'hidden');assert.equal(loading.save,false);
  assert(Math.abs(loading.board[0]-loading.board[1])<1);
  if(output)await p.screenshot({path:path.join(output,width+'x'+height+'-loading.png')});
  release();await p.locator('.board[data-paint-state=ready]').waitFor();
  const ready=await inspect();assert.equal(ready.crop,'true');assert.equal(ready.visible,'visible');assert.equal(ready.canvasVisible,'visible');assert.equal(ready.natural,1280);assert(hdRequests.length===1&&hdRequests.every(url=>/\/assets\/hd\/animals-\d+\.mjs/.test(url)),"load only selected HD art");assert.equal(ready.save,true);assert.equal(ready.status,true);assert.deepEqual(ready.board,loading.board);
  if(output)await p.screenshot({path:path.join(output,width+'x'+height+'-ready.png')});
  await p.getByRole('button',{name:'뒤로'}).click();await p.locator('.reader:not(.is-book-arriving)').waitFor();await target.click();await p.locator('.board[data-paint-state=ready]').waitFor();
  assert.deepEqual(await inspect(),ready);
  assert.deepEqual(errors,[]);await p.close();console.log(width+'x'+height,'cold load hidden until crop + map + ink ready; board stationary; warm reload exact same');
 }
 await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
