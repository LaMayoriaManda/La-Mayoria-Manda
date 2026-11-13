// ===== motor/core.js — motor compartido de La Mayoría Manda / Majority Rules =====
// Cada capítulo solo aporta su ep.js (datos + mundo + escenas). Orden de carga:
//   [tr.js si es inglés] lib.js · shared.js · core.js · ep.js · boot.js · sync.js
// Zona segura de Shorts: x 100–980 arriba, x 100–857 por debajo de y 960, nada importante por debajo de y 1340.

const BG = {};

// ---------- línea de tiempo ----------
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
const moneyAt = t => stepAt(MONEY, t);
const lastDelta = t => { let d = null; for (const m of DELTAS) if (t >= m[0]) d = m; return d; };
function diveAt(t) { for (const d of DIVES) if (t >= d.a && t < d.d) return { d, k: t < d.c ? eInOut(seg(t, d.a, d.b)) : 1 - eInOut(seg(t, d.c, d.d)), lt: t - d.a }; return null; }
const optAct = t => { for (let i = 0; i < OPT_T.length - 1; i++) if (t >= OPT_T[i] && t < OPT_T[i + 1]) return i; return -1; };
const sectionAt = t => { let k = 0; SECTIONS.forEach((s, i) => { if (t >= s[0]) k = i; }); return k; };
// contador que sube (o baja) de a a b entre t0 y t1
const countAt = (t, t0, t1, a, b) => Math.round(lerp(a, b, eOut(seg(t, t0, t1))));

