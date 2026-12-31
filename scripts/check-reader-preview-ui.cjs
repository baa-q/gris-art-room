const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const target=process.argv[2]||'http://127.0.0.1:8814/';
const capture=process.env.GRI_READER_PREVIEW_QA_DIR;
if(capture)fs.mkdirSync(capture,{recursive:true});
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox']});
 const {READER_PREVIEW_BOXES:boxes}=await import('../gris-reader-preview.mjs');
 for(const [width,height] of [[320,568],[390,844],[420,780],[670,720],[568,320],[844,390],[1280,800]]){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(target,{waitUntil:'domcontentloaded'});
  await page.getByRole('button',{name:'책 고르기'}).click();
  await page.getByRole('button',{name:'동물 마을'}).click();
  await page.locator('.reader:not(.is-book-arriving)').waitFor();
  await page.getByRole('button',{name:'어려움',exact:true}).click();
  async function geometry(){
   await page.locator('.open-leaves>.leaf-page .leaf-ink').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())));
   return page.locator('.open-leaves>.leaf-page[data-key]').evaluateAll(leaves=>leaves.map(leaf=>{
    const ink=leaf.querySelector('.leaf-ink'),paint=leaf.querySelector('.leaf-paint'),box=i=>{const r=i.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}},css=getComputedStyle(ink);
    return {id:leaf.dataset.key,leaf:box(leaf),ink:box(ink),paint:paint?box(paint):null,clip:css.clipPath,style:{width:css.width,height:css.height,position:css.position,grid:css.gridArea,size:css.getPropertyValue('--reader-size')}};
   }));
  }
  const verify=rows=>rows.forEach(({id,leaf,ink,paint,clip,style})=>{
   const [x,y,side]=boxes[id],scale=ink.w/640,extent=scale*side;
   assert(Math.abs(ink.w-ink.h)<1,id+' square original');
   assert(Math.abs(extent-leaf.w*.86)<1,id+' equalized size '+JSON.stringify({leaf,ink,extent,style}));
   assert(Math.abs(ink.x+(x+side/2)*scale-leaf.x-leaf.w/2)<1,id+' centered x');
   assert(Math.abs(ink.y+(y+side/2)*scale-leaf.y-leaf.h/2)<1,id+' centered y');
   assert(extent<=leaf.h+1,id+' square viewport fits');
   assert(clip.startsWith('inset('),id+' clip');
   if(paint)for(const k of ['w','h','x','y'])assert(Math.abs(paint[k]-ink[k])<=1,id+' paint alignment '+k);
  });
  let rows=await geometry();if(capture)await page.screenshot({path:path.join(capture,width+'x'+height+'-first.png')});verify(rows);assert.equal(rows[0].id,'animals-4');
  if(width>height)assert.equal(rows[1].id,'animals-r18');
    if(width<height){await page.getByRole('button',{name:'다음 장'}).click();await page.locator('.open-leaves:not([aria-busy])').waitFor();rows=await geometry();verify(rows);assert.equal(rows[0].id,'animals-r18');if(capture)await page.screenshot({path:path.join(capture,width+'x'+height+'-second.png')});}
  if(width===844||width===390){
   // Existing color and original ink must have exactly the same geometry even for a heavily cropped reader page.
   await page.getByRole('button',{name:'다람쥐와 생쥐의 도자기 공방',exact:true}).click();
   await page.waitForFunction(()=>document.querySelector('[data-action=save]')?.disabled===false);
   await page.getByRole('button',{name:'노랑',exact:true}).click();
   const canvas=page.locator('.board canvas'),r=await canvas.boundingBox();await page.mouse.click(r.x+r.width*(436.3/640),r.y+r.height*(100.3/640));
   await page.getByRole('button',{name:'뒤로'}).click();
   await page.locator('.leaf-page[data-key=animals-r18] .leaf-paint').waitFor({state:'visible'});
   rows=await geometry();verify(rows);assert(rows.some(x=>x.id==='animals-r18'&&x.paint));
   if(capture)await page.screenshot({path:path.join(capture,width+'x'+height+'-painted.png')});
  }
  assert.deepEqual(errors,[]);console.log(width+'x'+height,'reader extent equalized, aligned and safe',rows.map(r=>r.id));await page.close();
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
