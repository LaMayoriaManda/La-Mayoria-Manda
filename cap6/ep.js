// ===== "Tu camino al millón" — Capítulo 6: tu propia tienda (ganó la A, 6 a 0) =====
// Solo datos + mundo + escenas. Todo lo demás vive en ../motor/core.js.
const EP = {
  lang: 'es', id: 'cap6', seed: 61, hudFrom: 3.75,
  T: { goal: 'META $1M', tag: 'CAP. 6', vote: 'VOTA: LOS PRIMEROS SALEN EN EL CAP. 7', comment: 'COMENTA TU LETRA', firstNext: 'LOS PRIMEROS SALEN EN EL CAP. 7', sub: 'SUSCRÍBETE', subd: 'SUSCRITO ✓' },
  keyw: new Set(['todo', 'tienda', 'nadie', 'ganó', 'cero', 'alquiler', 'vitrinas', 'baño', 'zapato', 'gigante', 'bailas', 'funciona', 'llena', 'real', 'costo', 'fijo', 'cruce', 'marca', 'internet', 'fábrica', 'segunda', 'letra', 'suscríbete']),
  voiceStyle: 'Energetic, charismatic narrator of a viral YouTube Shorts story series, neutral Latin American Spanish accent. Brisk but clear pace like a storyteller hooking the viewer. Build suspense before every number, take short dramatic pauses at each ellipsis, sound excited on wins, playful on funny moments and a bit deflated on setbacks. End questions with real curiosity.',
};

// ----- mundo -----
const OLD5 = [{ x: 340, y: -4450, v: '+$13.000' }, { x: 560, y: -4640, v: '$25.000', month: true }];
const F5 = [540, -4870];
const BR5 = [ // cruce 5 (ya votado): ganó la A
  { L: 'A', col: K.blue, p: [190, -5090], q: [150, -5330] }, { L: 'B', col: K.pink, p: [420, -5170] },
  { L: 'C', col: K.orange, p: [660, -5170] }, { L: 'D', col: K.purple, p: [890, -5090] },
];
const A6 = BR5[0].p, Q6 = BR5[0].q, P2 = [330, -5560], MONTH6 = [560, -5760], F6 = [540, -5990];
const BR6 = [
  { L: 'A', name: 'SEGUNDA TIENDA', short: 'TIENDA 2', col: K.blue, p: [190, -6210], q: [150, -6450], l1: 'El doble de ventas…', l2: '…y el doble de alquiler' },
  { L: 'B', name: 'TU PROPIA MARCA', short: 'MARCA', col: K.pink, p: [420, -6290], q: [400, -6530], l1: 'Ganas más por par…', l2: '…si se pone de moda' },
  { L: 'C', name: 'VENDER POR INTERNET', short: 'INTERNET', col: K.orange, p: [660, -6290], q: [680, -6530], l1: 'Vendes en todo el país…', l2: '…y llueven devoluciones' },
  { L: 'D', name: 'TU PROPIA FÁBRICA', short: 'FÁBRICA', col: K.purple, p: [890, -6210], q: [930, -6450], l1: 'Los fabricas tú…', l2: '…si aprendes a hacerlos' },
];
const TROPHY = [540, -7720];
const WX0 = -700, WY0 = -8400, WW = 2500, WH = 4700;
const LAKES = [[60, -4700, 120, 66, .1], [1000, -4560, 110, 60, -.2], [990, -5560, 120, 66, -.3], [40, -5820, 110, 62, .2], [80, -6900, 120, 66, .1], [990, -7000, 110, 60, -.2]];
const WORLD_PATH = [[[OLD5[0].x, OLD5[0].y], [OLD5[1].x, OLD5[1].y]], [[OLD5[1].x, OLD5[1].y], F5], ...BR5.map(b => [F5, b.p]), [A6, Q6], [Q6, P2], [P2, MONTH6], [MONTH6, F6], ...BR6.flatMap(b => [[F6, b.p], [b.p, b.q]])];

