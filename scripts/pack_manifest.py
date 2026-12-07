# Unisce tutti i manifests/*.json in un formato compatto {prefix: [file, ...]} per il download degli asset.
import json, glob, os, sys
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
seen = {}
for f in sorted(glob.glob(os.path.join(P, 'manifests', '*.json'))):
    for name, url in json.load(open(f)).items():
        seen.setdefault(name, url)
have = set(os.listdir(os.path.join(P, 'public', 'assets'))) if os.path.isdir(os.path.join(P, 'public', 'assets')) else set()
groups = {}
for name, url in seen.items():
    if name in have and '--all' not in sys.argv: continue
    pre, file = url.rsplit('/', 1)
    groups.setdefault(pre.split('/')[-1], []).append(file if file == name else f'{file}>{name}')
print(json.dumps(groups, separators=(',', ':')))
