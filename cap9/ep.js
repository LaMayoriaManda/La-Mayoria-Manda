// ===== "Tu camino al millón" — Capítulo 9: le vendes tu fábrica al de enfrente… y termina trabajando para ti (ganó la A, 5 a 2) =====
// Solo datos + mundo + escenas. Todo lo demás vive en ../motor/core.js.
// Desde este capítulo (ESTUDIO_SHORTS.md 11.4, 12.8 y 13.4): HUD grande con cuenta regresiva (QUEDAN 22), voto en barras con %,
// opciones del final dibujadas, 3 escenas (no 4), la voz no se calla en las transiciones (EP.tf / EP.gf),
// una pregunta abierta en la mitad ("hay algo que no compró") y un chiste seco de pregunta y respuesta.
// Trama B: el de enfrente. Su compra le sale al revés (13.4.9): compró la fábrica, no la marca.
const EP = {
  lang: 'es', id: 'cap9', seed: 91, hudFrom: 3.9, punch: .03, hud2: true, left: 22, tf: 1.0, gf: .55,
  T: { goal: 'DE $100 A $1M', tag: 'CAP. 9', vote: 'LOS COMENTARIOS DECIDEN', comment: 'COMENTA TU LETRA', firstNext: '', sub: '', subd: '', left: 'QUEDAN' },
  keyw: new Set(['fábrica', 'enemigo', 'trabajando', 'ganó', 'cinco', 'dos', 'nombre', 'mío', 'compró', 'sombrero', 'copa', 'nada', 'marca', 'cadena', 'pares', 'pedidos', 'trabaja', 'ganas', 'quedan', 'capítulos', 'millón', 'real', 'nike', 'fábricas', 'subcontratar', 'línea', 'correr', 'famoso', 'letra']),
  voiceStyle: 'Energetic, charismatic narrator of a viral YouTube Shorts story series, neutral Latin American Spanish accent. Brisk but clear pace like a storyteller hooking the viewer. Build suspense before every number, take short dramatic pauses at each ellipsis, sound excited on wins, playful on funny moments and a bit deflated on setbacks. End questions with real curiosity.',
};

// ----- mundo (sigue el tablero del Cap. 8) -----
const P8 = [820, -7880], OFF8 = [600, -8080], F8 = [540, -8330];
const BR8 = [ // cruce 8 (ya votado): ganó la A
  { L: 'A', col: K.green, p: [320, -8560], q: [280, -8800] }, { L: 'B', col: K.red, p: [760, -8560], q: [800, -8800] },
];
const A9 = BR8[0].p, Q9 = BR8[0].q, P9 = [700, -9050], F9 = [540, -9310];
const BR9 = [
  { L: 'A', name: 'COMPRAR 2 FÁBRICAS', short: 'FÁBRICAS', col: K.blue, p: [190, -9540], q: [150, -9780], l1: 'Lo piden en los comentarios…', l2: '…y vuelves a pagar sueldos y máquinas' },
  { L: 'B', name: 'TU TIENDA EN LÍNEA', short: 'EN LÍNEA', col: K.pink, p: [420, -9620], q: [400, -9860], l1: 'Le vendes a todo el país…', l2: '…si alguien encuentra tu página' },
  { L: 'C', name: 'ZAPATILLAS PARA CORRER', short: 'CORRER', col: K.orange, p: [660, -9620], q: [680, -9860], l1: 'Un mercado nuevo…', l2: '…donde todavía no te conoce nadie' },
  { L: 'D', name: 'UN FAMOSO CON TU MARCA', short: 'FAMOSO', col: K.purple, p: [890, -9540], q: [930, -9780], l1: 'Todo el mundo ve tu marca…', l2: '…y los famosos cobran caro' },
];
const TROPHY = [540, -11050];
const WX0 = -700, WY0 = -11720, WW = 2500, WH = 4700;
const LAKES = [[80, -8020, 120, 66, .3], [1020, -8420, 110, 60, .1], [1040, -8900, 110, 62, -.2], [70, -9250, 110, 60, .2], [1030, -10250, 120, 66, -.1], [90, -10350, 110, 60, .2], [1000, -7620, 110, 62, -.2]];
const WORLD_PATH = [[P8, OFF8], [OFF8, F8], ...BR8.map(b => [F8, b.p]), [A9, Q9], [Q9, P9], [P9, F9], ...BR9.flatMap(b => [[F9, b.p], [b.p, b.q]])];

