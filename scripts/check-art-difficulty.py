#!/usr/bin/env python3
"""Measure actual paintable regions for all published pages, without redrawing art.

Default CI mode rejects new/changed nonconforming artwork; existing immutable
exceptions are reported, not passed as compliant. --strict is the full release
readiness gate. --write-baseline is a migration-only command, never run in CI.
"""
from __future__ import annotations
import argparse, base64, csv, hashlib, io, json, re, subprocess, sys
from collections import Counter, defaultdict
from pathlib import Path
from PIL import Image
import numpy as np
from scipy import ndimage as ndi

ROOT=Path(__file__).resolve().parents[1]
LEVELS=('easy','medium','hard')
BANDS={'easy':(1,15),'medium':(16,25),'hard':(26,40)}
STEPS=((1,10),(11,12),(13,15),(16,18),(19,22),(23,25),(26,30),(31,36),(37,40))
BOARD_CSS=280
MIN_AREA_FRACTION=.0003
SMALL_CSS=12
CRITICAL_CSS=8

def parse_catalog(root:Path):
    # Execute only the app's catalog declarations, not browser or storage code.
    # Match the same publication filter as readerPages; unapproved EXTRA entries
    # are intentionally excluded. Fail if source structure changes.
    js=r"""
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=process.argv[1],s=fs.readFileSync(path.join(root,'gris-v152-app.js'),'utf8');
const release=fs.readFileSync(path.join(root,'book-release.js'),'utf8').replace(/export /g,'');
function section(a,b){let x=s.indexOf(a),y=s.indexOf(b,x);if(x<0||y<=x)throw Error('Missing catalog source '+a);return s.slice(x,y);}
if(!s.includes('p.approved!==false&&p.level===level'))throw Error('Reader publication filter changed; update difficulty harness.');
const catalog=vm.runInNewContext(release+'\n'+section('const EXTRA=','const asset=')+'\n'+section('const LEVELS=','const PAGES=')+'\nTHEMES',{}, {timeout:1000});
console.log(JSON.stringify(catalog.map(t=>({id:t.id,name:t.name,pages:t.pages.filter(p=>p.approved!==false)}))));
"""
    return json.loads(subprocess.check_output(['node','-e',js,str(root)],text=True))

def read_data(url):return base64.b64decode(url.split(',',1)[1],validate=True)
def rgba(raw):
    im=Image.open(io.BytesIO(raw)).convert('RGBA')
    if im.size!=(640,640):raise ValueError(f'Expected native 640px square, got {im.size}')
    return np.asarray(im)
def hash_parts(*parts):
    h=hashlib.sha256()
    for p in parts:
        h.update(len(p).to_bytes(8,'big'));h.update(p)
    return h.hexdigest()
def measure(ids):
    if ids.ndim!=2 or ids.shape[0]!=ids.shape[1] or ids.shape[0]==0:
        raise ValueError('Map must be a nonempty square')
    side=ids.shape[0]
    counts=np.bincount(ids.ravel())
    all_ids=np.flatnonzero(counts[1:])+1
    substantial=[int(k) for k in all_ids if counts[k]>=side*side*MIN_AREA_FRACTION]
    boxes=ndi.find_objects(ids)
    tiny=[];critical=[];diameters=[]
    for k in substantial:
        region=ids[boxes[k-1]]==k
        d=float(2*ndi.distance_transform_edt(np.pad(region,1)).max()*BOARD_CSS/side)
        diameters.append(d)
        if d<SMALL_CSS:tiny.append(k)
        if d<CRITICAL_CSS:critical.append(k)
    n=len(substantial)
    step=next((i for i,(lo,hi) in enumerate(STEPS,1) if lo<=n<=hi),None)
    return dict(raw_cells=int(len(all_ids)),cells=n,micro_cells=int(len(all_ids)-n),
                small_cells=len(tiny),critical_cells=len(critical),
                min_target_css=round(min(diameters,default=0),2),
                small_region_ids=tiny,critical_region_ids=critical,step=step)

