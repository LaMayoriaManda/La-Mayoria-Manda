const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.addInitScript(() => { window.__S = new Set(); });
  p.on('pageerror', e => console.log('PAGE ERROR:', e.message));
  await p.goto('file://' + path.resolve(process.env.PAGE || 'index.html')); await p.evaluate(() => window.ready);
  const out = await p.evaluate(() => { for (const f of ['drawCaption', 'drawCaptionTimed', 'drawChunk', 'captions', 'captionsOut', 'captionsStory']) if (typeof window[f] === 'function') window[f] = () => {}; window.__HARVEST = true; const E = typeof END !== 'undefined' ? END : 80; for (let t = 0; t <= E; t += 0.05) { try { draw(t); } catch (e) {} } window.__HARVEST = false; return [...window.__S]; });
  fs.writeFileSync(process.argv[2], JSON.stringify(out.sort(), null, 1)); console.log(out.length); await b.close();
})();
