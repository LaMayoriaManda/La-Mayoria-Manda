// pruebas/cap9-nuevo/tools/sprites.cjs — saca del motor del canal (cap9/ep.js) los personajes, utilería y fondos
// como PNG con fondo transparente, para animarlos en HyperFrames con cámara y profundidad.
// Uso (desde la raíz del repositorio):  NODE_PATH=$(npm root -g) node pruebas/cap9-nuevo/tools/sprites.cjs
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const OUT = path.resolve(__dirname, '../assets/img');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve(__dirname, '../../../cap9/index.html'));
  await p.evaluate(() => window.ready);
  const shots = await p.evaluate(() => {
    const t = .4, R = {};
    const png = (w, h, fn) => onCanvas(off(w, h), fn).toDataURL('image/png');
    R.rival_give = png(900, 1100, () => rival(450, 1060, 3, t, { pose: 'give', face: 'happy', label: false }));
    R.rival_laugh = png(900, 1100, () => rival(450, 1060, 3, t, { pose: 'up', face: 'happy', label: false }));
    R.rival_hard = png(900, 1100, () => rival(450, 1060, 3, t, { pose: 'hold', face: 'sad', sweat: true, hard: true, label: false }));
    R.you_up = png(900, 1100, () => pawnChar(450, 1060, 3, { c: 'you', pose: 'up', face: 'happy', shadow: false, t }));
    R.you_give = png(900, 1100, () => pawnChar(450, 1060, 3, { c: 'you', pose: 'give', face: 'smile', shadow: false, t }));
    R.you_box = png(900, 1100, () => { pawnChar(450, 1060, 3, { c: 'you', pose: 'hold', face: 'smile', shadow: false, t }); mysteryBox(450, 880, 1.25, 0, t); });
    R.cheque = png(700, 340, () => cheque(350, 170, 1, -.05));
    R.sign_tu = png(760, 220, () => factorySign(380, 110, 1, 0));
    R.sign_rival = png(760, 220, () => factorySign(380, 110, 1, 1));
    R.roller = png(100, 360, () => { rr(32, 8, 36, 184, 14); fillStroke('#e9e2ff', 6, K.ink); rr(44, 192, 12, 150, 4); fillStroke('#8a5a33', 4, K.ink); });
    R.box = png(560, 520, () => mysteryBox(280, 440, 2.2, 0, t));
    R.machine = png(640, 460, () => shoeMachine(320, 440, 1, t, 1));
    R.shoe = png(300, 160, () => yourShoe(150, 90, 1));
    R.logo = png(300, 300, () => logoBadge(150, 150, 5));
    R.coin = png(120, 120, () => coin2(60, 60, 48, 0));
    R.hatshoe = png(340, 300, () => hatShoe(170, 210, 1, 0));
    R.bg_out = buildFactoryOut().toDataURL('image/png');
    R.bg_out_blur = blurred(buildFactoryOut(), 7).toDataURL('image/png');
    R.bg_fact_blur = blurred(buildFactory(), 8).toDataURL('image/png');
    return R;
  });
  for (const [k, v] of Object.entries(shots)) fs.writeFileSync(path.join(OUT, k + '.png'), Buffer.from(v.split(',')[1], 'base64'));
  console.log('sprites:', Object.keys(shots).join(', '));
  await b.close();
})();
