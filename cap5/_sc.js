// --- depth: blurred backgrounds + vignette (so the characters pop) ---
function blurred(src, px = 6) { return onCanvas(off(W, H), () => { ctx.filter = `blur(${px}px)`; ctx.drawImage(src, -20, -20, W + 40, H + 40); ctx.filter = 'none'; }); }
function vignette(a = .45) { const g = ctx.createRadialGradient(540, 900, 300, 540, 900, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(10,14,30,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function buildMap() {
  return onCanvas(off(W, H), () => {
    ctx.fillStyle = '#bfe7a8'; ctx.fillRect(0, 0, W, H);
    const r = rng(9);
    for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(70,150,70,.15)'; ctx.beginPath(); ctx.ellipse(r() * W, r() * H, 60 + r() * 90, 30 + r() * 50, 0, 0, 7); ctx.fill(); }
    ctx.strokeStyle = '#9aa0ad'; ctx.lineWidth = 46; ctx.lineCap = 'butt';
    for (const y of [560, 860, 1160]) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    for (const x of [200, 540, 880]) { ctx.beginPath(); ctx.moveTo(x, 420); ctx.lineTo(x, 1340); ctx.stroke(); }
    ctx.setLineDash([26, 22]); ctx.strokeStyle = '#f4f4f4'; ctx.lineWidth = 5;
    for (const y of [560, 860, 1160]) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    for (const x of [200, 540, 880]) { ctx.beginPath(); ctx.moveTo(x, 420); ctx.lineTo(x, 1340); ctx.stroke(); }
    ctx.setLineDash([]);
    for (let i = 0; i < 18; i++) { const x = r() * W, y = 420 + r() * 900; if ([560, 860, 1160].some(v => Math.abs(y - v) < 70) || [200, 540, 880].some(v => Math.abs(x - v) < 70)) continue; tree(x, y, .55, '#4fb35a'); }
  });
}
// angry-mom extras drawn over a pawnChar (same local coordinates as pawnChar)
function momExtras(x, y, s, t, lt) {
  withT(x, y, s, () => {
    circle(0, -232, 34, '#6a40c9', 6); circle(-26, -222, 13, K.pink, 4); // hair bun + curler
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 30, -190); ctx.lineTo(sd * 8, -176); ctx.lineWidth = 7; ctx.strokeStyle = K.ink; ctx.lineCap = 'round'; ctx.stroke(); } // angry brows
    rr(-32, -92, 64, 54, 14); fillStroke('#ffd1e3', 5, K.ink); rr(-14, -70, 28, 18, 5); fillStroke('#fff', 3, K.ink); // apron
    for (let k = 0; k < 4; k++) { const u = ((lt * 1.4 + k * .25) % 1); ctx.globalAlpha = 1 - u; circle(-40 + k * 26, -250 - u * 120, 14 + u * 16, '#ffffff', 4); ctx.globalAlpha = 1; } // steam
  });
}
function speech(x, y, s, text, col = '#fff', size = 46) {
  if (s <= 0) return;
  withT(x, y, s, () => { const w = tw(text, size) + 60; rr(-w / 2, -50, w, 100, 30); fillStroke(col, 7, K.ink); ctx.beginPath(); ctx.moveTo(-10, 46); ctx.lineTo(10, 96); ctx.lineTo(34, 46); fillStroke(col, 7, K.ink); rr(-16, 38, 54, 12, 0); ctx.fillStyle = col; ctx.fill(); txt(text, 0, 2, size, K.ink); });
}
function cobweb(x, y, r, sx = 1, sy = 1) {
  withT(x, y, 1, () => { ctx.scale(sx, sy); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 3;
    for (let k = 0; k <= 4; k++) { const a = k / 4 * Math.PI / 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke(); }
    for (let q = 1; q <= 3; q++) { ctx.beginPath(); for (let k = 0; k <= 4; k++) { const a = k / 4 * Math.PI / 2, rr2 = r * q / 3.4; k ? ctx.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2) : ctx.moveTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } ctx.stroke(); } });
}
function padlock(x, y, s) { withT(x, y, s, () => { ctx.beginPath(); ctx.arc(0, -26, 30, Math.PI, 0); ctx.lineWidth = 14; ctx.strokeStyle = '#8a90a0'; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = K.ink; ctx.stroke(); rr(-44, -30, 88, 72, 12); fillStroke(K.gold, 7, K.ink); circle(0, 0, 9, K.ink, 0); rr(-4, 0, 8, 22, 3); ctx.fillStyle = K.ink; ctx.fill(); }); }
function chainLine(x0, y0, x1, y1, u) { const n = 14, dx = (x1 - x0) / n, dy = (y1 - y0) / n; for (let k = 0; k < n * u; k++) withT(x0 + dx * (k + .5), y0 + dy * (k + .5), 1, () => { ctx.beginPath(); ctx.ellipse(0, 0, 22, 12, Math.atan2(dy, dx) + (k % 2 ? Math.PI / 2 : 0) * 0, 0, 7); ctx.lineWidth = 8; ctx.strokeStyle = '#8a90a0'; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = K.ink; ctx.stroke(); }); }

