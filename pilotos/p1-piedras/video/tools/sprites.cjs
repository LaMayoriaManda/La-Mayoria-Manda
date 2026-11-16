// pilotos/p1-piedras/video/tools/sprites.cjs — personajes, utilería y fondos del piloto 1 (la piedra mascota, 1975),
// dibujados con las funciones del motor del canal (lib.js, shared.js) en una paleta retro de los 70.
// Uso (desde la raíz del repositorio):  NODE_PATH=$(npm root -g) node pilotos/p1-piedras/video/tools/sprites.cjs
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const OUT = path.resolve(__dirname, '../assets/img');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve(__dirname, '../../../../cap9/index.html'));
  await p.evaluate(() => window.ready);
  const shots = await p.evaluate(() => {
    const R = {}, t = .4, png = (w, h, fn) => onCanvas(off(w, h), fn).toDataURL('image/png');
    const BROWN = '#7a4a2a', ROCK = '#9a9aa6', ROCK2 = '#7c7c88';
    // Gary: peón naranja con pelo de los 70, patillas y bigote
    function gary(x, y, s, o = {}) {
      pawnChar(x, y, s, { c: 'orange', t, shadow: false, ...o });
      const yy = y - (o.jump || 0);
      withT(x, yy, s, () => {
        ctx.beginPath(); ctx.arc(0, -170, 52, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(54, -150, 46, -132); ctx.lineTo(40, -150);
        ctx.quadraticCurveTo(0, -214, -40, -150); ctx.lineTo(-46, -132); ctx.quadraticCurveTo(-54, -150, -52, -170); ctx.closePath(); fillStroke(BROWN, 6, K.ink);
        ctx.beginPath(); ctx.moveTo(0, -142); ctx.quadraticCurveTo(-24, -152, -36, -132); ctx.quadraticCurveTo(-18, -138, 0, -132); ctx.quadraticCurveTo(18, -138, 36, -132); ctx.quadraticCurveTo(24, -152, 0, -142); ctx.fillStyle = BROWN; ctx.fill();
      });
    }
    function rock(x, y, s, o = {}) {   // la piedra (con ojitos: licencia de dibujo animado)
      withT(x, y, s, () => {
        ctx.beginPath(); ctx.moveTo(-70, 20); ctx.bezierCurveTo(-82, -30, -40, -62, 4, -60); ctx.bezierCurveTo(52, -58, 84, -26, 74, 14); ctx.bezierCurveTo(66, 44, -58, 50, -70, 20); ctx.closePath(); fillStroke(ROCK, 7, K.ink);
        ctx.beginPath(); ctx.ellipse(-22, -32, 22, 9, -.3, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
        for (const [dx, dy, r] of [[30, 18, 6], [-40, 10, 4], [48, -20, 4]]) { ctx.beginPath(); ctx.arc(dx, dy, r, 0, 7); ctx.fillStyle = ROCK2; ctx.fill(); }
        if (o.eyes !== false) { for (const ex of [-18, 18]) { circle(ex, -8, 11, '#fff', 4); circle(ex + 2, -6, 5, K.ink, 0); } if (o.smile) { ctx.beginPath(); ctx.arc(0, 8, 12, .15 * Math.PI, .85 * Math.PI); ctx.lineWidth = 4; ctx.strokeStyle = K.ink; ctx.stroke(); } }
      });
    }
    function box(x, y, s, o = {}) {    // la cajita de cartón con agujeros y paja
      withT(x, y, s, () => {
        rr(-150, -90, 300, 180, 10); fillStroke('#d9a066', 7, K.ink);
        for (let k = 0; k < 4; k++) circle(-96 + k * 64, -52, 10, '#5a3a22', 3);
        rr(-110, -10, 220, 70, 8); fillStroke('#fff4dd', 5, K.ink);
        txt('PIEDRA', 0, 14, 34, BROWN); txt('MASCOTA', 0, 46, 26, '#e8772e');
        if (o.open) {
          for (let k = 0; k < 16; k++) { const a = -Math.PI + k * Math.PI / 15; ctx.beginPath(); ctx.moveTo(-120 + k * 16, -88); ctx.lineTo(-120 + k * 16 + Math.cos(a) * 30, -88 - 26 - (k % 3) * 8); ctx.lineWidth = 5; ctx.strokeStyle = '#e8c56a'; ctx.stroke(); }
          withT(0, -118, .9, () => rock(0, 0, 1, { smile: true }));
          for (let k = 0; k < 10; k++) { ctx.beginPath(); ctx.moveTo(-110 + k * 22, -86); ctx.lineTo(-100 + k * 22, -104 - (k % 2) * 10); ctx.lineWidth = 5; ctx.strokeStyle = '#e8c56a'; ctx.stroke(); }
        }
      });
    }
    function manual(x, y, s) {
      withT(x, y, s, () => {
        rr(-120, -160, 240, 320, 12); fillStroke('#e8772e', 7, K.ink); rr(-100, -140, 200, 280, 8); fillStroke('#fff4dd', 5, K.ink);
        txt('MANUAL', 0, -90, 40, BROWN); txt('DE TU', 0, -50, 26, BROWN); txt('PIEDRA', 0, -14, 40, '#e8772e');
        withT(0, 70, .9, () => rock(0, 0, 1, { smile: true }));
      });
    }
    const bowl = () => { ctx.beginPath(); ctx.moveTo(-60, -10); ctx.lineTo(60, -10); ctx.lineTo(44, 30); ctx.lineTo(-44, 30); ctx.closePath(); fillStroke('#e85a4f', 6, K.ink); ctx.beginPath(); ctx.ellipse(0, -10, 60, 14, 0, 0, 7); fillStroke('#c94a40', 5, K.ink); for (const [dx, dy] of [[-20, -16], [4, -20], [26, -14]]) circle(dx, dy, 9, '#a0522d', 3); };
    const poop = () => { for (const [y0, r] of [[22, 46], [-10, 36], [-38, 24]]) { ctx.beginPath(); ctx.ellipse(0, y0, r, r * .55, 0, 0, 7); fillStroke('#8a5a33', 6, K.ink); } ctx.beginPath(); ctx.moveTo(-4, -56); ctx.quadraticCurveTo(10, -72, 4, -82); ctx.lineWidth = 6; ctx.strokeStyle = K.ink; ctx.stroke(); };
    const leash = () => { ctx.beginPath(); ctx.moveTo(-60, 40); ctx.bezierCurveTo(-20, -60, 40, 60, 60, -40); ctx.lineWidth = 12; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#e8772e'; ctx.stroke(); circle(60, -44, 16, '#e8b730', 5); };
    function gift(x, y, s) { withT(x, y, s, () => { rr(-90, -60, 180, 140, 10); fillStroke('#e85a4f', 7, K.ink); rr(-14, -60, 28, 140, 0); ctx.fillStyle = '#e8b730'; ctx.fill(); rr(-100, -80, 200, 40, 8); fillStroke('#c94a40', 6, K.ink); rr(-14, -80, 28, 40, 0); ctx.fillStyle = '#e8b730'; ctx.fill(); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 30, -96, 30, 16, sd * .5, 0, 7); fillStroke('#e8b730', 5, K.ink); } }); }
    function tree(x, y, s) { withT(x, y, s, () => { rr(-24, -40, 48, 60, 6); fillStroke(BROWN, 5, K.ink); for (const [w, yy] of [[220, -60], [170, -170], [120, -270]]) { ctx.beginPath(); ctx.moveTo(-w / 2, yy); ctx.lineTo(w / 2, yy); ctx.lineTo(0, yy - 150); ctx.closePath(); fillStroke('#2a9d8f', 6, K.ink); } starPath(0, -430, 30); fillStroke('#e8b730', 5, K.ink); for (const [dx, dy, c] of [[-50, -90, '#e85a4f'], [40, -130, '#e8b730'], [-20, -210, '#fff'], [30, -290, '#e85a4f'], [-60, -150, '#fff']]) circle(dx, dy, 12, c, 4); }); }
    function bin(x, y, s) { withT(x, y, s, () => { for (let k = 0; k < 9; k++) withT(-110 + (k % 5) * 55, -60 - Math.floor(k / 5) * 40, .55, () => rock(0, 0, 1, { eyes: k % 3 === 0 })); ctx.beginPath(); ctx.moveTo(-160, -40); ctx.lineTo(160, -40); ctx.lineTo(130, 120); ctx.lineTo(-130, 120); ctx.closePath(); fillStroke('#8a90a0', 7, K.ink); rr(-120, 10, 240, 60, 8); fillStroke('#e85a4f', 5, K.ink); txt('LIQUIDACIÓN', 0, 42, 34, '#fff'); }); }
    function buildBar() { // un bar de 1975: papel tapiz naranja y marrón, barra de madera
      return onCanvas(off(W, H), () => {
        ctx.fillStyle = '#f2d7a6'; ctx.fillRect(0, 0, W, H);
        for (let x = -60; x < W + 60; x += 120) { ctx.fillStyle = '#e8772e'; ctx.fillRect(x, 0, 50, 1240); ctx.fillStyle = '#c95f20'; ctx.fillRect(x + 50, 0, 12, 1240); }
        for (let y = 140; y < 1240; y += 180) for (let x = 85; x < W; x += 240) { circle(x, y, 34, '#e8b730', 6); circle(x, y, 16, '#f2d7a6', 4); }
        rr(-10, 1240, W + 20, 70, 10); fillStroke('#8a5a33', 8, K.ink); rr(-10, 1310, W + 20, 610, 0); fillStroke(BROWN, 8, K.ink);
        for (let x = 60; x < W; x += 180) { rr(x, 1360, 120, 500, 10); ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fill(); }
      });
    }
    function buildBench() { // taller: tablero de herramientas y mesa de madera
      return onCanvas(off(W, H), () => {
        ctx.fillStyle = '#e9dcc0'; ctx.fillRect(0, 0, W, H);
        rr(60, 160, 960, 900, 16); fillStroke('#c9a67a', 8, K.ink);
        for (let y = 210; y < 1040; y += 50) for (let x = 110; x < 1000; x += 50) { ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fillStyle = '#8a6a44'; ctx.fill(); }
        rr(-10, 1260, W + 20, 80, 10); fillStroke('#a8693a', 8, K.ink); rr(-10, 1340, W + 20, 580, 0); fillStroke('#7a4a2a', 8, K.ink);
      });
    }
    R.gary = png(900, 1100, () => gary(450, 1060, 3, { pose: 'idle', face: 'smile' }));
    R.gary_say = png(900, 1100, () => gary(450, 1060, 3, { pose: 'give', face: 'happy' }));
    R.gary_up = png(900, 1100, () => gary(450, 1060, 3, { pose: 'up', face: 'happy' }));
    R.gary_wow = png(900, 1100, () => gary(450, 1060, 3, { pose: 'up', face: 'wow' }));
    R.f1 = png(900, 1100, () => pawnChar(450, 1060, 3, { c: 'blue', pose: 'sad', face: 'sad', shadow: false, t }));
    R.f2 = png(900, 1100, () => pawnChar(450, 1060, 3, { c: 'teal', pose: 'sad', face: 'sad', shadow: false, t }));
    R.f1_laugh = png(900, 1100, () => pawnChar(450, 1060, 3, { c: 'blue', pose: 'up', face: 'happy', shadow: false, t }));
    R.f2_laugh = png(900, 1100, () => pawnChar(450, 1060, 3, { c: 'teal', pose: 'up', face: 'happy', shadow: false, t }));
    R.buyer = png(900, 1100, () => pawnChar(450, 1060, 3, { c: 'purple', pose: 'give', face: 'happy', shadow: false, t }));
    R.rock = png(320, 240, () => rock(160, 140, 1.8, { smile: true }));
    R.rock_plain = png(320, 240, () => rock(160, 140, 1.8, { eyes: false }));
    R.box = png(420, 420, () => box(210, 300, 1.2, { open: true }));
    R.box_closed = png(420, 300, () => box(210, 170, 1.2));
    R.manual = png(320, 400, () => manual(160, 200, 1.1));
    R.bowl = png(180, 120, () => withT(90, 60, 1.2, bowl));
    R.poop = png(160, 180, () => withT(80, 100, 1.2, poop));
    R.leash = png(200, 160, () => withT(100, 80, 1.2, leash));
    R.gift = png(260, 260, () => gift(130, 150, 1.1));
    R.tree = png(320, 560, () => tree(160, 520, 1.0));
    R.bin = png(420, 320, () => bin(210, 170, 1.1));
    R.coin = png(120, 120, () => coin2(60, 60, 48, 0));
    R.bills = png(260, 220, () => bills(130, 190, 1.2, 6));
    R.bg_bar = blurred(buildBar(), 6).toDataURL('image/png');
    R.bg_bench = blurred(buildBench(), 6).toDataURL('image/png');
    return R;
  });
  for (const [k, v] of Object.entries(shots)) fs.writeFileSync(path.join(OUT, k + '.png'), Buffer.from(v.split(',')[1], 'base64'));
  console.log('sprites:', Object.keys(shots).join(', '));
  await b.close();
})();
