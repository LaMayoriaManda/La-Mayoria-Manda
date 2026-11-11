// ===== "Tu camino al millón" — Capítulo 7: tu propia fábrica (ganó la D, 8 a 1) =====
// Solo datos + mundo + escenas. Todo lo demás vive en ../motor/core.js.
const EP = {
  lang: 'es', id: 'cap7', seed: 71, hudFrom: 3.75,
  T: { goal: 'META $1M', tag: 'CAP. 7', vote: 'VOTA: LOS PRIMEROS SALEN EN EL CAP. 8', comment: 'COMENTA TU LETRA', firstNext: 'LOS PRIMEROS SALEN EN EL CAP. 8', sub: 'SUSCRÍBETE', subd: 'SUSCRITO ✓' },
  keyw: new Set(['fábrica', 'izquierdo', 'todos', 'ganó', 'ocho', 'máquinas', 'usadas', 'cinco', 'trabajadores', 'lote', 'izquierdo.', 'círculos', 'molde', 'revés', 'derechos', 'pares', 'cadena', 'real', 'economía', 'escala', 'cruce', 'lujo', 'exportar', 'equipo', 'robots', 'letra', 'suscríbete']),
  voiceStyle: 'Energetic, charismatic narrator of a viral YouTube Shorts story series, neutral Latin American Spanish accent. Brisk but clear pace like a storyteller hooking the viewer. Build suspense before every number, take short dramatic pauses at each ellipsis, sound excited on wins, playful on funny moments and a bit deflated on setbacks. End questions with real curiosity.',
};

// ----- mundo (sigue el tablero del Cap. 6) -----
const OLD6 = [{ x: 330, y: -5560, v: '+$40.000' }, { x: 560, y: -5760, v: '$45.000' }];
const F6 = [540, -5990];
const BR6 = [ // cruce 6 (ya votado): ganó la D
  { L: 'A', col: K.blue, p: [190, -6210] }, { L: 'B', col: K.pink, p: [420, -6290] },
  { L: 'C', col: K.orange, p: [660, -6290] }, { L: 'D', col: K.purple, p: [890, -6210], q: [930, -6450] },
];
const A7 = BR6[3].p, Q7 = BR6[3].q, P3 = [750, -6680], MONTH7 = [520, -6880], F7 = [540, -7110];
const BR7 = [
  { L: 'A', name: 'ZAPATILLAS DE LUJO', short: 'LUJO', col: K.blue, p: [190, -7330], q: [150, -7570], l1: 'Ganas el triple por par…', l2: '…si alguien las paga' },
  { L: 'B', name: 'EXPORTAR A OTRO PAÍS', short: 'EXPORTAR', col: K.pink, p: [420, -7410], q: [400, -7650], l1: 'Millones de clientes nuevos…', l2: '…con aduanas y envíos' },
  { L: 'C', name: 'PATROCINAR UN EQUIPO', short: 'EQUIPO', col: K.orange, p: [660, -7410], q: [680, -7650], l1: 'Todo el país ve tus zapatos…', l2: '…si el equipo no pierde siempre' },
  { L: 'D', name: 'ROBOTS EN LA FÁBRICA', short: 'ROBOTS', col: K.purple, p: [890, -7330], q: [930, -7570], l1: 'Fabricas el doble…', l2: '…y cuestan una fortuna' },
];
const TROPHY = [540, -8840];
const WX0 = -700, WY0 = -9520, WW = 2500, WH = 4700;
const LAKES = [[1020, -5820, 120, 66, -.1], [80, -5680, 110, 60, .2], [90, -6680, 120, 66, .3], [1040, -6940, 110, 62, -.2], [1000, -8020, 120, 66, -.1], [90, -8120, 110, 60, .2]];
const WORLD_PATH = [[[OLD6[0].x, OLD6[0].y], [OLD6[1].x, OLD6[1].y]], [[OLD6[1].x, OLD6[1].y], F6], ...BR6.map(b => [F6, b.p]), [A7, Q7], [Q7, P3], [P3, MONTH7], [MONTH7, F7], ...BR7.flatMap(b => [[F7, b.p], [b.p, b.q]])];