// ----- línea de tiempo (segundos de historia; la voz lo re-sincroniza frase por frase) -----
const T_RES = 4.2, XT = 5.3;                    // resultado del voto · se tachan B, C y D
const HOPS = [[6.9, F5, A6], [14.0, A6, Q6], [25.7, Q6, P2], [32.0, P2, MONTH6], [40.0, MONTH6, F6]];
const MONEY = [[0, 25000], [12.4, 5000], [30.4, 45000]];
const DELTAS = [[12.4, '-$20.000', K.red, false], [30.4, '+$40.000', K.green, false]];
const CAM = [
  [0, 470, -5090, 1], [13.9, 470, -5090, 1], [14.5, 330, -5330, 1], [25.6, 330, -5330, 1], [26.2, 400, -5500, 1], [31.9, 400, -5500, 1],
  [32.6, 520, -5700, 1], [39.9, 520, -5700, 1], [40.6, 540, -5990, .95], [41.3, 540, -6220, .86], [99, 540, -6220, .86],
];
const D1 = 7.5, D2 = 14.6, D3 = 26.3;          // inicio de cada escena
const DAY2 = 2.5, IDEA = 6.6;                  // partes de la escena 2 (segundos locales)
const DIVES = [
  { p: () => F5, a: -1, b: -.55, c: 3.75, d: 4.2, f: 'teaser' },
  { p: () => A6, a: D1, b: D1 + .45, c: 13.6, d: 14.0, f: 'setup' },
  { p: () => Q6, a: D2, b: D2 + .45, c: 25.3, d: 25.7, f: 'vacia' },
  { p: () => P2, a: D3, b: D3 + .45, c: 31.6, d: 32.0, f: 'llena' },
];
const T_MONTH = 32.5, T_FACT = 34.7, T_FORK = 40.0;
const OPT_T = [41.4, 43.4, 45.4, 47.4, 49.4];
const E = OPT_T[4], T_COM = E + .9, T_SUB = E + 2.2;
EP.end = { ask: '¿QUÉ HACES?', tCom: T_COM, tFirst: T_COM + 1.0, tSub: T_SUB };
EP.musicDips = [[14.6, 17.0], [19.3, 21.1]];
const END = 54.6;
const SECTIONS = [[0, 'EL VOTO'], [D1, 'ABRES TU TIENDA'], [D2, 'DÍA 1'], [D2 + DAY2, 'DÍA 2'], [D2 + IDEA, 'LA IDEA LOCA'], [D3, '¡SE LLENA!'], [T_MONTH, 'FIN DE MES'], [T_FACT, 'DATO REAL'], [T_FORK, 'CRUCE 6: TÚ DECIDES']];
// Guion: cada bloque es una tirada de voz; cada frase [inicio en la historia, subtítulo, (texto para la voz si lleva números)]
const BLOCKS = [
  { e: 3.7, c: [[.15, 'Pones todo en tu propia tienda…'], [2.3, 'y no entra nadie.']] },
  { e: 6.7, c: [[4.3, '¡Ganó la A,'], [5.3, 'seis a cero!']] },
  { e: 13.5, c: [[8.0, 'Alquilas un local en el centro.'], [10.0, 'Entre alquiler, vitrinas y 500 pares nuevos…', 'Entre alquiler, vitrinas y quinientos pares nuevos…'], [12.3, 'se van $20.000.', 'se van veinte mil dólares.']] },
  { e: 21.0, c: [[15.1, 'Día uno:'], [15.9, 'cero clientes.'], [17.2, 'Día dos:'], [18.0, 'entra un señor…'], [19.4, 'a preguntar por el baño.']] },
  { e: 25.2, c: [[21.3, 'Así que te disfrazas de zapato gigante…'], [23.6, 'y bailas en la puerta.']] },
  { e: 31.5, c: [[26.8, '¡Funciona!'], [27.6, 'La tienda se llena'], [28.8, 'y vendes los 500 pares:', 'y vendes los quinientos pares:'], [30.4, '¡$40.000!', '¡cuarenta mil dólares!']] },
  { e: 34.6, c: [[32.6, 'Cierras el mes con $45.000.', 'Cierras el mes con cuarenta y cinco mil dólares.']] },
  { e: 39.8, c: [[34.8, 'Dato real:'], [35.6, 'el alquiler se paga vendas o no vendas.'], [38.0, 'Se llama costo fijo.']] },
  { e: 41.3, c: [[40.5, 'Nuevo cruce.']] },
  { e: OPT_T[1] - .05, c: [[OPT_T[0] + .05, 'Camino A:'], [OPT_T[0] + .8, 'una segunda tienda.']] },
  { e: OPT_T[2] - .05, c: [[OPT_T[1] + .05, 'Camino B:'], [OPT_T[1] + .8, 'tu propia marca.']] },
  { e: OPT_T[3] - .05, c: [[OPT_T[2] + .05, 'Camino C:'], [OPT_T[2] + .8, 'vender por internet.']] },
  { e: OPT_T[4] - .05, c: [[OPT_T[3] + .05, 'Camino D:'], [OPT_T[3] + .8, 'tu propia fábrica.']] },
  { e: T_COM - .1, c: [[E + .1, '¿Qué haces?']] },
  { e: T_SUB - .1, c: [[T_COM, 'Comenta tu letra…']] },
  { e: END - .6, c: [[T_SUB, 'y suscríbete para votar en el próximo capítulo.']] },
];
// Comentarios REALES del Cap. 5, en el orden en que llegaron (los primeros en votar)
const VOTES = [['@HolaXD-n7g', 'La A', K.blue], ['@OsvaldoBurdiles-j6w', 'Yo digo que la primera', K.pink], ['@iansalas7085', 'Yo también como del arriba la A', K.green], ['@uhh_ahh', 'La A', K.orange], ['@Abdiel-q3u', 'A SI O SI', K.purple], ['@tomategamesYT', 'La A', '#21c4c4']];

