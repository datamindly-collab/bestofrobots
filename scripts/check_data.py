"""Sanity check for data/bor-data.json. Exit 1 on errors; print warnings."""
import json, sys, re
d = json.load(open('data/bor-data.json'))
err, warn = [], []
need = ['actors','products','careers','courses','calendar','events','glossary']
for k in need:
    if not isinstance(d.get(k), list) or not d[k]:
        err.append(f'missing or empty list: {k}')
url = re.compile(r'^https://')
for k, v in d.items():
    if not isinstance(v, list): continue
    ids = [x.get('id') for x in v if isinstance(x, dict) and 'id' in x]
    dup = {i for i in ids if ids.count(i) > 1}
    if dup: err.append(f'{k}: duplicate ids {sorted(dup)[:5]}')
    for x in v:
        if not isinstance(x, dict): continue
        for f in ('url','web','img','buy','learn','logo'):
            if x.get(f) and not url.match(str(x[f])):
                warn.append(f'{k}/{x.get("id")}: {f} not https')
ids = {a['id'] for a in d.get('actors', [])}
for p in d.get('products', []):
    if p.get('maker') and p['maker'] not in ids:
        warn.append(f'products/{p["id"]}: unknown maker {p["maker"]}')

# every company named in suppliers / funding / careers / courses should also be an actor on the globe
import re as _re
_n=lambda x:_re.sub(r'[^a-z0-9]','',str(x).lower())
_names={_n(a.get('name','')) for a in d.get('actors',[])}
for coll,fld in (('suppliers','company'),('funding','company'),('careers','company'),('courses','provider')):
    for x in d.get(coll,[]):
        act=x.get('actor','')
        if act and act in ids: continue
        if _n(x.get(fld,'')) in _names: continue
        warn.append(f'{coll}/{x.get("id")}: "{x.get(fld)}" is not an actor (not on the globe)')
P = d.get('products', [])
print(f'OK structure. products={len(P)} with_img={sum(1 for p in P if p.get("img"))} careers={len(d.get("careers",[]))} courses={len(d.get("courses",[]))}')
for w in warn[:40]: print('WARN', w)
for e in err: print('ERROR', e)
sys.exit(1 if err else 0)
