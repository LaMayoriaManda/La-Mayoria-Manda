// ===== "Can the comments turn $100 into $1,000,000?" — Majority Rules · Episode 3: the used vending machine (A won, 4 votes) =====
// Data + board + scenes only. Everything else lives in ../motor/core.js.
const EP = {
  lang: 'en', id: 'en3', seed: 83, hudFrom: 3.95,
  T: { goal: 'GOAL $1M', tag: 'EP. 3', vote: 'COMMENT TO VOTE · FIRST VOTERS IN EP. 4', comment: 'COMMENT YOUR LETTER', firstNext: 'FIRST VOTERS APPEAR IN EP. 4', sub: 'SUBSCRIBE', subd: 'SUBSCRIBED ✓' },
  keyw: new Set(['everything', 'vending', 'machine', 'coin', 'wins', 'votes', 'zero', 'snacks', 'kid', 'eats', 'sock', 'paperclip', 'works', 'friday', 'passive', 'income', 'real', 'move', 'gym', 'cookies', 'school', 'letter', 'first', 'voters', 'subscribe']),
  voiceStyle: 'Energetic, charismatic male narrator of a viral YouTube Shorts story series, natural American English, low and grounded voice. Fast, fluent, connected delivery: say each sentence in one smooth breath and never pause in the middle of a phrase. Natural rising and falling intonation like a real YouTuber talking, not robotic. Sound excited on big moments, playful and a little cheeky on the funny lines, real curiosity on questions.',
};

// ----- board (continues Ep. 2) -----
const Q2 = [890, -1100], WEEK2 = [600, -1390], F2 = [540, -1660];
const BR2 = [ // move 2 (voted): A won
  { L: 'A', col: K.blue, p: [230, -1900], q: [190, -2140] }, { L: 'B', col: K.pink, p: [540, -1960] }, { L: 'C', col: K.orange, p: [850, -1900] },
];
const A3 = BR2[0].p, Q3 = BR2[0].q, WEEK3 = [480, -2430], F3 = [540, -2700];
const BR3 = [
  { L: 'A', name: 'SECOND MACHINE AT THE GYM', short: 'GYM', col: K.blue, p: [230, -2940], q: [190, -3180], l1: 'Twice the sales,', l2: 'twice the repairs.' },
  { L: 'B', name: 'BAKE YOUR OWN COOKIES', short: 'COOKIES', col: K.pink, p: [540, -3000], q: [540, -3240], l1: 'A way bigger markup,', l2: 'if they taste good.' },
  { L: 'C', name: 'MOVE IT INTO YOUR SCHOOL', short: 'SCHOOL', col: K.orange, p: [850, -2940], q: [890, -3180], l1: 'Hundreds of customers,', l2: 'if the principal says yes.' },
];
const TROPHY = [540, -4460];
const WX0 = -700, WY0 = -4840, WW = 2500, WH = 4400;
const LAKES = [[80, -1250, 110, 62, .2], [1020, -1560, 110, 60, -.1], [1010, -2300, 120, 66, -.3], [70, -2620, 110, 60, .1], [990, -3550, 120, 66, -.2], [100, -3650, 110, 60, .2]];
const WORLD_PATH = [[Q2, WEEK2], [WEEK2, F2], ...BR2.map(b => [F2, b.p]), [A3, Q3], [Q3, WEEK3], [WEEK3, F3], ...BR3.flatMap(b => [[F3, b.p], [b.p, b.q]])];

