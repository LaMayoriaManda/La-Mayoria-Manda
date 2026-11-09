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
const HOPS = [[6.6, 0, 1], [13.3, 1, 2], [16.1, 2, 3], [20.1, 3, 4], [23.4, 4, 5], [27.2, 5, 6]];
const MONEY = [[0, 100], [8.2, 40], [13.8, 160], [18.6, 610], [21.6, 570], [24.6, 1000]];
const DELTAS = [[8.2, 1, '-$60', K.red], [13.8, 2, '+$120', K.green], [18.6, 3, '+$450', K.green], [21.6, 4, '-$40', K.red], [24.6, 5, '+$430', K.green]];
const CAM = [ // t, x, y, zoom
  [0, 540, 1330, 1], [3.0, 540, 1330, 1], [4.3, 540, -620, .52], [5.5, 540, -620, .52], [6.5, 680, 1260, 1], [7.2, 720, 1180, 1],
  [13.0, 720, 1180, 1], [13.9, 600, 1000, 1], [16.0, 600, 1000, 1], [16.8, 420, 840, 1], [20.0, 420, 840, 1], [20.8, 540, 660, 1],
  [23.2, 540, 660, 1], [24.0, 700, 500, 1], [27.0, 700, 500, 1], [27.9, 540, 330, 1], [28.4, 540, 330, 1], [29.6, 540, 110, .85], [99, 540, 110, .85],
];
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
const optAct = t => t >= 30.8 && t < 34.5 ? 0 : t >= 34.6 && t < 38.3 ? 1 : t >= 38.4 && t < 42.1 ? 2 : t >= 42.2 && t < 46.3 ? 3 : -1;

