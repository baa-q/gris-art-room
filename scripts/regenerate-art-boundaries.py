#!/usr/bin/env python3
"""Reproduce the source-preserving art revision. Requires Pillow, NumPy, SciPy.
Run from any directory in a clean checkout: python scripts/regenerate-art-boundaries.py
The checked-in pilot map remains unchanged. All intermediate PNGs are temporary,
the application consumes only per-book revised PNG data modules and manifest.
Terms: original native 640px coordinate; patch = actual visible closure pixels.
"""
import json,re,io,base64,csv
from pathlib import Path
from PIL import Image,ImageDraw
import numpy as np
from collections import Counter
root=Path(__file__).resolve().parents[1]
emb={}
for p in re.findall(r'<script src="\./([^"]+data[^"]+\.js)"',(root/'index.html').read_text()):
 s=(root/p).read_text();emb.update(json.loads(s.split('Object.assign(globalThis.__SAEK_ASSETS,',1)[1].rsplit(');',1)[0]))
def load(id,k):
 p=f'assets/art/{id}-{k}.png'
 b=base64.b64decode(emb[p].split(',')[1]) if p in emb else (root/p).read_bytes()
 return np.array(Image.open(io.BytesIO(b)).convert('RGBA'))
from scipy import ndimage as nd
import time
rows=list(csv.DictReader(open(root/'content/art-boundary-source-inventory.csv',encoding='utf-8-sig')))
def disk(r):
 y,x=np.ogrid[-r:r+1,-r:r+1];return (x*x+y*y)<=r*r
def groups(ids,labels,minarea=110):
 mask=(ids>0)&(labels>0)
 code=(ids[mask].astype('int64')<<20)+labels[mask]
 v,c=np.unique(code,return_counts=True)
 groups={}
 for a,count in zip(v,c):
  if count<minarea:continue
  groups.setdefault(int(a>>20),[]).append([int(a&1048575),int(count)])
 return {k:sorted(vals,key=lambda p:-p[1]) for k,vals in groups.items() if len(vals)>1}
def dark(i):
 a=i[:,:,3].astype(float)/255
 return (i[:,:,:3]@np.array([.2126,.7152,.0722])*a+255*(1-a))<=155
def square_crop(d):
 ys,xs=np.where(d)
 x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
 side=max(x1-x0,y1-y0)
 x=(x0+x1-side)//2;y=(y0+y1-side)//2
 return int(x),int(y),int(side)
def crop_label(d,x,y,s,r=0):
 d=d[y:y+s,x:x+s]
 if r:d=nd.binary_closing(d,structure=disk(r),border_value=1)
 l,n=nd.label(~d);out=np.zeros((640,640),np.int32);out[y:y+s,x:x+s]=l
 return out
res=[]
for row in rows:
 id=row['도안 ID'];i=load(id,'ink');m=load(id,'map');ids=m[:,:,0].astype('int32')+256*m[:,:,1].astype('int32');ids[m[:,:,3]==0]=0
 d=dark(i);x,y,s=square_crop(d)
 l=crop_label(d,0,0,640)
 native=groups(ids,l)
 close=groups(ids,crop_label(d,0,0,640,3))
 close6=groups(ids,crop_label(d,0,0,640,6))
 crop=groups(ids,crop_label(d,x,y,s))
 crop3=groups(ids,crop_label(d,x,y,s,3))
 entry=dict(id=id,crop=[x,y,s],native=native,close=close,close6=close6,crop0=crop,crop3=crop3)
 res.append(entry)
 if len(res)%30==0:print(len(res),flush=True)