function scDeal(lt, t) {
  // part 1 — wholesale price: $78 → $30 each
  if (lt < 3.15) {
    ctx.drawImage(BG.wareB, 0, 0);
    for (let r = 0; r < 7; r++) for (let c = 0; c < 9; c++) shoeBox(80 + c * 115 + (r % 2) * 30, 1120 - r * 82, .78);
    ctx.fillStyle = 'rgba(15,20,35,.25)'; ctx.fillRect(0, 0, W, H);
    const sw = Math.sin(t * 2.4) * .05 * (1 - seg(lt, 1.2, 2.0));
    withT(560, 600, pop(lt, .35), () => {
      ctx.rotate(sw);
      ctx.beginPath(); ctx.moveTo(0, -160); ctx.lineTo(0, -60); ctx.lineWidth = 6; ctx.strokeStyle = K.ink; ctx.stroke();
      ctx.translate(0, 120);
      ctx.beginPath(); ctx.moveTo(-210, -160); ctx.lineTo(150, -160); ctx.lineTo(230, -60); ctx.lineTo(230, 160); ctx.lineTo(-210, 160); ctx.closePath(); fillStroke('#fffaf0', 9, K.ink);
      circle(-150, -100, 18, '#ccc', 5);
      txt('PRECIO POR PAR', 10, -95, 30, '#889');
      txt('$78', 10, 30, 150, K.ink);
      const u = seg(lt, .85, 1.15); if (u > 0) { ctx.beginPath(); ctx.moveTo(-140, 60); ctx.lineTo(-140 + 300 * u, 0 - 10 * u); ctx.lineWidth = 18; ctx.strokeStyle = K.red; ctx.lineCap = 'round'; ctx.stroke(); }
    });
    if (lt > 1.2) withT(720, 900, pop(lt, 1.2, .3) * (1 + .03 * Math.sin(t * 7)), () => { ctx.beginPath(); for (let k = 0; k < 28; k++) { const a = k / 28 * Math.PI * 2, rr2 = k % 2 ? 128 : 160; k ? ctx.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2) : ctx.moveTo(rr2, 0); } ctx.closePath(); fillStroke(K.gold, 9, K.ink); txt('$30', 0, -8, 110, K.red, 'center', { stroke: 14, strokeColor: K.ink }); txt('C/U', 0, 66, 36, K.ink); }, -.12);
    pawnChar(200, 1330, 1.5, { pose: lt > 2.35 ? 'up' : 'idle', face: lt > 2.35 ? 'happy' : 'wow', t, shadow: false });
    if (lt > 2.4) stamp(560, 1030, pop(lt, 2.4), '¡GANGA!', '#2f9e5a', -.08);
    vignette(.35);
    flashCut(lt, 0);
    return;
  }
  // part 2 — the truck doesn't fit in your street
  if (lt < 6.25) {
    const l2 = lt - 3.15, shake = l2 > .4 ? Math.sin(t * 40) * 7 : 0, squeeze = l2 > .4 ? .04 * Math.abs(Math.sin(t * 9)) : 0;
    ctx.drawImage(BG.streetB, 0, 0);
    // the truck (front view), wider than the street
    withT(540 + shake, 0, 1, () => {
      const enter = eOut(seg(l2, 0, .5)), y0 = lerp(-700, 110, enter);
      ctx.translate(0, y0);
      rr(-330, 420, 660, 300, 24); fillStroke('#eef1f7', 9, K.ink); txt('300 PARES', 0, 520, 64, K.orange, 'center', { stroke: 12, strokeColor: K.ink }); withT(-230, 640, .5, () => shoeBox(0, 0, 1)); withT(230, 640, .5, () => shoeBox(0, 0, 1));
      rr(-300, 700, 600, 520, 40); fillStroke(K.blue, 9, K.ink);
      rr(-250, 740, 500, 200, 22); fillStroke('#bfe6ff', 8, K.ink); ctx.beginPath(); ctx.moveTo(-170, 760); ctx.lineTo(-90, 900); ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.stroke();
      for (let k = 0; k < 5; k++) { rr(-150, 990 + k * 26, 300, 14, 7); ctx.fillStyle = '#1d2b3a'; ctx.fill(); }
      for (const sd of [-1, 1]) { circle(sd * 220, 1060, 44, K.gold, 8); circle(sd * 220, 1060, 20, '#fff7c2', 0); }
      rr(-320, 1160, 640, 60, 16); fillStroke('#8a90a0', 8, K.ink);
      pawnChar(-90, 905, .55, { face: 'wow', t, shadow: false, c: 'green' }); // driver
    });
    // buildings squeezed on both sides (in front)
    for (const sd of [-1, 1]) withT(sd < 0 ? 0 : W, 0, 1, () => { ctx.scale(sd * (1 - squeeze), 1); rr(-40, 330, 300, 1010, 0); fillStroke(sd < 0 ? '#ffb3a7' : '#c7b3ff', 8, K.ink); for (let y = 400; y < 1250; y += 140) { rr(40, y, 70, 90, 8); fillStroke('#fffbe8', 6, K.ink); rr(150, y, 70, 90, 8); fillStroke('#fffbe8', 6, K.ink); } if (l2 > .6) { ctx.beginPath(); ctx.moveTo(250, 600); ctx.lineTo(220, 660); ctx.lineTo(248, 700); ctx.lineTo(214, 770); ctx.lineWidth = 6; ctx.strokeStyle = K.ink; ctx.stroke(); } });
    // honks
    for (let k = 0; k < 3; k++) { const tk = .5 + k * .6; if (l2 > tk && l2 < tk + .5) speech(k % 2 ? 790 : 290, 640 - k * 30, pop(l2, tk, .2) * (1 - seg(l2, tk + .35, tk + .5)), '¡PIIII!', K.gold, 40); }
    if (l2 > 1.55) stamp(540, 1000, pop(l2, 1.55), '¡NO CABE!', K.red, -.07);
    vignette(.35);
    flashCut(lt, 3.15);
    return;
  }
  // part 3 — your mom is not happy at all
  const l3 = lt - 6.25;
  ctx.drawImage(BG.homeB, 0, 0);
  for (let r = 0; r < 9; r++) for (let c = 0; c < 10; c++) { if (r < 5 && c > 2 && c < 8) continue; shoeBox(50 + c * 110, 1250 - r * 84, .82); }
  ctx.fillStyle = 'rgba(15,20,35,.18)'; ctx.fillRect(0, 0, W, H);
  pawnChar(250, 1320, 1.0, { pose: 'sad', face: 'sad', sweat: l3 > .6, t, shadow: false });
  withT(250, 1320 - 110, 1, () => shoeBox(0, 0, .5));
  const ms = 1.45 * (1 + .03 * Math.sin(t * 12) * seg(l3, .6, .8));
  pawnChar(640, 1320, ms, { c: 'purple', pose: 'hold', face: 'sad', t, shadow: false });
  momExtras(640, 1320, ms, t, l3);
  if (l3 > .35) speech(680, 640, pop(l3, .35), '¡¿300 PARES?!', '#fff', 52);
  vignette(.35);
  flashCut(lt, 6.25);
}

