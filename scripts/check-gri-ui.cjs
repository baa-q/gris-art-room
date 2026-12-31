const {selectBand}=require('./difficulty-nav.cjs');
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const frames=[[320,568],[360,640],[390,844],[670,720],[568,320],[844,390],[768,1024],[1024,600],[1280,800],[280,800],[344,882],[360,900],[420,780]];
const fullChecks=new Set(['320x568','390x844','844x390','1280x800']);
const output=process.env.GRI_SHELF_QA_DIR;if(output)fs.mkdirSync(output,{recursive:true});
(async()=>{
 const expectedMore=require('../content/book-release.json').extensions.length;
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox']});
 for(const [width,height] of frames){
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
   const aBox=await anchor.boundingBox(),sBox=await sound.boundingBox();
  const vertical=await p.locator(".painter").count()&&await p.evaluate(()=>matchMedia("(orientation: landscape) and (min-width: 620px)").matches);
  if(vertical)assert(aBox.y+aBox.height<=sBox.y+1,"help and bell must be distinct in left rail");
  else assert(aBox.x+aBox.width<=sBox.x+1,"help and bell must be distinct in header");
   await anchor.click();await p.getByRole('dialog').getByRole('heading',{name:title}).waitFor();
   await p.getByRole('button',{name:'알겠어!'}).click();
   await p.getByRole('dialog').waitFor({state:'hidden'});
 }
 await p.goto(process.argv[2]||'http://127.0.0.1:8814/',{waitUntil:'domcontentloaded'});
 await p.getByRole('button',{name:'책 고르기'}).click();
 await font('.illustrated-room .header h1');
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
   const peek=(side==='right'?nextShelf:prevShelf);
   await scrapbook.locator('img').evaluate(img=>img.decode());
   await peek.locator('.shelf-peek-tag img').evaluate(img=>img.decode());
   await p.locator('.shelf-carousel-panel img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
   assert.equal(await p.locator('.gallery-link,.shelf-pager,.shelf-more-plaque').count(),0);
   const geo=await p.evaluate(()=>{
     const b=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,r:r.right,d:r.bottom};};
     const header=document.querySelector('.home .header h1');
     const tools=document.querySelector('.home .gri-tools');
     const group=document.querySelector('.shelf-carousel-panel button.shelf-scrapbook');
     const books=[...document.querySelectorAll('.shelf-carousel-panel button.book')];
     const peek=document.querySelector('.shelf-peek'),sign=peek.querySelector('.shelf-peek-tag img');
     const ownedAtCenter=(e)=>{let r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))};
     return {w:innerWidth,h:innerHeight,title:b(header),tools:b(tools),group:b(group),books:books.map(b),sign:b(sign),peek:b(peek),groupClickable:ownedAtCenter(group),bookClickable:books.every(ownedAtCenter),signClickable:(()=>{const r=sign.getBoundingClientRect();return peek.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))})()};
   });
   const overlap=(a,b,gap=0)=>a.x<b.r+gap&&a.r>b.x-gap&&a.y<b.d+gap&&a.d>b.y-gap;
   const within=a=>a.x>=-1&&a.y>=-1&&a.r<=geo.w+1&&a.d<=geo.h+1;
   const note=JSON.stringify({width,height,side,geo});
   if(output)await p.screenshot({path:path.join(output,width+'x'+height+'-'+side+'.png'),animations:'disabled'});
   assert(within(geo.title)&&within(geo.tools)&&within(geo.group)&&within(geo.sign),note);
   assert(!overlap(geo.title,geo.group,2)&&!overlap(geo.tools,geo.group,2)&&!overlap(geo.title,geo.tools),note);
   assert(geo.groupClickable&&geo.bookClickable&&geo.signClickable,note);
   assert(geo.books.every(v=>within(v)&&!overlap(v,geo.group)&&!overlap(v,geo.sign)&&!overlap(v,geo.peek)),note);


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
 // Two-way pointer swipe should reveal the next cabinet, never accidentally open a book.
 async function swipe(from,to){
   await p.mouse.move(width*from,height*.64);
   await p.mouse.down();
   await p.mouse.move(width*to,height*.64,{steps:9});
   await p.mouse.up();
 }
 await swipe(.75,.25);
 await verifyShelf(expectedMore,'left');
 await swipe(.25,.75);
 await verifyShelf(6,'right');
 await p.waitForTimeout(460);
 await nextShelf.click();
 await verifyShelf(expectedMore,'left');
 console.log(width+'x'+height,'both cabinets, title clearance, painted signs, gallery and swipe verified');
 if(!fullChecks.has(width+'x'+height)){assert.deepEqual(errors,[]);await p.close();continue;}
 await p.evaluate(()=>{
 const a=document.getAnimations; window.motion=[];
 for(const E of [Element]) {const old=E.prototype.animate;E.prototype.animate=function(k,o){window.motion.push([this.className,o?.duration]);return old.call(this,k,o)}}
 });
 await p.getByRole('button',{name:'세계 문화 여행'}).click();
 await p.locator('.reader:not(.is-book-arriving)').waitFor();
 await selectBand(p,'hard');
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