// ----- story timeline (story seconds; the narrator re-times it phrase by phrase) -----
const T_RES = 3.95, XT = 5.0;
const HOPS = [[6.6, F2, A3], [13.4, A3, Q3], [30.2, Q3, WEEK3], [38.2, WEEK3, F3]];
const MONEY = [[0, 180], [9.4, 60], [11.2, 0], [28.0, 300]];
const DELTAS = [[9.4, '-$120', K.red, false], [11.2, '-$60', K.red, false], [28.0, '+$300', K.green, false]];
const CAM = [
  [0, 390, -1820, 1], [13.3, 390, -1820, 1], [13.9, 320, -2040, 1], [30.1, 320, -2040, 1], [30.7, 500, -2370, 1],
  [38.1, 500, -2370, 1], [38.8, 540, -2700, .95], [39.5, 540, -2920, .86], [99, 540, -2920, .86],
];
const D1 = 7.2, D2 = 14.0, OPEN = 6.6, FRI = 11.8;
const DIVES = [
  { p: () => F2, a: -1, b: -.55, c: 3.5, d: 3.95, f: 'teaser' },
  { p: () => A3, a: D1, b: D1 + .45, c: 13.0, d: 13.4, f: 'buy' },
  { p: () => Q3, a: D2, b: D2 + .45, c: 29.8, d: 30.2, f: 'shop' },
];
const T_WEEK = 30.6, T_FACT = 32.8, T_FORK = 38.2;
const OPT_T = [39.4, 41.6, 43.8, 46.4];
const E = OPT_T[3], T_COM = E + 1.1, T_FIRST = E + 2.3, T_SUB = E + 4.4;
EP.end = { ask: 'A, B OR C?', tCom: T_COM, tFirst: T_FIRST, tSub: T_SUB };
EP.musicDips = [[17.3, 19.0], [22.6, 23.9]];
const END = E + 6.9;
const SECTIONS = [[0, 'THE VOTE'], [D1, 'YARD SALE'], [D2, 'DAY 1'], [D2 + OPEN, 'WHAT IS INSIDE?'], [D2 + FRI, 'FRIDAY'], [T_WEEK, 'WEEK 2'], [T_FACT, 'REAL FACT'], [T_FORK, 'MOVE 3: YOU DECIDE']];
// Script: each block is one voice run; each phrase [story start, caption, (spoken text when it has numbers)]. No "..." mid-phrase in English.
const BLOCKS = [
  { e: 3.45, c: [[.15, 'You bet everything on an old vending machine,'], [2.0, 'and it eats every coin.']] },
  { e: 6.4, c: [[4.05, 'A wins,'], [4.9, 'with 4 votes!', 'with four votes!']] },
  { e: 12.8, c: [[7.7, 'You find it at a yard sale for $120,', 'You find it at a yard sale for a hundred and twenty bucks,'], [9.9, 'plus $60 of snacks to fill it.', 'plus sixty bucks of snacks to fill it.'], [11.6, 'Zero dollars left.']] },
  { e: 20.4, c: [[14.5, "Day one, at your uncle's barbershop."], [16.0, 'A kid puts in a dollar,'], [17.4, 'and the machine eats it.'], [18.8, 'Then the next kid. And the next.']] },
  { e: 25.6, c: [[20.7, 'You open it up,'], [21.6, 'and find the problem:'], [22.7, "somebody's old sock."], [24.0, 'One paperclip later, it works.']] },
  { e: 29.6, c: [[25.9, 'By Friday it sells 200 snacks at $1.50,', 'By Friday it sells two hundred snacks at a dollar fifty,'], [28.0, '$300!', 'three hundred bucks!']] },
  { e: 32.6, c: [[30.7, 'Week two: $300.', 'Week two, three hundred dollars.']] },
  { e: 38.0, c: [[32.9, 'Real fact:'], [33.7, 'it kept selling while you were in class.'], [36.0, "That's called passive income."]] },
  { e: 39.25, c: [[38.3, 'Move three!']] },
  { e: OPT_T[1] - .05, c: [[OPT_T[0] + .05, 'Path A:'], [OPT_T[0] + .7, 'a second machine at the gym.']] },
  { e: OPT_T[2] - .05, c: [[OPT_T[1] + .05, 'Path B:'], [OPT_T[1] + .7, 'bake your own cookies for it.']] },
  { e: OPT_T[3] - .05, c: [[OPT_T[2] + .05, 'Path C:'], [OPT_T[2] + .7, 'move it into your school.']] },
  { e: T_COM - .1, c: [[E + .1, 'A, B, or C?']] },
  { e: T_FIRST - .1, c: [[T_COM, 'Comment your letter.']] },
  { e: T_SUB - .1, c: [[T_FIRST, 'The first voters show up in episode 4.', 'The first voters show up in episode four.']] },
  { e: END - .5, c: [[T_SUB, "Subscribe so you don't miss your next move."]] },
];
// REAL comments from Ep. 2, in the order they arrived. Result: A 4 · B 1 · C 1.
const VOTES = [['@Uranium_muncher28', '…I would say party', K.blue], ['@M2JR-t9e', 'A', K.pink], ['@ManuelMartinez-j8f4p', 'Word number B', K.green], ['@TorimomEikermann', 'A', K.orange], ['@Cartz_plays', 'A', K.purple], ['@omoniyipatterson8511', 'A', '#21c4c4']];

