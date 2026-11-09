// ===== "Tu camino al millón" — Capítulo 2: Reventa =====
// Safe zone for YouTube Shorts on tall phones: x 100–980 (top), x 100–857 below y 960, nothing important below y 1340.

// ----- world -----
const OLD = [ // chapter 1 path (already visited)
  { x: 540, y: 1500, t: 'start' }, { x: 770, y: 1270, t: 'lemon' }, { x: 560, y: 1060, t: 'plus', v: '+$120' },
  { x: 320, y: 860, t: 'card' }, { x: 540, y: 660, t: 'minus', v: '-$40' }, { x: 770, y: 470, t: 'plus', v: '+$430' },
];
const F1 = [540, 250];
const BR1 = [{ L: 'A', col: K.blue, p: [150, 20] }, { L: 'B', col: K.pink, p: [400, -50] }, { L: 'C', col: K.orange, p: [680, -50] }, { L: 'D', col: K.purple, p: [930, 20] }];
const TILES = [
  { x: 680, y: -50, t: 'C' }, { x: 720, y: -300, t: 'shop' }, { x: 500, y: -520, t: 'plus', v: '+$1.000' },
  { x: 300, y: -740, t: 'card' }, { x: 520, y: -950, t: 'minus', v: '-$400' }, { x: 740, y: -1160, t: 'month' }, { x: 540, y: -1380, t: 'fork' },
];
const BR2 = [
  { L: 'A', name: 'TIENDA FÍSICA', short: 'TIENDA', col: K.blue, pts: [[540, -1380], [190, -1600], [150, -1840]], l1: 'Más clientes…', l2: 'pero pagas alquiler' },
  { L: 'B', name: 'UN AYUDANTE', short: 'AYUDANTE', col: K.pink, pts: [[540, -1380], [420, -1680], [400, -1920]], l1: 'Vendes el doble…', l2: 'pero pagas un sueldo' },
  { L: 'C', name: 'EDICIÓN LIMITADA', short: 'EDICIÓN', col: K.orange, pts: [[540, -1380], [660, -1680], [680, -1920]], l1: 'Todo a un solo par:', l2: '¿vale 10 mil… o nada?' },
  { L: 'D', name: 'AHORRAR LA MITAD', short: 'AHORRO', col: K.purple, pts: [[540, -1380], [890, -1600], [930, -1840]], l1: 'Lento…', l2: 'pero seguro' },
];
const TROPHY = [540, -2900];

