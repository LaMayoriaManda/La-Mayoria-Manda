// ===== "Tu camino al millón" — Capítulo 5: 300 pares (ganó la A, 5 a 3) =====
// Safe zone for YouTube Shorts on tall phones: x 100–980 (top), x 100–857 below y 960, nothing important below y 1340.

// ----- world -----
const OLD4 = [ // chapter 4 path (already visited)
  { x: 330, y: -3360, t: 'plus', v: '+$6.000' }, { x: 540, y: -3560, t: 'month', v: '$9.000' },
];
const F4 = [540, -3780];
const BR4 = [{ L: 'A', col: K.blue, p: [190, -4000] }, { L: 'B', col: K.pink, p: [420, -4080] }, { L: 'C', col: K.orange, p: [660, -4080] }, { L: 'D', col: K.purple, p: [890, -4000] }];
const A5 = BR4[0].p, P1 = [150, -4240], P2 = [340, -4450], MONTH5 = [560, -4640], F5 = [540, -4870];
const BR5 = [
  { L: 'A', name: 'TU PROPIA TIENDA', short: 'TIENDA', col: K.blue, pts: [F5, [190, -5090], [150, -5330]], l1: 'Alquilas un local…', l2: 'pero el alquiler no perdona' },
  { L: 'B', name: 'CONTENEDOR DE CHINA', short: 'CHINA', col: K.pink, pts: [F5, [420, -5170], [400, -5410]], l1: '3.000 pares de fábrica…', l2: '¿y si llegan mal?' },
  { L: 'C', name: 'INFLUENCER FAMOSO', short: 'INFLUENCER', col: K.orange, pts: [F5, [660, -5170], [680, -5410]], l1: 'Te promociona un famoso…', l2: 'pero cobra $20.000' },
  { L: 'D', name: 'TODO A CRIPTO', short: 'CRIPTO', col: K.purple, pts: [F5, [890, -5090], [930, -5330]], l1: 'x10 en una noche…', l2: '¿o a cero?' },
];
const TROPHY = [540, -6600];
const VOTERS = { A: ['@tomategamesYT', '@ViridianaRosas'], C: ['@Marcos', '@OsvaldoBurdiles', '@HolaXD'] };

// ----- story timeline (story seconds; re-timed to the narrator) -----
const HOPS = [[2.25, F4, A5], [15.4, A5, P1], [24.7, P1, P2], [30.4, P2, MONTH5], [41.25, MONTH5, F5]];
const XT = 1.2;                                // "cinco a tres": B, C and D get crossed out
const MONEY = [[0, 9000], [5.0, 0], [18.13, 12000], [28.77, 25000]];
const DELTAS = [[5.0, '-$9.000', K.red, false], [18.13, '+$12.000', K.green, false], [28.77, '+$13.000', K.green, false]];
const SAVE = [[0, 0]];
const CAM = [
  [0, 370, -4000, 1], [6.3, 370, -4000, 1], [15.0, 300, -4300, 1], [24.3, 300, -4300, 1], [24.9, 380, -4420, 1], [30.0, 380, -4420, 1],
  [30.6, 560, -4640, 1], [41.1, 560, -4640, 1], [41.8, 540, -4870, .95], [42.6, 540, -5100, .86], [99, 540, -5100, .86],
];
const DIVES = [
  { p: () => A5, a: 6.3, b: 6.75, c: 15.0, d: 15.4, f: 'deal', tag: lt => lt < 3.15 ? 'AL POR MAYOR' : lt < 6.25 ? 'EL CAMIÓN' : 'TU MAMÁ' },
  { p: () => P1, a: 16.0, b: 16.45, c: 24.3, d: 24.7, f: 'sales', tag: lt => lt < 4.0 ? 'DÍA 1' : 'SEMANAS DESPUÉS…' },
  { p: () => P2, a: 25.3, b: 25.75, c: 30.0, d: 30.4, f: 'stores', tag: '10 TIENDAS' },
];
const OPT_T = [42.7, 44.8, 47.0, 49.1, 51.25];
const optAct = t => { for (let i = 0; i < 4; i++) if (t >= OPT_T[i] && t < OPT_T[i + 1]) return i; return -1; };
const CAPS = [ // estimated; replaced by narrator timing
  [0.2, 2.05, '¡Ganó la A, cinco a tres!'], [2.25, 3.65, 'Compras 300 pares…'], [3.82, 4.85, 'con todo tu dinero:'], [5.0, 6.0, '$9.000.'],
  [6.85, 8.5, 'Solo $30 cada uno…'], [8.69, 9.35, '¡una ganga!'],
  [9.5, 10.85, 'Pero el camión…'], [11.0, 12.4, 'no cabe en tu calle.'], [12.72, 13.25, 'Y tu mamá…'], [13.4, 14.95, 'no está nada feliz.'],
  [16.15, 18.2, 'Los primeros 100 vuelan en un día:'], [18.41, 19.8, '¡$12.000!'],
  [20.05, 21.16, 'Pero los otros 200…'], [21.51, 22.14, 'no se mueven.'], [22.52, 24.2, 'Tu dinero está atrapado en cajas.'],
  [25.45, 28.76, 'Así que se los vendes a 10 tiendas… a $65 cada uno.'], [29.05, 29.95, '¡$13.000 más!'],
  [30.55, 32.8, 'Cierras el mes con $25.000.'],
  [33.1, 33.7, 'Dato real:'], [33.9, 36.6, 'mientras más compras, más barato te sale cada uno.'], [36.85, 38.7, 'Se llama economía de escala…'], [38.9, 41.0, 'y es el secreto de los supermercados gigantes.'],
  [41.75, 42.55, 'Nuevo cruce.'],
  [42.75, 44.6, 'Camino A: tu propia tienda.'], [44.85, 46.9, 'Camino B: un contenedor desde China.'], [47.05, 49.0, 'Camino C: un influencer famoso.'], [49.15, 51.1, 'Camino D: todo a cripto.'],
  [51.4, 51.9, '¿Qué haces?'], [52.2, 55.2, 'Comenta tu letra… y suscríbete para votar en el próximo capítulo.'],
];
const END = 56.2;
let LETTER_T = [99, 99, 99, 99];

