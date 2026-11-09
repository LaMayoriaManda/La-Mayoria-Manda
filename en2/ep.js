// ===== "Can the comments turn $100 into $1,000,000?" — Majority Rules · Episode 2: candy resale (C won, 3 to 0) =====
// Data + board + scenes only. Everything else lives in ../motor/core.js.
const EP = {
  lang: 'en', id: 'en2', seed: 72, hudFrom: 3.95,
  T: { goal: 'GOAL $1M', tag: 'EP. 2', vote: 'COMMENT TO VOTE · FIRST VOTERS IN EP. 3', comment: 'COMMENT YOUR LETTER', firstNext: 'FIRST VOTERS APPEAR IN EP. 3', sub: 'SUBSCRIBE', subd: 'SUBSCRIBED ✓' },
  keyw: new Set(['candy', 'candies', 'comments', 'yes', 'wins', 'all', 'gone', 'lunch', 'brother', 'box', 'friday', 'markup', 'real', 'move', 'vending', 'machine', 'friend', 'party', 'letter', 'first', 'voters', 'subscribe']),
  voiceStyle: 'Energetic, charismatic male narrator of a viral YouTube Shorts story series, natural American English, low and grounded voice. Fast, fluent, connected delivery: say each sentence in one smooth breath and never pause in the middle of a phrase. Natural rising and falling intonation like a real YouTuber talking, not robotic. Sound excited on big moments, playful and a little cheeky on the funny lines, real curiosity on questions.',
};

// ----- board (continues Ep. 1) -----
const START = [540, -260], F1 = [540, -620];
const BR1 = [ // move 1 (voted): C won
  { L: 'A', col: K.blue, p: [230, -860] }, { L: 'B', col: K.pink, p: [540, -920] }, { L: 'C', col: K.orange, p: [850, -860] },
];
const C1 = BR1[2].p, Q2 = [890, -1100], WEEK = [600, -1390], F2 = [540, -1660];
const BR2 = [
  { L: 'A', name: 'VENDING MACHINE', short: 'MACHINE', col: K.blue, p: [230, -1900], q: [190, -2140], l1: 'Makes money while you sleep,', l2: 'if nobody breaks it.' },
  { L: 'B', name: 'HIRE YOUR BEST FRIEND', short: 'FRIEND', col: K.pink, p: [540, -1960], q: [540, -2200], l1: 'Twice the sales,', l2: 'but you split the money.' },
  { L: 'C', name: 'SCHOOL PARTY ORDER', short: 'PARTY', col: K.orange, p: [850, -1900], q: [890, -2140], l1: 'One giant order,', l2: 'if they actually pay.' },
];
const TROPHY = [540, -3420];
const WX0 = -700, WY0 = -3800, WW = 2500, WH = 4400;
const LAKES = [[90, -420, 110, 62, .2], [1000, -520, 120, 66, -.3], [60, -1500, 120, 66, .1], [1010, -1480, 110, 60, -.2], [120, -2550, 120, 66, .1], [980, -2650, 110, 60, -.2]];
const WORLD_PATH = [[[540, 260], START], [START, F1], ...BR1.map(b => [F1, b.p]), [C1, Q2], [Q2, WEEK], [WEEK, F2], ...BR2.flatMap(b => [[F2, b.p], [b.p, b.q]])];

