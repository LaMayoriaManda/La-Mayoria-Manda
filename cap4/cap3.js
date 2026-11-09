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
  withT(540, 790, pop(lt, 1.9) * (1 - seg(lt, 4.0, 4.25)), () => { rr(-280, -52, 560, 104, 52); fillStroke(K.gold, 7, K.ink); txt('$400', -190, 2, 38, '#9a7a20'); ctx.beginPath(); ctx.moveTo(-236, 4); ctx.lineTo(-144, 0); ctx.lineWidth = 6; ctx.strokeStyle = K.red; ctx.stroke(); txt('AHORA $300', 64, 2, 50, K.ink); }, -.03);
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
  if (lt > 4.3) { stamp(540, 790, pop(lt, 4.3), '¡10 VENDIDOS!', '#2f9e5a', -.06); withT(540, 935, pop(lt, 4.5), () => txt('+$3.000', 0, 0, 110, K.green, 'center', { stroke: 18, strokeColor: K.ink })); }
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
  priceTag(840, 700, pop(lt, 4.5) * (1 - seg(lt, 6.95, 7.15)), 'ARREGLO', '$600', K.red);
  const px = lerp(-260, 190, eOut(seg(lt, 6.0, 6.6)));
  if (lt > 6.0) { piggy(px, 1020, .72); if (lt > 6.2) chip(px, 800, pop(lt, 6.2), 'AHORRO', money(saveAt(t)), K.purple); }
  for (let i = 0; i < 6; i++) coinFly(190, 940, 840, 720, seg(lt, 6.3 + i * .12, 6.8 + i * .12));
  if (lt > 7.2) stamp(540, 650, pop(lt, 7.2), '¡PAGADO CON TU AHORRO!', '#2f9e5a', -.05);
}
function sparkle2(x, y, r) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * .22 : r, a = i * Math.PI / 4; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
const SCENES = { save: scSave, bf: scBF, broken: scBroken };
function drawScene(dv, t) { SCENES[dv.d.f](dv.lt, t); sceneTag(dv.d.tag); }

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
    const sv = saveAt(t), hs = t > SAVE[1][0] && t < SAVE[1][0] + 1.2, cs = pop(t, SAVE[0][0], .4) * (hs ? 1 + .12 * Math.sin(Math.PI * seg(t - SAVE[1][0], 0, .5)) : 1);
    withT(222, 214, cs, () => { rr(-102, -38, 204, 76, 38); fillStroke('#fff', 6, hs ? K.red : K.ink); withT(-62, 4, .25, () => piggy(0, 0, 1)); txt(money(sv), 30, 2, 36, hs ? K.red : K.purple); });
  }
  const p = clamp(Math.log10(v / 100) / 4);
  rr(360, 278, 300, 18, 9); fillStroke('rgba(20,30,46,.8)', 5, K.ink); rr(364, 282, Math.max(10, 292 * p), 10, 5); ctx.fillStyle = K.green; ctx.fill();
  txt('META $1M', 672, 288, 22, K.gold, 'left', { stroke: 7, strokeColor: K.ink });
  const cap = 'TU CAMINO AL MILLÓN · CAP. 3', cw = tw(cap, 26) + 44;
  rr(540 - cw / 2, 316, cw, 48, 24); fillStroke('#fff', 5, K.ink); txt(cap, 540, 341, 26, K.ink);
  ctx.restore();
  // vote reminder (pulses)
  const vb = 'VOTA AL FINAL EN LOS COMENTARIOS', vw = tw(vb, 24) + 70, pul = 1 + .04 * Math.sin(t * 5);
  withT(540, 392 + (1 - k) * -300, pul, () => { rr(-vw / 2, -22, vw, 44, 22); fillStroke(K.red, 5, K.ink); rr(-vw / 2 + 14, -12, 26, 24, 4); fillStroke('#fff', 3, K.ink); ctx.beginPath(); ctx.moveTo(-vw / 2 + 19, 0); ctx.lineTo(-vw / 2 + 26, 7); ctx.lineTo(-vw / 2 + 36, -6); ctx.lineWidth = 4; ctx.strokeStyle = K.green; ctx.stroke(); txt(vb, 18, 2, 24, '#fff'); });
}
function deltaFloat(t) {
  for (const [t0, lab, col, show] of DELTAS) { if (show === false || t < t0 || t > t0 + 1.5) continue; const u = seg(t, t0, t0 + 1.5); ctx.globalAlpha = 1 - seg(u, .65, 1); withT(540, 562 - eOut(seg(u, 0, .4)) * 22, 1 + .2 * (1 - seg(u, 0, .2)), () => txt(lab, 0, 0, 64, col, 'center', { stroke: 14, strokeColor: K.ink })); ctx.globalAlpha = 1; }
}
// captions: centred left of the YouTube buttons, above the title area
const CAP_X = 478, CAP_Y = 1215, CAP_W = 690;
function drawCaption(c, T, act) {
  const words = c.text.split(' '), size = 52;
  const sp = tw(' ', size) + 12, ws = words.map(w => tw(w, size));
  const lines = [[]]; let lw = 0;
  words.forEach((w, i) => { if (lw + ws[i] > CAP_W && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(i); lw += ws[i] + sp; });
  withT(CAP_X, CAP_Y, pop(T, c.t0 - .05, .2), () => {
    lines.forEach((ln, li) => {
      const total = ln.reduce((a, i) => a + ws[i], 0) + sp * (ln.length - 1);
      let x = -total / 2; const y = (li - (lines.length - 1) / 2) * 72;
      rr(-total / 2 - 24, y - 38, total + 48, 76, 16); fillStroke('#ffffff', 6, K.ink);
      for (const i of ln) { if (i === act) { rr(x - 7, y - 29, ws[i] + 14, 58, 11); ctx.fillStyle = K.gold; ctx.fill(); } txt(words[i], x + ws[i] / 2, y + 2, size, K.ink); x += ws[i] + sp; }
    });
  });
}
function captionsStory(t) {
  const c = CAPS.find(c => t >= c[0] && t < c[1] + .12); if (!c) return;
  const words = c[2].split(' '), lens = words.map(w => w.length + 2), tot = lens.reduce((a, b) => a + b, 0);
  let acc = 0, act = 0; words.forEach((w, i) => { if (t >= c[0] + (c[1] - c[0]) * acc / tot) act = i; acc += lens[i]; });
  drawCaption({ text: c[2], t0: c[0] }, t, act);
}

// ----- overlays -----
function overlays(t) {
  // vote result
  if (t > .4 && t < 4.2) {
    const s = pop(t, .4, .4) * (1 - seg(t, 3.9, 4.2));
    panel(540, 690, 700, 330, s, () => {
      txt('RESULTADO DE TU VOTO', 0, -124, 30, '#556');
      const V = [['A', 0, K.blue], ['B', 1, K.pink], ['C', 0, K.orange], ['D', 5, K.purple]];
      V.forEach(([L, n, col], i) => {
        const y = -64 + i * 52, w = 360 * (n / 5) * eOut(seg(t, .7 + i * .1, 1.4 + i * .1));
        circle(-270, y, 20, col, 4); txt(L, -270, y + 1, 24, '#fff');
        rr(-230, y - 16, 380, 32, 16); ctx.fillStyle = '#eee'; ctx.fill(); if (w > 2) { rr(-230, y - 16, Math.max(32, w), 32, 16); ctx.fillStyle = col; ctx.fill(); }
        txt(String(n), 190, y + 1, 28, K.ink, 'left');
      });
      if (t > 1.1) withT(150, 150, pop(t, 1.1), () => { rr(-150, -30, 300, 60, 30); fillStroke(K.purple, 5, K.ink); txt('¡GANÓ LA D!', 0, 2, 32, '#fff'); });
    }, -.02, K.purple);
  }
  // surprise card on the board: BLACK FRIDAY
  if (t > 14.1 && t < 16.9) {
    const f = seg(t, 15.0, 15.6), sx = Math.abs(Math.cos(Math.PI * f)), front = f > .5, s = pop(t, 14.1) * (1 - seg(t, 16.6, 16.9));
    withT(540, 760, s, () => {
      ctx.scale(Math.max(.02, sx), 1);
      ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(-200, -250, 420, 520, 30); ctx.fill();
      rr(-210, -260, 420, 520, 30); fillStroke(front ? K.paper : K.purple, 8, K.ink);
      if (!front) txt('?', 0, 0, 220, '#fff', 'center', { stroke: 16, strokeColor: K.ink });
      else {
        txt('CARTA SORPRESA', 0, -214, 30, '#889');
        rr(-170, -176, 340, 190, 24); fillStroke('#14111b', 7, K.ink); txt('BLACK', 0, -122, 70, '#fff'); txt('FRIDAY', 0, -46, 70, K.gold);
        withT(172, -236, 1, () => { circle(0, 0, 42, K.red, 6); txt('%', 0, 3, 48, '#fff'); }, .2);
        txt('¡TODO EN', 0, 76, 46, K.ink); txt('OFERTA!', 0, 128, 52, K.pink, 'center', { stroke: 10, strokeColor: K.ink });
        rr(-130, 182, 260, 56, 28); fillStroke(K.green, 5, K.ink); txt('VENTAS ↑↑', 0, 211, 32, '#fff');
      }
    }, -.04);
  }
  // month end
  if (t > 31.7 && t < 35.5) {
    const s = pop(t, 32.0) * (1 - seg(t, 35.1, 35.5));
    burst(540, 680, s, -.06, '¡$3.900!', 110, K.green, '#fff', 5); confetti(t, 32.0, 120, 6, [K.gold, K.pink, K.green, '#fff', K.blue]);
    withT(540, 880, pop(t, 32.6) * (1 - seg(t, 35.1, 35.5)), () => { const a = 'NEGOCIO $3.000', b = 'AHORRO $900', wa = tw(a, 34) + 40, wb = tw(b, 34) + 40, g = 20, x0 = -(wa + wb + g) / 2;
      rr(x0, -32, wa, 64, 32); fillStroke(K.orange, 6, K.ink); txt(a, x0 + wa / 2, 2, 34, '#fff'); rr(x0 + wa + g, -32, wb, 64, 32); fillStroke(K.purple, 6, K.ink); txt(b, x0 + wa + g + wb / 2, 2, 34, '#fff'); });
  }
  // option cards
  const act = optAct(t);
  if (act >= 0) {
    const b = BR3[act], t0 = OPT_T[act];
    panel(540, 600, 820, 240, pop(t, t0, .3), () => {
      circle(-290, 0, 88, b.col + '33', 0); withT(-290, 0, 1.05, () => optIcon(act));
      circle(-170, -62, 32, b.col, 6); txt(b.L, -170, -60, 42, '#fff', 'center', { stroke: 8, strokeColor: K.ink });
      txt(b.name, -124, -60, 44, K.ink, 'left');
      txt(b.l1, -170, 10, 34, '#445', 'left', { weight: 800 }); txt(b.l2, -170, 58, 34, '#445', 'left', { weight: 800 });
    }, -.015, b.col);
  }
  // end screen
  if (t > 48.3) {
    burst(540, 600, pop(t, 48.4), -.04, '¿QUÉ HACES?', 74, K.pink, K.gold, 9);
    const st = eOut(seg(t, 49.2, 49.5)); if (st > 0) { ctx.globalAlpha = st; rr(110, 770, 860, 250, 34); fillStroke('rgba(22,32,46,.85)', 6, K.ink); ctx.globalAlpha = 1; }
    BR3.forEach((b, i) => {
      const s = pop(t, 49.3 + i * .15); if (s <= 0) return;
      const bt = LETTER_T[i], bump = t > bt && t < bt + .5 ? Math.sin(Math.PI * (t - bt) / .5) * .22 : 0;
      withT(220 + i * 213, 870, s * (1 + bump), () => { circle(5, 7, 66, 'rgba(0,0,0,.3)', 0); circle(0, 0, 66, b.col, 8); txt(b.L, 0, 5, 88, '#fff', 'center', { stroke: 12, strokeColor: K.ink }); txt(b.short, 0, 100, 26, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); });
    });
  }
}

// ----- main draw -----
function buildScenes() { BG.shop = buildRoom('#2e2a3e', 'rgba(255,255,255,.04)'); BG.home = buildRoom('#ffe9c7', 'rgba(255,200,140,.25)'); }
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
  let act = 0; c.wt.forEach((w, i) => { if (T >= w - .03) act = i; });
  drawCaption(c, T, act);
}
function drawOut(T) { CUR_T = T; draw(toStory(T)); }
const SCN_STORY = [[0, 5.1], [5.1, 13.6], [13.6, 16.8], [16.8, 22.3], [22.3, 31.3], [31.3, 35.9], [35.9, 48.3], [48.3, END]];
let SCN_OUT = SCN_STORY.map(([a, b]) => ({ a: Math.round(toOut(a) * 30) / 30, b: Math.round(toOut(b) * 30) / 30 }));
window.ready = (async () => { for (const w of ['900', '800', '700']) await document.fonts.load(`${w} 40px Inter`); BG.world = buildWorld(); buildScenes(); return true; })();