// ----- línea de tiempo (segundos de historia; la voz lo re-sincroniza frase por frase) -----
const T_RES = 4.05, XT = 4.35;                   // resultado del voto (barras) · se tacha la B
const HOPS = [[5.0, F8, A9], [10.85, A9, Q9], [20.85, Q9, P9], [37.5, P9, F9]];
const MONEY = [[0, 125000], [6.2, 325000], [26.6, 425000]];
const DELTAS = [[6.2, '+$200.000', K.green, false], [26.6, '+$100.000', K.green, false]];
const CAM = [
  [0, 540, -8450, .9], [5.0, 540, -8450, .9], [5.5, 380, -8620, 1], [10.85, 380, -8620, 1], [11.35, 330, -8820, 1], [20.85, 330, -8820, 1],
  [21.35, 640, -9060, 1], [37.5, 640, -9060, 1], [38.1, 540, -9310, .95], [38.8, 540, -9560, .86], [99, 540, -9560, .86],
];
const D1 = 5.6, D2 = 11.4, D3 = 21.4;              // inicio de cada escena (la primera frase de cada escena empieza aquí)
const SHOP = 1.6, CHAIN = 5.4;                      // partes de la escena 2 (segundos locales)
const WORK = 1.8, BOSS = 3.6, CASH = 5.2, LEFT = 6.8; // partes de la escena 3
const DIVES = [
  { p: () => F8, a: -1, b: -.55, c: 3.45, d: 3.9, f: 'teaser' },
  { p: () => A9, a: D1, b: D1 + .45, c: 10.4, d: 10.85, f: 'venta' },
  { p: () => Q9, a: D2, b: D2 + .45, c: 20.4, d: 20.85, f: 'marca' },
  { p: () => P9, a: D3, b: D3 + .45, c: 30.5, d: 30.95, f: 'giro' },
];
const T_FACT = 31.1, T_FORK = 37.6;
const OPT_T = [38.7, 40.5, 42.3, 44.1, 45.9];
const E = OPT_T[4], T_COM = E + .9;
EP.end = { ask: '¿QUÉ HACES?', tCom: T_COM, tFirst: 999, tSub: 999, icons: i => optIcon(i) };   // sin "suscríbete" ni "los primeros salen…"; opciones dibujadas
EP.musicDips = [[15.5, 16.6], [24.9, 26.0]];
const END = T_COM + 1.9;
const SECTIONS = [[0, 'EL VOTO'], [D1, 'LA VENTA'], [D2, 'LO QUE NO COMPRÓ'], [D2 + CHAIN, 'EL PEDIDO'], [D3, 'EL GIRO'], [T_FACT, 'DATO REAL'], [T_FORK, 'CRUCE 9: TÚ DECIDES']];
// Guion: cada bloque es una tirada de voz; cada frase [inicio en la historia, subtítulo, (texto para la voz si lleva números)]
const BLOCKS = [
  { e: 3.5, c: [[.15, 'Le vendes tu fábrica a tu peor enemigo…'], [2.25, 'y termina trabajando para ti.']] },
  { e: 5.45, c: [[4.05, '¡Ganó la A,'], [4.75, 'cinco a dos!']] },
  { e: 10.3, c: [[5.6, 'Te paga $200.000…', 'Te paga doscientos mil dólares…'], [7.3, 'y pinta su nombre en tu fábrica:'], [9.0, '«¡Ahora todo es mío!»']] },
  { e: 12.8, c: [[11.4, 'Pero hay algo que no compró.']] },
  { e: 16.6, c: [[13.0, 'Hace zapatos con su sombrero de copa.'], [14.9, '¿Se venden?'], [15.7, 'Para nada.']] },
  { e: 20.3, c: [[16.8, 'La cadena quiere tu marca:'], [18.2, 'te pide 5.000 pares… a ti.', 'te pide cinco mil pares… a ti.']] },
  { e: 22.9, c: [[21.4, 'Tienes pedidos, pero no fábrica.']] },
  { e: 26.4, c: [[23.2, 'Así que le pagas $10 por par…', 'Así que le pagas diez dólares por par…'], [25.0, 'y ahora trabaja para ti.']] },
  { e: 30.4, c: [[26.6, '¡Ganas $100.000!', '¡Ganas cien mil dólares!'], [28.2, 'Y quedan 22 capítulos para el millón.', 'Y quedan veintidós capítulos para el millón.']] },
  { e: 37.3, c: [[31.2, 'Dato real:'], [32.0, 'Nike casi no tiene fábricas:'], [33.6, 'le paga a otras.'], [35.7, 'Se llama subcontratar.']] },
  { e: OPT_T[1] - .05, c: [[OPT_T[0] + .05, 'Camino A:'], [OPT_T[0] + .8, 'compras dos fábricas.']] },
  { e: OPT_T[2] - .05, c: [[OPT_T[1] + .05, 'Camino B:'], [OPT_T[1] + .8, 'tienda en línea.']] },
  { e: OPT_T[3] - .05, c: [[OPT_T[2] + .05, 'Camino C:'], [OPT_T[2] + .8, 'zapatillas para correr.']] },
  { e: OPT_T[4] - .05, c: [[OPT_T[3] + .05, 'Camino D:'], [OPT_T[3] + .8, 'un famoso.']] },
  { e: T_COM - .1, c: [[E + .1, '¿Qué haces?']] },
  { e: END - .4, c: [[T_COM, 'Comenta tu letra.']] },
];
// Primeros votantes REALES del Cap. 8, en orden de llegada (contados el 15 nov, incluidos los retenidos para revisión).
// Resultado: A 5 · B 2. Los nombres completos y el resto, en la descripción y el comentario fijado.
const VOTES = ['@uhh_ahh', '@HolaXD-n7g', '@Rafael-h9u1m', '@MateoDuarte-q6s', '@Nanally-b7g'];

// ----- tu marca y el de enfrente (del Cap. 8) -----
function logoBadge(x, y, s) { // el logo de tu marca: un zapatito dorado en un escudo redondo
  withT(x, y, s, () => { circle(0, 0, 26, '#fff', 5); circle(0, 0, 19, K.gold, 4); sneaker(0, 3, .13, K.pink); });
}
function topHat(x, y, s) { withT(x, y, s, () => { rr(-62, -212, 124, 16, 8); fillStroke('#1d1b26', 5, K.ink); rr(-40, -290, 80, 84, 10); fillStroke('#1d1b26', 5, K.ink); rr(-40, -232, 80, 16, 0); ctx.fillStyle = K.red; ctx.fill(); }); }
function mustache(x, y, s) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(0, -142); ctx.quadraticCurveTo(-20, -156, -40, -138); ctx.quadraticCurveTo(-22, -142, 0, -134); ctx.quadraticCurveTo(22, -142, 40, -138); ctx.quadraticCurveTo(20, -156, 0, -142); ctx.fillStyle = K.ink; ctx.fill(); }); }
function hardHat(x, y, s, col = K.gold) { withT(x, y, s, () => { ctx.beginPath(); ctx.arc(0, -184, 46, Math.PI, 0); ctx.closePath(); fillStroke(col, 6, K.ink); rr(-60, -190, 120, 14, 7); fillStroke(col, 5, K.ink); rr(-7, -228, 14, 40, 6); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill(); }); }
// el de enfrente: la fábrica rival (sombrero de copa y bigote; o: { hard: casco de obrero en vez del sombrero })
function rival(x, y, s, t, o = {}) {
  pawnChar(x, y, s, { c: 'purple', t, shadow: false, ...o });
  const yy = y - (o.jump || 0);
  mustache(x, yy, s); if (o.hard) hardHat(x, yy, s); else topHat(x, yy, s);
  if (o.label !== false) pill(x, yy - 330 * s, o.labelS !== undefined ? o.labelS : 1, 'EL DE ENFRENTE', '#fff', K.purple, 26);
}
function cheque(x, y, s, rot = 0) {
  withT(x, y, s, () => {
    ctx.fillStyle = 'rgba(0,0,0,.28)'; rr(-292, -122, 600, 260, 18); ctx.fill();
    rr(-300, -130, 600, 260, 18); fillStroke('#dff5e6', 7, K.ink);
    rr(-300, -130, 600, 54, [18, 18, 0, 0]); fillStroke('#2f9e5a', 7, K.ink); txt('CHEQUE · EL DE ENFRENTE', 0, -101, 28, '#fff');
    txt('PÁGUESE A: TÚ', -270, -40, 26, '#556', 'left', { weight: 800 });
    txt('$200.000', 0, 34, 108, '#2f9e5a', 'center', { stroke: 14, strokeColor: K.ink });
    ctx.beginPath(); ctx.moveTo(60, 100); ctx.lineTo(270, 100); ctx.lineWidth = 3; ctx.strokeStyle = '#556'; ctx.stroke(); txt('POR TU FÁBRICA', -140, 100, 24, '#556', 'center', { weight: 800 });
  }, rot);
}
function coinsVS() { // icono B del cruce 8 (tu marca contra el de enfrente)
  withT(-38, 0, .62, () => { rr(-60, -50, 120, 100, 10); fillStroke('#c7b3ff', 6, K.ink); logoBadge(0, 0, 1.2); });
  withT(42, 0, .62, () => { rr(-60, -50, 120, 100, 10); fillStroke('#8a90a0', 6, K.ink); topHat(0, 150, .5); });
  circle(2, -54, 26, K.red, 5); txt('VS', 2, -52, 22, '#fff');
}
function optIcon8(i) { // cruce 8 (ya votado)
  if (i === 0) { cheque(0, -6, .26, -.08); coin2(-50, 50, 24, 0); coin2(0, 58, 24, .6); coin2(50, 50, 24, 1.2); }
  if (i === 1) coinsVS();
}