// ----- story timeline (story seconds; the narrator re-times it phrase by phrase) -----
const T_RES = 3.95, XT = 5.0;
const HOPS = [[6.6, F1, C1], [13.4, C1, Q2], [30.2, Q2, WEEK], [38.2, WEEK, F2]];
const MONEY = [[0, 100], [11.6, 0], [19.4, 80], [28.0, 180]];
const DELTAS = [[11.6, '-$100', K.red, false], [19.4, '+$80', K.green, false], [28.0, '+$100', K.green, false]];
const CAM = [
  [0, 690, -780, 1], [13.3, 690, -780, 1], [13.9, 760, -1000, 1], [30.1, 760, -1000, 1], [30.7, 620, -1330, 1],
  [38.1, 620, -1330, 1], [38.8, 540, -1660, .95], [39.5, 540, -1880, .86], [99, 540, -1880, .86],
];
const D1 = 7.2, D2 = 14.0, HOME = 6.6, FRI = 11.8;
const DIVES = [
  { p: () => F1, a: -1, b: -.55, c: 3.5, d: 3.95, f: 'teaser' },
  { p: () => C1, a: D1, b: D1 + .45, c: 13.0, d: 13.4, f: 'buy' },
  { p: () => Q2, a: D2, b: D2 + .45, c: 29.8, d: 30.2, f: 'school' },
];
const T_WEEK = 30.6, T_FACT = 32.8, T_FORK = 38.2;
const OPT_T = [39.4, 41.6, 43.8, 46.4];
const E = OPT_T[3], T_COM = E + 1.1, T_FIRST = E + 2.3, T_SUB = E + 4.4;
EP.end = { ask: 'A, B OR C?', tCom: T_COM, tFirst: T_FIRST, tSub: T_SUB };
EP.musicDips = [[20.6, 25.7]];
const END = E + 6.9;
const SECTIONS = [[0, 'THE VOTE'], [D1, 'BUYING CANDY'], [D2, 'MONDAY LUNCH'], [D2 + HOME, 'UH OH'], [D2 + FRI, 'FRIDAY'], [T_WEEK, 'WEEK 1'], [T_FACT, 'REAL FACT'], [T_FORK, 'MOVE 2: YOU DECIDE']];
// Script: each block is one voice run; each phrase [story start, caption, (spoken text when it has numbers)]. No "..." mid-phrase in English.
const BLOCKS = [
  { e: 3.45, c: [[.15, 'You spent your last $100 on candy,', 'You spent your last hundred dollars on candy,'], [2.0, 'and the comments said yes.']] },
  { e: 6.4, c: [[4.05, 'C wins,'], [4.9, '3 to 0!', 'three to zero!']] },
  { e: 12.8, c: [[7.7, 'A big box of 200 candies,', 'A big box of two hundred candies,'], [9.5, 'just 50 cents each.', 'just fifty cents each.'], [11.2, 'There goes your whole $100.', 'There goes your whole hundred bucks.']] },
  { e: 20.4, c: [[14.5, 'Monday, lunch break.'], [15.8, 'You sell them for $1 each,', 'You sell them for a dollar each,'], [17.6, 'and 80 are gone in 20 minutes!', 'and eighty are gone in twenty minutes!']] },
  { e: 25.6, c: [[20.7, 'Then you get home,'], [21.8, 'and your little brother found the box.'], [23.9, '20 candies, gone.', 'Twenty candies, gone.']] },
  { e: 29.6, c: [[25.9, 'You sell the last 100 by Friday,', 'You sell the last hundred by Friday,'], [28.0, 'another $100!', 'another hundred bucks!']] },
  { e: 32.6, c: [[30.7, 'Week one: $180.', 'Week one, a hundred and eighty dollars.']] },
  { e: 38.0, c: [[32.9, 'Real fact:'], [33.7, 'you paid 50 cents and charged $1.', 'you paid fifty cents and charged a dollar.'], [36.0, 'That gap is called markup.']] },
  { e: 39.25, c: [[38.3, 'Move two!']] },
  { e: OPT_T[1] - .05, c: [[OPT_T[0] + .05, 'Path A:'], [OPT_T[0] + .7, 'a used vending machine.']] },
  { e: OPT_T[2] - .05, c: [[OPT_T[1] + .05, 'Path B:'], [OPT_T[1] + .7, 'hire your best friend.']] },
  { e: OPT_T[3] - .05, c: [[OPT_T[2] + .05, 'Path C:'], [OPT_T[2] + .7, 'a giant order for the school party.']] },
  { e: T_COM - .1, c: [[E + .1, 'A, B, or C?']] },
  { e: T_FIRST - .1, c: [[T_COM, 'Comment your letter.']] },
  { e: T_SUB - .1, c: [[T_FIRST, 'The first voters show up in episode 3.', 'The first voters show up in episode three.']] },
  { e: END - .5, c: [[T_SUB, "Subscribe so you don't miss your next move."]] },
];
// REAL comments from Ep. 1, in the order they arrived
const VOTES = [['@austin-r1e', 'C', K.blue], ['@Kayvan.S123', 'C', K.pink], ['@Jbearwiky007', 'C', K.green]];

