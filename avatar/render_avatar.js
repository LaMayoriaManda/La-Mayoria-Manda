const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 800, height: 800 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.resolve('index.html')); await p.evaluate(() => window.ready);
  for (const n of ['saludo', 'decide', 'millon']) { const d = await p.evaluate(n => window.renderV(n), n); fs.writeFileSync(`perfil_${n}.png`, Buffer.from(d.split(',')[1], 'base64')); }
  await b.close(); })();
