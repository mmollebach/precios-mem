/* Hitos de 2026 (regulación, combustibles, mercado): los comparten la página y el librito.
   Cada hito: f fecha · m índice del mes (0 = enero; -1 = antes de 2026; 11 = diciembre) · k tipo · g 1 si va en el gráfico principal ·
   t título · x texto · fu fuentes [nombre, enlace o null]. */
window.crearHitos = function (D, nf) {
  'use strict';
  var S = D.s, Y = D.y25, A = D.agg;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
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

  return { HITOS: HITOS, KN: KN, FU: FU, fuHtml: fuHtml };
};