// ----- icons -----
function lemonadeIcon(w = 1) {
  withT(0, 0, w, () => {
    rr(-62, -6, 124, 58, 8); fillStroke('#ffe58a', 6, K.ink); txt('LEMONADE', 0, 23, 15, K.ink);
    for (const sx of [-56, 48]) { rr(sx, -70, 8, 66, 3); fillStroke('#c98b4f', 4, K.ink); }
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-64 + k * 32, -84); ctx.lineTo(-32 + k * 32, -84); ctx.lineTo(-32 + k * 32, -64); ctx.arc(-48 + k * 32, -64, 16, 0, Math.PI); ctx.closePath(); fillStroke(k % 2 ? '#fff' : K.gold, 4, K.ink); }
    rr(-20, -46, 30, 40, 6); fillStroke('#fff8b0', 4, K.ink); lemon(36, -22, .5);
  });
}
function phoneIcon(w = 1) {
  withT(0, 0, w, () => {
    rr(-46, -82, 92, 164, 16); fillStroke('#1d1b26', 6, K.ink); rr(-36, -68, 72, 132, 8); ctx.fillStyle = '#9fc6e8'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-30, -50); ctx.lineTo(-6, -18); ctx.lineTo(-20, 6); ctx.lineTo(10, 30); ctx.lineTo(4, 58); ctx.moveTo(-6, -18); ctx.lineTo(28, -30); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke();
  });
}
function candy(x, y, s, col = K.red, rot = 0, bite = false) {
  withT(x, y, s, () => {
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 40, 0); ctx.lineTo(sd * 78, -26); ctx.lineTo(sd * 70, 0); ctx.lineTo(sd * 78, 26); ctx.closePath(); fillStroke(col, 5, K.ink); }
    ctx.beginPath(); ctx.ellipse(0, 0, 46, 34, 0, 0, 7); fillStroke(col, 6, K.ink);
    for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(k * 18 - 8, -30); ctx.lineTo(k * 18 + 8, 30); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke(); }
    if (bite) { ctx.save(); ctx.globalCompositeOperation = 'destination-out'; for (const [bx, by] of [[34, -22], [44, -6], [36, 12]]) { ctx.beginPath(); ctx.arc(bx, by, 13, 0, 7); ctx.fill(); } ctx.restore(); }
  }, rot);
}
function candyIcon(w = 1) { withT(0, 0, w, () => { candy(-22, 22, .62, K.red, -.3); candy(26, -10, .62, K.green, .25); candy(-6, -40, .55, K.purple, -.1); }); }
const CANDY_COLS = [K.red, K.green, K.purple, K.blue, K.pink, K.orange, '#21c4c4', K.gold];
function wrapper(x, y, s, col, rot) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-40, -6); ctx.lineTo(-10, -22); ctx.lineTo(4, -4); ctx.lineTo(30, -18); ctx.lineTo(42, 10); ctx.lineTo(10, 20); ctx.lineTo(-6, 6); ctx.lineTo(-34, 18); ctx.closePath(); fillStroke(col, 4, K.ink); }, rot); }
function optIcon1(i) { if (i === 0) lemonadeIcon(.95); else if (i === 1) phoneIcon(.85); else candyIcon(1); }
function vendingIcon() {
  rr(-52, -80, 104, 160, 12); fillStroke(K.blue, 6, K.ink); rr(-40, -66, 60, 104, 6); fillStroke('#e8f3ff', 5, K.ink);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) candy(-24 + c * 28, -48 + r * 32, .22, CANDY_COLS[(r * 2 + c) % 8]);
  rr(28, -50, 16, 40, 4); fillStroke('#1d2b3a', 4, K.ink); rr(-40, 50, 80, 20, 5); fillStroke('#1d2b3a', 4, K.ink);
}
function friendsIcon() { withT(-30, 64, .5, () => pawnChar(0, 0, 1, { c: 'blue', pose: 'up', face: 'happy', shadow: false })); withT(34, 64, .5, () => pawnChar(0, 0, 1, { c: 'you', pose: 'up', face: 'happy', shadow: false })); starPath(2, -96, 18); fillStroke(K.gold, 4, K.ink); }
function partyIcon() {
  for (const [x, col, h] of [[-40, K.red, 0], [0, K.blue, -14], [40, K.green, 4]]) { ctx.beginPath(); ctx.moveTo(x, h + 4); ctx.quadraticCurveTo(x - 6, 40, x, 80); ctx.lineWidth = 3; ctx.strokeStyle = K.ink; ctx.stroke(); ell(x, h - 26, 24, 30, col, 5); }
  rr(-50, 28, 100, 52, 8); fillStroke('#d9a066', 6, K.ink); txt('x500', 0, 56, 26, '#fff', 'center', { stroke: 7, strokeColor: K.ink });
}
function optIcon(i) { if (i === 0) vendingIcon(); else if (i === 1) friendsIcon(); else partyIcon(); }