function scSales(lt, t) {
  // part 1 — the first 100 fly in one day
  if (lt < 4.0) {
    ctx.drawImage(BG.streetB, 0, 0);
    for (let k = 0; k < 9; k++) { const x = 140 + k * 89; ctx.beginPath(); ctx.moveTo(x, 650); ctx.lineTo(x + 89, 650); ctx.lineTo(x + 89, 740); ctx.arc(x + 44.5, 740, 44.5, 0, Math.PI); ctx.closePath(); fillStroke(k % 2 ? '#fff' : K.red, 6, K.ink); }
    // the queue: a long line of customers going off-screen
    const cols = ['blue', 'green', 'purple', 'teal', 'orange', 'yellow'], adv = seg(lt, .3, 2.4) * 6;
    for (let i = 13; i >= 0; i--) { const p = i - adv; if (p < -.6) continue; const x = 360 + p * 82, y = 1080 - Math.max(0, p - 5) * 18, s = .72 - Math.max(0, p - 5) * .03; ctx.globalAlpha = clamp(1 + p / .6); pawnChar(x, y, s, { c: cols[i % 6], face: p < .5 ? 'happy' : 'smile', t: t + i, shadow: false, pose: p < .5 ? 'up' : 'idle' }); ctx.globalAlpha = 1; }
    const sold = Math.round(100 * seg(lt, .4, 2.1));
    pawnChar(190, 1190, 1.3, { pose: lt > 2.1 ? 'up' : 'give', face: lt > 2.1 ? 'happy' : 'smile', t, shadow: false });
    desk();
    for (let i = 0; i < 10 - Math.floor(sold / 25); i++) shoeBox(330 + (i % 5) * 104, 1066 - Math.floor(i / 5) * 58, .64);
    for (let i = 0; i < 8; i++) { const u = seg(lt, .4 + i * .25, .7 + i * .25); if (u > 0 && u < 1) withT(lerp(560, 360, u), lerp(1040, 940, u) - 4 * 150 * u * (1 - u), .55, () => shoeBox(0, 0, 1)); }
    if (lt < 2.15) withT(540, 850, pop(lt, .25), () => { rr(-170, -44, 340, 88, 44); fillStroke('#fff', 6, K.ink); txt('VENDIDOS', -50, 2, 30, '#667'); txt(String(sold), 104, 2, 54, sold ? K.green : K.ink); });
    if (lt > 2.15) { stamp(540, 600, pop(lt, 2.15), '¡100 EN 1 DÍA!', '#2f9e5a', -.06); withT(540, 760, pop(lt, 2.25), () => txt('+$12.000', 0, 0, 120, K.green, 'center', { stroke: 18, strokeColor: K.ink })); confetti(t, 16.0 + 2.15, 60, 7, [K.green, K.gold, '#fff']); }
    vignette(.3);
    return;
  }
  // part 2 — the other 200 don't move: your money is trapped in boxes
  const l2 = lt - 4.0;
  ctx.drawImage(BG.wareB, 0, 0);
  ctx.fillStyle = 'rgba(20,24,40,.35)'; ctx.fillRect(0, 0, W, H);
  // wall clock spinning (time passes)
  withT(860, 560, 1, () => { circle(0, 0, 70, '#fff', 8); const a = l2 * 9; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 46, Math.sin(a) * 46); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a / 12) * 30, Math.sin(a / 12) * 30); ctx.lineWidth = 7; ctx.strokeStyle = K.ink; ctx.lineCap = 'round'; ctx.stroke(); });
  // mountain of 200 boxes
  const rows = [8, 7, 6, 5, 4, 3, 2];
  rows.forEach((m, r) => { for (let c = 0; c < m; c++) shoeBox(540 + (c - (m - 1) / 2) * 98, 1240 - r * 60, .7); });
  if (l2 > .8) { cobweb(150, 820, 140 * seg(l2, .8, 1.4)); cobweb(930, 820, 140 * seg(l2, .8, 1.4), -1, 1); }
  // bills trapped in the top box + chain + padlock
  withT(540, 830, 1, () => { rr(-90, -60, 180, 34, 6); fillStroke('#8fd49a', 5, K.ink); circle(0, -43, 10, '#bfe8c4', 3); });
  const cu = seg(l2, 2.3, 2.9); if (cu > 0) { chainLine(170, 900, 910, 1180, cu); chainLine(910, 900, 170, 1180, cu); }
  if (l2 > 2.8) padlock(540, 1040, pop(l2, 2.8, .3) * 1.2);
  pawnChar(170, 1330, 1.25, { pose: 'sad', face: 'sad', sweat: true, t, shadow: false });
  withT(540, 600, pop(l2, .2), () => { rr(-170, -44, 340, 88, 44); fillStroke('#fff', 6, K.ink); txt('QUEDAN', -56, 2, 30, '#667'); txt('200', 92, 2, 54, K.red); });
  if (l2 > .9 && l2 < 2.6) { ctx.globalAlpha = .5 + .5 * Math.sin(t * 6); txt('cri… cri…', 760, 1000, 34, '#dde', 'center', { weight: 800 }); ctx.globalAlpha = 1; }
  if (l2 > 3.0) stamp(540, 760, pop(l2, 3.0), 'DINERO ATRAPADO', K.red, -.06);
  vignette(.45);
  flashCut(lt, 4.0);
}