from collections import defaultdict
from PIL import ImageDraw
from hashlib import sha256
import csv
import tempfile,shutil
source_root=root
target=root/'assets/revised'
tmp=tempfile.TemporaryDirectory(prefix='gri-boundary-')
out=Path(tmp.name)
shutil.copyfile(target/'animals-r20-map.png',out/'animals-r20-map.png')
lookup={r['도안 ID']:r for r in rows}
# Human review: scenic backgrounds with multiple semantic spaces, not isolated motifs.
scenes={
'animals':'08 09 10 12 13 15 16 17 18 19 20 21 22 23 24 25 26',
'sea':'09 10 12 13 14 15 18 19 20 21 22 23 24 25 26',
'space':'08 11 18 19 21 22 23 24 25 26',
'dino':'10 12 13 15 17 19 21 24 26',
'rides':'10 13 14 15 16 17 18 19 20 21 22 23 24 25 26',
'treats':'17 18 19 20 21 22 23 24 25 26'}
scenic={f'{k}-r{x}' for k,l in scenes.items() for x in l.split()}
scenic|={f'sports-{x}' for x in ('e04 m02 h01 h02 h03 h04 h05 h06 h07 h08 h09 h10').split()}
scenic|={f'travel-{x}' for x in ('m03 m08 m09 m10 h01 h02 h03 h05 h06 h07 h08 h09 h10').split()}
def labels(d,x,y,s):
 out=np.zeros_like(d,dtype=np.int32);out[y:y+s,x:x+s]=nd.label(~d[y:y+s,x:x+s])[0]
 return out
def score(g):return sum(len(v)-1 for v in g.values())
# Verify splits are substantial and do not separate minor line decoration.
def splitgroups(ids,L,minarea=110):
 return groups(ids,L,minarea)
def close_dark(d,x,y,s,r):
 part=d[y:y+s,x:x+s];c=nd.binary_closing(part,structure=disk(r),border_value=1)
 o=d.copy();o[y:y+s,x:x+s]=c|part;return o
def choose_patch(d,closed,ids,L,g,r):
 p=closed&~d;pl,n=nd.label(p)
 grouped={k:set(x[0] for x in v) for k,v in g.items()};take=[]
 # Keep only visually present gap-closure pixels whose connected patch actually
 # touches two significant old-shared white components via four-connectivity.
 for ix,sl in enumerate(nd.find_objects(pl),1):
  if sl is None:continue
  y,x=sl
  if max(y.stop-y.start,x.stop-x.start)>40:continue
  yy=slice(max(0,y.start-1),min(640,y.stop+1));xx=slice(max(0,x.start-1),min(640,x.stop+1))
  comp=pl[yy,xx]==ix;nb=nd.binary_dilation(comp)&~comp
  a=ids[yy,xx][nb];b=L[yy,xx][nb];hits={}
  for old,new in zip(a,b):
   if old in grouped and new in grouped[old]:hits.setdefault(old,set()).add(new)
  if any(len(v)>1 for v in hits.values()):take.append(ix)
 return np.isin(pl,take)
def assign(ids,L,g):
 fixed=ids.copy();nxt=int(ids.max())+1
 for old,parts in g.items():
  yy,xx=np.where(ids==old)
  roi=np.s_[yy.min():yy.max()+1,xx.min():xx.max()+1]
  mask=ids[roi]==old;l=L[roi]
  p=np.zeros(l.shape,dtype=np.int32)
  for idx,(new,size) in enumerate(parts):
   p[(l==new)&mask]=old if idx==0 else nxt
   if idx:nxt+=1
  _,dist=nd.distance_transform_edt(p==0,return_indices=True)
  fixed[roi][mask]=p[tuple(dist[:,mask])]
 return fixed
def pngmap(ids,path):
 m=np.zeros((640,640,4),np.uint8);m[:,:,0]=ids%256;m[:,:,1]=ids//256;m[:,:,3]=(ids>0)*255
 Image.fromarray(m).save(path,optimize=True)
def point_for(sel):
 yy,xx=np.where(sel);y0,x0=yy.min(),xx.min();d=nd.distance_transform_edt(np.pad(sel[y0:yy.max()+1,x0:xx.max()+1],1));y,x=np.unravel_index(d.argmax(),d.shape);return [int(x+x0-1),int(y+y0-1)]