// ----- board -----
function drawWorld(t) {
  ctx.drawImage(BG.world, WX0, WY0);
  trophyTrails(BR2); trophy(TROPHY[0], TROPHY[1], 1.25, t);
  road([540, 200], START, 80); road(START, F1);
  tileBlock(START[0], START[1], '#5fd38a', '#2f9e5a', 230, 160); txt('START', START[0], START[1] - 26, 34, '#fff', 'center', { stroke: 9, strokeColor: K.ink }); txt('$100', START[0], START[1] + 22, 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink });
  road(C1, Q2, 70); road(Q2, WEEK, 70); road(WEEK, F2);
  drawOldFork(F1, BR1, 2, t, XT, 'MOVE 1', optIcon1, D1, 13.4);
  if (t < T_WEEK) qTile(WEEK[0], WEEK[1]); else withT(WEEK[0], WEEK[1], pop(t, T_WEEK, .35), () => periodTile(0, 0, 'WEEK 1', '$180'));
  stateTile(Q2[0], Q2[1], t, 13.9, 29.8, () => eventTile(K.purple, '#6a40c9', () => candyIcon(1.1), 'SELLING'), '+$180');
  for (const [p, tc] of [[Q2, 30.2], [WEEK, 38.2]]) if (t > tc) check(p[0] + 82, p[1] - 58);
  drawNewFork(F2, BR2, t, 'MOVE 2', optIcon);
  const P = hopPos(HOPS, t, F1);
  pawn(P.pos[0], P.pos[1] - P.lift, 1, P.sq, t < 6.6 ? 'wow' : 'smile', t);
}