const STORES = (() => { const a = []; for (let i = 0; i < 10; i++) { const ang = -Math.PI / 2 + i / 10 * Math.PI * 2; a.push([540 + Math.cos(ang) * 340, 860 + Math.sin(ang) * 300]); } return a; })();
const AWN = [K.red, K.blue, K.green, K.orange, K.purple, K.pink, '#21c4c4', K.gold, K.red, K.blue];
function scStores(lt, t) {
  ctx.drawImage(BG.map, 0, 0);
  // your pile in the middle shrinks as boxes go out
  const sentN = i => seg(lt, .5 + i * .26, .9 + i * .26), sent = STORES.reduce((s, _, i) => s + sentN(i), 0);
  const left = Math.max(0, Math.round(6 * (1 - sent / 10)));
  [[-50, 0], [50, 0], [0, -46], [-100, 0], [100, 0], [0, 0]].slice(0, left).forEach(([dx, dy]) => shoeBox(540 + dx, 870 + dy, .62));
  STORES.forEach(([x, y], i) => {
    withT(x, y, pop(lt, .1 + i * .05, .3), () => storeIcon(.95, AWN[i]));
    const u = sentN(i); if (u > 0 && u < 1) withT(lerp(540, x, u), lerp(860, y, u) - 4 * 120 * u * (1 - u), .5, () => shoeBox(0, 0, 1));
    if (u >= 1) withT(x + 46, y - 70, pop(lt, .9 + i * .26, .25), () => { rr(-40, -22, 80, 44, 22); fillStroke(K.green, 4, K.ink); txt('+20', 0, 2, 26, '#fff'); });
  });
  withT(540, 545, pop(lt, .2), () => { rr(-140, -40, 280, 80, 40); fillStroke(K.gold, 6, K.ink); txt('$65 C/U', 0, 2, 44, K.ink); }, -.04);
  pawnChar(150, 1330, 1.2, { pose: lt > 3.4 ? 'up' : 'give', face: lt > 3.4 ? 'happy' : 'smile', t, shadow: false });
  if (lt > 3.45) { stamp(540, 700, pop(lt, 3.45), '¡VENDIDO TODO!', '#2f9e5a', -.06); withT(540, 900, pop(lt, 3.55), () => txt('+$13.000', 0, 0, 120, K.green, 'center', { stroke: 18, strokeColor: K.ink })); confetti(t, 25.3 + 3.45, 70, 5, [K.green, K.gold, '#fff', K.pink]); }
  vignette(.25);
}
const SCENES = { deal: scDeal, sales: scSales, stores: scStores };
function drawScene(dv, t) { SCENES[dv.d.f](dv.lt, t); const tg = dv.d.tag; sceneTag(typeof tg === 'function' ? tg(dv.lt) : tg); }