// ----- iconos -----
function containerIcon() { rr(-70, -44, 140, 88, 6); fillStroke('#e8742c', 6, K.ink); for (let k = -50; k <= 50; k += 20) { ctx.beginPath(); ctx.moveTo(k, -36); ctx.lineTo(k, 36); ctx.lineWidth = 4; ctx.strokeStyle = '#a84a12'; ctx.stroke(); } txt('x3000', 0, 4, 30, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); }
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
function optIcon5(i) { // cruce 5
  if (i === 0) storeIcon(.95, K.blue);
  if (i === 1) containerIcon();
  if (i === 2) { starPath(0, 0, 58); fillStroke(K.gold, 6, K.ink); rr(-20, -30, 40, 64, 8); fillStroke('#1d1b26', 5, K.ink); circle(0, -8, 9, K.red, 0); }
  if (i === 3) { circle(0, 0, 56, '#f7b731', 7); circle(0, 0, 40, '#ffd36a', 4); ctx.beginPath(); ctx.moveTo(-26, 18); ctx.lineTo(-10, -6); ctx.lineTo(2, 8); ctx.lineTo(24, -26); ctx.lineWidth = 7; ctx.strokeStyle = K.green; ctx.lineJoin = 'round'; ctx.stroke(); }
}
function optIcon(i) { // cruce 6
  if (i === 0) { withT(-26, 14, .66, () => storeIcon(1, K.blue)); withT(30, -16, .66, () => storeIcon(1, K.red)); withT(56, 44, 1, () => { circle(0, 0, 22, K.gold, 5); txt('x2', 0, 2, 22, K.ink); }); }
  if (i === 1) { sneaker(0, 22, .52, K.pink); starPath(-8, -44, 30); fillStroke(K.gold, 5, K.ink); withT(52, -46, 1, () => { rr(-22, -14, 44, 28, 8); fillStroke('#fff', 4, K.ink); txt('TM', 0, 1, 18, K.ink); }, .2); }
  if (i === 2) laptopCart();
  if (i === 3) factoryIcon();
}

// ----- tablero -----
function drawWorld(t) {
  ctx.drawImage(BG.world, WX0, WY0);
  trophyTrails(BR6); trophy(TROPHY[0], TROPHY[1], 1, t);
  // capítulo 5 (ya recorrido)
  road([OLD5[0].x, OLD5[0].y], [OLD5[1].x, OLD5[1].y]); road([OLD5[1].x, OLD5[1].y], F5);
  plusTile(OLD5[0].x, OLD5[0].y, OLD5[0].v); periodTile(OLD5[1].x, OLD5[1].y, 'FIN DE MES', OLD5[1].v);
  for (const T of OLD5) check(T.x + 82, T.y - 58);
  // camino nuevo
  road(A6, Q6, 70); road(Q6, P2, 70); road(P2, MONTH6, 70); road(MONTH6, F6);
  drawOldFork(F5, BR5, 0, t, XT, 'CRUCE 5', optIcon5, D1, 14.0);
  // (de lejos a cerca)
  if (t < T_MONTH) qTile(MONTH6[0], MONTH6[1]); else withT(MONTH6[0], MONTH6[1], pop(t, T_MONTH, .35), () => periodTile(0, 0, 'FIN DE MES', '$45.000'));
  stateTile(P2[0], P2[1], t, 26.2, 31.6, () => eventTile(K.orange, '#c96f0a', () => { shoeBox(-36, 30, .48); shoeBox(36, 30, .48); shoeBox(0, -10, .48); }, 'VENTAS'), '+$40.000');
  stateTile(Q6[0], Q6[1], t, 14.5, 25.3, () => eventTile(K.purple, '#6a40c9', () => sneaker(0, 6, .5, K.gold, -.15), 'LA IDEA'), '¡IDEA!');
  for (const [p, tc] of [[Q6, 25.7], [P2, 32.0], [MONTH6, 40.0]]) if (t > tc) check(p[0] + 82, p[1] - 58);
  drawNewFork(F6, BR6, t, 'CRUCE 6', optIcon);
  const P = hopPos(HOPS, t, F5);
  pawn(P.pos[0], P.pos[1] - P.lift, 1, P.sq, t < 6.9 ? 'wow' : 'smile', t);
}