// ----- scenes -----
function buildSchool() { // hallway with lockers
  return onCanvas(off(W, H), () => {
    ctx.fillStyle = '#cfe6ff'; ctx.fillRect(0, 0, W, 1300);
    rr(-10, 400, W + 20, 40, 0); fillStroke('#ffffff', 6, K.ink);
    const lc = ['#5aa0ff', '#ff8a5a', '#5ad19a', '#c79bff'];
    for (let i = 0; i < 9; i++) { const x = 10 + i * 120; rr(x, 470, 110, 820, 8); fillStroke(lc[i % 4], 6, K.ink); for (let k = 0; k < 3; k++) { rr(x + 22, 520 + k * 18, 66, 8, 4); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill(); } rr(x + 80, 840, 14, 50, 6); fillStroke('#d9dde6', 4, K.ink); }
    rr(-10, 1290, W + 20, 30, 0); fillStroke('#b9bfcc', 6, K.ink);
    const g = ctx.createLinearGradient(0, 1320, 0, H); g.addColorStop(0, '#e9e2d0'); g.addColorStop(1, '#cfc6ae'); ctx.fillStyle = g; ctx.fillRect(0, 1320, W, H - 1320);
    for (let y = 1360; y < H; y += 90) for (let x = (y / 90) % 2 ? 0 : 90; x < W; x += 180) { ctx.fillStyle = 'rgba(0,0,0,.06)'; ctx.fillRect(x, y, 90, 90); }
  });
}
function bigBox(x, y, s, label, open = 1, fill = 1) { // cardboard box full of candy
  withT(x, y, s, () => {
    for (let i = 0; i < Math.round(26 * fill); i++) { const r = rng(i + 5); candy(-170 + r() * 340, -150 + r() * 80 - (i % 3) * 18, .55, CANDY_COLS[i % 8], r() * 2 - 1); }
    rr(-220, -110, 440, 260, 14); fillStroke('#d9a066', 8, K.ink);
    for (const sd of [-1, 1]) withT(sd * 220, -110, 1, () => { ctx.rotate(sd * (1.9 - open * .9) * -1 + (sd < 0 ? 0 : 0)); rr(sd < 0 ? 0 : -150, -20, 150, 40, 8); fillStroke('#c98b4f', 7, K.ink); });
    if (label) { rr(-150, -10, 300, 96, 14); fillStroke('#fff', 6, K.ink); txt(label, 0, 38, fitSize(label, 56, 270), K.ink); }
  });
}
function scTeaser(lt, t) { // HOOK: readable on mute from the very first frame
  ctx.drawImage(BG.homeB, 0, 0); dim(.1);
  const r = rng(3); for (let i = 0; i < 70; i++) { const x = r() * W, y = 1150 + r() * 260 - (i % 5) * 30; candy(x, y + 6 * Math.sin(t * 3 + i), .8, CANDY_COLS[i % 8], r() * 2 - 1); }
  pawnChar(540, 1180 - 26 * Math.abs(Math.sin(t * 5)), 1.6, { pose: 'up', face: 'happy', t, shadow: false });
  for (let i = 0; i < 8; i++) { const u = ((t * .7 + i / 8) % 1); candy(160 + i * 110, 600 + u * 520, .7, CANDY_COLS[i], u * 6); }
  const g = ctx.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, 'rgba(10,14,30,.85)'); g.addColorStop(1, 'rgba(10,14,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 760);
  pill(540, 230, 1, 'EP. 2 · THE COMMENTS DECIDE', K.gold, K.ink, 36, -.02);
  withT(540, 380, 1, () => txt('YOUR LAST', 0, 0, 110, '#fff', 'center', { stroke: 20, strokeColor: K.ink }), -.03);
  withT(540, 520, 1 + .03 * Math.sin(t * 7), () => txt('$100', 0, 0, 170, K.green, 'center', { stroke: 26, strokeColor: K.ink }), -.03);
  withT(540, 660, 1, () => txt('ON CANDY', 0, 0, 120, K.gold, 'center', { stroke: 22, strokeColor: K.ink }), -.03);
  if (t > 2.0) stamp(800, 880, pop(t, 2.0, .3), 'COMMENTS: YES!', '#2f9e5a', .08, 50);
  vignette(.35);
}
function scBuy(lt, t) {
  ctx.drawImage(BG.wareB, 0, 0); dim(.25);
  for (let r = 0; r < 4; r++) { rr(30, 560 + r * 170, 1020, 18, 6); fillStroke('#6b5b4b', 5, K.ink); for (let c = 0; c < 7; c++) withT(110 + c * 145, 520 + r * 170, .55, () => bigBox(0, 0, .55, '', 1, .5)); }
  dim(.2);
  const drop = eOut(seg(lt, .4, .8)), sq = lt > .8 && lt < 1.0 ? 1 - .1 * Math.sin(Math.PI * seg(lt, .8, 1.0)) : 1;
  withT(560, lerp(-300, 880, drop), 1, () => { ctx.scale(1 / Math.sqrt(sq), sq); bigBox(0, 0, 1.05, '200 CANDIES', eOut(seg(lt, 1.0, 1.4))); });
  const pay = 4.0;
  if (lt > 2.3 && lt < pay + .6) withT(820, 600, pop(lt, 2.3, .3) * (1 + .03 * Math.sin(t * 7)), () => { ctx.beginPath(); for (let k = 0; k < 28; k++) { const a = k / 28 * Math.PI * 2, rr2 = k % 2 ? 128 : 160; k ? ctx.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2) : ctx.moveTo(rr2, 0); } ctx.closePath(); fillStroke(K.gold, 9, K.ink); txt('$0.50', 0, -8, 82, K.red, 'center', { stroke: 12, strokeColor: K.ink }); txt('EACH', 0, 62, 36, K.ink); }, .1);
  if (lt > pay) {
    const u = seg(lt, pay, pay + .6);
    if (u < 1) withT(lerp(200, 560, u), lerp(1060, 700, u) - 4 * 160 * u * (1 - u), lerp(.45, .2, u), () => bill(0, 0));
    else stamp(540, 580, pop(lt, pay + .6, .3), 'ALL $100: GONE', K.red, -.06, 58);
  }
  pawnChar(170, 1330, 1.25, { pose: lt > pay + .6 ? 'sad' : lt > 1.4 ? 'up' : 'idle', face: lt > pay + .6 ? 'wow' : lt > 1.4 ? 'happy' : 'smile', sweat: lt > pay + .6, t, shadow: false });
  vignette(.35);
}
function bill(x, y) { withT(x, y, 1, () => { rr(-210, -96, 420, 192, 18); fillStroke('#a8e0a0', 8, K.ink); rr(-186, -74, 372, 148, 10); ctx.lineWidth = 4; ctx.strokeStyle = '#3f8f4f'; ctx.stroke(); ell(0, 0, 62, 62, '#d6f2cf', 5); txt('$', 0, 4, 74, '#2f7a3f'); for (const [cx, cy] of [[-150, -44], [150, -44], [-150, 46], [150, 46]]) txt('100', cx, cy, 30, '#2f7a3f'); }); }
function candyJar(x, y, s, fill) { withT(x, y, s, () => { rr(-80, -110, 160, 200, 30); fillStroke('rgba(220,240,255,.75)', 7, K.ink); for (let i = 0; i < Math.round(14 * fill); i++) candy(-46 + (i % 3) * 46, 60 - Math.floor(i / 3) * 34, .4, CANDY_COLS[i % 8], i); rr(-90, -134, 180, 30, 10); fillStroke(K.red, 6, K.ink); }); }
function brother(x, y, s, t, chew) { // your little brother, cheeks full of candy
  pawnChar(x, y, s, { c: 'yellow', pose: 'hold', face: 'happy', t, shadow: false });
  withT(x, y, s, () => { for (const sd of [-1, 1]) circle(sd * 30, -142 + 2 * Math.sin(t * 14) * chew, 18, '#ffb2c4', 0); rr(-34, -248, 68, 30, 12); fillStroke(K.blue, 6, K.ink); rr(10, -232, 50, 14, 7); fillStroke(K.blue, 5, K.ink); });
}
function scSchool(lt, t) {
  if (lt < HOME) { // Monday lunch: $1 each, 80 gone in 20 minutes
    ctx.drawImage(BG.schoolB, 0, 0); dim(.08);
    const cols = ['blue', 'green', 'purple', 'teal', 'orange', 'yellow'], adv = seg(lt, 1.6, 5.4) * 7;
    for (let i = 13; i >= 0; i--) { const p = i - adv; if (p < -.6) continue; const x = 420 + p * 82, y = 1110 - Math.max(0, p - 6) * 16, s = .78 - Math.max(0, p - 6) * .03; ctx.globalAlpha = clamp(1 + p / .6) * clamp(lt / .3 - i * .1); pawnChar(x, y, s, { c: cols[i % 6], face: p < .5 ? 'happy' : 'smile', t: t + i, shadow: false, pose: i % 3 ? 'idle' : 'up' }); ctx.globalAlpha = 1; }
    pawnChar(190, 1118, 1.45, { pose: lt > 5.4 ? 'up' : 'give', face: 'happy', t, shadow: false });
    desk('#8fa3c9', '#6f84ad');
    candyJar(330, 1010, .8, 1 - seg(lt, 3.6, 5.4) * .6);
    withT(560, 1070, 1, () => { rr(-74, -36, 148, 72, 12); fillStroke('#fff', 6, K.ink); txt('$1 EACH', 0, 2, 30, K.ink); }, -.04);
    if (lt > 3.6) wallClock(890, 560, 64, (lt - 3.6) * 12);
    if (lt < 5.4) { pill(540, 560, pop(lt, 1.8, .3), 'SOLD', '#fff', K.ink, 36, -.02); bigNum(540, 760, pop(lt, 1.8, .3) * (lt > 3.6 && lt < 5.2 ? 1 + .04 * Math.sin(t * 30) : 1), String(countAt(lt, 3.6, 5.2, 0, 80)), K.gold, 260); }
    else { stamp(540, 560, pop(lt, 5.4, .3), '80 IN 20 MINUTES!', '#2f9e5a', -.05, 52); bigNum(540, 760, pop(lt, 5.4, .3), '+$80', K.green, 190); confetti(t, D2 + 5.4, 60, 7, [K.green, K.gold, '#fff']); }
    vignette(.3);
    return;
  }
  if (lt < FRI) { // home: your little brother found the box
    const l2 = lt - HOME, gone = 3.3;
    ctx.drawImage(BG.homeB, 0, 0); dim(.12);
    for (let i = 0; i < 16; i++) { const r = rng(i + 40); const u = seg(l2, .8 + i * .12, 1.4 + i * .12); if (u > 0) wrapper(lerp(560, 140 + r() * 800, u), lerp(980, 560 + r() * 700, u) - 4 * 160 * u * (1 - u), .9, CANDY_COLS[i % 8], u * 8 + i); }
    brother(640, 1150 - 18 * Math.abs(Math.sin(t * 6)), 1.5, t, 1);
    bigBox(640, 1265, 1.2, '', 1, .55);
    const enter = eOut(seg(l2, 0, .5));
    pawnChar(lerp(-120, 190, enter), 1330, 1.3, { pose: l2 > 1.2 ? 'sad' : 'idle', face: 'wow', sweat: l2 > 1.2, t, shadow: false });
    if (l2 > .9 && l2 < gone) speech(700, 640, pop(l2, .9, .25), 'NOM NOM NOM', '#fff', 50, -1);
    if (l2 > gone) { bigNum(540, 600, pop(l2, gone, .3) * (1 + .03 * Math.sin(t * 9)), '-20 CANDIES', K.red, 120); }
    vignette(.4); flashCut(lt, HOME);
    return;
  }
  // Friday: the last 100 sell out, another $100
  const l3 = lt - FRI, cash = 2.2;
  ctx.drawImage(BG.schoolB, 0, 0); dim(.08);
  withT(860, 600, pop(l3, .1, .3), () => { rr(-110, -100, 220, 200, 18); fillStroke('#fff', 7, K.ink); rr(-110, -100, 220, 60, [18, 18, 0, 0]); fillStroke(K.red, 7, K.ink); txt('FRI', 0, -70, 40, '#fff'); txt('✓', 0, 30, 90, K.green); }, .06);
  pawnChar(300, 1330, 1.35, { pose: l3 > cash ? 'up' : 'give', face: 'happy', t, shadow: false, jump: l3 > cash ? 26 * Math.abs(Math.sin(t * 9)) : 0 });
  for (let i = 0; i < 10; i++) { const u = seg(l3, .3 + i * .17, .7 + i * .17); if (u > 0 && u < 1) candy(lerp(380, 1000, u), lerp(1080, 900, u) - 4 * 120 * u * (1 - u), .7, CANDY_COLS[i % 8], u * 8); }
  if (l3 < cash) counterPill(560, 560, pop(l3, .2), 'CANDIES LEFT', String(countAt(l3, .3, 2.1, 100, 0)), K.red);
  else { stamp(560, 560, pop(l3, cash, .3), 'SOLD OUT!', '#2f9e5a', -.05, 60); bigNum(560, 760, pop(l3, cash, .3) * (1 + .03 * Math.sin(t * 9)), '+$100', K.green, 190); confetti(t, D2 + FRI + cash, 90, 9, [K.green, K.gold, '#fff', K.pink]); }
  vignette(.3); flashCut(lt, FRI);
}
const SCENES = { teaser: scTeaser, buy: scBuy, school: scSchool };
function buildScenes() { BG.homeB = blurred(buildRoom('#ffe9c7', 'rgba(255,200,140,.25)'), 6); BG.wareB = blurred(buildRoom('#5f6b7a', 'rgba(255,255,255,.05)'), 6); BG.schoolB = blurred(buildSchool(), 6); }

