const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve(process.env.PAGE || 'index.html')); await p.evaluate(() => window.ready);
  for (const t of process.argv.slice(2).map(Number)) { const d = await p.evaluate(t => { drawOut(t); return document.getElementById('c').toDataURL('image/jpeg', .9); }, t); fs.writeFileSync(`stills/${process.env.PFX || ''}o_${t}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
  await b.close(); })();