// ----- línea de tiempo (segundos de historia; la voz lo re-sincroniza frase por frase) -----
const T_RES = 4.2, XT = 5.3;                    // resultado del voto · se tachan A, B y C
const HOPS = [[6.9, F6, A7], [14.0, A7, Q7], [25.7, Q7, P3], [32.0, P3, MONTH7], [40.0, MONTH7, F7]];
const MONEY = [[0, 45000], [12.2, 15000], [30.4, 75000]];
const DELTAS = [[12.2, '-$30.000', K.red, false], [30.4, '+$60.000', K.green, false]];
const CAM = [
  [0, 610, -6210, 1], [13.9, 610, -6210, 1], [14.5, 750, -6450, 1], [25.6, 750, -6450, 1], [26.2, 680, -6620, 1], [31.9, 680, -6620, 1],
  [32.6, 560, -6820, 1], [39.9, 560, -6820, 1], [40.6, 540, -7110, .95], [41.3, 540, -7340, .86], [99, 540, -7340, .86],
];
const D1 = 7.5, D2 = 14.6, D3 = 26.3;          // inicio de cada escena
const REV = 2.8, CIRC = 4.7, FIX = 6.7, RIGHT = 8.4;   // partes de la escena 2 (segundos locales)
const DIVES = [
  { p: () => F6, a: -1, b: -.55, c: 3.75, d: 4.2, f: 'teaser' },
  { p: () => A7, a: D1, b: D1 + .45, c: 13.6, d: 14.0, f: 'setup' },
  { p: () => Q7, a: D2, b: D2 + .45, c: 25.3, d: 25.7, f: 'lote' },
  { p: () => P3, a: D3, b: D3 + .45, c: 31.6, d: 32.0, f: 'pedido' },
];
const T_MONTH = 32.5, T_FACT = 34.7, T_FORK = 40.0;
const OPT_T = [41.4, 43.4, 45.4, 47.4, 49.4];
const E = OPT_T[4], T_COM = E + .9, T_SUB = E + 2.2;
EP.end = { ask: '¿QUÉ HACES?', tCom: T_COM, tFirst: T_SUB, tSub: T_SUB };
EP.musicDips = [[17.3, 19.2]];
const END = 54.6;
const SECTIONS = [[0, 'EL VOTO'], [D1, 'TU FÁBRICA'], [D2, 'PRIMER LOTE'], [D2 + REV, '¡TODOS IZQUIERDOS!'], [D2 + FIX, 'EL ARREGLO'], [D3, 'EL PEDIDO GIGANTE'], [T_MONTH, 'FIN DE MES'], [T_FACT, 'DATO REAL'], [T_FORK, 'CRUCE 7: TÚ DECIDES']];
// Guion: cada bloque es una tirada de voz; cada frase [inicio en la historia, subtítulo, (texto para la voz si lleva números)]
const BLOCKS = [
  { e: 3.7, c: [[.15, 'Montas tu propia fábrica de zapatos…'], [2.3, 'y todos salen del pie izquierdo.']] },
  { e: 6.7, c: [[4.3, '¡Ganó la D,'], [5.3, 'ocho a uno!']] },
  { e: 13.5, c: [[8.0, 'Compras máquinas usadas'], [9.6, 'y contratas a cinco trabajadores.'], [11.7, 'Se van $30.000.', 'Se van treinta mil dólares.']] },
  { e: 21.0, c: [[15.1, 'Primer lote:'], [15.9, '500 zapatos…', 'quinientos zapatos…'], [17.4, 'todos del pie izquierdo.'], [19.3, 'Caminas en círculos.']] },
  { e: 25.2, c: [[21.3, 'El molde estaba al revés.'], [23.0, 'Lo volteas… y salen 500 derechos.', 'Lo volteas… y salen quinientos derechos.']] },
  { e: 31.5, c: [[26.8, '¡Ahora sí!'], [27.6, 'Una cadena de tiendas te pide 2.000 pares:', 'Una cadena de tiendas te pide dos mil pares:'], [30.4, '¡$60.000!', '¡sesenta mil dólares!']] },
  { e: 34.6, c: [[32.6, 'Cierras el mes con $75.000.', 'Cierras el mes con setenta y cinco mil dólares.']] },
  { e: 39.8, c: [[34.8, 'Dato real:'], [35.6, 'cuantos más pares fabricas, más barato te sale cada uno.'], [38.0, 'Se llama economía de escala.']] },
  { e: 41.3, c: [[40.5, 'Nuevo cruce.']] },
  { e: OPT_T[1] - .05, c: [[OPT_T[0] + .05, 'Camino A:'], [OPT_T[0] + .8, 'zapatillas de lujo.']] },
  { e: OPT_T[2] - .05, c: [[OPT_T[1] + .05, 'Camino B:'], [OPT_T[1] + .8, 'exportar a otro país.']] },
  { e: OPT_T[3] - .05, c: [[OPT_T[2] + .05, 'Camino C:'], [OPT_T[2] + .8, 'patrocinar un equipo de fútbol.']] },
  { e: OPT_T[4] - .05, c: [[OPT_T[3] + .05, 'Camino D:'], [OPT_T[3] + .8, 'robots en la fábrica.']] },
  { e: T_COM - .1, c: [[E + .1, '¿Qué haces?']] },
  { e: T_SUB - .1, c: [[T_COM, 'Comenta tu letra…']] },
  { e: END - .6, c: [[T_SUB, 'y suscríbete para votar en el próximo capítulo.']] },
];
// Comentarios REALES del Cap. 6, en el orden en que llegaron (los primeros en votar). Resultado: D 8 · C 1.
const VOTES = [['@Blaiceryt', 'D', K.blue], ['@HolaXD-n7g', 'D', K.pink], ['@mark56yt', 'Depende si la D tiene trae trabajadores', K.green], ['@uhh_ahh', 'La D buey', K.orange], ['@Fernand057-Plo', 'D', K.purple], ['@LuanaJave', 'La c pa la publicidad', '#21c4c4']];
const MARK = VOTES[2];

