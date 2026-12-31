const assert=require('node:assert/strict');
const grades=require('../content/art-difficulty-levels.json');
const band=id=>{const n=grades[id];assert(Number.isInteger(n)&&n>=1&&n<=9,'missing grade '+id);return n<=3?'easy':n<=6?'medium':'hard';};
async function selectBand(page,level){
 await page.locator('.reader:not(.is-book-arriving)').waitFor();
 const tab=page.locator('.reader-levels [data-key="'+level+'"]');
 await tab.waitFor({state:'visible'});
 if(await tab.getAttribute('aria-pressed')!=='true')await tab.click();
 await page.waitForFunction(l=>document.querySelector('.reader-levels [data-key="'+l+'"]')?.getAttribute('aria-pressed')==='true',level);
 await page.locator('.open-leaves:not([aria-busy=true])').waitFor({state:'visible'});
}
async function selectDrawing(page,id){
 await selectBand(page,band(id));
 const drawing=page.locator('.open-leaves>.leaf-page[data-key="'+id+'"]');
 for(let i=0;i<Object.keys(grades).length&&!(await drawing.isVisible());i++){
  const out=page.locator('.reader-nav output'),before=await out.innerText();
  const next=page.getByRole('button',{name:'다음 장',exact:true});
  assert(await next.isEnabled(),'Drawing not reached '+id+' '+before);
  await next.click();
  await page.waitForFunction(prev=>document.querySelector('.reader-nav output')?.textContent.trim()!==prev.trim(),before);
  await page.locator('.open-leaves:not([aria-busy=true])').waitFor({state:'visible'});
 }
 await drawing.waitFor({state:'visible'});
 assert.equal(await drawing.getAttribute('data-difficulty-step'),String(grades[id]));
 return drawing;
}
module.exports={grades,band,selectBand,selectDrawing};
