"""1280 display-only artwork; retain original 640 ink/maps and saved coordinates.
Uses verified archive masters where available or deterministic subpixel contour
reconstruction from the reviewed public ink. Never labels a contour render as
a recovered native master. A rejected page is not published.
"""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import argparse,base64,collections,contourpy,csv,hashlib,io,json,os,re,subprocess,tempfile,zipfile
from PIL import Image
import numpy as np
from scipy import ndimage as ndi
from scipy.interpolate import splprep,splev
ROOT=Path(__file__).resolve().parent.parent
parser=argparse.ArgumentParser();parser.add_argument('--source-dir',type=Path,default=ROOT.parent);parser.add_argument('--out',type=Path,required=True);parser.add_argument('--book');parser.add_argument('--jobs',type=int,default=6);parser.add_argument('--ids',nargs='*');args=parser.parse_args()
N=640; HD=1280; ext=args.out;ext.mkdir(parents=True,exist_ok=True)
def data(v):return base64.b64decode(v.split(',',1)[1])
embedded={}
for f in re.findall(r'<script src="\./([^"]+data[^"]+\.js)"',(ROOT/'index.html').read_text()):
 embedded.update(json.loads(re.sub(r'\);?$','',(ROOT/f).read_text().split('Object.assign(globalThis.__SAEK_ASSETS,')[1].strip())))
def image(path):
 return Image.open(io.BytesIO(data(embedded[path])) if path in embedded else ROOT/path).convert('RGBA')
audit=json.loads((ROOT/'assets/revised/audit.json').read_text());manifest=json.loads((ROOT/'assets/revised/manifest.json').read_text());bundles={}
for f in (ROOT/'assets/revised').glob('*.mjs'):
 bundles[f.stem]=json.loads(f.read_text().strip().removeprefix('export default ').removesuffix(';'))
master_meta=json.loads(zipfile.ZipFile(ROOT/'source.zip').read('tests/reviewed-raster.json'))
archives=[zipfile.ZipFile(p) for p in args.source_dir.glob('색7놀2-도안검토-원본*.zip')]
masters={}
for id,row in master_meta.items():
 path=row['theme']+'/'+row['file'];z=next((a for a in archives if path in a.namelist()),None)
 if not z:continue
 raw=z.read(path)
 if hashlib.sha256(raw).hexdigest()!=row['source']:continue
 im=Image.open(io.BytesIO(raw));w,h=im.size
 if w==h and w>N:masters[id]=(raw,w,'verified_archive_master',row['source'])
travel=args.source_dir/'그리네그림방_세계문화여행_개별PNG_30장.zip'
if travel.exists():
 with zipfile.ZipFile(travel) as z:
  for path in z.namelist():
   m=re.match(r'(0[123])_[^/]+/(\d\d)_.*\.png$',path)
   if not m:continue
   id='travel-'+{'01':'e','02':'m','03':'h'}[m[1]]+m[2]
   raw=z.read(path);im=Image.open(io.BytesIO(raw));w,h=im.size
   new=np.asarray(im.convert('L').resize((N,N),Image.Resampling.LANCZOS))<153
   old=np.asarray(image('assets/art/'+id+'-ink.png'))[:,:,3]>112
   iou=np.sum(old&new)/np.sum(old|new)
   if w==h and w>N and iou>=.97:masters[id]=(raw,w,'verified_travel_shape',hashlib.sha256(raw).hexdigest())
print('Higher-resolution candidate masters',len(masters),flush=True)
def rawalpha(im):
 # Original reviewed importer's conversion (same dark-brown ink).
 grey=np.asarray(im.convert('L'),dtype=np.float32);a=np.rint(np.clip((247-grey)/(247-40),0,1)*63).astype(np.uint8)
 a=np.where((grey>153)&(a>=28),27,a);return np.rint(a.astype(float)*255/63).astype(np.uint8)
def alpha_image(a):
 im=Image.new('RGBA',(a.shape[1],a.shape[0]),(53,40,27,255));im.putalpha(Image.fromarray(a.astype(np.uint8)));return im
