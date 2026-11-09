// ===== "Tu camino al millón" — Capítulo 4: Lo apuestas todo (ganó la A por 1 voto) =====
// Safe zone for YouTube Shorts on tall phones: x 100–980 (top), x 100–857 below y 960, nothing important below y 1340.

// ----- world -----
const OLD3 = [ // chapter 3 path (already visited)
  { x: 890, y: -1600, t: 'D3' }, { x: 760, y: -1850, t: 'bank' }, { x: 530, y: -2060, t: 'card' },
  { x: 320, y: -2260, t: 'minus', v: '-$600' }, { x: 490, y: -2470, t: 'month', v: '$3.900' },
];
const F3 = [540, -2690];
const BR3 = [{ L: 'A', col: K.blue, p: [190, -2910] }, { L: 'B', col: K.pink, p: [420, -2990] }, { L: 'C', col: K.orange, p: [660, -2990] }, { L: 'D', col: K.purple, p: [890, -2910] }];
const A1 = BR3[0].p, DAY1 = [150, -3150], VIRAL = [330, -3360], MONTH4 = [540, -3560], F4 = [540, -3780];
const BR4 = [
  { L: 'A', name: '300 PARES', short: '300 PARES', col: K.blue, pts: [F4, [190, -4000], [150, -4240]], l1: 'Compras al por mayor x6…', l2: '¿o te quedas atascado?' },
  { L: 'B', name: 'TU PROPIA MARCA', short: 'TU MARCA', col: K.pink, pts: [F4, [420, -4080], [400, -4320]], l1: 'Diseñas tus zapatillas…', l2: 'más ganancia, más riesgo' },
  { L: 'C', name: 'TIENDA ONLINE', short: 'ONLINE', col: K.orange, pts: [F4, [660, -4080], [680, -4320]], l1: 'Vendes en todo el país…', l2: 'pero hay que pagar anuncios' },
  { L: 'D', name: 'SOCIO MILLONARIO', short: 'SOCIO', col: K.purple, pts: [F4, [890, -4000], [930, -4240]], l1: 'Pone $50.000…', l2: 'pero se queda la mitad' },
];
const TROPHY = [540, -5500];

// ----- story timeline (story seconds; re-timed to the narrator) -----
// 0–4.7 triple tie → one vote decides · 4.8–10 "lo apuestas todo" · dives: boxes, stall, viral · month · dato real · fork
const HOPS = [[3.9, F3, A1], [14.35, A1, DAY1], [20.45, DAY1, VIRAL], [28.15, VIRAL, MONTH4], [36.05, MONTH4, F4]];
const XT = 3.5;                                // the tie-breaking vote lands on A; B, C and D get crossed out
const MONEY = [[0, 3900], [6.7, 0], [17.55, 3000], [27.15, 9000]];
const DELTAS = [[6.7, '-$3.900', K.red, false], [17.55, '+$3.000', K.green], [27.15, '+$6.000', K.green, false]];
const SAVE = [[0, 900], [6.7, 0]];
const CAM = [
  [0, 370, -2980, 1], [10.0, 370, -2980, 1], [14.05, 330, -3200, 1], [20.05, 330, -3200, 1], [20.65, 400, -3330, 1], [27.85, 400, -3330, 1],
  [28.45, 540, -3560, 1], [35.95, 540, -3560, 1], [36.65, 540, -3780, .95], [37.55, 540, -4000, .86], [99, 540, -4000, .86],
];
const DIVES = [
  { p: () => A1, a: 10.0, b: 10.45, c: 13.95, d: 14.35, f: 'boxes', tag: 'CAMINO A · AL POR MAYOR' },
  { p: () => DAY1, a: 14.95, b: 15.4, c: 20.05, d: 20.45, f: 'stall', tag: lt => lt < 3.0 ? 'DÍA 1' : 'DÍA 10' },
  { p: () => VIRAL, a: 21.05, b: 21.5, c: 27.75, d: 28.15, f: 'viral', tag: lt => lt < 4.3 ? 'TU VIDEO' : '¡EN 1 HORA!' },
];
const OPT_T = [37.75, 39.4, 41.1, 42.65, 44.5];
const optAct = t => { for (let i = 0; i < 4; i++) if (t >= OPT_T[i] && t < OPT_T[i + 1]) return i; return -1; };
const CAPS = [ // estimated; replaced by narrator timing
  [0.15, 1.5, 'Triple empate…'], [1.8, 3.2, 'y un solo voto lo decidió:'], [3.5, 4.6, '¡ganó la A!'],
  [4.85, 6.4, 'Así que lo apuestas todo:'], [6.7, 8.4, '$3.900…'], [8.5, 9.7, 'en 50 pares.'],
  [10.5, 11.3, 'Llegan las cajas…'], [11.8, 13.0, 'y no caben en tu cuarto.'],
  [15.15, 16.4, 'El primer día vendes 20…'], [16.6, 17.5, 'a $150.'],
  [18.05, 18.7, 'Y después…'], [19.1, 20.0, 'nadie compra más.'],
  [21.15, 22.1, 'Así que grabas un video:'], [22.4, 23.6, '«quedan solo 30»…'], [23.9, 25.0, 'y se hace viral.'],
  [25.35, 26.5, 'Se agotan en una hora…'], [26.8, 27.6, '¡a $200!'],
  [28.75, 30.7, 'Cierras el mes con $9.000.'],
  [31.6, 32.2, 'Dato real:'], [32.4, 34.1, 'queremos más lo que se está acabando.'], [34.4, 35.6, 'Se llama escasez.'],
  [36.6, 37.4, 'Nuevo cruce.'],
  [37.75, 39.1, 'Camino A: 300 pares.'], [39.25, 40.6, 'Camino B: tu propia marca.'], [40.75, 42.1, 'Camino C: tienda online.'], [42.25, 43.6, 'Camino D: un socio millonario.'],
  [43.85, 44.4, '¿Qué haces?'], [44.6, 47.4, 'Comenta tu letra… los primeros salen en el próximo capítulo.'],
];
const END = 49.5;
let LETTER_T = [99, 99, 99, 99];             // this ending names no letters

