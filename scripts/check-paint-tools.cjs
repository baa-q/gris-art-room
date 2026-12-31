const {chromium}=require(process.env.PLAYWRIGHT_PATH||"playwright");
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const frames=[[320,568],[360,640],[390,844],[670,720],[568,320],[844,390],[768,1024],[1024,600],[1280,800],[280,800],[344,882],[360,900],[420,780],[420,570],[390,600],[480,680],[620,360],[384,560]];
const dir=process.env.GRI_PAINT_QA_DIR; if(dir)fs.mkdirSync(dir,{recursive:true});
const base=process.argv[2]||"http://127.0.0.1:8814/";
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:["--no-sandbox"]});
 for(const [width,height] of frames){
  const full=width===390&&height===844;
  const p=await b.newPage({viewport:{width,height}});const errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  await p.addInitScript(()=>{
   if(!localStorage.getItem("saek7-custom-colors-v1"))localStorage.setItem("saek7-custom-colors-v1",JSON.stringify(["#0ababc","#b1a2f0","#f4a511","#79bd4a","#06ac55","#ac5632","#c09d77","#e14c9f","#102b4d","#b349d9","#d7c600","#a4d3d2","#ffdd88","#f1ada9","#602a83","#b39464","#284127","#97a4ab","#e07b15","#adaaff"]));
  });
  await p.goto(base,{waitUntil:"domcontentloaded"});
  const seed=async()=>{
   await p.evaluate(()=>new Promise((res,rej)=>{
    const req=indexedDB.open("saek7nol2",1);
    req.onupgradeneeded=()=>{for(const n of ["drafts","works"])if(!req.result.objectStoreNames.contains(n))req.result.createObjectStore(n,{keyPath:"id"})};
    req.onsuccess=()=>{const db=req.result,t=db.transaction("drafts","readwrite");t.objectStore("drafts").put({id:"animals-1",format:2,ops:[{type:"brush",color:"#654321",size:14,points:[[35,35],[80,35]]}]});t.oncomplete=()=>{db.close();res()};t.onerror=()=>rej(t.error)};
    req.onerror=()=>rej(req.error);
   }));
  };
  if(full)await seed();
  async function enter(){
   await p.getByRole("button",{name:"책 고르기"}).click();
   await p.getByRole("button",{name:"동물 마을"}).click();
   await p.getByRole("button",{name:"우산 쓴 오리"}).click();
   await p.waitForFunction(()=>document.querySelector('[data-action="save"]')?.disabled===false);
  }
  await enter();
  const get=a=>p.locator('[data-action="'+a+'"]');
  const opts=p.locator(".brush-controls");
  async function geometry(mode){
   await p.evaluate(async()=>{await Promise.all([...document.querySelectorAll(".paint-tool img,.paint-size img,.custom-paint-row img,.gri-help-button img")].filter(x=>x.getClientRects().length).map(x=>x.decode()));});
   const baseline=await p.evaluate(()=>{
    const css=document.getElementById("paint-layout");if(!css)return null;
    css.sheet.disabled=true;
    const b=document.querySelector(".board").getBoundingClientRect(),h=document.querySelector(".painter .header h1").getBoundingClientRect();
    const r={board:b.width,title:h.width};css.sheet.disabled=false;return r;
   });
   const geo=await p.evaluate(()=>{
    const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,r:r.right,d:r.bottom}};
    const tray=document.querySelector(".tool-case"),palette=document.querySelector(".paint-pans"),gri=document.querySelector(".gri-help-button .gri-face"),griImg=gri.querySelector("img"),bell=document.querySelector(".gri-tools [data-action=sound]");
    const board=document.querySelector(".board");const panels=[...document.querySelectorAll(".painter .modes,.painter .paint-pans,.painter .custom-paint-row,.painter .actions,.painter .header")];
    const opts=document.querySelector(".brush-controls");if(!opts.hidden)panels.push(opts);
    const fixed=[...document.querySelectorAll(".paint-tool,.paint-pans .paint-pan,.custom-color,.custom-trash")];
    if(!opts.hidden)fixed.push(...opts.querySelectorAll(".paint-size"));
    const title=document.querySelector(".painter .header h1"), style=getComputedStyle(title);
    const controls=[...document.querySelectorAll(".painter .header button")].map(x=>({name:x.getAttribute("aria-label"),...rect(x)}));
    const rows=new Set([...document.querySelectorAll(".paint-pans .paint-pan")].map(x=>Math.round(rect(x).y)));
    return {tray:rect(tray),trayFrame:getComputedStyle(tray,"::before").backgroundImage,paletteFrame:getComputedStyle(palette,"::before").backgroundImage,gri:rect(gri),griImage:griImg.naturalWidth,griSrc:griImg.getAttribute("src"),griBorder:getComputedStyle(gri).borderTopWidth,bell:rect(bell),w:innerWidth,h:innerHeight,board:rect(board),title:rect(title),titleLine:parseFloat(style.lineHeight),titlePadding:parseFloat(style.paddingTop)+parseFloat(style.paddingBottom),controls,paletteRows:rows.size,panels:panels.map(x=>({class:x.className,...rect(x)})),fixed:fixed.map(x=>({class:x.className,...rect(x)})),images:[...document.querySelectorAll(".paint-tool img,.paint-size img,.custom-paint-row img")].filter(x=>x.getClientRects().length).map(x=>({image:rect(x),button:rect(x.closest("button")),natural:x.naturalWidth,src:x.getAttribute("src")})),count:document.querySelectorAll(".paint-pans .paint-pan").length,customScroll:document.querySelector(".custom-saved-list").scrollWidth,customClient:document.querySelector(".custom-saved-list").clientWidth}
   });
   const within=a=>a.x>=-1&&a.y>=-1&&a.r<=geo.w+1&&a.d<=geo.h+1&&a.w>0&&a.h>0;
   const overlap=(a,b)=>a.x<b.r-.5&&a.r>b.x+.5&&a.y<b.d-.5&&a.d>b.y+.5;
   const debug=JSON.stringify({width,height,mode,geo});
   if(dir)await p.screenshot({path:path.join(dir,width+"x"+height+"-"+mode+".png"),animations:"disabled"});
   assert.equal(geo.count,20,debug);
   assert(within(geo.tray)&&geo.trayFrame.includes(mode==="fill"?"gris-tool-case-single.webp":"gris-tool-case-double.webp")&&geo.paletteFrame.includes("gris-watercolor-case.webp"),"physical cases: "+debug);
   assert(geo.griImage>0&&geo.griSrc.includes("gris-gri-help.webp")&&geo.griBorder==="0px"&&geo.gri.w>=geo.bell.w*.85,"uncircled bear help: "+debug);
   const enclosed=(parent,child)=>child.x>=parent.x-1&&child.y>=parent.y-1&&child.r<=parent.r+1&&child.d<=parent.d+1;
   assert(geo.panels.filter(v=>["modes","brush-controls"].includes(v.class)).every(v=>enclosed(geo.tray,v)),"tools and options in one case: "+debug);
   assert(!overlap(geo.board,geo.tray),"art/tool case overlap: "+debug);assert(within(geo.board)&&geo.board.w>=95&&geo.board.h>=95,debug);
   assert(Math.abs(geo.board.w-geo.board.h)<=1,"square board: "+debug);
   assert(geo.controls.every(within)&&within(geo.title),"header bounds: "+debug);
   assert(geo.controls.every((c,i)=>!overlap(c,geo.title)&&!overlap(c,geo.board)&&geo.controls.slice(i+1).every(d=>!overlap(c,d))),"header controls overlap: "+debug);
   assert(!overlap(geo.title,geo.board),"title/art overlap: "+debug);
   assert(geo.controls.every(c=>geo.fixed.every(d=>!overlap(c,d))),"utility/painting control overlap: "+debug);
   if(width<height){
    const modeRow=geo.panels.find(v=>v.class==="modes"),panRow=geo.panels.find(v=>v.class==="paint-pans"),optRow=geo.panels.find(v=>v.class==="brush-controls");
    assert(geo.board.d<=modeRow.y+1&&modeRow.d<=panRow.y+1,"portrait controls below art: "+debug);
    if(optRow)assert(modeRow.d<=optRow.y+1&&optRow.d<=panRow.y+1,"distinct options row: "+debug);
    assert.equal(geo.paletteRows,width>=420?2:3,debug);
    if(baseline)assert(geo.board.w>=baseline.board-1,"portrait canvas became smaller: "+JSON.stringify({width,height,mode,baseline,geo}));
   }
   if(width>height&&width>=620){
    assert(geo.title.h-geo.titlePadding<=geo.titleLine*1.15+1,"short title should fit one line: "+debug);
    assert(geo.controls.every(c=>c.r<geo.board.x+1),"left rail overlap: "+debug);
    if(baseline)assert(geo.title.w>baseline.title+10,"title did not grow: "+JSON.stringify({baseline,geo}));
   }
   if(baseline)console.log("LAYOUT",JSON.stringify({width,height,mode,boardBefore:Math.round(baseline.board),boardAfter:Math.round(geo.board.w),titleBefore:Math.round(baseline.title),titleAfter:Math.round(geo.title.w),paletteRows:geo.paletteRows}));
   assert(geo.panels.every(within)&&geo.fixed.every(within),debug);
   assert(geo.panels.filter(v=>!v.class.includes("header")).every(v=>!overlap(geo.board,v)),debug);
   assert(geo.customScroll>geo.customClient,debug);
   assert(geo.images.every(({image:i,button:b,natural})=>natural>0&&i.w>=12&&i.h>=12&&i.x>=b.x-1&&i.y>=b.y-1&&i.r<=b.r+1&&i.d<=b.d+1),debug);
  }
  assert(await opts.isHidden());
  await geometry("fill");
  for(const [mode,label,expected] of [["brush","붓으로","보통 붓"],["pen","펜","보통 펜"],["pencil","색연필","보통 색연필"]]){
   await p.getByRole("button",{name:label,exact:true}).click();
   assert(await opts.isVisible());
   assert.equal(await p.getByRole("button",{name:expected,exact:true}).getAttribute("aria-pressed"),"true");
   assert.equal(await opts.locator("button").count(),3);
   await geometry(mode);
  }
  if(full){
   const readDraft=()=>p.evaluate(()=>new Promise((res,rej)=>{const q=indexedDB.open("saek7nol2",1);q.onsuccess=()=>{const db=q.result;const r=db.transaction("drafts").objectStore("drafts").get("animals-1");r.onsuccess=()=>{db.close();res(r.result?.ops||[])};r.onerror=()=>rej(r.error)};q.onerror=()=>rej(q.error)}));
   const board=p.locator(".board canvas");const px=()=>board.evaluate(c=>c.toDataURL());
   const before=await px();assert.equal((await readDraft()).length,1);
   // All new operations through real browser pointer events, with three distinguishable tools.
   for(const [mode,label,y] of [["brush","붓으로",.18],["pen","펜",.35],["pencil","색연필",.55]]){
    await p.getByRole("button",{name:label,exact:true}).click();const box=await board.boundingBox();
    await p.mouse.move(box.x+box.width*.16,box.y+box.height*y);
    await p.mouse.down();
    for(let i=1;i<=8;i++){await p.mouse.move(box.x+box.width*(.16+i*.065),box.y+box.height*y);if(mode==="brush"&&i<4)await p.waitForTimeout(45);}
    await p.mouse.up();
   }
   await p.waitForFunction(()=>!document.querySelector('[data-action="undo"]').disabled);
   await p.waitForTimeout(150);
   let ops=await readDraft();assert.equal(ops.length,4);assert.deepEqual(ops.slice(1).map(x=>x.tool),["brush","pen","pencil"]);assert(ops.slice(1).every(op=>op.points.length>1&&op.points.every(point=>point.length===3&&point[2]>0)));
   const rendered=await px();assert.notEqual(rendered,before);
   await get("undo").click();assert.notEqual(await px(),rendered);
   await get("redo").click();assert.equal(await px(),rendered);
   // Create a previously unused color, select it, deduplicate and delete through the basket.
   const custom=p.locator(".custom-saved-list");
   await get("new-color").click();await p.locator(".picker-hue").fill("231");await p.getByRole("button",{name:"이 색 쓸래요"}).click();
   await custom.locator("button").last().waitFor();let n=await custom.locator("button").count();assert.equal(n,21);
   const added=await custom.locator("button").last().getAttribute("data-key");
   await get("new-color").click();await p.getByRole("button",{name:"이 색 쓸래요"}).click();assert.equal(await custom.locator("button").count(),n);
   await custom.locator("button").last().click();assert.equal(await custom.locator("button").last().getAttribute("aria-pressed"),"true");
   await get("custom-trash").click();await custom.locator("button").last().click();await p.getByRole("button",{name:"그대로 두기"}).click();assert.equal(await custom.locator("button").count(),n);
   await custom.locator("button").last().click();await p.getByRole("button",{name:"색 지우기",exact:true}).click();assert.equal(await custom.locator("button").count(),n-1);
   assert(!(await p.evaluate(()=>JSON.parse(localStorage.getItem("saek7-custom-colors-v1")))).includes(added));assert.equal(await px(),rendered);
   // Save existing artwork, re-open after navigation; persisted ops and pixels must remain unchanged.
   await get("save").click();await p.getByRole("button",{name:"내 그림책에 저장"}).click();await p.locator("dialog").waitFor({state:"hidden"});
   await p.reload({waitUntil:"domcontentloaded"});await enter();
   await p.waitForTimeout(200);
   assert.equal(await px(),rendered);assert.equal(await custom.locator("button").count(),n-1);
   console.log("Actual canvas legacy draft, 3 drawing tools, custom color creation/dedup/delete, undo/redo, save and reopen verified");
  }
  assert.deepEqual(errors,[]);await p.close();
  console.log(width+"x"+height+" paint tools, options, 20 paints, scroll area, canvas and bounds verified");
 }
 // Exercise the exact report (Saturn's title) on landscape widths.
 for(const [width,height] of [[620,360],[844,390],[1024,600]]){
  const p=await b.newPage({viewport:{width,height},reducedMotion:"reduce"});
  await p.goto(base,{waitUntil:"domcontentloaded"});
  await p.getByRole("button",{name:"책 고르기"}).click();
  await p.getByRole("button",{name:"우주 탐험",exact:true}).click();
  const saturn=p.getByRole("button",{name:"고리가 예쁜 토성",exact:true});
  await saturn.waitFor({state:"visible"});await p.waitForTimeout(250);await saturn.click();
  await p.waitForFunction(()=>document.querySelector('[data-action="save"]')?.disabled===false);
  await p.getByRole("button",{name:"붓으로",exact:true}).click();
  const result=await p.evaluate(()=>{
   const h=document.querySelector(".painter h1"),r=h.getBoundingClientRect(),s=getComputedStyle(h),board=document.querySelector(".board").getBoundingClientRect();
   return {name:h.textContent,width:r.width,lines:Math.round((r.height-parseFloat(s.paddingTop)-parseFloat(s.paddingBottom))/parseFloat(s.lineHeight)),board:board.width};
  });
  await p.evaluate(async()=>Promise.all([...document.querySelectorAll(".paint-tool img,.paint-size img,.custom-paint-row img,.gri-help-button img")].filter(x=>x.getClientRects().length).map(x=>x.decode())));
  console.log("SATURN",JSON.stringify({width,height,...result}));
  assert.equal(result.name,"고리가 예쁜 토성");assert.equal(result.lines,1,JSON.stringify(result));
  if(dir)await p.screenshot({path:path.join(dir,width+"x"+height+"-saturn.png"),animations:"disabled"});
  await p.close();
 }

 // Targeted evidence for the actual review, without changing the app or touching real artwork.
 const enterReview=async (p,title="우산 쓴 오리")=>{
  await p.goto(base,{waitUntil:"domcontentloaded"});
  await p.getByRole("button",{name:"책 고르기",exact:true}).click();
  await p.getByRole("button",{name:"동물 마을",exact:true}).click();
  await p.getByRole("button",{name:title,exact:true}).waitFor({state:"visible"});
  await p.waitForTimeout(350);
  await p.getByRole("button",{name:title,exact:true}).click();
  await p.waitForFunction(()=>document.querySelector('[data-action="save"]')?.disabled===false);
 };
 for(const [width,height] of [[844,390],[320,568],[1363,936],[1920,959]]){
  const p=await b.newPage({viewport:{width,height}});
  await p.addInitScript(()=>localStorage.setItem("saek7-custom-colors-v1",JSON.stringify(["#0ababc","#b1a2f0","#f4a511","#79bd4a"])));
  await enterReview(p);
  await p.evaluate(async()=>Promise.all([...document.querySelectorAll(".custom-paint-row img")].map(x=>x.decode())));
  const geometry=()=>p.evaluate(()=>{
   const list=document.querySelector(".custom-saved-list"),swatch=list.querySelector("button:nth-child(4)"),basket=document.querySelector(".custom-trash"),basketImg=basket.querySelector("img");
   const r=e=>{const x=e.getBoundingClientRect();return {l:x.left,t:x.top,r:x.right,b:x.bottom,w:x.width,h:x.height}};
   const s=r(swatch),l=r(list),t=r(basket),ti=r(basketImg);
   const overlap=(a,b)=>a.l<b.r-.5&&a.r>b.l+.5&&a.t<b.b-.5&&a.b>b.t+.5;
   const visible=Math.max(0,Math.min(s.r,l.r)-Math.max(s.l,l.l));
   const center=document.elementFromPoint((s.l+s.r)/2,(s.t+s.b)/2);
   return {s,l,t,ti,visible,scroll:list.scrollLeft,maxScroll:list.scrollWidth-list.clientWidth,hit:center?.closest("button")===swatch,rawBasketOverlap:overlap(s,ti),listBasketOverlap:overlap(l,ti)};
  });
  const before=await geometry();
  if(dir)await p.screenshot({path:path.join(dir,width+"x"+height+"-four-colors-before.png")});
  // Scroll the actual list rather than moving the basket; then hit-test and select the revealed color.
  await p.locator(".custom-saved-list button").last().scrollIntoViewIfNeeded();
  const after=await geometry();
  if(dir)await p.screenshot({path:path.join(dir,width+"x"+height+"-four-colors-after.png")});
  console.log("FOUR_COLORS",JSON.stringify({width,height,before,after}));
  assert(!before.listBasketOverlap&&!after.listBasketOverlap,"basket intrudes into scroll area");
  assert(after.visible>=after.s.w-1&&after.hit&&!after.rawBasketOverlap,"4th color inaccessible after scroll");
  await p.locator(".custom-saved-list button").last().click();
  assert.equal(await p.locator(".custom-saved-list button").last().getAttribute("aria-pressed"),"true");
  await p.close();
 }
 for(const scenario of ["normal","open-unavailable","write-failed"]){
  const p=await b.newPage({viewport:{width:844,height:390}});
  if(scenario==="open-unavailable")await p.addInitScript(()=>{
   IDBFactory.prototype.open=function(){throw new DOMException("QA simulated inaccessible storage","SecurityError")};
  });
  if(scenario==="write-failed")await p.addInitScript(()=>{
   const original=IDBDatabase.prototype.transaction;
   IDBDatabase.prototype.transaction=function(names,mode,...rest){
    if(mode==="readwrite"&&(names==="drafts"||Array.isArray(names)&&names.includes("drafts")))throw new DOMException("QA simulated failed write","QuotaExceededError");
    return original.call(this,names,mode,...rest);
   };
  });
  await enterReview(p,"토끼의 당근밭");
  const board=p.locator(".board canvas"),px=()=>board.evaluate(c=>c.toDataURL());
  const original=await px(),bb=await board.boundingBox();
  await p.mouse.click(bb.x+bb.width*.48,bb.y+bb.height*.43);
  await p.waitForFunction(()=>!document.querySelector('[data-action="undo"]').disabled);
  await p.waitForTimeout(180);
  const changed=await px();assert.notEqual(changed,original,"QA click did not color");
  const toast=await p.locator("#toast").innerText();
  await p.reload({waitUntil:"domcontentloaded"});await enterReview(p,"토끼의 당근밭");
  const durable=(await px())===changed;
  console.log("AUTOSAVE_FAULT",JSON.stringify({scenario,toast,durable}));
  if(dir)await p.screenshot({path:path.join(dir,"autosave-"+scenario+".png")});
  assert.equal(durable,scenario==="normal");
  if(scenario==="write-failed")assert(toast.includes("자동 저장하지 못했어요"));
  // Known weakness is intentionally recorded, not repaired by this evidence-only candidate.
  if(scenario==="open-unavailable")assert(!toast.includes("자동 저장하지 못했어요"));
  await p.close();
 }

 await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