// ----- icons -----
const CANDY_COLS = [K.red, K.green, K.purple, K.blue, K.pink, K.orange, '#21c4c4', K.gold];
function candy(x, y, s, col = K.red, rot = 0) {
  withT(x, y, s, () => {
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 40, 0); ctx.lineTo(sd * 78, -26); ctx.lineTo(sd * 70, 0); ctx.lineTo(sd * 78, 26); ctx.closePath(); fillStroke(col, 5, K.ink); }
    ctx.beginPath(); ctx.ellipse(0, 0, 46, 34, 0, 0, 7); fillStroke(col, 6, K.ink);
    for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(k * 18 - 8, -30); ctx.lineTo(k * 18 + 8, 30); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke(); }
  }, rot);
}
function chips(x, y, s, col = K.orange, rot = 0) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-40, -56); ctx.lineTo(40, -56); ctx.lineTo(46, 56); ctx.lineTo(-46, 56); ctx.closePath(); fillStroke(col, 6, K.ink); for (const yy of [-56, 56]) { ctx.beginPath(); for (let k = 0; k <= 8; k++) ctx.lineTo(-44 + k * 11, yy + (k % 2 ? 6 : -6) * Math.sign(yy)); ctx.lineWidth = 5; ctx.strokeStyle = K.ink; ctx.stroke(); } circle(0, 4, 22, K.gold, 4); }, rot); }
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
function optIcon2(i) { if (i === 0) vendingIcon(); else if (i === 1) friendsIcon(); else partyIcon(); }
function cookie(x, y, r) { circle(x, y, r, '#d9a066', Math.max(4, r * .1)); for (const [dx, dy] of [[-.4, -.3], [.3, -.4], [.1, .1], [-.3, .4], [.45, .3]]) circle(x + dx * r, y + dy * r, r * .12, '#5a3a22', 0); }
function dumbbell(x, y, s) { withT(x, y, s, () => { rr(-60, -8, 120, 16, 6); fillStroke('#a9b1c2', 4, K.ink); for (const sd of [-1, 1]) { rr(sd * 60 - 12, -34, 24, 68, 8); fillStroke('#3a3f4d', 4, K.ink); } }); }
function schoolIcon() {
  ctx.beginPath(); ctx.moveTo(-70, -10); ctx.lineTo(0, -60); ctx.lineTo(70, -10); ctx.closePath(); fillStroke(K.red, 6, K.ink);
  rr(-60, -12, 120, 72, 6); fillStroke('#ffe9c7', 6, K.ink); rr(-14, 20, 28, 40, 4); fillStroke('#8fd3ff', 4, K.ink);
  for (const x of [-46, 24]) { rr(x, 2, 22, 20, 3); fillStroke('#8fd3ff', 4, K.ink); }
  rr(-2, -96, 4, 40, 2); fillStroke(K.ink, 0); ctx.beginPath(); ctx.moveTo(2, -96); ctx.lineTo(34, -86); ctx.lineTo(2, -76); ctx.closePath(); fillStroke(K.gold, 4, K.ink);
}
function optIcon(i) {
  if (i === 0) { withT(-24, 6, .72, vendingIcon); withT(30, -6, .72, vendingIcon); dumbbell(0, 66, .6); }
  if (i === 1) { cookie(-16, 10, 44); cookie(34, -30, 30); }
  if (i === 2) schoolIcon();
}

// ----- board -----
function drawWorld(t) {
  ctx.drawImage(BG.world, WX0, WY0);
  trophyTrails(BR3); trophy(TROPHY[0], TROPHY[1], 1.25, t);
  // episode 2 (done)
  road(Q2, WEEK2); road(WEEK2, F2);
  plusTile(Q2[0], Q2[1], '+$180'); periodTile(WEEK2[0], WEEK2[1], 'WEEK 1', '$180');
  for (const p of [Q2, WEEK2]) check(p[0] + 82, p[1] - 58);
  // new path
  road(A3, Q3, 70); road(Q3, WEEK3, 70); road(WEEK3, F3);
  drawOldFork(F2, BR2, 0, t, XT, 'MOVE 2', optIcon2, D1, 13.4);
  if (t < T_WEEK) qTile(WEEK3[0], WEEK3[1]); else withT(WEEK3[0], WEEK3[1], pop(t, T_WEEK, .35), () => periodTile(0, 0, 'WEEK 2', '$300'));
  stateTile(Q3[0], Q3[1], t, 13.9, 29.8, () => eventTile(K.purple, '#6a40c9', () => withT(0, 0, 1.2, vendingIcon), 'DAY 1'), '+$300');
  for (const [p, tc] of [[Q3, 30.2], [WEEK3, 38.2]]) if (t > tc) check(p[0] + 82, p[1] - 58);
  drawNewFork(F3, BR3, t, 'MOVE 3', optIcon);
  const P = hopPos(HOPS, t, F2);
  pawn(P.pos[0], P.pos[1] - P.lift, 1, P.sq, t < 6.6 ? 'wow' : 'smile', t);
}

