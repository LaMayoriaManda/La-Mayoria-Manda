const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve('index.html')); await p.evaluate(() => window.ready);
  const png = await p.evaluate(() => {
    const c = document.querySelector('canvas'); ctx = c.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const t = 21.3, l3 = 1.0;
    ctx.drawImage(BG.homeB, 0, 0);
    for (let r = 0; r < 13; r++) for (let cc = 0; cc < 10; cc++) { if (r < 6 && cc > 1 && cc < 8) continue; shoeBox(50 + cc * 110, 1700 - r * 84, .82); }
    ctx.fillStyle = 'rgba(15,20,35,.22)'; ctx.fillRect(0, 0, W, H);
    // characters, big and centred
    pawnChar(300, 1640, 1.45, { pose: 'sad', face: 'sad', sweat: true, t, shadow: false });
    withT(300, 1290, 1, () => shoeBox(0, 0, .7));
    pawnChar(700, 1650, 2.2, { c: 'purple', pose: 'hold', face: 'sad', t, shadow: false });
    momExtras(700, 1650, 2.2, t, l3);
    // dark gradient behind the title
    const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(10,14,30,.85)'); g.addColorStop(1, 'rgba(10,14,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 900);
    withT(540, 150, 1, () => { const tx = 'TU CAMINO AL MILLÓN · CAP. 5', w = tw(tx, 34) + 50; rr(-w / 2, -32, w, 64, 32); fillStroke('#fff', 6, K.ink); txt(tx, 0, 2, 34, K.ink); });
    withT(540, 350, 1, () => txt('COMPRÉ', 0, 0, 120, '#fff', 'center', { stroke: 22, strokeColor: K.ink }), -.04);
    withT(540, 530, 1, () => txt('300 PARES', 0, 0, 168, K.gold, 'center', { stroke: 26, strokeColor: K.ink }), -.04);
    withT(560, 760, 1, () => { const w = tw('¡¿300?!', 110) + 90; rr(-w / 2, -80, w, 160, 46); fillStroke('#fff', 9, K.ink); ctx.beginPath(); ctx.moveTo(40, 76); ctx.lineTo(90, 170); ctx.lineTo(120, 76); fillStroke('#fff', 9, K.ink); rr(30, 64, 100, 14, 0); ctx.fillStyle = '#fff'; ctx.fill(); txt('¡¿300?!', 0, 4, 110, K.red); }, .05);
    // money jump pill at the bottom
    withT(540, 1780, 1, () => { const w = 760; rr(-w / 2, -70, w, 140, 70); fillStroke('#1d2b3a', 9, K.gold); txt('$9.000', -210, 4, 74, '#fff'); txt('→', -30, 0, 74, K.gold); txt('$25.000', 190, 4, 80, K.green, 'center', { stroke: 12, strokeColor: K.ink }); });
    vignette(.3);
    return c.toDataURL('image/png');
  });
  require('fs').writeFileSync('out/miniatura_cap5.png', Buffer.from(png.split(',')[1], 'base64'));
  await b.close();
})();
