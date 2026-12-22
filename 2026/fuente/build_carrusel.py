# -*- coding: utf-8 -*-
"""Arma fuente/_tmp/carrusel.html y og.html. Después: node fuente/carrusel.js (genera ../carrusel/*.pdf, láminas PNG y ../og.png)."""
import base64, json, os
R = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(R); T = os.path.join(R, '_tmp')
D = json.load(open(os.path.join(RAIZ, 'datos', 'datos2026.json'), encoding='utf-8'))
logo = base64.b64encode(open(os.path.join(R, 'src', 'logo_MEB.png'), 'rb').read()).decode()
h = open(os.path.join(R, 'src', 'carrusel.html'), encoding='utf-8').read()
h = h.replace('../lib/echarts.min.js', '../../lib/echarts.min.js').replace('__LOGO__', logo).replace('/*__DATA__*/', json.dumps(D, ensure_ascii=False, separators=(',', ':')))
os.makedirs(T, exist_ok=True)
open(os.path.join(T, 'carrusel.html'), 'w', encoding='utf-8').write(h)
s = D['s']['spot']
og = f"""<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><style>
html,body{{margin:0}} body{{width:1200px;height:627px;background:#2C584E;color:#fff;font-family:Arial,Helvetica,sans-serif;overflow:hidden;position:relative}}
.i{{position:absolute;left:64px;top:52px;right:64px}} img{{height:78px;display:block}} .f{{font-size:12.5px;letter-spacing:.2em;margin:6px 0 0 3px}}
.k{{color:#FF8A7B;font-size:21px;letter-spacing:.14em;font-weight:700;margin-top:44px}} h1{{font-size:68px;line-height:1.05;margin:12px 0 0}} h1 em{{font-style:normal;color:#FF8A7B}}
p{{font-size:25px;color:#DCE6E2;margin:18px 0 0;max-width:640px;line-height:1.3}} #g{{position:absolute;right:36px;bottom:30px;width:470px;height:240px}}
.b{{position:absolute;left:64px;bottom:38px;font-size:18px;line-height:1.5;color:#DCE6E2}}</style></head><body>
<div class="i"><img src="data:image/png;base64,{logo}"><div class="f">ING. MARCELO MOLLE</div>
<div class="k">MERCADO ELÉCTRICO ARGENTINO · RESUMEN 2026</div>
<h1>De <em>{s[0]:.0f}</em> a <em>{s[5]:.0f}</em> y de vuelta<br>a <em>{s[10]:.0f}</em> USD/MWh</h1></div>
<div class="b">Precios · petróleo y gas · generación · demanda · regulación<br>Datos de CAMMESA, enero a noviembre de 2026</div>
<div id="g"></div>
<script src="../../lib/echarts.min.js"></script><script>
var S={json.dumps(s)},M={json.dumps(D['meses'])};
echarts.init(document.getElementById('g'),null,{{renderer:'svg'}}).setOption({{animation:false,grid:{{left:10,right:16,top:20,bottom:30}},
xAxis:{{type:'category',data:M,axisLine:{{lineStyle:{{color:'rgba(255,255,255,.35)'}}}},axisTick:{{show:false}},axisLabel:{{color:'#DCE6E2',fontSize:15,interval:0,fontFamily:'Arial'}}}},
yAxis:{{type:'value',show:false,max:205}},series:[{{type:'line',data:S,symbol:'circle',symbolSize:10,lineStyle:{{width:4,color:'#FF8A7B'}},itemStyle:{{color:'#FF8A7B',borderColor:'#2C584E',borderWidth:2}},areaStyle:{{color:'#FF8A7B',opacity:.16}}}}]}});
window.__listo=true;</script></body></html>"""
open(os.path.join(T, 'og.html'), 'w', encoding='utf-8').write(og)
print('ok')
