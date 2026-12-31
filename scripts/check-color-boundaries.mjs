import assert from 'node:assert/strict';
import {inflateSync} from 'node:zlib';
const N=640;
const SIGNATURE='89504e470d0a1a0a';
const bad=msg=>{throw new Error(msg)};
export function readPNG(buf){
 if(buf.subarray(0,8).toString('hex')!==SIGNATURE)bad('PNG가 아닙니다');
 const w=buf.readUInt32BE(16),h=buf.readUInt32BE(20),color=buf[25];
 const channels=({0:1,2:3,3:1,4:2,6:4})[color];
 if(w!==N||h!==N||buf[24]!==8||!channels||buf[28]!==0)bad('도안·색칠 지도는 640×640, 8bit, 비인터레이스 PNG여야 합니다');
 const parts=[];let palette=null,transparency=null;
 for(let i=8;i+12<=buf.length;){
  const n=buf.readUInt32BE(i),name=buf.toString('ascii',i+4,i+8);
  if(i+12+n>buf.length)bad('잘린 PNG');
  if(name==='IDAT')parts.push(buf.subarray(i+8,i+8+n));
  if(name==='PLTE')palette=buf.subarray(i+8,i+8+n);
  if(name==='tRNS')transparency=buf.subarray(i+8,i+8+n);
  i+=12+n;
 }
 const stride=w*channels,raw=inflateSync(Buffer.concat(parts),{maxOutputLength:(stride+1)*h});
 if(raw.length!==(stride+1)*h)bad('잘못된 PNG 행 크기');
 const px=new Uint8Array(w*h*channels);
 for(let y=0;y<h;y++){
  const f=raw[y*(stride+1)];if(f>4)bad('PNG 필터 오류');
  for(let j=0;j<stride;j++){
   const i=y*stride+j,a=j>=channels?px[i-channels]:0,b=y?px[i-stride]:0,c=y&&j>=channels?px[i-stride-channels]:0,p=a+b-c;
   let k=0;
   if(f===1)k=a;else if(f===2)k=b;else if(f===3)k=(a+b)>>1;
   else if(f===4)k=Math.abs(p-a)<=Math.abs(p-b)&&Math.abs(p-a)<=Math.abs(p-c)?a:Math.abs(p-b)<=Math.abs(p-c)?b:c;
   px[i]=(raw[y*(stride+1)+1+j]+k)&255;
  }
 }
 if(color===3){
  if(!palette||palette.length%3)bad('PNG 색상표 오류');
  const rgba=new Uint8Array(w*h*4);
  for(let i=0;i<px.length;i++){
   const n=px[i];if(n*3+2>=palette.length)bad('PNG 색상표 인덱스 오류');
   rgba[i*4]=palette[n*3];rgba[i*4+1]=palette[n*3+1];rgba[i*4+2]=palette[n*3+2];rgba[i*4+3]=transparency?.[n]??255;
  }
  return {color:6,channels:4,px:rgba};
 }
 return {color,channels,px};
}
export function reaches(white,from,to,w){
 const seen=new Uint8Array(white.length),q=new Int32Array(white.length); let head=0,tail=0;
 q[tail++]=from;seen[from]=1;
 while(head<tail){
  const p=q[head++];if(p===to)return true;
  const left=p%w?p-1:-1,right=p%w<w-1?p+1:-1;
  for(const k of [left,right,p-w,p+w])if(k>=0&&k<white.length&&white[k]&&!seen[k]){seen[k]=1;q[tail++]=k;}
 }
 return false;
}
function verifyPair(white,ids,a,b,w,kind){
 if(!ids[a]||!ids[b])bad(kind+': 선택 지점 중 하나가 색칠할 수 없는 영역입니다');
 if(ids[a]===ids[b])bad(kind+': 실제 색칠 지도가 두 곳을 같은 색칠 영역으로 읽습니다');
 if(!white[a]||!white[b])bad(kind+': 선택 지점이 흰색 영역 안에 있지 않습니다');
 if(reaches(white,a,b,w))bad(kind+': 그림의 선 또는 끝이 열려 두 곳이 이어집니다');
}
const point=(p)=>{
 if(!Array.isArray(p)||p.length!==2||p.some(x=>typeof x!=='number'||!Number.isFinite(x)||x<0||x>=1))bad('검사 좌표는 0 이상 1 미만의 [x, y] 두 값이어야 합니다');
 return Math.floor(p[1]*N)*N+Math.floor(p[0]*N);
};
export function verifyColorBoundaries(inkBuf,mapBuf,checks){
 if(!Array.isArray(checks)||checks.length===0)bad('도안마다 고른 색이 새지 않아야 할 구역을 한 쌍 이상 지정하세요');
 const ink=readPNG(inkBuf),map=readPNG(mapBuf);
 if(map.color!==2&&map.color!==6)bad('색칠 지도는 RGB 또는 RGBA 이어야 합니다');
 const white=new Uint8Array(N*N),ids=new Uint16Array(N*N);
 for(let i=0;i<ids.length;i++){
  const k=i*ink.channels,m=i*map.channels;
  const alpha=ink.color===4||ink.color===6?ink.px[k+ink.channels-1]/255:1;
  const shade=ink.color===0||ink.color===4?ink.px[k]:.2126*ink.px[k]+.7152*ink.px[k+1]+.0722*ink.px[k+2];
  white[i]=(shade*alpha+255*(1-alpha))>155;
  const ma=map.color===6?map.px[m+3]:255;
  if(ma!==0&&ma!==255)bad('색칠 지도 픽셀이 불투명 또는 완전 투명이 아닙니다');
  ids[i]=ma===255?map.px[m]+256*map.px[m+1]:0;
 }
 for(const c of checks){
  if(!c?.kind||!Array.isArray(c.points)||c.points.length!==2)bad('검사 종류와 영역 안의 좌표 두 개를 지정하세요');
  verifyPair(white,ids,point(c.points[0]),point(c.points[1]),N,c.kind);
 }
}
export function testColorBoundaries(){
 const ids=Uint16Array.of(1,0,2,1,0,2,1,0,2);
 const closed=Uint8Array.of(1,0,1,1,0,1,1,0,1);
 const leak=Uint8Array.of(1,0,1,1,1,1,1,0,1);
 const shared=Uint16Array.of(1,0,1,1,0,1,1,0,1);
 assert.doesNotThrow(()=>verifyPair(closed,ids,3,5,3,'하늘/땅'));
 assert.throws(()=>verifyPair(closed,shared,3,5,3,'도로/흙'),/같은 색칠 영역/);
 assert.throws(()=>verifyPair(leak,ids,3,5,3,'킥판/물'),/선 또는 끝이 열려/);
 assert.throws(()=>verifyPair(closed,ids,4,5,3,'테두리'),/색칠할 수 없는/);
 console.log('경계 검사 자가 테스트: 닫힌 선 통과, 연 선·같은 지도 ID·선 위 좌표 거부');
}
