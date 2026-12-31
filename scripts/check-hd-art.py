"""Verify actual published lossless 1280 display files against original maps and ink."""
from pathlib import Path
import hashlib,base64,io,json,re
from PIL import Image
import numpy as np
from scipy import ndimage as ndi
R=Path(__file__).resolve().parent.parent
audits=json.loads((R/'assets/revised/audit.json').read_text())
hd_audits=json.loads((R/'assets/hd/audit.json').read_text())
ids={a['id'] for a in audits};by={a['id']:a for a in hd_audits}
assert len(ids)==363==len(hd_audits)==len(by) and ids==set(by)
listed=json.loads((R/'gris-hd-art.mjs').read_text().split('Object.freeze(')[1].split(');')[0]);assert ids==set(listed) and len(listed)==363
assert set(listed.values())=={p.name for p in (R/'assets/hd').glob('*.mjs')}
packed={}
for name in set(listed.values()):
 pack=json.loads((R/'assets/hd'/name).read_text().strip().removeprefix('export default ').removesuffix(';'));assert set(pack)=={id for id in listed if listed[id]==name};packed.update(pack)
assert set(packed)==ids
rev=json.loads((R/'assets/revised/manifest.json').read_text());bundles={}
for p in (R/'assets/revised').glob('*.mjs'):
 bundles[p.stem]=json.loads(p.read_text().strip().removeprefix('export default ').removesuffix(';'))
embedded={}
for f in re.findall(r'<script src="\./([^"]+data[^"]+\.js)"',(R/'index.html').read_text()):
 embedded.update(json.loads(re.sub(r'\);?$','',(R/f).read_text().split('Object.assign(globalThis.__SAEK_ASSETS,')[1].strip())))
def data(s):return base64.b64decode(s.split(',',1)[1])
def raw(p):return data(embedded[p]) if p in embedded else (R/p).read_bytes()
pairs=components=total=0;min_iou=1
for a in audits:
 id=a['id'];h=by[id];payload=data(packed[id])
 assert h['status']=='pass' and h['sha256']==hashlib.sha256(payload).hexdigest() and h['bytes']==len(payload),id
 assert b'VP8L' in payload[:64],id+' not lossless WebP'
 im=Image.open(io.BytesIO(payload));assert im.size==(1280,1280) and im.format=='WEBP',id
 orig=raw('assets/art/'+id+'-ink.png');cart=raw('assets/art/'+id+'-map.png')
 assert hashlib.sha256(orig).hexdigest()==a['inkSourceSha256'] and hashlib.sha256(cart).hexdigest()==a['mapSourceSha256'],id+' changed original'
 ink=Image.open(io.BytesIO(orig)).convert('RGBA')
 if rev.get(id,{}).get('patch'):
  b=bundles[rev[id]['bundle']][id]['boundary'];ink.alpha_composite(Image.open(io.BytesIO(data(b))).convert('RGBA'))
 inp=np.asarray(ink)[:,:,3];out=np.asarray(im.convert('RGBA'))[:,:,3];dw=np.asarray(im.convert('RGBA').resize((640,640),Image.Resampling.LANCZOS))[:,:,3]
 t=inp>112;u=dw>112;iou=np.sum(t&u)/max(1,np.sum(t|u));assert iou>=.92,id+' shape overlap '+str(iou);min_iou=min(min_iou,iou)
 x,y,s=a['box'];g,_=ndi.label(out[2*y:2*(y+s),2*x:2*(x+s)]<=120)
 for chk in a['checks']:
  (x1,y1),(x2,y2)=chk['points'];r1=g[2*(y1-y)+1,2*(x1-x)+1];r2=g[2*(y2-y)+1,2*(x2-x)+1]
  assert r1 and r2 and r1!=r2,(id,'visible boundary',chk);pairs+=1
 wo=inp[y:y+s,x:x+s]<=120;old,n=ndi.label(wo);sizes=np.bincount(old.ravel());d=ndi.distance_transform_edt(wo)
 k=[int(v) for v in np.flatnonzero(sizes>=32) if v>0];probes=ndi.maximum_position(d,labels=old,index=k) if k else []
 used=set()
 for py,px in probes:
  if d[py,px]<2.6:continue
  v=int(g[2*py+1,2*px+1]);assert v and v not in used,(id,'previously separate tappable component',px,py);used.add(v);components+=1
 total+=len(payload)
print(f'Validated 363 lossless HD files: {pairs} original audit pairs, {components} tappable components, minimum ink overlap {min_iou:.4f}, {total/1048576:.2f} MiB')