// ----- scenes -----
// the old vending machine (base at y = 0). o: { eat: 0..1 coin going in, open: 0..1 door, ok: green light, shake }
function vending(x, y, s, t, o = {}) {
  const sh = o.shake ? o.shake * 6 * Math.sin(t * 50) : 0;
  withT(x + sh, y, s, () => {
    ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(0, 6, 190, 22, 0, 0, 7); ctx.fill();
    rr(-170, -620, 340, 610, 22); fillStroke('#e2483d', 8, K.ink);
    rr(-150, -600, 300, 40, 12); fillStroke('#fff3d6', 5, K.ink); txt('SNACKS', 0, -579, 30, '#e2483d');
    // glass with snacks
    rr(-150, -540, 210, 400, 12); fillStroke('#dff2ff', 6, K.ink);
    for (let r = 0; r < 4; r++) { for (let c = 0; c < 3; c++) { const k = r * 3 + c; if (k % 2) chips(-115 + c * 70, -490 + r * 96, .42, CANDY_COLS[k % 8]); else candy(-115 + c * 70, -484 + r * 96, .5, CANDY_COLS[(k + 3) % 8]); } rr(-146, -446 + r * 96, 202, 8, 3); ctx.fillStyle = '#9aa7b8'; ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(-130, -520); ctx.lineTo(-70, -430); ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineCap = 'round'; ctx.stroke();
    // coin panel
    rr(78, -540, 74, 270, 10); fillStroke('#c9d1de', 6, K.ink);
    rr(102, -516, 26, 52, 6); fillStroke('#1d2b3a', 4, K.ink); rr(110, -508, 10, 36, 3); ctx.fillStyle = '#556'; ctx.fill();
    for (let k = 0; k < 4; k++) { circle(115, -430 + k * 40, 13, '#fff', 4); }
    circle(115, -290, 12, o.ok ? K.green : (Math.floor(t * 4) % 2 ? K.red : '#7a2a2a'), 4);
    // tray
    rr(-150, -120, 300, 80, 10); fillStroke('#1d2b3a', 6, K.ink); rr(-130, -104, 260, 50, 8); ctx.fillStyle = '#2a2f3d'; ctx.fill();
    // dents and rust: it is OLD
    for (const [rx, ry, r] of [[-160, -300, 14], [150, -60, 12], [-60, -40, 10], [140, -600, 11]]) { ctx.beginPath(); ctx.arc(rx, ry, r, 0, 7); ctx.fillStyle = 'rgba(140,70,30,.6)'; ctx.fill(); }
    withT(-120, -640, 1, () => { rr(-56, -22, 112, 44, 10); fillStroke('#fff', 5, K.ink); txt('OLD', 0, 2, 26, K.ink); }, -.12);
    if (o.open) { // the front door swings open: dark inside, coins piled up, door to the left
      const a = o.open;
      rr(-150, -600, 300, 580, 14); fillStroke('#2a2f3d', 6, K.ink);
      for (let k = 0; k < 9; k++) { circle(-110 + (k % 5) * 50 + (k > 4 ? 25 : 0), -60 - (k > 4 ? 34 : 0), 22, K.gold, 4); }
      for (let k = 0; k < 3; k++) { withT(-60 + k * 60, -420 + k * 90, 1, () => { circle(0, 0, 36, '#8a90a0', 5); circle(0, 0, 12, '#c9d1de', 4); }); }
      ctx.beginPath(); ctx.moveTo(-170, -620); ctx.lineTo(-170 - 250 * a, -680 + 20 * (1 - a)); ctx.lineTo(-170 - 250 * a, 50 - 20 * (1 - a)); ctx.lineTo(-170, -10); ctx.closePath(); fillStroke('#c23a30', 8, K.ink);
      ctx.beginPath(); ctx.moveTo(-180 - 60 * a, -560); ctx.lineTo(-180 - 190 * a, -580); ctx.lineTo(-180 - 190 * a, -150); ctx.lineTo(-180 - 60 * a, -140); ctx.closePath(); fillStroke('#dff2ff', 5, K.ink);
    }
  });
}
function coinIn(x0, y0, x1, y1, u, r = 30, label = '$1') { if (u <= 0 || u >= 1) return; withT(lerp(x0, x1, u), lerp(y0, y1, u) - 4 * 160 * u * (1 - u), 1, () => { circle(0, 0, r, K.gold, 5); txt(label, 0, 2, r * .8, '#9a6a0a'); }); }
function barberPole(x, y, s, t) { withT(x, y, s, () => { rr(-30, -40, 60, 26, 8); fillStroke('#c9d1de', 5, K.ink); rr(-22, -300, 44, 260, 10); fillStroke('#fff', 5, K.ink); ctx.save(); rr(-22, -300, 44, 260, 10); ctx.clip(); for (let k = -6; k < 10; k++) { const yy = -300 + k * 40 + (t * 60) % 40; ctx.beginPath(); ctx.moveTo(-30, yy); ctx.lineTo(30, yy - 34); ctx.lineWidth = 12; ctx.strokeStyle = k % 2 ? K.red : K.blue; ctx.stroke(); } ctx.restore(); rr(-30, -326, 60, 26, 8); fillStroke('#c9d1de', 5, K.ink); }); }
function buildBarber() {
  return onCanvas(off(W, H), () => {
    ctx.drawImage(buildRoom('#e3f3ef', 'rgba(80,160,150,.14)'), 0, 0);
    rr(80, 360, 560, 420, 20); fillStroke('#cfeaff', 8, K.ink); ctx.beginPath(); ctx.moveTo(140, 420); ctx.lineTo(260, 560); ctx.lineWidth = 16; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineCap = 'round'; ctx.stroke();
    rr(60, 780, 600, 40, 10); fillStroke('#c98b4f', 6, K.ink);
    withT(330, 1290, 1, () => { rr(-40, -140, 80, 140, 10); fillStroke('#c9d1de', 6, K.ink); rr(-130, -300, 260, 170, 30); fillStroke('#2f3a4d', 7, K.ink); rr(-110, -470, 220, 190, 40); fillStroke('#2f3a4d', 7, K.ink); rr(-160, -230, 50, 30, 10); fillStroke('#c9d1de', 5, K.ink); rr(110, -230, 50, 30, 10); fillStroke('#c9d1de', 5, K.ink); });
    rr(150, 230, 420, 90, 18); fillStroke('#fff', 6, K.ink); txt("UNCLE'S BARBERSHOP", 360, 277, 34, K.ink);
  });
}
function buildYard() {
  return onCanvas(off(W, H), () => {
    ctx.drawImage(buildStreet(), 0, 0);
    ctx.fillStyle = '#7fcf6c'; ctx.fillRect(0, 1180, W, 112); rr(-10, 1170, W + 20, 18, 6); fillStroke('#5cb85a', 5, K.ink);
  });
}
function scTeaser(lt, t) { // HOOK: readable on mute from the very first frame
  ctx.drawImage(BG.barberB, 0, 0); dim(.15);
  vending(650, 1300, .95, t, { shake: Math.max(0, Math.sin(t * 3)) * .4 });
  for (let i = 0; i < 3; i++) { const u = ((t * .9 + i / 3) % 1); coinIn(170 + i * 40, 1200, 760, 840, u * .9 + .05, 30); }
  if (t > 1.0) speech(860, 700, pop(t, 1.0, .25) * (1 + .04 * Math.sin(t * 12)), 'NOM NOM', '#fff', 50, -1);
  const g = ctx.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, 'rgba(10,14,30,.85)'); g.addColorStop(1, 'rgba(10,14,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 760);
  pill(540, 230, 1, 'EP. 3 · THE COMMENTS DECIDE', K.gold, K.ink, 36, -.02);
  withT(540, 380, 1, () => txt('ALL YOUR $180', 0, 0, 110, '#fff', 'center', { stroke: 20, strokeColor: K.ink }), -.03);
  withT(540, 520, 1 + .03 * Math.sin(t * 7), () => txt('IN THIS MACHINE', 0, 0, 96, K.gold, 'center', { stroke: 20, strokeColor: K.ink }), -.03);
  if (t > 2.0) stamp(300, 900, pop(t, 2.0, .3), 'IT EATS COINS!', K.red, -.08, 54);
  vignette(.35);
}
function scBuy(lt, t) { // yard sale: $120 machine + $60 of snacks = $0 left
  ctx.drawImage(BG.yardB, 0, 0); dim(.08);
  withT(140, 1180, 1, () => { rr(-8, -300, 16, 300, 4); fillStroke('#8a5a33', 5, K.ink); rr(-110, -380, 220, 110, 12); fillStroke('#fff', 6, K.ink); txt('YARD', 0, -350, 40, K.red); txt('SALE', 0, -304, 40, K.red); }, -.05);
  vending(560, 1250, .95, t, {});
  if (lt < 2.8) withT(760, 640, pop(lt, .5, .3), () => { ctx.beginPath(); ctx.moveTo(-90, -50); ctx.lineTo(60, -50); ctx.lineTo(100, 0); ctx.lineTo(60, 50); ctx.lineTo(-90, 50); ctx.closePath(); fillStroke(K.gold, 7, K.ink); circle(70, 0, 9, '#fff', 4); txt('$120', -14, 3, 52, K.ink); }, .12);
  const sold = 1.9;
  if (lt > sold && lt < 2.8) stamp(560, 560, pop(lt, sold, .3), 'SOLD!', '#2f9e5a', -.08, 64);
  const sn = 2.7, drop = eOut(seg(lt, sn, sn + .45));
  if (lt > sn && lt < 4.2) withT(330, lerp(-300, 1010, drop), 1, () => { rr(-130, -90, 260, 180, 14); fillStroke('#d9a066', 7, K.ink); for (let k = 0; k < 5; k++) chips(-90 + k * 45, -110, .4, CANDY_COLS[k], (k - 2) * .15); rr(-110, -20, 220, 70, 10); fillStroke('#fff', 5, K.ink); txt('$60 SNACKS', 0, 16, 34, K.ink); });
  const zero = 4.3;
  if (lt > zero) { counterPill(540, 560, pop(lt, zero, .3), 'MONEY LEFT', '$0', K.red); bigNum(540, 760, pop(lt, zero + .2, .3) * (1 + .03 * Math.sin(t * 9)), '$0', K.red, 220); }
  pawnChar(190, 1340, 1.2, { pose: lt > zero ? 'sad' : lt > sold ? 'up' : 'idle', face: lt > zero ? 'wow' : lt > sold ? 'happy' : 'smile', sweat: lt > zero, t, shadow: false, jump: lt > sold && lt < zero ? 20 * Math.abs(Math.sin(t * 8)) : 0 });
  vignette(.32);
}
function sock(x, y, s, rot = 0) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-40, -120); ctx.lineTo(40, -120); ctx.lineTo(40, 20); ctx.quadraticCurveTo(40, 70, 90, 70); ctx.quadraticCurveTo(130, 80, 120, 110); ctx.quadraticCurveTo(110, 136, 60, 132); ctx.lineTo(-10, 128); ctx.quadraticCurveTo(-40, 120, -40, 80); ctx.closePath(); fillStroke('#fff', 7, K.ink); for (const yy of [-100, -70]) { rr(-40, yy, 80, 14, 0); ctx.fillStyle = K.red; ctx.fill(); } circle(30, 100, 10, '#d9a066', 0); }, rot); }
function paperclip(x, y, s, rot = 0) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-10, 40); ctx.lineTo(-10, -40); ctx.arc(4, -40, 14, Math.PI, 0); ctx.lineTo(18, 30); ctx.arc(4, 30, 14, 0, Math.PI); ctx.lineTo(-10, -26); ctx.arc(-1, -26, 9, Math.PI, 0); ctx.lineTo(8, 24); ctx.lineWidth = 9; ctx.strokeStyle = K.ink; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#c9d1de'; ctx.stroke(); }, rot); }
function scShop(lt, t) {
  const cols = ['teal', 'blue', 'green', 'purple', 'orange', 'yellow'];
  if (lt < OPEN) { // day one: every coin gets eaten
    ctx.drawImage(BG.barberB, 0, 0); dim(.08);
    barberPole(1010, 1290, .9, t);
    const nom = [2.0, 4.9, 5.7];
    const shake = nom.some(n => lt > n + .35 && lt < n + .9) ? 1 : 0;
    vending(740, 1300, 1.0, t, { shake });
    for (let i = 0; i < 3; i++) { const u = eOut(seg(lt, .4 + i * 1.6, 1.1 + i * 1.6)); if (u <= 0) continue; const angry = lt > nom[Math.min(i, 2)] + .9; pawnChar(lerp(-120, 330 - i * 120, u), 1335 - i * 10, .85 - i * .05, { c: cols[i], t: t + i, shadow: false, pose: angry ? 'up' : 'idle', face: angry ? 'sad' : 'smile', jump: angry ? 16 * Math.abs(Math.sin(t * 10 + i)) : 0 }); }
    for (let i = 0; i < 3; i++) coinIn(330 - i * 120, 1080, 855, 770, seg(lt, nom[i] - .6, nom[i] + .3), 32);
    if (lt > 3.4) speech(500, 640, pop(lt, 3.4, .25) * (1 + .04 * Math.sin(t * 12)), 'NOM.', '#fff', 60, -1);
    counterPill(540, 520, pop(lt, 2.4, .3), 'COINS EATEN', String(lt > nom[2] + .3 ? 3 : lt > nom[1] + .3 ? 2 : lt > nom[0] + .3 ? 1 : 0), K.red);
    vignette(.32);
    return;
  }
  if (lt < FRI) { // open it up: somebody's old sock. One paperclip later, it works.
    const l2 = lt - OPEN, sk = 2.1, fix = 3.4;
    ctx.drawImage(BG.barberB, 0, 0); dim(.15);
    vending(600, 1300, 1.0, t, { open: eOut(seg(l2, .1, .6)), ok: l2 > fix + .5 });
    if (l2 > sk) { const u = eOut(seg(l2, sk, sk + .4)); sock(lerp(560, 700, u), lerp(1000, 640, u), .9 + .5 * u, lerp(0, -.3, u) + .05 * Math.sin(t * 6)); stamp(320, 560, pop(l2, sk + .4, .3), 'A SOCK?!', K.red, -.1, 60); }
    if (l2 > fix) { paperclip(820, 900, pop(l2, fix, .3) * 1.4, .4); stamp(560, 1010, pop(l2, fix + .5, .3), 'IT WORKS!', '#2f9e5a', .06, 56); }
    pawnChar(170, 1340, 1.15, { pose: l2 > fix + .5 ? 'up' : 'idle', face: l2 > fix + .5 ? 'happy' : 'wow', sweat: l2 > sk && l2 < fix, t, shadow: false, jump: l2 > fix + .5 ? 22 * Math.abs(Math.sin(t * 9)) : 0 });
    vignette(.35); flashCut(lt, OPEN);
    return;
  }
  // Friday: a line all day, 200 snacks sold, $300
  const l3 = lt - FRI, c0 = .4, c1 = 2.0, cash = 2.2;
  ctx.drawImage(BG.barberB, 0, 0); dim(.08);
  vending(800, 1300, .95, t, { ok: true });
  const adv = seg(l3, .2, 2.2) * 6;
  for (let i = 10; i >= 0; i--) { const p = i - adv; if (p < -.6) continue; const x = 600 - p * 95; if (x < -80) continue; ctx.globalAlpha = clamp(1 + p / .6); pawnChar(x, 1335, .8, { c: cols[i % 6], t: t + i, shadow: false, face: p < .5 ? 'happy' : 'smile', pose: i % 3 ? 'idle' : 'up' }); ctx.globalAlpha = 1; }
  for (let i = 0; i < 8; i++) { const u = seg(l3, .3 + i * .22, .7 + i * .22); if (u > 0 && u < 1) withT(lerp(780, 600 - 60 * i % 200, u), lerp(1230, 900, u) - 4 * 120 * u * (1 - u), 1, () => (i % 2 ? chips(0, 0, .45, CANDY_COLS[i]) : candy(0, 0, .55, CANDY_COLS[i]))); }
  withT(900, 470, pop(l3, .1, .3), () => { rr(-100, -90, 200, 180, 18); fillStroke('#fff', 7, K.ink); rr(-100, -90, 200, 56, [18, 18, 0, 0]); fillStroke(K.red, 7, K.ink); txt('FRI', 0, -62, 38, '#fff'); txt('✓', 0, 26, 80, K.green); }, .06);
  if (l3 < cash) { pill(440, 560, pop(l3, .2, .3), 'SNACKS SOLD', '#fff', K.ink, 36, -.02); bigNum(440, 760, pop(l3, .2, .3) * (l3 > c0 && l3 < c1 ? 1 + .04 * Math.sin(t * 30) : 1), String(countAt(l3, c0, c1, 0, 200)), K.gold, 240); }
  else { stamp(500, 560, pop(l3, cash, .3), '200 SOLD!', '#2f9e5a', -.05, 60); bigNum(500, 770, pop(l3, cash, .3) * (1 + .03 * Math.sin(t * 9)), '+$300', K.green, 200); confetti(t, D2 + FRI + cash, 90, 9, [K.green, K.gold, '#fff', K.pink]); }
  vignette(.3); flashCut(lt, FRI);
}
const SCENES = { teaser: scTeaser, buy: scBuy, shop: scShop };
function buildScenes() { BG.barberB = blurred(buildBarber(), 6); BG.yardB = blurred(buildYard(), 6); }