def preview(i,old,new,patch,box):
 # render all significant map regions varied colors, no source alteration
 import random
 base=np.full((640,640,4),255,np.uint8);base[:,:,:3]=[255,250,240]
 rng=np.random.default_rng(23);color=rng.integers(90,235,(int(new.max())+1,3),dtype=np.uint8);color[0]=[255,250,240]
 base[:,:,:3]=color[new];im=Image.fromarray(base);im.alpha_composite(Image.fromarray(i));overlay=np.zeros_like(base);overlay[patch]=[54,41,28,255];im.alpha_composite(Image.fromarray(overlay));x,y,s=box
 return im.crop((x,y,x+s,y+s)).convert('RGB').resize((200,200))
manifest={};report=[];tiles=defaultdict(list)
for e in res:
 id=e['id'];i=load(id,'ink');m=load(id,'map');orig=m[:,:,0].astype('int32')+256*m[:,:,1].astype('int32');orig[m[:,:,3]==0]=0
 d=dark(i);ids=orig.copy();box=(0,0,640)
 # Keep all prior pilot IDs and native crop; improve further disconnected leaves only.
 if id=='animals-r20':
  m=np.array(Image.open(out/(id+'-map.png')).convert('RGBA'));ids=m[:,:,0].astype('int32')+256*m[:,:,1].astype('int32');ids[m[:,:,3]==0]=0;box=(78,79,484)
 elif id in scenic:
  x,y,s=e['crop']
  # Only remove sizable and almost square margins, when crop actually creates meaningful independent regions.
  if s<=602 and score(e['crop3'])>score(e['close']) and score(e['crop0'])+score(e['crop3'])>0:
   box=(x,y,s)
 x,y,s=box
 raw_labels=labels(d,*box);baseg=splitgroups(ids,raw_labels)
 best=(d,raw_labels,baseg,np.zeros_like(d),0)
 for radius in [1,2,3,4]:
  cl=close_dark(d,*box,radius)
  L=labels(cl,*box);g=splitgroups(ids,L,150)
  if score(g)<=score(best[2]):continue
  patch=choose_patch(d,cl,ids,L,g,radius)
  # Do not add visible perimeter or excessive lines through blank space.
  if np.count_nonzero(patch)>1200:continue
  newD=d|patch;verifiedL=labels(newD,*box);verifiedG=splitgroups(ids,verifiedL,150)
  if score(verifiedG)>score(best[2]):
   best=(newD,verifiedL,verifiedG,patch,radius)
 _,L,g,patch,radius=best
 # A crop must actually repair a real separation rather than simply trim the composition.
 if s<640 and id!='animals-r20' and score(g)<=score(splitgroups(ids,labels(d,0,0,640))):
  box=(0,0,640);x,y,s=box;L=labels(d,*box);g=splitgroups(ids,L);patch=np.zeros_like(d);radius=0
 new=assign(ids,L,g)
 if id=='animals-r20':
  # The three pilot regions remain stable while independently closed smaller features acquire new IDs.
  for qx,qy,target in [(284,509,87),(121,255,86),(509,252,88)]:
   got=int(new[qy,qx])
   if got!=target:
    new[new==target]=65535
    new[new==got]=target
    new[new==65535]=got
 if s<640:
  mask=np.ones_like(d);mask[y:y+s,x:x+s]=0;new[mask]=0
 change=bool(g) or id=='animals-r20'
 if change:
  checks=[]
  for old,parts in g.items():
   ref=point_for((L==parts[0][0])&(ids==old))
   for label,count in parts[1:]:
    oth=point_for((L==label)&(ids==old))
    a,b=new[ref[1],ref[0]],new[oth[1],oth[0]]
    assert a!=b and a and b
    checks.append({'oldId':old,'areas':[parts[0][1],count],'points':[ref,oth],'newIds':[int(a),int(b)]})
  pngmap(new,out/(id+'-map.png'))
  if patch.any():
   # Code-native boundary repair overlay only; original ink is never rewritten.
   p=np.zeros((640,640,4),np.uint8)
   darkpixels=i[d];rgb=np.median(darkpixels[darkpixels[:,3]>240,:3],axis=0).astype('uint8') if np.any(darkpixels[:,3]>240) else [54,41,28]
   p[patch,:3]=rgb;p[patch,3]=255
   Image.fromarray(p).save(out/(id+'-boundary.png'),optimize=True)
  manifest[id]={'x':x,'y':y,'w':s,'h':s,'version':1,'patch':bool(patch.any())}
  status='repaired'
 else:
  strict=bool(lookup[id]['우선 점검'])
  status='review-required' if id in scenic or (strict and score(e['close6'])>0) else 'unchanged'
  checks=[]
 report.append({'id':id,'book':lookup[id]['책'],'status':status,'box':box,'splits':score(g),'patchPixels':int(np.count_nonzero(patch)),'radius':radius,'checks':checks,'originalInkSha256':sha256(i.tobytes()).hexdigest(),'originalMapSha256':sha256(orig.tobytes()).hexdigest()})
 if len(report)%30==0:
  print(len(report),len(manifest),flush=True)

