// Versioned brush samples: preserve old fixed-width strokes, store the actual width for replay.
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
export function strokeSample(pt,time,pressure,pointerType,tool,base,state){
 const x=pt[0],y=pt[1], prior=state.last, dt=prior?clamp(time-prior.t,5,120):16;
 const speed=prior?Math.hypot(x-prior.x,y-prior.y)/dt:0.85;
 const smooth=prior?state.speed*.58+speed*.42:speed;
 let w;
 if(tool==="brush"){
  const velocity=.34+.85/(1+smooth/.7);
  const p=pointerType==="pen"&&Number.isFinite(pressure)&&pressure>0?clamp(pressure,0.05,1):null;
  const factor=p===null?velocity:velocity*.46+(.35+p*.95)*.54;
  const target=clamp(base*factor,base*.30,base*1.28);
  w=prior?state.width*.48+target*.52:target;
 }else if(tool==="pen")w=Math.max(2,base*.40);
 else w=11;
 state.last={x,y,t:time};state.speed=smooth;state.width=w;
 return [x,y,Math.round(w*100)/100];
}
function hash(x,y,k){let n=Math.imul((Math.round(x*19)+0x45d9f3b)|0,374761393)^Math.imul((Math.round(y*23)+k*1274126177)|0,668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967296;}
// Exact inherited two-coordinate format. Never reinterpret old artwork.
export function legacySegment(ctx,color,size,a,b){
 ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=size;ctx.lineJoin=ctx.lineCap="round";
 ctx.beginPath();
 if(a[0]===b[0]&&a[1]===b[1]){ctx.arc(b[0],b[1],size/2,0,Math.PI*2);ctx.fill();}
 else{ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();}
}
export function paintSegment(ctx,op,a,b){
 if(!op.tool){legacySegment(ctx,op.color,op.size,a,b);return;}
 const wa=Number.isFinite(a[2])?a[2]:op.size,wb=Number.isFinite(b[2])?b[2]:op.size;
 if(op.tool==="pen"){legacySegment(ctx,op.color,wb,a,b);return;}
 const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
 const steps=Math.min(750,Math.max(1,Math.ceil(len/(op.tool==="pencil"?1.6:Math.max(.75,Math.min(2.2,Math.min(wa,wb)*.14))))));
 ctx.save();ctx.fillStyle=op.color;
 if(op.tool==="pencil"){
  // Draw a light body with deterministic paper grains on top. Identical saved points replay identically.
  const density=op.size===12?.45:op.size===55?1.3:.82;
  ctx.globalAlpha=.16*density;legacySegment(ctx,op.color,Math.max(1,wb*.67),a,b);
  for(let i=0;i<=steps;i++){
   const t=i/steps,x=a[0]+dx*t,y=a[1]+dy*t,w=wa+(wb-wa)*t;
   const n=clamp(Math.ceil(w*.8*density),4,22);
   for(let k=0;k<n;k++){
    const ang=hash(x,y,k*3)*Math.PI*2,r=Math.sqrt(hash(x,y,k*3+1))*w*.51;
    const grain=.55+hash(x,y,k*3+2)*1.05;
    ctx.globalAlpha=clamp((.11+hash(x,y,k*3+3)*.45)*density,0,1);
    ctx.fillRect(x+Math.cos(ang)*r,y+Math.sin(ang)*r,grain,grain*.9);
   }
  }
 }else{
  ctx.beginPath();
  for(let i=0;i<=steps;i++){const t=i/steps,x=a[0]+dx*t,y=a[1]+dy*t,r=Math.max(.5,(wa+(wb-wa)*t)/2);ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,Math.PI*2);}
  ctx.fill();
 }
 ctx.restore();
}
export function canonicalPaintColor(value){
 if(typeof value!=="string")return null;
 const text=value.trim().toLowerCase();
 if(/^#[0-9a-f]{6}$/.test(text))return text;
 const m=text.match(/^hsl\(\s*(-?\d+(?:\.\d+)?)\s*[, ]\s*(\d+(?:\.\d+)?)%\s*[, ]\s*(\d+(?:\.\d+)?)%\s*\)$/);
 if(!m)return null;const h=((+m[1]%360)+360)%360,s=clamp(+m[2]/100,0,1),l=clamp(+m[3]/100,0,1);
 const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),a=l-c/2;
 const v=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];
 return "#"+v.map(n=>Math.round((n+a)*255).toString(16).padStart(2,"0")).join("");
}
export function addCustomPaint(list,color,defaults=[]){
 const n=canonicalPaintColor(color);if(!n||defaults.includes(n)||list.includes(n))return list.slice();return [...list,n];
}