// ----- real fact: passive income -----
function lemonadeIcon(w = 1) {
  withT(0, 0, w, () => {
    rr(-62, -6, 124, 58, 8); fillStroke('#ffe58a', 6, K.ink); txt('LEMONADE', 0, 23, 15, K.ink);
    for (const sx of [-56, 48]) { rr(sx, -70, 8, 66, 3); fillStroke('#c98b4f', 4, K.ink); }
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-64 + k * 32, -84); ctx.lineTo(-32 + k * 32, -84); ctx.lineTo(-32 + k * 32, -64); ctx.arc(-48 + k * 32, -64, 16, 0, Math.PI); ctx.closePath(); fillStroke(k % 2 ? '#fff' : K.gold, 4, K.ink); }
    rr(-20, -46, 30, 40, 6); fillStroke('#fff8b0', 4, K.ink); lemon(36, -22, .5);
  });
}
function factPassive(t) {
  const card = (x, head, hc, iconFn, l1, l2, t0, coins) => {
    const s = pop(t, t0, .3); if (s <= 0) return;
    withT(x, -20, s, () => {
      rr(-180, -170, 360, 330, 24); fillStroke('#fff', 6, K.ink);
      const w = tw(head, 28) + 40; rr(-w / 2, -196, w, 52, 26); fillStroke(hc, 5, K.ink); txt(head, 0, -169, 28, '#fff');
      withT(0, -40, 1.25, iconFn);
      if (coins) for (let i = 0; i < 4; i++) { const u = ((t * .9 + i / 4) % 1); coin2(-110 + i * 70, -110 + u * 160, 16, t * 6 + i); }
      txt(l1, 0, 90, 26, K.ink); txt(l2, 0, 126, 26, hc);
    });
  };
  card(-205, 'YOU SELLING', K.red, () => lemonadeIcon(1), 'only works', 'while you are there', T_FACT + .9, false);
  card(205, 'THE MACHINE', '#2f9e5a', vendingIcon, 'keeps selling', 'while you are in class', T_FACT + 1.7, true);
  if (t > 36.0) { withT(0, 220, pop(t, 36.0), () => txt('PASSIVE INCOME', 0, 0, 74, K.gold, 'center', { stroke: 14, strokeColor: K.ink })); withT(0, 272, pop(t, 36.3), () => txt('money that comes in while you do other things', 0, 0, 26, '#556', 'center', { weight: 800 })); }
}

