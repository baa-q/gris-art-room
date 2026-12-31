const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const assert=require('node:assert/strict');
const {grades,band,selectBand}=require('./difficulty-nav.cjs');
const BOOKS=[['animals','동물 마을'],['sea','바닷속'],['space','우주 탐험'],['dino','공룡 섬'],['rides','탈것 마을'],['treats','디저트 가게'],['sports','운동 놀이터'],['travel','세계 문화 여행'],['princess','공주님들의 이야기'],['korean-folktales','우리 전래동화'],['european-folktales','유럽 옛이야기'],['aesop-fables','이솝우화']];
const symbols=require('../content/easy-symbol-art.json').additions;
const levels=['easy','medium','hard'],base=process.argv[2]||'http://127.0.0.1:8814/';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox']});
 for(const [width,height] of [[390,844],[1363,936]]){
  const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'});const errors=[];
  p.on('pageerror',e=>errors.push(e.message));await p.goto(base,{waitUntil:'domcontentloaded'});
  await p.getByRole('button',{name:'책 고르기'}).click();let seen=[];
  for(const [id,name] of BOOKS){
   const book=p.getByRole('button',{name,exact:true});
   if(!(await book.isVisible())){
    await p.getByRole('button',{name:/오른쪽 책장/}).click();
    await p.locator('.shelf-carousel:not(.shelf-in-motion)').waitFor();
   }
   await book.click();await p.locator('.reader:not(.is-book-arriving)').waitFor();
   const expected=Object.keys(grades).filter(k=>k.startsWith(id+'-'));
   assert.equal(expected.length,(id==='animals'?33:30)+symbols.filter(s=>s.theme===id).length);
   const available=levels.filter(l=>expected.some(k=>band(k)===l));
   const shown=await p.locator('.reader-levels button').evaluateAll(bs=>bs.map(b=>b.dataset.key));
   assert.deepEqual(shown,available,name+' empty/hidden tier');
   assert.equal(await p.locator('.reader-levels [aria-pressed="true"]').getAttribute('data-key'),available[0],name+' first nonempty level');
   for(const level of available){
    await selectBand(p,level);const target=expected.filter(k=>band(k)===level);let found=[];
    const next=p.getByRole('button',{name:'다음 장',exact:true});
    for(let i=0;i<=expected.length;i++){
     await p.locator('.open-leaves:not([aria-busy=true])').waitFor();
     const spread=await p.locator('.open-leaves>.leaf-page[data-key]').evaluateAll(els=>els.map(el=>[el.dataset.key,Number(el.dataset.difficultyStep)]));
     assert(spread.length>0&&spread.length<=2);
     for(const [pageId,n] of spread){assert.equal(n,grades[pageId]);assert.equal(band(pageId),level);found.push(pageId);}
     if(!(await next.isEnabled()))break;
     const old=await p.locator('.reader-nav output').innerText();
     await next.click();await p.waitForFunction(prev=>document.querySelector('.reader-nav output')?.textContent.trim()!==prev.trim(),old);
    }
    assert.deepEqual([...found].sort(),[...target].sort(),name+' '+level+' missing/duplicate pages');
    assert(found.every((k,i)=>i===0||grades[found[i-1]]<=grades[k]),name+' '+level+' 1–9 order');
    seen.push(...found);
   }
   await p.getByRole('button',{name:'뒤로'}).click();await p.locator('.shelf-carousel').waitFor();
   console.log('DIFFICULTY_BOOK',width,height,id,JSON.stringify(Object.fromEntries(levels.map(l=>[l,expected.filter(k=>band(k)===l).length]))));
  }
  assert.equal(seen.length,363+symbols.length);assert.deepEqual(seen.sort(),Object.keys(grades).sort());assert.deepEqual(errors,[]);
  await p.close();console.log('DIFFICULTY_ALL',width,height,363+symbols.length,'all pages exactly once, grades ordered, empty tabs hidden');
 }
 await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