// ----- escenas -----
function buildShop() { // interior de la zapatería
  return onCanvas(off(W, H), () => {
    ctx.drawImage(buildRoom('#fde4bd', 'rgba(255,190,120,.22)'), 0, 0);
    const cols = [K.orange, K.pink, K.blue, K.green, K.purple, K.gold];
    for (let r = 0; r < 4; r++) {
      const y = 600 + r * 170;
      for (let c = 0; c < 6; c++) { const x = 130 + c * 164; if ((r + c) % 3 === 0) shoeBox(x, y - 44, .9); else sneaker(x, y - 62, .52, cols[(r * 2 + c) % 6]); }
      rr(30, y, 1020, 20, 6); fillStroke('#8a6a4b', 5, K.ink);
    }
  });
}
function storeFront(sign, signCol = K.blue, lit = 1) { // fachada (suelo en y 1290)
  rr(170, 560, 740, 730, 0); fillStroke('#fff7e8', 8, K.ink);
  rr(220, 790, 380, 380, 12); fillStroke('#bfe6ff', 7, K.ink);                          // vitrina
  for (let k = 0; k < 3; k++) { rr(240 + k * 118, 1090, 104, 16, 5); fillStroke('#8a6a4b', 4, K.ink); sneaker(292 + k * 118, 1058, .4, [K.orange, K.pink, K.green][k]); }
  for (let k = 0; k < 2; k++) { rr(300 + k * 118, 950, 104, 16, 5); fillStroke('#8a6a4b', 4, K.ink); sneaker(352 + k * 118, 918, .4, [K.purple, K.gold][k]); }
  ctx.beginPath(); ctx.moveTo(250, 820); ctx.lineTo(330, 960); ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineCap = 'round'; ctx.stroke();
  rr(660, 860, 190, 430, [14, 14, 0, 0]); fillStroke('#8fd3ff', 7, K.ink); circle(690, 1090, 11, K.gold, 4);   // puerta
  for (let k = 0; k < 9; k++) { const x = 150 + k * 87; ctx.beginPath(); ctx.moveTo(x, 700); ctx.lineTo(x + 87, 700); ctx.lineTo(x + 87, 760); ctx.arc(x + 43.5, 760, 43.5, 0, Math.PI); ctx.closePath(); fillStroke(k % 2 ? '#fff' : signCol, 6, K.ink); }
  rr(230, 570, 620, 120, 20); fillStroke(lit ? signCol : '#9aa0ad', 8, K.ink);
  txt(sign, 540, 632, fitSize(sign, 70, 560), '#fff', 'center', { stroke: 12, strokeColor: K.ink });
}
function keyIcon(x, y, s, rot = 0) { withT(x, y, s, () => { circle(-40, 0, 34, K.gold, 7); circle(-40, 0, 12, '#fff7c2', 5); rr(-10, -10, 100, 20, 6); fillStroke(K.gold, 6, K.ink); rr(54, 8, 14, 24, 3); fillStroke(K.gold, 5, K.ink); rr(76, 8, 14, 18, 3); fillStroke(K.gold, 5, K.ink); }, rot); }
function itemCard(x, y, s, label, fn, col) { if (s <= 0) return; withT(x, y, s, () => { ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(-122, -122, 260, 270, 30); ctx.fill(); rr(-130, -130, 260, 270, 30); fillStroke('#fff', 7, K.ink); circle(0, -22, 86, col + '33', 0); fn(); rr(-112, 84, 224, 44, 22); ctx.fillStyle = col; ctx.fill(); txt(label, 0, 108, fitSize(label, 28, 200), '#fff'); }); }
// tú, disfrazado de zapato gigante, bailando
function shoeCostume(x, y, s, t, sign = false) {
  const bob = Math.abs(Math.sin(t * 7)), rot = .1 * Math.sin(t * 7);
  ctx.beginPath(); ctx.ellipse(x, y + 8, 250 * s, 26 * s, 0, 0, 7); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  withT(x, y - 46 * bob * s, s, () => {
    ctx.rotate(rot);
    for (const sd of [-1, 1]) { rr(sd * 90 - 17, -64, 34, 62, 14); fillStroke(K.pink, 6, K.ink); rr(sd * 90 - 30 + sd * 8, -14, 60, 24, 12); fillStroke('#c2185b', 6, K.ink); }            // piernas
    for (const sd of [-1, 1]) { const hx = sd * (300 + 18 * Math.sin(t * 7 + sd)), hy = -250 - 60 * Math.abs(Math.sin(t * 7 + (sd > 0 ? 1.2 : 0))); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sd * 200, -170); ctx.quadraticCurveTo(sd * 280, -150, hx, hy); ctx.lineWidth = 31; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.lineWidth = 17; ctx.strokeStyle = K.pink; ctx.stroke(); circle(hx, hy, 16, K.pink, 6); } // brazos
    circle(-150, -330, 74, K.pink, 8);                                                    // tu cabeza asoma por arriba
    ctx.beginPath(); ctx.arc(-176, -356, 28, Math.PI * 1.1, Math.PI * 1.6); ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineCap = 'round'; ctx.stroke();
    for (const ex of [-176, -124]) { ctx.beginPath(); ctx.moveTo(ex - 14, -332); ctx.quadraticCurveTo(ex, -354, ex + 14, -332); ctx.lineWidth = 7; ctx.strokeStyle = K.ink; ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-176, -306); ctx.quadraticCurveTo(-150, -266, -124, -306); ctx.closePath(); fillStroke('#7a1f2b', 6, K.ink);
    sneaker(0, -190, 2.3, K.orange);
    if (sign) withT(96, -128, 1, () => { rr(-96, -30, 192, 60, 14); fillStroke('#fff', 6, K.ink); txt('OFERTA', 0, 3, 38, K.red); }, -.08);
  });
}
function note(x, y, s, col) { withT(x, y, s, () => { ell(-12, 16, 15, 11, col, 5); rr(0, -34, 7, 52, 3); fillStroke(col, 4, K.ink); ctx.beginPath(); ctx.moveTo(3, -34); ctx.quadraticCurveTo(30, -30, 30, -8); ctx.lineWidth = 8; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = col; ctx.stroke(); }); }
function senor(x, y, s, t, face) { // el señor del baño: sombrero y bigote
  pawnChar(x, y, s, { c: 'green', face, t, shadow: false, ph: 1.3 });
  withT(x, y, s, () => { ell(0, -204, 62, 13, '#3a2d22', 6); rr(-38, -262, 76, 60, [14, 14, 4, 4]); fillStroke('#3a2d22', 6, K.ink); rr(-38, -222, 76, 12, 0); ctx.fillStyle = K.red; ctx.fill();
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -144); ctx.quadraticCurveTo(sd * 14, -134, sd * 28, -146); ctx.lineWidth = 8; ctx.strokeStyle = '#3a2d22'; ctx.lineCap = 'round'; ctx.stroke(); } });
}
function emptyShop(t, zero, zy = 800) { // la tienda vacía (gancho y día 1)
  ctx.drawImage(BG.shopB, 0, 0); dim(.1);
  wallClock(905, 560, 62, t * 9);
  const tx = ((t * 230 + 300) % 1500) - 200; tumbleweed(tx, 1030 - 26 * Math.abs(Math.sin(t * 5)), 52, t * 5);
  pawnChar(300, 1118, 1.45, { pose: 'sad', face: 'sad', sweat: true, t, shadow: false });
  desk();
  withT(805, 1066, 1, () => { rr(-90, -34, 180, 68, 10); fillStroke('#eef1f7', 6, K.ink); rr(-70, -62, 140, 34, 8); fillStroke('#1d2b3a', 5, K.ink); txt('$0', 0, -44, 26, K.green); }); // caja registradora
  ctx.globalAlpha = .45 + .45 * Math.sin(t * 6); txt('cri… cri…', 770, 930, 34, '#fff', 'center', { weight: 800, stroke: 6, strokeColor: K.ink }); ctx.globalAlpha = 1;
  bigNum(540, zy, zero * (1 + .03 * Math.sin(t * 8)), '0', K.red, 300, -.03);
}
// GANCHO — se entiende sin sonido desde el primer cuadro: tu tienda, día 1, 0 clientes
function scTeaser(lt, t) {
  emptyShop(t, 1, 665);
  const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, 'rgba(10,14,30,.8)'); g.addColorStop(1, 'rgba(10,14,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 700);
  pill(540, 250, 1, 'TU TIENDA · DÍA 1', K.gold, K.ink, 44, -.02);
  withT(540, 420, 1 + .02 * Math.sin(t * 6), () => txt('CLIENTES:', 0, 0, 130, '#fff', 'center', { stroke: 24, strokeColor: K.ink }), -.03);
  if (t > 2.3) stamp(810, 800, pop(t, 2.3, .3), '¡NADIE!', K.red, .09, 70);
  withT(640, 945, t < 1.2 ? 1 : 1 + .05 * Math.sin(t * 9), () => { const tx = 'TE QUEDAN $5.000', w = tw(tx, 40) + 70; rr(-w / 2, -40, w, 80, 40); fillStroke('#1d2b3a', 7, K.red); txt(tx, 0, 2, 40, K.red); });
  vignette(.4);
}
function scSetup(lt, t) {
  if (lt < 2.5) { // alquilas el local
    ctx.drawImage(BG.streetB, 0, 0);
    const got = lt > 1.0;
    storeFront(got ? 'TU TIENDA' : 'LOCAL', got ? K.blue : '#9aa0ad', got);
    if (!got) withT(410, 960, pop(lt, .3, .3), () => { rr(-190, -62, 380, 124, 16); fillStroke(K.red, 8, K.ink); txt('SE ALQUILA', 0, 3, 58, '#fff'); }, -.08);
    else { stamp(410, 960, pop(lt, 1.0, .3), '¡ALQUILADO!', '#2f9e5a', -.08, 58); for (let k = 0; k < 6; k++) { const a = k * 1.05 + t * 2; starPath(540 + Math.cos(a) * 380, 632 + Math.sin(a) * 110, 16); fillStroke('#fff6c2', 3, K.ink); } }
    pawnChar(150, 1330, 1.25, { pose: got ? 'up' : 'idle', face: got ? 'happy' : 'smile', t, shadow: false, jump: got ? 30 * Math.abs(Math.sin(t * 8)) : 0 });
    if (got) keyIcon(160, 985 - 30 * Math.abs(Math.sin(t * 8)), pop(lt, 1.1, .3) * .9, -.5);
    vignette(.3);
    return;
  }
  // lo que cuesta abrir
  const l2 = lt - 2.5;
  ctx.drawImage(BG.shopB, 0, 0); dim(.28);
  itemCard(250, 660, pop(l2, .1, .3), 'ALQUILER', () => keyIcon(10, -22, .95, -.5), K.blue);
  itemCard(540, 660, pop(l2, .75, .3), 'VITRINAS', () => { rr(-62, -78, 124, 112, 10); fillStroke('#bfe6ff', 6, K.ink); rr(-62, -24, 124, 12, 0); fillStroke('#8a6a4b', 4, K.ink); sneaker(0, -44, .34, K.pink); sneaker(0, 10, .34, K.green); }, K.orange);
  itemCard(830, 660, pop(l2, 1.4, .3), '500 PARES', () => { shoeBox(-36, 8, .5); shoeBox(36, 8, .5); shoeBox(0, -34, .5); txt('x500', 48, -74, 34, K.ink, 'center', { stroke: 8, strokeColor: '#fff' }); }, K.purple);
  const pay = 2.3; // "se van $20.000"
  if (l2 > pay) {
    bigNum(540, 930, pop(l2, pay, .3) * (1 + .03 * Math.sin(t * 9)), '-' + money(countAt(l2, pay, pay + .7, 0, 20000)), K.red, 150);
    for (let i = 0; i < 10; i++) { const u = seg(l2, pay + i * .07, pay + .7 + i * .07); if (u > 0 && u < 1) withT(lerp(540, 250 + (i % 3) * 290, u), lerp(214, 660, u) - 4 * 120 * u * (1 - u), .5, () => bills(0, 0, 1, 1)); }
    pill(540, 1052, pop(l2, pay + .9), 'TE QUEDAN $5.000', '#1d2b3a', K.red, 36, .02);
  }
  pawnChar(150, 1340, 1.2, { pose: l2 > pay ? 'sad' : 'idle', face: l2 > pay ? 'wow' : 'smile', sweat: l2 > pay, t, shadow: false });
  vignette(.38); flashCut(lt, 2.5);
}
function scVacia(lt, t) {
  if (lt < DAY2) { emptyShop(t, pop(lt, .9, .3)); counterPill(540, 560, pop(lt, .25), 'CLIENTES HOY', '0', K.red); vignette(.4); return; }
  if (lt < IDEA) { // día 2: entra un señor… a preguntar por el baño
    const l2 = lt - DAY2, ask = 2.3, asked = l2 > ask;
    ctx.drawImage(BG.shopB, 0, 0); dim(.1);
    withT(905, 600, 1, () => { rr(-70, -50, 140, 100, 14); fillStroke('#fff', 6, K.ink); txt('WC', 0, -8, 46, K.blue); ctx.beginPath(); ctx.moveTo(-36, 30); ctx.lineTo(30, 30); ctx.lineTo(18, 20); ctx.moveTo(30, 30); ctx.lineTo(18, 40); ctx.lineWidth = 6; ctx.strokeStyle = K.ink; ctx.stroke(); });
    pawnChar(300, 1118, 1.45, { pose: asked ? 'sad' : 'up', face: asked ? 'sad' : 'happy', sweat: asked, t, shadow: false, jump: asked ? 0 : 24 * Math.abs(Math.sin(t * 9)) });
    desk();
    withT(805, 1066, 1, () => { rr(-90, -34, 180, 68, 10); fillStroke('#eef1f7', 6, K.ink); rr(-70, -62, 140, 34, 8); fillStroke('#1d2b3a', 5, K.ink); txt('$0', 0, -44, 26, K.green); });
    const en = eOut(seg(l2, .1, .8));
    senor(lerp(1250, 730, en), 1290, 1.5, t, asked ? 'smile' : 'wow');
    counterPill(540, 560, 1, 'CLIENTES HOY', asked ? '0' : '1', asked ? K.red : K.green);
    if (!asked) speech(330, 700, pop(l2, .5, .25), '¡UN CLIENTE!', K.gold, 46);
    else { speech(700, 770, pop(l2, ask, .25), '¿Y EL BAÑO?', '#fff', 62); if (l2 > ask + .9) stamp(330, 720, pop(l2, ask + .9), 'VENTAS: $0', K.red, -.07, 48); }
    vignette(.35); flashCut(lt, DAY2);
    return;
  }
  // la idea loca: te disfrazas de zapato gigante y bailas en la puerta
  const l3 = lt - IDEA, crowd = 2.3;
  ctx.drawImage(BG.streetB, 0, 0);
  storeFront('TU TIENDA', K.blue, 1);
  for (let k = 0; k < 5; k++) { const u = ((l3 * .8 + k * .2) % 1); ctx.globalAlpha = Math.sin(Math.PI * u); note(170 + k * 185, 620 - u * 130 + 30 * Math.sin(k * 2.1), 1.1, [K.gold, K.pink, '#fff', K.green, K.blue][k]); ctx.globalAlpha = 1; }
  if (l3 > crowd) for (const [sd, c, d] of [[-1, 'blue', 0], [1, 'yellow', .25], [-1, 'purple', .5]]) { const u = eOut(seg(l3, crowd + d, crowd + d + .5)); pawnChar(sd < 0 ? lerp(-140, 80 + d * 150, u) : lerp(1220, 990, u), 1250 - d * 60, 1.0 - d * .2, { c, face: 'wow', pose: 'up', t: t + d, shadow: false }); }
  shoeCostume(560, 1330, 1.0, t);
  stamp(540, 506, pop(l3, .45, .3), '¡ZAPATO GIGANTE!', K.pink, -.03, 56);
  vignette(.3); flashCut(lt, IDEA);
}
function scLlena(lt, t) { // ¡funciona! la tienda se llena y vendes los 500 pares
  const c0 = 2.5, c1 = 3.9, cash = 4.1; // contador 0→500 · "$40.000"
  ctx.drawImage(BG.shopB, 0, 0); dim(.12);
  const cols = ['blue', 'green', 'purple', 'teal', 'orange', 'yellow'], adv = seg(lt, .9, 4.6) * 7;
  for (let i = 15; i >= 0; i--) { const p = i - adv; if (p < -.6) continue; const x = 400 + p * 80, y = 1100 - Math.max(0, p - 6) * 16, s = .8 - Math.max(0, p - 6) * .03; ctx.globalAlpha = clamp(1 + p / .6) * clamp(lt / .35 - i * .12); pawnChar(x, y, s, { c: cols[i % 6], face: p < .5 ? 'happy' : 'smile', t: t + i, shadow: false, pose: i % 2 ? 'up' : 'idle', jump: 14 * Math.abs(Math.sin(t * 6 + i)) }); ctx.globalAlpha = 1; }
  pawnChar(190, 1118, 1.45, { pose: lt > cash ? 'up' : 'give', face: 'happy', t, shadow: false, jump: lt > cash ? 30 * Math.abs(Math.sin(t * 9)) : 0 });
  desk();
  for (let i = 0; i < 12; i++) { const u = seg(lt, 1.1 + i * .27, 1.45 + i * .27); if (u > 0 && u < 1) withT(lerp(250, 520, u), lerp(1060, 1010, u) - 4 * 130 * u * (1 - u), .6, () => shoeBox(0, 0, 1)); }
  if (lt < cash) { pill(540, 560, pop(lt, .9, .3), 'PARES VENDIDOS', '#fff', K.ink, 36, -.02); bigNum(540, 760, pop(lt, .9, .3) * (lt > c0 && lt < c1 ? 1 + .04 * Math.sin(t * 30) : 1), String(countAt(lt, c0, c1, 0, 500)), K.gold, 260); }
  else { stamp(540, 560, pop(lt, cash, .3), '¡500 VENDIDOS!', '#2f9e5a', -.05, 60); bigNum(540, 780, pop(lt, cash, .3) * (1 + .03 * Math.sin(t * 9)), '+$40.000', K.green, 170); confetti(t, D3 + cash, 90, 7, [K.green, K.gold, '#fff', K.pink]); }
  vignette(.3);
}
const SCENES = { teaser: scTeaser, setup: scSetup, vacia: scVacia, llena: scLlena };
function buildScenes() { BG.streetB = blurred(buildStreet(), 7); BG.shopB = blurred(buildShop(), 5); }

