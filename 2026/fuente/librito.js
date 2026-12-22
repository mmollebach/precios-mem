// Genera el librito en PDF (A4) con Chrome sin ventana.
// Uso: python3 fuente/build_librito.py && node fuente/librito.js
const path = require('path'), fs = require('fs');
let pw; try { pw = require('playwright'); } catch (e) { pw = require('/opt/npm-tools/node_modules/playwright'); }
const R = __dirname, RAIZ = path.dirname(R);
(async () => {
  const opt = { args: ['--no-sandbox'] }; if (fs.existsSync('/usr/bin/google-chrome')) opt.executablePath = '/usr/bin/google-chrome';
  const b = await pw.chromium.launch(opt), errs = [];
  const p = await b.newPage({ viewport: { width: 1240, height: 1754 }, deviceScaleFactor: 1 });
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + path.join(R, '_tmp', 'librito.html')); await p.waitForFunction('window.__listo === true'); await p.waitForTimeout(600);
  const desborde = await p.evaluate('window.__desborde'), n = desborde.length;
  if (process.argv[2]) { fs.mkdirSync(process.argv[2], { recursive: true }); const ps = await p.$$('.pg'); for (let i = 0; i < n; i++) await ps[i].screenshot({ path: path.join(process.argv[2], `p${String(i + 1).padStart(2, '0')}.png`) }); }
  await p.pdf({ path: path.join(RAIZ, 'Resumen_MEM_2026_librito.pdf'), format: 'A4', scale: 0.64, printBackground: true, preferCSSPageSize: false, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  console.log(JSON.stringify({ paginas: n, desborde, errores: errs }));
  await b.close();
})();
