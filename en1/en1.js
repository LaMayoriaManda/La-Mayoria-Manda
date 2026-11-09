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

// ----- the board -----
function sweatDrop(x, y, s) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(16, -2, 0, 6); ctx.quadraticCurveTo(-16, -2, 0, -30); fillStroke('#8fd8ff', 4, K.ink); }); }
function drawWorld(t) {
  ctx.drawImage(BG.world, WX0, WY0);
  // dotted trails to the million
  ctx.setLineDash([4, 40]); ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(255,255,255,.75)';
  for (const [a, m, c] of TPATH) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(m[0], m[1], c[0], c[1]); ctx.stroke(); }
  ctx.setLineDash([]);
  trophy(TROPHY[0], TROPHY[1], 1.25, t);
  road([540, 200], START, 80); road(START, F1);
  const act = optAct(t);
  BR1.forEach((b, i) => { road(F1, b.p, 80, '#f4e6c8', act === i ? b.col + '88' : null); road(b.p, b.q, 70, '#efe2c4'); });
  // START tile
  tileBlock(START[0], START[1], '#5fd38a', '#2f9e5a', 230, 160); txt('START', START[0], START[1] - 26, 34, '#fff', 'center', { stroke: 9, strokeColor: K.ink }); txt('$100', START[0], START[1] + 22, 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink });
  // move 1 (fork)
  tileBlock(F1[0], F1[1], '#2b2b4a', '#16162a', 230, 160); starPath(F1[0], F1[1] - 14, 34); fillStroke(K.gold, 5, K.ink); txt('MOVE 1', F1[0], F1[1] + 42, 28, '#fff');
  BR1.forEach((b, i) => {
    tileBlock(b.q[0], b.q[1], '#ffffff', '#c9c9d4', 160, 120); txt('?', b.q[0], b.q[1], 70, '#b0b0c0');
        // the fork is a mystery until "First move!", then the two letters pop up
    if (t < FIRST_T + .15 + i * .15) { tileBlock(b.p[0], b.p[1], '#ffffff', '#c9c9d4'); txt('?', b.p[0], b.p[1], 80, '#b0b0c0'); }
    else withT(b.p[0], b.p[1], pop(t, FIRST_T + .15 + i * .15, .35), () => letterTile(b.L, b.col, () => optIcon(i), act === i ? 1 + .08 * Math.sin(t * 8) : 1));
  });
  // the pawn: drops onto START after the whip-pan, then hops to the fork
  if (t > DROP - .4) {
    const u = seg(t, DROP - .4, DROP), land = seg(t, DROP, DROP + .22);
    const P = hopPos(HOPS, t, START);
    let lift = P.lift + 760 * (1 - u) * (1 - u), sq = P.sq;
    if (land > 0 && land < 1) sq = 1 - .22 * Math.sin(Math.PI * land);
    const worried = t > HORSE_T && t < DIVES[0].a + .2;
    const face = (t > 5.8 && t < 9.3) || worried ? 'wow' : 'smile';
    pawn(P.pos[0], P.pos[1] - lift, 1, sq, face, t);
    if (worried) sweatDrop(P.pos[0] + 52, P.pos[1] - lift - 186, pop(t, HORSE_T + .3, .25) * (1 + .1 * Math.sin(t * 9)));
  }
}
// --- depth: blurred backgrounds + vignette (so the characters pop) ---
function blurred(src, px = 6) { return onCanvas(off(W, H), () => { ctx.filter = `blur(${px}px)`; ctx.drawImage(src, -20, -20, W + 40, H + 40); ctx.filter = 'none'; }); }
function vignette(a = .45) { const g = ctx.createRadialGradient(540, 900, 300, 540, 900, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(10,14,30,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function flashCut(lt, at) { const u = seg(lt, at, at + .22); if (u > 0 && u < 1) { ctx.globalAlpha = 1 - u; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; } }
function speech(x, y, s, text, col = '#fff', size = 46) {
  if (s <= 0) return;
  withT(x, y, s, () => { const w = tw(text, size) + 60; rr(-w / 2, -50, w, 100, 30); fillStroke(col, 7, K.ink); ctx.beginPath(); ctx.moveTo(-10, 46); ctx.lineTo(10, 96); ctx.lineTo(34, 46); fillStroke(col, 7, K.ink); rr(-16, 38, 54, 12, 0); ctx.fillStyle = col; ctx.fill(); txt(text, 0, 2, size, K.ink); });
}
function wallet(x, y, s, open) { // open: 0 closed … 1 wide open (empty inside)
  withT(x, y, s, () => {
    const a = .2 + open * .55;
    for (const sd of [-1, 1]) withT(0, 0, 1, () => {
      ctx.scale(sd, 1); ctx.rotate(-a * .35);
      rr(0, -110, 190, 220, 22); fillStroke('#8a5a33', 8, K.ink);
      rr(18, -84, 154, 50, 10); fillStroke('#6f4626', 5, K.ink); rr(18, -20, 154, 50, 10); fillStroke('#6f4626', 5, K.ink);
      ctx.beginPath(); ctx.moveTo(12, 80); ctx.lineTo(178, 80); ctx.setLineDash([10, 9]); ctx.lineWidth = 4; ctx.strokeStyle = '#c99a6a'; ctx.stroke(); ctx.setLineDash([]);
    });
    rr(-8, -112, 16, 224, 8); fillStroke('#6f4626', 6, K.ink);
  });
}
function moth(x, y, s, t) {
  const f = Math.sin(t * 34);
  withT(x, y, s, () => {
    for (const sd of [-1, 1]) withT(0, 0, 1, () => { ctx.scale(sd, 1); ctx.rotate(-.25 - .5 * f); ctx.beginPath(); ctx.moveTo(4, -6); ctx.quadraticCurveTo(56, -60, 70, -6); ctx.quadraticCurveTo(52, 24, 4, 6); ctx.closePath(); fillStroke('#c9c2b4', 5, K.ink); circle(40, -14, 7, '#a59c8c', 0); });
    ell(0, 0, 12, 26, '#8d8475', 5); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 4, -24); ctx.quadraticCurveTo(sd * 14, -46, sd * 22, -48); ctx.lineWidth = 3; ctx.strokeStyle = K.ink; ctx.stroke(); }
  });
}

// the only dive in the pilot: your whole budget is one $100 bill
const WALLET_T = 2.07;  // "That's it." (scene-local seconds)
function scWallet(lt, t) {
  ctx.drawImage(BG.homeB, 0, 0);
  ctx.fillStyle = 'rgba(15,20,35,.12)'; ctx.fillRect(0, 0, W, H);
  const w = lt > WALLET_T;
  // part 1 — the $100 bill floats in, sparkles
  if (!w || lt < WALLET_T + .45) {
    const into = seg(lt, WALLET_T, WALLET_T + .45), bs = pop(lt, .35, .4) * (1 - .82 * eInOut(into));
    const bx = lerp(580, 640, into), by = lerp(740 + 14 * Math.sin(t * 2.2), 860, eInOut(into));
    if (bs > 0) bill100(bx, by, bs * 1.35, -.06 + .04 * Math.sin(t * 1.7) + into * .4);
    if (!w && lt > .5) for (let k = 0; k < 5; k++) { const u = (lt * .9 + k * .2) % 1; ctx.globalAlpha = Math.sin(Math.PI * u); starPath(330 + k * 130, 560 + ((k * 73) % 5) * 70 - u * 40, 18); fillStroke('#fff6c2', 3, K.ink); ctx.globalAlpha = 1; }
  }
  // part 2 — open the wallet: nothing else in there… except a moth
  if (w) {
    const op = eOut(seg(lt, WALLET_T + .35, WALLET_T + .75));
    wallet(640, 860, pop(lt, WALLET_T, .3) * 1.3, op);
    const mu = seg(lt, WALLET_T + .6, WALLET_T + 1.9);
    if (mu > 0) moth(lerp(640, 820, mu) + 70 * Math.sin(mu * 11), lerp(820, 470, mu) - 40 * Math.sin(mu * 7), .9 + .3 * mu, t);
    if (lt > WALLET_T + .8) for (let k = 0; k < 3; k++) { const u = ((lt - WALLET_T - .8) * .8 + k * .33) % 1; ctx.globalAlpha = (1 - u) * .8; circle(600 + k * 40, 790 - u * 140, 10 + u * 22, '#d8d2c4', 3); ctx.globalAlpha = 1; } // dust puffs
  }
  const happy = lt > .5 && !w;
  pawnChar(200, 1330, 1.45, { pose: w ? 'sad' : happy ? 'up' : 'idle', face: w ? 'sad' : happy ? 'happy' : 'smile', sweat: lt > WALLET_T + .9, t, shadow: false });
  vignette(.35);
  flashCut(lt, WALLET_T);
}
const SCENES = { wallet: scWallet };
function drawScene(dv, t) { SCENES[dv.d.f](dv.lt, t); const tg = dv.d.tag; sceneTag(typeof tg === 'function' ? tg(dv.lt) : tg); }
// ----- HUD (inside the safe zone); hidden during the hook so the premise reads clean -----
const EP_LABEL = '$100 → $1M · EP. 1', VOTE_LABEL = 'COMMENT TO VOTE · FIRST VOTERS IN EP. 2';
function hud(t) {
  if (t < HOOK_END) return;
  const k = eOut(seg(t, HOOK_END, HOOK_END + .5));
  ctx.save(); ctx.translate(0, (1 - k) * -300);
  const v = moneyAt(t), d = lastDelta(t), hot = d && t - d[0] < 1.2 && t >= d[0];
  const ps = hot ? 1 + .14 * Math.sin(Math.PI * seg(t - d[0], 0, .5)) : 1;
  withT(540, 214, ps, () => {
    ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(-190, -52, 400, 108, 54); ctx.fill();
    rr(-200, -58, 400, 108, 54); fillStroke('#1d2b3a', 7, hot ? d[2] : K.gold);
    circle(-142, -4, 36, K.gold, 6); txt('$', -142, -1, 44, '#c98a12');
    txt(money(v), 32, -2, 62, hot ? d[2] : '#fff');
  });
  const p = clamp(Math.log10(v / 100) / 4);
  rr(360, 278, 300, 18, 9); fillStroke('rgba(20,30,46,.8)', 5, K.ink); rr(364, 282, Math.max(10, 292 * p), 10, 5); ctx.fillStyle = K.green; ctx.fill();
  txt('GOAL $1M', 672, 288, 22, K.gold, 'left', { stroke: 7, strokeColor: K.ink });
  const cw = tw(EP_LABEL, 26) + 44;
  rr(540 - cw / 2, 316, cw, 48, 24); fillStroke('#fff', 5, K.ink); txt(EP_LABEL, 540, 341, 26, K.ink);
  ctx.restore();
  // vote reminder (pulses) — hidden while a scene tag sits there
  if (DIVE_K > .5) return;
  const vw = tw(VOTE_LABEL, 24) + 70, pul = 1 + .04 * Math.sin(t * 5);
  withT(540, 392 + (1 - k) * -300, pul, () => { rr(-vw / 2, -22, vw, 44, 22); fillStroke(K.red, 5, K.ink); rr(-vw / 2 + 14, -12, 26, 24, 4); fillStroke('#fff', 3, K.ink); ctx.beginPath(); ctx.moveTo(-vw / 2 + 19, 0); ctx.lineTo(-vw / 2 + 26, 7); ctx.lineTo(-vw / 2 + 36, -6); ctx.lineWidth = 4; ctx.strokeStyle = K.green; ctx.stroke(); txt(VOTE_LABEL, 18, 2, 24, '#fff'); });
}
function deltaFloat(t) {
  for (const [t0, lab, col, show] of DELTAS) { if (show === false || t < t0 || t > t0 + 1.5) continue; const u = seg(t, t0, t0 + 1.5); ctx.globalAlpha = 1 - seg(u, .65, 1); withT(540, 562 - eOut(seg(u, 0, .4)) * 22, 1 + .2 * (1 - seg(u, 0, .2)), () => txt(lab, 0, 0, 64, col, 'center', { stroke: 14, strokeColor: K.ink })); ctx.globalAlpha = 1; }
}
// captions: ONE big word at a time, dead centre (the viral "word pop" style)
const CAP_X = 540, CAP_Y = 1165, CAP_SIZE = 96, CAP_MAXW = 640;
const KEYW = new Set(['million', 'comments', 'you', 'pawn', 'every', 'majority', 'rules', 'terrible', 'all', 'lemonade', 'safe', 'slow', 'broken', 'phone', 'fix', 'flip', 'poll', 'letter', 'first', 'voters', 'subscribe', 'move', 'candy', 'double', 'eat', 'comment']);
function drawCaptionTimed(text, wt, t1, T) {
  const words = text.split(' ').filter(Boolean); let act = 0; wt.forEach((w, i) => { if (T >= w - .03) act = i; });
  const w = words[act], bare = w.replace(/[¡!¿?.,…:;«»"]/g, ''), key = /[\d$]/.test(w) || KEYW.has(bare.toLowerCase()) || bare === 'A' || bare === 'B' || bare === 'C' || (bare === bare.toUpperCase() && bare.length > 2);
  const size = Math.min(CAP_SIZE, CAP_SIZE * CAP_MAXW / Math.max(1, tw(w, CAP_SIZE)));
  withT(CAP_X, CAP_Y, pop(T, wt[act] - .03, .14), () => txt(w, 0, 0, size, key ? K.gold : '#fff', 'center', { stroke: Math.round(size * .22), strokeColor: K.ink }), (act % 2 ? .025 : -.025));
}
function captionsStory(t) {
  const c = CAPS.find(c => t >= c[0] && t < c[1] + .12); if (!c) return;
  const words = c[2].split(' '), lens = words.map(w => w.length + 2), tot = lens.reduce((a, b) => a + b, 0);
  let acc = 0; const wt = words.map((w, i) => { const v = c[0] + (c[1] - c[0]) * acc / tot; acc += lens[i]; return v; });
  drawCaptionTimed(c[2], wt, c[1], t);
}
// ----- overlays -----
function arrowR(x, y, s, col = '#fff') { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-70, -18); ctx.lineTo(10, -18); ctx.lineTo(10, -44); ctx.lineTo(70, 0); ctx.lineTo(10, 44); ctx.lineTo(10, 18); ctx.lineTo(-70, 18); ctx.closePath(); fillStroke(col, 8, K.ink); }); }
// a generic comment card (no handles: these are just votes)
function commentCard(x, y, s, col, text, rot = 0, w = 330) {
  if (s <= 0) return;
  withT(x, y, s, () => {
    ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(-w / 2 + 8, -48, w, 104, 26); ctx.fill();
    rr(-w / 2, -54, w, 104, 26); fillStroke('#fff', 6, K.ink);
    circle(-w / 2 + 52, -2, 30, col, 5); circle(-w / 2 + 52, -12, 11, '#fff', 0); ctx.beginPath(); ctx.arc(-w / 2 + 52, 16, 18, Math.PI, 0); ctx.fillStyle = '#fff'; ctx.fill();
    rr(-w / 2 + 98, -30, 90, 14, 7); ctx.fillStyle = '#d5d9e2'; ctx.fill();
    txt(text, -w / 2 + 98, 16, 44, K.ink, 'left');
  }, rot);
}
const VOTES = [ // [side, y, colour, text, t]
  [-1, 560, K.blue, 'A!!', 0], [1, 610, K.pink, 'B for sure', .3], [-1, 700, K.green, 'CCC', .6],
  [1, 750, K.orange, 'GO B!!', .9], [-1, 840, K.purple, 'C 100%', 1.2], [1, 890, '#21c4c4', 'A!', 1.5],
];
function overlays(t) {
  // HOOK — the whole premise, readable on mute from the very first frame
  if (t < HOOK_END) {
    const out = 1 - seg(t, HOOK_END - .3, HOOK_END), mil = MIL, beat = t > mil ? 1 + .1 * Math.sin(Math.PI * seg(t, mil, mil + .35)) : 1;
    ctx.fillStyle = `rgba(12,18,32,${.38 * out})`; ctx.fillRect(0, 0, W, H);
    const s0 = t < .05 ? 1 : pop(t, 0, .3);
    withT(540, 440, s0 * out, () => txt('CAN THE COMMENTS TURN', 0, 0, 58, '#fff', 'center', { stroke: 14, strokeColor: K.ink }), -.02);
    withT(255, 575, s0 * out * (1 + .03 * Math.sin(t * 8)), () => txt('$100', 0, 0, 128, K.green, 'center', { stroke: 22, strokeColor: K.ink }), -.05);
    arrowR(527, 580, (t < .05 ? 1 : pop(t, .12, .3)) * .85 * out * (1 + .08 * Math.sin(t * 10)), K.gold);
    withT(800, 575, (t < .05 ? 1 : pop(t, .22, .3)) * out * beat, () => txt('$1M?', 0, 0, 128, K.gold, 'center', { stroke: 22, strokeColor: K.ink }), .05);
    if (t > mil) { confetti(t, mil, 110, 4, [K.gold, '#fff', K.green, K.pink]); for (let i = 0; i < 10; i++) coinFly(255, 575, 800 + (i - 5) * 18, 560, seg(t, mil + i * .05, mil + .55 + i * .05), 22); }
  }
  // the votes pour in around you
  if (t > COMMENTS_T && t < MAJ_T + .1) {
    const o = 1 - seg(t, MAJ_T - .25, MAJ_T + .1);
    VOTES.forEach(([sd, y, col, tx, dt], i) => commentCard(sd < 0 ? 275 : 795, y + 6 * Math.sin(t * 3 + i), pop(t, COMMENTS_T + dt, .3) * o, col, tx, sd * -.03));
  }
  // MAJORITY RULES
  if (t > MAJ_T && t < HORSE_T + .1) {
    const o = 1 - seg(t, HORSE_T - .2, HORSE_T + .1);
    withT(540, 500, pop(t, MAJ_T, .35) * o * 1.25, () => stamp(0, 0, 1, 'MAJORITY RULES', '#2f63c9', -.06));
    if (t > MAJ_T + .45) withT(540, 618, pop(t, MAJ_T + .45) * o, () => { const tx = 'MOST VOTES WINS. ALWAYS.', w = tw(tx, 32) + 50; rr(-w / 2, -32, w, 64, 32); fillStroke(K.gold, 6, K.ink); txt(tx, 0, 2, 32, K.ink); });
  }
  // …even if it's a terrible idea
  if (t > HORSE_T && t < DIVES[0].a + .05) {
    const o = 1 - seg(t, DIVES[0].a - .3, DIVES[0].a + .05);
    commentCard(540, 560, pop(t, HORSE_T, .35) * o * 1.2, K.red, 'BET IT ALL ON A HORSE!', -.03, 680);
    if (t > HORSE_T + .5) withT(830, 455, pop(t, HORSE_T + .5) * o, () => { rr(-92, -30, 184, 60, 30); fillStroke(K.pink, 5, K.ink); heart(-50, 2, 14, '#fff'); txt('9,999', 22, 2, 30, '#fff', 'center', { stroke: 7, strokeColor: K.ink }); }, .08);
  }
  // first move
  if (t > FIRST_T && t < OPT_T[0] + .1) burst(540, 600, pop(t, FIRST_T) * (1 - seg(t, OPT_T[0] - .2, OPT_T[0] + .1)), -.05, 'FIRST MOVE!', 84, K.blue, '#fff', 6);
  // option cards
  const act = optAct(t);
  if (act >= 0) {
    const b = BR1[act], t0 = OPT_T[act];
    panel(540, 620, 840, 300, pop(t, t0, .25), () => {
      circle(-300, -30, 88, b.col + '33', 0); withT(-300, -30, 1.05, () => optIcon(act));
      circle(-176, -92, 32, b.col, 6); txt(b.L, -176, -90, 42, '#fff', 'center', { stroke: 8, strokeColor: K.ink });
      txt(b.name, -130, -90, 44, K.ink, 'left');
      txt(b.l1, -176, -22, 34, '#445', 'left', { weight: 800 }); txt(b.l2, -176, 24, 34, '#445', 'left', { weight: 800 });
      if (act === 0) { // safe ✓ · slow
        withT(-60, 95, pop(t, t0 + 1.85), () => { rr(-110, -30, 220, 60, 30); fillStroke(K.green, 5, K.ink); txt('✓ SAFE', 0, 2, 32, '#fff'); });
        withT(200, 95, pop(t, t0 + 2.3), () => { rr(-110, -30, 220, 60, 30); fillStroke(K.orange, 5, K.ink); txt('SLOW', 18, 2, 32, '#fff'); snail(-62, 8, .42, t); });
      } else if (act === 1) { // $100 → $300?  …if you can fix it
        withT(-150, 95, pop(t, t0 + .9), () => { rr(-80, -30, 160, 60, 30); fillStroke('#fff', 5, K.ink); txt('$100', 0, 2, 34, K.red); });
        arrowR(-10, 95, pop(t, t0 + 3.5) * .5, K.gold);
        withT(150, 95, pop(t, t0 + 3.9) * (1 + .05 * Math.sin(t * 9)), () => { rr(-90, -32, 180, 64, 32); fillStroke(K.gold, 5, K.ink); txt('$300?', 0, 2, 38, K.ink); });
        if (t > t0 + FIX_DT) withT(320, 70, pop(t, t0 + FIX_DT), () => { wrench(0, 0, .6, -.6 + .35 * Math.sin(t * 10)); txt('?', 30, -50, 60, K.red, 'center', { stroke: 10, strokeColor: K.ink }); });
      } else { // $100 → $200?  …if you don't eat it first
        withT(-150, 95, pop(t, t0 + 1.05), () => { rr(-80, -30, 160, 60, 30); fillStroke('#fff', 5, K.ink); txt('$100', 0, 2, 34, K.red); });
        arrowR(-10, 95, pop(t, t0 + 2.5) * .5, K.gold);
        withT(150, 95, pop(t, t0 + 2.9) * (1 + .05 * Math.sin(t * 9)), () => { rr(-90, -32, 180, 64, 32); fillStroke(K.gold, 5, K.ink); txt('$200?', 0, 2, 38, K.ink); });
        if (t > t0 + EAT_DT) withT(330, 70, pop(t, t0 + EAT_DT), () => { candy(0, 0, .55, K.red, -.3 + .2 * Math.sin(t * 8), true); txt('NOM', 0, -56, 30, K.pink, 'center', { stroke: 8, strokeColor: K.ink }); });
      }
    }, -.015, b.col);
  }
  // end screen: vote in the comments + subscribe
  const E = OPT_T[3];
  if (t > E) {
    ctx.fillStyle = `rgba(12,18,32,${.42 * eOut(seg(t, E, E + .4))})`; ctx.fillRect(0, 0, W, H);
    burst(540, 560, pop(t, E + .1), -.04, 'A, B OR C?', 90, K.pink, K.gold, 9);
    const st = eOut(seg(t, E, E + .25)); if (st > 0) { ctx.globalAlpha = st; rr(110, 720, 860, 290, 34); fillStroke('rgba(22,32,46,.85)', 6, K.ink); ctx.globalAlpha = 1; }
    BR1.forEach((b, i) => {
      const s = pop(t, E + [.05, .54, .93][i]); if (s <= 0) return;
      withT(255 + i * 285, 820, s * (1 + .05 * Math.sin(t * 6 + i * 2)), () => { circle(5, 7, 70, 'rgba(0,0,0,.3)', 0); circle(0, 0, 70, b.col, 8); txt(b.L, 0, 5, 92, '#fff', 'center', { stroke: 12, strokeColor: K.ink }); txt(b.short, 0, 112, 32, '#fff', 'center', { stroke: 9, strokeColor: K.ink }); });
    });
    const [tCom, tFirst, tSub] = END_T;
    const pill = (tx, col, tc) => { const w = tw(tx, 32) + 50; rr(-w / 2, -32, w, 64, 32); fillStroke(col, 6, K.ink); txt(tx, 0, 2, 32, tc); };
    if (t > tCom && t < tFirst) withT(540, 1075, pop(t, tCom) * (1 + .03 * Math.sin(t * 6)), () => pill('COMMENT YOUR LETTER', '#fff', K.ink));
    if (t >= tFirst && t < tSub) withT(540, 1075, pop(t, tFirst) * (1 + .03 * Math.sin(t * 6)), () => pill('⭐ FIRST VOTERS APPEAR IN EP. 2', K.gold, K.ink));
    if (t >= tSub) {
      const clickT = tSub + .9, pressed = t > clickT && t < clickT + .25, done = t >= clickT;
      withT(500, 1075, pop(t, tSub) * (pressed ? .92 : 1), () => {
        const tx = done ? 'SUBSCRIBED ✓' : 'SUBSCRIBE', w = tw(tx, 36) + 110;
        rr(-w / 2, -36, w, 72, 36); fillStroke(done ? '#3a3f4d' : '#ff2d2d', 6, K.ink); bellIcon(-w / 2 + 44, -4, .8); txt(tx, 22, 2, 36, '#fff');
      });
      const hu = eInOut(seg(t, tSub + .2, clickT));
      if (t < clickT + 1.2) withT(lerp(780, 580, hu), lerp(1260, 1105, hu), 1, () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 64); ctx.lineTo(16, 50); ctx.lineTo(28, 76); ctx.lineTo(40, 70); ctx.lineTo(28, 46); ctx.lineTo(48, 46); ctx.closePath(); fillStroke('#fff', 5, K.ink); });
    }
  }
}
const FIX_DT = 5.5;                 // "If you can fix it" (seconds after card B appears)
const EAT_DT = 4.1;                 // "If you don't eat it first"
let END_T = [32.73, 33.73, 35.82];     // comment pill · first voters pill · subscribe
function heart(x, y, r, col = K.pink) { ctx.beginPath(); ctx.moveTo(x, y + r * .9); ctx.bezierCurveTo(x - r * 1.7, y - r * .2, x - r * .6, y - r * 1.4, x, y - r * .45); ctx.bezierCurveTo(x + r * .6, y - r * 1.4, x + r * 1.7, y - r * .2, x, y + r * .9); fillStroke(col, Math.max(3, r * .16), K.ink); }
function bellIcon(x, y, s) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-26, 18); ctx.quadraticCurveTo(-24, -30, 0, -30); ctx.quadraticCurveTo(24, -30, 26, 18); ctx.lineTo(32, 26); ctx.lineTo(-32, 26); ctx.closePath(); fillStroke('#fff', 5, K.ink); circle(0, 34, 7, '#fff', 4); }); }
function snail(x, y, s, t) { withT(x + 4 * Math.sin(t * 2), y, s, () => { ctx.beginPath(); ctx.moveTo(-60, 30); ctx.quadraticCurveTo(0, 40, 70, 30); ctx.quadraticCurveTo(80, 6, 60, 0); ctx.lineTo(-40, 0); ctx.closePath(); fillStroke('#ffd6a0', 5, K.ink); circle(-6, -18, 40, '#c98b4f', 6); ctx.beginPath(); ctx.arc(-6, -18, 24, 0, 5); ctx.lineWidth = 5; ctx.strokeStyle = K.ink; ctx.stroke(); for (const dx of [56, 70]) { ctx.beginPath(); ctx.moveTo(dx, 4); ctx.lineTo(dx + 6, -30); ctx.lineWidth = 4; ctx.stroke(); circle(dx + 6, -32, 6, K.ink, 0); } }); }
// ----- main draw -----
function buildScenes() { BG.homeB = blurred(buildRoom('#ffe9c7', 'rgba(255,200,140,.25)'), 6); }
const SC = off(W, H);
let DIVE_K = 0, CUR_T = null, CAPS_OUT = null;
function draw(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const dv = diveAt(t), k = dv ? dv.k : 0; DIVE_K = k;
  if (k < .999) {
    ctx.fillStyle = '#86d16f'; ctx.fillRect(0, 0, W, H);
    let [cx, cy, z] = camAt(t), iris = null;
    if (dv) { const [px, py] = dv.d.p(); cx = lerp(cx, px, k); cy = lerp(cy, py, k); z = z * (1 + 2.2 * k); iris = [540 + (px - cx) * z, 1050 + (py - cy) * z]; }
    // whip-pan from the trophy down to START: a touch of vertical motion blur
    const whip = t > HOOK_END && t < DROP ? Math.sin(Math.PI * seg(t, HOOK_END, DROP)) : 0;
    ctx.save(); ctx.translate(540, 1050); ctx.scale(z, z); ctx.translate(-cx, -cy);
    if (whip > .05) { ctx.filter = `blur(${(whip * 10).toFixed(1)}px)`; }
    drawWorld(t); ctx.filter = 'none'; ctx.restore();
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
  drawCaptionTimed(c.text, c.wt, c.t1, T);
}
function drawOut(T) { CUR_T = T; draw(toStory(T)); }
const SCN_STORY = [[0, HOOK_END], [HOOK_END, DIVES[0].a], [DIVES[0].a, DIVES[0].d], [DIVES[0].d, OPT_T[1]], [OPT_T[1], OPT_T[3]], [OPT_T[3], END]];
let SCN_OUT = SCN_STORY.map(([a, b]) => ({ a: Math.round(toOut(a) * 30) / 30, b: Math.round(toOut(b) * 30) / 30 }));
window.ready = (async () => { for (const w of ['900', '800', '700']) await document.fonts.load(`${w} 40px Inter`); BG.world = buildWorld(); buildScenes(); return true; })();
