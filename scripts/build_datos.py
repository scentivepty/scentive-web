"""Build the website's datos.js from a db_list export of the panel's `catalogo` collection.
Usage: python3 build_datos.py <db_list_file> <out_datos.js>
Only enVenta (bool) and precio (5 ml price, number) are taken, for ids the website knows."""
import json, sys, datetime
KNOWN = ['bad-boy-cobalt', 'burj-dubai', 'asad-bourbon', 'yara', 'the-kingdom', 'mega-odyssey', 'million-gold-elixir', 'hawas-malibu', 'legend-red', 'suqraat']
out = {}
for line in open(sys.argv[1], encoding='utf-8'):
    line = line.strip()
    i = line.find('{')
    if i < 0: continue
    try: doc = json.loads(line[i:])
    except Exception: continue
    pid, d = doc.get('id'), doc.get('data') or {}
    if pid not in KNOWN: continue
    e = {'enVenta': d.get('enVenta') is not False}
    p = d.get('precio')
    if isinstance(p, (int, float)) and 0 < p < 1000: e['precio'] = p
    out[pid] = e
data = {'actualizado': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'), 'perfumes': dict(sorted(out.items()))}
js = '/* Generado desde el panel de administración de Scentive. No editar a mano. */\nwindow.SCENTIVE_DATOS = ' + json.dumps(data, ensure_ascii=False, indent=1).replace('<', '\\u003c') + ';\n'
open(sys.argv[2], 'w', encoding='utf-8').write(js)
print(len(out), 'perfumes;', sum(1 for v in out.values() if not v['enVenta']), 'fuera de venta')