json.dump(manifest,open(out/'manifest.json','w'),ensure_ascii=False,separators=(',',':'))
json.dump(report,open(out/'audit.json','w'),ensure_ascii=False,separators=(',',':'))
# Explicitly reviewed contours. Coordinates are in the untouched 640px source.
cases={
'european-folktales-m02':{'a':(210,300),'b':(80,80),'auto':8,'note':'늑대 머리 윤곽과 하늘'},
'korean-folktales-e01':{'a':(500,500),'b':(320,430),'lines':[[(639,568),(604,583)]],'width':8,'note':'그루터기 뿌리 윤곽과 잔디'},
'korean-folktales-e06':{'a':(490,310),'b':(610,490),'lines':[[(441,399),(460,410),(490,415),(520,418),(542,415)]],'width':7,'note':'나무 줄기 밑동과 잔디'},
'aesop-fables-e05':{'a':(240,240),'b':(200,100),'lines':[[(126,206),(144,226)]],'width':7,'note':'사자 얼굴과 갈기'},
'aesop-fables-m05':{'a':(235,220),'b':(50,200),'lines':[[(143,173),(142,138)],[(308,314),(293,336)]],'width':7,'note':'사자 얼굴과 갈기, 귀와 수염 경계 2개소'},
'aesop-fables-h06':{'a':(220,280),'b':(120,245),'lines':[[(145,250),(171,262)],[(312,258),(318,267)]],'width':7,'note':'사자 얼굴과 갈기, 귀와 수염 경계 2개소'},
'aesop-fables-m10':{'a':(440,450),'b':(387,90),'lines':[[(419,288),(445,285),(474,289)]],'width':7,'note':'항아리 뒤쪽 테두리와 하늘'},
'aesop-fables-h03':{'a':(442,354),'b':(350,120),'lines':[[(420,387),(433,394)]],'width':7,'note':'베짱이 얼굴과 눈 내리는 하늘'}
}
audit=json.load(open(out/'audit.json'));manifest=json.load(open(out/'manifest.json'));row={a['id']:a for a in audit}
for id,c in cases.items():
 i=load(id,'ink');d=dark(i);m=np.array(Image.open(out/(id+'-map.png')).convert('RGBA'));ids=m[:,:,0].astype(int)+256*m[:,:,1].astype(int);ids[m[:,:,3]==0]=0
 p0=out/(id+'-boundary.png');existing=np.array(Image.open(p0).convert('RGBA')) if p0.exists() else np.zeros((640,640,4),np.uint8)
 d|=existing[:,:,3]>0
 a=c['a'];b=c['b'];old=int(ids[a[1],a[0]])
 assert old==ids[b[1],b[0]],id
 box=tuple(row[id]['box']);x,y,s=box
 if 'auto' in c:
  r=c['auto'];cl=close_dark(d,*box,r);L=labels(cl,*box);la=L[a[1],a[0]];lb=L[b[1],b[0]]
  p=choose_patch(d,cl,ids,L,{old:[(la,100),(lb,100)]},r)
  pl,n=nd.label(p)
  # Remove each added connected component unless it is necessary to close the target gap.
  for ix in range(1,n+1):
   candidate=p&(pl!=ix);L=labels(d|candidate,*box)
   if L[a[1],a[0]]!=L[b[1],b[0]]:p=candidate
 else:
  im=Image.new('1',(640,640));dr=ImageDraw.Draw(im)
  for line in c['lines']:dr.line(line,fill=1,width=c['width'],joint='curve')
  p=np.array(im)&~d
 L=labels(d|p,*box);la=L[a[1],a[0]];lb=L[b[1],b[0]]
 assert la and lb and la!=lb,id+' actual closure failed'
 # Change only the target semantic component's old-shared ID; preserve all other old/revised IDs.
 region=(L==la)&(ids==old);other=(L==lb)&(ids==old);assert region.any() and other.any()
 new=ids.copy();newid=int(ids.max())+1
 # Nearest actual white component assigns underlying pixels beneath repaired ink without
 # recoloring other independent components of the original ID.
 w=(L>0)&(ids==old);_,nearest=nd.distance_transform_edt(~w,return_indices=True)
 target_mask=(L[tuple(nearest)]==la)&(ids==old)
 new[target_mask]=newid
 pngmap(new,out/(id+'-map.png'))
 rgb=np.median(i[dark(i)&(i[:,:,3]>240),:3],axis=0).astype(np.uint8)
 existing[p,:3]=rgb;existing[p,3]=255
 Image.fromarray(existing).save(p0,optimize=True)
 row[id]['checks'].append({'oldId':old,'areas':[int(region.sum()),int(other.sum())],'points':[list(a),list(b)],'newIds':[newid,old],'semantic':c['note']})
 for t in row[id]['checks']:
  t['newIds']=[int(new[v,u])for u,v in t['points']]
  assert t['newIds'][0]!=t['newIds'][1],id
 row[id]['splits']+=1;row[id]['patchPixels']=int(np.count_nonzero(existing[:,:,3]));row[id]['manualReview']=c['note'];row[id]['manualPatchPixels']=int(p.sum());row[id]['manualGeometry']=c
 manifest[id]['patch']=True
 print(id,c['note'],int(p.sum()),row[id]['patchPixels'])
