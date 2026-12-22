# -*- coding: utf-8 -*-
"""Regenera ../index.html y ../datos/datos2026.json a partir de src/ y datos.py.
Uso: python3 fuente/build.py   (corta si falla algún control de datos.py)"""
import base64, json, os, subprocess, sys
R = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(R)
os.makedirs(os.path.join(RAIZ, 'datos'), exist_ok=True)
J = os.path.join(RAIZ, 'datos', 'datos2026.json')
r = subprocess.run([sys.executable, os.path.join(R, 'datos.py'), J], capture_output=True, text=True)
if r.returncode != 0:
    print(r.stdout); sys.exit('datos.py: falló un control; no se regenera la página')
D = json.load(open(J, encoding='utf-8'))
rd = lambda f: open(os.path.join(R, 'src', f), encoding='utf-8').read()
logo = base64.b64encode(open(os.path.join(R, 'src', 'logo_MEB.png'), 'rb').read()).decode()
h = rd('pagina.html')
h = h.replace('/*__CSS__*/', rd('estilos.css')).replace('__LOGO__', logo)
h = h.replace('/*__DATA__*/', json.dumps(D, ensure_ascii=False, separators=(',', ':')))
h = h.replace('/*__HITOS__*/', rd('hitos.js')).replace('/*__APP__*/', rd('app.js')).replace('__GENERADO__', D['generado']).replace('__ULTIMO__', D['ultimo'])
assert '__' not in h.replace('__listo', ''), 'quedó un marcador sin reemplazar'
open(os.path.join(RAIZ, 'index.html'), 'w', encoding='utf-8').write(h)
print('index.html', len(h.encode()), 'bytes · controles de datos OK')