// ----- story timeline (story seconds; re-timed to the narrator later) -----
const HOPS = [[2.9, 'F1', 0], [6.9, 0, 1], [13.8, 1, 2], [20.2, 2, 3], [31.2, 3, 4], [37.0, 4, 5], [41.8, 5, 6]];
const MONEY = [[0, 1000], [12.4, 400], [18.5, 1400], [27.9, 200], [29.8, 3400], [35.4, 3000]];
const DELTAS = [[12.4, '-$600', K.red], [18.5, '+$1.000', K.green], [27.9, '-$1.200', K.red], [29.8, '+$3.200', K.green], [35.4, '-$400', K.red]];
const CAM = [
  [0, 560, 220, 1], [2.6, 560, 220, 1], [3.6, 680, -40, 1], [6.8, 680, -40, 1], [7.4, 720, -290, 1],
  [13.8, 720, -290, 1], [14.3, 510, -510, 1], [20.2, 510, -510, 1], [20.7, 310, -730, 1],
  [31.2, 310, -730, 1], [31.7, 520, -940, 1], [37.0, 520, -940, 1], [37.5, 720, -1130, 1],
  [41.8, 720, -1130, 1], [42.3, 540, -1360, 1], [43.4, 540, -1580, .86], [99, 540, -1580, .86],
];
const DIVES = [
  { p: () => [TILES[1].x, TILES[1].y], a: 7.5, b: 7.95, c: 13.4, d: 13.8, f: 'shop', tag: 'CASILLA 1 · TIENDA' },
  { p: () => [TILES[2].x, TILES[2].y], a: 14.4, b: 14.85, c: 19.8, d: 20.2, f: 'sell', tag: 'CASILLA 2 · VENTA ONLINE' },
  { p: () => [TILES[3].x, TILES[3].y], a: 22.4, b: 22.85, c: 30.8, d: 31.2, f: 'hype', tag: 'CARTA · ¡SE PUSO DE MODA!' },
  { p: () => [TILES[4].x, TILES[4].y], a: 31.8, b: 32.25, c: 36.6, d: 37.0, f: 'fake', tag: 'CASILLA 4 · PAR FALSO' },
];
const optAct = t => t >= 44.4 && t < 47.0 ? 0 : t >= 47.0 && t < 49.5 ? 1 : t >= 49.5 && t < 52.0 ? 2 : t >= 52.0 && t < 54.6 ? 3 : -1;
const CAPS = [ // estimated; replaced by narrator timing
  [0.3, 1.8, 'Ganó la C: reventa.'], [1.9, 4.2, 'Tienes mil dólares… y vas a vender zapatillas.'], [4.4, 6.6, 'Y al final, decides tú otra vez.'],
  [8.2, 9.8, 'Primera casilla:'], [9.8, 12.8, 'compras cuatro pares en oferta, a 150 cada uno.'],
  [15.0, 17.2, 'Los publicas a 250…'], [17.2, 19.4, 'y se venden en dos días.'],
  [20.8, 22.4, 'Carta sorpresa:'], [22.4, 24.0, '¡un famoso sale con ese modelo!'], [24.0, 25.6, 'Ahora todos lo quieren.'],
  [25.8, 27.8, 'Compras ocho pares más a 150…'], [27.8, 30.4, 'y los vendes a 400.'],
  [32.4, 34.2, 'Pero un par era falso…'], [34.2, 36.4, 'y tienes que devolver 400.'],
  [37.6, 39.8, 'Cierras el mes con tres mil dólares.'], [39.8, 41.4, '¡El triple!'],
  [43.4, 44.4, 'Nuevo cruce.'], [44.6, 46.9, 'Camino A: abres una tienda física.'], [47.0, 49.4, 'Camino B: contratas a un ayudante.'],
  [49.5, 51.9, 'Camino C: todo a un par de edición limitada.'], [52.0, 54.4, 'Camino D: guardas la mitad.'],
  [54.8, 56.2, '¿Qué haces?'], [56.3, 58.2, 'Comenta A, B, C o D.'],
];
const END = 60.0;
let LETTER_T = [56.3, 56.8, 57.3, 57.8]; // end-screen buttons bump when the narrator says each letter

function camAt(t) { let i = 0; while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++; const a = CAM[i], b = CAM[i + 1], k = eInOut(seg(t, a[0], b[0])); return [lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k)]; }
const tileXY = i => i === 'F1' ? F1 : [TILES[i].x, TILES[i].y];
function pawnAt(t) {
  let pos = F1, lift = 0, sq = 1;
  for (const [t0, a, b] of HOPS) {
    if (t < t0) break;
    const A = tileXY(a), B = tileXY(b), u = seg(t, t0, t0 + .5);
    pos = [lerp(A[0], B[0], u), lerp(A[1], B[1], u)]; lift = 4 * 130 * u * (1 - u);
    if (t > t0 + .5 && t < t0 + .7) sq = 1 - .15 * Math.sin(Math.PI * seg(t, t0 + .5, t0 + .7));
    if (u < 1) sq = 1 + .08 * Math.sin(Math.PI * u);
  }
  return { pos, lift, sq };
}
const moneyAt = t => { let v = MONEY[0][1]; for (let i = 1; i < MONEY.length; i++) if (t >= MONEY[i][0]) v = lerp(MONEY[i - 1][1], MONEY[i][1], eOut(seg(t, MONEY[i][0], MONEY[i][0] + .6))); return v; };
const lastDelta = t => { let d = null; for (const m of DELTAS) if (t >= m[0]) d = m; return d; };
function diveAt(t) { for (const d of DIVES) if (t >= d.a && t < d.d) return { d, k: t < d.c ? eInOut(seg(t, d.a, d.b)) : 1 - eInOut(seg(t, d.c, d.d)), lt: t - d.a }; return null; }

