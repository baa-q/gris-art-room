// View-only geometry: percentages of the fixed, square paper. Never changes
// source image size, map IDs, 640px paint coordinates, or saved operations.
export const BASE_ZOOM=Object.freeze({scale:1,x:0,y:0});
export const MAX_ZOOM=4;
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
export function clampZoom(scale,x,y){
 scale=clamp(scale,1,MAX_ZOOM);
 if(scale<1.002)return {...BASE_ZOOM};
 return {scale,x:clamp(x,1-scale,0),y:clamp(y,1-scale,0)};
}
function midpoint(a,b){return {x:(a.x+b.x)/2,y:(a.y+b.y)/2};}
function distance(a,b){return Math.hypot(a.x-b.x,a.y-b.y);}
export function startPinch(state,a,b){
 const mid=midpoint(a,b);
 return {state:{...state},mid,distance:Math.max(distance(a,b),.005)};
}
export function movePinch(start,a,b){
 const mid=midpoint(a,b),scale=clamp(start.state.scale*distance(a,b)/start.distance,1,MAX_ZOOM);
 const ratio=scale/start.state.scale;
 // The point under the initial midpoint tracks the current midpoint.
 return clampZoom(scale,mid.x-(start.mid.x-start.state.x)*ratio,mid.y-(start.mid.y-start.state.y)*ratio);
}
export function attachPaintZoom({element,board,layer,reset,ready,paint}){
 let state={...BASE_ZOOM},touches=new Map(),gesture=false,anchor=null,pair=[];
 const update=next=>{
  state=next;
  layer.style.transform=state.scale===1?'none':`translate(${state.x*100}%,${state.y*100}%) scale(${state.scale})`;
  board.dataset.zoom=String(state.scale);
  reset.hidden=state.scale===1;
 };
 const point=e=>({x:e.clientX,y:e.clientY});
 const normalize=p=>{const r=board.getBoundingClientRect();return {x:(p.x-r.left)/Math.max(1,r.width),y:(p.y-r.top)/Math.max(1,r.height)};};
 const reanchor=()=>{
  pair=[...touches.keys()].slice(0,2);
  anchor=pair.length===2?startPinch(state,normalize(touches.get(pair[0])),normalize(touches.get(pair[1]))):null;
 };
 function down(ev){
  if(!ready()||ev.button!==0)return;
  if(ev.pointerType!=='touch'){
   if(!touches.size)paint.down(ev);
   return;
  }
  touches.set(ev.pointerId,point(ev));
  // Capturing both contacts keeps a pinch movable at a paper boundary.
  element.setPointerCapture(ev.pointerId);
  if(touches.size>=2){
   if(!gesture){gesture=true;paint.cancel();reanchor();}
   else if(!anchor)reanchor();
   ev.preventDefault();
  }else if(!gesture)paint.down(ev);
 }
 function move(ev){
  if(ev.pointerType!=='touch'){
   if(!touches.size)paint.move(ev);
   return;
  }
  if(!touches.has(ev.pointerId))return;
  touches.set(ev.pointerId,point(ev));
  if(gesture){
   if(anchor&&pair.includes(ev.pointerId))update(movePinch(anchor,normalize(touches.get(pair[0])),normalize(touches.get(pair[1]))));
   ev.preventDefault();
  }else paint.move(ev);
 }
 function end(ev,canceled=false){
  if(ev.pointerType!=='touch'){
   if(!touches.size)(canceled?paint.cancel:paint.up)(ev);
   return;
  }
  if(!touches.has(ev.pointerId))return;
  const wasGesture=gesture;
  if(!wasGesture)(canceled?paint.cancel:paint.up)(ev);
  touches.delete(ev.pointerId);
  // No painting resumes with a leftover finger after a pinch. Only when
  // all contacts lift can a new one-finger action begin.
  if(!touches.size){gesture=false;anchor=null;pair=[];}
  else if(wasGesture&&pair.includes(ev.pointerId))reanchor();
 }
 element.addEventListener('pointerdown',down);
 element.addEventListener('pointermove',move);
 element.addEventListener('pointerup',e=>end(e));
 element.addEventListener('pointercancel',e=>end(e,true));
 element.addEventListener('lostpointercapture',e=>end(e,true));
 update(state);
 return {
  reset(){if(touches.size)return;paint.cancel();update({...BASE_ZOOM});},
  cancelPaint(){paint.cancel();if(touches.size){gesture=true;reanchor();}},
 };
}
