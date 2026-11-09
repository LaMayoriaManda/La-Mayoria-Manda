const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 800, height: 800 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.resolve('index.html')); await p.evaluate(() => window.ready);
  for (const [n, f] of [['avatar_majority_rules.png', 'renderAvatar'], ['banner_majority_rules.png', 'renderBanner']]) { const d = await p.evaluate(f => window[f](), f); fs.writeFileSync(n, Buffer.from(d.split(',')[1], 'base64')); }
  await b.close(); })();