// ----- utilería del capítulo -----
function factoryIcon() { // (del Cap. 7)
  rr(34, -74, 26, 70, 4); fillStroke('#8a90a0', 6, K.ink);
  for (let k = 0; k < 3; k++) { ctx.globalAlpha = .9 - k * .25; circle(52 + k * 14, -88 - k * 20, 12 + k * 5, '#eef1f7', 4); } ctx.globalAlpha = 1;
  ctx.beginPath(); ctx.moveTo(-72, 50); ctx.lineTo(-72, -20); ctx.lineTo(-36, 6); ctx.lineTo(-36, -20); ctx.lineTo(0, 6); ctx.lineTo(0, -20); ctx.lineTo(36, 6); ctx.lineTo(72, 6); ctx.lineTo(72, 50); ctx.closePath(); fillStroke('#c7b3ff', 6, K.ink);
  for (const x of [-52, -14, 24]) { rr(x, 20, 22, 18, 3); fillStroke('#fffbe8', 4, K.ink); }
}
function laptopCart() { // (del Cap. 6)
  rr(-58, -56, 116, 80, 10); fillStroke('#1d1b26', 6, K.ink); rr(-48, -46, 96, 60, 5); ctx.fillStyle = '#e8f3ff'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-74, 30); ctx.lineTo(74, 30); ctx.lineTo(62, 48); ctx.lineTo(-62, 48); ctx.closePath(); fillStroke('#a9b1c2', 6, K.ink);
  ctx.beginPath(); ctx.moveTo(-28, -34); ctx.lineTo(-18, -34); ctx.lineTo(-10, -6); ctx.lineTo(18, -6); ctx.lineTo(24, -26); ctx.lineTo(-14, -26); ctx.lineWidth = 5; ctx.strokeStyle = K.orange; ctx.lineJoin = 'round'; ctx.stroke();
  circle(-6, 4, 5, K.ink, 0); circle(16, 4, 5, K.ink, 0);
}
function runShoe() { // zapatilla para correr con líneas de velocidad
  for (let k = 0; k < 3; k++) { rr(-92 + k * 8, -30 + k * 26, 44, 9, 4); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = K.ink; ctx.stroke(); }
  sneaker(22, 12, .55, K.blue, -.12);
}
function famousIcon() { // estrella con lentes oscuros
  starPath(0, 0, 70); fillStroke(K.gold, 7, K.ink);
  rr(-40, -16, 34, 22, 8); fillStroke(K.ink, 0); rr(6, -16, 34, 22, 8); fillStroke(K.ink, 0); rr(-8, -10, 16, 5, 2); ctx.fillStyle = K.ink; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 14, 14, Math.PI * .15, Math.PI * .85); ctx.lineWidth = 5; ctx.strokeStyle = K.ink; ctx.stroke();
}
function optIcon(i) { // cruce 9
  if (i === 0) { withT(-30, 14, .66, factoryIcon); withT(34, -16, .66, factoryIcon); }
  if (i === 1) laptopCart();
  if (i === 2) runShoe();
  if (i === 3) famousIcon();
}
// caja con "?": lo que el de enfrente NO compró. open 0..1 la abre y sale tu logo.
function mysteryBox(x, y, s, open = 0, t = 0) {
  if (s <= 0) return;
  withT(x, y, s, () => {
    if (open > 0) {
      const g = ctx.createRadialGradient(0, -130, 10, 0, -130, 240); g.addColorStop(0, `rgba(255,220,90,${.75 * open})`); g.addColorStop(1, 'rgba(255,220,90,0)'); ctx.fillStyle = g; ctx.fillRect(-260, -380, 520, 420);
      logoBadge(0, -100 - 90 * eOut(open), 1.4 + 2.2 * eOut(open));
    }
    rr(-110, -100, 220, 150, 12); fillStroke('#d9a066', 7, K.ink);
    withT(-110, -100, 1, () => { rr(0, -12, 110, 22, 6); fillStroke('#c98b4f', 6, K.ink); }, -1.9 * open);
    withT(110, -100, 1, () => { rr(-110, -12, 110, 22, 6); fillStroke('#c98b4f', 6, K.ink); }, 1.9 * open);
    if (open < .5) txt('?', 0, -20, 110, K.ink, 'center', { stroke: 0 }); else txt('TU MARCA', 0, -22, 34, K.ink);
  });
}
function hatShoe(x, y, s, i) { // zapato del de enfrente: con sombrero de copa encima
  sneaker(x, y, s, ['#7a5cc9', '#5a4a8a', '#9b6bff', '#6a40c9'][i % 4]);
  topHat(x - 22 * s, y + 97 * s, .7 * s);
}
function yourShoe(x, y, s, rot = 0) { sneaker(x, y, s, K.orange, rot); logoBadge(x - 30 * s, y - 2 * s, s * 1.1); }
function factorySign(x, y, s, paint = 0) { // letrero de la fábrica; paint 0..1: el de enfrente lo pinta de morado
  withT(x, y, s, () => {
    ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(-332, -64, 680, 148, 18); ctx.fill();
    rr(-340, -74, 680, 148, 18); fillStroke('#fff', 8, K.ink);
    logoBadge(-250, 0, 1.9); txt('TU FÁBRICA', 50, 4, 76, K.ink);
    if (paint > 0) {
      ctx.save(); ctx.beginPath(); ctx.rect(-350, -90, 700 * paint, 180); ctx.clip();
      rr(-340, -74, 680, 148, 18); fillStroke(K.purple, 8, K.ink);
      topHat(-262, 125, .5); txt('DEL DE ENFRENTE', 62, 4, 54, '#fff', 'center', { stroke: 10, strokeColor: K.ink });
      ctx.restore();
      if (paint < 1) { const rx = -350 + 700 * paint; rr(rx - 18, -92, 36, 184, 14); fillStroke('#e9e2ff', 6, K.ink); rr(rx - 6, 92, 12, 110, 4); fillStroke('#8a5a33', 4, K.ink); }   // rodillo
    }
  });
}
function orderCard(x, y, s, n) { // (del Cap. 7)
  withT(x, y, s, () => {
    ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(-180, -150, 360, 300, 20); ctx.fill();
    rr(-190, -160, 360, 300, 20); fillStroke('#fff', 7, K.ink);
    rr(-190, -160, 360, 70, [20, 20, 0, 0]); fillStroke(K.red, 7, K.ink); txt('PEDIDO', -10, -124, 44, '#fff');
    txt(n, -10, -20, 92, K.ink); txt('PARES', -10, 62, 46, '#556'); logoBadge(120, 62, 1.1);
  }, .06);
}
function truck(x, y, s) { // camión de la cadena de tiendas (del Cap. 7)
  withT(x, y, s, () => {
    rr(-300, -400, 400, 350, 14); fillStroke('#fff', 7, K.ink);
    rr(-280, -380, 360, 150, 12); ctx.fillStyle = K.blue; ctx.fill(); txt('CADENA DE', -100, -335, 44, '#fff'); txt('TIENDAS', -100, -275, 62, '#fff');
    ctx.beginPath(); ctx.moveTo(110, -50); ctx.lineTo(110, -220); ctx.lineTo(200, -220); ctx.lineTo(250, -140); ctx.lineTo(250, -50); ctx.closePath(); fillStroke(K.red, 7, K.ink);
    ctx.beginPath(); ctx.moveTo(140, -200); ctx.lineTo(192, -200); ctx.lineTo(226, -146); ctx.lineTo(140, -146); ctx.closePath(); fillStroke('#bfe6ff', 5, K.ink);
    rr(-310, -60, 570, 26, 8); fillStroke('#3a3f4d', 6, K.ink);
    for (const wx of [-220, -100, 170]) { circle(wx, -26, 40, '#2a2f3d', 7); circle(wx, -26, 16, '#c9d1de', 5); }
  });
}
function shoeMachine(x, y, s, t, run = 0) { // máquina de zapatos (del Cap. 7)
  const sh = run ? 3 * Math.sin(t * 40) : 0;
  withT(x + sh, y, s, () => {
    for (const fx of [-130, 110]) { rr(fx, -16, 20, 16, 3); fillStroke('#3a3f4d', 4, K.ink); }
    rr(-160, -300, 320, 286, 18); fillStroke('#8a90a0', 7, K.ink);
    ctx.beginPath(); ctx.moveTo(-90, -300); ctx.lineTo(-120, -390); ctx.lineTo(120, -390); ctx.lineTo(90, -300); ctx.closePath(); fillStroke('#a9b1c2', 7, K.ink);
    rr(-120, -260, 150, 110, 12); fillStroke('#1d2b3a', 6, K.ink);
    for (let k = 0; k < 3; k++) circle(-90 + k * 45, -226, 13, [K.red, K.gold, K.green][k], 4);
    if (run) { const on = Math.floor(t * 8) % 3; circle(-90 + on * 45, -226, 13, '#fff', 4); }
    withT(90, -210, 1, () => { circle(0, 0, 44, '#c9d1de', 6); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + (run ? t * 4 : 0); rr(Math.cos(a) * 44 - 9, Math.sin(a) * 44 - 9, 18, 18, 4); fillStroke('#c9d1de', 4, K.ink); } circle(0, 0, 16, '#8a90a0', 5); });
    rr(-140, -120, 280, 70, 10); fillStroke('#3a3f4d', 6, K.ink); rr(-120, -102, 240, 34, 8); ctx.fillStyle = '#16202e'; ctx.fill();
  });
}
function check2(x, y, s, ok) { // ✓ verde o ✗ roja
  withT(x, y, s, () => {
    circle(0, 0, 26, ok ? K.green : K.red, 6); ctx.beginPath();
    if (ok) { ctx.moveTo(-12, 0); ctx.lineTo(-2, 10); ctx.lineTo(14, -10); } else { ctx.moveTo(-10, -10); ctx.lineTo(10, 10); ctx.moveTo(10, -10); ctx.lineTo(-10, 10); }
    ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.stroke();
  });
}
function rowLabel(x, y, s, text, ok) { if (s <= 0) return; withT(x, y, s, () => { const w = tw(text, 34) + 100; rr(-w / 2, -34, w, 68, 34); fillStroke('#fff', 6, K.ink); check2(-w / 2 + 40, 0, .9, ok); txt(text, 22, 2, 34, K.ink); }); }