// ----- overlays on the board -----
function overlays(t) {
  voteResult(t, T_RES - .1, 6.6, { title: 'A WINS!', col: K.blue, score: 'A: 4 VOTES · B: 1 · C: 1 · THE FIRST VOTERS', cards: VOTES });
  periodEnd(t, T_WEEK, T_FACT + .1, 'WEEK 2: $300!', 'FROM $180 TO $300 IN 1 WEEK');
  factPanel(t, T_FACT, T_FORK - .1, 'REAL FACT', 600, () => factPassive(t));
  if (t > T_FORK + .2 && t < OPT_T[0] + .1) burst(540, 600, pop(t, T_FORK + .2) * (1 - seg(t, OPT_T[0] - .2, OPT_T[0] + .1)), -.05, 'MOVE 3!', 90, K.blue, '#fff', 6);
  optionCards(t, BR3, optIcon);
  endScreen(t, E, BR3, EP.end);
}

// ----- thumbnail -----
function drawThumb() {
  const t = 17.0;
  ctx.drawImage(BG.barberB, 0, 0); dim(.1);
  vending(640, 1780, 1.45, t, { shake: .5 });
  coinIn(200, 1500, 820, 1080, .55, 46);
  withT(380, 1150, 1, () => speech(0, 0, 1.3, 'NOM NOM', '#fff', 60, 1), -.06);
  pawnChar(170, 1830, 1.3, { pose: 'sad', face: 'wow', sweat: true, t, shadow: false });
  const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(10,14,30,.9)'); g.addColorStop(1, 'rgba(10,14,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 900);
  pill(540, 150, 1, 'THE COMMENTS DECIDE · EP. 3', K.gold, K.ink, 36);
  bigNum(540, 320, 1, 'MY MACHINE', '#fff', 130);
  bigNum(540, 490, 1, 'ATE EVERY COIN', K.gold, 112);
  withT(540, 700, 1, () => { rr(-330, -70, 660, 140, 70); fillStroke('#1d2b3a', 9, K.gold); txt('$180', -170, 4, 76, '#fff'); txt('→', 0, 0, 74, K.gold); txt('$300', 170, 4, 84, K.green, 'center', { stroke: 12, strokeColor: K.ink }); });
  vignette(.3);
}