// ----- world canvas -----
const BG = {};
const WX0 = -700, WY0 = -7000, WW = 2500, WH = 4000;
const LAKES = [[60, -3480, 110, 62, .2], [990, -3560, 120, 66, -.3], [60, -4700, 120, 66, .1], [1000, -4560, 110, 60, -.2], [80, -5900, 120, 66, .1], [990, -6000, 110, 60, -.2]];
function pathPts() {
  const P = [], seg2 = (a, b) => { for (let k = 0; k <= 10; k++) P.push([lerp(a[0], b[0], k / 10), lerp(a[1], b[1], k / 10)]); };
  seg2([OLD4[0].x, OLD4[0].y], [OLD4[1].x, OLD4[1].y]); seg2([OLD4[1].x, OLD4[1].y], F4);
  for (const b of BR4) seg2(F4, b.p);
  seg2(A5, P1); seg2(P1, P2); seg2(P2, MONTH5); seg2(MONTH5, F5);
  seg2([-110, -3960], [300, -3840]); // the box pile beside tile A
  for (const b of BR5) { seg2(b.pts[0], b.pts[1]); seg2(b.pts[1], b.pts[2]); }
  for (let k = 0; k <= 20; k++) P.push([lerp(540, TROPHY[0], k / 20), lerp(-5500, TROPHY[1], k / 20)]);
  return P;
}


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
    for (const [x, y, s] of [[300, -6530, 1.4], [800, -6510, 1.5], [540, -6430, 1.8]]) for (const [dx, dy, rad] of [[-60, 0, 50], [0, -24, 64], [60, 0, 50]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, rad * s, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); }
  });
}


function check(x, y) { circle(x, y, 26, K.green, 6); ctx.beginPath(); ctx.moveTo(x - 12, y); ctx.lineTo(x - 2, y + 10); ctx.lineTo(x + 14, y - 10); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.stroke(); }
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