// ----- dato real: el alquiler es un costo fijo -----
function factFixed(t) {
  const col = (x, head, hc, sales, t0) => {
    const s = pop(t, t0, .3); if (s <= 0) return;
    withT(x, -205, s, () => { const w = tw(head, 30) + 44; rr(-w / 2, -26, w, 52, 26); fillStroke(hc, 5, K.ink); txt(head, 0, 2, 30, '#fff'); });
    const g = eOut(seg(t, t0 + .1, t0 + .6)), hs = sales * g, hr = 96 * g;
    rr(x - 110, 110 - hs, 96, Math.max(8, hs), 12); fillStroke(K.green, 6, K.ink); txt('VENTAS', x - 62, 136, 22, K.ink);
    rr(x + 14, 110 - hr, 96, hr, 12); fillStroke(K.red, 6, K.ink); txt('ALQUILER', x + 62, 136, 22, K.ink);
  };
  col(-215, 'MES BUENO', '#2f9e5a', 250, T_FACT + .9); col(215, 'MES MALO', K.red, 10, T_FACT + 1.6);
  if (t > T_FACT + 2.2) { const u = eOut(seg(t, T_FACT + 2.2, T_FACT + 2.7)); ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(-200, 14); ctx.lineTo(-200 + 624 * u, 14); ctx.lineWidth = 6; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.setLineDash([]); pill(60, -30, pop(t, T_FACT + 2.5), 'EL MISMO', '#fff', K.red, 26); }
  if (t > 38.0) { withT(0, 210, pop(t, 38.0), () => txt('COSTO FIJO', 0, 0, 78, K.gold, 'center', { stroke: 14, strokeColor: K.ink })); withT(0, 272, pop(t, 38.3), () => txt('se paga vendas o no vendas', 0, 0, 30, '#556', 'center', { weight: 800 })); }
}

