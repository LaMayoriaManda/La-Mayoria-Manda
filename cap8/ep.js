// ===== "Tu camino al millón" — Capítulo 8: patrocinas al peor equipo del país (ganó la C, 5 a 4) =====
// Solo datos + mundo + escenas. Todo lo demás vive en ../motor/core.js.
// Desde este capítulo (ESTUDIO_SHORTS.md 9.6): sello rápido del voto, golpe de zoom, HUD para quien llega nuevo,
// trama B fija ("el de enfrente", la fábrica rival), el dato real es el giro, y termina en un dilema de 2 opciones.
const EP = {
  lang: 'es', id: 'cap8', seed: 81, hudFrom: 3.9, punch: .03,
  T: { goal: 'DE $100 A $1M', tag: 'CAP. 8', vote: 'LOS COMENTARIOS DECIDEN', comment: 'COMENTA TU LETRA', firstNext: '', sub: '', subd: '' },
  keyw: new Set(['marca', 'peor', 'equipo', 'mejor', 'negocio', 'ganó', 'cinco', 'cuatro', 'tropiezo', 'enfrente', 'campeón', 'ríe', 'partido', 'cero', 'siete', 'logo', 'foto', 'gol', 'contra', 'pedidos', 'pares', 'real', 'exposición', 'puerta', 'fábrica', 'vendes', 'compites', 'letra']),
  voiceStyle: 'Energetic, charismatic narrator of a viral YouTube Shorts story series, neutral Latin American Spanish accent. Brisk but clear pace like a storyteller hooking the viewer. Build suspense before every number, take short dramatic pauses at each ellipsis, sound excited on wins, playful on funny moments and a bit deflated on setbacks. End questions with real curiosity.',
};

// ----- mundo (sigue el tablero del Cap. 7) -----
const P7 = [750, -6680], MONTH7 = [520, -6880], F7 = [540, -7110];
const BR7 = [ // cruce 7 (ya votado): ganó la C
  { L: 'A', col: K.blue, p: [190, -7330] }, { L: 'B', col: K.pink, p: [420, -7410] },
  { L: 'C', col: K.orange, p: [660, -7410], q: [680, -7650] }, { L: 'D', col: K.purple, p: [890, -7330] },
];
const A8 = BR7[2].p, Q8 = BR7[2].q, P8 = [820, -7880], OFF8 = [600, -8080], F8 = [540, -8330];
// Cruce 8: dilema de 2 opciones (prueba nº 9 del estudio)
const BR8 = [
  { L: 'A', name: 'VENDER LA FÁBRICA', short: 'VENDER', col: K.green, p: [320, -8560], q: [280, -8800], l1: 'Te llevas $200.000 hoy…', l2: '…y el de enfrente se queda con todo' },
  { L: 'B', name: 'NO VENDER Y COMPETIRLE', short: 'COMPETIR', col: K.red, p: [760, -8560], q: [800, -8800], l1: 'Sigues siendo el dueño…', l2: '…y el de enfrente va por ti' },
];
const TROPHY = [540, -10050];
const WX0 = -700, WY0 = -10720, WW = 2500, WH = 4700;
const LAKES = [[1030, -6900, 110, 62, -.1], [80, -7180, 110, 60, .2], [1040, -7620, 110, 62, -.2], [80, -8020, 120, 66, .3], [1020, -8420, 110, 60, .1], [1000, -9300, 120, 66, -.1], [90, -9380, 110, 60, .2]];
const WORLD_PATH = [[P7, MONTH7], [MONTH7, F7], ...BR7.map(b => [F7, b.p]), [A8, Q8], [Q8, P8], [P8, OFF8], [OFF8, F8], ...BR8.flatMap(b => [[F8, b.p], [b.p, b.q]])];