// ----- fondos -----
function buildFactoryOut() { // tu fábrica por fuera: nave con techo en diente de sierra, chimenea, portón y calle
  return onCanvas(off(W, H), () => {
    const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, '#8fd3ff'); g.addColorStop(1, '#dcf3ff'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1320);
    for (const [cx, cy, s] of [[200, 520, 1], [880, 470, .8]]) for (const [dx, dy, r] of [[-60, 0, 46], [0, -22, 60], [60, 0, 46]]) { ctx.beginPath(); ctx.arc(cx + dx * s, cy + dy * s, r * s, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); }
    rr(800, 400, 70, 260, 6); fillStroke('#b5604a', 6, K.ink);
    for (let k = 0; k < 3; k++) { const x = 90 + k * 300; ctx.beginPath(); ctx.moveTo(x, 640); ctx.lineTo(x + 300, 560); ctx.lineTo(x + 300, 640); ctx.closePath(); fillStroke('#bfe6ff', 7, K.ink); }
    rr(80, 630, 920, 670, 8); fillStroke('#c7b3ff', 8, K.ink);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { if (r === 1 && (c === 1 || c === 2)) continue; rr(140 + c * 215, 860 + r * 160, 140, 110, 8); fillStroke('#fffbe8', 6, K.ink); }
    rr(420, 1040, 240, 260, 6); fillStroke('#8a90a0', 7, K.ink); for (let y = 1070; y < 1290; y += 30) { ctx.beginPath(); ctx.moveTo(426, y); ctx.lineTo(654, y); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.stroke(); }
    rr(-10, 1290, W + 20, 34, 0); fillStroke('#c9ccd6', 6, K.ink);
    ctx.fillStyle = '#7d8494'; ctx.fillRect(0, 1324, W, H - 1324);
    ctx.setLineDash([70, 50]); ctx.lineWidth = 12; ctx.strokeStyle = '#f4f4f4'; ctx.beginPath(); ctx.moveTo(0, 1560); ctx.lineTo(W, 1560); ctx.stroke(); ctx.setLineDash([]);
  });
}
function buildFactory() { // la nave por dentro (del Cap. 7)
  return onCanvas(off(W, H), () => {
    ctx.drawImage(buildRoom('#cdd6e3', 'rgba(255,255,255,.16)'), 0, 0);
    for (let k = 0; k < 4; k++) { const x = -20 + k * 290; ctx.beginPath(); ctx.moveTo(x, 330); ctx.lineTo(x + 290, 190); ctx.lineTo(x + 290, 330); ctx.closePath(); fillStroke('#bfe6ff', 7, K.ink); }
    rr(-10, 330, W + 20, 26, 0); fillStroke('#8a90a0', 6, K.ink);
    for (const [x, w] of [[70, 26], [990, 30]]) { rr(x, 356, w, 940, 0); fillStroke('#a9b1c2', 6, K.ink); for (let y = 460; y < 1290; y += 210) { rr(x - 8, y, w + 16, 22, 6); fillStroke('#8a90a0', 5, K.ink); } }
    rr(-10, 420, W + 20, 30, 15); fillStroke('#ff9a1a', 6, K.ink);
    ctx.save(); rr(-10, 1240, W + 20, 50, 0); ctx.clip(); ctx.fillStyle = K.gold; ctx.fillRect(0, 1240, W, 50); ctx.fillStyle = K.ink; for (let x = -60; x < W + 60; x += 70) { ctx.beginPath(); ctx.moveTo(x, 1290); ctx.lineTo(x + 35, 1240); ctx.lineTo(x + 70, 1240); ctx.lineTo(x + 35, 1290); ctx.closePath(); ctx.fill(); } ctx.restore();
    const g = ctx.createLinearGradient(0, 1320, 0, H); g.addColorStop(0, '#a3abb9'); g.addColorStop(1, '#7f8796'); ctx.fillStyle = g; ctx.fillRect(0, 1320, W, H - 1320);
  });
}