def classify(page,m):
    lo,hi=BANDS[page['level']]
    reasons=[]
    if m['cells']<lo:reasons.append('below_band')
    if m['cells']>hi:reasons.append('above_band')
    # Every small meaningful target is reported. Easy art should not require
    # precision assistance; other bands can retain reviewed small details.
    # The 8/12 px figures are project QA thresholds, not accessibility claims.
    if page['level']=='easy' and m['small_cells']:reasons.append('easy_small_targets')
    if m['critical_cells']:reasons.append('critical_targets')
    return reasons

def measure_all(root):
    cats=parse_catalog(root)
    pages=[dict(p,book=t['name']) for t in cats for p in t['pages']]
    ids=[p['id'] for p in pages]
    if len(ids)!=len(set(ids)):raise ValueError('Duplicate published page ID')
    # Validate current book quota. A new approved book or changed count must
    # intentionally update this release policy rather than silently disappear.
    for t in cats:
        expected=11 if t['id']=='animals' else 10
        c=Counter(p['level'] for p in t['pages'])
        if c!={l:expected for l in LEVELS}:raise ValueError(f'Book level count differs: {t["id"]}: {c}')
    embedded={}
    for f in re.findall(r'<script src="\./([^"]+data[^"]+\.js)"',(root/'index.html').read_text()):
        embedded.update(json.loads((root/f).read_text().split('Object.assign(globalThis.__SAEK_ASSETS,',1)[1].rsplit(');',1)[0]))
    def raw(path):return read_data(embedded[path]) if path in embedded else (root/path).read_bytes()
    revision=json.loads((root/'assets/revised/manifest.json').read_text())
    source=(root/'gris-v152-app.js').read_text()
    inline=re.search(r'/\*REVISED_MANIFEST\*/(\{[^\n]+\})\);',source)
    if not inline or json.loads(inline.group(1))!=revision:raise ValueError('Runtime/source revision manifest mismatch')
    bundles={}
    for name in {r['bundle'] for r in revision.values()}:
        bundles[name]=json.loads((root/'assets/revised'/f'{name}.mjs').read_text().strip().removeprefix('export default ').removesuffix(';'))
    versions={}
    vp=root/'gris-difficulty-art.mjs'
    if vp.exists():
        v=re.search(r'export const DIFFICULTY_ART=Object.freeze\((\{[^\n]*\})\);',vp.read_text())
        if not v:raise ValueError('Difficulty artwork manifest cannot be parsed')
        versions=json.loads(v.group(1))
        if not set(versions)<=set(ids):raise ValueError('Unpublished ID in difficulty manifest')
    reports=[]
    for page in pages:
        id=page['id'];ink=raw(f'assets/art/{id}-ink.png');m=raw(f'assets/art/{id}-map.png')
        r=revision.get(id); x=y=0;side=640;patch=b''
        if r:
            item=bundles[r['bundle']][id]
            m=read_data(item['map'])
            patch=read_data(item['boundary']) if r['patch'] else b''
            side=max(r['w'],r['h']);x=(2*r['x']+r['w']-side)//2;y=(2*r['y']+r['h']-side)//2
        if not(0<=x and 0<=y and 0<side<=640 and x+side<=640 and y+side<=640):
            raise ValueError(f'Invalid native crop: {id} {(x,y,side)}')
        v=versions.get(id)
        if v:
            if v['version']!=2 or v['ink']!=f'./assets/difficulty-v2/{id}-ink.png' or v['map']!=f'./assets/difficulty-v2/{id}-map.png':
                raise ValueError(f'Invalid version 2 asset paths: {id}')
            ink=raw(v['ink'][2:]);m=raw(v['map'][2:]);patch=b''
            if hashlib.sha256(ink).hexdigest()!=v['inkSha256'] or hashlib.sha256(m).hexdigest()!=v['mapSha256']:
                raise ValueError(f'Version 2 asset digest mismatch: {id}')
            i=Image.open(io.BytesIO(ink)).convert('RGBA')
            if i.size!=(1280,1280):raise ValueError(f'Version 2 ink must be native padded 1280px: {id}')
            x,y,side=v['crop']
            if not(0<=x and 0<=y and 0<side<=640 and x+side<=640 and y+side<=640):raise ValueError(f'Invalid version 2 crop: {id}')
        a=rgba(m)[y:y+side,x:x+side].astype(np.int32)
        effective=a[:,:,0]+256*a[:,:,1];effective[a[:,:,3]==0]=0
        metrics=measure(effective)
        if v:
            # Each new ID must represent one real connected visible interior.
            # Check continuity and independently reconstructed visible contour
            # at the same crop coordinates; prevents invisible ID-only merging.
            aa=np.asarray(i)[2*y:2*(y+side),2*x:2*(x+side)].astype(np.float32)
            lum=(aa[:,:,:3]@np.array([.2126,.7152,.0722]))*(aa[:,:,3]/255)+255*(1-aa[:,:,3]/255)
            for threshold in (100,155,210):
                visible,n=ndi.label(lum>threshold)
                vs=np.bincount(visible.ravel());meaning=np.flatnonzero(vs>=visible.size*MIN_AREA_FRACTION);meaning=meaning[meaning>0]
                if len(meaning)!=metrics['cells']:raise ValueError(f'Visible regions differ from map: {id} threshold {threshold}')
                seen=set()
                for k in np.unique(effective):
                    if not k:continue
                    select=effective==k
                    if select.sum()<side*side*MIN_AREA_FRACTION:continue
                    d=ndi.distance_transform_edt(np.pad(select,1))
                    py,px=np.unravel_index(d.argmax(),d.shape)
                    label=int(visible[2*(py-1)+1,2*(px-1)+1])
                    if label not in meaning or label in seen:raise ValueError(f'Visible paint region correspondence failed: {id} {k} threshold {threshold}')
                    seen.add(label)
                if seen!=set(map(int,meaning)):raise ValueError(f'Unmapped visible region: {id}')
            for k in np.unique(effective):
                if k and ndi.label(effective==k)[1]!=1:raise ValueError(f'Disconnected map region {k}: {id}')
        reasons=classify(page,metrics)
        fingerprint=hash_parts(ink,m,patch,json.dumps([x,y,side,page['level']],separators=(',',':')).encode())
        reports.append(dict(id=id,book=page['book'],title=page['title'],declared=page['level'],
            crop=[x,y,side],fingerprint=fingerprint,**metrics,issues=reasons,
            visual_review_required=True))
    return reports