// ----- iconos del cruce 6 (ya votado) -----
function laptopCart() {
  rr(-58, -56, 116, 80, 10); fillStroke('#1d1b26', 6, K.ink); rr(-48, -46, 96, 60, 5); ctx.fillStyle = '#e8f3ff'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-74, 30); ctx.lineTo(74, 30); ctx.lineTo(62, 48); ctx.lineTo(-62, 48); ctx.closePath(); fillStroke('#a9b1c2', 6, K.ink);
  ctx.beginPath(); ctx.moveTo(-28, -34); ctx.lineTo(-18, -34); ctx.lineTo(-10, -6); ctx.lineTo(18, -6); ctx.lineTo(24, -26); ctx.lineTo(-14, -26); ctx.lineWidth = 5; ctx.strokeStyle = K.orange; ctx.lineJoin = 'round'; ctx.stroke();
  circle(-6, 4, 5, K.ink, 0); circle(16, 4, 5, K.ink, 0);
}
function factoryIcon() {
  rr(34, -74, 26, 70, 4); fillStroke('#8a90a0', 6, K.ink);
  for (let k = 0; k < 3; k++) { ctx.globalAlpha = .9 - k * .25; circle(52 + k * 14, -88 - k * 20, 12 + k * 5, '#eef1f7', 4); } ctx.globalAlpha = 1;
  ctx.beginPath(); ctx.moveTo(-72, 50); ctx.lineTo(-72, -20); ctx.lineTo(-36, 6); ctx.lineTo(-36, -20); ctx.lineTo(0, 6); ctx.lineTo(0, -20); ctx.lineTo(36, 6); ctx.lineTo(72, 6); ctx.lineTo(72, 50); ctx.closePath(); fillStroke('#c7b3ff', 6, K.ink);
  for (const x of [-52, -14, 24]) { rr(x, 20, 22, 18, 3); fillStroke('#fffbe8', 4, K.ink); }
}
function optIcon6(i) {
  if (i === 0) { withT(-26, 14, .66, () => storeIcon(1, K.blue)); withT(30, -16, .66, () => storeIcon(1, K.red)); withT(56, 44, 1, () => { circle(0, 0, 22, K.gold, 5); txt('x2', 0, 2, 22, K.ink); }); }
  if (i === 1) { sneaker(0, 22, .52, K.pink); starPath(-8, -44, 30); fillStroke(K.gold, 5, K.ink); withT(52, -46, 1, () => { rr(-22, -14, 44, 28, 8); fillStroke('#fff', 4, K.ink); txt('TM', 0, 1, 18, K.ink); }, .2); }
  if (i === 2) laptopCart();
  if (i === 3) factoryIcon();
}
// ----- iconos del cruce 7 -----
function gem(x, y, s, col = '#7fe3ff') { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-30, -12); ctx.lineTo(-16, -30); ctx.lineTo(16, -30); ctx.lineTo(30, -12); ctx.lineTo(0, 30); ctx.closePath(); fillStroke(col, 5, K.ink); ctx.beginPath(); ctx.moveTo(-30, -12); ctx.lineTo(30, -12); ctx.moveTo(-8, -30); ctx.lineTo(-12, -12); ctx.lineTo(0, 30); ctx.moveTo(8, -30); ctx.lineTo(12, -12); ctx.lineTo(0, 30); ctx.lineWidth = 3; ctx.strokeStyle = K.ink; ctx.stroke(); }); }
function globeIcon() {
  circle(0, 0, 58, '#6cc6f0', 6);
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 55, 0, 7); ctx.clip();
  for (const [x, y, rx, ry, a] of [[-22, -18, 26, 18, .4], [24, 14, 22, 30, -.3], [-10, 34, 16, 10, 0]]) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, a, 0, 7); fillStroke('#5cc06a', 4, K.ink); }
  ctx.restore();
  withT(34, -40, .9, () => { ctx.beginPath(); ctx.moveTo(-30, 4); ctx.lineTo(26, -10); ctx.quadraticCurveTo(40, -12, 38, -2); ctx.lineTo(-24, 14); ctx.closePath(); fillStroke('#fff', 4, K.ink); ctx.beginPath(); ctx.moveTo(-2, -2); ctx.lineTo(-18, -26); ctx.lineTo(-8, -26); ctx.lineTo(14, -6); ctx.closePath(); fillStroke('#fff', 4, K.ink); }, -.3);
}
function soccerBall(x, y, r) {
  circle(x, y, r, '#fff', Math.max(4, r * .12));
  ctx.beginPath(); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * Math.PI * 2 / 5; ctx.lineTo(x + Math.cos(a) * r * .34, y + Math.sin(a) * r * .34); } ctx.closePath(); ctx.fillStyle = K.ink; ctx.fill();
  for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * Math.PI * 2 / 5; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r * .34, y + Math.sin(a) * r * .34); ctx.lineTo(x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8); ctx.lineWidth = Math.max(2, r * .07); ctx.strokeStyle = K.ink; ctx.stroke(); }
}
function robotHead(x, y, s, t = 0) {
  withT(x, y, s, () => {
    rr(-4, -92, 8, 26, 3); fillStroke('#a9b1c2', 4, K.ink); circle(0, -96, 10, K.red, 4);
    rr(-62, -66, 124, 110, 20); fillStroke('#c9d1de', 6, K.ink); for (const sd of [-1, 1]) { rr(sd * 62 - (sd > 0 ? 0 : 16), -36, 16, 44, 6); fillStroke('#a9b1c2', 5, K.ink); }
    for (const ex of [-26, 26]) { circle(ex, -24, 18, '#1d2b3a', 5); circle(ex, -24, 9, '#5ff0ff', 0); }
    rr(-34, 8, 68, 22, 6); fillStroke('#1d2b3a', 4, K.ink); for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(k * 12, 10); ctx.lineTo(k * 12, 28); ctx.lineWidth = 3; ctx.strokeStyle = '#5ff0ff'; ctx.stroke(); }
  });
}
function optIcon(i) { // cruce 7
  if (i === 0) { sneaker(0, 26, .52, K.gold); gem(-30, -40, .9); starPath(40, -50, 18); fillStroke('#fff', 4, K.ink); }
  if (i === 1) globeIcon();
  if (i === 2) { shirt(-22, 0, .82, K.orange, false); txt('7', -22, 6, 40, '#fff', 'center', { stroke: 7, strokeColor: K.ink }); soccerBall(42, 34, 30); }
  if (i === 3) robotHead(0, 16, .85);
}

// ----- tablero -----
function drawWorld(t) {
  ctx.drawImage(BG.world, WX0, WY0);
  trophyTrails(BR7); trophy(TROPHY[0], TROPHY[1], 1, t);
  // capítulo 6 (ya recorrido)
  road([OLD6[0].x, OLD6[0].y], [OLD6[1].x, OLD6[1].y]); road([OLD6[1].x, OLD6[1].y], F6);
  plusTile(OLD6[0].x, OLD6[0].y, OLD6[0].v); periodTile(OLD6[1].x, OLD6[1].y, 'FIN DE MES', OLD6[1].v);
  for (const T of OLD6) check(T.x + 82, T.y - 58);
  // camino nuevo
  road(A7, Q7, 70); road(Q7, P3, 70); road(P3, MONTH7, 70); road(MONTH7, F7);
  drawOldFork(F6, BR6, 3, t, XT, 'CRUCE 6', optIcon6, D1, 14.0);
  if (t < T_MONTH) qTile(MONTH7[0], MONTH7[1]); else withT(MONTH7[0], MONTH7[1], pop(t, T_MONTH, .35), () => periodTile(0, 0, 'FIN DE MES', '$75.000'));
  stateTile(P3[0], P3[1], t, 26.2, 31.6, () => eventTile(K.orange, '#c96f0a', () => truck(0, 30, .42, false), 'PEDIDO'), '+$60.000');
  stateTile(Q7[0], Q7[1], t, 14.5, 25.3, () => eventTile(K.purple, '#6a40c9', () => { shoeTop(-26, 0, .42, K.orange, true); shoeTop(26, 0, .42, K.orange, true); }, 'EL LOTE'), '¡500 PARES!');
  for (const [p, tc] of [[Q7, 25.7], [P3, 32.0], [MONTH7, 40.0]]) if (t > tc) check(p[0] + 82, p[1] - 58);
  drawNewFork(F7, BR7, t, 'CRUCE 7', optIcon);
  const P = hopPos(HOPS, t, F6);
  pawn(P.pos[0], P.pos[1] - P.lift, 1, P.sq, t < 6.9 ? 'wow' : 'smile', t);
}

