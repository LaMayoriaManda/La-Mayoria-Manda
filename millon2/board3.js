// ===== "Tu camino al millón" — board-game edition, episode 1 =====
const K = { ink: '#16202e', gold: '#ffd23f', green: '#3ccf7a', red: '#ff5a5a', pink: '#ff4f8b', blue: '#4f8cff', orange: '#ff9a1a', purple: '#9b6bff', paper: '#fffaf0', grassA: '#9be07f', grassB: '#7fcf6c' };
const money = v => '$' + String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, window.LANG === 'en' ? ',' : '.');

// ----- world -----
const TILES = [
  { x: 540, y: 1500, type: 'start' }, { x: 770, y: 1270, type: 'lemon' }, { x: 560, y: 1060, type: 'plus', val: '+$120' },
  { x: 320, y: 860, type: 'card' }, { x: 540, y: 660, type: 'minus', val: '-$40' }, { x: 770, y: 470, type: 'plus', val: '+$430' }, { x: 540, y: 250, type: 'fork' },
];
const BR = [
  { L: 'A', name: 'DROPSHIPPING', short: 'DROPSHIPPING', col: K.blue, pts: [[540, 250], [150, 20], [110, -230]], l1: 'Vendes online', l2: 'sin tener inventario' },
  { L: 'B', name: 'MARCA DE ROPA', short: 'ROPA', col: K.pink, pts: [[540, 250], [400, -50], [380, -290]], l1: 'Más lenta…', l2: 'pero es 100% tuya' },
  { L: 'C', name: 'REVENTA', short: 'REVENTA', col: K.orange, pts: [[540, 250], [680, -50], [700, -290]], l1: 'Compras zapatillas', l2: 'y las vendes más caras' },
  { L: 'D', name: 'CRIPTO', short: 'CRIPTO', col: K.purple, pts: [[540, 250], [930, 20], [970, -230]], l1: 'Puede multiplicarse…', l2: '…o desaparecer' },
];
const TROPHY = [540, -1250];
function camAt(t) {
  let i = 0; while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++;
  const a = CAM[i], b = CAM[i + 1], k = eInOut(seg(t, a[0], b[0]));
  return [lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k)];
}
function pawnAt(t) {
  let pos = [TILES[0].x, TILES[0].y], lift = 0, sq = 1;
  for (const [t0, a, b] of HOPS) {
    if (t < t0) break;
    const A = TILES[a], B = TILES[b], u = seg(t, t0, t0 + .5);
    pos = [lerp(A.x, B.x, u), lerp(A.y, B.y, u)]; lift = 4 * 130 * u * (1 - u);
    if (t > t0 + .5 && t < t0 + .7) sq = 1 - .15 * Math.sin(Math.PI * seg(t, t0 + .5, t0 + .7));
    if (u < 1) sq = 1 + .08 * Math.sin(Math.PI * u);
  }
  return { pos, lift, sq };
}
const moneyAt = t => { let v = MONEY[0][1]; for (let i = 1; i < MONEY.length; i++) if (t >= MONEY[i][0]) v = lerp(MONEY[i - 1][1], MONEY[i][1], eOut(seg(t, MONEY[i][0], MONEY[i][0] + .6))); return v; };
const lastDelta = t => { let d = null; for (const m of DELTAS) if (t >= m[0]) d = m; return d; };
const BG = {};
const WX0 = -700, WY0 = -2800, WW = 2500, WH = 5200, WS = 1; // world canvas covers this area at half resolution
function nearPath(x, y) {
  const pts = []; for (let i = 0; i < TILES.length - 1; i++) for (let k = 0; k <= 10; k++) pts.push([lerp(TILES[i].x, TILES[i + 1].x, k / 10), lerp(TILES[i].y, TILES[i + 1].y, k / 10)]);
  for (const b of BR) for (let s = 0; s < 2; s++) for (let k = 0; k <= 10; k++) pts.push([lerp(b.pts[s][0], b.pts[s + 1][0], k / 10), lerp(b.pts[s][1], b.pts[s + 1][1], k / 10)]);
  for (let k = 0; k <= 20; k++) pts.push([lerp(540, TROPHY[0], k / 20), lerp(-300, TROPHY[1], k / 20)]);
  return pts.some(p => Math.hypot(p[0] - x, p[1] - y) < 190);
}
function tree(x, y, s, c) { rr(x - 9 * s, y - 40 * s, 18 * s, 44 * s, 5); fillStroke('#8a5a33', 4, K.ink); circle(x, y - 70 * s, 46 * s, c, 5); circle(x - 26 * s, y - 52 * s, 30 * s, c, 0); circle(x + 26 * s, y - 52 * s, 30 * s, c, 0); ctx.beginPath(); ctx.arc(x, y - 70 * s, 46 * s, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 5; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.beginPath(); ctx.arc(x - 12 * s, y - 84 * s, 16 * s, Math.PI, Math.PI * 1.6); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.stroke(); }
function buildWorld() {
  return onCanvas(off(WW * WS, WH * WS), () => {
    ctx.scale(WS, WS); ctx.translate(-WX0, -WY0);
    const g = ctx.createLinearGradient(0, WY0, 0, WY0 + WH); g.addColorStop(0, '#bdf0a4'); g.addColorStop(1, '#86d16f');
    ctx.fillStyle = g; ctx.fillRect(WX0, WY0, WW, WH);
    const r = rng(17);
    for (let i = 0; i < 70; i++) { ctx.fillStyle = r() < .5 ? 'rgba(60,140,60,.12)' : 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.ellipse(WX0 + r() * WW, WY0 + r() * WH, 60 + r() * 140, 30 + r() * 60, 0, 0, 7); ctx.fill(); }
    // pond
    ctx.beginPath(); ctx.ellipse(110, 600, 150, 80, -.2, 0, 7); fillStroke('#6cc6f0', 6, K.ink); ctx.beginPath(); ctx.ellipse(80, 585, 70, 18, -.2, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill();
    // decorations
    const deco = [];
    for (let i = 0; i < 420; i++) { const x = WX0 + r() * WW, y = WY0 + 200 + r() * (WH - 300); if (nearPath(x, y) || Math.hypot(x - 110, y - 600) < 200) continue; deco.push([x, y, r()]); }
    deco.sort((a, b) => a[1] - b[1]);
    for (const [x, y, q] of deco) {
      if (q < .38) tree(x, y, .8 + q, ['#4fb35a', '#3fa35a', '#5cc06a'][Math.floor(q * 8) % 3]);
      else if (q < .62) { circle(x, y - 14, 22, '#5cbf5a', 4); circle(x + 20, y - 8, 16, '#5cbf5a', 4); }
      else if (q < .85) { for (let k = 0; k < 3; k++) circle(x + k * 16 - 16, y - (k % 2) * 10, 7, ['#ff7aa8', '#ffd23f', '#ffffff'][k], 2.5); }
      else { ctx.beginPath(); ctx.ellipse(x, y, 26, 16, 0, 0, 7); fillStroke('#b8b8c4', 4, K.ink); }
    }
    // clouds around the goal
    for (const [x, y, s] of [[300, -1180, 1.4], [800, -1160, 1.5], [540, -1080, 1.8], [200, -1350, 1], [880, -1360, 1.1]]) for (const [dx, dy, rad] of [[-60, 0, 50], [0, -24, 64], [60, 0, 50]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, rad * s, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); }
  });
}
function road(a, b, w = 92, col = '#f4e6c8', glow = null) {
  const mx = (a[0] + b[0]) / 2 + (b[1] - a[1]) * .12, my = (a[1] + b[1]) / 2 - (b[0] - a[0]) * .12;
  const p = () => { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(mx, my, b[0], b[1]); };
  ctx.lineCap = 'round';
  if (glow) { p(); ctx.lineWidth = w + 50; ctx.strokeStyle = glow; ctx.stroke(); }
  p(); ctx.lineWidth = w + 14; ctx.strokeStyle = K.ink; ctx.stroke();
  p(); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke();
  p(); ctx.setLineDash([26, 22]); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.stroke(); ctx.setLineDash([]);
}
function tileBlock(x, y, top, side, w = 200, h = 150) {
  rr(x - w / 2, y - h / 2 + 24, w, h, 30); fillStroke(side, 7, K.ink);
  rr(x - w / 2, y - h / 2, w, h, 30); fillStroke(top, 7, K.ink);
  rr(x - w / 2 + 14, y - h / 2 + 10, w - 28, 18, 9); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
}
function sun(x, y, r) { ctx.strokeStyle = K.ink; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r * 1.25, y + Math.sin(a) * r * 1.25); ctx.lineTo(x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 1.6); ctx.lineWidth = r * .22; ctx.strokeStyle = K.ink; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = r * .12; ctx.strokeStyle = K.gold; ctx.stroke(); } circle(x, y, r, K.gold, Math.max(4, r * .12)); }
function cloudIcon(x, y, s, col = '#dfe6f2') { withT(x, y, s, () => { ctx.beginPath(); for (const [dx, dy, rad] of [[-34, 6, 26], [0, -10, 34], [36, 6, 26]]) { ctx.moveTo(dx + rad, dy); ctx.arc(dx, dy, rad, 0, 7); } ctx.lineWidth = 14; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.fillStyle = col; ctx.fill(); rr(-60, 4, 120, 28, 14); ctx.fill(); }); }
function lemon(x, y, s) { withT(x, y, s, () => { ctx.beginPath(); ctx.ellipse(10, -24, 16, 8, -.6, 0, 7); fillStroke('#4caf50', 4, K.ink); ctx.beginPath(); ctx.moveTo(-40, 6); ctx.quadraticCurveTo(-30, -26, 0, -24); ctx.quadraticCurveTo(30, -26, 40, -8); ctx.quadraticCurveTo(30, 26, 0, 24); ctx.quadraticCurveTo(-30, 26, -40, 6); ctx.closePath(); fillStroke('#ffe14d', 5, K.ink); ctx.beginPath(); ctx.ellipse(-8, -6, 8, 4, -.3, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); }); }
function icon(kind, s = 1) {
  withT(0, 0, s, () => {
    if (kind === 'A') { rr(-50, -40, 100, 80, 8); fillStroke('#d9a066', 6, K.ink); ctx.beginPath(); ctx.moveTo(-50, -10); ctx.lineTo(50, -10); ctx.moveTo(0, -40); ctx.lineTo(0, -10); ctx.lineWidth = 6; ctx.strokeStyle = K.ink; ctx.stroke(); rr(-30, 6, 36, 16, 3); ctx.fillStyle = '#fff'; ctx.fill(); ctx.beginPath(); ctx.moveTo(30, 60); ctx.lineTo(62, 60); ctx.lineTo(62, 46); ctx.lineTo(84, 66); ctx.lineTo(62, 86); ctx.lineTo(62, 72); ctx.lineTo(30, 72); ctx.closePath(); fillStroke(K.blue, 5, K.ink); }
    if (kind === 'B') { ctx.beginPath(); ctx.moveTo(-30, -50); ctx.quadraticCurveTo(0, -30, 30, -50); ctx.lineTo(70, -26); ctx.lineTo(52, 4); ctx.lineTo(36, -6); ctx.lineTo(36, 56); ctx.lineTo(-36, 56); ctx.lineTo(-36, -6); ctx.lineTo(-52, 4); ctx.lineTo(-70, -26); ctx.closePath(); fillStroke(K.pink, 6, K.ink); starPath(0, 10, 18); fillStroke('#fff', 4, K.ink); }
    if (kind === 'C') { ctx.beginPath(); ctx.moveTo(-70, 30); ctx.lineTo(-62, -14); ctx.quadraticCurveTo(-40, -10, -26, -30); ctx.lineTo(10, -8); ctx.quadraticCurveTo(60, 4, 72, 22); ctx.lineTo(72, 36); ctx.lineTo(-70, 36); ctx.closePath(); fillStroke(K.orange, 6, K.ink); rr(-74, 30, 150, 16, 8); fillStroke('#fff', 5, K.ink); for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-34 + k * 14, -14 + k * 4); ctx.lineTo(-22 + k * 14, -4 + k * 4); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke(); } }
    if (kind === 'D') { circle(0, 0, 52, K.purple, 6); circle(0, 0, 38, null, 4); ctx.beginPath(); const p = [[-30, 18], [-14, -2], [0, 10], [12, -22], [30, -8]]; p.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.lineWidth = 7; ctx.strokeStyle = '#fff'; ctx.lineJoin = 'round'; ctx.stroke(); }
  });
}
function lemonStand(x, y, s) {
  withT(x, y, s, () => {
    rr(-8, -220, 14, 220, 4); fillStroke('#c98b4f', 5, K.ink); rr(110, -220, 14, 220, 4); fillStroke('#c98b4f', 5, K.ink);
    ctx.beginPath(); ctx.moveTo(-40, -230); ctx.lineTo(160, -230); ctx.lineTo(140, -290); ctx.lineTo(-20, -290); ctx.closePath(); fillStroke(K.gold, 6, K.ink);
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-15 + i * 50, -230, 25, 0, Math.PI); fillStroke(i % 2 ? K.gold : '#fff', 5, K.ink); }
    rr(-30, -110, 180, 110, 10); fillStroke('#fff', 6, K.ink); txt('LIMONADA', 60, -72, 28, K.ink); txt('$2', 60, -36, 34, '#2f9e5a');
    rr(-10, -170, 46, 60, 10); fillStroke('rgba(255,240,140,.8)', 5, K.ink); lemon(100, -132, .7); lemon(130, -126, .6);
  });
}
function pawn(x, y, s, sq, face = 'smile', t = 0) {
  ctx.beginPath(); ctx.ellipse(x, y + 6, 58 * s, 18 * s, 0, 0, 7); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  withT(x, y, s, () => {
    ctx.scale(1 / Math.sqrt(sq), sq);
    ctx.beginPath(); ctx.ellipse(0, -8, 52, 20, 0, 0, 7); fillStroke('#c2185b', 7, K.ink);
    ctx.beginPath(); ctx.moveTo(-40, -14); ctx.quadraticCurveTo(-34, -80, -20, -112); ctx.lineTo(20, -112); ctx.quadraticCurveTo(34, -80, 40, -14); ctx.closePath(); fillStroke(K.pink, 7, K.ink);
    ctx.beginPath(); ctx.ellipse(0, -114, 32, 11, 0, 0, 7); fillStroke('#c2185b', 6, K.ink);
    circle(0, -160, 46, K.pink, 7);
    ctx.beginPath(); ctx.arc(-16, -176, 18, Math.PI * 1.1, Math.PI * 1.6); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineCap = 'round'; ctx.stroke();
    const bl = blinkAt(t, .4);
    for (const ex of [-16, 16]) { ctx.beginPath(); ctx.ellipse(ex, -158, 9, 12 * bl, 0, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = K.ink; ctx.stroke(); if (bl > .5) circle(ex + 2, -156, 5, K.ink, 0); }
    ctx.beginPath();
    if (face === 'wow') { ctx.ellipse(0, -132, 8, 10, 0, 0, 7); ctx.fillStyle = K.ink; ctx.fill(); }
    else if (face === 'sad') { ctx.arc(0, -124, 12, Math.PI * 1.2, Math.PI * 1.8); ctx.lineWidth = 5; ctx.strokeStyle = K.ink; ctx.stroke(); }
    else { ctx.arc(0, -140, 13, Math.PI * .15, Math.PI * .85); ctx.lineWidth = 5; ctx.strokeStyle = K.ink; ctx.stroke(); }
  });
  withT(x, y - (232 * s) * sq, 1, () => { rr(-40, -26, 80, 50, 25); fillStroke('#fff', 5, K.ink); txt('TÚ', 0, 1, 30, K.ink); ctx.beginPath(); ctx.moveTo(-10, 24); ctx.lineTo(0, 38); ctx.lineTo(10, 24); fillStroke('#fff', 0); });
}
function trophy(x, y, s, t) {
  withT(x, y, s, () => {
    const g = ctx.createRadialGradient(0, -150, 30, 0, -150, 420); g.addColorStop(0, 'rgba(255,220,90,.75)'); g.addColorStop(1, 'rgba(255,220,90,0)'); ctx.fillStyle = g; ctx.fillRect(-420, -570, 840, 840);
    for (let i = 0; i < 12; i++) { const a = t * .4 + i * Math.PI / 6; ctx.beginPath(); ctx.moveTo(0, -160); ctx.lineTo(Math.cos(a) * 360, -160 + Math.sin(a) * 360); ctx.lineTo(Math.cos(a + .12) * 360, -160 + Math.sin(a + .12) * 360); ctx.closePath(); ctx.fillStyle = 'rgba(255,240,170,.25)'; ctx.fill(); }
    rr(-90, -30, 180, 50, 10); fillStroke('#6b4a2f', 7, K.ink); rr(-24, -110, 48, 84, 8); fillStroke(K.gold, 7, K.ink);
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 110, -230, 44, sd > 0 ? -Math.PI / 2 : Math.PI / 2, sd > 0 ? Math.PI / 2 : Math.PI * 1.5); ctx.lineWidth = 26; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = K.gold; ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-120, -310); ctx.lineTo(120, -310); ctx.quadraticCurveTo(110, -130, 0, -110); ctx.quadraticCurveTo(-110, -130, -120, -310); ctx.closePath(); fillStroke(K.gold, 8, K.ink);
    txt('$', 0, -220, 110, '#c98a12'); txt('$1.000.000', 0, 70, 70, '#fff', 'center', { stroke: 14, strokeColor: K.ink });
  });
}

