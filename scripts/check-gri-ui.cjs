const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const assert=require('node:assert/strict');
(async()=>{
 const expectedMore=require('../content/book-release.json').extensions.length;
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox']});
 for(const [width,height] of [[320,568],[390,844],[844,390],[1280,800]]){
 const p=await b.newPage({viewport:{width,height}});
 const c=await p.context().newCDPSession(p);
 await c.send('DOM.enable');await c.send('CSS.enable');
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 async function font(selector,punctuation=false){
   await p.evaluate(()=>document.fonts.ready.then(()=>true));
   const {root}=await c.send('DOM.getDocument');
   const {nodeId}=await c.send('DOM.querySelector',{nodeId:root.nodeId,selector});
   assert(nodeId,selector);
   const {fonts}=await c.send('CSS.getPlatformFontsForNode',{nodeId});
   assert(fonts.length>=1&&fonts.some(f=>/Jua/i.test(f.familyName))&&fonts.every(f=>f.isCustomFont&&(/Jua/i.test(f.familyName)||punctuation&&/Gowun/i.test(f.familyName))),JSON.stringify(fonts));
 }
 async function clearLeaves(selector, min=4) {
   const result=await p.locator(selector).evaluate(el=>{
    const box=el.getBoundingClientRect(),css=getComputedStyle(el),r=document.createRange();
    for(const n of el.childNodes){if(n.nodeType===Node.TEXT_NODE&&n.textContent.trim()){r.selectNode(n);break;}}
    const text=[...r.getClientRects()];
    return {count:text.length,left:Math.min(...text.map(t=>t.left))-box.left-parseFloat(css.borderLeftWidth),right:box.right-Math.max(...text.map(t=>t.right))-parseFloat(css.borderRightWidth)};
   });
   assert(result.count>0&&result.left>=min-.75&&result.right>=min-.75,selector+': '+JSON.stringify(result));
 }
 async function help(title) {
   const anchor=p.getByRole('button',{name:'그리의 도움말'});
   const sound=p.locator('.gri-tools [data-action=sound]');
   assert((await anchor.boundingBox()).x < (await sound.boundingBox()).x);
   await anchor.click();await p.getByRole('dialog').getByRole('heading',{name:title}).waitFor();
   await p.getByRole('button',{name:'알겠어!'}).click();
   await p.getByRole('dialog').waitFor({state:'hidden'});
 }
 await p.goto(process.argv[2]||'http://127.0.0.1:8814/',{waitUntil:'domcontentloaded'});
 await p.getByRole('button',{name:'책 고르기'}).click();
 await font('.shelf-peek-tag');
 await clearLeaves('.illustrated-room .header h1');
 await help('책 고르기');
 const shelf=p.getByRole('region',{name:'그림책 책장'});
 const scrapbook=p.getByRole('button',{name:'내 그림책 열기'});
 const nextShelf=p.getByRole('button',{name:'오른쪽 책장 · '+expectedMore+'권'});
 const prevShelf=p.getByRole('button',{name:'왼쪽 책장 · 6권'});
 async function verifyShelf(count,side) {
   await p.locator('.shelf-carousel:not(.shelf-in-motion)').waitFor();
   assert.equal(await shelf.locator('button.book').count(),count);
   assert.equal(await scrapbook.count(),1);
   assert.equal(await nextShelf.count(),side==='right'?1:0);
   assert.equal(await prevShelf.count(),side==='left'?1:0);
   await scrapbook.locator('img').evaluate(img=>img.decode());
   assert.equal(await p.locator('.gallery-link,.shelf-pager,.shelf-more-plaque').count(),0);
 }
 await verifyShelf(6,'right');
 await scrapbook.click();
 await p.getByRole('heading',{name:'내 그림책'}).waitFor();
 await p.getByRole('button',{name:'뒤로'}).click();
 await verifyShelf(6,'right');
 await nextShelf.click();
 await verifyShelf(expectedMore,'left');
 await prevShelf.click();
 await verifyShelf(6,'right');
 await nextShelf.click();
 await verifyShelf(expectedMore,'left');
 await p.evaluate(()=>{
 const a=document.getAnimations; window.motion=[];
 for(const E of [Element]) {const old=E.prototype.animate;E.prototype.animate=function(k,o){window.motion.push([this.className,o?.duration]);return old.call(this,k,o)}}
 });
 await p.getByRole('button',{name:'세계 문화 여행'}).click();
 await p.locator('.reader:not(.is-book-arriving)').waitFor();
 const initial=await p.locator('.reader-nav output').textContent();
 assert.match(initial,width>height?/^1–2/:/^1 /);await help('책 들여다보기');
 const first=await p.locator('.open-leaves > .leaf-page').first().getAttribute('data-key');
 for(const dir of [1,-1]){
  const previous=await p.locator('.reader-nav output').textContent();
  const before=await p.locator('.open-leaves > .leaf-page').evaluateAll(s=>s.map(x=>x.dataset.key));
  await p.getByRole('button',{name:dir===1?'다음 장':'앞 장'}).click();
  await p.locator('.timed-leaf').waitFor();
  const mid=await p.evaluate(async ({wide,dir})=>{
   const book=document.querySelector('.open-leaves'), sheet=book.querySelector('.timed-leaf');
   const motion=sheet.getAnimations()[0];
   motion.pause();motion.currentTime=340;
   const moving=sheet.querySelector('.turn-sheet-back .leaf-ink');
   const side=wide&&dir===1?1:0, underneath=book.querySelectorAll(':scope > .leaf-page')[side].querySelector('.leaf-ink');
   const selected=wide?moving:underneath;
   window.transitionImage=selected;
   const decoded=Boolean(selected?.complete&&selected.naturalWidth>0);
   return {decoded,front:sheet.querySelector(".turn-sheet .leaf-ink")?.closest("[data-key]").dataset.key,direction:sheet.dataset.direction,moving:moving?.closest('[data-key]').dataset.key,under:underneath?.closest('[data-key]').dataset.key,slots:[...book.querySelectorAll(':scope > .leaf-page')].map(x=>x.dataset.key)};
  },{wide:width>height,dir});
  assert(mid.decoded,JSON.stringify(mid));
  assert.notEqual(mid.under,before[width>height&&dir===1?1:0],JSON.stringify({width,height,dir,previous,before,mid}));
  if(width>height){
   assert(mid.moving&&mid.moving!==mid.under);
   assert.equal(mid.slots[dir===1?0:1],before[dir===1?0:1]);
  }else assert.equal(mid.moving,undefined);
  assert.equal(await p.locator('.reader-nav output').textContent(),previous);
  if(process.env.GRI_QA_FLIP&&width===844&&dir===1)await p.screenshot({path:process.env.GRI_QA_FLIP});
  await p.evaluate(()=>document.querySelector('.timed-leaf').getAnimations()[0].finish());
  await p.locator('.timed-leaf').waitFor({state:'detached'});
  assert.notEqual(await p.locator('.reader-nav output').textContent(),previous);
  assert(await p.evaluate(()=>window.transitionImage?.isConnected&&window.transitionImage.parentElement.parentElement.classList.contains('open-leaves')));
 }
 assert.equal(await p.locator('.open-leaves > .leaf-page').first().getAttribute('data-key'),first);
 const motions=await p.evaluate(()=>window.motion);assert(motions.some(([s,d])=>String(s).includes('fly-cover-face')&&d===480));assert(motions.some(([s,d])=>String(s).includes('timed-leaf')&&d===420));
 await p.evaluate(()=>window.dispatchEvent(new PopStateEvent('popstate',{state:{v:'paint',k:'travel-e05',shelfPage:1}})));
 await p.locator('.painter .header h1').waitFor();await font('.painter .header h1',true);await clearLeaves('.painter .header h1',1);await help('같이 색칠해요');
 if(process.env.GRI_QA_SCREENSHOT&&width===390)await p.screenshot({path:process.env.GRI_QA_SCREENSHOT});
 assert.deepEqual(errors,[]);console.log(width+'x'+height,'local fonts, foliage spacing, Gri help, cover and turn verified');await p.close();
 }
 await b.close();
})().catch(e=>{console.error(e);process.exit(1)});