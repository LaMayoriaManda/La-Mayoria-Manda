const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve('index.html')); await p.evaluate(() => window.ready);
  const png = await p.evaluate(() => {
    const c = document.querySelector('canvas'); ctx = c.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const t = 6.3;
    // blurred board behind (the fork and the trophy path)
    const bg = onCanvas(off(W, H), () => { ctx.fillStyle = '#86d16f'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(540, 1050); ctx.scale(1.1, 1.1); ctx.translate(-540, -760); ctx.drawImage(BG.world, WX0, WY0); ctx.restore(); });
    ctx.drawImage(blurred(bg, 9), 0, 0);
    ctx.fillStyle = 'rgba(15,20,35,.18)'; ctx.fillRect(0, 0, W, H);
    // the three choices floating around you
    const opts = [['A', K.blue, 230, 930, -.12], ['B', K.pink, 540, 800, 0], ['C', K.orange, 850, 930, .12]];
    for (const [L, col, x, y, r] of opts) withT(x, y, 1, () => { circle(8, 10, 105, 'rgba(0,0,0,.3)', 0); circle(0, 0, 105, col, 11); txt(L, 0, 8, 140, '#fff', 'center', { stroke: 18, strokeColor: K.ink }); }, r);
    pawnChar(540, 1700, 2.75, { pose: 'up', face: 'wow', t, shadow: false });
    // title
    const g = ctx.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, 'rgba(10,14,30,.85)'); g.addColorStop(1, 'rgba(10,14,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 760);
    withT(540, 160, 1, () => { const tx = 'THE COMMENTS DECIDE', w = tw(tx, 44) + 70; rr(-w / 2, -40, w, 80, 40); fillStroke(K.gold, 7, K.ink); txt(tx, 0, 3, 44, K.ink); });
    withT(262, 390, 1, () => txt('$100', 0, 0, 150, K.green, 'center', { stroke: 26, strokeColor: K.ink }), -.05);
    arrowR(540, 395, .85, '#fff');
    withT(805, 390, 1, () => txt('$1M?', 0, 0, 150, K.gold, 'center', { stroke: 26, strokeColor: K.ink }), .05);
    withT(540, 1800, 1, () => { const tx = 'EP. 1 · YOU DECIDE', w = tw(tx, 52) + 90; rr(-w / 2, -54, w, 108, 54); fillStroke('#ff2d2d', 8, K.ink); txt(tx, 0, 4, 52, '#fff'); });
    vignette(.3);
    return c.toDataURL('image/png');
  });
  require('fs').writeFileSync('out/thumbnail_ep1.png', Buffer.from(png.split(',')[1], 'base64'));
  await b.close();
})();