// ----- real fact: markup -----
function factMarkup(t) {
  const bar = (x, label, val, h, col, t0) => { const s = pop(t, t0, .3); if (s <= 0) return; const g = h * eOut(seg(t, t0, t0 + .5)); rr(x - 90, 120 - g, 180, g, 14); fillStroke(col, 6, K.ink); withT(x, 120 - g - 44, s, () => txt(val, 0, 0, 60, col, 'center', { stroke: 12, strokeColor: K.ink })); txt(label, x, 156, 28, K.ink); };
  bar(-200, 'YOU PAID', '$0.50', 120, K.red, T_FACT + 1.0); bar(200, 'YOU CHARGED', '$1', 240, K.green, T_FACT + 1.9);
  if (t > T_FACT + 2.4) { const u = eOut(seg(t, T_FACT + 2.4, T_FACT + 2.9)); ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(-110, 0); ctx.lineTo(-110 + 200 * u, 0); ctx.lineWidth = 6; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.setLineDash([]); }
  if (t > 36.0) { withT(0, 230, pop(t, 36.0), () => txt('MARKUP', 0, 0, 90, K.gold, 'center', { stroke: 16, strokeColor: K.ink })); withT(0, 285, pop(t, 36.3), () => txt('the gap between cost and price', 0, 0, 32, '#556', 'center', { weight: 800 })); }
}