// ----- línea de tiempo (segundos de historia; la voz lo re-sincroniza frase por frase) -----
const T_RES = 4.05, XT = 4.35;                   // resultado del voto (sello) · se tachan A, B y D
const HOPS = [[5.0, F7, A8], [11.45, A8, Q8], [18.05, Q8, P8], [30.2, P8, OFF8], [35.95, OFF8, F8]];
const MONEY = [[0, 75000], [7.6, 35000], [21.9, 125000]];
const DELTAS = [[7.6, '-$40.000', K.red, false], [21.9, '+$90.000', K.green, false]];
const CAM = [
  [0, 560, -7300, .9], [5.0, 560, -7300, .9], [5.5, 660, -7460, 1], [11.45, 660, -7460, 1], [11.95, 690, -7640, 1], [18.05, 690, -7640, 1],
  [18.55, 780, -7850, 1], [30.2, 780, -7850, 1], [30.7, 620, -8050, 1], [35.95, 620, -8050, 1], [36.6, 540, -8330, .95], [37.3, 540, -8560, .86], [99, 540, -8560, .86],
];
const D1 = 5.6, D2 = 12.0, D3 = 18.6, D4 = 30.75;   // inicio de cada escena
const PHOTO = 2.8;                                  // partes de la escena del partido (segundos locales): las fotos
const DIVES = [
  { p: () => F7, a: -1, b: -.55, c: 3.45, d: 3.9, f: 'teaser' },
  { p: () => A8, a: D1, b: D1 + .45, c: 11.0, d: 11.45, f: 'setup' },
  { p: () => Q8, a: D2, b: D2 + .45, c: 17.6, d: 18.05, f: 'partido' },
  { p: () => P8, a: D3, b: D3 + .45, c: 22.8, d: 23.25, f: 'pedidos' },
  { p: () => OFF8, a: D4, b: D4 + .45, c: 35.5, d: 35.95, f: 'oferta' },
];
const T_FACT = 23.5, T_FORK = 36.0;
const OPT_T = [37.0, 39.0, 41.4];
const E = OPT_T[2], T_COM = E + .9;
EP.end = { ask: '¿LA VENDES?', tCom: T_COM, tFirst: 999, tSub: 999 };   // sin "suscríbete" ni "los primeros salen…" (van en el comentario fijado)
EP.musicDips = [[16.5, 17.5], [33.0, 34.4]];
const END = T_COM + 1.9;
const SECTIONS = [[0, 'EL VOTO'], [D1, 'EL PATROCINIO'], [D2, 'PRIMER PARTIDO'], [D2 + PHOTO, 'LAS FOTOS'], [D3, 'FIN DE MES'], [T_FACT, 'DATO REAL'], [D4, 'LA OFERTA'], [T_FORK, 'CRUCE 8: TÚ DECIDES']];
// Guion: cada bloque es una tirada de voz; cada frase [inicio en la historia, subtítulo, (texto para la voz si lleva números)]
const BLOCKS = [
  { e: 3.5, c: [[.15, 'Le pones tu marca al peor equipo del país…'], [2.25, 'y es tu mejor negocio.']] },
  { e: 5.45, c: [[4.05, '¡Ganó la C,'], [4.75, 'cinco a cuatro!']] },
  { e: 8.4, c: [[6.2, 'Pagas $40.000 al Deportivo Tropiezo.', 'Pagas cuarenta mil dólares al Deportivo Tropiezo.']] },
  { e: 10.95, c: [[8.6, 'El de enfrente patrocina al campeón…'], [10.3, 'y se ríe.']] },
  { e: 14.6, c: [[12.5, 'Primer partido:'], [13.4, 'cero a siete.']] },
  { e: 17.45, c: [[14.8, 'Tu logo sale en la foto de cada gol…'], [16.7, 'en contra.']] },
  { e: 22.7, c: [[19.2, 'Pero a fin de mes…'], [20.2, 'llegan pedidos de 3.000 pares:', 'llegan pedidos de tres mil pares:'], [21.9, '¡$90.000!', '¡noventa mil dólares!']] },
  { e: 29.9, c: [[23.6, 'Dato real:'], [24.4, 'cuanto más ves una marca, más te gusta.'], [27.6, 'Se llama efecto de mera exposición.']] },
  { e: 35.4, c: [[31.3, 'Entonces el de enfrente toca tu puerta:'], [33.2, '$200.000 por tu fábrica.', 'doscientos mil dólares por tu fábrica.']] },
  { e: OPT_T[1] - .05, c: [[OPT_T[0] + .05, 'Camino A:'], [OPT_T[0] + .8, 'vendes.']] },
  { e: OPT_T[2] - .05, c: [[OPT_T[1] + .05, 'Camino B:'], [OPT_T[1] + .8, 'no vendes… y le compites.']] },
  { e: T_COM - .1, c: [[E + .1, '¿La vendes?']] },
  { e: END - .4, c: [[T_COM, 'Comenta tu letra.']] },
];
// Primeros votantes REALES del Cap. 7, en orden de llegada (contados el 12 nov, incluidos los retenidos para revisión).
// Resultado: C 5 · B 4 · A 2 · D 0. Los nombres completos y el resto, en la descripción y el comentario fijado.
const VOTES = ['@sanchezmoralesjaredisaias6505', '@Julibloxfruits', '@NachoGastonFranco', '@RenzoParrado'];

// ----- iconos del cruce 7 (ya votado) -----
function gem(x, y, s, col = '#7fe3ff') { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-30, -12); ctx.lineTo(-16, -30); ctx.lineTo(16, -30); ctx.lineTo(30, -12); ctx.lineTo(0, 30); ctx.closePath(); fillStroke(col, 5, K.ink); ctx.beginPath(); ctx.moveTo(-30, -12); ctx.lineTo(30, -12); ctx.moveTo(-8, -30); ctx.lineTo(-12, -12); ctx.lineTo(0, 30); ctx.moveTo(8, -30); ctx.lineTo(12, -12); ctx.lineTo(0, 30); ctx.lineWidth = 3; ctx.strokeStyle = K.ink; ctx.stroke(); }); }
function globeIcon() {
  circle(0, 0, 58, '#6cc6f0', 6);
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 55, 0, 7); ctx.clip();
  for (const [x, y, rx, ry, a] of [[-22, -18, 26, 18, .4], [24, 14, 22, 30, -.3], [-10, 34, 16, 10, 0]]) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, a, 0, 7); fillStroke('#5cc06a', 4, K.ink); }
  ctx.restore();
}
function soccerBall(x, y, r, rot = 0) {
  withT(x, y, 1, () => {
    circle(0, 0, r, '#fff', Math.max(4, r * .12));
    ctx.beginPath(); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * Math.PI * 2 / 5; ctx.lineTo(Math.cos(a) * r * .34, Math.sin(a) * r * .34); } ctx.closePath(); ctx.fillStyle = K.ink; ctx.fill();
    for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * Math.PI * 2 / 5; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * .34, Math.sin(a) * r * .34); ctx.lineTo(Math.cos(a) * r * .8, Math.sin(a) * r * .8); ctx.lineWidth = Math.max(2, r * .07); ctx.strokeStyle = K.ink; ctx.stroke(); }
  }, rot);
}
function robotHead(x, y, s) {
  withT(x, y, s, () => {
    rr(-4, -92, 8, 26, 3); fillStroke('#a9b1c2', 4, K.ink); circle(0, -96, 10, K.red, 4);
    rr(-62, -66, 124, 110, 20); fillStroke('#c9d1de', 6, K.ink);
    for (const ex of [-26, 26]) { circle(ex, -24, 18, '#1d2b3a', 5); circle(ex, -24, 9, '#5ff0ff', 0); }
    rr(-34, 8, 68, 22, 6); fillStroke('#1d2b3a', 4, K.ink);
  });
}
function optIcon7(i) {
  if (i === 0) { sneaker(0, 26, .52, K.gold); gem(-30, -40, .9); }
  if (i === 1) globeIcon();
  if (i === 2) { shirt(-22, 0, .82, K.orange, false); logoBadge(-22, 4, .9); soccerBall(42, 34, 30); }
  if (i === 3) robotHead(0, 16, .85);
}