def render_path(alpha,threshold,smooth,folder):
 n=alpha.shape[0]
 vec=contourpy.contour_generator(x=np.arange(-.5,n+1.5),y=np.arange(-.5,n+1.5),z=np.pad(alpha.astype(float),1),fill_type='OuterOffset')
 ps,offsets=vec.filled(threshold,256);paths=[];scale=N/n
 for p,off in zip(ps,offsets):
  for i in range(len(off)-1):
   q=p[off[i]:off[i+1]]
   if smooth and len(q)>7:
    try:
     tck,u=splprep([q[:,0],q[:,1]],s=smooth*len(q),per=True)
     q=np.column_stack(splev(np.linspace(0,1,max(12,len(q)*2)),tck))
    except (ValueError,TypeError):pass
   paths.append('M'+' L'.join(f'{x*scale:.3f},{y*scale:.3f}' for x,y in q)+'Z')
 svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="1280" height="1280"><path fill="#35281b" fill-rule="evenodd" d="'+' '.join(paths)+'"/></svg>'
 s=Path(folder)/'trace.svg';p=Path(folder)/'trace.png';s.write_text(svg)
 subprocess.run(['inkscape',str(s),'--export-filename='+str(p),'--export-width=1280'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
 return Image.open(p).convert('RGBA')
def assess(hd,orig,a):
 arr=np.asarray(hd)[:,:,3];down=np.asarray(hd.resize((N,N),Image.Resampling.LANCZOS))[:,:,3]
 old=orig>112;new=down>112;union=(old|new).sum();iou=(old&new).sum()/max(1,union)
 # Ensure overall ink stays within one logical pixel, except subpixel antialias.
 def bb(mask):
  yy,xx=np.nonzero(mask);return np.array([xx.min(),yy.min(),xx.max(),yy.max()])
 bbox_delta=abs(bb(old)-bb(new)).max()
 x,y,side=a['box']
 # Audit checks use native square crop and visible white regions at actual ink threshold.
 w=arr[2*y:2*(y+side),2*x:2*(x+side)]<=120;regions,_=ndi.label(w)
 bad=[]
 for c in a.get('checks',[]):
  (x1,y1),(x2,y2)=c['points'];i1,j1=2*(y1-y)+1,2*(x1-x)+1;i2,j2=2*(y2-y)+1,2*(x2-x)+1
  if not (0<=i1<w.shape[0] and 0<=j1<w.shape[1] and 0<=i2<w.shape[0] and 0<=j2<w.shape[1]):bad.append(c['points']);continue
  r1,r2=regions[i1,j1],regions[i2,j2]
  if not r1 or not r2 or r1==r2:bad.append(c['points'])
 # Compare every substantial previously disconnected white component: one maximum
 # clearance point per component. This is stronger than only the stored pairs.
 wo=orig[y:y+side,x:x+side]<=120;oldregions,n=ndi.label(wo);sizes=np.bincount(oldregions.ravel())
 dist=ndi.distance_transform_edt(wo)
 probes=ndi.maximum_position(dist,labels=oldregions,index=[int(k) for k in np.flatnonzero(sizes>=32) if k>0]) if n else []
 # Tiny hairline voids in strokes are not independently tappable regions.
 # The existing catalog's reviewed safe_spots threshold is 2.6 original pixels.
 probes=[(py,px) for py,px in probes if dist[py,px]>=2.6]
 seen=set();merged=0;invalid=0
 for py,px in probes:
  nr=int(regions[2*py+1,2*px+1])
  if not nr:invalid+=1
  elif nr in seen:merged+=1
  seen.add(nr)
 return {'iou':round(float(iou),5),'bbox_delta':int(bbox_delta),'audit_pairs':len(a.get('checks',[])),'pair_fail':len(bad),'component_probes':len(probes),'component_merge':merged,'component_invalid':invalid,'bad_points':bad[:5]}
def ok(q):return q['iou']>=.92 and q['bbox_delta']<=2 and not(q['pair_fail'] or q['component_merge'] or q['component_invalid'])
def repair_original_contacts(hd,orig,a,radius,source_threshold=120):
 # Candidate contour smoothing may open an original narrow contact by less
 # than a source pixel. Reinstate ONLY old ink at shared-component contacts.
 # Never invent ink in old white pixels or change the region map.
 x,y,side=a['box'];high=np.asarray(hd).copy();alpha=high[2*y:2*(y+side),2*x:2*(x+side),3]
 old=orig[y:y+side,x:x+side];lo,n=ndi.label(old<=source_threshold);hi,_=ndi.label(alpha<=120)
 sizes=np.bincount(lo.ravel());dist=ndi.distance_transform_edt(old<=source_threshold)
 keys=[int(k) for k in np.flatnonzero(sizes>=32) if k>0]
 pts=ndi.maximum_position(dist,labels=lo,index=keys) if keys else []
 groups=collections.defaultdict(set)
 for k,(py,px) in zip(keys,pts):
  if dist[py,px]>=2.6 and hi[2*py+1,2*px+1]:groups[int(hi[2*py+1,2*px+1])].add(k)
 for c in a.get('checks',[]):
  (x1,y1),(x2,y2)=c['points'];p1=(y1-y,x1-x);p2=(y2-y,x2-x)
  if all(0<=q<side for q in (*p1,*p2)):
   k1,k2=int(lo[p1]),int(lo[p2]);h1,h2=int(hi[2*p1[0]+1,2*p1[1]+1]),int(hi[2*p2[0]+1,2*p2[1]+1])
   if k1 and k2 and k1!=k2 and h1 and h1==h2:groups[h1].update((k1,k2))
 count=0
 for h,ks in groups.items():
  if len(ks)<2:continue
  overlap=np.zeros(lo.shape,dtype=np.uint16)
  for k in ks:overlap+=ndi.binary_dilation(lo==k,iterations=radius)
  # Restrict repair to the narrow shared wall and only within the newly merged region.
  allowed=np.repeat(np.repeat((overlap>=2)&(old>source_threshold),2,0),2,1)&(hi==h)&(alpha<=120)
  count+=int(allowed.sum());alpha[allowed]=np.maximum(alpha[allowed],192)
 if not count or count>HD*HD*.003:return None,0
 return Image.fromarray(high,'RGBA'),count


def work(a):
 id=a['id'];orig=image('assets/art/'+id+'-ink.png');patch=None
 rev=manifest.get(id)
 if rev and rev.get('patch'):
  patch=Image.open(io.BytesIO(data(bundles[rev['bundle']][id]['boundary']))).convert('RGBA');orig.alpha_composite(patch)
 orig_a=np.asarray(orig)[:,:,3]
 attempts=[]
 with tempfile.TemporaryDirectory(prefix='gris-hd-') as tmp:
  master=masters.get(id)
  if master:
   raw,res, provenance, sha=master;im=Image.open(io.BytesIO(raw)).convert('RGBA');white=Image.new('RGBA',im.size,'white');white.alpha_composite(im);ga=rawalpha(white)
   if res>=1200:
    hd=alpha_image(rawalpha(white.resize((HD,HD),Image.Resampling.LANCZOS)))
   else:
    hd=render_path(ga,112,.02,tmp)
   if patch:hd.alpha_composite(patch.resize((HD,HD),Image.Resampling.LANCZOS))
   q=assess(hd,orig_a,a);attempts.append((q,hd,provenance,res,sha,112))
  for threshold,smooth in [(112,.02),(120,.02),(128,.02),(136,.02),(112,0),(104,.02),(96,.02),(88,.01)]:
   if attempts and ok(attempts[-1][0]):break
   hd=render_path(orig_a,threshold,smooth,tmp);q=assess(hd,orig_a,a);attempts.append((q,hd,'reconstructed_reviewed_640',640,'',threshold))
  # Prefer first passing attempt; no inference that a rejected page is safe.
  result=next((v for v in attempts if ok(v[0])),None)
  if not result:
   result=min(attempts,key=lambda v:(v[0]['pair_fail'],v[0]['component_merge']+v[0]['component_invalid'],v[0]['bbox_delta']>2,-v[0]['iou']))
  q,hd,method,res,sha,threshold=result
  contact_pixels=0
  if not ok(q):
   # Try restoring original close contacts in the few best geometry candidates.
   # Prioritize shape fidelity; no new ink outside the original wall.
   choices=sorted((v for v in attempts if v[0]['iou']>=.92 and v[0]['bbox_delta']<=2 and not v[0]['component_invalid']),key=lambda v:(v[0]['pair_fail'],v[0]['component_merge'],-v[0]['iou']))
   for cand,img,provenance,px,digest,thr in choices[:4]:
    for radius,source_threshold in [(r,t) for t in (120,115,112,108,104) for r in (1,2,3,4,5)]:
     fixed,n=repair_original_contacts(img,orig_a,a,radius,source_threshold)
     if fixed is None:continue
     probe=assess(fixed,orig_a,a)
     if ok(probe):
      q,hd,method,res,sha,threshold,contact_pixels=probe,fixed,provenance,px,digest,thr,n;break
    if ok(q):break
  accepted=ok(q);name=id+'.webp'
  if accepted:
   hd.save(ext/name,'WEBP',lossless=True,method=4)
   size=(ext/name).stat().st_size
  else:
   size=0
   (ext/'review').mkdir(exist_ok=True)
   hd.save(ext/'review'/name,'WEBP',lossless=True,method=4)
  row={'id':id,'book':a['book'],'status':'pass' if accepted else 'review','method':method,'source_px':res,'source_sha256':sha,'threshold':threshold,'bytes':size,'original_contact_pixels':contact_pixels,**q}
  return row
orders=[a for a in audit if (not args.ids or a['id'] in args.ids) and (not args.book or a['book']==args.book or a['id'].startswith(args.book+'-'))]
res=[]
with ThreadPoolExecutor(max_workers=args.jobs) as pool:
 for k,r in enumerate(pool.map(work,orders),1):
  res.append(r)
  if k%10==0 or k==len(orders):print(k,'/',len(orders),'pass',sum(x['status']=='pass' for x in res),flush=True)
  (ext/'audit.json').write_text(json.dumps(res,ensure_ascii=False,indent=1))
with (ext/'audit.csv').open('w',encoding='utf-8-sig',newline='') as f:
 writer=csv.DictWriter(f,fieldnames=list(res[0]));writer.writeheader();writer.writerows(res)
print('DONE',len(res),'pass',sum(x['status']=='pass' for x in res),'methods',collections.Counter(x['method'] for x in res if x['status']=='pass'),'size MiB',sum(x['bytes'] for x in res)/1048576,flush=True)
