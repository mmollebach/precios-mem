// Genera el carrusel (PDF + láminas PNG) y og.png con Chrome sin ventana.
// Uso: python3 fuente/build_carrusel.py && node fuente/carrusel.js
// Requiere Node con Playwright (npm i playwright) y Chrome/Chromium instalado.
const path = require('path');
let pw; try { pw = require('playwright'); } catch (e) { pw = require('/opt/npm-tools/node_modules/playwright'); }
const R = __dirname, RAIZ = path.dirname(R), u = f => 'file://' + path.join(R, '_tmp', f);
(async () => {
  const opt = { args: ['--no-sandbox'] }; if (require('fs').existsSync('/usr/bin/google-chrome')) opt.executablePath = '/usr/bin/google-chrome';
  const b = await pw.chromium.launch(opt), errs = [];
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(u('carrusel.html')); await p.waitForFunction('window.__listo === true'); await p.waitForTimeout(500);
  const ls = await p.$$('.s'), ovf = await p.$$eval('.s', x => x.map(e => e.scrollHeight - e.clientHeight));
  for (let i = 0; i < ls.length; i++) await ls[i].screenshot({ path: path.join(RAIZ, 'carrusel', `lamina_${i + 1}.png`) });
  await p.pdf({ path: path.join(RAIZ, 'carrusel', 'Resumen_MEM_2026_carrusel_LinkedIn.pdf'), width: '1080px', height: '1350px', printBackground: true, preferCSSPageSize: true });
  const q = await b.newPage({ viewport: { width: 1200, height: 627 }, deviceScaleFactor: 1 });
  await q.goto(u('og.html')); await q.waitForFunction('window.__listo === true'); await q.waitForTimeout(300);
  await q.screenshot({ path: path.join(RAIZ, 'og.png') });
  console.log(JSON.stringify({ laminas: ls.length, desborde: ovf, errores: errs }));
  await b.close();
})();