// ---------- mundo (tablero) ----------
function buildWorldBG(seed = 53) {
  const P = [], seg2 = (a, b) => { for (let k = 0; k <= 10; k++) P.push([lerp(a[0], b[0], k / 10), lerp(a[1], b[1], k / 10)]); };
  for (const [a, b] of WORLD_PATH) seg2(a, b);
  for (let k = 0; k <= 20; k++) P.push([TROPHY[0], lerp(TROPHY[1] + 1100, TROPHY[1], k / 20)]);
  return onCanvas(off(WW, WH), () => {
    ctx.translate(-WX0, -WY0);
    const g = ctx.createLinearGradient(0, WY0, 0, WY0 + WH); g.addColorStop(0, '#c4f2ab'); g.addColorStop(1, '#86d16f');
    ctx.fillStyle = g; ctx.fillRect(WX0, WY0, WW, WH);
    const r = rng(seed);
    for (let i = 0; i < 90; i++) { ctx.fillStyle = r() < .5 ? 'rgba(60,140,60,.12)' : 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.ellipse(WX0 + r() * WW, WY0 + r() * WH, 60 + r() * 140, 30 + r() * 60, 0, 0, 7); ctx.fill(); }
    for (const [x, y, rx, ry, a] of LAKES) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, a, 0, 7); fillStroke('#6cc6f0', 6, K.ink); }
    const deco = [];
    for (let i = 0; i < 560; i++) { const x = WX0 + r() * WW, y = WY0 + 200 + r() * (WH - 300); if (P.some(p => Math.hypot(p[0] - x, p[1] - y) < 190) || LAKES.some(L => Math.hypot(x - L[0], y - L[1]) < L[2] + 60) || Math.hypot(x - TROPHY[0], y - TROPHY[1] + 150) < 420) continue; deco.push([x, y, r()]); }
    deco.sort((a, b) => a[1] - b[1]);
    for (const [x, y, q] of deco) {
      if (q < .38) tree(x, y, .8 + q, ['#4fb35a', '#3fa35a', '#5cc06a'][Math.floor(q * 8) % 3]);
      else if (q < .62) { circle(x, y - 14, 22, '#5cbf5a', 4); circle(x + 20, y - 8, 16, '#5cbf5a', 4); }
      else if (q < .85) { for (let k = 0; k < 3; k++) circle(x + k * 16 - 16, y - (k % 2) * 10, 7, ['#ff7aa8', '#ffd23f', '#ffffff'][k], 2.5); }
      else { ctx.beginPath(); ctx.ellipse(x, y, 26, 16, 0, 0, 7); fillStroke('#b8b8c4', 4, K.ink); }
    }
    for (const [dx0, dy0, s] of [[-240, 70, 1.4], [260, 90, 1.5], [0, 170, 1.8]]) for (const [dx, dy, rad] of [[-60, 0, 50], [0, -24, 64], [60, 0, 50]]) { ctx.beginPath(); ctx.arc(TROPHY[0] + dx0 + dx * s, TROPHY[1] + dy0 + dy * s, rad * s, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); }
  });
}
function check(x, y) { circle(x, y, 26, K.green, 6); ctx.beginPath(); ctx.moveTo(x - 12, y); ctx.lineTo(x - 2, y + 10); ctx.lineTo(x + 14, y - 10); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.stroke(); }
function letterTile(L, col, iconFn, s = 1) { withT(0, 0, s, () => { tileBlock(0, 0, col, '#00000055'); circle(-46, -8, 40, '#fff', 6); txt(L, -46, -6, 58, K.ink); withT(40, -4, .62, iconFn); }); }
function qTile(x, y, w = 200, h = 150, size = 80) { tileBlock(x, y, '#ffffff', '#c9c9d4', w, h); txt('?', x, y, size, '#b0b0c0'); }
function plusTile(x, y, v, good = true) { tileBlock(x, y, good ? '#5fd38a' : '#ff7676', good ? '#2f9e5a' : '#c94444'); txt(v, x, y, v.length > 7 ? 40 : 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
function periodTile(x, y, label, v) { tileBlock(x, y, '#5fd38a', '#2f9e5a'); txt(label, x, y - 22, 28, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); txt(v, x, y + 22, 40, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
function forkTile(F, label) { tileBlock(F[0], F[1], '#2b2b4a', '#16162a', 230, 160); starPath(F[0], F[1] - 14, 34); fillStroke(K.gold, 5, K.ink); txt(label, F[0], F[1] + 42, 28, '#fff'); }
// '?' hasta que el peón cae (t1); luego la casilla del evento; luego el resultado (t2)
function stateTile(x, y, t, t1, t2, mid, res, good = true) {
  if (t < t1) { qTile(x, y); return; }
  if (t < t2) { withT(x, y, pop(t, t1, .3), mid); return; }
  withT(x, y, pop(t, t2, .35), () => plusTile(0, 0, res, good));
}
function eventTile(col, side, iconFn, label) { tileBlock(0, 0, col, side); withT(0, -10, .6, iconFn); if (label) txt(label, 0, 50, 24, '#fff', 'center', { stroke: 7, strokeColor: K.ink }); }
function crossedTile(x, y, L, xs) {
  ctx.globalAlpha = .55; tileBlock(x, y, '#b9b9c6', '#8a8a99'); circle(x - 46, y - 8, 40, '#fff', 6); txt(L, x - 46, y - 6, 58, '#8a8a99'); ctx.globalAlpha = 1;
  withT(x, y, xs, () => { ctx.beginPath(); ctx.moveTo(-50, -50); ctx.lineTo(50, 50); ctx.moveTo(50, -50); ctx.lineTo(-50, 50); ctx.lineWidth = 16; ctx.strokeStyle = K.ink; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = K.red; ctx.stroke(); });
}
// cruce ya votado: la ganadora brilla, las demás se tachan en xt
function drawOldFork(F, BR, win, t, xt, label, iconFn, glowUntil, doneAt) {
  BR.forEach((b, i) => { const lose = i !== win && t > xt; road(F, b.p, 80, lose ? '#d9d2bf' : '#f4e6c8', i === win && t > xt && t < glowUntil ? b.col + '88' : null); });
  forkTile(F, label);
  BR.forEach((b, i) => {
    const [x, y] = b.p;
    if (i === win) { withT(x, y, 1, () => letterTile(b.L, b.col, () => iconFn(i), t > xt && t < glowUntil ? 1 + .06 * Math.sin(t * 8) : 1)); if (t > doneAt) check(x + 82, y - 58); return; }
    const xs = pop(t, xt + i * .08, .3);
    if (xs <= 0) { withT(x, y, 1, () => letterTile(b.L, b.col, () => iconFn(i))); return; }
    crossedTile(x, y, b.L, xs);
  });
}
// cruce nuevo: caminos, casillas con letra y un '?' detrás de cada una; revealAt = cuándo aparecen las letras
function drawNewFork(F, BR, t, label, iconFn, revealAt = -9) {
  const act = optAct(t);
  BR.forEach((b, i) => { road(F, b.p, 80, '#f4e6c8', act === i ? b.col + '88' : null); road(b.p, b.q, 70, '#efe2c4'); });
  forkTile(F, label);
  BR.forEach((b, i) => {
    qTile(b.q[0], b.q[1], 160, 120, 70);
    const t0 = revealAt + i * .12;
    if (t < t0) qTile(b.p[0], b.p[1]);
    else withT(b.p[0], b.p[1], revealAt < -1 ? 1 : pop(t, t0, .35), () => letterTile(b.L, b.col, () => iconFn(i), act === i ? 1 + .08 * Math.sin(t * 8) : 1));
  });
}
function trophyTrails(BR) {
  ctx.setLineDash([4, 40]); ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(255,255,255,.7)';
  for (const b of BR) { ctx.beginPath(); ctx.moveTo(b.q[0], b.q[1]); ctx.quadraticCurveTo((b.q[0] + TROPHY[0]) / 2, (b.q[1] + TROPHY[1]) / 2 - 80, TROPHY[0], TROPHY[1] + 80); ctx.stroke(); }
  ctx.setLineDash([]);
}

// ---------- profundidad y transiciones ----------
function blurred(src, px = 6) { return onCanvas(off(W, H), () => { ctx.filter = `blur(${px}px)`; ctx.drawImage(src, -20, -20, W + 40, H + 40); ctx.filter = 'none'; }); }
function vignette(a = .45) { const g = ctx.createRadialGradient(540, 900, 300, 540, 900, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(10,14,30,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function flashCut(lt, at) { const u = seg(lt, at, at + .22); if (u > 0 && u < 1) { ctx.globalAlpha = 1 - u; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; } }
function dim(a) { ctx.fillStyle = `rgba(15,20,35,${a})`; ctx.fillRect(0, 0, W, H); }

// ---------- utilería ----------
function speech(x, y, s, text, col = '#fff', size = 46, tail = 1) {
  if (s <= 0) return;
  withT(x, y, s, () => { const w = tw(text, size) + 60; rr(-w / 2, -50, w, 100, 30); fillStroke(col, 7, K.ink); ctx.beginPath(); ctx.moveTo(-10 * tail, 46); ctx.lineTo(10 * tail, 96); ctx.lineTo(34 * tail, 46); fillStroke(col, 7, K.ink); rr(tail > 0 ? -16 : -38, 38, 54, 12, 0); ctx.fillStyle = col; ctx.fill(); txt(text, 0, 2, size, K.ink); });
}
function stamp(x, y, s, text, col, rot = -.12, size = 54) {
  if (s <= 0) return;
  withT(x, y, s, () => { const w = tw(text, size) + 60; rr(-w / 2, -46, w, 92, 14); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = col; ctx.stroke(); txt(text, 0, 3, size, col); }, rot);
}
function pill(x, y, s, text, fill, tcol = K.ink, size = 32, rot = 0) { if (s <= 0) return; withT(x, y, s, () => { const w = tw(text, size) + size * 1.6; rr(-w / 2, -size, w, size * 2, size); fillStroke(fill, 6, K.ink); txt(text, 0, 2, size, tcol); }, rot); }
// número gigante en el centro (el momento fuerte del capítulo)
function bigNum(x, y, s, text, col, size = 150, rot = -.04) { if (s <= 0) return; withT(x, y, s, () => txt(text, 0, 0, size, col, 'center', { stroke: Math.round(size * .15), strokeColor: K.ink }), rot); }
function counterPill(x, y, s, label, val, col) { if (s <= 0) return; withT(x, y, s, () => { const w = tw(label, 30) + tw(val, 56) + 90; rr(-w / 2, -46, w, 92, 46); fillStroke('#fff', 6, K.ink); txt(label, -w / 2 + 34, 2, 30, '#667', 'left'); txt(val, w / 2 - 34, 2, 56, col, 'right'); }); }
function desk(col = '#c98b4f', col2 = '#a8693a') { rr(60, 1100, 960, 60, 12); fillStroke(col, 7, K.ink); rr(80, 1160, 920, 180, 10); fillStroke(col2, 7, K.ink); }
function tumbleweed(x, y, r, a) {
  withT(x, y, 1, () => { for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.ellipse(0, 0, r, r * (.35 + (k % 3) * .2), k * .7, 0, 7); ctx.lineWidth = 5; ctx.strokeStyle = '#a8793f'; ctx.stroke(); } ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.lineWidth = 6; ctx.strokeStyle = '#7a5428'; ctx.stroke(); }, a);
}
function cobweb(x, y, r, sx = 1, sy = 1) {
  withT(x, y, 1, () => { ctx.scale(sx, sy); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 3;
    for (let k = 0; k <= 4; k++) { const a = k / 4 * Math.PI / 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke(); }
    for (let q = 1; q <= 3; q++) { ctx.beginPath(); for (let k = 0; k <= 4; k++) { const a = k / 4 * Math.PI / 2, rr2 = r * q / 3.4; k ? ctx.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2) : ctx.moveTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } ctx.stroke(); } });
}
function wallClock(x, y, r, a) { withT(x, y, 1, () => { circle(0, 0, r, '#fff', 8); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * .66, Math.sin(a) * r * .66); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a / 12) * r * .43, Math.sin(a / 12) * r * .43); ctx.lineWidth = 7; ctx.strokeStyle = K.ink; ctx.lineCap = 'round'; ctx.stroke(); }); }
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
function sneaker(x, y, s, col = K.orange, rot = 0) {
  withT(x, y, s, () => {
    ctx.beginPath(); ctx.moveTo(-110, 40); ctx.lineTo(-100, -30); ctx.quadraticCurveTo(-60, -20, -40, -60); ctx.lineTo(20, -20); ctx.quadraticCurveTo(100, -6, 116, 30); ctx.lineTo(116, 46); ctx.lineTo(-110, 46); ctx.closePath(); fillStroke(col, 7, K.ink);
    rr(-116, 38, 236, 22, 10); fillStroke('#fff', 6, K.ink);
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-58 + k * 18, -24 + k * 6); ctx.lineTo(-40 + k * 18, -10 + k * 6); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke(); }
    starPath(20, 14, 16); fillStroke('#fff', 4, K.ink);
  }, rot);
}
function storeIcon(w = 1, awn = K.red) { // tiendita con toldo a rayas
  withT(0, 0, w, () => {
    rr(-56, -30, 112, 78, 8); fillStroke('#fff7e8', 6, K.ink); rr(-18, 4, 36, 44, 4); fillStroke('#8fd3ff', 5, K.ink);
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-60 + k * 30, -44); ctx.lineTo(-30 + k * 30, -44); ctx.lineTo(-30 + k * 30, -22); ctx.arc(-45 + k * 30, -22, 15, 0, Math.PI); ctx.closePath(); fillStroke(k % 2 ? '#fff' : awn, 4, K.ink); }
    rr(-62, -60, 124, 20, 6); fillStroke(awn, 5, K.ink);
  });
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
function coinFly(x0, y0, x1, y1, u, r = 26) { if (u <= 0 || u >= 1) return; coin2(lerp(x0, x1, u), lerp(y0, y1, u) - 4 * 220 * u * (1 - u), r, u * 9); }
function heart(x, y, r, col = K.pink) { ctx.beginPath(); ctx.moveTo(x, y + r * .9); ctx.bezierCurveTo(x - r * 1.7, y - r * .2, x - r * .6, y - r * 1.4, x, y - r * .45); ctx.bezierCurveTo(x + r * .6, y - r * 1.4, x + r * 1.7, y - r * .2, x, y + r * .9); fillStroke(col, Math.max(3, r * .16), K.ink); }
function bellIcon(x, y, s) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-26, 18); ctx.quadraticCurveTo(-24, -30, 0, -30); ctx.quadraticCurveTo(24, -30, 26, 18); ctx.lineTo(32, 26); ctx.lineTo(-32, 26); ctx.closePath(); fillStroke('#fff', 5, K.ink); circle(0, 34, 7, '#fff', 4); }); }
function arrowR(x, y, s, col = '#fff') { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-70, -18); ctx.lineTo(10, -18); ctx.lineTo(10, -44); ctx.lineTo(70, 0); ctx.lineTo(10, 44); ctx.lineTo(10, 18); ctx.lineTo(-70, 18); ctx.closePath(); fillStroke(col, 8, K.ink); }); }
function handCursor(x, y) { withT(x, y, 1, () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 64); ctx.lineTo(16, 50); ctx.lineTo(28, 76); ctx.lineTo(40, 70); ctx.lineTo(28, 46); ctx.lineTo(48, 46); ctx.closePath(); fillStroke('#fff', 5, K.ink); }); }
function fitSize(text, size, maxW, weight = 900) { return Math.min(size, size * maxW / Math.max(1, tw(text, size, weight))); }
// tarjeta de un comentario REAL (usuario + lo que escribió). Nunca inventar comentarios con el nombre de alguien.
function commentCard(x, y, s, col, handle, text, rot = 0, w = 400) {
  if (s <= 0) return;
  withT(x, y, s, () => {
    ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(-w / 2 + 8, -40, w, 90, 26); ctx.fill();
    rr(-w / 2, -46, w, 90, 26); fillStroke('#fff', 6, K.ink);
    circle(-w / 2 + 50, -2, 28, col, 5); circle(-w / 2 + 50, -11, 10, '#fff', 0); ctx.beginPath(); ctx.arc(-w / 2 + 50, 15, 17, Math.PI, 0); ctx.fillStyle = '#fff'; ctx.fill();
    const mw = w - 112;
    txt(handle, -w / 2 + 92, -22, fitSize(handle, 22, mw, 800), '#667', 'left', { weight: 800 });
    txt(text, -w / 2 + 92, 14, fitSize(text, 32, mw), K.ink, 'left');
  }, rot);
}

