# -*- coding: utf-8 -*-
"""Arma fuente/_tmp/librito.html (el resumen en formato de librito A4). Después: node fuente/librito.js
Toma los datos de datos/datos2026.json, los hitos de src/hitos.js y los bloques «Lo que viene» y «Fuentes» de src/pagina.html."""
import base64, json, os, re
R = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(R); T = os.path.join(R, '_tmp')
rd = lambda f: open(os.path.join(R, 'src', f), encoding='utf-8').read()
D = json.load(open(os.path.join(RAIZ, 'datos', 'datos2026.json'), encoding='utf-8'))
pag = rd('pagina.html')
blo = lambda n: re.search(r'<!--%s-->(.*?)<!--/%s-->' % (n, n), pag, re.S).group(1)
h = rd('librito.html')
h = h.replace('__Y2027__', blo('Y2027')).replace('__FUENTES__', blo('FUENTES'))
h = h.replace('/*__DATA__*/', json.dumps(D, ensure_ascii=False, separators=(',', ':')))
h = h.replace('__LOGO__', base64.b64encode(open(os.path.join(R, 'src', 'logo_MEB.png'), 'rb').read()).decode())
h = h.replace('/*__HITOS__*/', rd('hitos.js'))
os.makedirs(T, exist_ok=True)
open(os.path.join(T, 'librito.html'), 'w', encoding='utf-8').write(h)
print('ok')
