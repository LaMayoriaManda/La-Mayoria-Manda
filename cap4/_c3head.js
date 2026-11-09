// ===== "Tu camino al millón" — Capítulo 3: Ahorrar la mitad =====
// Safe zone for YouTube Shorts on tall phones: x 100–980 (top), x 100–857 below y 960, nothing important below y 1340.

// ----- world -----
const OLD2 = [ // chapter 2 path (already visited)
  { x: 680, y: -50, t: 'C' }, { x: 720, y: -300, t: 'shop' }, { x: 500, y: -520, t: 'plus', v: '+$1.000' },
  { x: 300, y: -740, t: 'card' }, { x: 520, y: -950, t: 'minus', v: '-$400' }, { x: 740, y: -1160, t: 'month', v: '$3.000' },
];
const F2 = [540, -1380];
const BR2 = [{ L: 'A', p: [190, -1600] }, { L: 'B', p: [420, -1680] }, { L: 'C', p: [660, -1680] }, { L: 'D', p: [890, -1600] }];
const TILES = [
  { x: 890, y: -1600, t: 'D' }, { x: 760, y: -1850, t: 'bank' }, { x: 530, y: -2060, t: 'card' },
  { x: 320, y: -2260, t: 'minus', v: '-$600' }, { x: 490, y: -2470, t: 'month', v: '$3.900' }, { x: 540, y: -2690, t: 'fork' },
];
const BR3 = [
  { L: 'A', name: 'AL POR MAYOR', short: 'MAYOR', col: K.blue, pts: [[540, -2690], [190, -2910], [150, -3150]], l1: '50 pares a mitad de precio…', l2: '¿los vendes todos?' },
  { L: 'B', name: 'TU PROPIA MARCA', short: 'MARCA', col: K.pink, pts: [[540, -2690], [420, -2990], [400, -3230]], l1: 'Diseñas tus zapatillas…', l2: 'caro, pero todo es tuyo' },
  { L: 'C', name: 'VENDER EN VIVO', short: 'EN VIVO', col: K.orange, pts: [[540, -2690], [660, -2990], [680, -3230]], l1: 'Vendes en directo…', l2: 'si se hace viral, explota' },
  { L: 'D', name: 'LA BOLSA', short: 'BOLSA', col: K.purple, pts: [[540, -2690], [890, -2910], [930, -3150]], l1: 'Tu dinero crece solo…', l2: 'pero sube y baja' },
];
const TROPHY = [540, -4400];

// ----- story timeline (story seconds; re-timed to the narrator) -----
const HOPS = [[2.2, 'F2', 0], [4.5, 0, 1], [13.6, 1, 2], [22.3, 2, 3], [31.3, 3, 4], [35.4, 4, 5]];
const MONEY = [[0, 3000], [12.7, 1500], [21.1, 4500], [29.8, 3900]];
const DELTAS = [[12.7, '-$1.500', K.red], [21.1, '+$3.000', K.green, false], [29.8, '-$600', K.red]];
const SAVE = [[7.4, 1500], [29.8, 900]];
const CAM = [
  [0, 620, -1500, 1], [2.0, 620, -1500, 1], [3.0, 820, -1640, 1], [4.4, 820, -1640, 1], [5.0, 760, -1840, 1],
  [13.6, 760, -1840, 1], [14.1, 530, -2050, 1], [22.3, 530, -2050, 1], [22.8, 320, -2250, 1],
  [31.3, 320, -2250, 1], [31.8, 490, -2460, 1], [35.4, 490, -2460, 1], [35.9, 540, -2680, 1], [37.0, 540, -2900, .86], [99, 540, -2900, .86],
];
const DIVES = [
  { p: () => [TILES[1].x, TILES[1].y], a: 5.1, b: 5.55, c: 13.2, d: 13.6, f: 'save', tag: 'CASILLA 1 · ALCANCÍA' },
  { p: () => [TILES[2].x, TILES[2].y], a: 16.8, b: 17.25, c: 21.9, d: 22.3, f: 'bf', tag: 'CARTA · ¡BLACK FRIDAY!' },
  { p: () => [TILES[3].x, TILES[3].y], a: 22.9, b: 23.35, c: 30.9, d: 31.3, f: 'broken', tag: 'CASILLA 3 · EMERGENCIA' },
];
const OPT_T = [37.6, 40.5, 43.0, 45.7, 48.3];
const optAct = t => { for (let i = 0; i < 4; i++) if (t >= OPT_T[i] && t < OPT_T[i + 1]) return i; return -1; };
const CAPS = [ // estimated; replaced by narrator timing
  [0.3, 1.2, '¡Ganó la D!'], [1.4, 3.0, 'Tienes tres mil dólares…'], [3.3, 4.4, 'y guardas la mitad.'],
  [5.7, 7.4, 'Mil quinientos van a tu alcancía.'], [7.7, 9.3, 'Con los otros mil quinientos…'], [9.4, 10.5, 'sigues revendiendo.'],
  [10.8, 13.0, 'Compras diez pares a 150…'], [14.2, 15.3, 'y sacas una carta:'], [15.5, 16.6, '¡Black Friday!'],
  [17.3, 18.6, 'Todos quieren descuentos…'], [18.8, 21.0, 'y vendes los diez pares a 300.'],
  [23.4, 25.1, 'Pero se te rompe el celular…'], [25.4, 27.2, 'y sin celular, no vendes.'],
  [27.4, 29.2, 'Arreglarlo cuesta 600…'], [29.5, 30.9, '¡pero lo pagas con tu ahorro!'],
  [31.9, 34.7, 'Cierras el mes con tres mil novecientos dólares.'], [36.4, 37.2, 'Nuevo cruce.'],
  [37.6, 40.3, 'Camino A: compras cincuenta pares al mayor.'], [40.5, 42.8, 'Camino B: creas tu propia marca.'],
  [43.0, 45.5, 'Camino C: vendes en vivo por redes.'], [45.7, 48.1, 'Camino D: inviertes en la bolsa.'],
  [48.4, 49.1, '¿Qué haces?'], [49.3, 51.7, 'Comenta A, B, C o D.'],
];
const END = 53.8;
let LETTER_T = [50.0, 50.4, 50.9, 51.4]; // end-screen buttons bump when the narrator says each letter

