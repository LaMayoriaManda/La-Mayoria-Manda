// ----- scenes -----
function desk() { rr(60, 1100, 960, 60, 12); fillStroke('#c98b4f', 7, K.ink); rr(80, 1160, 920, 180, 10); fillStroke('#a8693a', 7, K.ink); }
function scSave(lt, t) {
  // split the $3.000: half into the piggy bank, half stays to keep reselling (then buys 10 pairs)
  ctx.drawImage(BG.home, 0, 0);
  const giving = lt > .9 && lt < 2.4, cheer = (lt > 2.4 && lt < 3.2) || lt > 7.6;
  pawnChar(830, 1130, 1.4, { arms: giving ? [[-104, -110], [62, -40]] : null, pose: cheer ? 'up' : 'idle', face: lt > 2.3 ? 'happy' : 'smile', t, shadow: false });
  const inB = [0, 1, 2, 3].map(i => seg(lt, .9 + i * .3, 1.4 + i * .3));
  const sqP = 1 + inB.reduce((a, u) => a + (u > .85 && u < 1 ? .08 : 0), 0);
  desk();
  piggy(270, 1000, 1.05 * pop(lt, .5), sqP);
  // money pile on the desk
  const left = 8 - inB.filter(u => u >= 1).length, buy = seg(lt, 5.9, 6.5), n = Math.round(left * (1 - buy));
  if (n > 0) bills(560, 1092, 1.15 * pop(lt, .55), n);
  for (const u of inB) if (u > 0 && u < 1) withT(lerp(560, 270, u), lerp(1000, 880, u) - 4 * 160 * u * (1 - u), 1.0, () => bills(0, 0, .8, 1), (1 - u) * .6);
  if (lt < 2.4) chip(560, 850, pop(lt, .7) * (1 - seg(lt, 2.1, 2.4)), 'TIENES', '$3.000', K.green);
  chip(270, 790, pop(lt, 2.3), 'AHORRO', '$1.500', K.purple);
  chip(560, 850, pop(lt, 3.4) * (1 - seg(lt, 5.6, 5.9)), 'NEGOCIO', '$1.500', K.orange);
  // 10 pairs (pyramid 4-3-2-1)
  const pos = []; [4, 3, 2, 1].forEach((m, r) => { for (let c = 0; c < m; c++) pos.push([560 + (c - (m - 1) / 2) * 104, 1068 - r * 60]); });
  pos.forEach(([x, y], i) => { const s = pop(lt, 5.9 + i * .13); if (s > 0) shoeBox(x, y, .68 * s); });
  if (lt > 7.5) stamp(540, 660, pop(lt, 7.5), '10 PARES = -$1.500', K.red, -.06);
}
function scBF(lt, t) {
  // Black Friday: everybody wants a deal, all 10 pairs sell at $300
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d0b14'); g.addColorStop(1, '#2a1838'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (const [x0, col, ph] of [[180, '255,210,63', 0], [900, '255,79,139', 2]]) { const a = Math.sin(t * .9 + ph) * .28; ctx.save(); ctx.translate(x0, 420); ctx.rotate(a); const gg = ctx.createLinearGradient(0, 0, 0, 900); gg.addColorStop(0, `rgba(${col},.28)`); gg.addColorStop(1, `rgba(${col},0)`); ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.lineTo(170, 900); ctx.lineTo(-170, 900); ctx.closePath(); ctx.fillStyle = gg; ctx.fill(); ctx.restore(); }
  // neon sign (flickers on)
  const on = lt < .5 ? 0 : lt < 1.0 ? (Math.floor(lt * 22) % 3 ? 1 : .25) : 1;
  rr(110, 540, 860, 150, 30); fillStroke('#17121f', 8, K.ink);
  ctx.save(); ctx.globalAlpha = .25 + .75 * on; ctx.shadowColor = K.pink; ctx.shadowBlur = 40 * on;
  rr(126, 556, 828, 118, 22); ctx.lineWidth = 7; ctx.strokeStyle = K.pink; ctx.stroke();
  txt('BLACK FRIDAY', 540, 617, 92, on ? '#fff' : '#776', 'center', { stroke: 0 });
  ctx.restore();
  // price pill
  withT(540, 790, pop(lt, 1.9), () => { rr(-250, -52, 500, 104, 52); fillStroke(K.gold, 7, K.ink); txt('$400', -150, 2, 40, '#9a7a20'); ctx.beginPath(); ctx.moveTo(-200, 4); ctx.lineTo(-100, 0); ctx.lineWidth = 6; ctx.strokeStyle = K.red; ctx.stroke(); txt('AHORA $300', 60, 2, 50, K.ink); }, -.03);
  // crowd rushing in
  const crowd = ['blue', 'green', 'purple', 'teal', 'orange', 'yellow', 'blue', 'green'];
  crowd.forEach((c, i) => {
    const u = eOut(seg(lt, .8 + i * .07, 1.8 + i * .07)), xe = 125 + i * 118, xs = i < 4 ? -160 - i * 60 : 1240 + (7 - i) * 60;
    pawnChar(lerp(xs, xe, u), 1070 + (i % 2) * 14, .78, { c, face: 'wow', t: t + i, shadow: false, pose: Math.sin(t * 7 + i * 1.3) > 0 ? 'up' : 'idle' });
  });
  pawnChar(170, 1180, 1.15, { pose: lt > 4.3 ? 'up' : 'give', face: 'happy', t, shadow: false });
  desk();
  // 10 boxes on the counter, sold one by one
  for (let i = 0; i < 10; i++) {
    const s = pop(lt, .4 + i * .04), gone = seg(lt, 2.1 + i * .2, 2.45 + i * .2);
    const x0 = 330 + (i % 5) * 110, y0 = 1066 - Math.floor(i / 5) * 58, dir = i % 2 ? 1 : -1;
    if (s > 0 && gone < 1) withT(x0 + dir * gone * 180, y0 - 4 * 260 * gone * (1 - gone) - gone * 120, s * (1 - .6 * gone), () => shoeBox(0, 0, .66));
  }
  for (let i = 0; i < 10; i++) { const ph = seg(lt, 2.4 + i * .2, 2.9 + i * .2); if (ph > 0 && ph < 1) sparkle2(330 + (i % 5) * 110, 900 - ph * 60, 26 * (1 - ph)); }
  if (lt > 4.3) { stamp(540, 700, pop(lt, 4.3), '¡10 VENDIDOS!', '#2f9e5a', -.06); withT(540, 900, pop(lt, 4.5), () => txt('+$3.000', 0, 0, 110, K.green, 'center', { stroke: 18, strokeColor: K.ink })); }
}
function crack(rnd) {
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let k = 0; k < 7; k++) {
    let x = 40, y = -80; const a0 = k * 0.9 + rnd() * .5; ctx.beginPath(); ctx.moveTo(x, y);
    for (let j = 0; j < 5; j++) { const a = a0 + (rnd() - .5) * .9; x += Math.cos(a) * (50 + rnd() * 50); y += Math.sin(a) * (50 + rnd() * 50); ctx.lineTo(x, y); }
    ctx.lineWidth = 10; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke();
  }
}
function scBroken(lt, t) {
  // the phone breaks (no phone = no sales); repair costs $600, paid from the savings
  ctx.drawImage(BG.home, 0, 0);
  const broke = lt > 1.4, fixed = lt > 7.2;
  pawnChar(820, 1150, 1.25, { pose: fixed ? 'up' : broke ? 'sad' : 'idle', face: fixed ? 'happy' : broke ? 'sad' : 'smile', sweat: broke && !fixed && lt < 6.0, t, shadow: false });
  desk();
  const fall = eInOut(seg(lt, 1.0, 1.4)), shake = broke && lt < 1.8 ? Math.sin(lt * 70) * 8 * (1 - seg(lt, 1.4, 1.8)) : 0;
  withT(470 + shake, lerp(790, 860, fall), 1, () => phoneUI(0, 0, .58, () => {
    ctx.fillStyle = K.orange; ctx.fillRect(-218, -398, 436, 90); txt('MIS VENTAS', 0, -350, 32, '#fff');
    for (let i = 0; i < 4; i++) { rr(-190, -270 + i * 96, 380, 78, 20); fillStroke('#fff', 4, '#d9dce6'); circle(-150, -231 + i * 96, 22, K.green, 0); txt('$', -150, -229 + i * 96, 26, '#fff'); txt('Venta  +$300', 30, -229 + i * 96, 32, K.ink); }
    if (broke && !fixed) { ctx.fillStyle = 'rgba(10,10,20,.55)'; ctx.fillRect(-218, -398, 436, 776); crack(rng(7)); }
    if (fixed) { circle(0, 210, 70, K.green, 8); ctx.beginPath(); ctx.moveTo(-32, 210); ctx.lineTo(-8, 236); ctx.lineTo(36, 186); ctx.lineWidth = 14; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.stroke(); }
  }), lerp(-.06, .12, fall));
  if (lt > 2.6) stamp(540, 650, pop(lt, 2.6) * (1 - seg(lt, 4.2, 4.4)), 'SIN CELULAR = SIN VENTAS', K.red, -.05);
  priceTag(840, 700, pop(lt, 4.5), 'ARREGLO', '$600', K.red);
  if (lt > 7.0) withT(840, 690, pop(lt, 7.0), () => { rr(-118, -34, 236, 68, 20); fillStroke(K.green, 6, K.ink); txt('PAGADO', 0, 2, 40, '#fff'); }, -.12);
  const px = lerp(-260, 190, eOut(seg(lt, 6.0, 6.6)));
  if (lt > 6.0) { piggy(px, 1020, .72); if (lt > 6.2) chip(px, 800, pop(lt, 6.2), 'AHORRO', money(saveAt(t)), K.purple); }
  for (let i = 0; i < 6; i++) coinFly(190, 940, 840, 720, seg(lt, 6.3 + i * .12, 6.8 + i * .12));
  if (lt > 7.2) stamp(540, 650, pop(lt, 7.2), '¡PAGADO CON TU AHORRO!', '#2f9e5a', -.05);
}
function sparkle2(x, y, r) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * .22 : r, a = i * Math.PI / 4; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
const SCENES = { save: scSave, bf: scBF, broken: scBroken };
function drawScene(dv, t) { SCENES[dv.d.f](dv.lt, t); sceneTag(dv.d.tag); }