// ----- static world layers -----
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
  ctx.save(); ctx.translate((1 - k) * -120, 0);
  rr(x - 20, y1 - 10, 40, y0 - y1 + 20, 20); fillStroke('rgba(255,255,255,.85)', 6, K.ink);
  rr(x - 11, lerp(y0, y1, p) , 22, y0 - lerp(y0, y1, p) + 2, 11); ctx.fillStyle = hot && d[3] === K.green ? '#fff' : K.green; ctx.fill();
  circle(x, y0 + 30, 30, K.green, 6);
  for (const [q, lab] of [[.25, '1K'], [.5, '10K'], [.75, '100K'], [1, '1M']]) { const yy = lerp(y0, y1, q); ctx.beginPath(); ctx.moveTo(x - 20, yy); ctx.lineTo(x - 6, yy); ctx.lineWidth = 4; ctx.strokeStyle = K.ink; ctx.stroke(); txt(lab, x + 30, yy, 24, '#fff', 'left', { stroke: 7, strokeColor: K.ink }); }
  ctx.restore();
}
const CAPS = [
  [0.2, 1.5, 'Tienes 18 años'], [1.5, 3.0, 'y 100 dólares.'], [3.1, 4.6, 'Tu meta: llegar al millón.'], [4.7, 6.1, 'Pero el camino lo eliges tú.'],
  [6.4, 8.0, 'Primera casilla:'], [8.0, 9.5, 'un puesto de limonada.'], [9.7, 11.3, 'Cada vaso te cuesta 50 centavos…'], [11.3, 12.8, 'y lo vendes a 2 dólares.'],
  [13.2, 15.6, 'Semana uno: vendes 80 vasos.'], [16.0, 17.4, 'Sacas una carta…'], [17.5, 19.6, '¡ola de calor! Vendes el triple.'],
  [20.0, 21.4, 'Luego llueve una semana…'], [21.4, 22.9, 'y se te dañan los limones.'], [23.3, 25.0, 'Cierras el mes'], [25.0, 26.6, 'con mil dólares.'],
  [27.0, 28.6, 'Y llegas al primer cruce:'], [28.6, 30.3, 'cuatro caminos.'],
  [30.8, 32.4, 'A: dropshipping.'], [32.4, 34.3, 'Vendes online sin tener inventario.'], [34.6, 36.4, 'B: tu propia marca de ropa.'], [36.4, 38.1, 'Más lenta… pero tuya.'],
  [38.4, 40.4, 'C: reventa. Compras zapatillas'], [40.4, 41.9, 'y las vendes más caras.'], [42.2, 43.9, 'D: lo metes todo en cripto.'], [43.9, 46.1, 'Puede multiplicarse… o desaparecer.'],
  [46.6, 48.0, '¿Qué camino tomas?'], [48.1, 49.8, 'Comenta A, B, C o D.'], [49.9, 51.6, 'La mayoría decide el capítulo 2.'],
];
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
function drawWorld(t) {
  ctx.drawImage(BG.world, WX0, WY0, WW, WH);
  // goal path (mystery)
  ctx.setLineDash([4, 40]); ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(255,255,255,.7)';
  for (const b of BR) { ctx.beginPath(); ctx.moveTo(b.pts[2][0], b.pts[2][1]); ctx.quadraticCurveTo((b.pts[2][0] + TROPHY[0]) / 2, -700, TROPHY[0], TROPHY[1] + 80); ctx.stroke(); }
  ctx.setLineDash([]);
  trophy(TROPHY[0], TROPHY[1], 1, t);
  const act = optAct(t), revealed = t > 27.6;
  // branches
  for (let i = 0; i < 4; i++) { const b = BR[i]; const glow = act === i ? b.col + '88' : null; road(b.pts[0], b.pts[1], 80, revealed ? '#f4e6c8' : '#e9dcbc', glow); road(b.pts[1], b.pts[2], 70, '#efe2c4'); }
  for (let i = 0; i < TILES.length - 1; i++) road([TILES[i].x, TILES[i].y], [TILES[i + 1].x, TILES[i + 1].y]);
  for (let i = 0; i < 4; i++) {
    const b = BR[i], [x, y] = b.pts[1], on = act === i, s = on ? 1 + .08 * Math.sin(t * 8) : 1;
    withT(x, y, s, () => { tileBlock(0, 0, b.col, '#00000055'); circle(-46, -8, 40, '#fff', 6); txt(b.L, -46, -6, 58, K.ink); withT(40, -4, .62, () => icon(b.L)); });
    const [x2, y2] = b.pts[2]; tileBlock(x2, y2, '#ffffff', '#c9c9d4', 160, 120); txt('?', x2, y2, 70, '#b0b0c0');
  }
  for (let i = 0; i < TILES.length; i++) {
    const T = TILES[i], x = T.x, y = T.y;
    if (T.type === 'start') { tileBlock(x, y, '#ffffff', '#c9c9d4'); txt('SALIDA', x, y - 22, 34, K.ink); txt('$100', x, y + 22, 36, '#2f9e5a'); }
    if (T.type === 'lemon') { tileBlock(x, y, '#ffe066', '#d1b13c'); lemon(x - 34, y - 14, 1.0); lemon(x + 36, y - 6, .85); txt('LIMONADA', x, y + 46, 26, K.ink); }
    if (T.type === 'plus') { tileBlock(x, y, '#5fd38a', '#2f9e5a'); txt(T.val, x, y, 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
    if (T.type === 'minus') { tileBlock(x, y, '#ff7676', '#c94444'); txt(T.val, x, y, 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
    if (T.type === 'card') { tileBlock(x, y, K.gold, '#c9a12a'); rr(x - 34, y - 46, 68, 92, 10); fillStroke(K.purple, 6, K.ink); txt('?', x, y + 2, 64, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); }
    if (T.type === 'fork') { tileBlock(x, y, '#2b2b4a', '#16162a', 230, 160); starPath(x, y - 14, 34); fillStroke(K.gold, 5, K.ink); txt('CRUCE', x, y + 42, 30, '#fff'); }
  }
  // lemonade stand
  const ls = pop(t, 7.2, .4); if (ls > 0) withT(TILES[1].x + 150, TILES[1].y + 40, ls, () => lemonStand(0, 0, .8));
  // rain cloud over tile 4
  if (t > 20.5 && t < 23.2) cloudIcon(TILES[4].x + 10, TILES[4].y - 210, pop(t, 20.5) * (1 - seg(t, 22.9, 23.2)), '#9aa6b8');
  if (t > 16.5 && t < 19.8) withT(TILES[3].x + 20, TILES[3].y - 240, pop(t, 16.5) * (1 - seg(t, 19.5, 19.8)), () => sun(0, 0, 50));
  // pawn
  const P = pawnAt(t), face = t > 21.4 && t < 23.2 ? 'sad' : (t > 17.3 && t < 19.5) || (t > 24.6 && t < 26.6) ? 'wow' : 'smile';
  pawn(P.pos[0], P.pos[1] - P.lift, 1, P.sq, face, t);
  // money deltas floating up
  for (const [t0, ti, lab, col] of DELTAS) { if (t < t0 || t > t0 + 1.6) continue; const u = seg(t, t0, t0 + 1.6); ctx.globalAlpha = 1 - seg(u, .7, 1); txt(lab, TILES[ti].x + 170, TILES[ti].y - 170 - u * 120, 64, col, 'center', { stroke: 14, strokeColor: K.ink }); ctx.globalAlpha = 1; }
}
function overlays(t) {
  // title at the peak of the pan
  if (t > 3.7 && t < 6.0) {
    const s = pop(t, 3.7, .45) * (1 - eInOut(seg(t, 5.5, 5.95)));
    withT(540, 1280, s, () => {
      ctx.transform(1, 0, -.12, 1, 0, 0);
      txt('TU CAMINO', 8, -66, 110, '#2f9e5a', 'center', { stroke: 28, strokeColor: '#2f9e5a' }); txt('TU CAMINO', 0, -76, 110, '#fff', 'center', { stroke: 18, strokeColor: K.ink });
      txt('AL MILLÓN', 8, 74, 140, K.pink, 'center', { stroke: 30, strokeColor: K.pink }); txt('AL MILLÓN', 0, 64, 140, K.gold, 'center', { stroke: 20, strokeColor: K.ink });
    }, -.05);
  }
  // unit economics card
  panel(560, 560, 820, 260, t > 9.7 && t < 13.4 ? pop(t, 9.7) * (1 - seg(t, 13.1, 13.4)) : 0, () => {
    txt('UN VASO DE LIMONADA', 0, -84, 34, '#556');
    const row = (t0, x, lab, val, col) => { if (t < t0) return; const s = pop(t, t0, .3); withT(x, 10, s, () => { txt(val, 0, -6, 64, col); txt(lab, 0, 48, 26, '#667', 'center', { weight: 800 }); }); };
    row(10.0, -265, 'TE CUESTA', '$0,50', K.red); row(11.4, 0, 'LO VENDES', '$2,00', K.ink); row(12.1, 265, 'GANAS', '$1,50', '#2f9e5a');
    if (t > 11.4) txt('→', -132, 2, 54, '#99a'); if (t > 12.1) txt('=', 132, 2, 54, '#99a');
  }, -.02, K.gold);
  // chance card flip
  if (t > 16.5 && t < 19.9) {
    const f = seg(t, 16.6, 17.4), sx = Math.abs(Math.cos(Math.PI * f)), front = f > .5, s = pop(t, 16.5) * (1 - seg(t, 19.6, 19.9));
    withT(540, 640, s, () => {
      ctx.scale(Math.max(.02, sx), 1);
      ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(-200, -250, 420, 520, 30); ctx.fill();
      rr(-210, -260, 420, 520, 30); fillStroke(front ? K.paper : K.purple, 8, K.ink);
      if (!front) { rr(-180, -230, 360, 460, 22); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.stroke(); txt('?', 0, 0, 220, '#fff', 'center', { stroke: 16, strokeColor: K.ink }); }
      else { txt('CARTA SORPRESA', 0, -210, 30, '#889'); sun(0, -70, 70); txt('¡OLA DE', 0, 80, 56, K.ink); txt('CALOR!', 0, 138, 64, K.orange, 'center', { stroke: 10, strokeColor: K.ink }); rr(-120, 182, 240, 56, 28); fillStroke(K.green, 5, K.ink); txt('VENTAS x3', 0, 211, 32, '#fff'); }
    }, -.04);
  }
  // heat tint / rain
  if (t > 17.3 && t < 19.8) { ctx.fillStyle = `rgba(255,150,40,${.13 * Math.sin(Math.PI * seg(t, 17.3, 19.8))})`; ctx.fillRect(0, 0, W, H); }
  if (t > 20.5 && t < 23.2) {
    const a = Math.sin(Math.PI * seg(t, 20.5, 23.2)); ctx.fillStyle = `rgba(30,40,80,${.32 * a})`; ctx.fillRect(0, 0, W, H);
    const r = rng(3); ctx.strokeStyle = `rgba(210,230,255,${.75 * a})`; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let i = 0; i < 110; i++) { const x0 = r() * (W + 200), sp = 1400 + r() * 600, y = (r() * H + t * sp) % (H + 100) - 50, x = (x0 - (y * .18)) % (W + 200); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 46); ctx.stroke(); }
  }
  if (t > 25.0 && t < 26.9) burst(560, 640, pop(t, 25.0) * (1 - seg(t, 26.6, 26.9)), -.06, '¡$1.000!', 110, K.green, '#fff', 5);
  // option info card
  const act = optAct(t);
  if (act >= 0) {
    const b = BR[act], t0 = [30.8, 34.6, 38.4, 42.2][act];
    panel(560, 515, 860, 250, pop(t, t0, .3), () => {
      circle(-310, 0, 92, b.col + '33', 0); withT(-310, 0, 1.1, () => icon(b.L));
      circle(-190, -66, 34, b.col, 6); txt(b.L, -190, -64, 44, '#fff', 'center', { stroke: 8, strokeColor: K.ink });
      txt(b.name, -140, -64, 50, K.ink, 'left');
      txt(b.l1, -190, 10, 36, '#445', 'left', { weight: 800 }); txt(b.l2, -190, 60, 36, '#445', 'left', { weight: 800 });
    }, -.015, b.col);
  }
  // end screen
  if (t > 46.4) {
    burst(560, 560, pop(t, 46.45), -.04, '¿QUÉ CAMINO TOMAS?', 62, K.pink, K.gold, 9);
    const st = eOut(seg(t, 47.8, 48.1)); if (st > 0) { ctx.globalAlpha = st; rr(20, 1222, 1040, 236, 34); fillStroke('rgba(22,32,46,.82)', 6, K.ink); ctx.globalAlpha = 1; }
    BR.forEach((b, i) => {
      const s = pop(t, 47.9 + i * .15); if (s <= 0) return;
      const bump = t > 48.1 && t < 50 ? Math.max(0, Math.sin((t - 48.1 - i * .3) * 6)) * .15 : 0;
      withT(180 + i * 240, 1316, s * (1 + bump), () => { circle(5, 7, 72, 'rgba(0,0,0,.3)', 0); circle(0, 0, 72, b.col, 8); txt(b.L, 0, 5, 96, '#fff', 'center', { stroke: 12, strokeColor: K.ink }); txt(b.short, 0, 104, 26, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); });
    });
    if (t > 51.7) withT(560, CAP_Y, pop(t, 51.7), () => { rr(-330, -48, 660, 96, 22); fillStroke(K.gold, 6, K.ink); txt('COMENTA ABAJO ↓', 0, 3, 54, K.ink); });
  }
}
const SCN = [{ a: 0, b: 6.4, f: null }, { a: 6.4, b: 13.2, f: null }, { a: 13.2, b: 20.0, f: null }, { a: 20.0, b: 27.0, f: null }, { a: 27.0, b: 38.4, f: null }, { a: 38.4, b: 46.4, f: null }, { a: 46.4, b: 53.0, f: null }];
function draw(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  ctx.fillStyle = '#86d16f'; ctx.fillRect(0, 0, W, H);
  const [cx, cy, z] = camAt(t);
  ctx.save(); ctx.translate(540, 1050); ctx.scale(z, z); ctx.translate(-cx, -cy); drawWorld(t); ctx.restore();
  overlays(t); hud(t); captions(t);
}
window.ready = (async () => { for (const w of ['900', '800', '700']) await document.fonts.load(`${w} 40px Inter`); BG.world = buildWorld(); return true; })();