// ----- screen overlays -----
function burst(x, y, s, rot, text, size, fill, tcol = '#fff', seed = 3) {
  if (s <= 0) return;
  withT(x, y, s, () => {
    const w = tw(text, size) / 2 + 70, h = size * .9 + 46, n = 16, r = rng(seed);
    ctx.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, k = i % 2 ? .66 + r() * .1 : 1 + r() * .12; ctx.lineTo(Math.cos(a) * w * k, Math.sin(a) * h * k); } ctx.closePath();
    ctx.save(); ctx.translate(10, 12); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill(); ctx.restore(); fillStroke(fill, 8, K.ink);
    txt(text, 0, 4, size, tcol, 'center', { stroke: 14, strokeColor: K.ink });
  }, rot);
}
function panel(x, y, w, h, s, fn, rot = 0, head = null) {
  if (s <= 0) return;
  withT(x, y, s, () => {
    ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(-w / 2 + 10, -h / 2 + 12, w, h, 28); ctx.fill();
    rr(-w / 2, -h / 2, w, h, 28); fillStroke(K.paper, 7, K.ink);
    if (head) { ctx.save(); rr(-w / 2, -h / 2, w, h, 28); ctx.clip(); ctx.fillStyle = head; ctx.fillRect(-w / 2, -h / 2, w, 16); ctx.restore(); }
    fn();
  }, rot);
}
function hud(t) {
  const k = eOut(seg(t, 0, .5));
  ctx.save(); ctx.translate(0, (1 - k) * -300);
  // series logo
  withT(150, 214, 1, () => { txt('TU CAMINO', 0, -22, 34, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); txt('AL MILLÓN', 0, 18, 40, K.gold, 'center', { stroke: 11, strokeColor: K.ink }); }, -.06);
  // money pill
  const v = moneyAt(t), d = lastDelta(t), hot = d && t - d[0] < 1.2, col = hot ? d[3] : '#fff';
  const ps = hot ? 1 + .1 * Math.sin(Math.PI * seg(t - d[0], 0, .5)) : 1;
  withT(560, 216, ps, () => {
    ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(-180, -52, 380, 112, 56); ctx.fill();
    rr(-190, -60, 380, 112, 56); fillStroke('#1d2b3a', 7, hot ? d[3] : K.gold);
    circle(-130, -4, 38, K.gold, 6); txt('$', -130, -1, 46, '#c98a12');
    txt(money(v), 30, -2, 64, col, 'center');
  });
  // cap badge
  withT(940, 210, 1, () => { rr(-96, -44, 192, 84, 16); fillStroke('#fff', 6, K.ink); txt('CAP. 1', 0, -10, 40, K.ink); txt('18 AÑOS', 0, 24, 24, '#667', 'center', { weight: 800 }); }, .05);
  ctx.restore();
  // goal thermometer (left)
  const p = clamp(Math.log10(v / 100) / 4), y0 = 1260, y1 = 430, x = 52;
  ctx.save(); ctx.translate((1 - k) * -120, 0); ctx.globalAlpha = 1 - DIVE_K;
  rr(x - 20, y1 - 10, 40, y0 - y1 + 20, 20); fillStroke('rgba(255,255,255,.85)', 6, K.ink);
  rr(x - 11, lerp(y0, y1, p) , 22, y0 - lerp(y0, y1, p) + 2, 11); ctx.fillStyle = hot && d[3] === K.green ? '#fff' : K.green; ctx.fill();
  circle(x, y0 + 30, 30, K.green, 6);
  for (const [q, lab] of [[.25, '1K'], [.5, '10K'], [.75, '100K'], [1, '1M']]) { const yy = lerp(y0, y1, q); ctx.beginPath(); ctx.moveTo(x - 20, yy); ctx.lineTo(x - 6, yy); ctx.lineWidth = 4; ctx.strokeStyle = K.ink; ctx.stroke(); txt(lab, x + 30, yy, 24, '#fff', 'left', { stroke: 7, strokeColor: K.ink }); }
  ctx.restore(); ctx.globalAlpha = 1;
}
const CAP_Y = 1530;
function captions(t) {
  const c = CAPS.find(c => t >= c[0] && t < c[1] + .12); if (!c) return;
  const words = c[2].split(' '), size = 58;
  const lens = words.map(w => w.length + 2), tot = lens.reduce((a, b) => a + b, 0);
  let acc = 0, act = 0; words.forEach((w, i) => { if (t >= c[0] + (c[1] - c[0]) * acc / tot) act = i; acc += lens[i]; });
  const sp = tw(' ', size) + 14, ws = words.map(w => tw(w, size));
  const lines = [[]]; let lw = 0;
  words.forEach((w, i) => { if (lw + ws[i] > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(i); lw += ws[i] + sp; });
  withT(540, CAP_Y, pop(t, c[0], .2), () => {
    lines.forEach((ln, li) => {
      const total = ln.reduce((a, i) => a + ws[i], 0) + sp * (ln.length - 1);
      let x = -total / 2; const y = (li - (lines.length - 1) / 2) * 78;
      rr(-total / 2 - 28, y - 42, total + 56, 84, 18); fillStroke('#ffffff', 6, K.ink);
      for (const i of ln) { const on = i === act; if (on) { rr(x - 8, y - 32, ws[i] + 16, 64, 12); ctx.fillStyle = K.gold; ctx.fill(); } txt(words[i], x + ws[i] / 2, y + 2, size, K.ink); x += ws[i] + sp; }
    });
  });
}

// ----- main draw -----
// ===== timeline (v2: dive into each tile) =====
const HOPS = [[6.2, 0, 1], [14.2, 1, 2], [18.4, 2, 3], [24.4, 3, 4], [29.2, 4, 5], [33.4, 5, 6]];
const MONEY = [[0, 100], [9.0, 40], [16.6, 160], [22.6, 610], [27.6, 570], [31.6, 1000]];
const DELTAS = [[9.0, 1, '-$60', K.red], [16.6, 2, '+$120', K.green], [22.6, 3, '+$450', K.green], [27.6, 4, '-$40', K.red], [31.6, 5, '+$430', K.green]];
const CAM = [
  [0, 540, 1330, 1], [3.0, 540, 1330, 1], [4.3, 540, -620, .52], [5.3, 540, -620, .52], [6.2, 650, 1300, 1], [6.7, 770, 1270, 1],
  [14.2, 770, 1270, 1], [14.7, 560, 1060, 1], [18.4, 560, 1060, 1], [18.9, 320, 860, 1], [24.4, 320, 860, 1], [24.9, 540, 660, 1],
  [29.2, 540, 660, 1], [29.7, 770, 470, 1], [33.4, 770, 470, 1], [33.9, 540, 330, 1], [34.2, 540, 330, 1], [35.3, 540, 110, .85], [99, 540, 110, .85],
];
const optAct = t => t >= 36.8 && t < 40.8 ? 0 : t >= 40.8 && t < 44.8 ? 1 : t >= 44.8 && t < 48.8 ? 2 : t >= 48.8 && t < 52.8 ? 3 : -1;
const DIVES = [
  { p: () => [TILES[1].x, TILES[1].y], a: 6.8, b: 7.25, c: 13.8, d: 14.2, f: 'lemon', tag: 'CASILLA 1 · LIMONADA' },
  { p: () => [TILES[2].x, TILES[2].y], a: 14.8, b: 15.25, c: 18.0, d: 18.4, f: 'week', tag: 'CASILLA 2 · SEMANA 1' },
  { p: () => [TILES[3].x, TILES[3].y], a: 20.6, b: 21.05, c: 24.0, d: 24.4, f: 'heat', tag: 'CARTA · OLA DE CALOR' },
  { p: () => [TILES[4].x, TILES[4].y], a: 25.0, b: 25.45, c: 28.8, d: 29.2, f: 'rain', tag: 'CASILLA 4 · LLUVIA' },
  { p: () => [TILES[5].x, TILES[5].y], a: 29.8, b: 30.25, c: 33.0, d: 33.4, f: 'month', tag: 'CASILLA 5 · FIN DE MES' },
  { p: () => BR[0].pts[1], a: 37.0, b: 37.45, c: 40.4, d: 40.8, f: 'drop', tag: 'A · DROPSHIPPING', col: K.blue },
  { p: () => BR[1].pts[1], a: 41.0, b: 41.45, c: 44.4, d: 44.8, f: 'ropa', tag: 'B · MARCA DE ROPA', col: K.pink },
  { p: () => BR[2].pts[1], a: 45.0, b: 45.45, c: 48.4, d: 48.8, f: 'resell', tag: 'C · REVENTA', col: K.orange },
  { p: () => BR[3].pts[1], a: 49.0, b: 49.45, c: 52.4, d: 52.8, f: 'crypto', tag: 'D · CRIPTO', col: K.purple },
];
function diveAt(t) { for (const d of DIVES) if (t >= d.a && t < d.d) return { d, k: t < d.c ? eInOut(seg(t, d.a, d.b)) : 1 - eInOut(seg(t, d.c, d.d)), lt: t - d.a }; return null; }

// ===== pawn character (for scenes) =====
const PC = { you: [K.pink, '#c2185b'], blue: [K.blue, '#2c63c9'], green: [K.green, '#239a58'], orange: [K.orange, '#c96f0a'], purple: [K.purple, '#6a40c9'], teal: ['#21c4c4', '#168f8f'], yellow: ['#ffc83d', '#c9961a'] };
const ARM = { idle: [[-64, -40], [64, -40]], up: [[-78, -205], [78, -205]], give: [[-62, -40], [104, -110]], hold: [[-40, -78], [40, -78]], sad: [[-38, -24], [38, -24]], umbrella: [[-62, -40], [36, -160]], type: [[-52, -64], [52, -58]] };
function pawnChar(x, y, s, o = {}) {
  const [c1, c2] = PC[o.c || 'you'], face = o.face || 'smile', t = o.t || 0;
  if (o.shadow !== false) { ctx.beginPath(); ctx.ellipse(x, y + 6, 60 * s, 18 * s, 0, 0, 7); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill(); }
  withT(x, y - (o.jump || 0), s, () => {
    const sq = o.sq || 1; ctx.scale(1 / Math.sqrt(sq), sq);
    ctx.beginPath(); ctx.ellipse(0, -8, 52, 20, 0, 0, 7); fillStroke(c2, 7, K.ink);
    ctx.beginPath(); ctx.moveTo(-40, -14); ctx.quadraticCurveTo(-34, -80, -20, -112); ctx.lineTo(20, -112); ctx.quadraticCurveTo(34, -80, 40, -14); ctx.closePath(); fillStroke(c1, 7, K.ink);
    ctx.beginPath(); ctx.ellipse(0, -114, 32, 11, 0, 0, 7); fillStroke(c2, 6, K.ink);
    circle(0, -160, 46, c1, 7);
    ctx.beginPath(); ctx.arc(-16, -176, 18, Math.PI * 1.1, Math.PI * 1.6); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineCap = 'round'; ctx.stroke();
    // face
    const bl = face === 'happy' ? 1 : blinkAt(t, (o.ph || 0));
    for (const ex of [-16, 16]) {
      if (face === 'happy') { ctx.beginPath(); ctx.moveTo(ex - 9, -156); ctx.quadraticCurveTo(ex, -170, ex + 9, -156); ctx.lineWidth = 5; ctx.strokeStyle = K.ink; ctx.stroke(); continue; }
      ctx.beginPath(); ctx.ellipse(ex, -158, face === 'wow' ? 11 : 9, (face === 'wow' ? 14 : 12) * bl, 0, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = K.ink; ctx.stroke();
      if (bl > .5) circle(ex + 2, -156 + (face === 'sad' ? 3 : 0), face === 'wow' ? 4 : 5, K.ink, 0);
      if (face === 'sad') { ctx.beginPath(); ctx.moveTo(ex - 10, -176 + (ex < 0 ? 4 : -2)); ctx.lineTo(ex + 10, -176 + (ex < 0 ? -2 : 4)); ctx.lineWidth = 4; ctx.stroke(); }
    }
    ctx.beginPath(); ctx.lineWidth = 5; ctx.strokeStyle = K.ink;
    if (face === 'wow') { ctx.ellipse(0, -132, 8, 11, 0, 0, 7); ctx.fillStyle = K.ink; ctx.fill(); }
    else if (face === 'sad') { ctx.arc(0, -124, 12, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke(); }
    else if (face === 'happy') { ctx.moveTo(-16, -142); ctx.quadraticCurveTo(0, -116, 16, -142); ctx.closePath(); ctx.fillStyle = '#7a1f2b'; ctx.fill(); ctx.stroke(); }
    else { ctx.arc(0, -140, 13, Math.PI * .15, Math.PI * .85); ctx.stroke(); }
    if (o.sweat) { ctx.beginPath(); ctx.moveTo(40, -196); ctx.quadraticCurveTo(54, -170, 40, -164); ctx.quadraticCurveTo(26, -170, 40, -196); fillStroke('#8fd8ff', 4, K.ink); }
    // arms
    const A = o.arms || ARM[o.pose || 'idle'];
    for (const [i, h] of A.entries()) {
      const sh = [i ? 30 : -30, -86];
      ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sh[0], sh[1]); ctx.quadraticCurveTo((sh[0] + h[0]) / 2 + (i ? 14 : -14), (sh[1] + h[1]) / 2 + 12, h[0], h[1]);
      ctx.lineWidth = 31; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.lineWidth = 17; ctx.strokeStyle = c1; ctx.stroke();
    }
    if (o.item) o.item(A);
    for (const h of A) circle(h[0], h[1], 15, c1, 6);
  });
}

// ===== scene backgrounds =====
function buildPark() {
  return onCanvas(off(W, H), () => {
    let g = ctx.createLinearGradient(0, 0, 0, 1260); g.addColorStop(0, '#6fc8ff'); g.addColorStop(1, '#d9f3ff'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1260);
    for (const [x, y, s] of [[160, 560, 1], [620, 470, .8], [980, 640, .9]]) for (const [dx, dy, r] of [[-50, 0, 40], [0, -18, 52], [50, 0, 40]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(0, 1180); for (let x = 0; x <= W; x += 60) ctx.lineTo(x, 1150 + Math.sin(x / 90) * 26); ctx.lineTo(W, 1300); ctx.lineTo(0, 1300); ctx.closePath(); fillStroke('#a6dd8a', 6, K.ink);
    for (const x of [60, 250, 860, 1030]) tree(x, 1250, 1.3, '#4fb35a');
    g = ctx.createLinearGradient(0, 1250, 0, H); g.addColorStop(0, '#8bd46f'); g.addColorStop(1, '#69bf57'); ctx.fillStyle = g; ctx.fillRect(0, 1250, W, H - 1250);
    rr(-10, 1440, W + 20, 150, 0); fillStroke('#efe0c4', 6, K.ink);
    ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.lineWidth = 4; for (let x = 0; x < W; x += 120) { ctx.beginPath(); ctx.moveTo(x, 1443); ctx.lineTo(x - 30, 1587); ctx.stroke(); }
  });
}
function buildRoom(wall, stripe) {
  return onCanvas(off(W, H), () => {
    ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = stripe; for (let x = 0; x < W; x += 90) ctx.fillRect(x, 0, 36, 1300);
    rr(-10, 1290, W + 20, 30, 0); fillStroke('#c9a27a', 6, K.ink);
    const g = ctx.createLinearGradient(0, 1320, 0, H); g.addColorStop(0, '#d9a66b'); g.addColorStop(1, '#b9844e'); ctx.fillStyle = g; ctx.fillRect(0, 1320, W, H - 1320);
    ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.lineWidth = 4; for (let y = 1380; y < H; y += 70) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  });
}
function buildScenes() {
  BG.park = buildPark(); BG.home = buildRoom('#ffe9c7', 'rgba(255,200,140,.25)'); BG.office = buildRoom('#e3ecff', 'rgba(150,180,255,.18)');
  BG.studio = buildRoom('#ffe3ef', 'rgba(255,150,190,.2)'); BG.shop = buildRoom('#2e2a3e', 'rgba(255,255,255,.04)');
}

// ===== scene props =====
function standBig(x, y, s, o = {}) {
  withT(x, y, s, () => {
    rr(-196, -430, 22, 300, 6); fillStroke('#c98b4f', 6, K.ink); rr(174, -430, 22, 300, 6); fillStroke('#c98b4f', 6, K.ink);
    ctx.beginPath(); ctx.moveTo(-250, -420); ctx.lineTo(250, -420); ctx.lineTo(214, -520); ctx.lineTo(-214, -520); ctx.closePath(); fillStroke(K.gold, 7, K.ink);
    for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.arc(-219 + i * 62.5, -420, 31, 0, Math.PI); fillStroke(i % 2 ? K.gold : '#fff', 6, K.ink); }
    rr(-236, -176, 472, 30, 10); fillStroke('#c98b4f', 6, K.ink);
    if (o.items) o.items();
    rr(-220, -150, 440, 150, 14); fillStroke('#fff', 7, K.ink);
    ctx.save(); rr(-220, -150, 440, 150, 14); ctx.clip(); for (let i = -220; i < 220; i += 60) { ctx.fillStyle = 'rgba(255,210,63,.35)'; ctx.fillRect(i, -150, 30, 150); } ctx.restore();
    rr(-150, -128, 300, 104, 14); fillStroke(K.paper, 5, K.ink); txt('LIMONADA', 0, -94, 46, K.ink); txt('$2 el vaso', 0, -50, 30, '#2f9e5a');
  });
}
function cup(x, y, s) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-20, -50); ctx.lineTo(20, -50); ctx.lineTo(15, 0); ctx.lineTo(-15, 0); ctx.closePath(); fillStroke('#fff8b0', 5, K.ink); ctx.beginPath(); ctx.moveTo(-18, -38); ctx.lineTo(18, -38); ctx.lineWidth = 4; ctx.strokeStyle = K.gold; ctx.stroke(); ctx.beginPath(); ctx.moveTo(8, -50); ctx.lineTo(16, -74); ctx.lineWidth = 5; ctx.strokeStyle = K.pink; ctx.stroke(); }); }
function pitcher(x, y, s) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-36, -110); ctx.lineTo(36, -110); ctx.lineTo(42, 0); ctx.lineTo(-42, 0); ctx.closePath(); fillStroke('rgba(255,240,140,.9)', 6, K.ink); ctx.beginPath(); ctx.arc(46, -56, 24, -Math.PI / 2, Math.PI / 2); ctx.lineWidth = 8; ctx.strokeStyle = K.ink; ctx.stroke(); lemon(-6, -60, .5); }); }
function sugar(x, y, s) { withT(x, y, s, () => { rr(-34, -80, 68, 80, 10); fillStroke('#fff', 6, K.ink); txt('AZÚCAR', 0, -40, 16, K.ink); }); }
function coin2(x, y, r, rot = 0) { withT(x, y, 1, () => { ctx.scale(Math.max(.15, Math.abs(Math.cos(rot))), 1); circle(0, 0, r, K.gold, Math.max(4, r * .18)); txt('$', 0, 2, r * 1.1, '#c98a12'); }); }
function sceneCard(x, y, w, h, s, fn, head = K.gold) { panel(x, y, w, h, s, fn, -.015, head); }
function bills(x, y, s, n = 5) { withT(x, y, s, () => { for (let i = 0; i < n; i++) { rr(-80, -i * 16 - 30, 160, 30, 6); fillStroke('#8fd49a', 5, K.ink); circle(0, -i * 16 - 15, 9, '#bfe8c4', 3); } }); }
function shirt(x, y, s, col, logo = true) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-30, -50); ctx.quadraticCurveTo(0, -30, 30, -50); ctx.lineTo(70, -26); ctx.lineTo(52, 4); ctx.lineTo(36, -6); ctx.lineTo(36, 56); ctx.lineTo(-36, 56); ctx.lineTo(-36, -6); ctx.lineTo(-52, 4); ctx.lineTo(-70, -26); ctx.closePath(); fillStroke(col, 6, K.ink); if (logo) { starPath(0, 10, 18); fillStroke(K.gold, 4, K.ink); } }); }
function shoeBox(x, y, s) { withT(x, y, s, () => { rr(-70, -40, 140, 80, 6); fillStroke(K.orange, 5, K.ink); rr(-74, -46, 148, 20, 5); fillStroke('#e0750a', 5, K.ink); ctx.beginPath(); ctx.moveTo(-30, 10); ctx.quadraticCurveTo(0, -10, 30, 10); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke(); }); }
function tag(text, col = K.ink) { // scene tag pill under the HUD
  const w = tw(text, 34) + 60;
  withT(560, 420, 1, () => { rr(-w / 2, -34, w, 68, 34); fillStroke(col, 6, K.ink); txt(text, 0, 2, 34, '#fff'); });
}

