// ----- scenes -----
function desk(col = '#c98b4f', col2 = '#a8693a') { rr(60, 1100, 960, 60, 12); fillStroke(col, 7, K.ink); rr(80, 1160, 920, 180, 10); fillStroke(col2, 7, K.ink); }
function tumbleweed(x, y, r, a) {
  withT(x, y, 1, () => { for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.ellipse(0, 0, r, r * (.35 + (k % 3) * .2), k * .7, 0, 7); ctx.lineWidth = 5; ctx.strokeStyle = '#a8793f'; ctx.stroke(); } ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.lineWidth = 6; ctx.strokeStyle = '#7a5428'; ctx.stroke(); }, a);
}
function buildStreet() {
  return onCanvas(off(W, H), () => {
    const g = ctx.createLinearGradient(0, 0, 0, 1290); g.addColorStop(0, '#8fd3ff'); g.addColorStop(1, '#dcf3ff'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1300);
    for (const [x, y, w, col] of [[-30, 560, 300, '#ffb3a7'], [262, 420, 290, '#ffe08a'], [544, 500, 290, '#a7d8ff'], [826, 380, 290, '#c7b3ff']]) {
      rr(x, y, w, 1300 - y, 0); fillStroke(col, 7, K.ink); rr(x - 10, y - 24, w + 20, 30, 6); fillStroke('#ffffff', 6, K.ink);
      for (let wy = y + 60; wy < 1170; wy += 130) for (let wx = x + 44; wx < x + w - 60; wx += 92) { rr(wx, wy, 52, 72, 6); fillStroke('#fffbe8', 5, K.ink); }
    }
    rr(-10, 1290, W + 20, 34, 0); fillStroke('#c9ccd6', 6, K.ink);
    ctx.fillStyle = '#7d8494'; ctx.fillRect(0, 1324, W, H - 1324);
    ctx.setLineDash([70, 50]); ctx.lineWidth = 12; ctx.strokeStyle = '#f4f4f4'; ctx.beginPath(); ctx.moveTo(0, 1560); ctx.lineTo(W, 1560); ctx.stroke(); ctx.setLineDash([]);
  });
}
function flashCut(lt, at) { const u = seg(lt, at, at + .22); if (u > 0 && u < 1) { ctx.globalAlpha = 1 - u; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; } }
function scBoxes(lt, t) {
  // A: "Llegan las cajas…" — the truck opens and 50 pairs avalanche out… "y no caben en tu cuarto"
  if (lt < 1.85) {
    ctx.drawImage(BG.street, 0, 0);
    const ox = 190, oy = 600, ow = 700, oh = 560, sh = lt > 1.0 && lt < 1.7 ? Math.sin(lt * 60) * 6 : 0;
    ctx.save(); ctx.translate(sh, 0);
    rr(140, 540, 800, 720, 26); fillStroke('#eef1f7', 9, K.ink); rr(140, 1190, 800, 70, [0, 0, 26, 26]); fillStroke('#c7ccd8', 7, K.ink);
    rr(ox, oy, ow, oh, 10); fillStroke('#3a3f4d', 7, K.ink);
    for (const x of [230, 850]) { circle(x, 1300, 62, '#23262f', 8); circle(x, 1300, 24, '#9aa0ad', 5); }
    rr(150, 1210, 60, 36, 8); fillStroke(K.red, 5, K.ink); rr(870, 1210, 60, 36, 8); fillStroke(K.red, 5, K.ink);
    ctx.restore();
    // 7 x 6 wall of boxes inside the truck, then the avalanche
    const r = rng(11);
    for (let row = 0; row < 6; row++) for (let c = 0; c < 7; c++) {
      const x = ox + 50 + c * 100, y = oy + oh - 46 - row * 90, d = r() * .35 + (5 - row) * .04, rot = (r() - .5) * 2.4, dx = (r() - .5) * 500;
      const u = seg(lt, .95 + d * .6, 1.5 + d * .6);
      if (u <= 0) { withT(x + sh, y, 1, () => shoeBox(0, 0, .66)); continue; }
      withT(x + dx * u + (x - 540) * .5 * u, y + 1100 * u * u - 160 * u, 1 + 1.3 * u, () => shoeBox(0, 0, .66), rot * u);
    }
    // doors swing open
    const op = eInOut(seg(lt, .4, .75));
    if (op < 1) for (const sd of [-1, 1]) {
      const w = ow / 2 * (1 - op), x0 = sd < 0 ? ox : ox + ow - w;
      rr(x0, oy, w, oh, 6); fillStroke('#dfe4ee', 7, K.ink);
      if (w > 40) { rr(sd < 0 ? x0 + w - 34 : x0 + 16, oy + oh / 2 - 40, 18, 80, 9); fillStroke('#8a90a0', 5, K.ink); }
    }
    flashCut(lt, 0);
    return;
  }
  // your bedroom fills up
  const l2 = lt - 1.85;
  ctx.drawImage(BG.room, 0, 0);
  rr(620, 560, 280, 250, 12); fillStroke('#bfe6ff', 8, K.ink); ctx.beginPath(); ctx.moveTo(760, 560); ctx.lineTo(760, 810); ctx.moveTo(620, 685); ctx.lineTo(900, 685); ctx.lineWidth = 7; ctx.strokeStyle = K.ink; ctx.stroke();
  rr(160, 600, 200, 140, 8); fillStroke('#fff', 6, K.ink); starPath(260, 670, 34); fillStroke(K.gold, 5, K.ink);
  rr(90, 1090, 430, 200, 20); fillStroke('#7fb2ff', 7, K.ink); rr(110, 1060, 140, 60, 24); fillStroke('#fff', 6, K.ink); rr(80, 990, 30, 300, 10); fillStroke('#a8693a', 6, K.ink);
  const r = rng(5), land = [];
  for (let row = 0; row < 7; row++) for (let c = 0; c < 10; c++) {
    const t0 = .1 + row * .2 + r() * .16, x = 95 + c * 99 + (r() - .5) * 10, y = 1268 - row * 54;
    land.push([c, t0 + .26]);
    const u = seg(l2, t0, t0 + .26); if (u <= 0) continue;
    if (c === 4 || c === 5) continue; // the pawn's spot: drawn below the pawn
    withT(x, lerp(y - 900, y, u * u), 1, () => shoeBox(0, 0, .68), (r() - .5) * .12);
  }
  const under = land.filter(([c, tl]) => c === 4 && l2 > tl).length, py = 1290 - 54 * under;
  const rr0 = rng(5);
  for (let row = 0; row < 7; row++) for (let c = 0; c < 10; c++) {
    const t0 = .1 + row * .2 + rr0() * .16, x = 95 + c * 99 + (rr0() - .5) * 10, y = 1268 - row * 54, rot = (rr0() - .5) * .12;
    if (c !== 4 && c !== 5) continue; const u = seg(l2, t0, t0 + .26); if (u <= 0) continue;
    withT(x, lerp(y - 900, y, u * u), 1, () => shoeBox(0, 0, .68), rot);
  }
  pawnChar(540, py, 1.05, { pose: l2 > .6 ? 'up' : 'idle', face: 'wow', sweat: l2 > .9, t, shadow: false });
  if (l2 > .9) stamp(540, 520 + 120, pop(l2, .9), '¡NO CABEN!', K.red, -.07);
  flashCut(lt, 1.85);
}
function scStall(lt, t) {
  // day 1: 20 pairs sold at $150… days later nobody buys
  ctx.drawImage(BG.street, 0, 0);
  const late = lt >= 3.0;
  // stall: posts + striped awning
  for (const x of [170, 910]) { rr(x - 10, 720, 20, 400, 6); fillStroke('#a8693a', 5, K.ink); }
  for (let k = 0; k < 9; k++) { const x = 140 + k * 89; ctx.beginPath(); ctx.moveTo(x, 650); ctx.lineTo(x + 89, 650); ctx.lineTo(x + 89, 740); ctx.arc(x + 44.5, 740, 44.5, 0, Math.PI); ctx.closePath(); fillStroke(k % 2 ? '#fff' : K.red, 6, K.ink); }
  // customers (day 1 only)
  const crowd = ['blue', 'green', 'purple', 'teal', 'orange', 'yellow'];
  if (!late) crowd.forEach((c, i) => {
    const xe = 330 + i * 110, u = eOut(seg(lt, .15 + i * .08, .85 + i * .08)), has = lt > 1.0 + i * .23 + .3;
    pawnChar(lerp(1250 + i * 70, xe, u), 1075 + (i % 2) * 12, .76, { c, face: has ? 'happy' : 'wow', t: t + i, shadow: false, pose: has ? 'up' : 'idle' });
  });
  const sold = late ? 20 : Math.round(20 * seg(lt, 1.0, 2.45));
  pawnChar(170, 1180, 1.12, { pose: late ? 'sad' : lt > 2.6 ? 'up' : lt > .9 ? 'give' : 'idle', face: late ? 'sad' : lt > 2.5 ? 'happy' : 'smile', sweat: late && lt > 4.0, t, shadow: false });
  desk();
  // stock on the counter: 10 boxes = 50 pairs
  const left = Math.ceil(10 * (50 - sold) / 50);
  for (let i = 0; i < left; i++) shoeBox(330 + (i % 5) * 104, 1066 - Math.floor(i / 5) * 58, .64);
  if (!late) for (let i = 0; i < 6; i++) { const u = seg(lt, 1.0 + i * .23, 1.3 + i * .23); if (u > 0 && u < 1) withT(lerp(560, 330 + i * 110, u), lerp(1040, 960, u) - 4 * 150 * u * (1 - u), .55, () => shoeBox(0, 0, 1)); }
  // price + sold counter
  if (!late) withT(540, 600, pop(lt, .3) * (1 - seg(lt, 2.4, 2.6)), () => { rr(-130, -40, 260, 80, 40); fillStroke(K.gold, 6, K.ink); txt('$150', 0, 2, 50, K.ink); }, -.05);
  withT(540, 850, pop(lt, .6), () => {
    rr(-170, -44, 340, 88, 44); fillStroke('#fff', 6, K.ink);
    if (!late) { txt('VENDIDOS', -50, 2, 30, '#667'); txt(String(sold), 104, 2, 54, sold ? K.green : K.ink); }
    else { txt('QUEDAN', -50, 2, 30, '#667'); txt('30', 104, 2, 54, K.red); }
  });
  if (!late && lt > 2.6) stamp(540, 700, pop(lt, 2.6), '¡20 VENDIDOS!', '#2f9e5a', -.06);
  if (late) {
    const u = seg(lt, 3.75, 5.3); if (u > 0 && u < 1) tumbleweed(lerp(1150, -120, u), 1075 - Math.abs(Math.sin(u * 14)) * 40, 46, -u * 18);
    if (lt > 4.0) { ctx.globalAlpha = .5 + .5 * Math.sin(t * 6); txt('cri… cri…', 700, 1010, 34, '#556', 'center', { weight: 800 }); ctx.globalAlpha = 1; }
    if (lt > 4.3) stamp(540, 700, pop(lt, 4.3), 'NADIE COMPRA', K.red, -.06);
    // calendar flip: day 1 → day 10
    const cv = 1 - seg(lt, 3.6, 3.85);
    if (cv > 0) {
      ctx.globalAlpha = .55 * cv; ctx.fillStyle = '#0d1420'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
      const day = 1 + Math.floor(9 * seg(lt, 3.05, 3.5));
      withT(540, 820, pop(lt, 3.0, .2) * cv, () => { rr(-140, -150, 280, 280, 24); fillStroke('#fff', 8, K.ink); rr(-140, -150, 280, 80, [24, 24, 0, 0]); fillStroke(K.red, 8, K.ink); txt('DÍA', 0, -110, 40, '#fff'); txt(String(day), 0, 30, 130, K.ink); });
      withT(540, 1050, pop(lt, 3.1, .2) * cv, () => txt('DÍAS DESPUÉS…', 0, 0, 52, '#fff', 'center', { stroke: 12, strokeColor: K.ink }));
    }
  }
  flashCut(lt, 3.0);
}
function selfiePhone(A) { const [hx, hy] = A[1]; withT(hx + 6, hy - 52, 1, () => { rr(-26, -48, 52, 92, 10); fillStroke('#1d1b26', 6, K.ink); rr(-19, -38, 38, 68, 5); ctx.fillStyle = '#ffe3f0'; ctx.fill(); circle(0, -56, 9, K.red, 3); }, .15); }
function fmtViews(v) { const en = window.LANG === 'en'; if (v < 1000) return String(Math.round(v)); if (v < 1e6) return Math.round(v / 1000) + 'K'; return (v / 1e6).toFixed(1).replace('.', en ? '.' : ',') + 'M'; }
function chatPill(x, y, s, text, col = '#fff') { if (s <= 0) return; withT(x, y, s, () => { const w = tw(text, 30) + 44; rr(-w / 2, -32, w, 64, 32); fillStroke(col, 6, K.ink); ctx.beginPath(); ctx.moveTo(-14, 28); ctx.lineTo(-4, 50); ctx.lineTo(8, 28); fillStroke(col, 6, K.ink); rr(-20, 20, 40, 10, 0); ctx.fillStyle = col; ctx.fill(); txt(text, 0, 2, 30, K.ink); }); }
function scViral(lt, t) {
  // "quedan solo 30" → the video blows up → sold out in an hour at $200
  ctx.drawImage(BG.home, 0, 0);
  const sale = lt >= 4.3, n = sale ? Math.round(30 * seg(lt, 4.4, 5.9)) : 0;
  // remaining stock: 6 boxes = 30 pairs
  const P6 = [[770, 1262], [870, 1262], [970, 1262], [820, 1206], [920, 1206], [870, 1150]];
  P6.forEach(([x, y], i) => { const gone = seg(lt, 4.4 + (5 - i) * .25, 4.6 + (5 - i) * .25); if (gone < 1) withT(x + gone * 300, y - gone * 300, 1 - gone, () => shoeBox(0, 0, .7)); });
  pawnChar(210, 1290, 1.1, sale ? { pose: 'up', face: 'happy', t, shadow: false } : { arms: [[-64, -40], [96, -150]], item: selfiePhone, face: 'smile', t, shadow: false });
  // the big phone
  phoneUI(540, 840, .56, () => {
    if (lt < 2.4 || !sale && lt < 4.3) {
      const g = ctx.createLinearGradient(0, -398, 0, 378); g.addColorStop(0, '#ff7eb0'); g.addColorStop(1, '#ffb36b'); ctx.fillStyle = g; ctx.fillRect(-218, -398, 436, 776);
      shoeBox(-80, 210, 1.1); shoeBox(80, 210, 1.1); shoeBox(0, 140, 1.1);
      txt('QUEDAN', 0, -170, 66, '#fff', 'center', { stroke: 12, strokeColor: K.ink });
      txt('SOLO 30', 0, -80, 84, K.gold, 'center', { stroke: 14, strokeColor: K.ink });
      if (lt < 2.4) { rr(-190, -350, 120, 50, 25); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fill(); if (Math.sin(t * 8) > -.3) circle(-162, -325, 11, K.red, 0); txt('REC', -112, -323, 26, '#fff'); }
      else { // posted: like / comment column
        for (let k = 0; k < 3; k++) { circle(170, -40 + k * 90, 30, 'rgba(0,0,0,.35)', 0); } heart(170, -40, 18, '#fff'); rr(155, 38, 30, 24, 8); fillStroke('#fff', 3, '#fff'); circle(170, 140, 12, '#fff', 0);
      }
    } else {
      ctx.fillStyle = '#f4f6fb'; ctx.fillRect(-218, -398, 436, 776);
      ctx.fillStyle = K.orange; ctx.fillRect(-218, -398, 436, 96); txt('TUS VENTAS', 0, -345, 36, '#fff');
      for (let k = Math.max(0, n - 6); k < n; k++) {
        const j = n - 1 - k, y = -240 + j * 100, s = j === 0 ? pop(lt, 4.4 + k * .05, .15) : 1;
        withT(0, y, s, () => { rr(-196, -42, 392, 84, 20); fillStroke('#fff', 4, '#d9dce6'); circle(-150, 0, 26, K.green, 0); txt('$', -150, 2, 30, '#fff'); txt('¡Vendido!', -112, 2, 32, K.ink, 'left'); txt('+$200', 180, 2, 34, K.green, 'right'); });
      }
    }
  });
  // views rocket
  if (lt > 2.4 && !sale) {
    const v = lt < 2.6 ? 0 : 1.2e6 * Math.pow(seg(lt, 2.6, 3.9), 2.2);
    withT(540, 545, pop(lt, 2.4), () => { rr(-190, -40, 380, 80, 40); fillStroke('#1d2b3a', 6, K.ink); txt('VISTAS', -80, 2, 28, '#9fb4d9'); txt(fmtViews(v), 70, 2, 46, '#fff'); });
    for (let k = 0; k < 9; k++) { const u = seg(lt, 2.7 + k * .17, 3.6 + k * .17); if (u > 0 && u < 1) { ctx.globalAlpha = 1 - u; heart(700 + Math.sin(k * 2.1 + u * 5) * 40, 1000 - u * 420, 18 + (k % 3) * 6, [K.pink, K.red, '#ff8fb4'][k % 3]); ctx.globalAlpha = 1; } }
    chatPill(230, 700, pop(lt, 2.8), '¡QUIERO UNO!');
    chatPill(810, 680, pop(lt, 3.1), '¿PRECIO?');
    chatPill(240, 880, pop(lt, 3.4), '¡YO!');
    chatPill(800, 860, pop(lt, 3.7), '¡RESÉRVAME!');
    if (lt > 3.0) burst(540, 700, pop(lt, 3.0) * (1 - seg(lt, 4.05, 4.3)), -.06, '¡VIRAL!', 100, K.pink, '#fff', 7);
  }
  if (sale) {
    withT(540, 545, pop(lt, 4.3), () => { rr(-170, -40, 340, 80, 40); fillStroke(n >= 30 ? K.green : '#fff', 6, K.ink); txt('QUEDAN', -56, 2, 30, '#667'); txt(String(30 - n), 92, 2, 50, n >= 30 ? '#fff' : K.red); });
    for (let i = 0; i < 8; i++) coinFly(540, 820, 210, 1060, seg(lt, 4.5 + i * .18, 5.0 + i * .18));
    if (lt > 6.0) { stamp(540, 700, pop(lt, 6.0), '¡AGOTADO!', '#2f9e5a', -.06); withT(540, 880, pop(lt, 6.15), () => txt('+$6.000', 0, 0, 110, K.green, 'center', { stroke: 18, strokeColor: K.ink })); confetti(t, 17.4 + 6.0, 70, 4, [K.green, K.gold, '#fff', K.pink]); }
  }
  flashCut(lt, 4.3);
}
const SCENES = { boxes: scBoxes, stall: scStall, viral: scViral };
function drawScene(dv, t) { SCENES[dv.d.f](dv.lt, t); const tg = dv.d.tag; sceneTag(typeof tg === 'function' ? tg(dv.lt) : tg); }
