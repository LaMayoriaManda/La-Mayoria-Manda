const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve(process.env.PAGE || 'index.html')); await p.evaluate(() => window.ready);
  const w = await p.evaluate(() => ({ S: WARP_S, O: WARP_O, dur: WARP_O[WARP_O.length - 1], scn: SCN_OUT }));
  fs.writeFileSync(process.argv[2] || 'out/warp_default.json', JSON.stringify(w)); console.log(JSON.stringify(w)); await b.close(); })();