// ----- capas sobre el tablero -----
function overlays(t) {
  voteResult(t, T_RES - .2, 6.95, { title: '¡GANÓ LA A!', col: K.blue, score: '6 VOTOS A 0 · LOS PRIMEROS EN VOTAR', cards: VOTES });
  periodEnd(t, T_MONTH, T_FACT + .1, '¡$45.000!', 'DE $25.000 A $45.000 EN 1 MES');
  factPanel(t, T_FACT, T_FORK - .1, 'DATO REAL', 600, () => factFixed(t));
  if (t > T_FORK + .4 && t < OPT_T[0] + .1) burst(540, 600, pop(t, T_FORK + .4) * (1 - seg(t, OPT_T[0] - .2, OPT_T[0] + .1)), -.05, '¡NUEVO CRUCE!', 80, K.blue, '#fff', 6);
  optionCards(t, BR6, optIcon);
  endScreen(t, E, BR6, EP.end);
}

// ----- miniatura -----
function drawThumb() {
  const t = 22.6;
  ctx.drawImage(BG.streetB, 0, 0); ctx.save(); ctx.translate(0, 330); storeFront('TU TIENDA', K.blue, 1); ctx.restore();
  ctx.fillStyle = '#7d8494'; ctx.fillRect(0, 1654, W, 300);
  shoeCostume(560, 1640, 1.25, t, true);
  const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(10,14,30,.9)'); g.addColorStop(1, 'rgba(10,14,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 900);
  pill(540, 150, 1, 'TU CAMINO AL MILLÓN · CAP. 6', '#fff', K.ink, 34);
  bigNum(540, 340, 1, 'MI TIENDA:', '#fff', 130);
  bigNum(540, 530, 1, '0 CLIENTES', K.red, 150);
  withT(800, 760, 1, () => speech(0, 0, 1.25, '¿Y EL BAÑO?', '#fff', 60), .05);
  withT(540, 1790, 1, () => { rr(-380, -70, 760, 140, 70); fillStroke('#1d2b3a', 9, K.gold); txt('$25.000', -200, 4, 70, '#fff'); txt('→', -10, 0, 74, K.gold); txt('$45.000', 205, 4, 80, K.green, 'center', { stroke: 12, strokeColor: K.ink }); });
  vignette(.3);
}