// ===== scenes =====
function scLemon(lt, t) {
  ctx.drawImage(BG.park, 0, 0);
  const items = () => {
    if (lt > 1.0) withT(-150, -176, pop(lt, 1.0), () => { lemon(-10, -26, .9); lemon(34, -20, .8); lemon(10, -48, .8); });
    if (lt > 1.3) sugar(-60, -176, pop(lt, 1.3));
    if (lt > 1.6) withT(40, -176, pop(lt, 1.6), () => { for (let i = 0; i < 4; i++) cup(i * 26, -i * 6, .7); });
    if (lt > 3.8) pitcher(170, -176, pop(lt, 3.8) * .9);
  };
  const happy = lt > 6.0;
  pawnChar(430, 1390, 1.9, { pose: happy ? 'up' : 'idle', face: happy ? 'happy' : 'smile', t, shadow: false, jump: happy ? Math.abs(Math.sin((lt - 6) * 8)) * 20 : 0 });
  const bs = pop(lt, .45, .45);
  if (bs > 0) withT(430, 1520, bs, () => standBig(0, 0, 1.6, { items: () => items() }));
  // shopping list
  sceneCard(560, 630, 760, 300, lt < 3.6 ? pop(lt, .6) * (1 - seg(lt, 3.35, 3.6)) : 0, () => {
    txt('TU INVERSIÓN', 0, -108, 34, '#556');
    const rows = [['Limones', '$25', .9], ['Azúcar', '$10', 1.2], ['Vasos', '$15', 1.5], ['Mesa', '$10', 1.8]];
    rows.forEach(([a, b, t0], i) => { if (lt < t0) return; const x = i % 2 ? 60 : -300, y = -46 + Math.floor(i / 2) * 56; ctx.globalAlpha = seg(lt, t0, t0 + .15); txt(a, x, y, 36, K.ink, 'left', { weight: 800 }); txt(b, x + 240, y, 38, K.ink, 'right'); ctx.globalAlpha = 1; });
    if (lt > 2.2) withT(0, 100, pop(lt, 2.2), () => { rr(-170, -32, 340, 64, 32); fillStroke(K.red, 5, K.ink); txt('TOTAL  -$60', 0, 2, 36, '#fff'); });
  });
  // unit economics
  sceneCard(560, 630, 820, 280, lt > 3.75 ? pop(lt, 3.75) : 0, () => {
    txt('CADA VASO', 0, -96, 34, '#556');
    const row = (t0, x, lab, val, col) => { if (lt < t0) return; withT(x, 10, pop(lt, t0, .3), () => { txt(val, 0, -6, 64, col); txt(lab, 0, 48, 26, '#667', 'center', { weight: 800 }); }); };
    row(3.8, -265, 'TE CUESTA', '$0,50', K.red); row(5.3, 0, 'LO VENDES', '$2,00', K.ink); row(5.9, 265, 'GANAS', '$1,50', '#2f9e5a');
    if (lt > 5.3) txt('→', -132, 2, 54, '#99a'); if (lt > 5.9) txt('=', 132, 2, 54, '#99a');
  });
}
function queue(lt, n, t, sweat = false, speed = 1) {
  const cols = ['blue', 'green', 'orange', 'purple', 'teal', 'yellow', 'blue', 'green'];
  for (let i = n - 1; i >= 0; i--) {
    const k = eOut(seg(lt, .2 + i * .12 * speed, .8 + i * .12 * speed)), x = lerp(1300 + i * 140, 870 + i * 125, k);
    pawnChar(x, 1540 + (i % 2) * 14, 1.5, { c: cols[i], face: sweat ? 'sad' : 'smile', sweat, t, ph: i * .7, jump: Math.abs(Math.sin(t * 6 + i)) * 8 });
  }
}
function sellCups(lt, t0, t1, rate) { for (let i = 0; i < 12; i++) { const s0 = t0 + i / rate, u = seg(lt, s0, s0 + .45); if (u <= 0 || u >= 1 || s0 > t1) continue; cup(lerp(620, 830, u), lerp(1200, 1300, u) - 4 * 120 * u * (1 - u), .9); } }
function counterCard(lt, label, n, t0, t1) {
  sceneCard(560, 600, 560, 220, pop(lt, .3), () => { txt(label, 0, -60, 30, '#556'); txt(String(Math.round(lerp(0, n, eOut(seg(lt, t0, t1))))), 0, 24, 100, K.ink); });
}
function scWeek(lt, t) {
  ctx.drawImage(BG.park, 0, 0);
  const giving = lt > .8 && Math.sin(lt * 9) > 0;
  pawnChar(430, 1390, 1.9, { pose: giving ? 'give' : 'idle', face: 'happy', t, shadow: false });
  standBig(430, 1520, 1.6, { items: () => { pitcher(150, -176, .9); for (let i = 0; i < 3; i++) cup(-150 + i * 30, -176, .7); } });
  queue(lt, 3, t);
  sellCups(lt, .8, 3.0, 3);
  counterCard(lt, 'VASOS VENDIDOS', 80, .5, 2.6);
}
function scHeat(lt, t) {
  ctx.drawImage(BG.park, 0, 0);
  ctx.fillStyle = 'rgba(255,140,40,.22)'; ctx.fillRect(0, 0, W, H);
  withT(935, 900, 1 + .05 * Math.sin(t * 6), () => { ctx.rotate(t * .5); sun(0, 0, 95); });
  withT(935, 900, pop(lt, .5), () => txt('40°C', 0, 4, 64, '#fff', 'center', { stroke: 14, strokeColor: K.ink }));
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 5; for (let i = 0; i < 6; i++) { const y = 900 + i * 60; ctx.beginPath(); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, y + Math.sin(x / 40 + t * 8 + i) * 8); ctx.stroke(); }
  const giving = Math.sin(lt * 16) > 0;
  pawnChar(430, 1390, 1.9, { pose: giving ? 'give' : 'idle', face: 'happy', sweat: true, t, shadow: false });
  standBig(430, 1520, 1.6, { items: () => { pitcher(150, -176, .9); pitcher(-140, -176, .9); } });
  queue(lt, 5, t, true, .6);
  sellCups(lt, .4, 3.4, 6);
  counterCard(lt, 'VASOS VENDIDOS', 300, .4, 2.4);
  burst(650, 990, pop(lt, .7) * (1 - seg(lt, 3.0, 3.3)), .08, 'x3', 100, K.orange, '#fff', 4);
}
function scRain(lt, t) {
  ctx.drawImage(BG.park, 0, 0);
  ctx.fillStyle = 'rgba(30,40,80,.45)'; ctx.fillRect(0, 0, W, H);
  for (const [x, y, rx] of [[220, 1520, 120], [760, 1560, 160], [520, 1700, 140]]) { ell(x, y, rx, rx * .22, 'rgba(120,170,230,.55)', 4); const rp = (t * 1.3 + x) % 1; ctx.beginPath(); ctx.ellipse(x, y, rx * rp, rx * .22 * rp, 0, 0, 7); ctx.lineWidth = 3; ctx.strokeStyle = `rgba(255,255,255,${1 - rp})`; ctx.stroke(); }
  const rot = seg(lt, 1.4, 2.4);
  const items = () => {
    const col = rot > 0 ? `rgb(${Math.round(lerp(255, 150, rot))},${Math.round(lerp(225, 160, rot))},${Math.round(lerp(77, 60, rot))})` : null;
    for (const [x, y, s] of [[-140, -200, .9], [-90, -196, .8], [-115, -228, .8], [60, -200, .9], [110, -198, .8]]) {
      lemon(x, y, s);
      if (rot > 0) { ctx.beginPath(); ctx.ellipse(x, y, 34 * s, 22 * s, 0, 0, 7); ctx.fillStyle = `rgba(110,130,50,${rot * .75})`; ctx.fill(); }
    }
    if (lt > 2.0) for (let i = 0; i < 3; i++) { const a = t * 6 + i * 2; circle(-20 + Math.cos(a) * 80, -260 + Math.sin(a * 1.3) * 30, 6, K.ink, 0); }
  };
  pawnChar(430, 1390, 1.9, { pose: 'umbrella', face: 'sad', t, shadow: false, item: (A) => { const h = A[1]; ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.lineTo(h[0], h[1] - 120); ctx.lineWidth = 8; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.beginPath(); ctx.arc(h[0], h[1] - 120, 120, Math.PI, 0); ctx.closePath(); fillStroke(K.blue, 7, K.ink); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(h[0], h[1] - 240); ctx.quadraticCurveTo(h[0] + i * 30, h[1] - 180, h[0] + i * 48, h[1] - 120); ctx.lineWidth = 4; ctx.stroke(); } } });
  standBig(430, 1520, 1.6, { items });
  const r = rng(5); ctx.strokeStyle = 'rgba(210,230,255,.8)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 140; i++) { const x0 = r() * (W + 200), sp = 1500 + r() * 600, y = (r() * H + t * sp) % (H + 100) - 50, x = ((x0 - y * .18) % (W + 200) + W + 200) % (W + 200); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 48); ctx.stroke(); }
  cloudIcon(780, 820, 2.2 * pop(lt, .3), '#8e98ad'); cloudIcon(300, 760, 1.6 * pop(lt, .5), '#7d879c');
  if (lt > 2.0) burst(820, 960, pop(lt, 2.0), -.06, 'LIMONES DAÑADOS', 44, K.red, '#fff', 8);
}
function scMonth(lt, t) {
  ctx.drawImage(BG.home, 0, 0);
  rr(660, 520, 300, 360, 16); fillStroke('#1d2a4a', 8, K.ink); circle(820, 640, 50, '#fff4c8', 5); ctx.beginPath(); ctx.moveTo(810, 520); ctx.lineTo(810, 880); ctx.moveTo(660, 700); ctx.lineTo(960, 700); ctx.lineWidth = 10; ctx.strokeStyle = '#c9a27a'; ctx.stroke();
  const win = lt > 1.8;
  pawnChar(540, 1380, 1.9, { pose: win ? 'up' : 'hold', face: win ? 'happy' : 'smile', t, shadow: false, jump: win ? Math.abs(Math.sin((lt - 1.8) * 8)) * 26 : 0 });
  rr(80, 1250, 920, 50, 12); fillStroke('#a8693a', 7, K.ink); rr(130, 1300, 40, 200, 8); fillStroke('#8a5530', 6, K.ink); rr(910, 1300, 40, 200, 8); fillStroke('#8a5530', 6, K.ink);
  // jar
  const fill = eOut(seg(lt, .3, 1.8));
  withT(330, 1250, 1, () => { ctx.save(); rr(-90, -230, 180, 230, 30); ctx.clip(); ctx.fillStyle = K.gold; ctx.fillRect(-90, -230 * fill, 180, 230 * fill); for (let i = 0; i < 14; i++) if (i / 14 < fill) circle(-60 + (i % 4) * 40, -16 - Math.floor(i / 4) * 38, 18, '#ffe27a', 4); ctx.restore(); rr(-90, -230, 180, 230, 30); ctx.lineWidth = 7; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.25)'; rr(-70, -210, 26, 160, 13); ctx.fill(); rr(-70, -260, 140, 34, 10); fillStroke('#c9a27a', 6, K.ink); });
  bills(760, 1250, 1.1 * pop(lt, .8), 6);
  for (let i = 0; i < 10; i++) { const u = seg(lt, .3 + i * .12, .8 + i * .12); if (u > 0 && u < 1) coin2(lerp(540, 330, u), lerp(1000, 1080, u) - 4 * 160 * u * (1 - u), 22, t * 9 + i); }
  burst(560, 760, pop(lt, 1.8) * (1 - seg(lt, 3.1, 3.4)), -.06, '¡$1.000!', 110, K.green, '#fff', 5);
  confetti(lt, 1.8, 120, 6, [K.gold, K.pink, K.green, '#fff', K.blue]);
}
function scDrop(lt, t) {
  ctx.drawImage(BG.office, 0, 0);
  pawnChar(890, 1230, 1.35, { pose: 'up', face: 'happy', t, shadow: false, jump: Math.abs(Math.sin(lt * 5)) * 12 });
  rr(30, 1200, 1020, 50, 12); fillStroke('#8a6a4a', 7, K.ink);
  withT(470, 1200, 1.22, () => { rr(-280, -380, 560, 360, 20); fillStroke('#2b3140', 8, K.ink); rr(-252, -352, 504, 304, 10); fillStroke('#fff', 0); ctx.fillStyle = K.blue; ctx.fillRect(-252, -352, 504, 56); txt('MI TIENDA ONLINE', 0, -324, 30, '#fff'); for (let i = 0; i < 3; i++) { rr(-232 + i * 162, -280, 140, 150, 10); fillStroke('#eef3ff', 4, '#c9d4ee'); shirt(-162 + i * 162, -210, .6, [K.pink, K.green, K.orange][i], false); } ctx.beginPath(); ctx.moveTo(-320, -20); ctx.lineTo(320, -20); ctx.lineTo(280, 0); ctx.lineTo(-280, 0); ctx.closePath(); fillStroke('#3a4152', 6, K.ink); });
  ['Nuevo pedido  +$12', 'Nuevo pedido  +$18', 'Nuevo pedido  +$15'].forEach((m, i) => { const s = pop(lt, .7 + i * .55); if (s <= 0) return; withT(560, 540 + i * 100, s, () => { rr(-300, -40, 600, 80, 26); fillStroke('#fff', 5, K.ink); circle(-250, 0, 26, K.green, 4); txt('✓', -250, 2, 30, '#fff'); txt(m, 30, 2, 32, K.ink, 'center'); }); });
  const u = seg(lt, .3, 3.4);
  withT(lerp(-160, 1240, u), 1430, .9, () => { rr(-110, -110, 150, 100, 10); fillStroke('#fff', 6, K.ink); txt('PEDIDO', -35, -60, 22, K.ink); rr(40, -80, 80, 70, 10); fillStroke(K.blue, 6, K.ink); circle(-70, 0, 26, '#444', 6); circle(70, 0, 26, '#444', 6); });
  withT(800, 900, pop(lt, 1.9), () => { rr(-170, -40, 340, 80, 16); fillStroke(K.blue, 6, K.ink); txt('SIN INVENTARIO', 0, 2, 32, '#fff'); }, -.08);
}
function scRopa(lt, t) {
  ctx.drawImage(BG.studio, 0, 0);
  rr(80, 600, 560, 16, 8); fillStroke('#888', 5, K.ink); rr(90, 600, 14, 420, 6); fillStroke('#888', 5, K.ink); rr(616, 600, 14, 420, 6); fillStroke('#888', 5, K.ink);
  [K.pink, '#fff', K.blue, K.green].forEach((c, i) => { ctx.beginPath(); ctx.moveTo(170 + i * 125, 608); ctx.lineTo(170 + i * 125, 640); ctx.lineWidth = 5; ctx.strokeStyle = K.ink; ctx.stroke(); shirt(170 + i * 125, 700, .95 + .02 * Math.sin(t * 3 + i), c); });
  rr(560, 1220, 460, 40, 10); fillStroke('#c98b4f', 7, K.ink);
  shirt(790, 1150, 1.4, '#fff', lt > 1.2);
  const press = lt < 1.2 ? -240 + 240 * eInOut(seg(lt, .6, 1.15)) : -240 * eOut(seg(lt, 1.3, 1.8));
  withT(790, 1060 + press, 1, () => { rr(-60, -160, 120, 140, 14); fillStroke('#555', 6, K.ink); rr(-80, -24, 160, 40, 10); fillStroke('#777', 6, K.ink); });
  if (lt > 1.15 && lt < 1.6) { ctx.globalAlpha = 1 - seg(lt, 1.15, 1.6); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(790 + Math.cos(a) * 110, 1160 + Math.sin(a) * 70); ctx.lineTo(790 + Math.cos(a) * 160, 1160 + Math.sin(a) * 100); ctx.lineWidth = 8; ctx.strokeStyle = K.gold; ctx.stroke(); } ctx.globalAlpha = 1; }
  pawnChar(300, 1310, 1.7, { pose: 'hold', face: 'happy', t, item: (A) => shirt(0, -60, .9, K.pink) });
  withT(790, 1340, pop(lt, 1.5), () => { rr(-150, -40, 300, 80, 16); fillStroke(K.pink, 6, K.ink); txt('TU MARCA', 0, 2, 36, '#fff'); }, .06);
}
function scResell(lt, t) {
  ctx.drawImage(BG.shop, 0, 0);
  for (let r = 0; r < 4; r++) { rr(40, 560 + r * 200, 1000, 20, 6); fillStroke('#6b5b4b', 5, K.ink); for (let c = 0; c < 6; c++) shoeBox(120 + c * 168, 520 + r * 200, .95); }
  pawnChar(330, 1310, 1.7, { pose: 'hold', face: lt > 1.4 ? 'happy' : 'smile', t, item: () => withT(0, -76, .85, () => icon('C')) });
  // price tag
  const sw = Math.sin(t * 3) * .08;
  withT(780, 1020, pop(lt, .4), () => {
    ctx.rotate(sw); ctx.beginPath(); ctx.moveTo(0, -200); ctx.lineTo(0, -120); ctx.lineWidth = 5; ctx.strokeStyle = '#ddd'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-120, -120); ctx.lineTo(120, -120); ctx.lineTo(120, 110); ctx.lineTo(0, 170); ctx.lineTo(-120, 110); ctx.closePath(); fillStroke(K.paper, 7, K.ink); circle(0, -90, 12, K.ink, 0);
    txt('COMPRAS', 0, -50, 28, '#667'); txt('$100', 0, 0, 60, lt > 1.4 ? '#aab' : K.ink);
    if (lt > 1.4) { ctx.beginPath(); ctx.moveTo(-70, 4); ctx.lineTo(70, -4); ctx.lineWidth = 8; ctx.strokeStyle = K.red; ctx.stroke(); withT(0, 80, pop(lt, 1.4), () => { txt('VENDES', 0, -28, 24, '#667'); txt('$250', 0, 20, 64, '#2f9e5a'); }); }
  });
  burst(800, 1330, pop(lt, 1.8), -.06, '+$150', 70, K.green, '#fff', 4);
}
function scCrypto(lt, t) {
  ctx.fillStyle = '#12122a'; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(120,120,255,.12)'; ctx.lineWidth = 2; for (let x = 0; x < W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  const up = [[300, 1250], [380, 1180], [450, 1210], [540, 1050], [610, 1090], [690, 850], [770, 700]], down = [[770, 700], [840, 950], [890, 910], [970, 1300]];
  const draw = (pts, k, col) => { const n = (pts.length - 1) * k; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); let last = pts[0]; for (let i = 1; i <= Math.ceil(n) && i < pts.length; i++) { const f = Math.min(1, n - (i - 1)); last = [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]; ctx.lineTo(last[0], last[1]); } ctx.lineWidth = 22; ctx.strokeStyle = K.ink; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = col; ctx.stroke(); return last; };
  const tip = draw(up, eInOut(seg(lt, .3, 1.6)), K.green);
  if (lt < 1.9) withT(tip[0], tip[1] - 40, 1, () => { ctx.rotate(-.6); rr(-20, -60, 40, 90, 20); fillStroke('#fff', 6, K.ink); ctx.beginPath(); ctx.moveTo(-20, -40); ctx.quadraticCurveTo(0, -100, 20, -40); fillStroke(K.red, 6, K.ink); circle(0, -14, 10, K.blue, 4); ctx.beginPath(); ctx.moveTo(-12, 30); ctx.lineTo(0, 30 + 40 + Math.sin(t * 30) * 10); ctx.lineTo(12, 30); fillStroke(K.orange, 5, K.ink); });
  if (lt > 1.6) burst(600, 620, pop(lt, 1.6) * (1 - seg(lt, 2.1, 2.3)), -.06, '+300%', 80, K.green, '#fff', 3);
  if (lt > 1.9) { const e = draw(down, eOut(seg(lt, 1.9, 2.5)), K.red); if (lt > 2.4) burst(800, 1120, pop(lt, 2.4), .06, '-90%', 90, K.red, '#fff', 7); }
  pawnChar(170, 1390, 1.5, { pose: lt < 1.9 ? 'up' : 'sad', face: lt < 1.9 ? 'wow' : 'sad', t, c: 'you' });
}
const SCENES = { lemon: scLemon, week: scWeek, heat: scHeat, rain: scRain, month: scMonth, drop: scDrop, ropa: scRopa, resell: scResell, crypto: scCrypto };
function drawScene(dv, t) { SCENES[dv.d.f](dv.lt, t); tag(dv.d.tag, dv.d.col || K.ink); }