function camAt(t) { let i = 0; while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++; const a = CAM[i], b = CAM[i + 1], k = eInOut(seg(t, a[0], b[0])); return [lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k)]; }
function hopPos(hops, t, start) {
  let pos = start, lift = 0, sq = 1;
  for (const [t0, A, B] of hops) {
    if (t < t0) break;
    const u = seg(t, t0, t0 + .5);
    pos = [lerp(A[0], B[0], u), lerp(A[1], B[1], u)]; lift = 4 * 130 * u * (1 - u);
    if (t > t0 + .5 && t < t0 + .7) sq = 1 - .15 * Math.sin(Math.PI * seg(t, t0 + .5, t0 + .7));
    if (u < 1) sq = 1 + .08 * Math.sin(Math.PI * u);
  }
  return { pos, lift, sq };
}
const stepAt = (A, t) => { let v = A[0][1]; for (let i = 1; i < A.length; i++) if (t >= A[i][0]) v = lerp(A[i - 1][1], A[i][1], eOut(seg(t, A[i][0], A[i][0] + .6))); return v; };
const moneyAt = t => stepAt(MONEY, t), saveAt = t => stepAt(SAVE, t);
const lastDelta = t => { let d = null; for (const m of DELTAS) if (t >= m[0]) d = m; return d; };
function diveAt(t) { for (const d of DIVES) if (t >= d.a && t < d.d) return { d, k: t < d.c ? eInOut(seg(t, d.a, d.b)) : 1 - eInOut(seg(t, d.c, d.d)), lt: t - d.a }; return null; }

