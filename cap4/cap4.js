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
// ----- scene props -----
function shelfWall() { for (let r = 0; r < 4; r++) { rr(40, 520 + r * 190, 1000, 20, 6); fillStroke('#6b5b4b', 5, K.ink); for (let c = 0; c < 6; c++) shoeBox(120 + c * 168, 480 + r * 190, .95); } }
function sneaker(x, y, s, col = K.orange, rot = 0, logoOK = true) {
  withT(x, y, s, () => {
    ctx.beginPath(); ctx.moveTo(-110, 40); ctx.lineTo(-100, -30); ctx.quadraticCurveTo(-60, -20, -40, -60); ctx.lineTo(20, -20); ctx.quadraticCurveTo(100, -6, 116, 30); ctx.lineTo(116, 46); ctx.lineTo(-110, 46); ctx.closePath(); fillStroke(col, 7, K.ink);
    rr(-116, 38, 236, 22, 10); fillStroke('#fff', 6, K.ink);
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-58 + k * 18, -24 + k * 6); ctx.lineTo(-40 + k * 18, -10 + k * 6); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke(); }
    ctx.save(); ctx.translate(20, 14); if (!logoOK) ctx.rotate(.7);
    starPath(0, 0, 16); fillStroke(logoOK ? '#fff' : '#ffef9a', 4, K.ink); ctx.restore();
  }, rot);
}
function phoneUI(x, y, s, fn) {
  withT(x, y, s, () => {
    ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(-232, -412, 480, 820, 60); ctx.fill();
    rr(-240, -420, 480, 820, 60); fillStroke('#14121c', 8, K.ink);
    rr(-218, -398, 436, 776, 44); ctx.fillStyle = '#f4f6fb'; ctx.fill();
    ctx.save(); rr(-218, -398, 436, 776, 44); ctx.clip(); fn(); ctx.restore();
    rr(-60, -394, 120, 26, 13); ctx.fillStyle = '#14121c'; ctx.fill();
  });
}
function stamp(x, y, s, text, col, rot = -.12) {
  if (s <= 0) return;
  withT(x, y, s, () => { const w = tw(text, 54) + 60; rr(-w / 2, -46, w, 92, 14); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = col; ctx.stroke(); txt(text, 0, 3, 54, col); }, rot);
}
function priceTag(x, y, s, label, val, col, strike = null) {
  withT(x, y, s, () => {
    ctx.beginPath(); ctx.moveTo(-120, -110); ctx.lineTo(120, -110); ctx.lineTo(120, 90); ctx.lineTo(0, 140); ctx.lineTo(-120, 90); ctx.closePath(); fillStroke(K.paper, 7, K.ink); circle(0, -80, 11, K.ink, 0);
    txt(label, 0, -40, 26, '#667'); txt(val, 0, 16, 66, col);
    if (strike) { txt(strike, 0, 70, 32, '#aab'); ctx.beginPath(); ctx.moveTo(-50, 72); ctx.lineTo(50, 68); ctx.lineWidth = 5; ctx.strokeStyle = K.red; ctx.stroke(); }
  }, Math.sin(Date.now() * 0) * 0);
}
function sceneTag(text, col = K.ink) { const w = tw(text, 32) + 56; withT(540, 458, 1, () => { rr(-w / 2, -32, w, 64, 32); fillStroke(col, 6, K.ink); txt(text, 0, 2, 32, '#fff'); }); }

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
// ----- HUD (inside the safe zone) -----
function hud(t) {
  const k = eOut(seg(t, 0, .5));
  ctx.save(); ctx.translate(0, (1 - k) * -300);
  const v = moneyAt(t), d = lastDelta(t), hot = d && t - d[0] < 1.2;
  const ps = hot ? 1 + .1 * Math.sin(Math.PI * seg(t - d[0], 0, .5)) : 1;
  withT(540, 214, ps, () => {
    ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(-190, -52, 400, 108, 54); ctx.fill();
    rr(-200, -58, 400, 108, 54); fillStroke('#1d2b3a', 7, hot ? d[2] : K.gold);
    circle(-142, -4, 36, K.gold, 6); txt('$', -142, -1, 44, '#c98a12');
    txt(money(v), 32, -2, 62, hot ? d[2] : '#fff');
  });
  // savings chip (left of the money pill)
  if (t >= SAVE[0][0]) {
    const sv = saveAt(t), hs = SAVE.length > 1 && t > SAVE[1][0] && t < SAVE[1][0] + 1.2, cs = (SAVE[0][0] <= 0 ? 1 : pop(t, SAVE[0][0], .4)) * (hs ? 1 + .12 * Math.sin(Math.PI * seg(t - SAVE[1][0], 0, .5)) : 1);
    withT(222, 214, cs, () => { rr(-102, -38, 204, 76, 38); fillStroke('#fff', 6, hs ? K.red : K.ink); withT(-62, 4, .25, () => piggy(0, 0, 1)); txt(money(sv), 30, 2, 36, hs ? K.red : K.purple); });
  }
  const p = clamp(Math.log10(v / 100) / 4);
  rr(360, 278, 300, 18, 9); fillStroke('rgba(20,30,46,.8)', 5, K.ink); rr(364, 282, Math.max(10, 292 * p), 10, 5); ctx.fillStyle = K.green; ctx.fill();
  txt('META $1M', 672, 288, 22, K.gold, 'left', { stroke: 7, strokeColor: K.ink });
  const cap = 'TU CAMINO AL MILLÓN · CAP. 4', cw = tw(cap, 26) + 44;
  rr(540 - cw / 2, 316, cw, 48, 24); fillStroke('#fff', 5, K.ink); txt(cap, 540, 341, 26, K.ink);
  ctx.restore();
  // vote reminder (pulses)
  const vb = 'VOTA: LOS PRIMEROS SALEN EN EL CAP. 5', vw = tw(vb, 24) + 70, pul = 1 + .04 * Math.sin(t * 5);
  withT(540, 392 + (1 - k) * -300, pul, () => { rr(-vw / 2, -22, vw, 44, 22); fillStroke(K.red, 5, K.ink); rr(-vw / 2 + 14, -12, 26, 24, 4); fillStroke('#fff', 3, K.ink); ctx.beginPath(); ctx.moveTo(-vw / 2 + 19, 0); ctx.lineTo(-vw / 2 + 26, 7); ctx.lineTo(-vw / 2 + 36, -6); ctx.lineWidth = 4; ctx.strokeStyle = K.green; ctx.stroke(); txt(vb, 18, 2, 24, '#fff'); });
}
function deltaFloat(t) {
  for (const [t0, lab, col, show] of DELTAS) { if (show === false || t < t0 || t > t0 + 1.5) continue; const u = seg(t, t0, t0 + 1.5); ctx.globalAlpha = 1 - seg(u, .65, 1); withT(540, 562 - eOut(seg(u, 0, .4)) * 22, 1 + .2 * (1 - seg(u, 0, .2)), () => txt(lab, 0, 0, 64, col, 'center', { stroke: 14, strokeColor: K.ink })); ctx.globalAlpha = 1; }
}
// captions: short punchy chunks (≤4 words), centred left of the YouTube buttons, above the title area
const CAP_X = 540, CAP_Y = 1210, CAP_W = 580, CAP_SIZE = 62;
function chunkify(words) {
  const sp = tw(' ', CAP_SIZE) + 12, ch = []; let cur = [], w = 0;
  words.forEach((wd, i) => {
    const ww = tw(wd, CAP_SIZE);
    if (cur.length && (w + sp + ww > CAP_W || cur.length >= 4)) { ch.push(cur); cur = []; w = 0; }
    w += (cur.length ? sp : 0) + ww; cur.push(i);
    if (/[,.…:!?]$/.test(wd) && cur.length >= 2 && i < words.length - 1) { ch.push(cur); cur = []; w = 0; }
  });
  if (cur.length) ch.push(cur);
  return ch;
}
function drawChunk(words, idx, act, tStart, T) {
  const sp = tw(' ', CAP_SIZE) + 12, ws = idx.map(i => tw(words[i], CAP_SIZE)), total = ws.reduce((a, b) => a + b, 0) + sp * (idx.length - 1);
  withT(CAP_X, CAP_Y, pop(T, tStart - .04, .16), () => {
    rr(-total / 2 - 26, -46, total + 52, 92, 18); fillStroke('#ffffff', 7, K.ink);
    let x = -total / 2;
    idx.forEach((i, k) => { if (i === act) { rr(x - 8, -36, ws[k] + 16, 72, 12); ctx.fillStyle = K.gold; ctx.fill(); } txt(words[i], x + ws[k] / 2, 2, CAP_SIZE, K.ink); x += ws[k] + sp; });
  });
}
function drawCaptionTimed(text, wt, t1, T) {
  const words = text.split(' '); let act = 0; wt.forEach((w, i) => { if (T >= w - .03) act = i; });
  const ch = chunkify(words), c = ch.find(c => c.includes(act)) || ch[0];
  drawChunk(words, c, act, wt[c[0]], T);
}
function captionsStory(t) {
  const c = CAPS.find(c => t >= c[0] && t < c[1] + .12); if (!c) return;
  const words = c[2].split(' '), lens = words.map(w => w.length + 2), tot = lens.reduce((a, b) => a + b, 0);
  let acc = 0; const wt = words.map((w, i) => { const v = c[0] + (c[1] - c[0]) * acc / tot; acc += lens[i]; return v; });
  drawCaptionTimed(c[2], wt, c[1], t);
}