// ----- escenas -----
function scTeaser(lt, t) { // GANCHO (sin sonido): vendes tu fábrica a tu peor enemigo… ¿y trabaja para ti?
  const FLIP = 2.25;
  ctx.drawImage(BG.outB, 0, 0); dim(.12);
  const flip = t > FLIP;
  cheque(lerp(560, 420, eOut(seg(t, 0, .5))), 1010, .55 * (flip ? 1 - seg(t, FLIP, FLIP + .25) : 1), -.1);
  rival(760, 1330, 1.4, t, { pose: flip ? 'hold' : 'give', face: flip ? 'sad' : 'happy', sweat: flip, hard: flip && t > FLIP + .2, label: false, jump: flip ? 0 : 10 * Math.abs(Math.sin(t * 6)) });
  if (flip && t < FLIP + .2) hardHat(760, 1330 - 400 * (1 - seg(t, FLIP, FLIP + .2)), 1.4);   // le cae un casco de obrero
  const g = ctx.createLinearGradient(0, 0, 0, 780); g.addColorStop(0, 'rgba(10,14,30,.88)'); g.addColorStop(1, 'rgba(10,14,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 780);
  pill(540, 235, 1, 'LE VENDES TU FÁBRICA', K.gold, K.ink, 40, -.02);
  withT(540, 390, 1, () => txt('A TU PEOR', 0, 0, 112, '#fff', 'center', { stroke: 22, strokeColor: K.ink }), -.03);
  withT(540, 530, 1 + .03 * Math.sin(t * 7), () => txt('ENEMIGO', 0, 0, 124, K.red, 'center', { stroke: 22, strokeColor: K.ink }), -.03);
  if (flip) stamp(540, 690, pop(t, FLIP + .05, .3), '¿Y TRABAJA PARA TI?', '#2f9e5a', .05, 58);
  vignette(.35);
}
function scVenta(lt, t) { // te paga $200.000 · pinta su nombre en tu fábrica · "¡ahora todo es mío!"
  const PAY = .6, PAINT = 1.7, MINE = 3.4, fly = eInOut(seg(lt, .15, PAY));
  ctx.drawImage(BG.outB, 0, 0); dim(.08);
  factorySign(540, 715, .9, eInOut(seg(lt, PAINT, PAINT + 1.3)));
  rival(800, 1330, 1.3, t, { pose: lt < PAY ? 'give' : lt > PAINT && lt < MINE ? 'up' : 'idle', face: 'happy', labelS: lt > MINE ? 0 : pop(lt, .2), jump: lt > MINE ? 18 * Math.abs(Math.sin(t * 10)) : 0 });
  const boxed = lt > PAINT + .6;
  pawnChar(270, 1330, 1.3, { pose: boxed ? 'hold' : lt > PAY ? 'up' : 'give', face: 'happy', t, shadow: false, jump: lt > PAY && lt < PAINT ? 18 * Math.abs(Math.sin(t * 9)) : 0 });
  if (boxed) mysteryBox(270, 1215, .55 * pop(lt, PAINT + .6, .3), 0, t);   // tú te vas con una caja con "?"
  if (lt < PAINT + .5) cheque(lerp(860, 300, fly), lerp(1010, 900, fly) - 160 * Math.sin(Math.PI * fly), .5 * (1 - .25 * fly) * (1 - seg(lt, PAINT + .2, PAINT + .5)), lerp(.1, -.1, fly));
  if (lt > PAY && lt < PAINT + .5) bigNum(540, 545, pop(lt, PAY, .3) * (1 - seg(lt, PAINT + .2, PAINT + .5)) * (1 + .03 * Math.sin(t * 9)), '+$200.000', K.green, 140);
  if (lt > MINE) speech(620, 900, pop(lt, MINE, .25) * (1 + .04 * Math.sin(t * 12)), '¡AHORA TODO ES MÍO!', '#fff', 46, 1);
  vignette(.3);
}
function scMarca(lt, t) { // pero hay algo que no compró · sus zapatos con sombrero no se venden · la cadena quiere TU marca
  const ASK = 3.5, NADA = 4.3, ORDER = 6.8;
  if (lt < SHOP) { // la pregunta abierta: ¿qué no compró?
    ctx.drawImage(BG.outB, 0, 0); dim(.5);
    for (let i = 0; i < 12; i++) { const a = t * .5 + i * Math.PI / 6; ctx.beginPath(); ctx.moveTo(540, 880); ctx.lineTo(540 + Math.cos(a) * 900, 880 + Math.sin(a) * 900); ctx.lineTo(540 + Math.cos(a + .13) * 900, 880 + Math.sin(a + .13) * 900); ctx.closePath(); ctx.fillStyle = 'rgba(255,240,170,.12)'; ctx.fill(); }
    mysteryBox(540, 1000 + 10 * Math.sin(t * 4), 1.7 * pop(lt, 0, .35), 0, t);
    pill(540, 580, pop(lt, .25), '¿QUÉ NO COMPRÓ?', K.gold, K.ink, 50, -.03);
    vignette(.4);
    return;
  }
  if (lt < CHAIN) { // sus zapatos con sombrero de copa: nadie los compra
    const l2 = lt - SHOP;
    ctx.drawImage(BG.streetB, 0, 0); dim(.1);
    rival(850, 1150, 1.15, t, { pose: lt > NADA ? 'sad' : 'give', face: lt > NADA ? 'sad' : 'happy', sweat: lt > NADA, labelS: lt > ASK - .1 ? 0 : pop(l2, .2) });
    rr(130, 1080, 820, 40, 10); fillStroke('#c98b4f', 7, K.ink); rr(160, 1120, 760, 210, 8); fillStroke('#a8693a', 7, K.ink);
    for (let i = 0; i < 3; i++) hatShoe(250 + i * 190, 1060, .75 * pop(l2, .1 + i * .12, .25), i);
    withT(700, 1278, pop(l2, .4), () => { rr(-110, -40, 220, 80, 12); fillStroke('#fff', 6, K.ink); txt('$30 EL PAR', 0, 2, 34, K.purple); }, .05);
    for (let i = 0; i < 3; i++) { const u = seg(l2, .2 + i * .9, 2.8 + i * .9); if (u > 0 && u < 1) pawnChar(lerp(-140, 1240, u), 1500, .9, { c: ['blue', 'green', 'teal'][i], t: t + i, shadow: false, face: 'smile' }); }
    if (lt > ASK && lt < NADA) speech(420, 820, pop(lt, ASK, .2), '¿SE VENDEN?', '#fff', 54, 1);
    if (lt > NADA) {
      stamp(500, 800, pop(lt, NADA, .25), 'PARA NADA', K.red, -.08, 80);
      counterPill(500, 590, pop(lt, NADA + .2), 'VENDIDOS', '0', K.red);
      tumbleweed(lerp(-120, 1200, seg(lt, NADA, NADA + 1.3)), 1040 - 26 * Math.abs(Math.sin(t * 7)), 50, t * 8);
    }
    vignette(.3); flashCut(lt, SHOP);
    return;
  }
  // la cadena quiere TU marca: 5.000 pares
  const l3 = lt - CHAIN, open = eOut(seg(l3, .5, 1.0));
  ctx.drawImage(BG.outB, 0, 0); dim(.1);
  truck(lerp(1500, 830, eOut(seg(l3, 0, .6))), 1330, .9);
  pawnChar(250, 1330, 1.3, { pose: 'up', face: open > .5 ? 'happy' : 'wow', t, shadow: false, jump: open > .5 ? 20 * Math.abs(Math.sin(t * 9)) : 0 });
  mysteryBox(250, 1080, .75, open, t);
  if (l3 > .6) stamp(540, 580, pop(l3, .6, .25), '¡QUIEREN TU MARCA!', '#2f9e5a', -.05, 62);
  if (lt > ORDER) orderCard(640, 800, pop(lt, ORDER, .3) * .9, '5.000');
  vignette(.3); flashCut(lt, CHAIN);
}
function scGiro(lt, t) { // tú: pedidos sin fábrica · él: fábrica sin pedidos → le pagas $10 por par y trabaja para ti → +$100.000 · quedan 22
  if (lt < WORK) {
    ctx.drawImage(BG.factB, 0, 0); dim(.15);
    ctx.fillStyle = 'rgba(255,79,139,.18)'; ctx.fillRect(0, 470, 540, 900);
    ctx.fillStyle = 'rgba(155,107,255,.18)'; ctx.fillRect(540, 470, 540, 900);
    rr(530, 470, 20, 900, 0); fillStroke('#fff', 6, K.ink);
    pill(280, 560, pop(lt, .05), 'TÚ', K.pink, '#fff', 44); pill(800, 560, pop(lt, .1), 'ÉL', K.purple, '#fff', 44);
    rowLabel(280, 670, pop(lt, .25), 'PEDIDOS', true); rowLabel(280, 760, pop(lt, .45), 'FÁBRICA', false);
    rowLabel(800, 670, pop(lt, .35), 'FÁBRICA', true); rowLabel(800, 760, pop(lt, .55), 'PEDIDOS', false);
    for (let i = 0; i < 5; i++) withT(280 + (i % 2 ? 14 : -14), 1060 - i * 28, .5, () => { rr(-120, -40, 240, 80, 10); fillStroke('#fff', 5, K.ink); rr(-120, -40, 240, 24, [10, 10, 0, 0]); fillStroke(K.blue, 5, K.ink); }, (i % 2 ? .05 : -.05));
    pawnChar(280, 1330, 1.15, { pose: 'hold', face: 'wow', t, shadow: false, sweat: true });
    cobweb(552, 470, 170); cobweb(1080, 470, 170, -1, 1);
    rival(800, 1330, 1.15, t, { pose: 'sad', face: 'sad', label: false });
    vignette(.32);
    return;
  }
  ctx.drawImage(BG.factB, 0, 0); dim(.06);
  if (lt < CASH) { // le pagas $10 por par… y ahora trabaja para ti
    const l2 = lt - WORK, boss = lt > BOSS;
    shoeMachine(640, 1250, .95, t, 1);
    for (let i = 0; i < 5; i++) { const u = (l2 * .7 + i / 5) % 1; yourShoe(lerp(480, 120, u), 1210, .5, 0); }
    rr(90, 1240, 420, 18, 8); fillStroke('#3a3f4d', 5, K.ink);
    rival(890, 1330, 1.1, t, { pose: 'hold', face: boss ? 'sad' : 'smile', sweat: boss, hard: true, label: false });
    pawnChar(220, 1340, 1.05, { pose: boss ? 'up' : 'give', face: 'happy', t, shadow: false });
    pill(540, 570, pop(l2, .1), 'LE PAGAS $10 POR PAR', K.gold, K.ink, 44, -.02);
    if (boss) stamp(540, 720, pop(lt, BOSS, .25), '¡TRABAJA PARA TI!', '#2f9e5a', -.06, 66);
    vignette(.3); flashCut(lt, WORK);
    return;
  }
  if (lt < LEFT) { // +$100.000
    const l3 = lt - CASH;
    rival(860, 1330, 1.1, t, { pose: 'sad', face: 'sad', hard: true, label: false });
    pawnChar(260, 1330, 1.3, { pose: 'up', face: 'happy', t, shadow: false, jump: 26 * Math.abs(Math.sin(t * 9)) });
    withT(540, 570, pop(l3, .05), () => { rr(-360, -46, 720, 92, 46); fillStroke('#1d2b3a', 6, K.gold); txt('VENDES A $30', -180, 2, 38, '#fff'); txt('LE PAGAS $10', 180, 2, 38, '#c7b3ff'); });
    bigNum(540, 750, pop(l3, .1, .3) * (1 + .03 * Math.sin(t * 9)), '+$100.000', K.green, 160);
    confetti(t, D3 + CASH, 90, 7, [K.green, K.gold, '#fff', K.orange]);
    vignette(.3);
    return;
  }
  // quedan 22 capítulos para el millón
  const l4 = lt - LEFT;
  dim(.62);
  trophy(540, 1270, 1.2 * pop(l4, .1, .4), t);
  pill(540, 560, pop(l4, .05), 'TEMPORADA 1', K.gold, K.ink, 40);
  bigNum(540, 700, pop(l4, .15, .3) * (1 + .02 * Math.sin(t * 6)), 'QUEDAN 22', K.pink, 150);
  withT(540, 830, pop(l4, .4), () => txt('CAPÍTULOS PARA EL MILLÓN', 0, 0, 54, '#fff', 'center', { stroke: 11, strokeColor: K.ink }));
  vignette(.4); flashCut(lt, LEFT);
}
const SCENES = { teaser: scTeaser, venta: scVenta, marca: scMarca, giro: scGiro };
function buildScenes() { BG.outB = blurred(buildFactoryOut(), 5); BG.factB = blurred(buildFactory(), 6); BG.streetB = blurred(buildStreet(), 6); }

// ----- dato real: subcontratar (Nike, informe anual 10-K de 2024 ante la SEC) -----
function factOutsourcing(t) {
  pill(0, -206, pop(t, T_FACT + .5), 'NIKE · INFORME ANUAL 2024 (SEC)', '#fff', K.ink, 26);
  const s1 = pop(t, 32.0, .3);
  if (s1 > 0) withT(-250, -30, s1, () => { circle(0, 0, 100, K.pink + '33', 0); logoBadge(0, 0, 3.0); pill(0, 130, 1, 'LA MARCA', K.pink, '#fff', 28); });
  for (let i = 0; i < 3; i++) {
    const s = pop(t, 33.6 + i * .15, .3); if (s <= 0) continue;
    const y = -120 + i * 105, a = Math.atan2(y + 30, 250);
    withT(-40, (y - 30) / 2, s * .55, () => arrowR(0, 0, 1, '#fff'), a);
    withT(230, y, s * .72, factoryIcon);
  }
  if (t > 33.9) txt('OTRAS FÁBRICAS LE HACEN TODO', 120, 160, 24, '#556', 'center', { weight: 800 });
  if (t > 35.7) withT(0, 220, pop(t, 35.7), () => txt('SUBCONTRATAR', 0, 0, 62, K.gold, 'center', { stroke: 12, strokeColor: K.ink }));
}

// ----- tablero -----
function drawWorld(t) {
  ctx.drawImage(BG.world, WX0, WY0);
  trophyTrails(BR9); trophy(TROPHY[0], TROPHY[1], 1, t);
  // capítulo 8 (ya recorrido)
  road(P8, OFF8); road(OFF8, F8);
  plusTile(P8[0], P8[1], '+$90.000'); periodTile(OFF8[0], OFF8[1], 'LA OFERTA', '$200.000');
  for (const p of [P8, OFF8]) check(p[0] + 82, p[1] - 58);
  // camino nuevo
  road(A9, Q9, 70); road(Q9, P9, 70); road(P9, F9);
  drawOldFork(F8, BR8, 0, t, XT, 'CRUCE 8', optIcon8, D1, 10.85);
  stateTile(Q9[0], Q9[1], t, 11.35, 20.4, () => eventTile(K.purple, '#6a40c9', () => mysteryBox(0, 40, .55, 0, t), 'MISTERIO'), 'PEDIDO');
  stateTile(P9[0], P9[1], t, 21.35, 30.5, () => eventTile(K.blue, '#2c63c9', () => hardHat(0, 190, 1.3), 'EL GIRO'), '+$100.000');
  for (const [p, tc] of [[Q9, 20.85], [P9, 37.5]]) if (t > tc) check(p[0] + 82, p[1] - 58);
  drawNewFork(F9, BR9, t, 'CRUCE 9', optIcon);
  const P = hopPos(HOPS, t, F8);
  pawn(P.pos[0], P.pos[1] - P.lift, 1, P.sq, t < 5.0 ? 'wow' : 'smile', t);
}

// ----- capas sobre el tablero -----
function overlays(t) {
  voteBars(t, T_RES - .2, T_RES + 1.9, { title: '¡GANÓ LA A!', col: K.green, win: 0, rows: [['A', 'Vender la fábrica', 5, K.green], ['B', 'No vender y competirle', 2, K.red]], handles: VOTES });
  factPanel(t, T_FACT, T_FORK - .2, 'DATO REAL', 560, () => factOutsourcing(t));   // 560 de alto: con el HUD grande, el título no choca con "LOS COMENTARIOS DECIDEN"
  if (t > T_FORK + .3 && t < OPT_T[0] + .1) burst(540, 600, pop(t, T_FORK + .3) * (1 - seg(t, OPT_T[0] - .2, OPT_T[0] + .1)), -.05, '¡NUEVO CRUCE!', 80, K.blue, '#fff', 6);
  optionCards(t, BR9, optIcon);
  endScreen(t, E, BR9, EP.end);
}

// ----- miniatura -----
function drawThumb() {
  const t = 24.0;
  ctx.drawImage(BG.factB, 0, 0); dim(.1);
  shoeMachine(600, 1430, 1.3, t, 1);
  for (let i = 0; i < 4; i++) yourShoe(140 + i * 120, 1520 + (i % 2) * 30, .55, (i - 1.5) * .15);
  rival(870, 1640, 1.9, t, { pose: 'hold', face: 'sad', sweat: true, hard: true, label: false });
  pawnChar(250, 1820, 1.8, { pose: 'up', face: 'happy', t, shadow: false });
  withT(870, 1000, 1, () => { rr(-150, -44, 300, 88, 20); fillStroke(K.gold, 6, K.ink); txt('$10 EL PAR', 0, 2, 44, K.ink); }, .06);
  const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(10,14,30,.9)'); g.addColorStop(1, 'rgba(10,14,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 900);
  pill(540, 150, 1, 'TU CAMINO AL MILLÓN · CAP. 9', '#fff', K.ink, 34);
  withT(540, 320, 1, () => txt('LE VENDÍ MI FÁBRICA', 0, 0, fitSize('LE VENDÍ MI FÁBRICA', 110, 960), '#fff', 'center', { stroke: 18, strokeColor: K.ink }), -.04);
  withT(540, 470, 1, () => txt('A MI ENEMIGO', 0, 0, 116, K.gold, 'center', { stroke: 20, strokeColor: K.ink }), -.04);
  stamp(540, 660, 1.05, '…Y AHORA TRABAJA PARA MÍ', '#2f9e5a', -.05, 52);
  vignette(.3);
}

// ----- efectos de sonido propios del capítulo (tiempo de historia; saltos, inmersiones, dinero, opciones y final los pone el motor) -----
const SFX = [
  [0, 'boom', .3], [.1, 'swish', .2], [.4, 'cashreg', .18], [2.25, 'whoosh', .25], [2.45, 'thump', .45], [2.47, 'womp', .25], [2.5, 'popbig', .35],
  [3.85, 'popbig', .45], [3.9, 'tada', .25], [4.1, 'swish', .2], [4.35, 'thump', .35], [4.37, 'crash', .1],
  [5.75, 'whoosh', .3], [6.2, 'cashreg', .35], [6.25, 'tada', .25], [6.3, 'applause', .12], ...Array.from({ length: 6 }, (_, i) => [7.3 + i * .22, 'swish', .12]), [8.7, 'thump', .3], [9.0, 'popbig', .35], [9.05, 'boing', .2],
  [11.5, 'chord', .25], [11.6, 'ting', .2], [13.0, 'whoosh', .3], ...Array.from({ length: 3 }, (_, i) => [13.1 + i * .12, 'pop', .2]), [14.9, 'pop', .3], [15.7, 'thump', .45], [15.72, 'womp', .35], [15.8, 'cricket2', .25],
  [16.8, 'whoosh', .35], [17.3, 'thump', .4], [17.35, 'popbig', .35], [17.4, 'tada', .2], [18.2, 'popbig', .35], [18.25, 'bling', .25],
  [21.5, 'swish', .2], [21.7, 'pop', .2], [21.9, 'pop', .2], [23.2, 'whoosh', .3], ...Array.from({ length: 8 }, (_, i) => [23.3 + i * .22, 'tok', .12]), [25.0, 'popbig', .4], [25.05, 'boing', .2],
  [26.6, 'cashreg', .35], [26.6, 'tada', .3], [26.65, 'applause', .18], [28.2, 'chord', .3], [28.3, 'popbig', .35],
  [31.1, 'popbig', .4], [31.4, 'ting', .14], [32.0, 'pop', .3], [33.6, 'pop', .25], [33.75, 'pop', .25], [33.9, 'pop', .25], [35.7, 'thump', .4], [35.72, 'tada', .2],
  [37.8, 'whoosh', .3], [37.85, 'popbig', .35], [37.9, 'chord', .28],
];
