const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 800, height: 800 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.resolve('index.html')); await p.evaluate(() => window.ready);
  const d = await p.evaluate(() => window.renderFbCoverES()); fs.writeFileSync('portada_facebook_la_mayoria_manda.png', Buffer.from(d.split(',')[1], 'base64'));
  await b.close(); })();
