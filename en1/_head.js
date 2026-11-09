// ===== "Can the comments turn $100 into $1,000,000?" — Majority Rules · Episode 1 (pilot) =====
// Safe zone for YouTube Shorts on tall phones: x 100–980 (top), x 100–857 below y 960, nothing important below y 1340.

// ----- world -----
const START = [540, -260], F1 = [540, -620];
const BR1 = [
  { L: 'A', name: 'LEMONADE STAND', short: 'LEMONADE', col: K.blue, p: [230, -860], q: [190, -1100], m: [300, -1700], l1: 'Safe…', l2: '…but slow.' },
  { L: 'B', name: 'BROKEN PHONE', short: 'PHONE', col: K.pink, p: [540, -920], q: [540, -1160], m: [540, -1700], l1: 'Fix it, flip it for $300…', l2: '…if you can fix it.' },
  { L: 'C', name: 'CANDY RESALE', short: 'CANDY', col: K.orange, p: [850, -860], q: [890, -1100], m: [780, -1700], l1: 'Buy in bulk, resell for 2x…', l2: "…if you don't eat it first." },
];
const TROPHY = [540, -2420];

// ----- story timeline (story seconds; re-timed to the narrator) -----
const HOOK_END = 3.65, DROP = 4.5;              // whip-pan down the board, the pawn drops on START
const HOPS = [[15.45, START, F1]];
const MONEY = [[0, 100]];
const DELTAS = [[12.45, '$100', K.green, false]];
const SAVE = [[0, 0]];
const CAM = [
  [0, 540, -2353, .9], [HOOK_END, 540, -2353, .9], [DROP, 540, -266, 1.55], [11.2, 540, -266, 1.55],
  [15.4, 540, -266, 1.55], [16.2, 540, -683, .8], [99, 540, -683, .8],
];
const DIVES = [
  { p: () => START, a: 11.33, b: 11.78, c: 15.03, d: 15.43, f: 'wallet', tag: lt => lt < WALLET_T ? 'YOUR BUDGET' : 'YOUR WALLET' },
];
const OPT_T = [16.23, 19.35, 26.08, 31.26];          // A card, B card, C card, end screen
const optAct = t => { for (let i = 0; i < 3; i++) if (t >= OPT_T[i] && t < OPT_T[i + 1]) return i; return -1; };
const CAPS = [ // estimated; replaced by narrator timing
  [0.2, 3.7, 'Can the comments turn $100 into one MILLION?'],
  [4.0, 5.6, 'This pink pawn is you,'],
  [5.8, 9.2, 'and every single move is voted by the comments.'],
  [9.4, 10.6, 'The majority rules,'], [10.8, 12.6, "even if it's a terrible idea."],
  [13.4, 15.2, 'You start with $100.'], [15.5, 17.6, "That's it. That's all you've got."],
  [18.6, 19.5, 'First move!'],
  [19.9, 23.2, 'Path A: a lemonade stand. Safe, but slow.'],
  [23.5, 29.9, 'Path B: spend it all on a broken phone, fix it, and flip it for $300, if you can fix it.'],
  [30.3, 34.9, "Path C: buy candy in bulk and resell it for double, if you don't eat it first."],
  [35.3, 36.8, 'A, B, or C?'], [37.0, 38.2, 'Comment your letter.'], [38.4, 40.4, 'The first voters show up in episode 2.'],
  [40.6, 43.0, "Subscribe so you don't miss your next move."],
];
const END = 38.7;
let LETTER_T = [99, 99, 99, 99];

