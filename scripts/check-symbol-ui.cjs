const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {additions}=require('../content/easy-symbol-art.json');
const {selectDrawing}=require('./difficulty-nav.cjs');
const base=process.argv[2]||'http://127.0.0.1:8814/';
const books={animals:'동물 마을',sea:'바닷속',space:'우주 탐험',dino:'공룡 섬',rides:'탈것 마을',treats:'디저트 가게',sports:'운동 놀이터',travel:'세계 문화 여행',princess:'공주님들의 이야기','korean-folktales':'우리 전래동화','european-folktales':'유럽 옛이야기','aesop-fables':'이솝우화'};
const rgb=[[223,91,88,255],[71,143,197,255],[64,141,100,255]],colors=['빨강','파랑','초록'];
async function enter(p,a){
 await p.getByRole('button',{name:'책 고르기'}).click();
 const book=p.getByRole('button',{name:books[a.theme],exact:true});
 if(!(await book.isVisible())){await p.getByRole('button',{name:/오른쪽 책장/}).click();await p.locator('.shelf-carousel:not(.shelf-in-motion)').waitFor();}
 await book.click();await p.locator('.reader:not(.is-book-arriving)').waitFor();const target=await selectDrawing(p,a.id);
 await target.locator('.leaf-ink').evaluate(img=>img.decode());await target.click();await p.locator('.board[data-paint-state=ready]').waitFor();
 assert.equal(await p.locator('.board').getAttribute('data-ink-resolution'),'1280');
 assert.equal(await p.locator('.board img').evaluate(i=>i.naturalWidth),1280);
}
(async()=>{
 if(!additions.length){console.log('No symbols added yet');return}
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox']});
 const p=await b.newPage({viewport:{width:320,height:760},hasTouch:true,isMobile:true,reducedMotion:'reduce'});const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const c=p.locator('.board canvas');
 const read=async(x,y)=>c.evaluate((el,xy)=>[...el.getContext('2d').getImageData(...xy,1,1).data],[x,y]);
 const check=async(probes,upto)=>{
  for(let j=0;j<probes.length;j++){let {x,y}=probes[j];assert.deepEqual(await read(x,y),j<=upto?rgb[j%3]:[0,0,0,0],'new symbol region isolation '+j);}
 };
 for(const a of additions){
  await p.goto(base,{waitUntil:'domcontentloaded'});await enter(p,a);const box=await c.boundingBox();assert(Math.abs(box.width-box.height)<1);
  for(let i=0;i<a.probes.length;i++){
   await p.getByRole('button',{name:colors[i%3],exact:true}).tap();
   const {x,y}=a.probes[i];await p.touchscreen.tap(box.x+x*box.width/640,box.y+y*box.height/640);
   await check(a.probes,i);
  }
  const before=await c.evaluate(el=>el.toDataURL());
  await p.getByRole('button',{name:'되돌리기',exact:true}).tap();await check(a.probes,a.probes.length-2);
  await p.getByRole('button',{name:'다시 적용',exact:true}).tap();assert.equal(await c.evaluate(el=>el.toDataURL()),before);
  // Durable draft (not just memory) must contain every region, then reopen after reload.
  await p.waitForFunction(([id,count])=>new Promise(resolve=>{const q=indexedDB.open('saek7nol2',1);q.onsuccess=()=>{const db=q.result,r=db.transaction('drafts').objectStore('drafts').get(id);r.onsuccess=()=>{db.close();resolve(r.result?.ops?.length===count)};r.onerror=()=>{db.close();resolve(0)}};q.onerror=()=>resolve(0)}),[a.id,a.probes.length]);
  await p.reload({waitUntil:'domcontentloaded'});await enter(p,a);assert.equal(await c.evaluate(el=>el.toDataURL()),before);
  // Save/restart and gallery separation. Test actual interaction for every page.
  await p.getByRole('button',{name:'그림 저장',exact:true}).tap();await p.getByRole('button',{name:'내 그림책에 저장',exact:true}).tap();await p.locator('dialog').waitFor({state:'hidden'});
  const saved=await p.evaluate(id=>new Promise((resolve,reject)=>{const q=indexedDB.open('saek7nol2',1);q.onsuccess=()=>{const db=q.result,r=db.transaction('works').objectStore('works').getAll();r.onsuccess=()=>{db.close();resolve(r.result.filter(w=>w.page===id||w.pageId===id||w.drawing===id||w.artId===id))};r.onerror=()=>reject(r.error)};q.onerror=()=>reject(q.error)}),a.id);
  assert(saved.some(w=>w.ops?.length===a.probes.length),'symbol gallery save missing');
  await p.getByRole('button',{name:'새로 그리기',exact:true}).tap();await p.getByRole('button',{name:'그대로 색칠',exact:true}).tap();assert.equal(await c.evaluate(el=>el.toDataURL()),before);
  // Never modify a real user's browser; all work is in isolated CI context.
  const screenshot=process.env.GRI_SYMBOL_QA_DIR;if(screenshot){fs.mkdirSync(screenshot,{recursive:true});await p.screenshot({path:path.join(screenshot,a.id+'.png')});}
  console.log('SYMBOL_UI',a.id,a.probes.length,'actual touch fills, isolation, undo/redo, reload, gallery save');
 }
 assert.deepEqual(errors,[]);await p.close();await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