// ----- overlays -----
function cookie(x, y, r) { circle(x, y, r, '#d9a066', 4); for (const [a, b] of [[-.4, -.3], [.3, -.25], [0, .35], [-.25, .15], [.42, .25]]) circle(x + a * r, y + b * r, r * .14, '#5a3a1e', 0); }
function cookieJar(x, y, s, n) {
  if (s <= 0) return;
  withT(x, y, s, () => {
    rr(-72, -84, 144, 176, 36); fillStroke('rgba(220,240,255,.8)', 6, K.ink);
    ctx.save(); rr(-72, -84, 144, 176, 36); ctx.clip();
    const P = [[-38, 64], [0, 66], [38, 64], [-20, 30], [20, 30], [-40, -2], [0, -4], [40, -2], [-20, -36], [20, -36]];
    for (let i = 0; i < n; i++) cookie(P[i][0], P[i][1], 22);
    ctx.restore(); rr(-72, -84, 144, 176, 36); ctx.lineWidth = 6; ctx.strokeStyle = K.ink; ctx.stroke();
    rr(-60, -108, 120, 30, 10); fillStroke(K.red, 6, K.ink);
  });
}
function overlays(t) {
  // HOOK 1 — triple tie, one vote decides (readable on mute from the very first frame)
  if (t < 4.75) {
    const out = 1 - seg(t, 4.45, 4.75), won = t >= XT, k = eOut(seg(t, XT, XT + .3));
    if (!won) burst(540, 560, (t < .05 ? 1 : pop(t, 0, .3)) * out * (1 + .03 * Math.sin(t * 9)), -.05, '¡TRIPLE EMPATE!', 80, K.gold, K.red, 9);
    else burst(540, 560, pop(t, XT + .05) * out, -.05, '¡GANÓ LA A!', 92, K.blue, '#fff', 5);
    [['A', K.blue], ['B', K.pink], ['D', K.purple]].forEach(([l, col], i) => {
      const win = i === 0, s = (t < .05 ? 1 : pop(t, .1 + i * .12, .3)) * out * (win ? 1 + .22 * k : 1 - .12 * k);
      ctx.globalAlpha = win ? 1 : 1 - .55 * k;
      withT(300 + i * 240, 760, s, () => {
        circle(4, 6, 62, 'rgba(0,0,0,.3)', 0); circle(0, 0, 62, col, 8); txt(l, 0, 4, 76, '#fff', 'center', { stroke: 12, strokeColor: K.ink });
        const two = win && won, v = two ? '2 VOTOS' : '1 VOTO', w = tw(v, 24) + 30; rr(-w / 2, 56, w, 42, 21); fillStroke(two ? K.gold : '#fff', 5, K.ink); txt(v, 0, 78, 24, K.ink);
      });
      ctx.globalAlpha = 1;
    });
    // the deciding vote waits on top… then drops onto A
    if (t > 1.9 && t < XT + .9) {
      const u = seg(t, XT - .35, XT), y = u > 0 ? lerp(470, 700, u * u) : 470 + 8 * Math.sin(t * 6);
      if (u < 1) withT(300, y, pop(t, 1.9) * (1 + .05 * Math.sin(t * 10)), () => { circle(0, 0, 40, K.gold, 6); txt('+1', 0, 2, 38, K.ink); });
      else { const f = seg(t, XT, XT + .9); ctx.globalAlpha = 1 - f; txt('+1', 300, 650 - 80 * f, 54, K.gold, 'center', { stroke: 12, strokeColor: K.ink }); ctx.globalAlpha = 1; }
    }
  }
  // HOOK 2 — you bet it all: the money flies into 50 boxes
  if (t > 4.8 && t < 10.1) {
    const out = 1 - seg(t, 9.8, 10.1);
    withT(540, 600, pop(t, 4.85, .3) * out, () => txt('LO APUESTAS', 0, 0, 100, '#fff', 'center', { stroke: 18, strokeColor: K.ink }), -.04);
    withT(540, 745, pop(t, 5.15, .35) * out * (1 + .04 * Math.sin(t * 7)), () => txt('TODO', 0, 0, 170, K.gold, 'center', { stroke: 22, strokeColor: K.ink }), -.04);
    for (let i = 0; i < 9; i++) coinFly(540, 214, 230, 1060, seg(t, 6.6 + i * .09, 7.3 + i * .09));
  }
  // month end
  if (t > 28.65 && t < 31.55) {
    const o = 1 - seg(t, 31.25, 31.55);
    burst(540, 570, pop(t, 28.85) * o, -.05, '¡$9.000!', 110, K.green, '#fff', 5); confetti(t, 28.85, 120, 6, [K.gold, K.pink, K.green, '#fff', K.blue]);
    if (t > 29.55) withT(540, 705, pop(t, 29.55) * o, () => { const tx = 'DE $100 A $9.000 EN 4 MESES', w = tw(tx, 34) + 56; rr(-w / 2, -34, w, 68, 34); fillStroke('#fff', 6, K.ink); txt(tx, 0, 2, 34, K.ink); });
  }
  // real-world payoff: scarcity (Worchel's cookie jars, 1975)
  if (t > 31.5 && t < 36.1) {
    const s = pop(t, 31.6, .35) * (1 - seg(t, 35.8, 36.1));
    panel(540, 760, 860, 560, s, () => {
      rr(-170, -300, 340, 64, 32); fillStroke(K.gold, 6, K.ink); txt('DATO REAL', 0, -267, 36, K.ink);
      cookieJar(-210, -40, pop(t, 32.3), 10); cookieJar(210, -40, pop(t, 32.8), 2);
      if (t > 32.6) txt('vs', 0, -40, 44, '#889');
      if (t > 33.5) withT(300, -150, pop(t, 33.5) * (1 + .05 * Math.sin(t * 8)), () => { const w = tw('¡LO QUIERO!', 28) + 70; rr(-w / 2, -30, w, 60, 30); fillStroke(K.pink, 6, K.ink); heart(-w / 2 + 30, 2, 13, '#fff'); txt('¡LO QUIERO!', 16, 2, 28, '#fff'); }, .1);
      if (t > 34.4) withT(0, 158, pop(t, 34.4), () => txt('ESCASEZ', 0, 0, 92, K.gold, 'center', { stroke: 16, strokeColor: K.ink }));
      if (t > 34.7) txt('Experimento de las galletas · 1975', 0, 238, 26, '#667', 'center', { weight: 800 });
    }, -.015, K.gold);
  }
  // option cards
  const act = optAct(t);
  if (act >= 0) {
    const b = BR4[act], t0 = OPT_T[act];
    panel(540, 600, 820, 240, pop(t, t0, .25), () => {
      circle(-290, 0, 88, b.col + '33', 0); withT(-290, 0, 1.05, () => optIcon(act));
      circle(-170, -62, 32, b.col, 6); txt(b.L, -170, -60, 42, '#fff', 'center', { stroke: 8, strokeColor: K.ink });
      txt(b.name, -124, -60, b.name.length > 13 ? 38 : 44, K.ink, 'left');
      txt(b.l1, -170, 10, 34, '#445', 'left', { weight: 800 }); txt(b.l2, -170, 58, 34, '#445', 'left', { weight: 800 });
    }, -.015, b.col);
  }
  // end screen: vote + the first voters appear in chapter 5
  const E = OPT_T[4];
  if (t > E) {
    burst(540, 590, pop(t, E + .1), -.04, '¿QUÉ HACES?', 74, K.pink, K.gold, 9);
    const st = eOut(seg(t, E + .6, E + .9)); if (st > 0) { ctx.globalAlpha = st; rr(110, 760, 860, 250, 34); fillStroke('rgba(22,32,46,.85)', 6, K.ink); ctx.globalAlpha = 1; }
    BR4.forEach((b, i) => {
      const s = pop(t, E + .7 + i * .15); if (s <= 0) return;
      const bt = LETTER_T[i], bump = t > bt && t < bt + .5 ? Math.sin(Math.PI * (t - bt) / .5) * .22 : 0;
      withT(220 + i * 213, 860, s * (1 + bump), () => { circle(5, 7, 66, 'rgba(0,0,0,.3)', 0); circle(0, 0, 66, b.col, 8); txt(b.L, 0, 5, 88, '#fff', 'center', { stroke: 12, strokeColor: K.ink }); txt(b.short, 0, 100, b.short.length > 8 ? 22 : 26, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); });
    });
    if (t > E + 1.9) withT(478, 1075, pop(t, E + 1.9) * (1 + .03 * Math.sin(t * 6)), () => { const tx = '⭐ LOS PRIMEROS SALEN EN EL CAP. 5'; const w = tw(tx, 32) + 50; rr(-w / 2, -32, w, 64, 32); fillStroke(K.gold, 6, K.ink); txt(tx, 0, 2, 32, K.ink); });
  }
}
// ----- main draw -----
function buildScenes() { BG.street = buildStreet(); BG.room = buildRoom('#cfe3ff', 'rgba(255,255,255,.35)'); BG.home = buildRoom('#ffe9c7', 'rgba(255,200,140,.25)'); }
const SC = off(W, H);
let DIVE_K = 0, CUR_T = null, CAPS_OUT = null;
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
  hud(t); deltaFloat(t);
  if (CAPS_OUT && CUR_T !== null) captionsOut(CUR_T); else captionsStory(t);
}
// default slow transitions (1.8x) until the narrator re-times everything
let WARP_S = [0], WARP_O = [0];
(function () { const tr = DIVES.flatMap(d => [[d.a, d.b], [d.c, d.d]]).sort((a, b) => a[0] - b[0]); let o = 0, s = 0; for (const [a, b] of tr) { o += a - s; WARP_S.push(a); WARP_O.push(o); o += (b - a) * 1.8; WARP_S.push(b); WARP_O.push(o); s = b; } WARP_S.push(END); WARP_O.push(o + END - s); })();
function interp(x, X, Y) { if (x <= X[0]) return Y[0] + (x - X[0]); for (let i = 1; i < X.length; i++) if (x <= X[i]) return Y[i - 1] + (Y[i] - Y[i - 1]) * (x - X[i - 1]) / (X[i] - X[i - 1]); return Y[Y.length - 1] + (x - X[X.length - 1]); }
const toOut = t => interp(t, WARP_S, WARP_O), toStory = T => interp(T, WARP_O, WARP_S);
function captionsOut(T) {
  const c = CAPS_OUT.find(c => T >= c.t0 - .05 && T < c.t1 + .15); if (!c) return;
  drawCaptionTimed(c.text, c.wt, c.t1, T);
}
function drawOut(T) { CUR_T = T; draw(toStory(T)); }
const SCN_STORY = [[0, 10.0], [10.0, 14.35], [14.35, 20.45], [20.45, 28.15], [28.15, 36.05], [36.05, OPT_T[4]], [OPT_T[4], END]];
let SCN_OUT = SCN_STORY.map(([a, b]) => ({ a: Math.round(toOut(a) * 30) / 30, b: Math.round(toOut(b) * 30) / 30 }));
window.ready = (async () => { for (const w of ['900', '800', '700']) await document.fonts.load(`${w} 40px Inter`); BG.world = buildWorld(); buildScenes(); return true; })();