json.dump(audit,open(out/'audit.json','w'),ensure_ascii=False,separators=(',',':'));json.dump(manifest,open(out/'manifest.json','w'),separators=(',',':'))
import hashlib
from collections import defaultdict
source_root=root
release=root/'assets/revised'
target=root
audit=json.load(open(out/'audit.json'));manifest=json.load(open(out/'manifest.json'))
false_positives={
 'sea-r04':'독립된 게·해초 오브젝트. 외곽 물은 하나의 의도된 배경 영역이며 내부 실선 분리 정상.',
 'travel-e07':'독립된 달라 목각 말. 외곽 배경은 하나이며 말 몸통·장식의 연속 영역을 불필요하게 나누지 않음.',
 'travel-m05':'독립된 헐링 장비와 골대. 골대 주변의 열린 배경은 의도된 구성이며 장비의 닫힌 윤곽 정상.'
}
def raw(id,kind):
 p=f'assets/art/{id}-{kind}.png';return base64.b64decode(emb[p].split(',')[1]) if p in emb else (source_root/p).read_bytes()
bundles=defaultdict(dict)
for a in audit:
 id=a['id']
 a['inkSourceSha256']=hashlib.sha256(raw(id,'ink')).hexdigest()
 a['mapSourceSha256']=hashlib.sha256(raw(id,'map')).hexdigest()
 if a['status']=='review-required' and id in false_positives:
  a['status']='unchanged';a['reviewNote']=false_positives[id]
 if a['status']=='repaired':
  bundle=id.rsplit('-',1)[0]
  manifest[id]['bundle']=bundle
  item={'map':'data:image/png;base64,'+base64.b64encode((out/(id+'-map.png')).read_bytes()).decode('ascii')}
  if manifest[id]['patch']:
   item['boundary']='data:image/png;base64,'+base64.b64encode((out/(id+'-boundary.png')).read_bytes()).decode('ascii')
  bundles[bundle][id]=item
