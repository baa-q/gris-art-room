"""Pack verified 1280 display ink into lazy book-specific modules."""
from pathlib import Path
import argparse,base64,hashlib,json,collections
p=argparse.ArgumentParser();p.add_argument('dirs',nargs='+',type=Path);a=p.parse_args()
root=Path(__file__).resolve().parent.parent;out=root/'assets/hd';out.mkdir(exist_ok=True)
rows={}
for d in a.dirs:
 for r in json.loads((d/'audit.json').read_text()):
  if r['status']=='pass': rows[r['id']]=(r,d/(r['id']+'.webp'))
assert len(rows)==363,len(rows)
books=collections.defaultdict(list)
for id,(r,f) in rows.items():books[r['book']].append((id,r,f))
manifest={};audit=[]
for book,entries in books.items():
 pack={};packsize=0;part=1;slug=entries[0][0].split('-')[0]
 def flush():
  global part,pack,packsize
  if not pack:return
  name=f'{slug}-{part}.mjs'
  (out/name).write_text('export default '+json.dumps(pack,separators=(',',':'))+';\n')
  manifest.update({id:name for id in pack});part+=1;pack={};packsize=0
 for id,r,f in entries:
  raw=f.read_bytes();r={**r,'sha256':hashlib.sha256(raw).hexdigest()};audit.append(r)
  src='data:image/webp;base64,'+base64.b64encode(raw).decode()
  if packsize+len(src)>850000:flush()
  pack[id]=src;packsize+=len(src)
 flush()
(out/'audit.json').write_text(json.dumps(audit,ensure_ascii=False,separators=(',',':')))
(root/'gris-hd-art.mjs').write_text('// Lazy, book-local 1280 display packs. Original 640 paint geometry remains authoritative.\nexport const HD_ART_PACKS=Object.freeze('+json.dumps(manifest,separators=(',',':'))+');\n')
print(len(manifest),'pages;',len(set(manifest.values())),'packs;',sum(r['bytes'] for r in audit)/2**20,'MiB WebP')