// ----- utilería de la fábrica -----
// zapato visto desde arriba (punta hacia arriba). Izquierdo: el dedo gordo queda a la derecha.
function shoeTop(x, y, s, col = K.orange, left = true, rot = 0, o = {}) {
  withT(x, y, s, () => {
    if (!left) ctx.scale(-1, 1);
    ctx.beginPath(); ctx.moveTo(0, 122);
    ctx.quadraticCurveTo(-48, 114, -50, 60);
    ctx.bezierCurveTo(-54, 10, -66, -40, -58, -82);
    ctx.bezierCurveTo(-50, -124, -8, -142, 20, -132);
    ctx.bezierCurveTo(50, -122, 58, -94, 50, -58);
    ctx.bezierCurveTo(42, -18, 22, 12, 28, 52);
    ctx.quadraticCurveTo(36, 114, 0, 122); ctx.closePath();
    if (o.print) { ctx.fillStyle = o.print; ctx.fill(); return; }
    fillStroke(col, 7, K.ink);
    ctx.save(); ctx.clip(); ctx.beginPath(); ctx.ellipse(0, -112, 70, 40, 0, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.ellipse(-2, 66, 24, 38, 0, 0, 7); fillStroke('#2a2f3d', 5, K.ink);
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-20, -52 + k * 18); ctx.lineTo(18, -46 + k * 18); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.stroke(); }
  }, rot);
  if (o.tag) withT(x, y + 4 * s, s, () => { rr(-44, -22, 88, 44, 14); fillStroke(o.tagCol || K.red, 5, K.ink); txt(o.tag, 0, 2, 26, '#fff'); });
}
function buildFactory() { // nave de la fábrica: ventanas en diente de sierra, tubos y franja de seguridad
  return onCanvas(off(W, H), () => {
    ctx.drawImage(buildRoom('#cdd6e3', 'rgba(255,255,255,.16)'), 0, 0);
    for (let k = 0; k < 4; k++) { const x = -20 + k * 290; ctx.beginPath(); ctx.moveTo(x, 330); ctx.lineTo(x + 290, 190); ctx.lineTo(x + 290, 330); ctx.closePath(); fillStroke('#bfe6ff', 7, K.ink); ctx.beginPath(); ctx.moveTo(x + 60, 300); ctx.lineTo(x + 140, 262); ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineCap = 'round'; ctx.stroke(); }
    rr(-10, 330, W + 20, 26, 0); fillStroke('#8a90a0', 6, K.ink);
    for (const [x, w] of [[70, 26], [990, 30]]) { rr(x, 356, w, 940, 0); fillStroke('#a9b1c2', 6, K.ink); for (let y = 460; y < 1290; y += 210) { rr(x - 8, y, w + 16, 22, 6); fillStroke('#8a90a0', 5, K.ink); } }
    rr(-10, 420, W + 20, 30, 15); fillStroke('#ff9a1a', 6, K.ink);
    ctx.save(); rr(-10, 1240, W + 20, 50, 0); ctx.clip(); ctx.fillStyle = K.gold; ctx.fillRect(0, 1240, W, 50); ctx.fillStyle = K.ink; for (let x = -60; x < W + 60; x += 70) { ctx.beginPath(); ctx.moveTo(x, 1290); ctx.lineTo(x + 35, 1240); ctx.lineTo(x + 70, 1240); ctx.lineTo(x + 35, 1290); ctx.closePath(); ctx.fill(); } ctx.restore();
    const g = ctx.createLinearGradient(0, 1320, 0, H); g.addColorStop(0, '#a3abb9'); g.addColorStop(1, '#7f8796'); ctx.fillStyle = g; ctx.fillRect(0, 1320, W, H - 1320);
    ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.lineWidth = 4; for (let y = 1390; y < H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  });
}
// máquina de zapatos usada (base en y = 0)
function shoeMachine(x, y, s, t, run = 0, col = '#8a90a0') {
  const sh = run ? 3 * Math.sin(t * 40) : 0;
  withT(x + sh, y, s, () => {
    for (const fx of [-130, 110]) { rr(fx, -16, 20, 16, 3); fillStroke('#3a3f4d', 4, K.ink); }
    rr(-160, -300, 320, 286, 18); fillStroke(col, 7, K.ink);
    ctx.beginPath(); ctx.moveTo(-90, -300); ctx.lineTo(-120, -390); ctx.lineTo(120, -390); ctx.lineTo(90, -300); ctx.closePath(); fillStroke('#a9b1c2', 7, K.ink);
    rr(-120, -260, 150, 110, 12); fillStroke('#1d2b3a', 6, K.ink);
    for (let k = 0; k < 3; k++) circle(-90 + k * 45, -226, 13, [K.red, K.gold, K.green][k], 4);
    if (run) { const on = Math.floor(t * 8) % 3; circle(-90 + on * 45, -226, 13, '#fff', 4); }
    rr(-100, -190, 110, 22, 6); fillStroke('#3a3f4d', 4, K.ink); rr(-98, -188, 106 * (run ? (.5 + .5 * Math.sin(t * 5)) : .3), 18, 5); ctx.fillStyle = K.green; ctx.fill();
    withT(90, -210, 1, () => { circle(0, 0, 44, '#c9d1de', 6); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + (run ? t * 4 : 0); rr(Math.cos(a) * 44 - 9, Math.sin(a) * 44 - 9, 18, 18, 4); fillStroke('#c9d1de', 4, K.ink); } circle(0, 0, 16, '#8a90a0', 5); });
    rr(-140, -120, 280, 70, 10); fillStroke('#3a3f4d', 6, K.ink); rr(-120, -102, 240, 34, 8); ctx.fillStyle = '#16202e'; ctx.fill();
    withT(-96, -330, 1, () => { rr(-62, -24, 124, 48, 10); fillStroke(K.red, 5, K.ink); txt('USADA', 0, 2, 26, '#fff'); }, -.12);
    for (const [rx, ry] of [[-130, -40], [120, -150], [40, -30]]) { ctx.beginPath(); ctx.arc(rx, ry, 10, 0, 7); ctx.fillStyle = 'rgba(160,90,40,.55)'; ctx.fill(); }
  });
}
function hardHat(x, y, s, col = K.gold) { withT(x, y, s, () => { ctx.beginPath(); ctx.arc(0, -184, 46, Math.PI, 0); ctx.closePath(); fillStroke(col, 6, K.ink); rr(-60, -190, 120, 14, 7); fillStroke(col, 5, K.ink); rr(-7, -228, 14, 40, 6); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill(); }); }
function worker(x, y, s, c, t, o = {}) { pawnChar(x, y, s, { c, t, shadow: false, ...o }); hardHat(x, y - (o.jump || 0), s); }
function truck(x, y, s, label = true) {
  withT(x, y, s, () => {
    rr(-300, -400, 400, 350, 14); fillStroke('#fff', 7, K.ink);
    if (label) { rr(-280, -380, 360, 150, 12); ctx.fillStyle = K.blue; ctx.fill(); txt('CADENA DE', -100, -335, 44, '#fff'); txt('TIENDAS', -100, -275, 62, '#fff'); }
    else { rr(-250, -320, 300, 160, 10); ctx.fillStyle = K.blue; ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(110, -50); ctx.lineTo(110, -220); ctx.lineTo(200, -220); ctx.lineTo(250, -140); ctx.lineTo(250, -50); ctx.closePath(); fillStroke(K.red, 7, K.ink);
    ctx.beginPath(); ctx.moveTo(140, -200); ctx.lineTo(192, -200); ctx.lineTo(226, -146); ctx.lineTo(140, -146); ctx.closePath(); fillStroke('#bfe6ff', 5, K.ink);
    rr(-310, -60, 570, 26, 8); fillStroke('#3a3f4d', 6, K.ink);
    for (const wx of [-220, -100, 170]) { circle(wx, -26, 40, '#2a2f3d', 7); circle(wx, -26, 16, '#c9d1de', 5); }
  });
}
function orderCard(x, y, s) {
  withT(x, y, s, () => {
    ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(-180, -150, 360, 300, 20); ctx.fill();
    rr(-190, -160, 360, 300, 20); fillStroke('#fff', 7, K.ink);
    rr(-190, -160, 360, 70, [20, 20, 0, 0]); fillStroke(K.red, 7, K.ink); txt('PEDIDO', -10, -124, 44, '#fff');
    txt('2.000', -10, -20, 92, K.ink); txt('PARES', -10, 62, 46, '#556');
  }, .06);
}
function shoeMold(x, y, s, sx) { // molde de metal con la forma del zapato
  withT(x, y, s, () => {
    rr(-150, -210, 300, 420, 26); fillStroke('#a9b1c2', 8, K.ink); rr(-124, -184, 248, 368, 18); fillStroke('#8a90a0', 5, K.ink);
    for (const [bx, by] of [[-126, -186], [126, -186], [-126, 186], [126, 186]]) circle(bx, by, 10, '#c9d1de', 4);
    shoeTop(0, 0, 1.15, '#2a2f3d', true, 0);
  }, 0, sx);
}
function scTeaser(lt, t) { // GANCHO — se entiende sin sonido: tu fábrica, lote 1, todos izquierdos
  ctx.drawImage(BG.factB, 0, 0); dim(.12);
  const r = rng(11);
  for (let i = 0; i < 34; i++) { const x = 60 + r() * 960, y = 960 + r() * 330 + (i % 4) * 20; shoeTop(x, y + 4 * Math.sin(t * 3 + i), .62, [K.orange, K.pink, K.blue, K.green, K.purple][i % 5], true, r() * .9 - .45); }
  for (let i = 0; i < 5; i++) { const u = ((t * .8 + i / 5) % 1); shoeTop(180 + i * 180, 640 + u * 360, .55, [K.orange, K.pink, K.blue, K.green, K.purple][i], true, u * 1.5 - .7); }
  const g = ctx.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, 'rgba(10,14,30,.85)'); g.addColorStop(1, 'rgba(10,14,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 760);
  pill(540, 240, 1, 'TU FÁBRICA · LOTE 1', K.gold, K.ink, 44, -.02);
  withT(540, 400, 1, () => txt('500 ZAPATOS', 0, 0, 120, '#fff', 'center', { stroke: 22, strokeColor: K.ink }), -.03);
  withT(540, 545, 1 + .03 * Math.sin(t * 7), () => txt('DERECHOS: 0', 0, 0, 110, K.red, 'center', { stroke: 22, strokeColor: K.ink }), -.03);
  if (t > 2.3) stamp(540, 820, pop(t, 2.3, .3), '¡TODOS IZQUIERDOS!', K.red, .06, 64);
  vignette(.35);
}
function scSetup(lt, t) { // compras máquinas usadas y contratas a 5 trabajadores
  ctx.drawImage(BG.factB, 0, 0); dim(.1);
  const d1 = eOut(seg(lt, .4, .75)), sq1 = lt > .75 && lt < .95 ? 1 - .1 * Math.sin(Math.PI * seg(lt, .75, .95)) : 1;
  withT(330, lerp(-500, 1290, d1), 1, () => { ctx.scale(1 / Math.sqrt(sq1), sq1); shoeMachine(0, 0, 1.05, t, 0); });
  const d2 = eOut(seg(lt, .9, 1.25)), sq2 = lt > 1.25 && lt < 1.45 ? 1 - .1 * Math.sin(Math.PI * seg(lt, 1.25, 1.45)) : 1;
  withT(790, lerp(-500, 1290, d2), 1, () => { ctx.scale(1 / Math.sqrt(sq2), sq2); shoeMachine(0, 0, .85, t, 0, '#9aa0b0'); });
  if (lt < 2.1) pill(540, 560, pop(lt, .5, .3), 'MÁQUINAS USADAS', '#fff', K.ink, 40, -.02);
  // los 5 trabajadores entran
  const cols = ['yellow', 'teal', 'orange', 'green', 'blue'];
  for (let i = 0; i < 5; i++) { const u = eOut(seg(lt, 2.0 + i * .12, 2.6 + i * .12)); if (u <= 0) continue; worker(lerp(1250, 330 + i * 120, u), 1330 - (i % 2) * 24, .8, cols[i], t + i, { pose: lt > 2.9 ? 'up' : 'idle', face: 'happy', jump: lt > 2.9 ? 14 * Math.abs(Math.sin(t * 7 + i)) : 0 }); }
  if (lt > 2.4 && lt < 4.2) { commentCard(540, 600, pop(lt, 2.4, .3) * 1.45, MARK[2], MARK[0], MARK[1], -.02, 660); stamp(600, 790, pop(lt, 3.0, .3), '¡SÍ: 5 TRABAJADORES!', '#2f9e5a', .05, 50); }
  const pay = 4.2;
  if (lt > pay) { bigNum(540, 640, pop(lt, pay, .3) * (1 + .03 * Math.sin(t * 9)), '-' + money(countAt(lt, pay, pay + .7, 0, 30000)), K.red, 150); pill(540, 780, pop(lt, pay + .9), 'TE QUEDAN $15.000', '#1d2b3a', K.red, 36, .02); }
  pawnChar(150, 1340, 1.2, { pose: lt > pay ? 'sad' : lt > 2.9 ? 'up' : 'idle', face: lt > pay ? 'wow' : 'happy', sweat: lt > pay, t, shadow: false });
  vignette(.35);
}
function belt(x0, x1, y, t) { rr(x0, y, x1 - x0, 34, 17); fillStroke('#3a3f4d', 6, K.ink); for (let x = x0 + 24; x < x1 - 10; x += 48) { const xx = x0 + 24 + ((x - x0 - 24 + t * 160) % (x1 - x0 - 48)); circle(xx, y + 17, 9, '#8a90a0', 3); } rr(x0 + 20, y + 34, 14, 70, 4); fillStroke('#8a90a0', 4, K.ink); rr(x1 - 34, y + 34, 14, 70, 4); fillStroke('#8a90a0', 4, K.ink); }
function scLote(lt, t) {
  const SC = [K.orange, K.pink, K.blue, K.green, K.purple];
  if (lt < REV) { // primer lote: la máquina escupe 500 zapatos
    ctx.drawImage(BG.factB, 0, 0); dim(.1);
    shoeMachine(250, 1150, .9, t, 1);
    belt(380, 1060, 1080, t);
    for (let i = 0; i < 6; i++) { const u = ((lt * .55 + i / 6) % 1); sneaker(420 + u * 620, 1052, .55, SC[i % 5]); }
    pill(540, 560, pop(lt, .9, .3), 'ZAPATOS FABRICADOS', '#fff', K.ink, 36, -.02);
    bigNum(540, 760, pop(lt, .9, .3) * (lt > 1.3 && lt < 2.6 ? 1 + .04 * Math.sin(t * 30) : 1), String(countAt(lt, 1.3, 2.6, 0, 500)), K.gold, 260);
    pawnChar(160, 1340, 1.15, { pose: 'up', face: 'happy', t, shadow: false, jump: 20 * Math.abs(Math.sin(t * 8)) });
    vignette(.35);
    return;
  }
  if (lt < CIRC) { // todos del pie izquierdo
    const l2 = lt - REV;
    ctx.drawImage(BG.factB, 0, 0); dim(.25);
    const r = rng(21); for (let i = 0; i < 26; i++) shoeTop(80 + r() * 920, 1010 + r() * 280, .5, SC[i % 5], true, r() * .8 - .4);
    shoeTop(400, 760, pop(l2, .1, .3) * 1.35, K.orange, true, 0, { tag: 'IZQ' });
    shoeTop(680, 760, pop(l2, .35, .3) * 1.35, K.orange, true, 0, { tag: 'IZQ' });
    if (l2 > .9) stamp(540, 520, pop(l2, .9, .3), '¡TODOS IZQUIERDOS!', K.red, -.05, 60);
    counterPill(540, 1010, pop(l2, 1.3), 'DERECHOS', '0', K.red);
    pawnChar(150, 1340, 1.15, { pose: 'sad', face: 'wow', sweat: true, t, shadow: false });
    vignette(.4); flashCut(lt, REV);
    return;
  }
  if (lt < FIX) { // con dos zapatos izquierdos caminas en círculos
    const l3 = lt - CIRC, cx = 540, cy = 860, rx = 300, ry = 110;
    ctx.drawImage(BG.factB, 0, 0); dim(.12);
    ctx.beginPath(); ctx.ellipse(cx, cy, rx + 50, ry + 30, 0, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fill();
    const a = -Math.PI / 2 + l3 * 2.6;
    for (let k = 1; k < 18; k++) { const b = a - k * .34; if (b < -Math.PI / 2) break; const px = cx + rx * Math.cos(b), py = cy + ry * Math.sin(b), tan = Math.atan2(ry * Math.cos(b), -rx * Math.sin(b)); withT(px, py, 1, () => { ctx.scale(1, .5); shoeTop(0, 0, .3, null, true, tan + Math.PI / 2, { print: `rgba(22,32,46,${.5 - k * .025})` }); }); }
    const px = cx + rx * Math.cos(a), py = cy + ry * Math.sin(a), sc = 1.0 + .12 * Math.sin(a);
    pawnChar(px, py + 70, sc, { pose: 'up', face: 'wow', t, shadow: true, jump: 16 * Math.abs(Math.sin(t * 9)) });
    for (let k = 0; k < 3; k++) { const b = t * 5 + k * 2.1; starPath(px + Math.cos(b) * 70 * sc, py + 70 - 250 * sc + Math.sin(b) * 18, 18); fillStroke(K.gold, 4, K.ink); }
    counterPill(540, 480, pop(l3, .3), 'VUELTAS', String(Math.max(0, Math.floor(l3 * 2.6 / (Math.PI * 2) + .25)) + 1), K.purple);
    vignette(.35); flashCut(lt, CIRC);
    return;
  }
  // el molde estaba al revés: lo volteas y salen los derechos
  const l4 = lt - FIX, R0 = RIGHT - FIX, flip = seg(l4, .8, 1.5), sx = Math.cos(Math.PI * flip);
  ctx.drawImage(BG.factB, 0, 0); dim(.12);
  shoeMold(290, 820, .82 + .04 * (1 - Math.abs(sx)), sx);
  if (l4 < .8) stamp(290, 560, pop(l4, .15, .3), 'AL REVÉS', K.red, -.08, 50);
  if (flip > 0 && flip < 1) { ctx.beginPath(); ctx.arc(290, 820, 230, -2.4, -.7); ctx.lineWidth = 14; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.stroke(); }
  for (let i = 0; i < 6; i++) {
    const x = 640 + (i % 2) * 190, y = 640 + Math.floor(i / 2) * 190, c = SC[i % 5];
    shoeTop(x - 38, y, .5, c, true);
    const s = pop(l4, R0 + i * .12, .3); if (s > 0) shoeTop(x + 38, y, .5 * s, c, false);
  }
  if (l4 > R0 + .9) { stamp(540, 520, pop(l4, R0 + .9, .3), '¡500 PARES!', '#2f9e5a', -.05, 64); confetti(t, D2 + RIGHT + .9, 80, 8, [K.green, K.gold, '#fff']); }
  pawnChar(150, 1340, 1.15, { pose: l4 > R0 ? 'up' : 'idle', face: l4 > R0 ? 'happy' : 'smile', t, shadow: false, jump: l4 > R0 ? 26 * Math.abs(Math.sin(t * 9)) : 0 });
  vignette(.3); flashCut(lt, FIX);
}
function scPedido(lt, t) { // una cadena de tiendas te pide 2.000 pares
  const c0 = 2.3, c1 = 3.9, cash = 4.1;
  ctx.drawImage(BG.factB, 0, 0); dim(.1);
  const tin = eOut(seg(lt, .6, 1.4)), tx = lerp(1500, 720, tin) + (lt > 1.4 && lt < 1.6 ? 6 * Math.sin(t * 60) : 0);
  truck(tx, 1300, 1, true);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) shoeBox(110 + c * 128, 1262 - r * 74, .82);
  for (let i = 0; i < 12; i++) { const u = seg(lt, c0 - .2 + i * .14, c0 + .25 + i * .14); if (u > 0 && u < 1) shoeBox(lerp(240, tx - 150, u), lerp(1000, 960, u) - 4 * 150 * u * (1 - u), .8); }
  if (lt > 1.0 && lt < cash) orderCard(800, 650, pop(lt, 1.0, .3) * .85);
  if (lt < cash) { pill(360, 560, pop(lt, c0 - .4, .3), 'PARES ENVIADOS', '#fff', K.ink, 32, -.02); bigNum(360, 740, pop(lt, c0 - .4, .3) * (lt > c0 && lt < c1 ? 1 + .04 * Math.sin(t * 30) : 1), money(countAt(lt, c0, c1, 0, 2000)).slice(1), K.gold, 200); }
  else { stamp(540, 560, pop(lt, cash, .3), '¡PEDIDO ENTREGADO!', '#2f9e5a', -.05, 56); bigNum(540, 770, pop(lt, cash, .3) * (1 + .03 * Math.sin(t * 9)), '+$60.000', K.green, 170); confetti(t, D3 + cash, 90, 7, [K.green, K.gold, '#fff', K.pink]); }
  pawnChar(250, 1345, 1.0, { pose: lt > cash ? 'up' : 'give', face: 'happy', t, shadow: false, jump: lt > cash ? 30 * Math.abs(Math.sin(t * 9)) : 0 });
  vignette(.3);
}
const SCENES = { teaser: scTeaser, setup: scSetup, lote: scLote, pedido: scPedido };
function buildScenes() { BG.factB = blurred(buildFactory(), 5); }

// ----- dato real: economía de escala -----
function factScale(t) {
  pill(0, -205, pop(t, T_FACT + .5), 'LAS MÁQUINAS CUESTAN $10.000', '#fff', K.ink, 28);
  const col = (x, head, hc, per, h, t0) => {
    const s = pop(t, t0, .3); if (s <= 0) return;
    withT(x, -125, s, () => { const w = tw(head, 30) + 44; rr(-w / 2, -26, w, 52, 26); fillStroke(hc, 5, K.ink); txt(head, 0, 2, 30, '#fff'); });
    const g = h * eOut(seg(t, t0 + .1, t0 + .6));
    rr(x - 70, 140 - Math.max(10, g), 140, Math.max(10, g), 12); fillStroke(hc, 6, K.ink);
    withT(x, 140 - Math.max(10, g) - 40, s, () => txt(per, 0, 0, 52, hc, 'center', { stroke: 10, strokeColor: K.ink }));
    txt('POR PAR', x, 170, 24, K.ink);
  };
  col(-200, '÷ 100 PARES', K.red, '$100', 150, T_FACT + 1.0); col(200, '÷ 2.000 PARES', '#2f9e5a', '$5', 10, T_FACT + 1.8);
  if (t > 38.0) { withT(0, 225, pop(t, 38.0), () => txt('ECONOMÍA DE ESCALA', 0, 0, 62, K.gold, 'center', { stroke: 12, strokeColor: K.ink })); withT(0, 274, pop(t, 38.3), () => txt('más pares = cada uno sale más barato', 0, 0, 28, '#556', 'center', { weight: 800 })); }
}

// ----- capas sobre el tablero -----
function overlays(t) {
  voteResult(t, T_RES - .2, 6.95, { title: '¡GANÓ LA D!', col: K.purple, score: '8 VOTOS A 1 · LOS PRIMEROS EN VOTAR', cards: VOTES });
  periodEnd(t, T_MONTH, T_FACT + .1, '¡$75.000!', 'DE $45.000 A $75.000 EN 1 MES');
  factPanel(t, T_FACT, T_FORK - .1, 'DATO REAL', 600, () => factScale(t));
  if (t > T_FORK + .4 && t < OPT_T[0] + .1) burst(540, 600, pop(t, T_FORK + .4) * (1 - seg(t, OPT_T[0] - .2, OPT_T[0] + .1)), -.05, '¡NUEVO CRUCE!', 80, K.blue, '#fff', 6);
  optionCards(t, BR7, optIcon);
  endScreen(t, E, BR7, EP.end);
}

// ----- miniatura -----
function drawThumb() {
  const t = 20.0;
  ctx.drawImage(BG.factB, 0, 0); dim(.1);
  const r = rng(31); for (let i = 0; i < 26; i++) shoeTop(60 + r() * 960, 1060 + r() * 460, .8, [K.orange, K.pink, K.blue, K.green, K.purple][i % 5], true, r() * .9 - .45);
  shoeTop(330, 1180, 1.6, K.orange, true, -.1, { tag: 'IZQ' }); shoeTop(750, 1180, 1.6, K.orange, true, .1, { tag: 'IZQ' });
  pawnChar(190, 1860, 1.35, { pose: 'sad', face: 'wow', sweat: true, t, shadow: false });
  const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(10,14,30,.9)'); g.addColorStop(1, 'rgba(10,14,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 900);
  pill(540, 150, 1, 'TU CAMINO AL MILLÓN · CAP. 7', '#fff', K.ink, 34);
  bigNum(540, 320, 1, 'MI FÁBRICA HIZO', '#fff', 104);
  bigNum(540, 480, 1, '500 ZAPATOS…', K.gold, 118);
  stamp(540, 680, 1.15, '¡TODOS IZQUIERDOS!', K.red, -.05, 64);
  withT(600, 1690, 1, () => { rr(-380, -70, 760, 140, 70); fillStroke('#1d2b3a', 9, K.gold); txt('$45.000', -200, 4, 70, '#fff'); txt('→', -10, 0, 74, K.gold); txt('$75.000', 205, 4, 80, K.green, 'center', { stroke: 12, strokeColor: K.ink }); });
  vignette(.3);
}

// ----- efectos de sonido propios del capítulo (tiempo de historia; los saltos, inmersiones, dinero, opciones y final los pone el motor) -----
const SFX = [
  [0, 'boom', .3], [0, 'popbig', .4], ...Array.from({ length: 10 }, (_, i) => [.2 + i * .2, 'tok', .08]), [2.3, 'thump', .5], [2.32, 'womp', .3], [2.35, 'popbig', .35],
  [4.0, 'popbig', .45], [4.05, 'tada', .25], ...VOTES.map((_, i) => [4.5 + i * .13, 'pop', .22]), [5.3, 'thump', .4], [5.3, 'crash', .1],
  [7.9, 'whoosh', .25], [8.25, 'thump', .55], [8.27, 'crash', .12], [8.75, 'thump', .5], [8.77, 'boing', .15], [8.1, 'pop', .3],
  ...Array.from({ length: 5 }, (_, i) => [9.6 + i * .12, 'pop', .2]), [10.0, 'popbig', .3], [10.55, 'ting', .12], [10.6, 'popbig', .3],
  [11.7, 'thump', .45], [11.75, 'swish', .2], [11.9, 'swish', .15],
  ...Array.from({ length: 14 }, (_, i) => [14.9 + i * .17, 'tok', .1]), [15.6, 'popbig', .3], [17.4, 'thump', .55], [17.42, 'womp', .3], [17.7, 'popbig', .3], [17.95, 'popbig', .3], [18.3, 'crash', .1],
  ...Array.from({ length: 6 }, (_, i) => [19.4 + i * .3, 'boing', .1]),
  [21.3, 'thump', .4], [21.35, 'popbig', .3], [21.9, 'whoosh', .35], [22.2, 'ting', .14],
  ...Array.from({ length: 6 }, (_, i) => [23.1 + i * .12, 'pop', .22]), [24.0, 'tada', .25], [24.0, 'applause', .12],
  [26.8, 'popbig', .35], [26.9, 'whoosh', .3], [27.65, 'thump', .3], [27.9, 'popbig', .35], [27.95, 'ting', .12],
  ...Array.from({ length: 12 }, (_, i) => [28.5 + i * .14, 'swish', .08]), ...Array.from({ length: 16 }, (_, i) => [28.6 + i * .1, 'tok', .1]),
  [30.4, 'thump', .5], [30.45, 'tada', .25], [30.4, 'applause', .18], [30.5, 'cashreg', .2],
  [32.6, 'popbig', .45], [32.62, 'tada', .3], [32.65, 'applause', .2], [33.2, 'pop', .3],
  [34.7, 'popbig', .4], [35.0, 'ting', .14], [35.2, 'pop', .3], [35.7, 'pop', .3], [36.0, 'swish', .2], [36.5, 'pop', .3], [36.9, 'swish', .2], [38.0, 'thump', .4], [38.02, 'tada', .2],
  [40.4, 'whoosh', .3], [40.5, 'chord', .3], [40.45, 'popbig', .35],
];