// ----- world canvas -----
const BG = {};
const WX0 = -700, WY0 = -5900, WW = 2500, WH = 4500;
const LAKES = [[80, -2000, 120, 70, -.2], [990, -2380, 110, 60, .3], [60, -3480, 110, 62, .2], [990, -3560, 120, 66, -.3], [80, -4620, 120, 66, .1], [1000, -4700, 110, 60, -.2]];
function pathPts() {
  const P = [], seg2 = (a, b) => { for (let k = 0; k <= 10; k++) P.push([lerp(a[0], b[0], k / 10), lerp(a[1], b[1], k / 10)]); };
  for (let i = 0; i < OLD3.length - 1; i++) seg2([OLD3[i].x, OLD3[i].y], [OLD3[i + 1].x, OLD3[i + 1].y]);
  seg2([OLD3[4].x, OLD3[4].y], F3);
  for (const b of BR3) seg2(F3, b.p);
  seg2(A1, DAY1); seg2(DAY1, VIRAL); seg2(VIRAL, MONTH4); seg2(MONTH4, F4);
  seg2([-90, -2960], [330, -2840]); // the box pile beside tile A
  for (const b of BR4) { seg2(b.pts[0], b.pts[1]); seg2(b.pts[1], b.pts[2]); }
  for (let k = 0; k <= 20; k++) P.push([lerp(540, TROPHY[0], k / 20), lerp(-4400, TROPHY[1], k / 20)]);
  return P;
}
function buildWorld() {
  const P = pathPts();
  return onCanvas(off(WW, WH), () => {
    ctx.translate(-WX0, -WY0);
    const g = ctx.createLinearGradient(0, WY0, 0, WY0 + WH); g.addColorStop(0, '#c4f2ab'); g.addColorStop(1, '#86d16f');
    ctx.fillStyle = g; ctx.fillRect(WX0, WY0, WW, WH);
    const r = rng(53);
    for (let i = 0; i < 90; i++) { ctx.fillStyle = r() < .5 ? 'rgba(60,140,60,.12)' : 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.ellipse(WX0 + r() * WW, WY0 + r() * WH, 60 + r() * 140, 30 + r() * 60, 0, 0, 7); ctx.fill(); }
    for (const [x, y, rx, ry, a] of LAKES) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, a, 0, 7); fillStroke('#6cc6f0', 6, K.ink); }
    const deco = [];
    for (let i = 0; i < 520; i++) { const x = WX0 + r() * WW, y = WY0 + 200 + r() * (WH - 300); if (P.some(p => Math.hypot(p[0] - x, p[1] - y) < 190) || LAKES.some(L => Math.hypot(x - L[0], y - L[1]) < L[2] + 60)) continue; deco.push([x, y, r()]); }
    deco.sort((a, b) => a[1] - b[1]);
    for (const [x, y, q] of deco) {
      if (q < .38) tree(x, y, .8 + q, ['#4fb35a', '#3fa35a', '#5cc06a'][Math.floor(q * 8) % 3]);
      else if (q < .62) { circle(x, y - 14, 22, '#5cbf5a', 4); circle(x + 20, y - 8, 16, '#5cbf5a', 4); }
      else if (q < .85) { for (let k = 0; k < 3; k++) circle(x + k * 16 - 16, y - (k % 2) * 10, 7, ['#ff7aa8', '#ffd23f', '#ffffff'][k], 2.5); }
      else { ctx.beginPath(); ctx.ellipse(x, y, 26, 16, 0, 0, 7); fillStroke('#b8b8c4', 4, K.ink); }
    }
    for (const [x, y, s] of [[300, -5430, 1.4], [800, -5410, 1.5], [540, -5330, 1.8]]) for (const [dx, dy, rad] of [[-60, 0, 50], [0, -24, 64], [60, 0, 50]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, rad * s, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); }
  });
}
function check(x, y) { circle(x, y, 26, K.green, 6); ctx.beginPath(); ctx.moveTo(x - 12, y); ctx.lineTo(x - 2, y + 10); ctx.lineTo(x + 14, y - 10); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.stroke(); }
function jarIcon() { rr(-50, -60, 100, 120, 26); fillStroke('rgba(220,240,255,.7)', 6, K.ink); ctx.save(); rr(-50, -60, 100, 120, 26); ctx.clip(); ctx.fillStyle = K.gold; ctx.fillRect(-50, 0, 100, 60); ctx.restore(); rr(-50, -60, 100, 120, 26); ctx.lineWidth = 6; ctx.strokeStyle = K.ink; ctx.stroke(); txt('½', 0, -24, 40, K.ink); }
function letterTile(L, col, iconFn, s = 1) { withT(0, 0, s, () => { tileBlock(0, 0, col, '#00000055'); circle(-46, -8, 40, '#fff', 6); txt(L, -46, -6, 58, K.ink); withT(40, -4, .62, iconFn); }); }
function oldTile(T) {
  const { x, y } = T;
  if (T.t === 'D3') withT(x, y, 1, () => letterTile('D', K.purple, jarIcon));
  if (T.t === 'bank') { tileBlock(x, y, '#ffb3cf', '#d9779c'); piggy(x, y - 14, .42); txt('ALCANCÍA', x, y + 46, 26, K.ink); }
  if (T.t === 'minus') { tileBlock(x, y, '#ff7676', '#c94444'); txt(T.v, x, y, 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
  if (T.t === 'card') { tileBlock(x, y, K.gold, '#c9a12a'); rr(x - 34, y - 46, 68, 92, 10); fillStroke(K.purple, 6, K.ink); txt('?', x, y + 2, 64, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); }
  if (T.t === 'month') { tileBlock(x, y, '#5fd38a', '#2f9e5a'); txt('FIN DE MES', x, y - 22, 28, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); txt(T.v, x, y + 22, 40, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
}
function boxPyr(label) { shoeBox(-36, 30, .48); shoeBox(36, 30, .48); shoeBox(0, -10, .48); txt(label, 44, -48, 34, '#fff', 'center', { stroke: 9, strokeColor: K.ink }); }
function optIcon3(i) { // chapter 3 fork icons
  if (i === 0) boxPyr('x50');
  if (i === 1) { sneaker(-6, 22, .46, K.pink); starPath(52, -40, 18); fillStroke(K.gold, 4, K.ink); }
  if (i === 2) { rr(-38, -66, 76, 132, 16); fillStroke('#1d1b26', 6, K.ink); rr(-28, -54, 56, 106, 8); ctx.fillStyle = '#ffe3c2'; ctx.fill(); rr(-26, -46, 52, 22, 11); ctx.fillStyle = K.red; ctx.fill(); txt('VIVO', 4, -34, 14, '#fff'); }
  if (i === 3) { ctx.beginPath(); ctx.moveTo(-56, -56); ctx.lineTo(-56, 50); ctx.lineTo(60, 50); ctx.lineWidth = 7; ctx.strokeStyle = K.ink; ctx.lineCap = 'round'; ctx.stroke(); [[-38, 28], [-10, 6], [18, -20]].forEach(([bx, h]) => { rr(bx, h, 22, 50 - h, 4); fillStroke(K.green, 5, K.ink); }); }
}
function optIcon(i) { // chapter 4 fork icons
  if (i === 0) boxPyr('x300');
  if (i === 1) { sneaker(-6, 22, .46, K.pink); starPath(52, -40, 18); fillStroke(K.gold, 4, K.ink); }
  if (i === 2) { // laptop with a cart
    rr(-58, -56, 116, 80, 10); fillStroke('#1d1b26', 6, K.ink); rr(-48, -46, 96, 60, 5); ctx.fillStyle = '#e8f3ff'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-74, 30); ctx.lineTo(74, 30); ctx.lineTo(62, 48); ctx.lineTo(-62, 48); ctx.closePath(); fillStroke('#a9b1c2', 6, K.ink);
    ctx.beginPath(); ctx.moveTo(-28, -34); ctx.lineTo(-18, -34); ctx.lineTo(-10, -6); ctx.lineTo(18, -6); ctx.lineTo(24, -26); ctx.lineTo(-14, -26); ctx.lineWidth = 5; ctx.strokeStyle = K.orange; ctx.lineJoin = 'round'; ctx.stroke();
    circle(-6, 4, 5, K.ink, 0); circle(16, 4, 5, K.ink, 0);
  }
  if (i === 3) { // top hat with $
    ell(0, 44, 74, 18, '#1d1b26', 6); rr(-42, -56, 84, 100, 10); fillStroke('#1d1b26', 6, K.ink); rr(-42, 14, 84, 18, 0); fillStroke(K.red, 5, K.ink);
    txt('$', 0, -16, 56, K.gold);
  }
}
// boxes that fall onto tile A in the hook (4-3-2-1 pile beside the pawn)
const PILE = []; [4, 3, 2, 1].forEach((m, r) => { for (let c = 0; c < m; c++) PILE.push([40 + (c - (m - 1) / 2) * 74, -2880 - r * 42]); });
const PILE_T = i => 8.4 + i * .12;
function drawPile(t) {
  PILE.forEach(([x, y], i) => {
    const t0 = PILE_T(i), u = seg(t, t0, t0 + .28); if (u <= 0) return;
    const sq = t > t0 + .28 && t < t0 + .46 ? 1 - .18 * Math.sin(Math.PI * seg(t, t0 + .28, t0 + .46)) : 1;
    withT(x, lerp(y - 760, y, u * u), 1, () => { ctx.scale(1 / Math.sqrt(sq), sq); shoeBox(0, 0, .55); });
  });
  if (t > 9.75) withT(40, -3060, pop(t, 9.75), () => { rr(-62, -32, 124, 64, 32); fillStroke(K.gold, 6, K.ink); txt('x50', 0, 2, 40, K.ink); });
}
function stateTile(x, y, t, t1, t2, mid, res) { // '?' until the pawn lands (t1), then the event tile, then the result (t2)
  if (t < t1) { tileBlock(x, y, '#ffffff', '#c9c9d4'); txt('?', x, y, 80, '#b0b0c0'); return; }
  if (t < t2) { withT(x, y, pop(t, t1, .3), mid); return; }
  withT(x, y, pop(t, t2, .35), () => { tileBlock(0, 0, '#5fd38a', '#2f9e5a'); txt(res, 0, 0, 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); });
}
function drawWorld(t) {
  ctx.drawImage(BG.world, WX0, WY0);
  ctx.setLineDash([4, 40]); ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(255,255,255,.7)';
  for (const b of BR4) { ctx.beginPath(); ctx.moveTo(b.pts[2][0], b.pts[2][1]); ctx.quadraticCurveTo((b.pts[2][0] + TROPHY[0]) / 2, -4900, TROPHY[0], TROPHY[1] + 80); ctx.stroke(); }
  ctx.setLineDash([]);
  trophy(TROPHY[0], TROPHY[1], 1, t);
  // chapter 3 (visited)
  for (let i = 0; i < OLD3.length - 1; i++) road([OLD3[i].x, OLD3[i].y], [OLD3[i + 1].x, OLD3[i + 1].y]);
  road([OLD3[4].x, OLD3[4].y], F3);
  for (const T of OLD3) { oldTile(T); check(T.x + 82, T.y - 58); }
  // third fork: A won by one vote
  BR3.forEach((b, i) => { const lose = i > 0 && t > XT; road(F3, b.p, 80, lose ? '#d9d2bf' : '#f4e6c8', i === 0 && t > XT && t < 10.0 ? K.blue + '88' : null); });
  road(A1, DAY1, 70); road(DAY1, VIRAL, 70); road(VIRAL, MONTH4, 70); road(MONTH4, F4);
  tileBlock(F3[0], F3[1], '#2b2b4a', '#16162a', 230, 160); starPath(F3[0], F3[1] - 14, 34); fillStroke(K.gold, 5, K.ink); txt('CRUCE 3', F3[0], F3[1] + 42, 28, '#fff');
  // the new path (drawn far → near)
  if (t < 28.65) { tileBlock(MONTH4[0], MONTH4[1], '#ffffff', '#c9c9d4'); txt('?', MONTH4[0], MONTH4[1], 80, '#b0b0c0'); }
  else withT(MONTH4[0], MONTH4[1], pop(t, 28.65, .35), () => oldTile({ x: 0, y: 0, t: 'month', v: '$9.000' }));
  stateTile(VIRAL[0], VIRAL[1], t, 20.95, 27.75, () => { tileBlock(0, 0, K.pink, '#c2185b'); rr(-30, -54, 60, 100, 12); fillStroke('#1d1b26', 6, K.ink); rr(-22, -44, 44, 78, 6); ctx.fillStyle = '#ffe3f0'; ctx.fill(); circle(0, -10, 12, K.red, 4); txt('VIDEO', 0, 50, 24, '#fff', 'center', { stroke: 7, strokeColor: K.ink }); }, '+$6.000');
  stateTile(DAY1[0], DAY1[1], t, 14.85, 20.05, () => { tileBlock(0, 0, K.orange, '#c96f0a'); rr(-40, -50, 80, 84, 10); fillStroke('#fff', 6, K.ink); rr(-40, -50, 80, 24, [10, 10, 0, 0]); fillStroke(K.red, 6, K.ink); txt('1', 0, 6, 40, K.ink); txt('DÍA', 0, 52, 24, '#fff', 'center', { stroke: 7, strokeColor: K.ink }); }, '+$3.000');
  for (const [p, tc] of [[DAY1, 20.45], [VIRAL, 28.15], [MONTH4, 36.05]]) if (t > tc) check(p[0] + 82, p[1] - 58);
  BR3.forEach((b, i) => {
    const [x, y] = b.p;
    if (i === 0) { withT(x, y, 1, () => letterTile('A', K.blue, () => optIcon3(0), t > XT && t < 10.0 ? 1 + .06 * Math.sin(t * 8) : 1)); if (t > 14.35) check(x + 82, y - 58); return; }
    const xs = pop(t, XT + i * .08, .3);
    if (xs <= 0) { withT(x, y, 1, () => letterTile(b.L, b.col, () => optIcon3(i))); return; }
    ctx.globalAlpha = .55; tileBlock(x, y, '#b9b9c6', '#8a8a99'); circle(x - 46, y - 8, 40, '#fff', 6); txt(b.L, x - 46, y - 6, 58, '#8a8a99'); ctx.globalAlpha = 1;
    withT(x, y, xs, () => { ctx.beginPath(); ctx.moveTo(-50, -50); ctx.lineTo(50, 50); ctx.moveTo(50, -50); ctx.lineTo(-50, 50); ctx.lineWidth = 16; ctx.strokeStyle = K.ink; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = K.red; ctx.stroke(); });
  });
  drawPile(t);
  // fourth fork
  const act = optAct(t);
  for (let i = 0; i < 4; i++) { const b = BR4[i]; road(b.pts[0], b.pts[1], 80, '#f4e6c8', act === i ? b.col + '88' : null); road(b.pts[1], b.pts[2], 70, '#efe2c4'); }
  tileBlock(F4[0], F4[1], '#2b2b4a', '#16162a', 230, 160); starPath(F4[0], F4[1] - 14, 34); fillStroke(K.gold, 5, K.ink); txt('CRUCE 4', F4[0], F4[1] + 42, 28, '#fff');
  for (let i = 0; i < 4; i++) {
    const b = BR4[i], [x, y] = b.pts[1], on = act === i, s = on ? 1 + .08 * Math.sin(t * 8) : 1;
    const [x2, y2] = b.pts[2]; tileBlock(x2, y2, '#ffffff', '#c9c9d4', 160, 120); txt('?', x2, y2, 70, '#b0b0c0');
    withT(x, y, 1, () => letterTile(b.L, b.col, () => optIcon(i), s));
  }
  // the pawn
  const P = hopPos(HOPS, t, F3), face = t < 10.0 ? 'wow' : 'smile';
  pawn(P.pos[0], P.pos[1] - P.lift, 1, P.sq, face, t);
}
function piggy(x, y, s, sq = 1) {
  withT(x, y, s, () => {
    ctx.scale(1 / Math.sqrt(sq), sq);
    for (const lx of [-70, -26, 30, 74]) { rr(lx - 17, 46, 34, 50, 12); fillStroke('#f28bb0', 6, K.ink); }
    ctx.beginPath(); ctx.ellipse(0, 0, 134, 102, 0, 0, 7); fillStroke('#ffa8c8', 7, K.ink);
    ctx.beginPath(); ctx.moveTo(26, -90); ctx.lineTo(56, -138); ctx.lineTo(82, -76); ctx.closePath(); fillStroke('#f28bb0', 6, K.ink);
    ctx.beginPath(); ctx.ellipse(132, 12, 30, 38, 0, 0, 7); fillStroke('#f28bb0', 6, K.ink);
    ell(130, 0, 6, 8, K.ink, 0); ell(130, 24, 6, 8, K.ink, 0); circle(80, -32, 10, K.ink, 0);
    rr(-44, -104, 88, 16, 8); ctx.fillStyle = K.ink; ctx.fill();
  });
}
function chip(x, y, s, label, val, col) {
  if (s <= 0) return;
  withT(x, y, s, () => { const w = Math.max(tw(label, 26), tw(val, 40)) + 56; rr(-w / 2, -54, w, 108, 26); fillStroke('#fff', 6, K.ink); rr(-w / 2, -54, w, 40, [26, 26, 0, 0]); ctx.fillStyle = col; ctx.fill(); rr(-w / 2, -54, w, 108, 26); ctx.lineWidth = 6; ctx.strokeStyle = K.ink; ctx.stroke(); txt(label, 0, -33, 26, '#fff'); txt(val, 0, 22, 40, K.ink); });
}
function coinFly(x0, y0, x1, y1, u, r = 26) { if (u <= 0 || u >= 1) return; coin2(lerp(x0, x1, u), lerp(y0, y1, u) - 4 * 220 * u * (1 - u), r, u * 9); }
function heart(x, y, r, col = K.pink) { ctx.beginPath(); ctx.moveTo(x, y + r * .9); ctx.bezierCurveTo(x - r * 1.7, y - r * .2, x - r * .6, y - r * 1.4, x, y - r * .45); ctx.bezierCurveTo(x + r * .6, y - r * 1.4, x + r * 1.7, y - r * .2, x, y + r * .9); fillStroke(col, Math.max(3, r * .16), K.ink); }