function camAt(t) { let i = 0; while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++; const a = CAM[i], b = CAM[i + 1], k = eInOut(seg(t, a[0], b[0])); return [lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k)]; }
const tileXY = i => i === 'F2' ? F2 : [TILES[i].x, TILES[i].y];
function pawnAt(t) {
  let pos = F2, lift = 0, sq = 1;
  for (const [t0, a, b] of HOPS) {
    if (t < t0) break;
    const A = tileXY(a), B = tileXY(b), u = seg(t, t0, t0 + .5);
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
const WX0 = -700, WY0 = -4800, WW = 2500, WH = 5100;
const LAKES = [[930, -700, 130, 70, .2], [80, -2000, 120, 70, -.2], [990, -2380, 110, 60, .3]];
function pathPts() {
  const P = [], seg2 = (a, b) => { for (let k = 0; k <= 10; k++) P.push([lerp(a[0], b[0], k / 10), lerp(a[1], b[1], k / 10)]); };
  for (let i = 0; i < OLD2.length - 1; i++) seg2([OLD2[i].x, OLD2[i].y], [OLD2[i + 1].x, OLD2[i + 1].y]);
  seg2([OLD2[5].x, OLD2[5].y], F2); seg2([OLD2[0].x, OLD2[0].y], [540, 250]); for (const b of BR2) seg2(F2, b.p);
  for (let i = 0; i < TILES.length - 1; i++) seg2([TILES[i].x, TILES[i].y], [TILES[i + 1].x, TILES[i + 1].y]);
  for (const b of BR3) { seg2(b.pts[0], b.pts[1]); seg2(b.pts[1], b.pts[2]); }
  for (let k = 0; k <= 20; k++) P.push([lerp(540, TROPHY[0], k / 20), lerp(-3200, TROPHY[1], k / 20)]);
  return P;
}
function buildWorld() {
  const P = pathPts();
  return onCanvas(off(WW, WH), () => {
    ctx.translate(-WX0, -WY0);
    const g = ctx.createLinearGradient(0, WY0, 0, WY0 + WH); g.addColorStop(0, '#c4f2ab'); g.addColorStop(1, '#86d16f');
    ctx.fillStyle = g; ctx.fillRect(WX0, WY0, WW, WH);
    const r = rng(31);
    for (let i = 0; i < 90; i++) { ctx.fillStyle = r() < .5 ? 'rgba(60,140,60,.12)' : 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.ellipse(WX0 + r() * WW, WY0 + r() * WH, 60 + r() * 140, 30 + r() * 60, 0, 0, 7); ctx.fill(); }
    for (const [x, y, rx, ry, a] of LAKES) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, a, 0, 7); fillStroke('#6cc6f0', 6, K.ink); }
    const deco = [];
    for (let i = 0; i < 540; i++) { const x = WX0 + r() * WW, y = WY0 + 200 + r() * (WH - 300); if (P.some(p => Math.hypot(p[0] - x, p[1] - y) < 190) || LAKES.some(L => Math.hypot(x - L[0], y - L[1]) < L[2] + 60)) continue; deco.push([x, y, r()]); }
    deco.sort((a, b) => a[1] - b[1]);
    for (const [x, y, q] of deco) {
      if (q < .38) tree(x, y, .8 + q, ['#4fb35a', '#3fa35a', '#5cc06a'][Math.floor(q * 8) % 3]);
      else if (q < .62) { circle(x, y - 14, 22, '#5cbf5a', 4); circle(x + 20, y - 8, 16, '#5cbf5a', 4); }
      else if (q < .85) { for (let k = 0; k < 3; k++) circle(x + k * 16 - 16, y - (k % 2) * 10, 7, ['#ff7aa8', '#ffd23f', '#ffffff'][k], 2.5); }
      else { ctx.beginPath(); ctx.ellipse(x, y, 26, 16, 0, 0, 7); fillStroke('#b8b8c4', 4, K.ink); }
    }
    for (const [x, y, s] of [[300, -4330, 1.4], [800, -4310, 1.5], [540, -4230, 1.8]]) for (const [dx, dy, rad] of [[-60, 0, 50], [0, -24, 64], [60, 0, 50]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, rad * s, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); }
  });
}
function check(x, y) { circle(x, y, 26, K.green, 6); ctx.beginPath(); ctx.moveTo(x - 12, y); ctx.lineTo(x - 2, y + 10); ctx.lineTo(x + 14, y - 10); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.stroke(); }
function jarIcon() { rr(-50, -60, 100, 120, 26); fillStroke('rgba(220,240,255,.7)', 6, K.ink); ctx.save(); rr(-50, -60, 100, 120, 26); ctx.clip(); ctx.fillStyle = K.gold; ctx.fillRect(-50, 0, 100, 60); ctx.restore(); rr(-50, -60, 100, 120, 26); ctx.lineWidth = 6; ctx.strokeStyle = K.ink; ctx.stroke(); txt('½', 0, -24, 40, K.ink); }
function letterTile(L, col, iconFn, s = 1) { withT(0, 0, s, () => { tileBlock(0, 0, col, '#00000055'); circle(-46, -8, 40, '#fff', 6); txt(L, -46, -6, 58, K.ink); withT(40, -4, .62, iconFn); }); }
function oldTile(T) {
  const { x, y } = T;
  if (T.t === 'C') withT(x, y, 1, () => letterTile('C', K.orange, () => icon('C')));
  if (T.t === 'shop') { tileBlock(x, y, '#ffb35c', '#c97a1a'); shoeBox(x, y - 14, .9); txt('TIENDA', x, y + 46, 26, K.ink); }
  if (T.t === 'plus') { tileBlock(x, y, '#5fd38a', '#2f9e5a'); txt(T.v, x, y, T.v.length > 6 ? 38 : 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
  if (T.t === 'minus') { tileBlock(x, y, '#ff7676', '#c94444'); txt(T.v, x, y, 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
  if (T.t === 'card') { tileBlock(x, y, K.gold, '#c9a12a'); rr(x - 34, y - 46, 68, 92, 10); fillStroke(K.purple, 6, K.ink); txt('?', x, y + 2, 64, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); }
  if (T.t === 'month') { tileBlock(x, y, '#5fd38a', '#2f9e5a'); txt('FIN DE MES', x, y - 22, 28, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); txt(T.v, x, y + 22, 40, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
}
function drawWorld(t) {
  ctx.drawImage(BG.world, WX0, WY0);
  ctx.setLineDash([4, 40]); ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(255,255,255,.7)';
  for (const b of BR3) { ctx.beginPath(); ctx.moveTo(b.pts[2][0], b.pts[2][1]); ctx.quadraticCurveTo((b.pts[2][0] + TROPHY[0]) / 2, -3800, TROPHY[0], TROPHY[1] + 80); ctx.stroke(); }
  ctx.setLineDash([]);
  trophy(TROPHY[0], TROPHY[1], 1, t);
  // chapter 2 path + second fork
  road([OLD2[0].x, OLD2[0].y], [540, 250]);
  for (let i = 0; i < OLD2.length - 1; i++) road([OLD2[i].x, OLD2[i].y], [OLD2[i + 1].x, OLD2[i + 1].y]);
  road([OLD2[5].x, OLD2[5].y], F2);
  for (const b of BR2) road(F2, b.p, 80, b.L === 'D' ? '#f4e6c8' : '#d9d2bf', b.L === 'D' && t < 3 ? K.purple + '88' : null);
  for (const T of OLD2) { oldTile(T); check(T.x + 82, T.y - 58); }
  tileBlock(F2[0], F2[1], '#2b2b4a', '#16162a', 230, 160); starPath(F2[0], F2[1] - 14, 34); fillStroke(K.gold, 5, K.ink); txt('CRUCE 2', F2[0], F2[1] + 42, 28, '#fff');
  for (const b of BR2) {
    if (b.L === 'D') continue;
    const [x, y] = b.p;
    ctx.globalAlpha = .55; tileBlock(x, y, '#b9b9c6', '#8a8a99'); circle(x - 46, y - 8, 40, '#fff', 6); txt(b.L, x - 46, y - 6, 58, '#8a8a99'); ctx.globalAlpha = 1;
    ctx.beginPath(); ctx.moveTo(x - 50, y - 50); ctx.lineTo(x + 50, y + 50); ctx.moveTo(x + 50, y - 50); ctx.lineTo(x - 50, y + 50); ctx.lineWidth = 16; ctx.strokeStyle = K.ink; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = K.red; ctx.stroke();
  }
  // chapter 3 path + third fork
  const act = optAct(t);
  for (let i = 0; i < 4; i++) { const b = BR3[i]; road(b.pts[0], b.pts[1], 80, '#f4e6c8', act === i ? b.col + '88' : null); road(b.pts[1], b.pts[2], 70, '#efe2c4'); }
  for (let i = 0; i < TILES.length - 1; i++) road([TILES[i].x, TILES[i].y], [TILES[i + 1].x, TILES[i + 1].y]);
  for (let i = 0; i < 4; i++) {
    const b = BR3[i], [x, y] = b.pts[1], on = act === i, s = on ? 1 + .08 * Math.sin(t * 8) : 1;
    withT(x, y, 1, () => letterTile(b.L, b.col, () => optIcon(i), s));
    const [x2, y2] = b.pts[2]; tileBlock(x2, y2, '#ffffff', '#c9c9d4', 160, 120); txt('?', x2, y2, 70, '#b0b0c0');
  }
  const visited = i => HOPS.some(h => h[2] === i && t > h[0] + 1.2) && i < 5;
  for (let i = 0; i < TILES.length; i++) {
    const T = TILES[i], x = T.x, y = T.y;
    if (T.t === 'D') withT(x, y, 1, () => letterTile('D', K.purple, jarIcon, 1 + (t < 3 ? .06 * Math.sin(t * 8) : 0)));
    if (T.t === 'bank') { tileBlock(x, y, '#ffb3cf', '#d9779c'); piggy(x, y - 14, .42); txt('ALCANCÍA', x, y + 46, 26, K.ink); }
    const land = (HOPS.find(h => h[2] === i) || [0])[0] + .5;
    if (T.t === 'card') oldTile(T);
    if (T.t === 'minus' || T.t === 'month') { if (t < land) { tileBlock(x, y, '#ffffff', '#c9c9d4'); txt('?', x, y, 80, '#b0b0c0'); } else withT(x, y, pop(t, land, .35), () => oldTile({ ...T, x: 0, y: 0 })); }
    if (T.t === 'fork') { tileBlock(x, y, '#2b2b4a', '#16162a', 230, 160); starPath(x, y - 14, 34); fillStroke(K.gold, 5, K.ink); txt('CRUCE 3', x, y + 42, 28, '#fff'); }
    if (visited(i) && i > 0) check(x + 82, y - 58);
  }
  if (t > 14.1 && t < 16.9) withT(TILES[2].x + 20, TILES[2].y - 240, pop(t, 15.3) * (1 - seg(t, 16.6, 16.8)), () => { starPath(0, 0, 60); fillStroke(K.gold, 7, K.ink); });
  const P = pawnAt(t);
  pawn(P.pos[0], P.pos[1] - P.lift, 1, P.sq, t > 15.3 && t < 16.8 ? 'wow' : 'smile', t);
}
function optIcon(i) {
  if (i === 0) { shoeBox(-36, 30, .48); shoeBox(36, 30, .48); shoeBox(0, -10, .48); txt('x50', 44, -48, 34, '#fff', 'center', { stroke: 9, strokeColor: K.ink }); }
  if (i === 1) { sneaker(-6, 22, .46, K.pink); withT(52, -40, 1, () => { ctx.beginPath(); ctx.moveTo(-18, -26); ctx.lineTo(18, -26); ctx.lineTo(18, 26); ctx.lineTo(0, 38); ctx.lineTo(-18, 26); ctx.closePath(); fillStroke(K.paper, 5, K.ink); circle(0, -14, 5, K.ink, 0); starPath(0, 10, 11); fillStroke(K.gold, 3, K.ink); }, .3); }
  if (i === 2) { rr(-38, -66, 76, 132, 16); fillStroke('#1d1b26', 6, K.ink); rr(-28, -54, 56, 106, 8); ctx.fillStyle = '#ffe3c2'; ctx.fill(); rr(-26, -46, 52, 22, 11); ctx.fillStyle = K.red; ctx.fill(); txt('VIVO', 4, -34, 14, '#fff'); circle(-16, -35, 4, '#fff', 0); for (const [hx, hy, hs] of [[46, -20, 1], [58, -54, .7], [40, -76, .55]]) withT(hx, hy, hs, () => { ctx.beginPath(); ctx.moveTo(0, 8); ctx.bezierCurveTo(-18, -4, -10, -18, 0, -9); ctx.bezierCurveTo(10, -18, 18, -4, 0, 8); fillStroke(K.pink, 3, K.ink); }); }
  if (i === 3) { ctx.beginPath(); ctx.moveTo(-56, -56); ctx.lineTo(-56, 50); ctx.lineTo(60, 50); ctx.lineWidth = 7; ctx.strokeStyle = K.ink; ctx.lineCap = 'round'; ctx.stroke(); [[-38, 28], [-10, 6], [18, -20]].forEach(([bx, h]) => { rr(bx, h, 22, 50 - h, 4); fillStroke(K.green, 5, K.ink); }); ctx.beginPath(); ctx.moveTo(-46, 12); ctx.lineTo(-14, -16); ctx.lineTo(6, -6); ctx.lineTo(44, -44); ctx.lineWidth = 8; ctx.strokeStyle = K.gold; ctx.lineJoin = 'round'; ctx.stroke(); ctx.beginPath(); ctx.moveTo(48, -48); ctx.lineTo(26, -46); ctx.lineTo(46, -26); ctx.closePath(); ctx.fillStyle = K.gold; ctx.fill(); }
}
function piggy(x, y, s, sq = 1) {
  withT(x, y, s, () => {
    ctx.scale(1 / Math.sqrt(sq), sq);
    for (const lx of [-70, -26, 30, 74]) { rr(lx - 17, 46, 34, 50, 12); fillStroke('#f28bb0', 6, K.ink); }
    ctx.beginPath(); ctx.moveTo(-128, -6); ctx.bezierCurveTo(-176, -20, -170, -70, -146, -56); ctx.bezierCurveTo(-130, -46, -150, -26, -160, -36); ctx.lineWidth = 7; ctx.strokeStyle = K.ink; ctx.lineCap = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, 134, 102, 0, 0, 7); fillStroke('#ffa8c8', 7, K.ink);
    ctx.beginPath(); ctx.moveTo(26, -90); ctx.lineTo(56, -138); ctx.lineTo(82, -76); ctx.closePath(); fillStroke('#f28bb0', 6, K.ink);
    ctx.beginPath(); ctx.ellipse(132, 12, 30, 38, 0, 0, 7); fillStroke('#f28bb0', 6, K.ink);
    ell(130, 0, 6, 8, K.ink, 0); ell(130, 24, 6, 8, K.ink, 0);
    circle(80, -32, 10, K.ink, 0); circle(83, -36, 3.5, '#fff', 0);
    rr(-44, -104, 88, 16, 8); ctx.fillStyle = K.ink; ctx.fill();
    ctx.beginPath(); ctx.arc(-30, -20, 64, Math.PI * 1.08, Math.PI * 1.45); ctx.lineWidth = 11; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke();
  });
}
function chip(x, y, s, label, val, col) {
  if (s <= 0) return;
  withT(x, y, s, () => { const w = Math.max(tw(label, 26), tw(val, 40)) + 56; rr(-w / 2, -54, w, 108, 26); fillStroke('#fff', 6, K.ink); rr(-w / 2, -54, w, 40, [26, 26, 0, 0]); ctx.fillStyle = col; ctx.fill(); rr(-w / 2, -54, w, 108, 26); ctx.lineWidth = 6; ctx.strokeStyle = K.ink; ctx.stroke(); txt(label, 0, -33, 26, '#fff'); txt(val, 0, 22, 40, K.ink); });
}
function coinFly(x0, y0, x1, y1, u, r = 26) { if (u <= 0 || u >= 1) return; coin2(lerp(x0, x1, u), lerp(y0, y1, u) - 4 * 220 * u * (1 - u), r, u * 9); }

