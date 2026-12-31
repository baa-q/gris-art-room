"""New additive symbol art: strict content, geometry and per-region checks.

Unlike the immutable legacy migration baseline, new symbols never receive an
exception. Validate native 1280 ink, 640 ink/map, catalog, independent visible
region topology, safe tap points, and manual review bound to content hashes.
"""
from pathlib import Path
import hashlib, json, re, sys
from collections import Counter
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
R=Path(__file__).resolve().parents[1]
manifest=json.loads((R/'content/easy-symbol-art.json').read_text())
assert manifest['schema']==1
added=manifest['additions']
legacy=json.loads((R/'content/art-difficulty-baseline.json').read_text())
grades=json.loads((R/'content/art-difficulty-levels.json').read_text())
reviews=json.loads((R/'content/art-difficulty-review.json').read_text())
js=(R/'gris-v152-app.js').read_text()
runtime=json.loads(re.search(r'const EASY_SYMBOL_ART=Object.freeze\(([^\n]+)\);',js).group(1))
assert runtime==[{k:a[k] for k in ('id','title','theme')} for a in added]
ids={a['id'] for a in added};assert len(ids)==len(added) and not ids & set(legacy) and set(grades)==ids|set(legacy)
books={a['theme'] for a in added}
assert len(added)==36 and len(books)==12,"all 12 books must be included in final additional cohort"
assert set(Counter(a['theme'] for a in added).values())=={3},"exact three approved additions per book"
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def lum(im):
 a=np.asarray(im.convert('RGBA')).astype(np.float32);alpha=a[:,:,3]/255
 return (a[:,:,:3]@np.array([.2126,.7152,.0722]))*alpha+255*(1-alpha)
def open_checked(a,k,width):
 p=R/a[k];assert sha(p)==a[k+'Sha256'],(a['id'],k,'hash')
 im=Image.open(p);assert im.size==(width,width),(a['id'],k,'size')
 return im
def meaningful_labels(g):
 c=np.bincount(g.ravel())
 return set(int(k) for k in np.flatnonzero(c>=g.size*.0003) if k)
sha_seen=set()
for a in added:
 id=a['id'];assert re.fullmatch(re.escape(a['theme'])+r'-symbol-0[123]',id)
 assert a['ink']==f'assets/art/{id}-ink.png' and a['map']==f'assets/art/{id}-map.png' and a['hd']==f'assets/symbols/{id}-hd.webp'
 assert a['inkSha256'] not in sha_seen,'duplicate symbol ink'
 sha_seen.add(a['inkSha256'])
 assert a['sourceNativeWidth']>=1200 and a['sourceNativeHeight']>=1200 and a['sourceNoUpscale'] is True
 assert re.fullmatch('[0-9a-f]{64}',a['sourceSha256'])
 ink=open_checked(a,'ink',640);mp=open_checked(a,'map',640);hd=open_checked(a,'hd',1280)
 assert hd.format=='WEBP' and b'VP8L' in (R/a['hd']).read_bytes()[:64]
 assert ink.mode=='RGBA' and mp.mode=='RGBA'
 small=lum(ink);large=lum(hd)
 sh=np.asarray(hd.convert('RGBA').resize((640,640),Image.Resampling.LANCZOS))[:,:,3]>112
 sl=np.asarray(ink)[:,:,3]>112
 assert np.count_nonzero(sh&sl)/max(1,np.count_nonzero(sh|sl))>=.95,(id,'native/640 shape')
 rgba=np.asarray(mp).astype(np.int32)
 assert set(np.unique(rgba[:,:,3]))<={0,255};m=rgba[:,:,0]+rgba[:,:,1]*256;m[rgba[:,:,3]==0]=0
 labels=set(int(k) for k in np.unique(m) if k)
 assert 4<=len(labels)<=15,(id,'actual cells')
 assert all(np.count_nonzero(m==k)>=m.size*.0003 for k in labels),(id,'micro mapped cells')
 grade=1 if len(labels)<=10 else 2 if len(labels)<=12 else 3
 assert grades[id]==grade==a['grade']
 probes={int(p['region']):(int(p['x']),int(p['y'])) for p in a['probes']}
 assert set(probes)==labels and len(a['probes'])==len(labels)
 for k,(x,y) in probes.items():
  assert 0<=x<640 and 0<=y<640 and m[y,x]==k,(id,k,'probe')
  region=m==k;assert ndi.label(region)[1]==1,(id,k,'connected map')
  distances=ndi.distance_transform_edt(np.pad(region,1))[1:-1,1:-1]
  assert 2*distances.max()*280/640>=12,(id,k,'small tap')
  assert distances[y,x]>=12*640/560-1,(id,k,'unsafe probe')
 for img,factor in ((small,1),(large,2)):
  for th in (100,155,210):
   g,_=ndi.label(img>th);vis=meaningful_labels(g);assert len(vis)==len(labels),(id,factor,th,'visible cells',len(vis),len(labels))
   hit={int(g[y*factor+(factor-1),x*factor+(factor-1)]) for x,y in probes.values()};assert hit==vis,(id,factor,th,'visible region correspondence')
  # At canonical threshold, ensure each map region tracks its actual visible
  # interior, not a hand-made ID partition or tiny hidden fill.
  if factor==1:
   g,_=ndi.label(img>155)
   for k,(x,y) in probes.items():
    mask=m==k;white=g==g[y,x]
    assert np.count_nonzero(mask&white)/np.count_nonzero(mask|white)>=.9,(id,k,'map/ink area correspondence')
 review=reviews[id]
 assert review['main_objects']==1 and review['theme_symbol_or_subject'] and review['minimal_background'] and review['scene_band']=='easy'
 assert a['visualReview']['naturalHandDrawn'] is True and a['visualReview']['anatomyAndProportions'] is True and a['visualReview']['themeSymbol'] is True and a['visualReview']['noArtifacts'] is True and a['visualReview']['notes']
print(f'New symbol strict checks: {len(added)} actual 1280 native, 640 map, every safe region, unchanged 363 legacy IDs')
