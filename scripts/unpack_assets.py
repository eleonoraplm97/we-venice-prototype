# Estrae un pacchetto wevenice-assets-*.json (scaricato dal browser) in public/assets/
import json, base64, os, sys
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.join(P, 'public', 'assets'); os.makedirs(out, exist_ok=True)
n = 0
for f in sys.argv[1:]:
    for name, b in json.load(open(f)).items():
        open(os.path.join(out, name), 'wb').write(base64.b64decode(b)); n += 1
print('estratti', n)