// ----- efectos de sonido propios del capítulo (tiempo de historia; los saltos, inmersiones, dinero, opciones y final los pone el motor) -----
const SFX = [
  [0, 'boom', .3], [0, 'popbig', .4], [.2, 'cricket2', .05], [1.0, 'whoosh', .15], [2.3, 'thump', .5], [2.32, 'womp', .25], [2.35, 'popbig', .35],
  [4.0, 'popbig', .45], [4.05, 'tada', .25], ...VOTES.map((_, i) => [4.5 + i * .13, 'pop', .22]), [5.3, 'thump', .4], [5.3, 'crash', .1],
  [8.1, 'pop', .3], [8.5, 'popbig', .4], [8.55, 'tada', .25], [8.6, 'ting', .12], [8.75, 'ting', .1], [10.1, 'popbig', .3], [10.75, 'popbig', .3], [11.4, 'popbig', .3],
  [12.3, 'thump', .45], [12.35, 'swish', .2], [12.5, 'swish', .15],
  [15.5, 'thump', .5], [15.5, 'womp', .2], [15.0, 'cricket2', .06], [17.1, 'whoosh', .25], [17.2, 'boing', .2], [17.6, 'popbig', .3], [17.65, 'ting', .1],
  [19.4, 'popbig', .35], [19.45, 'womp', .25], [20.3, 'thump', .4],
  [21.2, 'whoosh', .3], [21.25, 'popbig', .35], [21.65, 'popbig', .4], [21.7, 'tada', .2], [23.5, 'pop', .3], [23.75, 'pop', .3], [24.0, 'pop', .3], [23.5, 'crowd', .12],
  [26.8, 'crowd', .16], [26.85, 'popbig', .35], ...Array.from({ length: 12 }, (_, i) => [27.6 + i * .27, 'swish', .08]),
  ...Array.from({ length: 16 }, (_, i) => [28.8 + i * .085, 'tok', .12]), [30.4, 'thump', .5], [30.45, 'tada', .25], [30.4, 'applause', .18],
  [32.6, 'popbig', .45], [32.62, 'tada', .3], [32.65, 'applause', .2], [33.2, 'pop', .3],
  [34.7, 'popbig', .4], [35.0, 'ting', .14], [35.6, 'pop', .3], [36.3, 'pop', .3], [36.9, 'swish', .2], [37.2, 'pop', .25], [38.0, 'thump', .4], [38.02, 'tada', .2],
  [40.4, 'whoosh', .3], [40.5, 'chord', .3], [40.45, 'popbig', .35],
];