// ---------- HUD (dentro de la zona segura) ----------
// Píldora de dinero + barra a la meta + etiqueta que CAMBIA en cada tramo con marcas de progreso + recordatorio de voto.
function hud(t) {
  const h0 = EP.hudFrom || 0; if (t < h0) return;
  const k = eOut(seg(t, h0, h0 + .5));
  ctx.save(); ctx.translate(0, (1 - k) * -460);
  const v = moneyAt(t), d = lastDelta(t), hot = d && t - d[0] < 1.2;
  const ps = hot ? 1 + .1 * Math.sin(Math.PI * seg(t - d[0], 0, .5)) : 1;
  withT(540, 214, ps, () => {
    ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(-190, -52, 400, 108, 54); ctx.fill();
    rr(-200, -58, 400, 108, 54); fillStroke('#1d2b3a', 7, hot ? d[2] : K.gold);
    circle(-142, -4, 36, K.gold, 6); txt('$', -142, -1, 44, '#c98a12');
    txt(money(v), 32, -2, 62, hot ? d[2] : '#fff');
  });
  const p = clamp(Math.log10(Math.max(v, 100) / 100) / 4);
  // EP.hud2 (desde el Cap 9 / Ep 5): textos grandes, legibles en TV (más de la mitad del tiempo se ve en TV: ESTUDIO 12.1)
  const H2 = !!EP.hud2, GS = H2 ? 34 : 22, BW = H2 ? 250 : 300;
  const bx = H2 ? 540 - (BW + 14 + tw(EP.T.goal, GS)) / 2 : 360;
  rr(bx, 278, BW, 18, 9); fillStroke('rgba(20,30,46,.8)', 5, K.ink); rr(bx + 4, 282, Math.max(10, (BW - 8) * p), 10, 5); ctx.fillStyle = K.green; ctx.fill();
  txt(EP.T.goal, bx + BW + 12, 288, GS, K.gold, 'left', { stroke: H2 ? 9 : 7, strokeColor: K.ink });
  // etiqueta del tramo
  const TS = H2 ? 28 : 22, SY = H2 ? 346 : 341, SH = H2 ? 28 : 24;
  const si = sectionAt(t), S = SECTIONS[si], tag = EP.T.tag, size = fitSize(S[1], H2 ? 32 : 26, H2 ? 700 : 520);
  const wt = tw(tag, TS) + 30, ws = tw(S[1], size), cw = wt + ws + 46, bump = 1 + .1 * (1 - seg(t, S[0], S[0] + .3));
  withT(540, SY, si ? bump : 1, () => {
    rr(-cw / 2, -SH, cw, SH * 2, SH); fillStroke('#fff', 5, K.ink);
    rr(-cw / 2 + 6, -SH + 6, wt, SH * 2 - 12, SH - 6); ctx.fillStyle = K.ink; ctx.fill(); txt(tag, -cw / 2 + 6 + wt / 2, 2, TS, K.gold);
    txt(S[1], -cw / 2 + wt + 20, 2, size, K.ink, 'left');
  });
  // marcas de progreso (un tramo por marca)
  const MY = H2 ? 386 : 374;
  const n = SECTIONS.length, mw = 30, gap = 8, x0 = 540 - (n * mw + (n - 1) * gap) / 2;
  for (let i = 0; i < n; i++) {
    rr(x0 + i * (mw + gap), MY, mw, 10, 5); fillStroke('rgba(20,30,46,.8)', 4, K.ink);
    const nxt = i < n - 1 ? SECTIONS[i + 1][0] : END, f = i < si ? 1 : i === si ? seg(t, S[0], nxt) : 0;
    if (f > 0) { rr(x0 + i * (mw + gap) + 2, MY + 2, Math.max(6, (mw - 4) * f), 6, 3); ctx.fillStyle = K.gold; ctx.fill(); }
  }
  // cuenta regresiva de la temporada (EP.left = capítulos que quedan, contando este; EP.T.left = 'QUEDAN' / 'LEFT')
  if (EP.left != null) withT(208, 214, 1, () => {
    ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(-84, -50, 176, 108, 22); ctx.fill();
    rr(-90, -56, 176, 108, 22); fillStroke('#1d2b3a', 7, K.pink);
    txt(EP.T.left || 'QUEDAN', -2, -24, 24, K.pink, 'center', { weight: 900 });
    txt(String(EP.left), -2, 20, 58, '#fff', 'center', { stroke: 10, strokeColor: K.ink });
  });
  ctx.restore();
  // recordatorio de voto (late)
  const VS = H2 ? 32 : 24, VH = H2 ? 27 : 22, VY = H2 ? 436 : 422;
  const vb = EP.T.vote, vw = tw(vb, VS) + (H2 ? 78 : 70), pul = 1 + .04 * Math.sin(t * 5);
  withT(540, VY + (1 - k) * -460, pul, () => { rr(-vw / 2, -VH, vw, VH * 2, VH); fillStroke(K.red, 5, K.ink); if (H2) rr(-vw / 2 + 14, -13, 28, 26, 4); else rr(-vw / 2 + 14, -12, 26, 24, 4); fillStroke('#fff', 3, K.ink); ctx.beginPath(); ctx.moveTo(-vw / 2 + 19, 0); ctx.lineTo(-vw / 2 + 26, 7); ctx.lineTo(-vw / 2 + 36, -6); ctx.lineWidth = 4; ctx.strokeStyle = K.green; ctx.stroke(); txt(vb, H2 ? 22 : 18, 2, VS, '#fff'); });
}
function deltaFloat(t) {
  for (const [t0, lab, col, show] of DELTAS) { if (show === false || t < t0 || t > t0 + 1.5) continue; const u = seg(t, t0, t0 + 1.5); ctx.globalAlpha = 1 - seg(u, .65, 1); withT(540, 562 - eOut(seg(u, 0, .4)) * 22, 1 + .2 * (1 - seg(u, 0, .2)), () => txt(lab, 0, 0, 64, col, 'center', { stroke: 14, strokeColor: K.ink })); ctx.globalAlpha = 1; }
}