def summary(rows):
    out={}
    for level in LEVELS:
        a=[r for r in rows if r['declared']==level]
        out[level]=dict(pages=len(a),within_band=sum(BANDS[level][0]<=r['cells']<=BANDS[level][1] for r in a),
            below=sum(r['cells']<BANDS[level][0] for r in a),above=sum(r['cells']>BANDS[level][1] for r in a),
            small_any=sum(r['small_cells']>0 for r in a),critical_any=sum(r['critical_cells']>0 for r in a),
            median_cells=float(np.median([r['cells'] for r in a])),min_cells=min(r['cells'] for r in a),max_cells=max(r['cells'] for r in a),
            numerical_and_touch_pass=sum(not r['issues'] for r in a))
    return out

def gate(rows,baseline,reviews,strict):
    findings=[]
    for r in rows:
        id=r['id'];b=baseline.get(id)
        review=reviews.get(id,{})
        # Signed-off content review must be bound to exact artwork/level/crop.
        # Machine cannot infer semantic object counts. It checks the record.
        visual_ok=(review.get('fingerprint')==r['fingerprint'] and
                   type(review.get('main_objects')) is int and review['main_objects']>=1 and
                   review.get('scene_preserved') is True and
                   review.get('scene_band')==r['declared'] and
                   review.get('background_complexity') in ('plain','simple','layered') and
                   type(review.get('supporting_objects')) is int and review['supporting_objects']>=0 and
                   review.get('reviewer') and review.get('notes'))
        flags=list(r['issues'])
        if not visual_ok:flags.append('visual_review_pending')
        if not flags:continue
        # Migration baseline is frozen to the exact pre-harness assets and issues.
        # Changed/new art cannot inherit a prior exception; full release cannot
        # pass on baseline exceptions. No relabel or lowering thresholds to hide.
        if not strict and b and b['fingerprint']==r['fingerprint'] and b['issues']==r['issues']:
            continue
        findings.append((id,flags))
    return findings