// ----- tu marca, el equipo y el de enfrente -----
function logoBadge(x, y, s) { // el logo de tu marca: un zapatito dorado en un escudo redondo
  withT(x, y, s, () => { circle(0, 0, 26, '#fff', 5); circle(0, 0, 19, K.gold, 4); sneaker(0, 3, .13, K.pink); });
}
// jugador del Deportivo Tropiezo (camiseta naranja con tu logo en el pecho)
function player(x, y, s, t, o = {}) {
  pawnChar(x, y, s, { c: o.c || 'orange', t, shadow: o.shadow !== undefined ? o.shadow : false, ...o });
  if (o.logo !== false) logoBadge(x, y - (o.jump || 0) - 62 * s, s * (o.big || 1));
}
function topHat(x, y, s) { withT(x, y, s, () => { rr(-62, -212, 124, 16, 8); fillStroke('#1d1b26', 5, K.ink); rr(-40, -290, 80, 84, 10); fillStroke('#1d1b26', 5, K.ink); rr(-40, -232, 80, 16, 0); ctx.fillStyle = K.red; ctx.fill(); }); }
function mustache(x, y, s) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(0, -142); ctx.quadraticCurveTo(-20, -156, -40, -138); ctx.quadraticCurveTo(-22, -142, 0, -134); ctx.quadraticCurveTo(22, -142, 40, -138); ctx.quadraticCurveTo(20, -156, 0, -142); ctx.fillStyle = K.ink; ctx.fill(); }); }
// el de enfrente: la fábrica rival (sombrero de copa y bigote; vuelve en cada capítulo)
function rival(x, y, s, t, o = {}) {
  pawnChar(x, y, s, { c: 'purple', t, shadow: false, ...o });
  const yy = y - (o.jump || 0);
  mustache(x, yy, s); topHat(x, yy, s);
  if (o.label !== false) pill(x, yy - 330 * s, o.labelS !== undefined ? o.labelS : 1, 'EL DE ENFRENTE', '#fff', K.purple, 26);
}
function jersey(x, y, s, col = K.orange, rot = 0) { // camiseta grande en un gancho
  withT(x, y, s, () => {
    ctx.beginPath(); ctx.moveTo(-12, -78); ctx.quadraticCurveTo(-12, -100, 6, -100); ctx.quadraticCurveTo(22, -100, 18, -86); ctx.lineWidth = 6; ctx.strokeStyle = '#8a90a0'; ctx.lineCap = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-70, -66); ctx.lineTo(70, -66); ctx.lineWidth = 7; ctx.strokeStyle = '#8a90a0'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-34, -64); ctx.quadraticCurveTo(0, -40, 34, -64); ctx.lineTo(96, -34); ctx.lineTo(74, 10); ctx.lineTo(52, -2); ctx.lineTo(52, 92); ctx.lineTo(-52, 92); ctx.lineTo(-52, -2); ctx.lineTo(-74, 10); ctx.lineTo(-96, -34); ctx.closePath(); fillStroke(col, 6, K.ink);
    ctx.beginPath(); ctx.moveTo(-34, -64); ctx.quadraticCurveTo(0, -40, 34, -64); ctx.lineWidth = 8; ctx.strokeStyle = '#fff'; ctx.stroke();
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 52, 92); ctx.lineTo(sd * 52, -2); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.stroke(); }
    logoBadge(0, 14, 1.25);
  }, rot);
}
function goldCup(x, y, s, t) { // copa del campeón (base en y)
  if (s <= 0) return;
  withT(x, y, s, () => {
    const g = ctx.createRadialGradient(0, -150, 20, 0, -150, 200); g.addColorStop(0, 'rgba(255,220,90,.6)'); g.addColorStop(1, 'rgba(255,220,90,0)'); ctx.fillStyle = g; ctx.fillRect(-200, -350, 400, 400);
    rr(-70, -40, 140, 40, 8); fillStroke('#6b4a2f', 6, K.ink); rr(-18, -100, 36, 64, 6); fillStroke(K.gold, 6, K.ink);
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 82, -190, 32, sd > 0 ? -Math.PI / 2 : Math.PI / 2, sd > 0 ? Math.PI / 2 : Math.PI * 1.5); ctx.lineWidth = 20; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.lineWidth = 10; ctx.strokeStyle = K.gold; ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-92, -250); ctx.lineTo(92, -250); ctx.quadraticCurveTo(84, -116, 0, -100); ctx.quadraticCurveTo(-84, -116, -92, -250); ctx.closePath(); fillStroke(K.gold, 7, K.ink);
    starPath(0, -190, 30); fillStroke('#fff', 5, K.ink);
  });
}
function scoreboard(x, y, s, a, b, flash = 0) {
  withT(x, y, s, () => {
    rr(-300, -78, 600, 156, 22); fillStroke('#1d2b3a', 7, K.ink);
    rr(-290, -68, 230, 46, 12); ctx.fillStyle = K.orange; ctx.fill(); txt('TROPIEZO', -175, -44, 28, '#fff');
    rr(60, -68, 230, 46, 12); ctx.fillStyle = '#4a5568'; ctx.fill(); txt('RIVALES', 175, -44, 28, '#fff');
    txt(String(a), -175, 30, 74, K.gold); txt('–', 0, 24, 64, '#fff'); txt(String(b), 175, 30, 74, flash ? '#fff' : K.red);
  });
}
function goalFrame(x, y, s, shake = 0) { // portería vista de frente (base en y)
  withT(x + shake * 4 * Math.sin(shake * 60), y, s, () => {
    ctx.save(); rr(-300, -330, 600, 330, 0); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(-300, -330, 600, 330);
    ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 3;
    for (let k = -300; k <= 300; k += 30) { ctx.beginPath(); ctx.moveTo(k, -330); ctx.lineTo(k + (shake ? 6 * Math.sin(k + shake * 30) : 0), 0); ctx.stroke(); }
    for (let k = -330; k <= 0; k += 30) { ctx.beginPath(); ctx.moveTo(-300, k); ctx.lineTo(300, k); ctx.stroke(); }
    ctx.restore();
    for (const sd of [-1, 1]) { rr(sd * 300 - 13, -340, 26, 344, 8); fillStroke('#fff', 6, K.ink); }
    rr(-313, -352, 626, 26, 8); fillStroke('#fff', 6, K.ink);
  });
}
function buildField() { // estadio: cielo, gradas con público, vallas y cancha
  return onCanvas(off(W, H), () => {
    const g = ctx.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, '#6fbaf0'); g.addColorStop(1, '#bfe6ff'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 560);
    for (const x of [90, 990]) { rr(x - 10, 60, 20, 420, 6); fillStroke('#a9b1c2', 5, K.ink); rr(x - 70, 30, 140, 70, 10); fillStroke('#fffbe8', 5, K.ink); }
    ctx.beginPath(); ctx.moveTo(-10, 520); ctx.lineTo(W + 10, 480); ctx.lineTo(W + 10, 900); ctx.lineTo(-10, 900); ctx.closePath(); fillStroke('#7d8494', 6, K.ink);
    const r = rng(5), cols = [K.orange, '#fff', K.purple, K.gold, K.blue, K.pink, '#21c4c4'];
    for (let row = 0; row < 7; row++) for (let i = 0; i < 26; i++) { const x = 20 + i * 41 + (row % 2) * 20 + r() * 8, y = 540 + row * 52 + r() * 6; circle(x, y, 15, cols[Math.floor(r() * cols.length)], 3); circle(x, y + 22, 12, '#4a5568', 0); }
    rr(-10, 900, W + 20, 70, 0); fillStroke('#fff', 6, K.ink);
    for (let k = 0; k < 6; k++) { rr(20 + k * 180, 912, 160, 46, 8); ctx.fillStyle = [K.blue, K.red, K.green][k % 3]; ctx.fill(); }
    for (let y = 970; y < H; y += 120) { ctx.fillStyle = Math.floor((y - 970) / 120) % 2 ? '#4fb35a' : '#5cc06a'; ctx.fillRect(0, y, W, 120); }
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 1330); ctx.lineTo(W, 1330); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(540, 1330, 230, 90, 0, 0, Math.PI); ctx.stroke();
  });
}
function buildOffice() { // tu fábrica por dentro: pared, ventanal y puerta a la derecha
  return onCanvas(off(W, H), () => {
    ctx.drawImage(buildRoom('#cdd6e3', 'rgba(255,255,255,.16)'), 0, 0);
    rr(80, 360, 460, 360, 18); fillStroke('#bfe6ff', 8, K.ink); ctx.beginPath(); ctx.moveTo(140, 420); ctx.lineTo(250, 540); ctx.lineWidth = 16; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineCap = 'round'; ctx.stroke();
    rr(-10, 420, W + 20, 26, 13); fillStroke('#ff9a1a', 6, K.ink);
  });
}
function buildOrders() { // oficina con el póster del portero
  return onCanvas(off(W, H), () => {
    ctx.drawImage(buildRoom('#e7defa', 'rgba(155,107,255,.12)'), 0, 0);
    desk('#c98b4f', '#a8693a');
  });
}
// foto de periódico: tu portero en el piso, el balón en la red y tu logo enorme
function goalPhoto(x, y, s, rot, n, t) {
  withT(x, y, s, () => {
    ctx.fillStyle = 'rgba(0,0,0,.28)'; rr(-200, -150, 416, 330, 10); ctx.fill();
    rr(-208, -160, 416, 330, 10); fillStroke('#fff', 6, K.ink);
    ctx.save(); rr(-188, -140, 376, 236, 6); ctx.clip();
    ctx.fillStyle = '#5cc06a'; ctx.fillRect(-188, -140, 376, 236); ctx.fillStyle = '#bfe6ff'; ctx.fillRect(-188, -140, 376, 70);
    withT(40, 10, .42, () => goalFrame(0, 0, 1));
    soccerBall(120, -50, 18, n);
    withT(-160, 52, .78, () => { ctx.rotate(1.42); player(0, 0, 1, t, { pose: 'up', face: 'sad', big: 2.3 }); });
    ctx.restore();
    txt('GOL N.º ' + n, 0, 132, 34, K.ink);
  }, rot);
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
function door(x, y, s, open, shake) { // puerta (base en y); open 0..1 se abre hacia la derecha
  withT(x + shake * 5 * Math.sin(shake * 70), y, s, () => {
    rr(-160, -560, 320, 560, 10); fillStroke('#2a2f3d', 8, K.ink);
    const w = 300 * (1 - .85 * open);
    rr(-150, -550, w, 550, 8); fillStroke('#c98b4f', 7, K.ink);
    if (w > 120) { rr(-130, -520, w - 40, 200, 8); fillStroke('#b07a43', 5, K.ink); rr(-130, -280, w - 40, 220, 8); fillStroke('#b07a43', 5, K.ink); circle(-150 + w - 34, -280, 14, K.gold, 5); }
  });
}
function orderSlip(x, y, s, rot, pares) {
  withT(x, y, s, () => {
    ctx.fillStyle = 'rgba(0,0,0,.22)'; rr(-130, -78, 268, 168, 14); ctx.fill();
    rr(-138, -86, 268, 168, 14); fillStroke('#fff', 6, K.ink);
    rr(-138, -86, 268, 48, [14, 14, 0, 0]); fillStroke(K.blue, 6, K.ink); txt('PEDIDO', -4, -61, 28, '#fff');
    txt(pares + ' PARES', -4, 0, 40, K.ink); logoBadge(-4, 52, .9);
  }, rot);
}

// ----- tablero -----
function drawWorld(t) {
  ctx.drawImage(BG.world, WX0, WY0);
  trophyTrails(BR8); trophy(TROPHY[0], TROPHY[1], 1, t);
  // capítulo 7 (ya recorrido)
  road(P7, MONTH7); road(MONTH7, F7);
  plusTile(P7[0], P7[1], '+$60.000'); periodTile(MONTH7[0], MONTH7[1], 'FIN DE MES', '$75.000');
  for (const p of [P7, MONTH7]) check(p[0] + 82, p[1] - 58);
  // camino nuevo
  road(A8, Q8, 70); road(Q8, P8, 70); road(P8, OFF8, 70); road(OFF8, F8);
  drawOldFork(F7, BR7, 2, t, XT, 'CRUCE 7', optIcon7, D1, 11.45);
  stateTile(Q8[0], Q8[1], t, 11.95, 17.6, () => eventTile(K.orange, '#c96f0a', () => soccerBall(0, 0, 70), 'PARTIDO'), '0 – 7', false);
  stateTile(P8[0], P8[1], t, 18.55, 22.8, () => eventTile(K.blue, '#2c63c9', () => orderSlip(0, 0, .7, 0, 500), 'PEDIDOS'), '+$90.000');
  if (t < 30.7) qTile(OFF8[0], OFF8[1]); else withT(OFF8[0], OFF8[1], pop(t, 30.7, .35), () => eventTile(K.purple, '#6a40c9', () => cheque(0, 0, .3), '¿$200.000?'));
  for (const [p, tc] of [[Q8, 18.05], [P8, 30.2]]) if (t > tc) check(p[0] + 82, p[1] - 58);
  drawNewFork(F8, BR8, t, 'CRUCE 8', optIcon);
  const P = hopPos(HOPS, t, F7);
  pawn(P.pos[0], P.pos[1] - P.lift, 1, P.sq, t < 5.0 ? 'wow' : 'smile', t);
}
function optIcon(i) { // cruce 8
  if (i === 0) { cheque(0, -6, .26, -.08); coin2(-50, 50, 24, 0); coin2(0, 58, 24, .6); coin2(50, 50, 24, 1.2); }
  if (i === 1) { withT(-38, 0, .62, () => { rr(-60, -50, 120, 100, 10); fillStroke('#c7b3ff', 6, K.ink); logoBadge(0, 0, 1.2); }); withT(42, 0, .62, () => { rr(-60, -50, 120, 100, 10); fillStroke('#8a90a0', 6, K.ink); topHat(0, 150, .5); }); circle(2, -54, 26, K.red, 5); txt('VS', 2, -52, 22, '#fff'); }
}

// ----- escenas -----
function scTeaser(lt, t) { // GANCHO — se entiende sin sonido: tu marca, el peor equipo del país… ¿tu mejor negocio?
  ctx.drawImage(BG.fieldB, 0, 0); dim(.15);
  const sw = .05 * Math.sin(t * 2.2);
  const hit = seg(t, .9, 1.3);                    // un balonazo a la camiseta (es el peor equipo)
  jersey(540, 880, 3.0, K.orange, sw + (hit > 0 && hit < 1 ? .08 * Math.sin(hit * Math.PI) : 0));
  if (hit < 1) soccerBall(lerp(1180, 600, eOut(hit)), lerp(640, 860, hit), 54, t * 8);
  else soccerBall(lerp(600, -150, eOut(seg(t, 1.3, 2.0))), lerp(860, 1100, seg(t, 1.3, 2.0)), 54, -t * 8);
  const g = ctx.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, 'rgba(10,14,30,.85)'); g.addColorStop(1, 'rgba(10,14,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 760);
  pill(540, 240, 1, 'TU MARCA EN SU CAMISETA', K.gold, K.ink, 40, -.02);
  withT(540, 400, 1, () => txt('EL PEOR EQUIPO', 0, 0, 112, '#fff', 'center', { stroke: 22, strokeColor: K.ink }), -.03);
  withT(540, 540, 1 + .03 * Math.sin(t * 7), () => txt('DEL PAÍS', 0, 0, 116, K.red, 'center', { stroke: 22, strokeColor: K.ink }), -.03);
  if (t > 2.25) { stamp(540, 690, pop(t, 2.25, .3), '¿TU MEJOR NEGOCIO?', '#2f9e5a', .06, 60); for (let i = 0; i < 7; i++) { const u = seg(t, 2.35 + i * .1, 3.2 + i * .1); if (u > 0 && u < 1) coin2(180 + i * 120, lerp(760, 1300, u * u), 30, t * 6 + i); } }
  vignette(.35);
}
function scSetup(lt, t) { // pagas $40.000 al Deportivo Tropiezo · el de enfrente patrocina al campeón y se ríe
  const SPLIT = 3.0, LAUGH = 4.7, pay = 2.0;
  ctx.drawImage(BG.fieldB, 0, 0); dim(.1);
  if (lt < SPLIT) {
    pill(540, 560, pop(lt, .5, .3), 'DEPORTIVO TROPIEZO', K.orange, '#fff', 44, -.02);
    // foto del equipo: uno se tropieza
    for (let i = 0; i < 3; i++) {
      const x = 300 + i * 240, trip = i === 2 ? seg(lt, 1.3, 1.6) : 0, rot = i === 2 ? 1.25 * eOut(trip) : 0;
      const u = eOut(seg(lt, .6 + i * .12, 1.0 + i * .12)); if (u <= 0) continue;
      withT(x, 1100 - (1 - u) * 600, 1, () => { ctx.rotate(rot); player(0, 0, .95, t + i, { pose: i === 1 ? 'up' : 'idle', face: i === 2 && trip > 0 ? 'wow' : 'happy', big: 1.6 }); });
    }
    if (lt > 1.5 && lt < pay + .2) stamp(840, 760, pop(lt, 1.5, .25), '¡PLAF!', K.red, .12, 50);
    if (lt > pay) { bigNum(540, 720, pop(lt, pay, .3) * (1 + .03 * Math.sin(t * 9)), '-' + money(countAt(lt, pay, pay + .7, 0, 40000)), K.red, 150); pill(540, 850, pop(lt, pay + .6), 'TE QUEDAN $35.000', '#1d2b3a', K.red, 34, .02); }
    vignette(.32);
    return;
  }
  // el de enfrente: patrocina al campeón y se ríe
  const l2 = lt - SPLIT, laughing = l2 > LAUGH - SPLIT;
  withT(190, 1110, 1, () => { for (let i = 0; i < 2; i++) player(-50 + i * 110, 0, .62, t + i, { pose: 'sad', face: 'sad', big: 1.5 }); });
  pill(200, 900, pop(l2, .2), 'TU EQUIPO', K.orange, '#fff', 28, -.03);
  pill(540, 545, pop(l2, .15), 'PATROCINA AL CAMPEÓN', K.gold, K.ink, 38, .02);
  goldCup(935, 1110, pop(l2, .35, .3) * 1.05, t);
  rival(690, 1120, 1.35, t, { pose: laughing ? 'up' : 'give', face: 'happy', jump: laughing ? 22 * Math.abs(Math.sin(t * 11)) : 0, labelS: pop(l2, .4) });
  if (laughing) speech(420, 760, pop(l2, LAUGH - SPLIT, .25) * (1 + .05 * Math.sin(t * 14)), '¡JA, JA, JA!', '#fff', 56, 1);
  vignette(.32); flashCut(lt, SPLIT);
}
function scPartido(lt, t) { // 0–7 · y tu logo sale en la foto de cada gol… en contra
  const GOALS = Array.from({ length: 7 }, (_, i) => 1.15 + i * .22);
  if (lt < PHOTO) {
    ctx.drawImage(BG.fieldB, 0, 0); dim(.08);
    const n = GOALS.filter(g => lt > g).length, last = n ? GOALS[n - 1] : -9, sh = lt - last < .3 ? 1 - (lt - last) / .3 : 0;
    goalFrame(560, 1130, 1.05, sh);
    // tu portero se tira (siempre tarde)
    const dv = n ? Math.min(1, (lt - last) / .15) : 0, side = n % 2 ? 1 : -1;
    withT(560 + side * 140 * dv, 1130, 1, () => { ctx.rotate(side * 1.2 * dv); player(0, 0, 1.0, t, { pose: 'up', face: n ? 'wow' : 'smile', big: 1.5 }); });
    for (let i = 0; i < 7; i++) { const u = seg(lt, GOALS[i] - .3, GOALS[i]); if (u > 0 && u < 1) soccerBall(lerp(i % 2 ? 1200 : -120, 560 + (i % 3 - 1) * 180, u), lerp(1450, 900, u), 40, t * 9); }
    for (let i = 0; i < n; i++) soccerBall(330 + i * 70, 1095 - (i % 2) * 18, 26, i);
    scoreboard(540, 565, pop(lt, .2, .3), 0, n, sh > .5);
    if (n === 7) stamp(540, 725, pop(lt, GOALS[6] + .05, .25), '¡0 A 7!', K.red, -.06, 64);
    vignette(.3);
    return;
  }
  // las fotos: tu logo en cada gol… en contra
  const l2 = lt - PHOTO, CONTRA = 1.9;
  ctx.drawImage(BG.fieldB, 0, 0); dim(.35);
  const shots = 7;
  for (let i = 0; i < shots; i++) {
    const t0 = .15 + i * .2, s = pop(l2, t0, .25); if (s <= 0) continue;
    const r = rng(40 + i), x = 330 + r() * 420, y = 790 + r() * 220;
    goalPhoto(x, y, s * 1.15, (r() - .5) * .5, i + 1, t);
  }
  const fl = seg(l2, 0, .18); if (fl > 0 && fl < 1) { ctx.globalAlpha = 1 - fl; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  counterPill(540, 540, pop(l2, .3), 'FOTOS CON TU LOGO', String(Math.min(shots, Math.max(0, Math.floor((l2 - .15) / .2) + 1))), K.gold);
  if (l2 > CONTRA) stamp(540, 1000, pop(l2, CONTRA, .25), '…¡EN CONTRA!', K.red, -.07, 76);
  pawnChar(140, 1350, 1.05, { pose: l2 > CONTRA ? 'sad' : 'idle', face: l2 > CONTRA ? 'sad' : 'wow', sweat: l2 > CONTRA, t, shadow: false });
  vignette(.35);
}
function scPedidos(lt, t) { // a fin de mes llegan pedidos de 3.000 pares: +$90.000
  const c0 = 1.6, c1 = 3.1, cash = 3.3;
  ctx.drawImage(BG.ordersB, 0, 0); dim(.08);
  // el calendario pasa a fin de mes
  if (lt < cash) withT(860, 600, pop(lt, .3, .3), () => { rr(-110, -100, 220, 200, 18); fillStroke('#fff', 7, K.ink); rr(-110, -100, 220, 60, [18, 18, 0, 0]); fillStroke(K.red, 7, K.ink); txt('MES', 0, -69, 32, '#fff'); txt(lt > .9 ? '30' : '1', 0, 30, 92, K.ink); }, .06);
  // llueven pedidos sobre el escritorio
  const r = rng(77);
  for (let i = 0; i < 12; i++) { const u = eOut(seg(lt, .9 + i * .16, 1.3 + i * .16)); if (u <= 0) continue; orderSlip(200 + r() * 520, lerp(-200, 980 + r() * 120, u), .8, (r() - .5) * .6, [500, 200, 300, 100][i % 4]); }
  if (lt < cash) { pill(400, 560, pop(lt, c0 - .3, .3), 'PARES PEDIDOS', '#fff', K.ink, 34, -.02); bigNum(400, 740, pop(lt, c0 - .3, .3) * (lt > c0 && lt < c1 ? 1 + .04 * Math.sin(t * 30) : 1), money(countAt(lt, c0, c1, 0, 3000)).slice(1), K.gold, 210); }
  else { stamp(540, 560, pop(lt, cash, .3), '¡3.000 PARES!', '#2f9e5a', -.05, 60); bigNum(540, 760, pop(lt, cash, .3) * (1 + .03 * Math.sin(t * 9)), '+$90.000', K.green, 170); confetti(t, D3 + cash, 90, 7, [K.green, K.gold, '#fff', K.orange]); }
  pawnChar(150, 1345, 1.1, { pose: lt > cash ? 'up' : 'idle', face: lt > .9 ? 'happy' : 'smile', t, shadow: false, jump: lt > cash ? 28 * Math.abs(Math.sin(t * 9)) : 0 });
  vignette(.3);
}
function scOferta(lt, t) { // el de enfrente toca tu puerta: $200.000 por tu fábrica
  const knock = [.35, .6, .85], OPEN = 1.4, CHK = 2.45, ASK = 3.5;
  ctx.drawImage(BG.officeB, 0, 0); dim(.12 + .25 * seg(lt, CHK, CHK + .4));
  const shake = knock.some(k => lt > k && lt < k + .12) ? 1 : 0, op = eOut(seg(lt, OPEN, OPEN + .5));
  door(770, 1330, 1.2, op, shake);
  if (lt > .35 && lt < OPEN) speech(480, 700, pop(lt, .35, .2), 'TOC, TOC', '#fff', 54, 1);
  if (op > .2) rival(760, 1335, 1.6, t, { pose: lt > CHK ? 'give' : 'idle', face: 'happy', labelS: pop(lt, OPEN + .2) });
  if (lt > CHK) cheque(540, 640, pop(lt, CHK, .3) * .85 * (1 + .02 * Math.sin(t * 6)), -.05);
  if (lt > ASK) stamp(330, 850, pop(lt, ASK, .25), '¿VENDES?', K.red, .06, 72);
  pawnChar(240, 1335, 1.5, { pose: lt > CHK ? 'sad' : 'idle', face: lt > CHK ? 'wow' : 'smile', sweat: lt > CHK, t, shadow: false });
  vignette(.38);
}
const SCENES = { teaser: scTeaser, setup: scSetup, partido: scPartido, pedidos: scPedidos, oferta: scOferta };
function buildScenes() { BG.fieldB = blurred(buildField(), 5); BG.officeB = blurred(buildOffice(), 6); BG.ordersB = blurred(buildOrders(), 6); }

// ----- dato real: efecto de mera exposición (Robert Zajonc, 1968) -----
function factExposure(t) {
  pill(0, -226, pop(t, T_FACT + .5), 'ROBERT ZAJONC, 1968', '#fff', K.ink, 28);
  const col = (x, head, hc, n, h, t0, fn) => {
    const s = pop(t, t0, .3); if (s <= 0) return;
    withT(x, -160, s, () => { const w = tw(head, 30) + 44; rr(-w / 2, -26, w, 52, 26); fillStroke(hc, 5, K.ink); txt(head, 0, 2, 30, '#fff'); });
    const g = h * eOut(seg(t, t0 + .1, t0 + .6));
    rr(x - 70, 150 - Math.max(10, g), 140, Math.max(10, g), 12); fillStroke(hc, 6, K.ink);
    withT(x, 150 - Math.max(10, g) - 44, s, fn);
    txt('CUÁNTO TE GUSTA', x, 180, 22, '#556', 'center', { weight: 800 });
  };
  col(-200, 'LA VES 1 VEZ', '#8a90a0', 0, 50, T_FACT + 1.0, () => { circle(0, 0, 30, '#fff', 5); ctx.beginPath(); ctx.moveTo(-12, 10); ctx.lineTo(12, 10); ctx.lineWidth = 5; ctx.strokeStyle = K.ink; ctx.stroke(); circle(-10, -6, 4, K.ink, 0); circle(10, -6, 4, K.ink, 0); });
  col(200, 'LA VES 20 VECES', K.pink, 0, 215, T_FACT + 1.8, () => heart(0, 0, 30));
  if (t > 27.6) { withT(0, 228, pop(t, 27.6), () => txt('EFECTO DE MERA EXPOSICIÓN', 0, 0, 50, K.gold, 'center', { stroke: 11, strokeColor: K.ink })); withT(0, 274, pop(t, 27.9), () => txt('más la ves = más te gusta (y ni lo notas)', 0, 0, 26, '#556', 'center', { weight: 800 })); }
}

// ----- capas sobre el tablero -----
function overlays(t) {
  voteStamp(t, T_RES - .2, T_RES + 1.25, { title: '¡GANÓ LA C!', col: K.orange, score: '5 VOTOS A 4', handles: VOTES });
  factPanel(t, T_FACT, 30.1, 'DATO REAL', 600, () => factExposure(t));
  if (t > T_FORK + .3 && t < OPT_T[0] + .1) burst(540, 600, pop(t, T_FORK + .3) * (1 - seg(t, OPT_T[0] - .2, OPT_T[0] + .1)), -.05, '¡TÚ DECIDES!', 84, K.purple, '#fff', 6);
  optionCards(t, BR8, optIcon);
  endScreen(t, E, BR8, EP.end);
}

// ----- miniatura -----
function drawThumb() {
  const t = 16.0;
  ctx.drawImage(BG.fieldB, 0, 0); dim(.1);
  goalFrame(600, 1640, 1.5, 0);
  soccerBall(780, 1420, 60, .4);
  withT(470, 1660, 1, () => { ctx.rotate(-1.3); player(0, 0, 1.45, t, { pose: 'up', face: 'sad', big: 1.6 }); });
  const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(10,14,30,.9)'); g.addColorStop(1, 'rgba(10,14,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 900);
  pill(540, 150, 1, 'TU CAMINO AL MILLÓN · CAP. 8', '#fff', K.ink, 34);
  bigNum(540, 320, 1, 'PATROCINÉ AL', '#fff', 112);
  bigNum(540, 480, 1, 'PEOR EQUIPO', K.gold, 128);
  stamp(540, 670, 1.1, '¡PERDIÓ 0 A 7!', K.red, -.05, 64);
  cheque(560, 990, .85, .06);
  vignette(.3);
}

// ----- efectos de sonido propios del capítulo (tiempo de historia; los saltos, inmersiones, dinero, opciones y final los pone el motor) -----
const SFX = [
  [0, 'boom', .3], [0, 'crowd', .12], [.9, 'whoosh', .25], [1.3, 'thump', .5], [1.32, 'boing', .3], [2.25, 'popbig', .4], [2.3, 'tada', .22], ...Array.from({ length: 7 }, (_, i) => [2.4 + i * .1, 'ting', .08]),
  [3.85, 'popbig', .45], [3.9, 'tada', .25], [4.1, 'swish', .2], [4.35, 'thump', .35], [4.37, 'crash', .1],
  [6.1, 'popbig', .3], [6.2, 'crowd', .1], ...Array.from({ length: 3 }, (_, i) => [6.2 + i * .12, 'pop', .2]), [6.9, 'thump', .5], [6.92, 'boing', .25], [7.1, 'popbig', .35], [7.6, 'thump', .4],
  [8.6, 'whoosh', .3], [8.7, 'applause', .14], [8.9, 'popbig', .3], [9.1, 'bling', .2], [10.3, 'popbig', .35], ...Array.from({ length: 5 }, (_, i) => [10.35 + i * .14, 'tok', .12]),
  [12.2, 'crowd', .14], ...Array.from({ length: 7 }, (_, i) => [13.15 + i * .22, 'thump', .32]), ...Array.from({ length: 7 }, (_, i) => [13.17 + i * .22, 'swish', .14]), [14.7, 'womp', .3], [14.75, 'popbig', .3],
  [14.8, 'whoosh', .25], ...Array.from({ length: 7 }, (_, i) => [14.95 + i * .2, 'pop', .22]), ...Array.from({ length: 7 }, (_, i) => [14.97 + i * .2, 'ting', .06]), [16.7, 'thump', .5], [16.72, 'womp', .35], [16.75, 'popbig', .35],
  [19.0, 'whoosh', .25], [19.5, 'ting', .14], ...Array.from({ length: 12 }, (_, i) => [19.5 + i * .16, 'swish', .1]), ...Array.from({ length: 14 }, (_, i) => [20.2 + i * .1, 'tok', .1]), [21.9, 'tada', .28], [21.9, 'applause', .18],
  [23.5, 'popbig', .4], [23.8, 'ting', .14], [24.5, 'pop', .3], [25.3, 'pop', .3], [25.6, 'swish', .2], [27.6, 'thump', .4], [27.62, 'tada', .2],
  [31.1, 'tok', .5], [31.35, 'tok', .5], [31.6, 'tok', .5], [32.15, 'whoosh', .3], [32.3, 'chord', .3], [33.2, 'popbig', .45], [33.25, 'cashreg', .25], [34.25, 'thump', .45], [34.27, 'womp', .2],
];
