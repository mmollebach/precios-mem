/* Resumen del mercado eléctrico 2026 — MEB Ingeniería · Ing. Marcelo Molle
   Todos los números salen de window.DATOS (generado por datos.py). */
(function () {
  'use strict';
  var D = window.DATOS, S = D.s, Y = D.y25, A = D.agg;
  var MES = D.meses;
  var MESL = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre'];
  var MES13 = ['nov-25', 'dic-25'].concat(MES.map(function (m) { return m + '-26'; }));
  var C = { spot: '#f47230', asig: '#257de0', mat: '#00b894', cmo: '#6a4ce2', ctx: '#B4BFBB', brent: '#5C6B66',
    ter: '#f47230', nuc: '#6a4ce2', hid: '#257de0', ley: '#008a17', imp: '#ee7fac', gasnac: '#257de0', gasimp: '#00b894', go: '#f47230',
    pos: '#257de0', neg: '#f47230' };
  var T1 = '#1F2B28', T2 = '#5C6B66', T3 = '#8A9792', GR = '#E6ECEA';
  var movil = window.matchMedia('(max-width: 720px)').matches;

  function nf(v, d) { if (v == null || isNaN(v)) return 's/d'; d = d == null ? 1 : d; return Number(v).toLocaleString('es-AR', { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function sg(v, d) { if (v == null || isNaN(v)) return 's/d'; return (v > 0 ? '+' : v < 0 ? '−' : '') + nf(Math.abs(v), d == null ? 1 : d); }
  function $(id) { return document.getElementById(id); }
  function sum(a) { return a.reduce(function (x, y) { return x + (y || 0); }, 0); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  /* ------------------------------------------------------------ hitos */
  var FU = {
    r400: ['Res. SE 400/2025, arts. 3, 4 y 5 y Anexo I', 'https://www.argentina.gob.ar/normativa/nacional/norma-419016/texto'],
    r22: ['Res. SE 22/2026 (B.O. 30-01-2026)', 'https://www.argentina.gob.ar/normativa/nacional/norma-422816/texto'],
    r78: ['Res. SE 78/2026 (B.O. 27-03-2026)', 'https://www.argentina.gob.ar/normativa/nacional/norma-424260/texto'],
    r109: ['Res. SE 109/2026 (B.O. 04-05-2026)', 'https://www.argentina.gob.ar/normativa/nacional/norma-425440/texto'],
    r151: ['Res. SE 151/2026 (B.O. 01-07-2026)', 'https://www.boletinoficial.gob.ar/detalleAviso/primera/343837/20260701'],
    r190: ['Res. SE 190/2026 (B.O. 31-07-2026)', 'https://www.boletinoficial.gob.ar/detalleAviso/primera/345282/20260731'],
    r293: ['Res. SE 293/2026 (B.O. 21-10-2026)', 'https://www.boletinoficial.gob.ar/detalleAviso/primera/349363/20261021'],
    r305: ['Res. SE 305/2026 (B.O. 30-10-2026)', null],
    r328: ['Res. SE 328/2026 (B.O. 01-12-2026)', null],
    vr: ['CAMMESA, Variables Relevantes del MEM', 'https://ageera.com.ar/wp-content/uploads/2026/12/Variables-Relevantes-del-MEM-Noviembre-2026.pdf'],
    pe: ['CAMMESA, Programación Estacional de Verano 2026-2027', null],
    comahue: ['LM Neuquén · Más Energía', 'https://mase.lmneuquen.com/energia/el-gobierno-definio-las-reglas-del-juego-las-represas-hidroelectricas-del-comahue-n1226265'],
    ormuz: ['Bloomberg Línea, 27-03-2026', 'https://www.bloomberglinea.com/mercados/el-brent-supera-los-us115-mientras-ataques-de-los-huties-hacen-temer-una-escalada-de-la-guerra/'],
    b120: ['Al-Monitor, 29-04-2026', 'https://www.al-monitor.com/es/originals/2026/04/el-petroleo-supera-los-120-dolares-y-alcanza-un-maximo-historico-en-tiempos-de'],
    gnl: ['iProfesional, 23-04-2026', 'https://www.iprofesional.com/energia/453137-el-gobierno-freno-la-privatizacion-de-las-compras-de-gnl-cuales-fueron-las-razones'],
    gnl2: ['Bloomberg Línea', 'https://www.bloomberglinea.com/latinoamerica/argentina/gobierno-posterga-un-ano-la-privatizacion-de-las-importaciones-de-gnl/'],
    mayo: ['iProfesional, 02-07-2026', 'https://www.iprofesional.com/energia/458997-frio-polar-e-importaciones-record-saltan-la-demanda-electrica-y-los-subsidios'],
    sep: ['Forbes Argentina, 09-09-2026', 'https://www.forbesargentina.com/money/el-petroleo-supera-us100-mercados-temen-una-nueva-disparada-n97504'],
    oct: ['EFE / Emol, 23-10-2026', 'https://www.emol.com/noticias/Economia/2026/10/23/1215027/petroleo-precio-internacional-medio-oriente.html'],
    alma: ['Res. SE (B.O. 18-06-2026), considerandos', 'https://www.boletinoficial.gob.ar/detalleAviso/primera/343286/20260618'],
    gpm: ['La Nación, 05-08-2026', 'https://www.lanacion.com.ar/economia/la-guerra-golpeo-las-cuentas-publicas-el-estado-debio-destinar-mas-recursos-para-contener-el-aumento-nid05082026/']
  };
  var KN = { reg: 'Regulación', com: 'Combustibles', mer: 'Mercado e infraestructura' };
  var varMay = (S.dem[4] / Y.dem[4] - 1) * 100;
  var HITOS = [
    { f: '01-11-2025', m: -1, k: 'reg', t: 'Empiezan a regir las reglas de la Res. SE 400/2025',
      x: 'La generación se reparte en tres mercados: energía asignada a la demanda de las distribuidoras, Mercado a Término (contratos) y spot. Los grandes usuarios de las distribuidoras (GUDI) pasan a pagar el costo del spot. 2026 es el primer año completo con este esquema.', fu: [FU.r400] },
    { f: '09-01-2026', m: 0, k: 'mer', t: 'Las represas del Comahue pasan a sus nuevos concesionarios',
      x: 'Alicurá, El Chocón–Arroyito, Cerros Colorados y Piedra del Águila quedan en manos de los adjudicatarios de la licitación. La Res. SE 19/2026 define cómo participan en el MEM.', fu: [FU.comahue] },
    { f: '30-01-2026', m: 0, k: 'reg', t: 'Res. SE 22/2026: reprogramación de verano',
      x: 'Aprueba la Reprogramación Trimestral de Verano y fija los precios estacionales de febrero a abril. El recargo del FNEE queda en 2.029 $/MWh desde el 1-02 (art. 7).', fu: [FU.r22] },
    { f: '28-02-2026', m: 2, k: 'com', g: 1, t: 'Guerra en Medio Oriente y cierre del estrecho de Ormuz',
      x: 'El conflicto entre Estados Unidos, Israel e Irán paraliza el paso por donde circula cerca de una quinta parte del petróleo y del GNL del mundo. En la serie de la EIA que publica CAMMESA, el Brent pasa de ' + nf(S.brent[1]) + ' USD/bbl en febrero a ' + nf(S.brent[2]) + ' en marzo y ' + nf(S.brent[3]) + ' en abril.', fu: [FU.ormuz, FU.vr] },
    { f: '27-03-2026', m: 2, k: 'reg', t: 'Res. SE 78/2026: contratos todos los meses',
      x: 'La presentación mensual de contratos del Mercado a Término, que era excepcional y vencía el 30-04, queda por tiempo indeterminado desde el 1-04 (sustituye el art. 9 de la Res. 400).', fu: [FU.r78] },
    { f: '21-04-2026', m: 3, k: 'reg', t: 'Res. SE 99/2026: costo variable de las térmicas con líquidos',
      x: 'Incorpora un régimen opcional, con límites, para que los generadores térmicos con gestión propia de combustibles líquidos declaren su costo variable de producción (según los considerandos de la Res. SE 293/2026).', fu: [FU.r293] },
    { f: '23-04-2026', m: 3, k: 'com', g: 1, t: 'Se frena la privatización de la importación de GNL',
      x: 'Con el precio internacional en alza, Energía no convalida la licitación para que un privado importe el GNL del invierno y Enarsa sigue a cargo un año más. El 29-04 el Brent supera los 120 USD/bbl.', fu: [FU.gnl, FU.gnl2, FU.b120] },
    { f: '04-05-2026', m: 4, k: 'reg', g: 1, t: 'Res. SE 109/2026: programación de invierno',
      x: 'Aprueba la Programación Estacional de Invierno (mayo–octubre) y los precios estacionales de mayo a julio. Mayo llega con frío: la demanda crece ' + nf(varMay) + ' % interanual y el spot casi se duplica respecto de abril (' + nf(S.spot[3]) + ' → ' + nf(S.spot[4]) + ' USD/MWh).', fu: [FU.r109, FU.mayo] },
    { f: 'junio de 2026', m: 5, k: 'mer', g: 1, t: 'El pico del año: ' + nf(S.spot[5]) + ' USD/MWh',
      x: 'Monómico spot ' + nf(S.spot[5]) + ' USD/MWh y costo marginal medio ' + nf(S.cmo[5]) + '. Las centrales quemaron ' + nf(S.c_gas_imp[5]) + ' MMm³/d de gas importado a ' + nf(S.p_gas_imp[5]) + ' USD/MMBtu y ' + nf(S.c_go[5], 0) + ' mil m³ de gasoil. El gasto en combustibles del mes fue ' + nf(S.gasto[5], 0) + ' MM USD.', fu: [FU.vr] },
    { f: '01-07-2026', m: 6, k: 'reg', g: 1, t: 'Res. SE 151/2026: se recalculan los precios de julio',
      x: 'Actualiza POTREF, PEE y PES con los costos reales de mayo y la proyección de junio. Los considerandos citan la suba de combustibles por el conflicto en Medio Oriente y una hidrología seca.', fu: [FU.r151] },
    { f: '31-07-2026', m: 6, k: 'reg', t: 'Res. SE 190/2026: reprogramación agosto–octubre',
      x: 'Aprueba la Reprogramación Trimestral de Invierno, lleva el recargo del FNEE a 2.508 $/MWh desde el 1-08 (art. 6) y fija los valores unitarios de los contratos de almacenamiento AlmaGBA para Edenor y Edesur (Anexo IV).', fu: [FU.r190] },
    { f: 'septiembre de 2026', m: 8, k: 'com', t: 'El petróleo vuelve a subir y el MEM baja',
      x: 'El Brent supera otra vez los 100 USD/bbl (' + nf(S.brent[8]) + ' de promedio en la serie EIA). El spot cae a ' + nf(S.spot[8]) + ' USD/MWh: la hidráulica aporta ' + nf(S.g_hid[8], 0) + ' GWh y el gasoil baja a ' + nf(S.c_go[8]) + ' mil m³.', fu: [FU.sep, FU.vr] },
    { f: 'octubre de 2026', m: 9, k: 'com', g: 1, t: 'Desacople: Brent en ' + nf(S.brent[9], 0) + ', spot en ' + nf(S.spot[9]),
      x: 'El Brent promedia ' + nf(S.brent[9]) + ' USD/bbl, el valor más alto del año. El spot vuelve al nivel de enero y el costo marginal medio baja a ' + nf(S.cmo[9]) + ' USD/MWh: la hidráulica de más de 50 MW genera ' + nf(S.g_hid[9], 0) + ' GWh y la térmica cae a ' + nf(S.g_ter[9] / S.oferta[9] * 100) + ' % de la oferta.', fu: [FU.oct, FU.vr] },
    { f: '21-10-2026', m: 9, k: 'reg', t: 'Res. SE 293/2026: más energía para contratar',
      x: 'Modifica las reglas de la Res. 400. La parte de la energía de generadores térmicos e hidráulicos del spot que puede venderse por contrato pasa de 20 % a 60 % desde el 1-04-2027, a 80 % desde el 1-04-2028 y queda sin tope para grandes usuarios desde el 1-01-2029 (punto 8.3.1). El ingreso de GUMA y GUME al MEM pasa a tramitarse todos los meses (arts. 3 y 5; rige desde el 1-12-2026).', fu: [FU.r293] },
    { f: '30-10-2026', m: 10, k: 'reg', g: 1, t: 'Res. SE 305/2026: programación de verano',
      x: 'Aprueba la Programación Estacional de Verano (noviembre 2026–abril 2027) y los precios estacionales de noviembre a enero. Noviembre cierra con el spot en ' + nf(S.spot[10]) + ' USD/MWh y ' + nf(S.m_mat[10], 0) + ' GWh contratados en el Mercado a Término, ' + nf(A.mat_var, 0) + ' % más que un año antes.', fu: [FU.r305, FU.vr] },
    { f: '01-12-2026', m: 11, k: 'reg', t: 'Res. SE 328/2026: precios desde diciembre',
      x: 'Actualiza los precios estacionales. Según la programación de CAMMESA, desde diciembre se suma el adicional por los contratos de almacenamiento AlmaGBA para Edenor y Edesur.', fu: [FU.r328, FU.pe] }
  ];
  function fuHtml(fu) {
    return fu.map(function (f) { return f[1] ? '<a href="' + f[1] + '" target="_blank" rel="noopener">' + esc(f[0]) + '</a>' : esc(f[0]); }).join(' · ');
  }

  /* ------------------------------------------------------------ tablas de datos */
  function tabla(id, cab, filas, csv, tot) {
    var el = $(id); if (!el) return;
    var h = '<details class="datos"><summary>Ver los datos del gráfico</summary><div class="tabla-w"><table class="t"><thead><tr>' +
      cab.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      filas.map(function (f, i) {
        return '<tr' + (tot && i === filas.length - 1 ? ' class="tot"' : '') + '>' + f.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div></details>';
    el.innerHTML = h;
    if (csv) {
      var txt = '\ufeff' + [cab].concat(filas).map(function (f) { return f.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(';'); }).join('\r\n');
      var a = document.createElement('a'); a.className = 'csv'; a.textContent = 'Descargar CSV';
      a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(txt); a.download = csv;
      el.querySelector('summary').insertAdjacentElement('afterend', a);
    }
  }

  /* ------------------------------------------------------------ textos e indicadores */
  function indicadores() {
    var k = [
      ['Monómico spot · promedio', nf(A.spot_prom), 'USD/MWh', 'ene–nov · ' + sg(A.spot_var) + ' % vs. 2025 (' + nf(A.spot_prom_25) + ')'],
      ['Pico mensual', nf(A.spot_max), 'USD/MWh', 'junio · ' + nf(A.spot_max / S.spot[0]) + ' veces el valor de enero'],
      ['Cierre', nf(S.spot[10]), 'USD/MWh', 'noviembre · ' + sg(A.spot_caida) + ' % desde junio'],
      ['Demanda', nf(A.dem, 0), 'GWh', 'ene–nov · ' + sg(A.dem_var) + ' % vs. 2025'],
      ['Gasto en combustibles', nf(A.gasto, 0), 'MM USD', 'ene–nov · ' + sg(A.gasto_var, 0) + ' % vs. 2025 · ' + nf(A.gasto_inv_pct, 0) + ' % entre mayo y agosto'],
      ['Contratos (MAT)', nf(S.m_mat[10], 0), 'GWh', 'noviembre · ' + sg(A.mat_var, 0) + ' % interanual · ' + nf(A.mat_share_nov) + ' % de la oferta']
    ];
    $('indic').innerHTML = k.map(function (x) {
      return '<div class="ind"><div class="r">' + x[0] + '</div><div class="v">' + x[1] + '<small>' + x[2] + '</small></div><div class="c">' + x[3] + '</div></div>';
    }).join('');
    $('tit-portada').innerHTML = 'De <em>' + nf(S.spot[0], 0) + '</em> a <em>' + nf(S.spot[5], 0) + '</em> y de vuelta a <em>' + nf(S.spot[10], 0) + '</em> USD/MWh';
  }
  function lectura(id, items) {
    $(id).innerHTML = items.map(function (x) { return '<div class="nota"><span class="g">' + x[0] + '</span>' + x[1] + '</div>'; }).join('');
  }
  function lecturas() {
    var impInv = sum(S.g_imp.slice(4, 8));
    lectura('lec-precios', [
      [A.meses_spot_menor_mat + ' de 11 meses', 'el spot fue más barato que el contrato (MAT). Aun así, el promedio del año favoreció al contrato.'],
      [sg(A.spot_prom - A.mat_prom) + ' USD/MWh', 'es la diferencia entre el promedio del spot (' + nf(A.spot_prom) + ') y el del MAT (' + nf(A.mat_prom) + '). La energía asignada promedió ' + nf(A.asig_prom) + '.'],
      [nf(S.spot[5], 0) + ' · ' + nf(S.asig[5], 0) + ' · ' + nf(S.mat[5], 0), 'USD/MWh en junio para spot, asignada y MAT. El mismo mes, tres precios según cómo compra cada demanda.']
    ]);
    lectura('lec-comb', [
      [sg((S.brent[3] / S.brent[1] - 1) * 100, 0) + ' %', 'subió el Brent entre febrero (' + nf(S.brent[1]) + ') y abril (' + nf(S.brent[3]) + ' USD/bbl), antes del invierno.'],
      [nf(S.c_gas_imp[5]) + ' MMm³/d', 'de gas importado en junio, a ' + nf(S.p_gas_imp[5]) + ' USD/MMBtu. El precio medio del gas en centrales pasó de ' + nf(S.p_gas[3]) + ' (abril) a ' + nf(S.p_gas[5]) + '.'],
      [sg(A.gasto_inv_var, 0) + ' %', 'creció el gasto en combustibles de mayo a agosto frente a 2025: ' + nf(A.gasto_inv, 0) + ' contra ' + nf(A.gasto_inv_25, 0) + ' MM USD.']
    ]);
    lectura('lec-gen', [
      [nf(A.ter_pct_max) + ' % → ' + nf(A.ter_pct_min) + ' %', 'fue la participación térmica en la oferta entre febrero y octubre, el máximo y el mínimo del año.'],
      ['× ' + nf(S.g_hid[9] / S.g_hid[1]), 'creció la hidráulica de más de 50 MW entre febrero (' + nf(S.g_hid[1], 0) + ' GWh) y octubre (' + nf(S.g_hid[9], 0) + ' GWh).'],
      [nf(impInv, 0) + ' GWh', 'se importaron entre mayo y agosto, el ' + nf(impInv / A.g_imp * 100, 0) + ' % de la importación de enero a noviembre.']
    ]);
    lectura('lec-mer', [
      [nf(A.spot_share_ene, 0) + ' % → ' + nf(A.spot_share_oct, 0) + ' %', 'de la oferta se liquidó en el spot en enero y en octubre. Con más agua asignada a la demanda, el spot se achica.'],
      [sg(A.mat_var, 0) + ' %', 'creció la energía contratada en el MAT entre noviembre de 2025 (' + nf(A.mat_nov25, 0) + ' GWh) y noviembre de 2026 (' + nf(A.mat_nov26, 0) + ' GWh).'],
      [nf(S.m_asig[10] / S.oferta[10] * 100) + ' %', 'de la oferta de noviembre fue generación asignada a la demanda de las distribuidoras.']
    ]);
  }

  /* ------------------------------------------------------------ gráficos */
  var G = {};
  function base(x) {
    var o = {
      textStyle: { fontFamily: 'Arial, Helvetica, sans-serif', color: T1 },
      animationDuration: 650, animationEasing: 'cubicOut',
      grid: { left: 4, right: 18, top: 54, bottom: 4, containLabel: true },
      tooltip: { trigger: 'axis', confine: true, backgroundColor: '#fff', borderColor: '#DDE4E1', borderWidth: 1, padding: [8, 11],
        textStyle: { color: T1, fontSize: 12.5 }, axisPointer: { type: 'line', lineStyle: { color: T3, width: 1 } } },
      legend: { top: 0, left: 4, icon: 'roundRect', itemWidth: 14, itemHeight: 8, itemGap: 16, textStyle: { color: T2, fontSize: 12.5 }, selectedMode: false }
    };
    for (var k in x) o[k] = x[k];
    return o;
  }
  function ejeX(d, x) {
    var o = { type: 'category', data: d, axisLine: { lineStyle: { color: '#C9D3CF' } }, axisTick: { show: false },
      axisLabel: { color: T2, fontSize: 12, interval: 0, hideOverlap: true } };
    for (var k in x) o[k] = x[k];
    return o;
  }
  function ejeY(n, x) {
    var o = { type: 'value', _un: n,
      splitLine: { lineStyle: { color: GR } }, axisLabel: { color: T2, fontSize: 12, formatter: function (v) { return v.toLocaleString('es-AR'); } } };
    for (var k in x) o[k] = x[k];
    return o;
  }
  function pt(c) { return '<span style="display:inline-block;width:9px;height:9px;border-radius:2px;background:' + c + ';margin-right:6px"></span>'; }
  function fila(c, n, v) { return '<div style="display:flex;justify-content:space-between;gap:18px">' + '<span>' + (c ? pt(c) : '') + n + '</span><b style="font-variant-numeric:tabular-nums">' + v + '</b></div>'; }
  function tip(un, d, extra) {
    return function (ps) {
      var h = '<div style="font-weight:700;margin-bottom:4px">' + ps[0].axisValueLabel + '</div>';
      ps.forEach(function (p) { if (p.value != null) h += fila(p.color, p.seriesName, nf(p.value, d) + ' ' + un); });
      if (extra) h += extra(ps[0].dataIndex);
      return h;
    };
  }
  function linea(n, d, c, x) {
    var o = { name: n, type: 'line', data: d, symbol: 'circle', symbolSize: 8, showSymbol: true,
      lineStyle: { width: 2.2, color: c }, itemStyle: { color: c, borderColor: '#fff', borderWidth: 2 }, emphasis: { scale: 1.5 } };
    for (var k in x) o[k] = x[k];
    return o;
  }
  function barra(n, d, c, x) {
    var o = { name: n, type: 'bar', data: d, barMaxWidth: 30, itemStyle: { color: c, borderRadius: [4, 4, 0, 0] } };
    for (var k in x) o[k] = x[k];
    return o;
  }
  function conUnidad(opt) {
    var y = opt.yAxis;
    if (y && !Array.isArray(y) && y._un) {
      var leg = !(opt.legend && opt.legend.show === false);
      opt.graphic = [{ type: 'text', left: 4, top: leg ? 30 : 6, silent: true, style: { text: y._un, fill: T3, fontSize: 11.5, fontFamily: 'Arial, Helvetica, sans-serif' } }];
      opt.grid = Object.assign({}, opt.grid, { top: leg ? 56 : 32 });
    }
    return opt;
  }
  function crear(id, opt) {
    var el = $(id); if (!el || !window.echarts) return null;
    var g = echarts.init(el, null, { renderer: 'svg' }); g.setOption(conUnidad(opt)); G[id] = g; return g;
  }

  /* 1. gráfico principal con hitos */
  var HG = HITOS.filter(function (h) { return h.g; }), selH = 3;
  function marcas() {
    return HG.map(function (h, i) {
      return { name: 'h' + i, coord: [h.m, S.spot[h.m]], value: i + 1, symbol: 'circle', symbolSize: movil ? 20 : 24, symbolOffset: [0, movil ? -19 : -24],
        itemStyle: { color: i === selH ? '#E74433' : '#2C584E', borderColor: '#fff', borderWidth: 2 },
        label: { show: true, formatter: String(i + 1), color: '#fff', fontWeight: 700, fontSize: movil ? 11 : 12 } };
    });
  }
  function pintarHito() {
    var h = HG[selH];
    $('hito').innerHTML = '<div class="nro">' + (selH + 1) + '</div><div><div class="f">' + h.f + ' · ' + KN[h.k] + '</div><h4>' + h.t + '</h4><p>' + h.x + '</p><div class="fu">Fuente: ' + fuHtml(h.fu) + '</div></div>' +
      '<div class="flechas"><button type="button" id="h-ant" aria-label="Hito anterior">‹</button><button type="button" id="h-sig" aria-label="Hito siguiente">›</button></div>';
    $('h-ant').onclick = function () { selHito((selH + HG.length - 1) % HG.length); };
    $('h-sig').onclick = function () { selHito((selH + 1) % HG.length); };
  }
  function selHito(i) {
    selH = i; pintarHito();
    if (G['g-principal']) G['g-principal'].setOption({ series: [{ markPoint: { data: marcas() } }] });
  }
  function gPrincipal() {
    var g = crear('g-principal', base({
      xAxis: ejeX(MES), yAxis: ejeY('USD/MWh', { max: 240, interval: 40 }),
      tooltip: Object.assign(base({}).tooltip, { formatter: function (ps) {
        var i = ps[0].dataIndex, h = '<div style="font-weight:700;margin-bottom:4px">' + MESL[i] + '</div>';
        h += fila(C.spot, 'Spot 2026', nf(S.spot[i]) + ' USD/MWh') + fila(C.ctx, 'Spot 2025', nf(Y.spot[i]) + ' USD/MWh');
        h += fila('', 'Variación', sg((S.spot[i] / Y.spot[i] - 1) * 100) + ' %');
        return h;
      } }),
      series: [
        linea('2026', S.spot, C.spot, { lineStyle: { width: 2.6, color: C.spot }, symbolSize: 9, areaStyle: { color: C.spot, opacity: 0.1 }, z: 3,
          markPoint: { data: marcas(), animation: false, tooltip: { show: false } } }),
        linea('2025', Y.spot.slice(0, 11), C.ctx, { symbol: 'none', lineStyle: { width: 2, type: [6, 4], color: C.ctx }, z: 2 })
      ]
    }));
    if (g) g.on('click', function (p) {
      if (p.componentType === 'markPoint') { selHito(p.data.value - 1); return; }
      for (var i = 0; i < HG.length; i++) if (HG[i].m === p.dataIndex) { selHito(i); return; }
    });
    pintarHito();
    tabla('t-principal', ['Mes', 'Spot 2026 (USD/MWh)', 'Spot 2025 (USD/MWh)', 'Variación'],
      MES.map(function (m, i) { return [MESL[i], nf(S.spot[i]), nf(Y.spot[i]), sg((S.spot[i] / Y.spot[i] - 1) * 100) + ' %']; })
        .concat([['Promedio ene–nov', nf(A.spot_prom), nf(A.spot_prom_25), sg(A.spot_var) + ' %']]), 'MEM2026_monomico_spot.csv', true);
  }

  /* 2. tres mercados */
  function gMercadosPrecio() {
    var sp = [Y.spot[10], Y.spot[11]].concat(S.spot), as = Y.asig_nov_dic.concat(S.asig), ma = Y.mat_nov_dic.concat(S.mat);
    crear('g-tres', base({
      xAxis: ejeX(MES13, { axisLabel: { color: T2, fontSize: 12, interval: movil ? 1 : 0 } }), yAxis: ejeY('USD/MWh', { max: 200 }),
      tooltip: Object.assign(base({}).tooltip, { formatter: tip('USD/MWh', 1) }),
      series: [linea('Spot', sp, C.spot, { z: 4 }), linea('Asignada', as, C.asig), linea('Contratos (MAT)', ma, C.mat)]
    }));
    tabla('t-tres', ['Mes', 'Spot', 'Asignada', 'MAT', 'Spot − MAT'],
      MES13.map(function (m, i) { return [m, nf(sp[i]), nf(as[i]), nf(ma[i]), sg(sp[i] - ma[i])]; }), 'MEM2026_tres_mercados_USD_MWh.csv');
  }

  /* 3. petróleo, gas y costo marginal: tres paneles con el mismo eje de tiempo */
  function gPaneles() {
    var tt = function (t, top) { return { text: t, left: 0, top: top, textStyle: { fontSize: 12.5, color: T2, fontWeight: 700 } }; };
    var gx = function (i, lab) { return ejeX(MES, { gridIndex: i, axisLabel: { show: lab, color: T2, fontSize: 12, interval: 0 } }); };
    var gy = function (i, x) { var o = ejeY('', x || {}); o.gridIndex = i; o.splitNumber = 3; return o; };
    crear('g-paneles', {
      textStyle: { fontFamily: 'Arial, Helvetica, sans-serif', color: T1 }, animationDuration: 650, animationEasing: 'cubicOut',
      title: [tt('Petróleo Brent · USD/bbl', '0%'), tt(movil ? 'Gas en centrales · USD/MMBtu (trazos: importado)' : 'Gas natural en centrales · USD/MMBtu — llena: precio medio · trazos: gas importado', '34%'), tt('Costo marginal operado medio · USD/MWh', '68%')],
      grid: [{ left: 4, right: 18, top: '6%', height: '22%', containLabel: true }, { left: 4, right: 18, top: '40%', height: '22%', containLabel: true }, { left: 4, right: 18, top: '74%', height: '22%', containLabel: true }],
      xAxis: [gx(0, false), gx(1, false), gx(2, true)], yAxis: [gy(0), gy(1), gy(2)],
      axisPointer: { link: [{ xAxisIndex: 'all' }] },
      tooltip: Object.assign(base({}).tooltip, { formatter: function (ps) {
        var i = ps[0].dataIndex;
        return '<div style="font-weight:700;margin-bottom:4px">' + MESL[i] + '</div>' + fila(C.brent, 'Brent', nf(S.brent[i]) + ' USD/bbl') +
          fila(C.gasnac, 'Gas medio en centrales', nf(S.p_gas[i]) + (S.p_gas[i] == null ? '' : ' USD/MMBtu')) +
          fila(C.gasnac, 'Gas importado', nf(S.p_gas_imp[i]) + (S.p_gas_imp[i] == null ? '' : ' USD/MMBtu')) + fila(C.cmo, 'Costo marginal', nf(S.cmo[i]) + ' USD/MWh');
      } }),
      series: [
        linea('Brent', S.brent, C.brent, { xAxisIndex: 0, yAxisIndex: 0, areaStyle: { color: C.brent, opacity: 0.08 } }),
        linea('Gas medio en centrales', S.p_gas, C.gasnac, { xAxisIndex: 1, yAxisIndex: 1 }),
        linea('Gas importado', S.p_gas_imp, C.gasnac, { xAxisIndex: 1, yAxisIndex: 1, lineStyle: { width: 2, type: [6, 4], color: C.gasnac }, symbolSize: 6 }),
        linea('Costo marginal', S.cmo, C.cmo, { xAxisIndex: 2, yAxisIndex: 2, areaStyle: { color: C.cmo, opacity: 0.08 } })
      ]
    });
    tabla('t-paneles', ['Mes', 'Brent (USD/bbl)', 'Gas medio en centrales (USD/MMBtu)', 'Gas importado (USD/MMBtu)', 'Gasoil (USD/m³)', 'Costo marginal (USD/MWh)'],
      MES.map(function (m, i) { return [MESL[i], nf(S.brent[i]), nf(S.p_gas[i]), nf(S.p_gas_imp[i]), nf(S.p_go[i], 0), nf(S.cmo[i])]; }), 'MEM2026_petroleo_gas_costo_marginal.csv');
  }

  /* 4. gasto en combustibles */
  function gGasto() {
    crear('g-gasto', base({
      legend: { show: false }, grid: { left: 4, right: 18, top: 34, bottom: 4, containLabel: true },
      xAxis: ejeX(MES), yAxis: ejeY('MM USD'),
      tooltip: Object.assign(base({}).tooltip, { axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(44,88,78,.06)' } }, formatter: function (ps) {
        var i = ps[0].dataIndex; return '<div style="font-weight:700;margin-bottom:4px">' + MESL[i] + '</div>' + fila(i >= 4 && i <= 7 ? C.go : C.ctx, 'Gasto en combustibles', nf(S.gasto[i], 0) + ' MM USD') +
          fila('', 'Parte del total ene–nov', nf(S.gasto[i] / A.gasto * 100) + ' %');
      } }),
      series: [{ type: 'bar', barMaxWidth: 30, data: S.gasto.map(function (v, i) {
        var inv = i >= 4 && i <= 7;
        return { value: v, itemStyle: { color: inv ? C.go : C.ctx, borderRadius: [4, 4, 0, 0] }, label: { show: inv, position: 'top', color: T1, fontSize: 12, fontWeight: 700, formatter: function (p) { return nf(p.value, 0); } } };
      }) }]
    }));
    tabla('t-gasto', ['Mes', 'Gasto en combustibles (MM USD)', 'Parte del total'],
      MES.map(function (m, i) { return [MESL[i], nf(S.gasto[i], 0), nf(S.gasto[i] / A.gasto * 100) + ' %']; }).concat([['Total ene–nov', nf(A.gasto, 0), '100,0 %']]), 'MEM2026_gasto_combustibles.csv', true);
  }

  /* 5. gas a centrales y gasoil */
  function gGas() {
    crear('g-gas', base({
      xAxis: ejeX(MES), yAxis: ejeY('MMm³/d'),
      tooltip: Object.assign(base({}).tooltip, { axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(44,88,78,.06)' } }, formatter: tip('MMm³/d', 1, function (i) { return fila('', 'Total', nf(S.c_gas[i]) + ' MMm³/d'); }) }),
      series: [
        barra('Gas nacional', S.c_gas_nac, C.gasnac, { stack: 'g', itemStyle: { color: C.gasnac, borderColor: '#fff', borderWidth: 1 } }),
        barra('Gas importado', S.c_gas_imp, C.gasimp, { stack: 'g', itemStyle: { color: C.gasimp, borderColor: '#fff', borderWidth: 1, borderRadius: [4, 4, 0, 0] } })
      ]
    }));
    crear('g-gasoil', base({
      legend: { show: false }, grid: { left: 4, right: 18, top: 34, bottom: 4, containLabel: true },
      xAxis: ejeX(MES), yAxis: ejeY('miles de m³'),
      tooltip: Object.assign(base({}).tooltip, { axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(44,88,78,.06)' } }, formatter: function (ps) {
        var i = ps[0].dataIndex; return '<div style="font-weight:700;margin-bottom:4px">' + MESL[i] + '</div>' + fila(C.go, 'Gasoil', nf(S.c_go[i]) + ' mil m³') + fila('', 'Fuel oil', nf(S.c_fo[i], S.c_fo[i] < 0.1 && S.c_fo[i] > 0 ? 2 : 1) + ' mil t') + fila('', 'Precio del gasoil', nf(S.p_go[i], 0) + ' USD/m³');
      } }),
      series: [barra('Gasoil', S.c_go, C.go)]
    }));
    tabla('t-gas', ['Mes', 'Gas nacional (MMm³/d)', 'Gas importado (MMm³/d)', 'Gas total (MMm³/d)', 'Gasoil (mil m³)', 'Fuel oil (mil t)'],
      MES.map(function (m, i) { return [MESL[i], nf(S.c_gas_nac[i]), nf(S.c_gas_imp[i]), nf(S.c_gas[i]), nf(S.c_go[i]), nf(S.c_fo[i], 2)]; }), 'MEM2026_consumo_combustibles.csv');
  }

  /* 6. generación por fuente */
  var FUENTES = [['g_nuc', 'Nuclear', C.nuc], ['g_ter', 'Térmica', C.ter], ['g_hid', 'Hidráulica > 50 MW', C.hid], ['g_ley', 'Renovable', C.ley], ['g_imp', 'Importación', C.imp]];
  function optGen(pc) {
    return base({
      xAxis: ejeX(MES), yAxis: ejeY(pc ? '% de la oferta' : 'GWh', pc ? { max: 100 } : {}),
      tooltip: Object.assign(base({}).tooltip, { axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(44,88,78,.06)' } }, formatter: function (ps) {
        var i = ps[0].dataIndex, h = '<div style="font-weight:700;margin-bottom:4px">' + MESL[i] + ' · oferta ' + nf(S.oferta[i], 0) + ' GWh</div>';
        FUENTES.slice().reverse().forEach(function (f) { h += fila(f[2], f[1], nf(S[f[0]][i], 0) + ' GWh · ' + nf(S[f[0]][i] / S.oferta[i] * 100) + ' %'); });
        return h;
      } }),
      series: FUENTES.map(function (f, j) {
        return barra(f[1], S[f[0]].map(function (v, i) { return pc ? Math.round(v / S.oferta[i] * 1000) / 10 : v; }), f[2],
          { stack: 's', barMaxWidth: 34, itemStyle: { color: f[2], borderColor: '#fff', borderWidth: 1, borderRadius: j === FUENTES.length - 1 ? [4, 4, 0, 0] : 0 } });
      })
    });
  }
  function gGen() {
    crear('g-gen', optGen(false));
    tabla('t-gen', ['Mes', 'Térmica', 'Hidráulica > 50 MW', 'Renovable', 'Nuclear', 'Importación', 'Oferta total', 'Térmica (%)'],
      MES.map(function (m, i) { return [MESL[i], nf(S.g_ter[i], 0), nf(S.g_hid[i], 0), nf(S.g_ley[i], 0), nf(S.g_nuc[i], 0), nf(S.g_imp[i], 0), nf(S.oferta[i], 0), nf(S.g_ter[i] / S.oferta[i] * 100)]; })
        .concat([['Total ene–nov', nf(A.g_ter, 0), nf(A.g_hid, 0), nf(A.g_ley, 0), nf(A.g_nuc, 0), nf(A.g_imp, 0), nf(A.oferta, 0), nf(A.g_ter_pct)]]), 'MEM2026_generacion_por_fuente_GWh.csv', true);
    var tot = [['g_ter', 'Térmica', C.ter], ['g_hid', 'Hidráulica > 50 MW', C.hid], ['g_ley', 'Renovable', C.ley], ['g_nuc', 'Nuclear', C.nuc], ['g_imp', 'Importación', C.imp]];
    $('seg-anio').innerHTML = tot.map(function (f) { return '<div style="flex:0 0 ' + A[f[0] + '_pct'] + '%;background:' + f[2] + '" title="' + f[1] + ': ' + nf(A[f[0] + '_pct']) + ' %"></div>'; }).join('');
    $('ley-anio').innerHTML = tot.map(function (f) { return '<span><i style="background:' + f[2] + '"></i>' + f[1] + ' <b>' + nf(A[f[0] + '_pct']) + ' %</b></span>'; }).join('');
  }

  /* 7. demanda */
  function gDem() {
    var v = MES.map(function (m, i) { return (S.dem[i] / Y.dem[i] - 1) * 100; });
    crear('g-dem', base({
      xAxis: ejeX(MES), yAxis: ejeY('GWh'),
      tooltip: Object.assign(base({}).tooltip, { axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(44,88,78,.06)' } }, formatter: tip('GWh', 0, function (i) { return fila('', 'Variación', sg(v[i]) + ' %'); }) }),
      series: [barra('2025', Y.dem.slice(0, 11), C.ctx, { barMaxWidth: 18, barGap: '12%' }), barra('2026', S.dem, C.pos, { barMaxWidth: 18 })]
    }));
    crear('g-demvar', base({
      legend: { show: false }, grid: { left: 4, right: 18, top: 34, bottom: 4, containLabel: true },
      xAxis: ejeX(MES, { axisLine: { show: false }, axisLabel: { color: T2, fontSize: 12, interval: 0, hideOverlap: true } }),
      yAxis: ejeY('% interanual', { min: -12, max: 14, interval: 4, axisLabel: { color: T2, fontSize: 12, formatter: function (x) { return sg(x, 0); } } }),
      tooltip: Object.assign(base({}).tooltip, { axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(44,88,78,.06)' } }, formatter: function (ps) {
        var i = ps[0].dataIndex; return '<div style="font-weight:700;margin-bottom:4px">' + MESL[i] + '</div>' + fila(v[i] >= 0 ? C.pos : C.neg, 'Demanda vs. 2025', sg(v[i]) + ' %') + fila('', 'Diferencia', sg(S.dem[i] - Y.dem[i], 0) + ' GWh');
      } }),
      series: [{ type: 'bar', barMaxWidth: 26, data: v.map(function (x) {
        return { value: Math.round(x * 10) / 10, itemStyle: { color: x >= 0 ? C.pos : C.neg, borderRadius: x >= 0 ? [4, 4, 0, 0] : [0, 0, 4, 4] },
          label: { show: Math.abs(x) >= 5, position: x >= 0 ? 'top' : 'bottom', color: T1, fontSize: 12, fontWeight: 700, formatter: function (p) { return sg(p.value); } } };
      }), markLine: { silent: true, symbol: 'none', label: { show: false }, lineStyle: { color: T3, width: 1, type: 'solid' }, data: [{ yAxis: 0 }] } }]
    }));
    tabla('t-dem', ['Mes', 'Demanda 2025 (GWh)', 'Demanda 2026 (GWh)', 'Variación', 'Potencia máxima 2026 (MW)'],
      MES.map(function (m, i) { return [MESL[i], nf(Y.dem[i], 0), nf(S.dem[i], 0), sg(v[i]) + ' %', nf(S.potmax[i], 0)]; })
        .concat([['Total ene–nov', nf(A.dem_25, 0), nf(A.dem, 0), sg(A.dem_var) + ' %', '']]), 'MEM2026_demanda.csv', true);
  }

  /* 8. tres mercados en energía */
  var a13 = Y.m_asig_nov_dic.concat(S.m_asig), m13 = Y.m_mat_nov_dic.concat(S.m_mat), s13 = Y.m_spot_nov_dic.concat(S.m_spot);
  var o13 = a13.map(function (x, i) { return x + m13[i] + s13[i]; });
  var MK = [['Asignada', a13, C.asig], ['Contratos (MAT)', m13, C.mat], ['Spot', s13, C.spot]];
  function optMer(pc) {
    return base({
      xAxis: ejeX(MES13, { axisLabel: { color: T2, fontSize: 12, interval: movil ? 1 : 0 } }), yAxis: ejeY(pc ? '% de la oferta' : 'GWh', pc ? { max: 100 } : {}),
      tooltip: Object.assign(base({}).tooltip, { axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(44,88,78,.06)' } }, formatter: function (ps) {
        var i = ps[0].dataIndex, h = '<div style="font-weight:700;margin-bottom:4px">' + MES13[i] + ' · ' + nf(o13[i], 0) + ' GWh</div>';
        MK.slice().reverse().forEach(function (f) { h += fila(f[2], f[0], nf(f[1][i], 0) + ' GWh · ' + nf(f[1][i] / o13[i] * 100) + ' %'); });
        return h;
      } }),
      series: MK.map(function (f, j) {
        return barra(f[0], f[1].map(function (v, i) { return pc ? Math.round(v / o13[i] * 1000) / 10 : v; }), f[2],
          { stack: 'm', barMaxWidth: 34, itemStyle: { color: f[2], borderColor: '#fff', borderWidth: 1, borderRadius: j === 2 ? [4, 4, 0, 0] : 0 } });
      })
    });
  }
  function gMer() {
    crear('g-mer', optMer(true));
    tabla('t-mer', ['Mes', 'Asignada (GWh)', 'MAT (GWh)', 'Spot (GWh)', 'Total (GWh)', 'Asignada %', 'MAT %', 'Spot %'],
      MES13.map(function (m, i) { return [m, nf(a13[i], 0), nf(m13[i], 0), nf(s13[i], 0), nf(o13[i], 0), nf(a13[i] / o13[i] * 100), nf(m13[i] / o13[i] * 100), nf(s13[i] / o13[i] * 100)]; }), 'MEM2026_tres_mercados_GWh.csv');
  }

  /* conmutadores */
  function conmutar(idc, idg, f) {
    var c = $(idc); if (!c) return;
    c.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      Array.prototype.forEach.call(c.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      if (G[idg]) G[idg].setOption(conUnidad(f(b.dataset.v === 'pct')), true);
    });
  }

  /* ------------------------------------------------------------ mes a mes */
  var selM = 5;
  function pintarMes() {
    var i = selM;
    Array.prototype.forEach.call($('meses').children, function (b, j) { b.classList.toggle('on', j === i); b.setAttribute('aria-pressed', j === i); });
    $('mm-tit').textContent = MESL[i].charAt(0).toUpperCase() + MESL[i].slice(1) + ' de 2026';
    var k = [
      ['Monómico spot', nf(S.spot[i]), 'USD/MWh', sg((S.spot[i] / Y.spot[i] - 1) * 100) + ' % vs. ' + MES[i] + '-25'],
      ['Asignada · MAT', nf(S.asig[i]) + ' · ' + nf(S.mat[i]), 'USD/MWh', 'costo de la energía asignada y precio medio de contratos'],
      ['Costo marginal medio', nf(S.cmo[i]), 'USD/MWh', 'tipo de cambio ' + nf(S.tc[i], 0) + ' $/USD'],
      ['Demanda', nf(S.dem[i], 0), 'GWh', sg((S.dem[i] / Y.dem[i] - 1) * 100) + ' % interanual' + (S.potmax[i] ? ' · pico ' + nf(S.potmax[i], 0) + ' MW' : '')],
      ['Brent', nf(S.brent[i]), 'USD/bbl', 'serie EIA publicada por CAMMESA'],
      ['Gas en centrales', nf(S.p_gas[i]), S.p_gas[i] == null ? '' : 'USD/MMBtu', S.p_gas_imp[i] == null ? 'el resumen de noviembre no informa el precio medio' : 'importado: ' + nf(S.p_gas_imp[i]) + ' USD/MMBtu'],
      ['Gas consumido', nf(S.c_gas[i]), 'MMm³/d', 'importado: ' + nf(S.c_gas_imp[i]) + ' · gasoil: ' + nf(S.c_go[i]) + ' mil m³'],
      ['Gasto en combustibles', nf(S.gasto[i], 0), 'MM USD', nf(S.gasto[i] / A.gasto * 100) + ' % del total ene–nov']
    ];
    $('mm-ind').innerHTML = k.map(function (x) { return '<div class="ind"><div class="r">' + x[0] + '</div><div class="v">' + x[1] + '<small>' + x[2] + '</small></div><div class="c">' + x[3] + '</div></div>'; }).join('');
    var gen = [['g_ter', 'Térmica', C.ter], ['g_hid', 'Hidráulica > 50 MW', C.hid], ['g_ley', 'Renovable', C.ley], ['g_nuc', 'Nuclear', C.nuc], ['g_imp', 'Importación', C.imp]];
    $('mm-gen-t').innerHTML = '<span>Con qué se generó</span><span class="num">oferta ' + nf(S.oferta[i], 0) + ' GWh</span>';
    $('mm-gen').innerHTML = gen.map(function (f) { return '<div style="flex:0 0 ' + (S[f[0]][i] / S.oferta[i] * 100).toFixed(2) + '%;background:' + f[2] + '"></div>'; }).join('');
    $('mm-gen-l').innerHTML = gen.map(function (f) { return '<span><i style="background:' + f[2] + '"></i>' + f[1] + ' <b>' + nf(S[f[0]][i] / S.oferta[i] * 100) + ' %</b></span>'; }).join('');
    var mk = [['m_asig', 'Asignada', C.asig], ['m_mat', 'Contratos (MAT)', C.mat], ['m_spot', 'Spot', C.spot]];
    $('mm-mer-t').innerHTML = '<span>En qué mercado se liquidó</span><span class="num">Res. SE 400/2025</span>';
    $('mm-mer').innerHTML = mk.map(function (f) { return '<div style="flex:0 0 ' + (S[f[0]][i] / S.oferta[i] * 100).toFixed(2) + '%;background:' + f[2] + '"></div>'; }).join('');
    $('mm-mer-l').innerHTML = mk.map(function (f) { return '<span><i style="background:' + f[2] + '"></i>' + f[1] + ' <b>' + nf(S[f[0]][i] / S.oferta[i] * 100) + ' %</b> · ' + nf(S[f[0]][i], 0) + ' GWh</span>'; }).join('');
    var hs = HITOS.filter(function (h) { return h.m === i; });
    $('mm-que').innerHTML = hs.length ? hs.map(function (h) { return '<li><div class="f">' + h.f + ' · ' + KN[h.k] + '</div><b>' + h.t + '</b></li>'; }).join('')
      : '<li style="color:#5C6B66">Sin hitos regulatorios ni de combustibles relevados para este mes.</li>';
  }
  function mesAMes() {
    $('meses').innerHTML = MES.map(function (m, i) { return '<button type="button" data-i="' + i + '">' + m + '</button>'; }).join('');
    $('meses').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { selM = +b.dataset.i; pintarMes(); } });
    pintarMes();
  }

  /* ------------------------------------------------------------ línea de tiempo */
  function lineaTiempo() {
    $('lt').innerHTML = HITOS.map(function (h) {
      return '<li class="' + h.k + '" data-k="' + h.k + '"><div class="f">' + h.f + '<span class="ins">' + KN[h.k] + '</span></div><h4>' + h.t + '</h4><p>' + h.x + '</p><div class="fu">Fuente: ' + fuHtml(h.fu) + '</div></li>';
    }).join('');
    var n = { todo: HITOS.length }; HITOS.forEach(function (h) { n[h.k] = (n[h.k] || 0) + 1; });
    var ch = [['todo', 'Todo', ''], ['reg', KN.reg, '#3A7060'], ['com', KN.com, '#f47230'], ['mer', KN.mer, '#257de0']];
    $('lt-chips').innerHTML = ch.map(function (c, i) { return '<button type="button" class="chip' + (i ? '' : ' on') + '" data-k="' + c[0] + '" aria-pressed="' + (!i) + '">' + (c[2] ? '<i style="background:' + c[2] + '"></i>' : '') + c[1] + ' · ' + n[c[0]] + '</button>'; }).join('');
    $('lt-chips').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      Array.prototype.forEach.call($('lt-chips').children, function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      Array.prototype.forEach.call($('lt').children, function (li) { li.hidden = b.dataset.k !== 'todo' && li.dataset.k !== b.dataset.k; });
    });
  }

  /* ------------------------------------------------------------ navegación */
  function navegar() {
    var nav = $('pestanas'), as = nav.querySelectorAll('a'), act = null;
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { act = e.target.id; } });
      Array.prototype.forEach.call(as, function (a) {
        var on = a.getAttribute('href') === '#' + act; a.classList.toggle('activa', on);
        if (on) nav.scrollTo({ left: a.offsetLeft - 60, behavior: 'smooth' });
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    Array.prototype.forEach.call(document.querySelectorAll('main section[id]'), function (s) { obs.observe(s); });
  }

  /* ------------------------------------------------------------ inicio */
  window.iniciar = function () {
    indicadores(); lecturas();
    gPrincipal(); gMercadosPrecio(); gPaneles(); gGasto(); gGas(); gGen(); gDem(); gMer();
    conmutar('c-gen', 'g-gen', optGen); conmutar('c-mer', 'g-mer', optMer);
    mesAMes(); lineaTiempo(); navegar();
    if (!window.echarts) document.body.classList.add('sin-graf');
    var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { for (var k in G) G[k].resize(); }, 120); });
    window.__listo = true;
  };
})();
