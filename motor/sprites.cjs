// motor/sprites.cjs — saca del motor de canvas los personajes y la utilería como PNG transparentes
// para animarlos en HyperFrames (formato nuevo desde el Cap 10 / Ep 6).
// Uso (desde la raíz):  NODE_PATH=$(npm root -g) node motor/sprites.cjs cap9 cap10/assets/img
//   el primer argumento es el capítulo cuyo ep.js tiene los personajes (cap9 = el de enfrente; en5 = el hermanito).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [src, outRel] = process.argv.slice(2);
const OUT = path.resolve(outRel);
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve(src, 'index.html'));
  await p.evaluate(() => window.ready);
  const shots = await p.evaluate(() => {
    const t = .4, R = {};
    const png = (w, h, fn) => onCanvas(off(w, h), fn).toDataURL('image/png');
    const you = o => () => pawnChar(450, 1060, 3, { c: 'you', shadow: false, t, ...o });
    R.you_wow = png(900, 1100, you({ pose: 'up', face: 'wow' }));
    R.you_sweat = png(900, 1100, you({ pose: 'sad', face: 'sad', sweat: true }));
    R.you_happy = png(900, 1100, you({ pose: 'up', face: 'happy' }));
    R.you_hold = png(900, 1100, you({ pose: 'hold', face: 'smile' }));
    R.you_point = png(900, 1100, you({ pose: 'give', face: 'happy' }));
    R.bills = png(360, 300, () => bills(180, 270, 1.8, 6));
    R.coin = png(120, 120, () => coin2(60, 60, 48, 0));
    for (const c of ['blue', 'green', 'orange']) R['cust_' + c] = png(900, 1100, () => pawnChar(450, 1060, 3, { c, pose: 'up', face: 'happy', shadow: false, t }));
    if (typeof rival === 'function') {
      R.rival_laugh = png(900, 1100, () => rival(450, 1060, 3, t, { pose: 'up', face: 'happy', label: false }));
      R.rival_hard = png(900, 1100, () => rival(450, 1060, 3, t, { pose: 'hold', face: 'sad', sweat: true, hard: true, label: false }));
      R.rival_give = png(900, 1100, () => rival(450, 1060, 3, t, { pose: 'give', face: 'sad', label: false }));          // Cap 11: se queja
      R.rival_hold = png(900, 1100, () => rival(450, 1060, 3, t, { pose: 'hold', face: 'wow', sweat: true, label: false })); // Cap 11: a escondidas
    }
    if (typeof brother === 'function') {
      R.bro_happy = png(900, 1100, () => brother(450, 1060, 3, t, { pose: 'up', face: 'happy', shades: true, label: false }));
      R.bro_give = png(900, 1100, () => brother(450, 1060, 3, t, { pose: 'give', face: 'happy', shades: true, label: false }));
      R.bro_wow = png(900, 1100, () => brother(450, 1060, 3, t, { pose: 'idle', face: 'wow', label: false }));
      R.bro_hold = png(900, 1100, () => brother(450, 1060, 3, t, { pose: 'hold', face: 'happy', shades: true, label: false })); // Ep 7: come en cámara
    }
    return R;
  });
  for (const [k, v] of Object.entries(shots)) fs.writeFileSync(path.join(OUT, k + '.png'), Buffer.from(v.split(',')[1], 'base64'));
  console.log('sprites:', Object.keys(shots).join(', '));
  await b.close();
})();