// ----- episode SFX (story time; hops, dives, money, options and the end screen come from the engine) -----
const SFX = [
  [0, 'boom', .3], [0, 'popbig', .4], [.4, 'crunch', .25], [1.0, 'crunch', .25], [1.6, 'crunch', .25], [2.0, 'thump', .45], [2.02, 'womp', .3], [2.05, 'popbig', .35],
  [3.85, 'popbig', .45], [3.9, 'tada', .25], ...VOTES.map((_, i) => [4.35 + i * .13, 'pop', .25]), [5.0, 'thump', .4], [5.0, 'crash', .1],
  [7.8, 'pop', .3], [8.2, 'ting', .12], [9.1, 'popbig', .4], [9.15, 'cashreg', .2], [9.4, 'swish', .2],
  [9.9, 'whoosh', .25], [10.25, 'thump', .5], [10.27, 'boing', .15], [11.2, 'swish', .2], [11.5, 'thump', .45], [11.55, 'womp', .3],
  [14.3, 'crowd', .08], [16.0, 'ting', .14], [16.3, 'crunch', .35], [16.5, 'thump', .3], [17.4, 'popbig', .3], [17.45, 'womp', .25],
  [18.6, 'ting', .12], [18.9, 'crunch', .3], [19.4, 'ting', .12], [19.7, 'crunch', .3], [20.0, 'womp', .2],
  [20.7, 'whoosh', .3], [20.9, 'crash', .12], [22.7, 'boing', .25], [22.75, 'popbig', .35], [23.1, 'thump', .3],
  [24.0, 'ting', .2], [24.5, 'tada', .25], [24.55, 'popbig', .3],
  [25.8, 'whoosh', .25], [25.95, 'crowd', .12], ...Array.from({ length: 8 }, (_, i) => [26.1 + i * .22, 'tok', .12]), ...Array.from({ length: 14 }, (_, i) => [26.2 + i * .11, 'pop', .06]), [28.0, 'tada', .25], [28.05, 'cashreg', .2], [28.0, 'applause', .15],
  [30.6, 'popbig', .45], [30.65, 'tada', .3], [30.7, 'applause', .18], [31.3, 'pop', .3],
  [32.8, 'popbig', .4], [33.1, 'ting', .14], [33.7, 'pop', .3], [34.5, 'pop', .3], [35.0, 'swish', .2], [36.0, 'thump', .4], [36.02, 'tada', .2],
  [38.4, 'whoosh', .3], [38.45, 'popbig', .35], [38.5, 'chord', .28],
];