// ----- world canvas -----
const BG = {};
const WX0 = -700, WY0 = -2900, WW = 2500, WH = 3400;
const LAKES = [[90, -420, 110, 62, .2], [1000, -520, 120, 66, -.3], [60, -1500, 120, 66, .1], [1010, -1380, 110, 60, -.2], [120, -2050, 120, 66, .1], [980, -2150, 110, 60, -.2]];
const TPATH = BR1.map(b => [b.q, b.m, [TROPHY[0], TROPHY[1] + 80]]);
function pathPts() {
  const P = [], seg2 = (a, b) => { for (let k = 0; k <= 10; k++) P.push([lerp(a[0], b[0], k / 10), lerp(a[1], b[1], k / 10)]); };
  seg2(START, F1); for (const b of BR1) { seg2(F1, b.p); seg2(b.p, b.q); }
  for (const [a, m, c] of TPATH) for (let k = 0; k <= 24; k++) P.push(qpt(a, m, c, k / 24));
  seg2([540, -180], [540, 260]);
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
    const r = rng(71);
    for (let i = 0; i < 80; i++) { ctx.fillStyle = r() < .5 ? 'rgba(60,140,60,.12)' : 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.ellipse(WX0 + r() * WW, WY0 + r() * WH, 60 + r() * 140, 30 + r() * 60, 0, 0, 7); ctx.fill(); }
    for (const [x, y, rx, ry, a] of LAKES) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, a, 0, 7); fillStroke('#6cc6f0', 6, K.ink); }
    const deco = [];
    for (let i = 0; i < 460; i++) { const x = WX0 + r() * WW, y = WY0 + 200 + r() * (WH - 300); if (P.some(p => Math.hypot(p[0] - x, p[1] - y) < 190) || LAKES.some(L => Math.hypot(x - L[0], y - L[1]) < L[2] + 60) || Math.hypot(x - TROPHY[0], y - TROPHY[1] + 150) < 420) continue; deco.push([x, y, r()]); }
    deco.sort((a, b) => a[1] - b[1]);
    for (const [x, y, q] of deco) {
      if (q < .38) tree(x, y, .8 + q, ['#4fb35a', '#3fa35a', '#5cc06a'][Math.floor(q * 8) % 3]);
      else if (q < .62) { circle(x, y - 14, 22, '#5cbf5a', 4); circle(x + 20, y - 8, 16, '#5cbf5a', 4); }
      else if (q < .85) { for (let k = 0; k < 3; k++) circle(x + k * 16 - 16, y - (k % 2) * 10, 7, ['#ff7aa8', '#ffd23f', '#ffffff'][k], 2.5); }
      else { ctx.beginPath(); ctx.ellipse(x, y, 26, 16, 0, 0, 7); fillStroke('#b8b8c4', 4, K.ink); }
    }
    for (const [x, y, s] of [[290, -2700, 1.3], [800, -2680, 1.4], [540, -2840, 1.6]]) for (const [dx, dy, rad] of [[-60, 0, 50], [0, -24, 64], [60, 0, 50]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, rad * s, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); }
  });
}

function check(x, y) { circle(x, y, 26, K.green, 6); ctx.beginPath(); ctx.moveTo(x - 12, y); ctx.lineTo(x - 2, y + 10); ctx.lineTo(x + 14, y - 10); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.stroke(); }
function letterTile(L, col, iconFn, s = 1) { withT(0, 0, s, () => { tileBlock(0, 0, col, '#00000055'); circle(-46, -8, 40, '#fff', 6); txt(L, -46, -6, 58, K.ink); withT(40, -4, .62, iconFn); }); }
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