// ----- overlays on the board -----
function overlays(t) {
  voteResult(t, T_RES - .1, 6.6, { title: 'C WINS!', col: K.orange, score: '3 VOTES TO 0 · THE FIRST VOTERS', cards: VOTES });
  periodEnd(t, T_WEEK, T_FACT + .1, 'WEEK 1: $180!', 'FROM $100 TO $180 IN 5 DAYS');
  factPanel(t, T_FACT, T_FORK - .1, 'REAL FACT', 600, () => factMarkup(t));
  if (t > T_FORK + .2 && t < OPT_T[0] + .1) burst(540, 600, pop(t, T_FORK + .2) * (1 - seg(t, OPT_T[0] - .2, OPT_T[0] + .1)), -.05, 'MOVE 2!', 90, K.blue, '#fff', 6);
  optionCards(t, BR2, optIcon);
  endScreen(t, E, BR2, EP.end);
}

// ----- thumbnail -----
function drawThumb() {
  const t = 23.0;
  ctx.drawImage(BG.homeB, 0, 0); dim(.1);
  for (let i = 0; i < 22; i++) { const r = rng(i + 40); wrapper(80 + r() * 920, 900 + r() * 900, 1.1, CANDY_COLS[i % 8], i); }
  bigBox(540, 1610, 1.3, '', 1, .5); brother(540, 1460, 1.55, t, 1);
  pawnChar(170, 1830, 1.4, { pose: 'sad', face: 'wow', sweat: true, t, shadow: false });
  const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(10,14,30,.9)'); g.addColorStop(1, 'rgba(10,14,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 900);
  pill(540, 150, 1, 'THE COMMENTS DECIDE · EP. 2', K.gold, K.ink, 36);
  bigNum(540, 330, 1, 'MY LAST $100', '#fff', 120);
  bigNum(540, 500, 1, 'ON CANDY', K.gold, 150);
  withT(760, 720, 1, () => speech(0, 0, 1.2, 'NOM NOM', '#fff', 60, -1), .05);
  withT(580, 1690, 1, () => { rr(-330, -70, 660, 140, 70); fillStroke('#1d2b3a', 9, K.gold); txt('$100', -170, 4, 76, '#fff'); txt('→', 0, 0, 74, K.gold); txt('$180', 170, 4, 84, K.green, 'center', { stroke: 12, strokeColor: K.ink }); });
  vignette(.3);
}

