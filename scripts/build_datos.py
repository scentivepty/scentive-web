"""Build the website's datos.js from the admin panel's data.
Usage: python3 -I scripts/build_datos.py <input> <out datos.js>
<input> is either a JSON file {"perfumes": {id: {"enVenta": bool, "precio": number}}}
(what the panel's Publicar button sends; it may also carry "tema": "normal" or "navidad") or a db_list export of the panel's `catalogo`
collection (one JSON document per line). Only enVenta and the 5 ml precio are taken,
for perfume ids the website knows."""
import json, sys, datetime, os, re
KNOWN = ['afnan-9pm', 'bad-boy-cobalt', 'burj-dubai', 'asad-bourbon', 'yara', 'the-kingdom', 'mega-odyssey', 'million-gold-elixir', 'hawas-malibu', 'legend-red', 'suqraat']

def entry(d):
    e = {'enVenta': d.get('enVenta') is not False}
    p = d.get('precio')
    if isinstance(p, (int, float)) and not isinstance(p, bool) and 0 < p < 1000:
        e['precio'] = int(p) if float(p).is_integer() else round(float(p), 2)
    return e

TEMAS = ['normal', 'navidad']
tema = None
raw = open(sys.argv[1], encoding='utf-8').read()
out = {}
try:
    j = json.loads(raw)
except Exception:
    j = None
if isinstance(j, dict):
    if j.get('tema') in TEMAS:
        tema = j['tema']
    src = j.get('perfumes', j)
    for pid, d in (src.items() if isinstance(src, dict) else []):
        if pid in KNOWN and isinstance(d, dict):
            out[pid] = entry(d)
else:
    for line in raw.splitlines():
        i = line.find('{')
        if i < 0:
            continue
        try:
            doc = json.loads(line[i:])
        except Exception:
            continue
        pid, d = doc.get('id'), doc.get('data') or {}
        if pid in KNOWN and isinstance(d, dict):
            out[pid] = entry(d)
if not out:
    sys.exit('No se encontraron perfumes conocidos en los datos: no se cambia datos.js')
if tema is None and os.path.exists(sys.argv[2]):
    m = re.search(r'"tema":\s*"(\w+)"', open(sys.argv[2], encoding='utf-8').read())
    tema = m.group(1) if m and m.group(1) in TEMAS else None
data = {'actualizado': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'), 'tema': tema or 'normal', 'perfumes': dict(sorted(out.items()))}
js = '/* Generado desde el panel de administración de Scentive. No editar a mano. */\nwindow.SCENTIVE_DATOS = ' + json.dumps(data, ensure_ascii=False, indent=1).replace('<', '\\u003c') + ';\n'
open(sys.argv[2], 'w', encoding='utf-8').write(js)
print('tema', tema or 'normal', ';', len(out), 'perfumes;', sum(1 for v in out.values() if not v['enVenta']), 'fuera de venta')