// ----- icons -----
function lemonadeIcon(w = 1) { // little stand with a striped awning, a jug and a lemon
  withT(0, 0, w, () => {
    rr(-62, -6, 124, 58, 8); fillStroke('#ffe58a', 6, K.ink); txt('LEMONADE', 0, 23, 15, K.ink);
    for (const sx of [-56, 48]) { rr(sx, -70, 8, 66, 3); fillStroke('#c98b4f', 4, K.ink); }
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-64 + k * 32, -84); ctx.lineTo(-32 + k * 32, -84); ctx.lineTo(-32 + k * 32, -64); ctx.arc(-48 + k * 32, -64, 16, 0, Math.PI); ctx.closePath(); fillStroke(k % 2 ? '#fff' : K.gold, 4, K.ink); }
    rr(-20, -46, 30, 40, 6); fillStroke('#fff8b0', 4, K.ink); lemon(36, -22, .5);
  });
}
function phoneIcon(w = 1, cracked = true, glow = 0) {
  withT(0, 0, w, () => {
    if (glow > 0) { ctx.globalAlpha = glow; circle(0, 0, 96, 'rgba(255,240,150,.6)', 0); ctx.globalAlpha = 1; }
    rr(-46, -82, 92, 164, 16); fillStroke('#1d1b26', 6, K.ink);
    rr(-36, -68, 72, 132, 8); ctx.fillStyle = cracked ? '#9fc6e8' : '#bfe6ff'; ctx.fill();
    rr(-14, -78, 28, 6, 3); ctx.fillStyle = '#444'; ctx.fill();
    if (cracked) { ctx.beginPath(); ctx.moveTo(-30, -50); ctx.lineTo(-6, -18); ctx.lineTo(-20, 6); ctx.lineTo(10, 30); ctx.lineTo(4, 58); ctx.moveTo(-6, -18); ctx.lineTo(28, -30); ctx.moveTo(-20, 6); ctx.lineTo(-34, 20); ctx.moveTo(10, 30); ctx.lineTo(34, 24); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.lineWidth = 2; ctx.strokeStyle = K.ink; ctx.stroke(); }
    else { ctx.beginPath(); ctx.moveTo(-20, -40); ctx.lineTo(-4, -56); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineCap = 'round'; ctx.stroke(); }
  });
}
function candy(x, y, s, col = K.red, rot = 0, bite = false) { // a wrapped sweet
  withT(x, y, s, () => {
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 40, 0); ctx.lineTo(sd * 78, -26); ctx.lineTo(sd * 70, 0); ctx.lineTo(sd * 78, 26); ctx.closePath(); fillStroke(col, 5, K.ink); }
    ctx.beginPath(); ctx.ellipse(0, 0, 46, 34, 0, 0, 7); fillStroke(col, 6, K.ink);
    for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(k * 18 - 8, -30); ctx.lineTo(k * 18 + 8, 30); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke(); }
    if (bite) { ctx.save(); ctx.globalCompositeOperation = 'destination-out'; for (const [bx, by] of [[34, -22], [44, -6], [36, 12]]) { ctx.beginPath(); ctx.arc(bx, by, 13, 0, 7); ctx.fill(); } ctx.restore(); }
  }, rot);
}
function candyIcon(w = 1) { withT(0, 0, w, () => { candy(-22, 22, .62, K.red, -.3); candy(26, -10, .62, K.green, .25); candy(-6, -40, .55, K.purple, -.1); }); }
function optIcon(i) { if (i === 0) lemonadeIcon(.95); else if (i === 1) phoneIcon(.85); else candyIcon(1); }
function wrench(x, y, s, rot = 0) {
  withT(x, y, s, () => {
    rr(-10, -10, 120, 20, 10); fillStroke('#a9b1c2', 5, K.ink);
    ctx.beginPath(); ctx.arc(-14, 0, 30, .6, Math.PI * 2 - .6); ctx.lineTo(-2, -8); ctx.lineTo(-2, 8); ctx.closePath(); fillStroke('#a9b1c2', 5, K.ink);
  }, rot);
}
function bill100(x, y, s, rot = 0) { // a green $100 banknote
  withT(x, y, s, () => {
    ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(-200, -86, 420, 192, 18); ctx.fill();
    rr(-210, -96, 420, 192, 18); fillStroke('#a8e0a0', 8, K.ink); rr(-186, -74, 372, 148, 10); ctx.lineWidth = 4; ctx.strokeStyle = '#3f8f4f'; ctx.stroke();
    ell(0, 0, 62, 62, '#d6f2cf', 5); txt('$', 0, 4, 74, '#2f7a3f');
    for (const [cx, cy] of [[-150, -44], [150, -44], [-150, 46], [150, 46]]) txt('100', cx, cy, 30, '#2f7a3f', 'center', { weight: 900 });
  }, rot);
}
const COMMENTS_T = 5.55, MAJ_T = 8.05, HORSE_T = 10.1, FIRST_T = 15.5, MIL = 2.45;   // overlay beats (story seconds)