// ----- world canvas -----
const BG = {};
const WX0 = -700, WY0 = -3600, WW = 2500, WH = 5500;
function pathPts() {
  const P = [], seg2 = (a, b) => { for (let k = 0; k <= 10; k++) P.push([lerp(a[0], b[0], k / 10), lerp(a[1], b[1], k / 10)]); };
  for (let i = 0; i < OLD.length - 1; i++) seg2([OLD[i].x, OLD[i].y], [OLD[i + 1].x, OLD[i + 1].y]);
  seg2([OLD[5].x, OLD[5].y], F1); for (const b of BR1) seg2(F1, b.p);
  for (let i = 0; i < TILES.length - 1; i++) seg2([TILES[i].x, TILES[i].y], [TILES[i + 1].x, TILES[i + 1].y]);
  for (const b of BR2) { seg2(b.pts[0], b.pts[1]); seg2(b.pts[1], b.pts[2]); }
  for (let k = 0; k <= 20; k++) P.push([lerp(540, TROPHY[0], k / 20), lerp(-1900, TROPHY[1], k / 20)]);
  return P;
}
function buildWorld() {
  const P = pathPts();
  return onCanvas(off(WW, WH), () => {
    ctx.translate(-WX0, -WY0);
    const g = ctx.createLinearGradient(0, WY0, 0, WY0 + WH); g.addColorStop(0, '#c4f2ab'); g.addColorStop(1, '#86d16f');
    ctx.fillStyle = g; ctx.fillRect(WX0, WY0, WW, WH);
    const r = rng(23);
    for (let i = 0; i < 90; i++) { ctx.fillStyle = r() < .5 ? 'rgba(60,140,60,.12)' : 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.ellipse(WX0 + r() * WW, WY0 + r() * WH, 60 + r() * 140, 30 + r() * 60, 0, 0, 7); ctx.fill(); }
    ctx.beginPath(); ctx.ellipse(110, 600, 150, 80, -.2, 0, 7); fillStroke('#6cc6f0', 6, K.ink);
    ctx.beginPath(); ctx.ellipse(930, -700, 130, 70, .2, 0, 7); fillStroke('#6cc6f0', 6, K.ink);
    const deco = [];
    for (let i = 0; i < 560; i++) { const x = WX0 + r() * WW, y = WY0 + 200 + r() * (WH - 300); if (P.some(p => Math.hypot(p[0] - x, p[1] - y) < 190) || Math.hypot(x - 110, y - 600) < 200 || Math.hypot(x - 930, y + 700) < 180) continue; deco.push([x, y, r()]); }
    deco.sort((a, b) => a[1] - b[1]);
    for (const [x, y, q] of deco) {
      if (q < .38) tree(x, y, .8 + q, ['#4fb35a', '#3fa35a', '#5cc06a'][Math.floor(q * 8) % 3]);
      else if (q < .62) { circle(x, y - 14, 22, '#5cbf5a', 4); circle(x + 20, y - 8, 16, '#5cbf5a', 4); }
      else if (q < .85) { for (let k = 0; k < 3; k++) circle(x + k * 16 - 16, y - (k % 2) * 10, 7, ['#ff7aa8', '#ffd23f', '#ffffff'][k], 2.5); }
      else { ctx.beginPath(); ctx.ellipse(x, y, 26, 16, 0, 0, 7); fillStroke('#b8b8c4', 4, K.ink); }
    }
    for (const [x, y, s] of [[300, -2830, 1.4], [800, -2810, 1.5], [540, -2730, 1.8]]) for (const [dx, dy, rad] of [[-60, 0, 50], [0, -24, 64], [60, 0, 50]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, rad * s, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); }
  });
}
function check(x, y) { circle(x, y, 26, K.green, 6); ctx.beginPath(); ctx.moveTo(x - 12, y); ctx.lineTo(x - 2, y + 10); ctx.lineTo(x + 14, y - 10); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.stroke(); }
function oldTile(T) {
  const { x, y } = T;
  if (T.t === 'start') { tileBlock(x, y, '#ffffff', '#c9c9d4'); txt('SALIDA', x, y - 22, 34, K.ink); txt('$100', x, y + 22, 36, '#2f9e5a'); }
  if (T.t === 'lemon') { tileBlock(x, y, '#ffe066', '#d1b13c'); lemon(x - 34, y - 14, 1.0); lemon(x + 36, y - 6, .85); txt('LIMONADA', x, y + 46, 26, K.ink); }
  if (T.t === 'plus') { tileBlock(x, y, '#5fd38a', '#2f9e5a'); txt(T.v, x, y, T.v.length > 6 ? 38 : 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
  if (T.t === 'minus') { tileBlock(x, y, '#ff7676', '#c94444'); txt(T.v, x, y, 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
  if (T.t === 'card') { tileBlock(x, y, K.gold, '#c9a12a'); rr(x - 34, y - 46, 68, 92, 10); fillStroke(K.purple, 6, K.ink); txt('?', x, y + 2, 64, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); }
}
function drawWorld(t) {
  ctx.drawImage(BG.world, WX0, WY0);
  ctx.setLineDash([4, 40]); ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(255,255,255,.7)';
  for (const b of BR2) { ctx.beginPath(); ctx.moveTo(b.pts[2][0], b.pts[2][1]); ctx.quadraticCurveTo((b.pts[2][0] + TROPHY[0]) / 2, -2300, TROPHY[0], TROPHY[1] + 80); ctx.stroke(); }
  ctx.setLineDash([]);
  trophy(TROPHY[0], TROPHY[1], 1, t);
  // chapter 1 path + first fork
  for (let i = 0; i < OLD.length - 1; i++) road([OLD[i].x, OLD[i].y], [OLD[i + 1].x, OLD[i + 1].y]);
  road([OLD[5].x, OLD[5].y], F1);
  for (const b of BR1) road(F1, b.p, 80, b.L === 'C' ? '#f4e6c8' : '#d9d2bf', b.L === 'C' && t < 4 ? K.orange + '88' : null);
  for (const T of OLD) { oldTile(T); check(T.x + 82, T.y - 58); }
  tileBlock(F1[0], F1[1], '#2b2b4a', '#16162a', 230, 160); starPath(F1[0], F1[1] - 14, 34); fillStroke(K.gold, 5, K.ink); txt('CRUCE 1', F1[0], F1[1] + 42, 28, '#fff');
  for (const b of BR1) {
    const [x, y] = b.p, win = b.L === 'C';
    if (win) continue;
    ctx.globalAlpha = .55; tileBlock(x, y, '#b9b9c6', '#8a8a99'); circle(x - 46, y - 8, 40, '#fff', 6); txt(b.L, x - 46, y - 6, 58, '#8a8a99'); withT(40, -4, 1, () => {}); ctx.globalAlpha = 1;
    ctx.beginPath(); ctx.moveTo(x - 50, y - 50); ctx.lineTo(x + 50, y + 50); ctx.moveTo(x + 50, y - 50); ctx.lineTo(x - 50, y + 50); ctx.lineWidth = 16; ctx.strokeStyle = K.ink; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = K.red; ctx.stroke();
  }
  // chapter 2 path
  const act = optAct(t);
  for (let i = 0; i < 4; i++) { const b = BR2[i]; road(b.pts[0], b.pts[1], 80, '#f4e6c8', act === i ? b.col + '88' : null); road(b.pts[1], b.pts[2], 70, '#efe2c4'); }
  for (let i = 0; i < TILES.length - 1; i++) road([TILES[i].x, TILES[i].y], [TILES[i + 1].x, TILES[i + 1].y]);
  for (let i = 0; i < 4; i++) {
    const b = BR2[i], [x, y] = b.pts[1], on = act === i, s = on ? 1 + .08 * Math.sin(t * 8) : 1;
    withT(x, y, s, () => { tileBlock(0, 0, b.col, '#00000055'); circle(-46, -8, 40, '#fff', 6); txt(b.L, -46, -6, 58, K.ink); withT(40, -4, .62, () => optIcon(i)); });
    const [x2, y2] = b.pts[2]; tileBlock(x2, y2, '#ffffff', '#c9c9d4', 160, 120); txt('?', x2, y2, 70, '#b0b0c0');
  }
  const visited = i => HOPS.some(h => h[2] === i && t > h[0] + 1.2) && i < 6;
  for (let i = 0; i < TILES.length; i++) {
    const T = TILES[i], x = T.x, y = T.y;
    if (T.t === 'C') { withT(x, y, 1 + (t < 4 ? .06 * Math.sin(t * 8) : 0), () => { tileBlock(0, 0, K.orange, '#00000055'); circle(-46, -8, 40, '#fff', 6); txt('C', -46, -6, 58, K.ink); withT(40, -4, .62, () => icon('C')); }); }
    if (T.t === 'shop') { tileBlock(x, y, '#ffb35c', '#c97a1a'); shoeBox(x, y - 14, .9); txt('TIENDA', x, y + 46, 26, K.ink); }
    if (T.t === 'plus' || T.t === 'minus' || T.t === 'card') oldTile(T);
    if (T.t === 'month') { tileBlock(x, y, '#5fd38a', '#2f9e5a'); txt('FIN DE MES', x, y - 22, 28, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); txt('$3.000', x, y + 22, 40, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
    if (T.t === 'fork') { tileBlock(x, y, '#2b2b4a', '#16162a', 230, 160); starPath(x, y - 14, 34); fillStroke(K.gold, 5, K.ink); txt('CRUCE 2', x, y + 42, 28, '#fff'); }
    if (visited(i) && i > 0) check(x + 82, y - 58);
  }
  if (t > 20.7 && t < 22.5) withT(TILES[3].x + 20, TILES[3].y - 240, pop(t, 21.4) * (1 - seg(t, 22.3, 22.5)), () => { starPath(0, 0, 60); fillStroke(K.gold, 7, K.ink); });
  const P = pawnAt(t);
  pawn(P.pos[0], P.pos[1] - P.lift, 1, P.sq, t > 21.3 && t < 22.5 ? 'wow' : 'smile', t);
}
function optIcon(i) {
  if (i === 0) { rr(-60, -40, 120, 90, 6); fillStroke('#fff', 6, K.ink); ctx.beginPath(); ctx.moveTo(-70, -40); ctx.lineTo(70, -40); ctx.lineTo(60, -70); ctx.lineTo(-60, -70); ctx.closePath(); fillStroke(K.blue, 6, K.ink); rr(-20, 0, 40, 50, 4); fillStroke('#c98b4f', 5, K.ink); rr(-52, -26, 26, 22, 3); fillStroke('#bfe3ff', 4, K.ink); rr(26, -26, 26, 22, 3); fillStroke('#bfe3ff', 4, K.ink); }
  if (i === 1) { pawnChar(-30, 60, .42, { c: 'you', face: 'happy', shadow: false, t: 1 }); pawnChar(34, 60, .42, { c: 'blue', face: 'smile', shadow: false, t: 1 }); }
  if (i === 2) { withT(0, 0, 1, () => icon('C')); starPath(46, -40, 22); fillStroke(K.gold, 5, K.ink); }
  if (i === 3) { rr(-50, -60, 100, 120, 26); fillStroke('rgba(220,240,255,.7)', 6, K.ink); ctx.save(); rr(-50, -60, 100, 120, 26); ctx.clip(); ctx.fillStyle = K.gold; ctx.fillRect(-50, 0, 100, 60); ctx.restore(); rr(-50, -60, 100, 120, 26); ctx.lineWidth = 6; ctx.strokeStyle = K.ink; ctx.stroke(); txt('½', 0, -24, 40, K.ink); }
}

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
function scShop(lt, t) {
  ctx.drawImage(BG.shop, 0, 0); shelfWall();
  withT(300, 660, pop(lt, .35), () => { rr(-170, -70, 340, 140, 18); fillStroke(K.red, 8, K.ink); txt('OFERTA', 0, -24, 46, '#fff'); txt('-40%', 0, 32, 54, K.gold, 'center', { stroke: 10, strokeColor: K.ink }); }, -.08);
  priceTag(740, 700, pop(lt, .7), 'CADA PAR', '$150', '#2f9e5a', '$250');
  pawnChar(330, 1180, 1.55, { pose: lt > 3.6 ? 'up' : 'idle', face: 'happy', t, shadow: false });
  rr(90, 1080, 760, 60, 12); fillStroke('#c98b4f', 7, K.ink); rr(110, 1140, 720, 200, 10); fillStroke('#a8693a', 7, K.ink);
  for (let i = 0; i < 4; i++) { const s = pop(lt, 1.6 + i * .45); if (s > 0) withT(560 + (i % 2) * 150, 1050 - Math.floor(i / 2) * 82, s, () => shoeBox(0, 0, 1)); }
  if (lt > 3.8) stamp(470, 900, pop(lt, 3.8), '4 PARES = -$600', K.red, -.06);
}
function scSell(lt, t) {
  ctx.drawImage(BG.home, 0, 0);
  phoneUI(470, 905, .92, () => {
    ctx.fillStyle = K.orange; ctx.fillRect(-218, -398, 436, 90); txt('MERCADO ONLINE', 0, -350, 30, '#fff');
    rr(-190, -280, 380, 300, 22); fillStroke('#fff', 4, '#d9dce6'); sneaker(0, -160, .95);
    txt('Zapatillas · talla 42', 0, -50, 28, K.ink, 'center', { weight: 800 }); txt('$250', 0, -6, 52, '#2f9e5a');
    for (let i = 0; i < 4; i++) { const s = pop(lt, 2.7 + i * .35); if (s <= 0) continue; withT(0, 64 + i * 66, s, () => { rr(-190, -28, 380, 56, 20); fillStroke('#fff', 4, K.ink); circle(-160, 0, 18, K.green, 0); txt('✓', -160, 2, 24, '#fff'); txt('¡Vendido!  +$250', 20, 2, 28, K.ink); }); }
  });
  for (let i = 0; i < 3; i++) { const s = pop(lt, 2.2 + i * .4); if (s > 0) withT(160 + i * 10, 1280 - i * 70, s * .8, () => { rr(-70, -40, 140, 80, 6); fillStroke('#d9a066', 5, K.ink); rr(-70, -12, 140, 16, 2); fillStroke('#c48a4f', 3, K.ink); }); }
  pawnChar(780, 1300, 1.25, { pose: lt > 3.9 ? 'up' : 'idle', face: 'happy', t, shadow: false });
}
function scHype(lt, t) {
  // part 1: the famous person wears the model -> demand explodes
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1b1440'); g.addColorStop(1, '#3a1f6b'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (const [x0, col, ph] of [[220, '255,79,139', 0], [860, '79,140,255', 2]]) { const a = Math.sin(t * .8 + ph) * .3; ctx.save(); ctx.translate(x0, 380); ctx.rotate(a); const gg = ctx.createLinearGradient(0, 0, 0, 900); gg.addColorStop(0, `rgba(${col},.35)`); gg.addColorStop(1, `rgba(${col},0)`); ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.lineTo(180, 900); ctx.lineTo(-180, 900); ctx.closePath(); ctx.fillStyle = gg; ctx.fill(); ctx.restore(); }
  const p2 = lt > 4.6;
  if (!p2) {
    rr(240, 960, 600, 60, 16); fillStroke('#5a3f8a', 7, K.ink);
    pawnChar(540, 960, 1.55, { c: 'yellow', face: 'happy', t, shadow: false, pose: 'up', item: () => { ctx.beginPath(); ctx.arc(0, -96, 30, .2, Math.PI - .2); ctx.lineWidth = 6; ctx.strokeStyle = K.gold; ctx.stroke(); } });
    withT(540, 960 - 1.55 * 160, 1.55, () => { rr(-40, -12, 34, 18, 6); fillStroke('#111', 4, K.ink); rr(6, -12, 34, 18, 6); fillStroke('#111', 4, K.ink); });
    sneaker(470, 935, .45 * pop(lt, .6)); sneaker(610, 935, .45 * pop(lt, .7));
    const crowd = ['blue', 'green', 'purple', 'teal', 'orange', 'blue', 'green'];
    crowd.forEach((c, i) => pawnChar(140 + i * 110, 1250 + (i % 2) * 20, .95, { c, face: 'wow', t: t + i, shadow: false, pose: Math.sin(t * 7 + i) > 0 ? 'up' : 'idle' }));
    for (let i = 0; i < 9; i++) { const ph = (t * 1.7 + i * .37) % 1; if (ph < .25) sparkle2(150 + (i * 97) % 720, 1060 + (i * 53) % 120, 26 * (1 - ph * 4)); }
    burst(540, 640, pop(lt, 2.6), -.05, '¡TODOS LO QUIEREN!', 54, K.pink, '#fff', 4);
    priceTag(810, 800, pop(lt, 3.4), 'AHORA VALE', '$400', '#2f9e5a', '$250');
  } else {
    // part 2: buy 8 more, sell them all
    const l2 = lt - 4.6;
    ctx.drawImage(BG.shop, 0, 0); shelfWall();
    rr(90, 1080, 760, 60, 12); fillStroke('#c98b4f', 7, K.ink); rr(110, 1140, 720, 200, 10); fillStroke('#a8693a', 7, K.ink);
    for (let i = 0; i < 8; i++) { const s = pop(l2, .2 + i * .14); const gone = seg(l2, 2.6 + i * .15, 2.9 + i * .15); if (s > 0 && gone < 1) withT(200 + (i % 4) * 150 + gone * 600, 1050 - Math.floor(i / 4) * 82 - gone * 300, s * (1 - gone), () => shoeBox(0, 0, 1)); }
    pawnChar(150, 1180, 1.2, { pose: l2 > 2.6 ? 'up' : 'idle', face: 'happy', t, shadow: false });
    stamp(470, 700, l2 > .9 ? pop(l2, .9) * (1 - seg(l2, 2.3, 2.5)) : 0, '8 PARES = -$1.200', K.red, -.06);
    stamp(470, 700, l2 > 2.6 ? pop(l2, 2.6) : 0, 'VENDIDOS A $400', '#2f9e5a', -.06);
    if (l2 > 3.0) withT(470, 850, pop(l2, 3.0), () => txt('+$3.200', 0, 0, 110, K.green, 'center', { stroke: 18, strokeColor: K.ink }));
  }
}
function sparkle2(x, y, r) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * .22 : r, a = i * Math.PI / 4; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
function scFake(lt, t) {
  ctx.drawImage(BG.home, 0, 0);
  rr(80, 1120, 800, 50, 12); fillStroke('#a8693a', 7, K.ink);
  sneaker(470, 985, 2.0, K.orange, 0, false);
  const mg = eInOut(seg(lt, .5, 1.6));
  withT(lerp(800, 520, mg), lerp(640, 960, mg), 1, () => { ctx.beginPath(); ctx.arc(0, 0, 90, 0, 7); ctx.fillStyle = 'rgba(200,230,255,.35)'; ctx.fill(); ctx.lineWidth = 16; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#8a8a99'; ctx.stroke(); ctx.beginPath(); ctx.moveTo(64, 64); ctx.lineTo(140, 140); ctx.lineWidth = 26; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.lineWidth = 16; ctx.strokeStyle = '#6b4a2f'; ctx.stroke(); });
  stamp(430, 720, pop(lt, 1.8), 'FALSO', K.red, -.14);
  pawnChar(230, 1150, 1.15, { c: 'purple', face: 'sad', t, shadow: false, pose: 'idle' });
  pawnChar(720, 1150, 1.15, { face: 'sad', t: t + 1, shadow: false, pose: 'sad', sweat: true });
  for (let i = 0; i < 5; i++) { const u = seg(lt, 2.4 + i * .1, 3.2 + i * .1); if (u > 0 && u < 1) bills(lerp(700, 230, u), lerp(1030, 1010, u) - 4 * 140 * u * (1 - u), .6, 1); }
}
const SCENES = { shop: scShop, sell: scSell, hype: scHype, fake: scFake };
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
  const p = clamp(Math.log10(v / 100) / 4);
  rr(360, 278, 300, 18, 9); fillStroke('rgba(20,30,46,.8)', 5, K.ink); rr(364, 282, Math.max(10, 292 * p), 10, 5); ctx.fillStyle = K.green; ctx.fill();
  txt('META $1M', 672, 288, 22, K.gold, 'left', { stroke: 7, strokeColor: K.ink });
  const cap = 'TU CAMINO AL MILLÓN · CAP. 2', cw = tw(cap, 26) + 44;
  rr(540 - cw / 2, 316, cw, 48, 24); fillStroke('#fff', 5, K.ink); txt(cap, 540, 341, 26, K.ink);
  ctx.restore();
  // vote reminder (pulses)
  const vb = 'VOTA AL FINAL EN LOS COMENTARIOS', vw = tw(vb, 24) + 70, pul = 1 + .04 * Math.sin(t * 5);
  withT(540, 392 + (1 - k) * -300, pul, () => { rr(-vw / 2, -22, vw, 44, 22); fillStroke(K.red, 5, K.ink); rr(-vw / 2 + 14, -12, 26, 24, 4); fillStroke('#fff', 3, K.ink); ctx.beginPath(); ctx.moveTo(-vw / 2 + 19, 0); ctx.lineTo(-vw / 2 + 26, 7); ctx.lineTo(-vw / 2 + 36, -6); ctx.lineWidth = 4; ctx.strokeStyle = K.green; ctx.stroke(); txt(vb, 18, 2, 24, '#fff'); });
}
function deltaFloat(t) {
  for (const [t0, lab, col] of DELTAS) { if (t < t0 || t > t0 + 1.5) continue; const u = seg(t, t0, t0 + 1.5); ctx.globalAlpha = 1 - seg(u, .65, 1); withT(540, 562 - eOut(seg(u, 0, .4)) * 22, 1 + .2 * (1 - seg(u, 0, .2)), () => txt(lab, 0, 0, 64, col, 'center', { stroke: 14, strokeColor: K.ink })); ctx.globalAlpha = 1; }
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
  if (t > .4 && t < 4.8) {
    const s = pop(t, .4, .4) * (1 - seg(t, 4.5, 4.8));
    panel(540, 690, 700, 330, s, () => {
      txt('RESULTADO DE TU VOTO', 0, -124, 30, '#556');
      const V = [['A', 1, K.blue], ['B', 1, K.pink], ['C', 3, K.orange], ['D', 0, K.purple]];
      V.forEach(([L, n, col], i) => {
        const y = -64 + i * 52, w = 360 * (n / 3) * eOut(seg(t, .9 + i * .1, 1.6 + i * .1));
        circle(-270, y, 20, col, 4); txt(L, -270, y + 1, 24, '#fff');
        rr(-230, y - 16, 380, 32, 16); ctx.fillStyle = '#eee'; ctx.fill(); if (w > 2) { rr(-230, y - 16, Math.max(32, w), 32, 16); ctx.fillStyle = col; ctx.fill(); }
        txt(String(n), 190, y + 1, 28, K.ink, 'left');
      });
      if (t > 2.0) withT(150, 150, pop(t, 2.0), () => { rr(-150, -30, 300, 60, 30); fillStroke(K.orange, 5, K.ink); txt('¡GANÓ LA C!', 0, 2, 32, '#fff'); });
    }, -.02, K.orange);
  }
  // surprise card on the board
  if (t > 20.75 && t < 22.6) {
    const f = seg(t, 20.9, 21.5), sx = Math.abs(Math.cos(Math.PI * f)), front = f > .5, s = pop(t, 20.75) * (1 - seg(t, 22.35, 22.6));
    withT(540, 760, s, () => {
      ctx.scale(Math.max(.02, sx), 1);
      ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(-200, -250, 420, 520, 30); ctx.fill();
      rr(-210, -260, 420, 520, 30); fillStroke(front ? K.paper : K.purple, 8, K.ink);
      if (!front) txt('?', 0, 0, 220, '#fff', 'center', { stroke: 16, strokeColor: K.ink });
      else { txt('CARTA SORPRESA', 0, -210, 30, '#889'); starPath(0, -70, 80); fillStroke(K.gold, 7, K.ink); txt('¡UN FAMOSO', 0, 80, 50, K.ink); txt('USA TU MODELO!', 0, 136, 46, K.orange, 'center', { stroke: 10, strokeColor: K.ink }); rr(-130, 182, 260, 56, 28); fillStroke(K.green, 5, K.ink); txt('DEMANDA ↑↑', 0, 211, 32, '#fff'); }
    }, -.04);
  }
  // month end
  if (t > 37.6 && t < 42.0) { burst(540, 700, pop(t, 38.0) * (1 - seg(t, 41.6, 42.0)), -.06, '¡$3.000! x3', 96, K.green, '#fff', 5); confetti(t, 38.0, 120, 6, [K.gold, K.pink, K.green, '#fff', K.blue]); }
  // option cards
  const act = optAct(t);
  if (act >= 0) {
    const b = BR2[act], t0 = [44.4, 47.0, 49.5, 52.0][act];
    panel(540, 600, 820, 240, pop(t, t0, .3), () => {
      circle(-290, 0, 88, b.col + '33', 0); withT(-290, 0, 1.05, () => optIcon(act));
      circle(-170, -62, 32, b.col, 6); txt(b.L, -170, -60, 42, '#fff', 'center', { stroke: 8, strokeColor: K.ink });
      txt(b.name, -124, -60, 44, K.ink, 'left');
      txt(b.l1, -170, 10, 34, '#445', 'left', { weight: 800 }); txt(b.l2, -170, 58, 34, '#445', 'left', { weight: 800 });
    }, -.015, b.col);
  }
  // end screen
  if (t > 54.6) {
    burst(540, 600, pop(t, 54.7), -.04, '¿QUÉ HACES?', 74, K.pink, K.gold, 9);
    const st = eOut(seg(t, 55.6, 55.9)); if (st > 0) { ctx.globalAlpha = st; rr(110, 770, 860, 250, 34); fillStroke('rgba(22,32,46,.85)', 6, K.ink); ctx.globalAlpha = 1; }
    BR2.forEach((b, i) => {
      const s = pop(t, 55.7 + i * .15); if (s <= 0) return;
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
const SCN_STORY = [[0, 7.5], [7.5, 13.8], [13.8, 20.2], [20.2, 31.2], [31.2, 37.0], [37.0, 43.4], [43.4, 54.6], [54.6, END]];
let SCN_OUT = SCN_STORY.map(([a, b]) => ({ a: Math.round(toOut(a) * 30) / 30, b: Math.round(toOut(b) * 30) / 30 }));
window.ready = (async () => { for (const w of ['900', '800', '700']) await document.fonts.load(`${w} 40px Inter`); BG.world = buildWorld(); buildScenes(); return true; })();
