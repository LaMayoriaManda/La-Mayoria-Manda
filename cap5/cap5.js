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
  if (t >= SAVE[0][0] && !(SAVE.length === 1 && SAVE[0][1] === 0)) {
    const sv = saveAt(t), hs = SAVE.length > 1 && t > SAVE[1][0] && t < SAVE[1][0] + 1.2, cs = (SAVE[0][0] <= 0 ? 1 : pop(t, SAVE[0][0], .4)) * (hs ? 1 + .12 * Math.sin(Math.PI * seg(t - SAVE[1][0], 0, .5)) : 1);
    withT(222, 214, cs, () => { rr(-102, -38, 204, 76, 38); fillStroke('#fff', 6, hs ? K.red : K.ink); withT(-62, 4, .25, () => piggy(0, 0, 1)); txt(money(sv), 30, 2, 36, hs ? K.red : K.purple); });
  }
  const p = clamp(Math.log10(v / 100) / 4);
  rr(360, 278, 300, 18, 9); fillStroke('rgba(20,30,46,.8)', 5, K.ink); rr(364, 282, Math.max(10, 292 * p), 10, 5); ctx.fillStyle = K.green; ctx.fill();
  txt('META $1M', 672, 288, 22, K.gold, 'left', { stroke: 7, strokeColor: K.ink });
  const cap = 'TU CAMINO AL MILLÓN · CAP. 5', cw = tw(cap, 26) + 44;
  rr(540 - cw / 2, 316, cw, 48, 24); fillStroke('#fff', 5, K.ink); txt(cap, 540, 341, 26, K.ink);
  ctx.restore();
  // vote reminder (pulses)
  const vb = 'VOTA: LOS PRIMEROS SALEN EN EL CAP. 6', vw = tw(vb, 24) + 70, pul = 1 + .04 * Math.sin(t * 5);
  withT(540, 392 + (1 - k) * -300, pul, () => { rr(-vw / 2, -22, vw, 44, 22); fillStroke(K.red, 5, K.ink); rr(-vw / 2 + 14, -12, 26, 24, 4); fillStroke('#fff', 3, K.ink); ctx.beginPath(); ctx.moveTo(-vw / 2 + 19, 0); ctx.lineTo(-vw / 2 + 26, 7); ctx.lineTo(-vw / 2 + 36, -6); ctx.lineWidth = 4; ctx.strokeStyle = K.green; ctx.stroke(); txt(vb, 18, 2, 24, '#fff'); });
}
function deltaFloat(t) {
  for (const [t0, lab, col, show] of DELTAS) { if (show === false || t < t0 || t > t0 + 1.5) continue; const u = seg(t, t0, t0 + 1.5); ctx.globalAlpha = 1 - seg(u, .65, 1); withT(540, 562 - eOut(seg(u, 0, .4)) * 22, 1 + .2 * (1 - seg(u, 0, .2)), () => txt(lab, 0, 0, 64, col, 'center', { stroke: 14, strokeColor: K.ink })); ctx.globalAlpha = 1; }
}
// captions: ONE big word at a time, dead centre (the viral "word pop" style)
const CAP_X = 540, CAP_Y = 1165, CAP_SIZE = 96, CAP_MAXW = 640;
const KEYW = new Set(['todo', 'ganga', 'camión', 'mamá', 'vuelan', 'atrapado', 'cajas', 'tiendas', 'escala', 'economía', 'gigantes', 'suscríbete', 'letra', 'China', 'cripto', 'influencer', 'tienda', 'ganó', 'A', 'B', 'C', 'D']);
function drawCaptionTimed(text, wt, t1, T) {
  const words = text.split(' ').filter(Boolean); let act = 0; wt.forEach((w, i) => { if (T >= w - .03) act = i; });
  const w = words[act], bare = w.replace(/[¡!¿?.,…:;«»"]/g, ''), key = /[\d$]/.test(w) || KEYW.has(bare) || KEYW.has(bare.toLowerCase());
  const size = Math.min(CAP_SIZE, CAP_SIZE * CAP_MAXW / Math.max(1, tw(w, CAP_SIZE)));
  withT(CAP_X, CAP_Y, pop(T, wt[act] - .03, .14), () => txt(w, 0, 0, size, key ? K.gold : '#fff', 'center', { stroke: Math.round(size * .22), strokeColor: K.ink }), (act % 2 ? .025 : -.025));
}
function captionsStory(t) {
  const c = CAPS.find(c => t >= c[0] && t < c[1] + .12); if (!c) return;
  const words = c[2].split(' '), lens = words.map(w => w.length + 2), tot = lens.reduce((a, b) => a + b, 0);
  let acc = 0; const wt = words.map((w, i) => { const v = c[0] + (c[1] - c[0]) * acc / tot; acc += lens[i]; return v; });
  drawCaptionTimed(c[2], wt, c[1], t);
}

// ----- overlays -----
function namePill(x, y, s, name, col) { if (s <= 0) return; withT(x, y, s, () => { const w = tw(name, 24) + 34; rr(-w / 2, -21, w, 42, 21); fillStroke(col, 4, K.ink); txt(name, 0, 2, 24, K.ink); }); }
function scaleBars(t) { // economies of scale: price per pair drops as you buy more
  const B = [['1 PAR', 100, K.red, 34.0], ['50 PARES', 78, K.orange, 34.5], ['300 PARES', 30, K.green, 35.0]];
  B.forEach(([lab, p, col, t0], i) => {
    const x = -260 + i * 260, s = pop(t, t0, .3); if (s <= 0) return;
    const h = 190 * p / 100 * eOut(seg(t, t0, t0 + .45));
    rr(x - 62, 100 - h, 124, h, 14); fillStroke(col, 6, K.ink);
    withT(x, 100 - h - 38, s, () => txt('$' + p, 0, 0, 48, col, 'center', { stroke: 10, strokeColor: K.ink }));
    txt(lab, x, 134, 28, K.ink);
  });
  if (t > 35.4) withT(0, -215, pop(t, 35.4), () => txt('MÁS COMPRAS = MENOS PAGAS', 0, 0, 34, K.pink, 'center', { stroke: 0 }));
}
function cart(x, y, s) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-60, -40); ctx.lineTo(-40, -40); ctx.lineTo(-20, 30); ctx.lineTo(50, 30); ctx.lineTo(64, -20); ctx.lineTo(-30, -20); ctx.lineWidth = 9; ctx.strokeStyle = K.ink; ctx.lineJoin = 'round'; ctx.stroke(); circle(-10, 50, 11, K.ink, 0); circle(42, 50, 11, K.ink, 0); for (let k = 0; k < 3; k++) shoeBox(-8 + k * 26, -38 - (k % 2) * 16, .26); }); }
function bell(x, y, s) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-26, 18); ctx.quadraticCurveTo(-24, -30, 0, -30); ctx.quadraticCurveTo(24, -30, 26, 18); ctx.lineTo(32, 26); ctx.lineTo(-32, 26); ctx.closePath(); fillStroke('#fff', 5, K.ink); circle(0, 34, 7, '#fff', 4); }); }
function overlays(t) {
  // HOOK 1 — the result + the first voters (readable on mute from the very first frame)
  if (t < 2.25) {
    const out = 1 - seg(t, 1.95, 2.25), k = eOut(seg(t, XT, XT + .3));
    ctx.fillStyle = `rgba(12,18,32,${.5 * out})`; ctx.fillRect(0, 0, W, H);
    burst(540, 560, (t < .05 ? 1 : pop(t, 0, .3)) * out * (1 + .03 * Math.sin(t * 9)), -.05, '¡GANÓ LA A!', 92, K.blue, '#fff', 5);
    [['A', K.blue, '5 VOTOS', 330, VOTERS.A], ['C', K.orange, '3 VOTOS', 750, VOTERS.C]].forEach(([l, col, v, x, names], i) => {
      const win = i === 0, s = (t < .05 ? 1 : pop(t, .1 + i * .12, .3)) * out * (win ? 1 + .15 * k : 1 - .1 * k);
      ctx.globalAlpha = win ? 1 : 1 - .35 * k;
      withT(x, 740, s, () => { circle(4, 6, 62, 'rgba(0,0,0,.3)', 0); circle(0, 0, 62, col, 8); txt(l, 0, 4, 76, '#fff', 'center', { stroke: 12, strokeColor: K.ink }); const w = tw(v, 26) + 30; rr(-w / 2, 56, w, 44, 22); fillStroke(win ? K.gold : '#fff', 5, K.ink); txt(v, 0, 79, 26, K.ink); });
      ctx.globalAlpha = 1;
      names.forEach((n, j) => namePill(x, 862 + j * 50, pop(t, .45 + (i * 2 + j) * .12, .25) * out, n, '#fff'));
    });
    withT(540, 740, pop(t, .2) * out, () => txt('VS', 0, 0, 44, '#fff', 'center', { stroke: 10, strokeColor: K.ink }));
    withT(540, 652, pop(t, .35) * out, () => { const tx = '⭐ LOS PRIMEROS EN VOTAR'; const w = tw(tx, 24) + 34; rr(-w / 2, -21, w, 42, 21); fillStroke(K.gold, 4, K.ink); txt(tx, 0, 2, 24, K.ink); });
  }
  // HOOK 2 — 300 pairs with all your money
  if (t > 2.25 && t < 6.4) {
    const out = 1 - seg(t, 6.0, 6.35);
    withT(540, 600, pop(t, 2.3, .3) * out, () => txt('COMPRAS', 0, 0, 92, '#fff', 'center', { stroke: 18, strokeColor: K.ink }), -.04);
    withT(540, 745, pop(t, 2.55, .35) * out * (1 + .04 * Math.sin(t * 7)), () => txt('300 PARES', 0, 0, 150, K.gold, 'center', { stroke: 22, strokeColor: K.ink }), -.04);
    for (let i = 0; i < 9; i++) coinFly(540, 214, 200, 1040, seg(t, 4.0 + i * .09, 4.7 + i * .09));
  }
  // month end
  if (t > 30.9 && t < 33.1) {
    const o = 1 - seg(t, 32.8, 33.1);
    burst(540, 570, pop(t, 31.0) * o, -.05, '¡$25.000!', 104, K.green, '#fff', 5); confetti(t, 31.0, 120, 6, [K.gold, K.pink, K.green, '#fff', K.blue]);
    if (t > 31.6) withT(540, 705, pop(t, 31.6) * o, () => { const tx = 'DE $9.000 A $25.000 EN 1 MES', w = tw(tx, 34) + 56; rr(-w / 2, -34, w, 68, 34); fillStroke('#fff', 6, K.ink); txt(tx, 0, 2, 34, K.ink); });
  }
  // real-world payoff: economies of scale
  if (t > 33.0 && t < 41.3) {
    const s = pop(t, 33.1, .35) * (1 - seg(t, 41.0, 41.3));
    panel(540, 770, 880, 620, s, () => {
      rr(-170, -330, 340, 64, 32); fillStroke(K.gold, 6, K.ink); txt('DATO REAL', 0, -297, 36, K.ink);
      scaleBars(t);
      if (t > 36.85) withT(0, 205, pop(t, 36.85), () => txt('ECONOMÍA DE ESCALA', 0, 0, 62, K.gold, 'center', { stroke: 12, strokeColor: K.ink }));
      if (t > 38.9) { withT(-300, 262, pop(t, 38.9), () => cart(0, 0, .55)); withT(30, 268, pop(t, 39.0), () => txt('el secreto de los súper gigantes', 0, 0, 30, '#556', 'center', { weight: 800 })); }
    }, -.015, K.gold);
  }
  // option cards
  const act = optAct(t);
  if (act >= 0) {
    const b = BR5[act], t0 = OPT_T[act];
    panel(540, 600, 820, 240, pop(t, t0, .25), () => {
      circle(-290, 0, 88, b.col + '33', 0); withT(-290, 0, 1.05, () => optIcon(act));
      circle(-170, -62, 32, b.col, 6); txt(b.L, -170, -60, 42, '#fff', 'center', { stroke: 8, strokeColor: K.ink });
      txt(b.name, -124, -60, b.name.length > 15 ? 34 : b.name.length > 12 ? 38 : 44, K.ink, 'left');
      txt(b.l1, -170, 10, 34, '#445', 'left', { weight: 800 }); txt(b.l2, -170, 58, 34, '#445', 'left', { weight: 800 });
    }, -.015, b.col);
  }
  // end screen: vote + subscribe
  const E = OPT_T[4];
  if (t > E) {
    burst(540, 590, pop(t, E + .1), -.04, '¿QUÉ HACES?', 74, K.pink, K.gold, 9);
    const st = eOut(seg(t, E + .6, E + .9)); if (st > 0) { ctx.globalAlpha = st; rr(110, 760, 860, 250, 34); fillStroke('rgba(22,32,46,.85)', 6, K.ink); ctx.globalAlpha = 1; }
    BR5.forEach((b, i) => {
      const s = pop(t, E + .7 + i * .15); if (s <= 0) return;
      withT(220 + i * 213, 860, s, () => { circle(5, 7, 66, 'rgba(0,0,0,.3)', 0); circle(0, 0, 66, b.col, 8); txt(b.L, 0, 5, 88, '#fff', 'center', { stroke: 12, strokeColor: K.ink }); txt(b.short, 0, 100, b.short.length > 8 ? 22 : 26, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); });
    });
    const swap = E + 2.2;
    if (t > E + 1.0 && t < swap) withT(478, 1075, pop(t, E + 1.0) * (1 + .03 * Math.sin(t * 6)), () => { const tx = '⭐ LOS PRIMEROS SALEN EN EL CAP. 6'; const w = tw(tx, 32) + 50; rr(-w / 2, -32, w, 64, 32); fillStroke(K.gold, 6, K.ink); txt(tx, 0, 2, 32, K.ink); });
    if (t >= swap) {
      const clickT = swap + .9, pressed = t > clickT && t < clickT + .25, done = t >= clickT;
      withT(478, 1075, pop(t, swap) * (pressed ? .92 : 1), () => {
        const tx = done ? 'SUSCRITO ✓' : 'SUSCRÍBETE', w = tw(tx, 36) + 110;
        rr(-w / 2, -36, w, 72, 36); fillStroke(done ? '#3a3f4d' : '#ff2d2d', 6, K.ink); bell(-w / 2 + 44, -4, .8); txt(tx, 22, 2, 36, '#fff');
      });
      const hu = eInOut(seg(t, swap + .2, clickT)); // a hand cursor taps the button
      if (t < clickT + 1.2) withT(lerp(760, 560, hu), lerp(1260, 1105, hu), 1, () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 64); ctx.lineTo(16, 50); ctx.lineTo(28, 76); ctx.lineTo(40, 70); ctx.lineTo(28, 46); ctx.lineTo(48, 46); ctx.closePath(); fillStroke('#fff', 5, K.ink); });
    }
  }
}
// ----- main draw -----
function buildScenes() { BG.street = buildStreet(); BG.streetB = blurred(BG.street, 7); BG.wareB = blurred(buildRoom('#5f6b7a', 'rgba(255,255,255,.05)'), 6); BG.homeB = blurred(buildRoom('#ffe9c7', 'rgba(255,200,140,.25)'), 6); BG.map = buildMap(); }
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
const SCN_STORY = [[0, 6.3], [6.3, 15.4], [15.4, 24.7], [24.7, 30.4], [30.4, 41.25], [41.25, OPT_T[4]], [OPT_T[4], END]];
let SCN_OUT = SCN_STORY.map(([a, b]) => ({ a: Math.round(toOut(a) * 30) / 30, b: Math.round(toOut(b) * 30) / 30 }));
window.ready = (async () => { for (const w of ['900', '800', '700']) await document.fonts.load(`${w} 40px Inter`); BG.world = buildWorld(); buildScenes(); return true; })();