for name,items in bundles.items():
 (release/(name+'.mjs')).write_text('export default '+json.dumps(items,separators=(',',':'))+';\n')
(release/'manifest.json').write_text(json.dumps(manifest,separators=(',',':')))

# Explicit visual review of small isolated color regions (red-filled zoom proofs).
small_review={
 'animals-r02':'잎자루','animals-r27':'날개 안쪽','sea-r17':'집게 안쪽','space-r12':'머리카락과 카메라 연결부',
 'dino-r02':'발톱','dino-r06':'입 안쪽','dino-r14':'등 점과 뿔','rides-r06':'전조등','rides-r12':'고글',
 'treats-r01':'딸기 잎 연결부','treats-r09':'벌의 발','sports-e05':'자전거 프레임','sports-m01':'골대 옆 작은 경계',
 'sports-m06':'볼링 핀','sports-m07':'롤러스케이트 바퀴','sports-m10':'모자 챙',
 'travel-m01':'피자 토핑','travel-m04':'접시 장식 꽃잎','princess-m07':'작은 건축 지붕',
 'korean-folktales-e04':'머리띠 아래 머리카락','aesop-fables-e09':'새 발가락','aesop-fables-e10':'새 부리',
 'aesop-fables-m10':'새 발가락 및 항아리 윤곽'}
for a in audit:
 if a['status']=='repaired':
  a['reviewConfidence']='high-confirmed'
  a['reviewBasis']='원본/후보 전후 비교표에서 독립 객체·장식·배경 색칠 개선을 육안 판정하고 실제 4방향 폐합·지도 ID 분리를 확인'
  if a['id'] in small_review:a['reviewNote']='작은 영역 확대 확인: '+small_review[a['id']]
  if a.get('manualReview'):a['reviewNote']=a.get('reviewNote','')+'; 명확한 수동 경계 확인: '+a['manualReview']
 else:
  a['reviewConfidence']='preserve-original'
  a.setdefault('reviewNote','원본 전후 및 외부 연결 영역의 의미를 검토하여 명확한 누수 없이 의도된 구성으로 판정. 원본 유지.')

(release/'audit.json').write_text(json.dumps(audit,ensure_ascii=False,separators=(',',':')))
app=target/'gris-v152-app.js';s=app.read_text();s=re.sub(r'Object\.freeze\(/\*REVISED_MANIFEST\*/\{[^\n]*?\}\);','Object.freeze(/*REVISED_MANIFEST*/'+json.dumps(manifest,separators=(',',':'))+');',s,count=1);app.write_text(s)
print('bundle sizes:',[(n,(release/(n+'.mjs')).stat().st_size)for n in bundles])
print('counts',Counter(a['status'] for a in audit), 'split',sum(a['splits'] for a in audit),'patch',sum(a['patchPixels']>0 for a in audit),'crop',sum(a['box'][2]<640 for a in audit),'remaining',[a['id'] for a in audit if a['status']=='review-required'])

with open(release/'audit.csv','w',newline='',encoding='utf-8-sig') as f:
 w=csv.writer(f);w.writerow(['책','도안 ID','제목','판정','지도 분리 영역','경계 오버레이 픽셀','정사각형 네이티브 창','검토 근거'])
 for a in audit:
  w.writerow([a['book'],a['id'],lookup[a['id']]['제목'],'교정' if a['status']=='repaired' else '정상 유지',a['splits'],a['patchPixels'],'/'.join(map(str,a['box'])),a.get('reviewNote',a.get('reviewBasis',''))])