function optIcon4(i) { // chapter 4 fork icons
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

function oldTile5(T) {
  const { x, y } = T;
  if (T.t === 'plus') { tileBlock(x, y, '#5fd38a', '#2f9e5a'); txt(T.v, x, y, 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
  if (T.t === 'month') { tileBlock(x, y, '#5fd38a', '#2f9e5a'); txt('FIN DE MES', x, y - 22, 28, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); txt(T.v, x, y + 22, 40, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
}
function storeIcon(w = 1, awn = K.red) { // little shop with a striped awning
  withT(0, 0, w, () => {
    rr(-56, -30, 112, 78, 8); fillStroke('#fff7e8', 6, K.ink); rr(-18, 4, 36, 44, 4); fillStroke('#8fd3ff', 5, K.ink);
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-60 + k * 30, -44); ctx.lineTo(-30 + k * 30, -44); ctx.lineTo(-30 + k * 30, -22); ctx.arc(-45 + k * 30, -22, 15, 0, Math.PI); ctx.closePath(); fillStroke(k % 2 ? '#fff' : awn, 4, K.ink); }
    rr(-62, -60, 124, 20, 6); fillStroke(awn, 5, K.ink);
  });
}
function optIcon(i) { // chapter 5 fork icons
  if (i === 0) storeIcon(.95, K.blue);
  if (i === 1) { // shipping container
    rr(-70, -44, 140, 88, 6); fillStroke('#e8742c', 6, K.ink);
    for (let k = -50; k <= 50; k += 20) { ctx.beginPath(); ctx.moveTo(k, -36); ctx.lineTo(k, 36); ctx.lineWidth = 4; ctx.strokeStyle = '#a84a12'; ctx.stroke(); }
    txt('x3000', 0, 4, 30, '#fff', 'center', { stroke: 8, strokeColor: K.ink });
  }
  if (i === 2) { // star with a megaphone-ish phone
    starPath(0, 0, 58); fillStroke(K.gold, 6, K.ink); rr(-20, -30, 40, 64, 8); fillStroke('#1d1b26', 5, K.ink); circle(0, -8, 9, K.red, 0);
  }
  if (i === 3) { // crypto coin with a wild chart
    circle(0, 0, 56, '#f7b731', 7); circle(0, 0, 40, '#ffd36a', 4);
    ctx.beginPath(); ctx.moveTo(-26, 18); ctx.lineTo(-10, -6); ctx.lineTo(2, 8); ctx.lineTo(24, -26); ctx.lineWidth = 7; ctx.strokeStyle = K.green; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24, -26); ctx.lineTo(30, 26); ctx.lineWidth = 7; ctx.strokeStyle = K.red; ctx.stroke();
  }
}
// 300 boxes fall onto the board beside tile A in the hook (5-4-3-2-1 pile)
const PILE = []; [5, 4, 3, 2, 1].forEach((m, r) => { for (let c = 0; c < m; c++) PILE.push([40 + (c - (m - 1) / 2) * 70, -3870 - r * 40]); });
const PILE_T = i => 2.6 + i * .08;
function drawPile(t) {
  PILE.forEach(([x, y], i) => {
    const t0 = PILE_T(i), u = seg(t, t0, t0 + .26); if (u <= 0) return;
    const sq = t > t0 + .26 && t < t0 + .42 ? 1 - .18 * Math.sin(Math.PI * seg(t, t0 + .26, t0 + .42)) : 1;
    withT(x, lerp(y - 760, y, u * u), 1, () => { ctx.scale(1 / Math.sqrt(sq), sq); shoeBox(0, 0, .52); });
  });
  if (t > 3.9) withT(40, -4120, pop(t, 3.9), () => { rr(-72, -32, 144, 64, 32); fillStroke(K.gold, 6, K.ink); txt('x300', 0, 2, 40, K.ink); });
}
function stateTile(x, y, t, t1, t2, mid, res) { // '?' until the pawn lands (t1), then the event tile, then the result (t2)
  if (t < t1) { tileBlock(x, y, '#ffffff', '#c9c9d4'); txt('?', x, y, 80, '#b0b0c0'); return; }
  if (t < t2) { withT(x, y, pop(t, t1, .3), mid); return; }
  withT(x, y, pop(t, t2, .35), () => { tileBlock(0, 0, '#5fd38a', '#2f9e5a'); txt(res, 0, 0, res.length > 7 ? 40 : 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); });
}
function drawWorld(t) {
  ctx.drawImage(BG.world, WX0, WY0);
  ctx.setLineDash([4, 40]); ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(255,255,255,.7)';
  for (const b of BR5) { ctx.beginPath(); ctx.moveTo(b.pts[2][0], b.pts[2][1]); ctx.quadraticCurveTo((b.pts[2][0] + TROPHY[0]) / 2, -6000, TROPHY[0], TROPHY[1] + 80); ctx.stroke(); }
  ctx.setLineDash([]);
  trophy(TROPHY[0], TROPHY[1], 1, t);
  // chapter 4 (visited)
  road([OLD4[0].x, OLD4[0].y], [OLD4[1].x, OLD4[1].y]); road([OLD4[1].x, OLD4[1].y], F4);
  for (const T of OLD4) { oldTile5(T); check(T.x + 82, T.y - 58); }
  // fourth fork: A won 5–3
  BR4.forEach((b, i) => { const lose = i > 0 && t > XT; road(F4, b.p, 80, lose ? '#d9d2bf' : '#f4e6c8', i === 0 && t > XT && t < 6.3 ? K.blue + '88' : null); });
  road(A5, P1, 70); road(P1, P2, 70); road(P2, MONTH5, 70); road(MONTH5, F5);
  tileBlock(F4[0], F4[1], '#2b2b4a', '#16162a', 230, 160); starPath(F4[0], F4[1] - 14, 34); fillStroke(K.gold, 5, K.ink); txt('CRUCE 4', F4[0], F4[1] + 42, 28, '#fff');
  // the new path (far → near)
  if (t < 30.9) { tileBlock(MONTH5[0], MONTH5[1], '#ffffff', '#c9c9d4'); txt('?', MONTH5[0], MONTH5[1], 80, '#b0b0c0'); }
  else withT(MONTH5[0], MONTH5[1], pop(t, 30.9, .35), () => oldTile5({ x: 0, y: 0, t: 'month', v: '$25.000' }));
  stateTile(P2[0], P2[1], t, 25.2, 30.0, () => { tileBlock(0, 0, K.purple, '#6a40c9'); withT(0, -8, .62, () => storeIcon(1, K.gold)); txt('x10', 0, 48, 26, '#fff', 'center', { stroke: 7, strokeColor: K.ink }); }, '+$13.000');
  stateTile(P1[0], P1[1], t, 15.9, 24.3, () => { tileBlock(0, 0, K.orange, '#c96f0a'); withT(0, -6, .55, () => boxPyr('')); txt('VENTAS', 0, 50, 24, '#fff', 'center', { stroke: 7, strokeColor: K.ink }); }, '+$12.000');
  for (const [p, tc] of [[P1, 24.7], [P2, 30.4], [MONTH5, 41.25]]) if (t > tc) check(p[0] + 82, p[1] - 58);
  BR4.forEach((b, i) => {
    const [x, y] = b.p;
    if (i === 0) { withT(x, y, 1, () => letterTile('A', K.blue, () => optIcon4(0), t > XT && t < 6.3 ? 1 + .06 * Math.sin(t * 8) : 1)); if (t > 15.4) check(x + 82, y - 58); return; }
    const xs = t < .05 ? 0 : pop(t, XT + i * .08, .3);
    if (xs <= 0) { withT(x, y, 1, () => letterTile(b.L, b.col, () => optIcon4(i))); return; }
    ctx.globalAlpha = .55; tileBlock(x, y, '#b9b9c6', '#8a8a99'); circle(x - 46, y - 8, 40, '#fff', 6); txt(b.L, x - 46, y - 6, 58, '#8a8a99'); ctx.globalAlpha = 1;
    withT(x, y, xs, () => { ctx.beginPath(); ctx.moveTo(-50, -50); ctx.lineTo(50, 50); ctx.moveTo(50, -50); ctx.lineTo(-50, 50); ctx.lineWidth = 16; ctx.strokeStyle = K.ink; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = K.red; ctx.stroke(); });
  });
  drawPile(t);
  // fifth fork
  const act = optAct(t);
  for (let i = 0; i < 4; i++) { const b = BR5[i]; road(b.pts[0], b.pts[1], 80, '#f4e6c8', act === i ? b.col + '88' : null); road(b.pts[1], b.pts[2], 70, '#efe2c4'); }
  tileBlock(F5[0], F5[1], '#2b2b4a', '#16162a', 230, 160); starPath(F5[0], F5[1] - 14, 34); fillStroke(K.gold, 5, K.ink); txt('CRUCE 5', F5[0], F5[1] + 42, 28, '#fff');
  for (let i = 0; i < 4; i++) {
    const b = BR5[i], [x, y] = b.pts[1], on = act === i, s = on ? 1 + .08 * Math.sin(t * 8) : 1;
    const [x2, y2] = b.pts[2]; tileBlock(x2, y2, '#ffffff', '#c9c9d4', 160, 120); txt('?', x2, y2, 70, '#b0b0c0');
    withT(x, y, 1, () => letterTile(b.L, b.col, () => optIcon(i), s));
  }
  const P = hopPos(HOPS, t, F4), face = t < 6.3 ? 'wow' : 'smile';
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