// ---------- subtítulos: UNA palabra grande, centrada ----------
const CAP_X = 540, CAP_Y = 1165, CAP_SIZE = 96, CAP_MAXW = 640;
const capText = s => s.split(' ').map(w => w.split('~')[0]).join(' ');
function drawCaptionTimed(text, wt, t1, T) {
  const words = text.split(' ').filter(Boolean); let act = 0; wt.forEach((w, i) => { if (T >= w - .03) act = i; });
  const w = words[act], bare = w.replace(/[¡!¿?.,…:;«»"]/g, '');
  const key = /[\d$]/.test(w) || EP.keyw.has(bare.toLowerCase()) || /^[A-D]$/.test(bare) || (bare.length > 2 && bare === bare.toUpperCase());
  const size = Math.min(CAP_SIZE, CAP_SIZE * CAP_MAXW / Math.max(1, tw(w, CAP_SIZE)));
  withT(CAP_X, CAP_Y, pop(T, wt[act] - .03, .14), () => txt(w, 0, 0, size, key ? K.gold : '#fff', 'center', { stroke: Math.round(size * .22), strokeColor: K.ink }), (act % 2 ? .025 : -.025));
}
// antes de tener la voz: reparte las palabras de cada frase en su ventana estimada
function captionsStory(t) {
  for (const b of BLOCKS) for (let i = 0; i < b.c.length; i++) {
    const c0 = b.c[i][0], c1 = i < b.c.length - 1 ? b.c[i + 1][0] - .08 : b.e;
    if (t < c0 || t >= c1 + .12) continue;
    const text = capText(b.c[i][1]), words = text.split(' '), lens = words.map(w => w.length + 2), tot = lens.reduce((a, x) => a + x, 0);
    let acc = 0; const wt = words.map((w, k) => { const v = c0 + (c1 - c0) * acc / tot; acc += lens[k]; return v; });
    drawCaptionTimed(text, wt, c1, t); return;
  }
}

// ---------- piezas de pantalla ----------
// Resultado del voto con los comentarios reales de los primeros en votar.
// o = { title, col, score, cards: [[usuario, comentario, color]] }
function voteResult(t, t0, t1, o) {
  if (t < t0 || t > t1) return;
  const out = 1 - seg(t, t1 - .3, t1), n = o.cards.length, two = n > 3;
  ctx.fillStyle = `rgba(12,18,32,${.55 * out * eOut(seg(t, t0, t0 + .25))})`; ctx.fillRect(0, 0, W, H);
  burst(540, 520, pop(t, t0, .3) * out * (1 + .03 * Math.sin(t * 9)), -.05, o.title, 92, o.col, '#fff', 5);
  pill(540, 630, pop(t, t0 + .3) * out, o.score, K.gold, K.ink, 30, .015);
  o.cards.forEach(([h, tx, col], i) => {
    const x = two ? (i % 2 ? 762 : 318) : 540, y = 728 + Math.floor(two ? i / 2 : i) * 102;
    commentCard(x, y + 5 * Math.sin(t * 3 + i), pop(t, t0 + .5 + i * .13, .28) * out, col, h, tx, (i % 2 ? .015 : -.015), two ? 420 : 560);
  });
}
// Desde el Cap 8 / Ep 4: resultado del voto como SELLO rápido (≤ 1,5 s) encima de la acción, sin oscurecer ni frenar la escena.
// o = { title, col, score, handles: ['@a', '@b', …] }  (los usuarios van en una tira pequeña; el resto, en el comentario fijado)
function voteStamp(t, t0, t1, o) {
  if (t < t0 || t > t1) return;
  const out = 1 - seg(t, t1 - .25, t1), so = .85 + .15 * out;   // al salir se desvanece (no se encoge hasta desaparecer)
  ctx.globalAlpha = out;
  stamp(540, 560, pop(t, t0, .22) * so * (1 + .025 * Math.sin(t * 10)), o.title, o.col || K.purple, -.09, 78);
  if (o.score) pill(540, 662, pop(t, t0 + .12, .22) * so, o.score, K.gold, K.ink, 28, .015);
  ctx.globalAlpha = 1;
  if (o.handles && o.handles.length) {
    const line = o.handles.join('  ·  '), sz = fitSize(line, 26, 860);
    ctx.globalAlpha = clamp(eOut(seg(t, t0 + .2, t0 + .4)) * out);
    const w = tw(line, sz) + 50; rr(540 - w / 2, 722, w, 50, 25); ctx.fillStyle = 'rgba(15,20,35,.72)'; ctx.fill();
    txt(line, 540, 748, sz, '#fff');
    ctx.globalAlpha = 1;
  }
}
// Desde el Cap 9 / Ep 5: resultado del voto en BARRAS con porcentaje (como las series que explotan en Reels: ESTUDIO 12.7),
// encima de la acción, ≤ 2,5 s. o = { title, col, rows: [[letra, texto corto, votos, color]], win: índice, handles }
function voteBars(t, t0, t1, o) {
  if (t < t0 || t > t1) return;
  const out = 1 - seg(t, t1 - .25, t1), tot = Math.max(1, o.rows.reduce((a, r) => a + r[2], 0)), n = o.rows.length;
  const rh = n > 3 ? 70 : 84, top = 640, ph = n * rh + 40;
  ctx.globalAlpha = out;
  stamp(540, 556, pop(t, t0, .22) * (1 + .02 * Math.sin(t * 10)), o.title, o.col || K.purple, -.07, 72);
  const ps = eOut(seg(t, t0 + .08, t0 + .3));
  if (ps > 0) {
    ctx.globalAlpha = out * ps; rr(120, top, 840, ph, 30); fillStroke('rgba(15,20,35,.82)', 6, K.ink);
    o.rows.forEach(([L, lab, v, col], i) => {
      const y = top + 20 + i * rh + rh / 2, win = i === o.win, pct = Math.round(100 * v / tot);
      const g = eOut(seg(t, t0 + .25 + i * .08, t0 + .85 + i * .08)), bw = 520;
      circle(186, y, rh * .36, col, 6); txt(L, 186, y + 2, rh * .46, '#fff', 'center', { stroke: 8, strokeColor: K.ink });
      rr(240, y - rh * .32, bw, rh * .64, rh * .2); fillStroke('rgba(255,255,255,.12)', 4, win ? K.gold : 'rgba(255,255,255,.25)');
      if (g * pct > 0) { rr(244, y - rh * .32 + 4, Math.max(rh * .3, (bw - 8) * pct / 100 * g), rh * .64 - 8, rh * .17); ctx.fillStyle = win ? K.gold : col; ctx.fill(); }
      txt(lab, 262, y + 2, fitSize(lab, n > 3 ? 30 : 34, bw - 40), '#fff', 'left', { stroke: 7, strokeColor: K.ink });
      txt(Math.round(pct * g) + '%', 900, y + 2, n > 3 ? 40 : 46, win ? K.gold : '#fff', 'right', { stroke: 9, strokeColor: K.ink });
    });
  }
  ctx.globalAlpha = 1;
  if (o.handles && o.handles.length) {
    const line = o.handles.join('  ·  '), sz = fitSize(line, 28, 860), y = top + ph + 40;
    ctx.globalAlpha = clamp(eOut(seg(t, t0 + .4, t0 + .6)) * out);
    const w = tw(line, sz) + 50; rr(540 - w / 2, y - 26, w, 52, 26); ctx.fillStyle = 'rgba(15,20,35,.72)'; ctx.fill();
    txt(line, 540, y, sz, '#fff');
    ctx.globalAlpha = 1;
  }
}
// Golpe de zoom al empezar cada frase (un cambio visual cada ~1,5–2 s). Solo si el episodio pone EP.punch (p. ej. .03).
// No mueve el HUD ni los subtítulos.
let PUNCH_T = null;
function punchAt(t) {
  const a = EP.punch; if (!a) return 1;
  if (!PUNCH_T) PUNCH_T = BLOCKS.flatMap(b => b.c.map(c => c[0])).sort((x, y) => x - y);
  let last = -1e9; for (const p of PUNCH_T) { if (p <= t) last = p; else break; }
  const u = t - last; if (u < 0 || u > .75) return 1;
  return 1 + a * (u < .12 ? eOut(u / .12) : 1 - eInOut((u - .12) / .63));
}
function periodEnd(t, t0, t1, big, sub, seed = 6) {
  if (t < t0 || t > t1) return;
  const o = 1 - seg(t, t1 - .3, t1);
  burst(540, 570, pop(t, t0 + .1) * o, -.05, big, 104, K.green, '#fff', 5); confetti(t, t0 + .1, 120, seed, [K.gold, K.pink, K.green, '#fff', K.blue]);
  if (t > t0 + .7) withT(540, 705, pop(t, t0 + .7) * o, () => { const w = tw(sub, 34) + 56; rr(-w / 2, -34, w, 68, 34); fillStroke('#fff', 6, K.ink); txt(sub, 0, 2, 34, K.ink); });
}
function factPanel(t, t0, t1, title, h, fn) {
  if (t < t0 || t > t1) return;
  const s = pop(t, t0, .35) * (1 - seg(t, t1 - .3, t1));
  ctx.fillStyle = `rgba(12,18,32,${.42 * clamp(s)})`; ctx.fillRect(0, 0, W, H);
  panel(540, 770, 880, h, s, () => { rr(-170, -h / 2 - 20, 340, 64, 32); fillStroke(K.gold, 6, K.ink); txt(title, 0, -h / 2 + 13, 36, K.ink); fn(); }, -.015, K.gold);
}
function optionCards(t, FORK, iconFn, extra) {
  const act = optAct(t); if (act < 0) return;
  const b = FORK[act], t0 = OPT_T[act], h = extra ? 300 : 240;
  panel(540, 600 + (extra ? 20 : 0), 830, h, pop(t, t0, .25), () => {
    const oy = extra ? -30 : 0;
    circle(-295, oy, 88, b.col + '33', 0); withT(-295, oy, 1.05, () => iconFn(act));
    circle(-175, oy - 62, 32, b.col, 6); txt(b.L, -175, oy - 60, 42, '#fff', 'center', { stroke: 8, strokeColor: K.ink });
    txt(b.name, -129, oy - 60, fitSize(b.name, 44, 500), K.ink, 'left');
    txt(b.l1, -175, oy + 10, fitSize(b.l1, 34, 560, 800), '#445', 'left', { weight: 800 }); txt(b.l2, -175, oy + 58, fitSize(b.l2, 34, 560, 800), '#445', 'left', { weight: 800 });
    if (extra) extra(act, t, t0);
  }, -.015, b.col);
}
// Opciones del final como TARJETAS DIBUJADAS (cada una con lo que pasaría), lado a lado. Zona y 680–950 (segura también a la derecha).
function endCards(t, E, FORK, iconFn) {
  const n = FORK.length, grid = n > 3;
  const w = grid ? 380 : n === 3 ? 262 : 380, h = grid ? 128 : 270;
  FORK.forEach((b, i) => {
    const s = pop(t, E + .35 + i * .12); if (s <= 0) return;
    const cx = grid ? (i % 2 ? 760 : 320) : n === 3 ? [236, 540, 844][i] : (i ? 760 : 320);
    const cy = grid ? (i < 2 ? 748 : 888) : 815;
    withT(cx, cy, s * (1 + .03 * Math.sin(t * 6 + i * 2)), () => {
      ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(-w / 2 + 8, -h / 2 + 8, w, h, 28); ctx.fill();
      rr(-w / 2, -h / 2, w, h, 28); fillStroke('#fff', 7, b.col);
      if (grid) {
        circle(-w / 2 + 70, 0, 54, b.col + '33', 0); withT(-w / 2 + 70, 0, .55, () => iconFn(i));
        circle(-w / 2 + 30, -h / 2 + 24, 30, b.col, 6); txt(b.L, -w / 2 + 30, -h / 2 + 26, 38, '#fff', 'center', { stroke: 8, strokeColor: K.ink });
        txt(b.short, -w / 2 + 140, 2, fitSize(b.short, 34, w - 160), K.ink, 'left');
      } else {
        const sc = n === 3 ? .78 : .95;
        circle(0, -30, 92 * sc, b.col + '33', 0); withT(0, -30, sc, () => iconFn(i));
        circle(-w / 2 + 34, -h / 2 + 34, 36, b.col, 6); txt(b.L, -w / 2 + 34, -h / 2 + 37, 46, '#fff', 'center', { stroke: 9, strokeColor: K.ink });
        txt(b.short, 0, h / 2 - 34, fitSize(b.short, 34, w - 28), K.ink, 'center');
      }
    });
  });
}
// pantalla final: letras + "comenta" + "los primeros salen en…" + botón de suscribirse con el cursor
// o = { ask, tCom, tFirst, tSub }  (tiempos de historia; se alinean con la voz porque cada frase es su propio bloque)
function endScreen(t, E, FORK, o) {
  if (t < E) return;
  ctx.fillStyle = `rgba(12,18,32,${.42 * eOut(seg(t, E, E + .4))})`; ctx.fillRect(0, 0, W, H);
  burst(540, 575, pop(t, E + .1), -.04, o.ask, FORK.length > 3 ? 74 : 90, K.pink, K.gold, 9);
  const st = o.icons ? 0 : eOut(seg(t, E + .25, E + .55)); if (st > 0) { ctx.globalAlpha = st; rr(110, 740, 860, 270, 34); fillStroke('rgba(22,32,46,.85)', 6, K.ink); ctx.globalAlpha = 1; }
  const n = FORK.length;
  if (o.icons) { endCards(t, E, FORK, o.icons); } else {
  const r = n > 3 ? 66 : 70, step = n > 3 ? 213 : 285, x0 = 540 - step * (n - 1) / 2;
  FORK.forEach((b, i) => {
    const s = pop(t, E + .4 + i * .14); if (s <= 0) return;
    withT(x0 + i * step, 850, s * (1 + .05 * Math.sin(t * 6 + i * 2)), () => { circle(5, 7, r, 'rgba(0,0,0,.3)', 0); circle(0, 0, r, b.col, 8); txt(b.L, 0, 5, r * 1.33, '#fff', 'center', { stroke: 12, strokeColor: K.ink }); txt(b.short, 0, r + 38, fitSize(b.short, n > 3 ? 26 : 32, step - 26), '#fff', 'center', { stroke: 8, strokeColor: K.ink }); });
  });
  }
  if (t > o.tCom && t < o.tFirst) pill(478, 1075, pop(t, o.tCom) * (1 + .03 * Math.sin(t * 6)), EP.T.comment, '#fff');
  if (t >= o.tFirst && t < o.tSub) pill(478, 1075, pop(t, o.tFirst) * (1 + .03 * Math.sin(t * 6)), EP.T.firstNext, K.gold);
  if (t >= o.tSub) {
    const clickT = o.tSub + .9, pressed = t > clickT && t < clickT + .25, done = t >= clickT;
    withT(478, 1075, pop(t, o.tSub) * (pressed ? .92 : 1), () => {
      const tx = done ? EP.T.subd : EP.T.sub, w = tw(tx, 36) + 110;
      rr(-w / 2, -36, w, 72, 36); fillStroke(done ? '#3a3f4d' : '#ff2d2d', 6, K.ink); bellIcon(-w / 2 + 44, -4, .8); txt(tx, 22, 2, 36, '#fff');
    });
    const hu = eInOut(seg(t, o.tSub + .2, clickT));
    if (t < clickT + 1.2) handCursor(lerp(760, 560, hu), lerp(1260, 1105, hu));
  }
}

// ---------- dibujo principal ----------
const SC = off(W, H);
let DIVE_K = 0, CUR_T = null, CAPS_OUT = null;
function drawScene(dv, t) { SCENES[dv.d.f](dv.lt, t); }
function draw(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const dv = diveAt(t), k = dv ? dv.k : 0; DIVE_K = k;
  const pz = punchAt(t); ctx.save(); if (pz !== 1) { ctx.translate(540, 900); ctx.scale(pz, pz); ctx.translate(-540, -900); }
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
  ctx.restore();
  hud(t); deltaFloat(t);
  if (CAPS_OUT && CUR_T !== null) captionsOut(CUR_T); else captionsStory(t);
}
function interp(x, X, Y) { if (x <= X[0]) return Y[0] + (x - X[0]); for (let i = 1; i < X.length; i++) if (x <= X[i]) return Y[i - 1] + (Y[i] - Y[i - 1]) * (x - X[i - 1]) / (X[i] - X[i - 1]); return Y[Y.length - 1] + (x - X[X.length - 1]); }
let WARP_S = [0], WARP_O = [0];
const toOut = t => interp(t, WARP_S, WARP_O), toStory = T => interp(T, WARP_O, WARP_S);
function captionsOut(T) { const c = CAPS_OUT.find(c => T >= c.t0 - .05 && T < c.t1 + .15); if (!c) return; drawCaptionTimed(c.text, c.wt, c.t1, T); }
function drawOut(T) { CUR_T = T; draw(toStory(T)); }