// ===== world / overlays (v2) =====
function drawWorld(t) {
  ctx.drawImage(BG.world, WX0, WY0, WW, WH);
  ctx.setLineDash([4, 40]); ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(255,255,255,.7)';
  for (const b of BR) { ctx.beginPath(); ctx.moveTo(b.pts[2][0], b.pts[2][1]); ctx.quadraticCurveTo((b.pts[2][0] + TROPHY[0]) / 2, -700, TROPHY[0], TROPHY[1] + 80); ctx.stroke(); }
  ctx.setLineDash([]);
  trophy(TROPHY[0], TROPHY[1], 1, t);
  const act = optAct(t);
  for (let i = 0; i < 4; i++) { const b = BR[i]; road(b.pts[0], b.pts[1], 80, '#f4e6c8', act === i ? b.col + '88' : null); road(b.pts[1], b.pts[2], 70, '#efe2c4'); }
  for (let i = 0; i < TILES.length - 1; i++) road([TILES[i].x, TILES[i].y], [TILES[i + 1].x, TILES[i + 1].y]);
  for (let i = 0; i < 4; i++) {
    const b = BR[i], [x, y] = b.pts[1], on = act === i, s = on ? 1 + .08 * Math.sin(t * 8) : 1;
    withT(x, y, s, () => { tileBlock(0, 0, b.col, '#00000055'); circle(-46, -8, 40, '#fff', 6); txt(b.L, -46, -6, 58, K.ink); withT(40, -4, .62, () => icon(b.L)); });
    const [x2, y2] = b.pts[2]; tileBlock(x2, y2, '#ffffff', '#c9c9d4', 160, 120); txt('?', x2, y2, 70, '#b0b0c0');
  }
  const visited = i => HOPS.some(h => h[2] === i && t > h[0] + 1.2 && i < 6);
  for (let i = 0; i < TILES.length; i++) {
    const T = TILES[i], x = T.x, y = T.y;
    if (T.type === 'start') { tileBlock(x, y, '#ffffff', '#c9c9d4'); txt('SALIDA', x, y - 22, 34, K.ink); txt('$100', x, y + 22, 36, '#2f9e5a'); }
    if (T.type === 'lemon') { tileBlock(x, y, '#ffe066', '#d1b13c'); lemon(x - 34, y - 14, 1.0); lemon(x + 36, y - 6, .85); txt('LIMONADA', x, y + 46, 26, K.ink); }
    if (T.type === 'plus') { tileBlock(x, y, '#5fd38a', '#2f9e5a'); txt(T.val, x, y, 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
    if (T.type === 'minus') { tileBlock(x, y, '#ff7676', '#c94444'); txt(T.val, x, y, 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
    if (T.type === 'card') { tileBlock(x, y, K.gold, '#c9a12a'); rr(x - 34, y - 46, 68, 92, 10); fillStroke(K.purple, 6, K.ink); txt('?', x, y + 2, 64, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); }
    if (T.type === 'fork') { tileBlock(x, y, '#2b2b4a', '#16162a', 230, 160); starPath(x, y - 14, 34); fillStroke(K.gold, 5, K.ink); txt('CRUCE', x, y + 42, 30, '#fff'); }
    if (visited(i) && i > 0) { circle(x + 82, y - 58, 26, K.green, 6); ctx.beginPath(); ctx.moveTo(x + 70, y - 58); ctx.lineTo(x + 80, y - 48); ctx.lineTo(x + 96, y - 68); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.stroke(); }
  }
  if (t > 6.9) withT(TILES[1].x + 150, TILES[1].y + 40, 1, () => lemonStand(0, 0, .8));
  if (t > 18.9 && t < 20.7) withT(TILES[3].x + 20, TILES[3].y - 240, pop(t, 19.6) * (1 - seg(t, 20.5, 20.7)), () => sun(0, 0, 50));
  const P = pawnAt(t), face = t > 19.6 && t < 20.7 ? 'wow' : 'smile';
  pawn(P.pos[0], P.pos[1] - P.lift, 1, P.sq, face, t);
}
function overlays(t) {
  if (t > 3.7 && t < 6.0) {
    const s = pop(t, 3.7, .45) * (1 - eInOut(seg(t, 5.5, 5.95)));
    withT(540, 1280, s, () => {
      ctx.transform(1, 0, -.12, 1, 0, 0);
      txt('TU CAMINO', 8, -66, 110, '#2f9e5a', 'center', { stroke: 28, strokeColor: '#2f9e5a' }); txt('TU CAMINO', 0, -76, 110, '#fff', 'center', { stroke: 18, strokeColor: K.ink });
      txt('AL MILLÓN', 8, 74, 140, K.pink, 'center', { stroke: 30, strokeColor: K.pink }); txt('AL MILLÓN', 0, 64, 140, K.gold, 'center', { stroke: 20, strokeColor: K.ink });
    }, -.05);
  }
  if (t > 18.95 && t < 20.75) {
    const f = seg(t, 19.15, 19.75), sx = Math.abs(Math.cos(Math.PI * f)), front = f > .5, s = pop(t, 18.95) * (1 - seg(t, 20.45, 20.7));
    withT(540, 700, s, () => {
      ctx.scale(Math.max(.02, sx), 1);
      ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(-200, -250, 420, 520, 30); ctx.fill();
      rr(-210, -260, 420, 520, 30); fillStroke(front ? K.paper : K.purple, 8, K.ink);
      if (!front) { rr(-180, -230, 360, 460, 22); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.stroke(); txt('?', 0, 0, 220, '#fff', 'center', { stroke: 16, strokeColor: K.ink }); }
      else { txt('CARTA SORPRESA', 0, -210, 30, '#889'); sun(0, -70, 70); txt('¡OLA DE', 0, 80, 56, K.ink); txt('CALOR!', 0, 138, 64, K.orange, 'center', { stroke: 10, strokeColor: K.ink }); rr(-120, 182, 240, 56, 28); fillStroke(K.green, 5, K.ink); txt('VENTAS x3', 0, 211, 32, '#fff'); }
    }, -.04);
  }
  if (t > 52.8) {
    burst(560, 560, pop(t, 52.9), -.04, '¿QUÉ CAMINO TOMAS?', 62, K.pink, K.gold, 9);
    const st = eOut(seg(t, 54.2, 54.5)); if (st > 0) { ctx.globalAlpha = st; rr(20, 1222, 1040, 236, 34); fillStroke('rgba(22,32,46,.82)', 6, K.ink); ctx.globalAlpha = 1; }
    BR.forEach((b, i) => {
      const s = pop(t, 54.3 + i * .15); if (s <= 0) return;
      const bump = t > 54.5 && t < 56.4 ? Math.max(0, Math.sin((t - 54.5 - i * .3) * 6)) * .15 : 0;
      withT(180 + i * 240, 1316, s * (1 + bump), () => { circle(5, 7, 72, 'rgba(0,0,0,.3)', 0); circle(0, 0, 72, b.col, 8); txt(b.L, 0, 5, 96, '#fff', 'center', { stroke: 12, strokeColor: K.ink }); txt(b.short, 0, 104, 26, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); });
    });
    if (t > 58.1) withT(560, CAP_Y, pop(t, 58.1), () => { rr(-330, -48, 660, 96, 22); fillStroke(K.gold, 6, K.ink); txt('COMENTA ABAJO ↓', 0, 3, 54, K.ink); });
  }
}
function deltaFloat(t) {
  for (const [t0, , lab, col] of DELTAS) { if (t < t0 || t > t0 + 1.5) continue; const u = seg(t, t0, t0 + 1.5); ctx.globalAlpha = 1 - seg(u, .65, 1); withT(560, 318 + (1 - eOut(seg(u, 0, .3))) * 50, 1 + .2 * (1 - seg(u, 0, .2)), () => txt(lab, 0, 0, 60, col, 'center', { stroke: 14, strokeColor: K.ink })); ctx.globalAlpha = 1; }
}
const CAPS = [
  [0.2, 1.5, 'Tienes 18 años'], [1.5, 3.0, 'y 100 dólares.'], [3.1, 4.6, 'Tu meta: llegar al millón.'], [4.7, 6.0, 'Pero el camino lo eliges tú.'],
  [7.4, 8.9, 'Primera casilla:'], [8.9, 10.4, 'un puesto de limonada.'], [10.6, 12.1, 'Cada vaso te cuesta 50 centavos…'], [12.1, 13.6, 'y lo vendes a 2 dólares.'],
  [15.3, 17.6, 'Semana uno: vendes 80 vasos.'], [18.9, 20.2, 'Sacas una carta…'], [20.3, 22.6, '¡ola de calor! Vendes el triple.'],
  [25.5, 27.0, 'Luego llueve una semana…'], [27.0, 28.6, 'y se te dañan los limones.'], [30.3, 31.5, 'Cierras el mes'], [31.5, 32.8, 'con mil dólares.'],
  [34.0, 35.4, 'Y llegas al primer cruce:'], [35.4, 36.7, 'cuatro caminos.'],
  [37.2, 38.6, 'A: dropshipping.'], [38.6, 40.3, 'Vendes online sin tener inventario.'], [41.2, 42.9, 'B: tu propia marca de ropa.'], [42.9, 44.4, 'Más lenta… pero tuya.'],
  [45.2, 47.0, 'C: reventa. Compras zapatillas'], [47.0, 48.4, 'y las vendes más caras.'], [49.2, 50.8, 'D: lo metes todo en cripto.'], [50.8, 52.4, 'Puede multiplicarse… o desaparecer.'],
  [53.0, 54.4, '¿Qué camino tomas?'], [54.5, 56.2, 'Comenta A, B, C o D.'], [56.3, 58.0, 'La mayoría decide el capítulo 2.'],
];
const SCN = [[0, 6.2], [6.2, 14.2], [14.2, 18.4], [18.4, 24.4], [24.4, 29.2], [29.2, 33.4], [33.4, 40.8], [40.8, 48.8], [48.8, 52.8], [52.8, 59.5]].map(([a, b]) => ({ a, b }));
const SC = off(W, H);
let DIVE_K = 0;
function draw(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const dv = diveAt(t), k = dv ? dv.k : 0; DIVE_K = k;
  if (k < .999) {
    ctx.fillStyle = '#86d16f'; ctx.fillRect(0, 0, W, H);
    let [cx, cy, z] = camAt(t), iris = null;
    if (dv) { const [px, py] = dv.d.p(); cx = lerp(cx, px, k); cy = lerp(cy, py, k); z = z * (1 + 2.2 * k); iris = [540 + (px - cx) * z, 1050 + (py - cy) * z]; }
    ctx.save(); ctx.translate(540, 1050); ctx.scale(z, z); ctx.translate(-cx, -cy); drawWorld(t); ctx.restore();
    overlays(t);
    if (dv) {
      const r = 1500 * Math.pow(clamp((k - .12) / .88), 1.4);
      if (r > 1) {
        onCanvas(SC, () => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H); drawScene(dv, t); });
        ctx.save(); ctx.beginPath(); ctx.arc(iris[0], iris[1], r, 0, 7); ctx.clip(); ctx.drawImage(SC, 0, 0); ctx.restore();
        ctx.beginPath(); ctx.arc(iris[0], iris[1], r, 0, 7); ctx.lineWidth = 28; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = '#fff'; ctx.stroke();
      }
    }
  } else drawScene(dv, t);
  hud(t); deltaFloat(t); captionsOut(CUR_T);
}
window.ready = (async () => { for (const w of ['900', '800', '700']) await document.fonts.load(`${w} 40px Inter`); BG.world = buildWorld(); buildScenes(); return true; })();


// ===== voice-driven timing: story time <-> output time =====
const WARP_S = [0.0, 0.2, 6.1, 6.8, 7.25, 7.4, 13.7, 13.8, 14.2, 14.8, 15.25, 15.3, 17.9, 18.0, 18.4, 18.9, 20.6, 21.05, 23.9, 24.0, 24.4, 25.0, 25.45, 25.5, 28.7, 28.8, 29.2, 29.8, 30.25, 30.3, 32.9, 33.0, 33.4, 34.0, 36.8, 37.0, 37.2, 37.45, 40.3, 40.4, 40.8, 41.0, 41.2, 41.45, 44.3, 44.4, 44.8, 45.0, 45.2, 45.45, 48.3, 48.4, 48.8, 49.0, 49.2, 49.45, 52.3, 52.4, 52.8, 53.0, 58.0, 59.5], WARP_O = [0.0, 0.2, 7.82, 8.52, 9.33, 9.48, 16.32, 16.42, 17.14, 17.74, 18.55, 18.6, 21.27, 21.37, 22.09, 22.59, 24.29, 25.1, 27.95, 28.05, 28.77, 29.37, 30.18, 30.23, 34.14, 34.24, 34.96, 35.56, 36.37, 36.42, 39.03, 39.13, 39.85, 40.45, 43.33, 43.53, 43.89, 44.34, 47.72, 47.82, 48.54, 48.74, 49.1, 49.55, 53.83, 53.93, 54.65, 54.85, 55.21, 55.66, 59.72, 59.82, 60.54, 60.74, 61.1, 61.55, 66.2901, 66.3901, 67.1101, 67.3101, 73.1834, 74.6834];
function interp(x, X, Y) { if (x <= X[0]) return Y[0] + (x - X[0]); for (let i = 1; i < X.length; i++) if (x <= X[i]) return Y[i - 1] + (Y[i] - Y[i - 1]) * (x - X[i - 1]) / (X[i] - X[i - 1]); return Y[Y.length - 1] + (x - X[X.length - 1]); }
const toOut = t => interp(t, WARP_S, WARP_O), toStory = T => interp(T, WARP_O, WARP_S);
const CAPS_OUT = [{"text": "Tienes 18 años", "t0": 0.2600226757369615, "t1": 1.7100226757369614, "wt": [0.2600226757369615, 0.9366666666666668, 1.226689342403628]}, {"text": "y 100 dólares.", "t0": 1.8700226757369613, "t1": 3.150022675736962, "wt": [1.8700226757369613, 2.194013605442177, 2.5920181405895693]}, {"text": "Tu meta: llegar al millón.", "t0": 3.5600226757369615, "t1": 5.16, "wt": [3.5600226757369615, 3.705578231292517, 4.286689342403628, 4.6263038548752835, 4.77185941043084]}, {"text": "Pero el camino lo eliges tú.", "t0": 5.66, "t1": 7.62, "wt": [5.66, 5.942766439909297, 6.112426303854876, 6.50827664399093, 6.997936507936508, 7.393809523809524]}, {"text": "Primera casilla:", "t0": 9.53997732426304, "t1": 10.27997732426304, "wt": [9.53997732426304, 9.888231292517007]}, {"text": "un puesto de limonada.", "t0": 10.61997732426304, "t1": 11.77997732426304, "wt": [10.61997732426304, 10.771292517006804, 11.124331065759637, 11.275646258503402]}, {"text": "Cada vaso te cuesta 50 centavos…", "t0": 12.180000000000001, "t1": 14.120000000000001, "wt": [12.180000000000001, 12.473922902494332, 12.767868480725625, 12.944240362811792, 13.355736961451248, 13.532108843537415]}, {"text": "y lo vendes a 2 dólares.", "t0": 14.68, "t1": 16.060000000000002, "wt": [14.68, 14.780793650793651, 14.931995464852609, 15.404784580498866, 15.505578231292517, 15.60639455782313]}, {"text": "Primera semana: vendes 80 vasos.", "t0": 18.66, "t1": 21.01, "wt": [18.66, 19.229682539682543, 19.799387755102043, 20.297868480725626, 20.511496598639457]}, {"text": "Sacas una carta…", "t0": 22.649977324263038, "t1": 23.56997732426304, "wt": [22.649977324263038, 22.974693877551022, 23.191156462585035]}, {"text": "¡ola de calor! Vendes el triple.", "t0": 23.84997732426304, "t1": 26.039977324263038, "wt": [23.84997732426304, 24.153015873015875, 24.334829931972788, 24.94907029478458, 25.37331065759637, 25.55514739229025]}, {"text": "Luego llueve una semana…", "t0": 30.289977324263038, "t1": 32.19997732426304, "wt": [30.289977324263038, 31.029591836734696, 31.46079365079365, 31.70718820861678]}, {"text": "y se te dañan los limones.", "t0": 32.44997732426304, "t1": 33.87997732426304, "wt": [32.44997732426304, 32.55591836734694, 32.71480725623583, 32.87369614512472, 33.191473922902496, 33.40331065759637]}, {"text": "Cierras el mes", "t0": 36.480000000000004, "t1": 37.67000000000001, "wt": [36.480000000000004, 37.18000000000001, 37.39000000000001]}, {"text": "con mil dólares.", "t0": 37.95, "t1": 38.77, "wt": [37.95, 38.14292517006803, 38.33587301587302]}, {"text": "Y llegas al primer cruce:", "t0": 40.51002267573697, "t1": 41.97002267573697, "wt": [40.51002267573697, 40.62231292517008, 41.015396825396834, 41.18385487528346, 41.576938775510214]}, {"text": "cuatro caminos.", "t0": 42.16002267573697, "t1": 43.07002267573697, "wt": [42.16002267573697, 42.55814058956917]}, {"text": "Camino A: dropshipping.", "t0": 43.95004535147394, "t1": 45.38004535147394, "wt": [43.95004535147394, 44.32628117913834, 44.48752834467122]}, {"text": "Vendes online sin tener inventario.", "t0": 45.63004535147394, "t1": 47.46004535147394, "wt": [45.63004535147394, 45.98587301587303, 46.341700680272126, 46.54503401360546, 46.85004535147394]}, {"text": "Camino B: tu propia marca de ropa.", "t0": 49.160045351473954, "t1": 51.470045351473956, "wt": [49.160045351473954, 49.56004535147395, 49.73147392290253, 50.2129024943311, 50.612902494331095, 50.955759637188244, 51.127188208616815]}, {"text": "Más lenta… pero tuya.", "t0": 51.88004535147395, "t1": 53.57004535147396, "wt": [51.88004535147395, 52.12911564625853, 52.56503401360548, 53.19639455782316]}, {"text": "Camino C: reventa.", "t0": 55.270068027210925, "t1": 56.840068027210926, "wt": [55.270068027210925, 55.78215419501138, 56.181632653061264]}, {"text": "Compras zapatillas y las vendes más caras.", "t0": 57.200068027210925, "t1": 59.46006802721092, "wt": [57.200068027210925, 57.59632653061229, 58.27122448979596, 58.370294784580544, 58.5684353741497, 58.91517006802725, 59.113310657596415]}, {"text": "Camino D: lo metes todo en cripto.", "t0": 61.16006802721094, "t1": 63.24006802721094, "wt": [61.16006802721094, 61.51206349206355, 61.662925170068085, 62.13376417233566, 62.43548752834473, 62.6869160997733, 62.83777777777784]}, {"text": "Puede multiplicarse… o desaparecer.", "t0": 63.81006802721094, "t1": 66.03006802721094, "wt": [63.81006802721094, 64.15505668934246, 65.16755102040823, 65.2825623582767]}, {"text": "¿Qué camino tomas?", "t0": 67.37009070294792, "t1": 68.24009070294792, "wt": [67.37009070294792, 67.59902494331074, 67.91954648526085]}, {"text": "Comenta A, B, C o D.", "t0": 68.61009070294791, "t1": 70.78009070294792, "wt": [68.61009070294791, 69.21199546485268, 69.67770975056698, 70.10342403628125, 70.25390022675745, 70.55437641723364]}, {"text": "La mayoría decide el capítulo 2.", "t0": 71.15009070294792, "t1": 73.06009070294792, "wt": [71.15009070294792, 71.32371882086176, 71.78675736961459, 72.19190476190484, 72.36553287981867, 72.88643990929712]}];
const SCN_OUT = SCN.map(s => ({ a: Math.round(toOut(s.a) * 30) / 30, b: Math.round(toOut(s.b) * 30) / 30 }));
let CUR_T = 0;
function captionsOut(T) {
  const c = CAPS_OUT.find(c => T >= c.t0 - .05 && T < c.t1 + .15); if (!c) return;
  const words = c.text.split(' '), size = 58;
  let act = 0;
  if (c.wt) { c.wt.forEach((w, i) => { if (T >= w - .03) act = i; }); }
  else { const lens = words.map(w => w.length + 2), tot = lens.reduce((a, b) => a + b, 0); let acc = 0; words.forEach((w, i) => { if (T >= c.t0 + (c.t1 - c.t0) * acc / tot) act = i; acc += lens[i]; }); }
  const sp = tw(' ', size) + 14, ws = words.map(w => tw(w, size));
  const lines = [[]]; let lw = 0;
  words.forEach((w, i) => { if (lw + ws[i] > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(i); lw += ws[i] + sp; });
  withT(540, CAP_Y, pop(T, c.t0 - .05, .2), () => {
    lines.forEach((ln, li) => {
      const total = ln.reduce((a, i) => a + ws[i], 0) + sp * (ln.length - 1);
      let x = -total / 2; const y = (li - (lines.length - 1) / 2) * 78;
      rr(-total / 2 - 28, y - 42, total + 56, 84, 18); fillStroke('#ffffff', 6, K.ink);
      for (const i of ln) { if (i === act) { rr(x - 8, y - 32, ws[i] + 16, 64, 12); ctx.fillStyle = K.gold; ctx.fill(); } txt(words[i], x + ws[i] / 2, y + 2, size, K.ink); x += ws[i] + sp; }
    });
  });
}
function drawOut(T) { CUR_T = T; draw(toStory(T)); }