// ----- episode SFX (story time; hops, dives, money, options and the end screen come from the engine) -----
const SFX = [
  [0, 'boom', .3], [0, 'popbig', .4], [.05, 'tada', .2], ...Array.from({ length: 8 }, (_, i) => [.3 + i * .25, 'pop', .1]), [2.0, 'thump', .45], [2.02, 'popbig', .35],
  [3.85, 'popbig', .45], [3.9, 'tada', .25], ...VOTES.map((_, i) => [4.35 + i * .13, 'pop', .25]), [5.0, 'thump', .4], [5.0, 'crash', .1],
  [7.6, 'whoosh', .25], [8.0, 'thump', .55], [8.02, 'boing', .2], [8.3, 'swish', .2], [9.5, 'popbig', .4], [9.55, 'ting', .12],
  [11.2, 'swish', .25], [11.8, 'thump', .45],
  [14.3, 'crowd', .14], [15.8, 'pop', .3], [16.0, 'cashreg', .2], ...Array.from({ length: 18 }, (_, i) => [17.6 + i * .09, 'tok', .1]), [18.8, 'ting', .12],
  [20.6, 'whoosh', .3], [21.0, 'boing', .15], [21.4, 'crunch', .3], [21.9, 'crunch', .3], [22.4, 'crunch', .3], ...Array.from({ length: 10 }, (_, i) => [21.4 + i * .15, 'swish', .06]), [23.9, 'thump', .5], [23.92, 'womp', .3],
  [25.8, 'whoosh', .25], [25.95, 'popbig', .3], ...Array.from({ length: 10 }, (_, i) => [26.1 + i * .17, 'swish', .07]), [28.0, 'tada', .25],
  [30.6, 'popbig', .45], [30.65, 'tada', .3], [30.7, 'applause', .18], [31.3, 'pop', .3],
  [32.8, 'popbig', .4], [33.1, 'ting', .14], [33.8, 'pop', .3], [34.7, 'pop', .3], [35.2, 'swish', .2], [36.0, 'thump', .4], [36.02, 'tada', .2],
  [38.4, 'whoosh', .3], [38.45, 'popbig', .35], [38.5, 'chord', .28],
];