def self_test():
    a=np.zeros((100,100),dtype=np.int32);a[2:80,2:80]=1;a[82:83,2:92]=2
    m=measure(a);assert m['cells']==2 and m['critical_cells']==1 and m['small_region_ids']==[2]
    # Equal area regions, different tap geometry, distinguish narrow strips.
    b=np.zeros((100,100),dtype=np.int32);b[:10,:10]=1;b[20:22,:50]=2
    m=measure(b);assert m['cells']==2 and m['small_cells']==1 and m['critical_cells']==1
    assert classify({'level':'easy'},dict(cells=16,small_cells=0,critical_cells=0))==['above_band']
    r=dict(id='x',fingerprint='a',issues=['above_band'])
    assert not gate([r],{'x':{'fingerprint':'a','issues':['above_band']}},{},False)
    assert gate([r],{'x':{'fingerprint':'a','issues':['above_band']}},{},True)
    assert gate([{**r,'fingerprint':'b'}],{'x':{'fingerprint':'a','issues':['above_band']}},{},False)
    print('Difficulty harness self-tests passed')

def main():
    p=argparse.ArgumentParser();p.add_argument('--root',type=Path,default=ROOT);p.add_argument('--strict',action='store_true')
    p.add_argument('--write-baseline',action='store_true');p.add_argument('--report-dir',type=Path);p.add_argument('--self-test',action='store_true')
    a=p.parse_args()
    if a.self_test:self_test()
    if a.strict and a.write_baseline:p.error('Do not rewrite baseline in strict mode')
    root=a.root.resolve();rows=measure_all(root);s=summary(rows)
    baseline_path=root/'content/art-difficulty-baseline.json'
    review_path=root/'content/art-difficulty-review.json'
    if a.write_baseline:
        if baseline_path.exists():raise SystemExit('Baseline already exists; migration snapshot is immutable.')
        baseline_path.write_text(json.dumps({r['id']:{'fingerprint':r['fingerprint'],'issues':r['issues']} for r in rows},ensure_ascii=False,sort_keys=True,indent=2)+'\n')
    baseline=json.loads(baseline_path.read_text()) if baseline_path.exists() else {}
    reviews=json.loads(review_path.read_text()) if review_path.exists() else {}
    unknown=set(reviews)-{r['id'] for r in rows}
    if unknown:raise SystemExit(f'Review refers to unpublished page IDs: {sorted(unknown)}')
    findings=gate(rows,baseline,reviews,a.strict)
    strict_findings=gate(rows,baseline,reviews,True)
    if a.report_dir:
        a.report_dir.mkdir(parents=True,exist_ok=True)
        (a.report_dir/'difficulty.json').write_text(json.dumps({'summary':s,'pages':rows,'blocking':findings,'strict_release_blockers':strict_findings},ensure_ascii=False,indent=2)+'\n')
        with (a.report_dir/'difficulty.csv').open('w',encoding='utf-8-sig',newline='') as f:
            keys=['book','id','title','declared','step','cells','raw_cells','micro_cells','small_cells','critical_cells','min_target_css','issues','fingerprint']
            w=csv.DictWriter(f,fieldnames=keys,extrasaction='ignore');w.writeheader()
            for r in rows:w.writerow({**r,'issues':';'.join(r['issues'])})
    print(json.dumps({'pages':len(rows),'summary':s,'blocking':len(findings),
        'strict_release_blockers':len(strict_findings),'unchanged_migration_exceptions':len(strict_findings)-len(findings)},ensure_ascii=False))
    if findings:
        for id,flags in findings[:20]:print(f'BLOCK {id}: {", ".join(flags)}')
        raise SystemExit(1)
    if not a.strict:
        print('Migration gate passed: existing unchanged exceptions remain outstanding; this is NOT full release approval.')
    else:print('Full artwork difficulty release gate passed.')

if __name__=='__main__':main()
