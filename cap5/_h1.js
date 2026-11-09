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
const MONEY = [[0, 9000], [5.0, 0], [18.41, 12000], [29.05, 25000]];
const DELTAS = [[5.0, '-$9.000', K.red, false], [18.41, '+$12.000', K.green, false], [29.05, '+$13.000', K.green, false]];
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
