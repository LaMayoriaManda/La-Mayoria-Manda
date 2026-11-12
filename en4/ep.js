// ===== "Can the comments turn $100 into $1,000,000?" — Majority Rules · Episode 4: the vending machine goes to high school (C won, 8 to 4) =====
// Data + board + scenes only. Everything else lives in ../motor/core.js.
// From this episode on (ESTUDIO_SHORTS.md 9.6): quick vote stamp, zoom punch, HUD line for newcomers, recurring B-plot
// (your little brother, now a high-school freshman), the real fact is the twist, and it ends on the question.
// Keep it teen / general audience (high school, money, business): never "made for kids".
const EP = {
  lang: 'en', id: 'en4', seed: 94, hudFrom: 3.8, punch: .03,
  T: { goal: 'FROM $100 TO $1M', tag: 'EP. 4', vote: 'THE COMMENTS DECIDE', comment: 'COMMENT YOUR LETTER', firstNext: '', sub: '', subd: '' },
  keyw: new Set(['principal', 'bans', 'vending', 'machine', 'selling', 'snacks', 'wins', 'eight', 'four', 'deal', 'school', 'percent', 'lunch', 'brother', 'freshman', 'thirty', 'marketing', 'wednesday', 'dead', 'loudspeaker', 'hallway', 'friday', 'real', 'commission', 'friend', 'arcade', 'football', 'letter']),
  voiceStyle: 'Energetic, charismatic male narrator of a viral YouTube Shorts story series, natural American English, low and grounded voice. Fast, fluent, connected delivery: say each sentence in one smooth breath and never pause in the middle of a phrase. Natural rising and falling intonation like a real YouTuber talking, not robotic. Sound excited on big moments, playful and a little cheeky on the funny lines, real curiosity on questions.',
};

// ----- board (continues Ep. 3) -----
const Q3 = [190, -2140], WEEK3 = [480, -2430], F3 = [540, -2700];
const BR3 = [ // move 3 (voted): C won
  { L: 'A', col: K.blue, p: [230, -2940] }, { L: 'B', col: K.pink, p: [540, -3000] }, { L: 'C', col: K.orange, p: [850, -2940], q: [890, -3180] },
];
const A4 = BR3[2].p, Q4 = BR3[2].q, P4 = [690, -3420], F4 = [540, -3680];
const BR4 = [
  { L: 'A', name: 'HIRE YOUR BEST FRIEND', short: 'FRIEND', col: K.blue, p: [230, -3920], q: [190, -4160], l1: 'Twice the hands,', l2: 'if you stay friends.' },
  { L: 'B', name: 'BUY A USED ARCADE MACHINE', short: 'ARCADE', col: K.pink, p: [540, -3980], q: [540, -4220], l1: 'Gamers pay to play,', l2: 'if it does not break.' },
  { L: 'C', name: 'SELL AT FOOTBALL GAMES', short: 'GAMES', col: K.orange, p: [850, -3920], q: [890, -4160], l1: 'Thousands of fans,', l2: 'if you can carry it all.' },
];
const TROPHY = [540, -5440];
const WX0 = -700, WY0 = -5820, WW = 2500, WH = 4400;
const LAKES = [[1010, -2300, 120, 66, -.3], [70, -2620, 110, 60, .1], [60, -3300, 110, 60, .2], [1040, -3600, 110, 62, -.2], [990, -4560, 120, 66, -.2], [100, -4660, 110, 60, .2]];
const WORLD_PATH = [[Q3, WEEK3], [WEEK3, F3], ...BR3.map(b => [F3, b.p]), [A4, Q4], [Q4, P4], [P4, F4], ...BR4.flatMap(b => [[F4, b.p], [b.p, b.q]])];

// ----- story timeline (story seconds; the narrator re-times it phrase by phrase) -----
const T_RES = 3.95, XT = 4.25;
const HOPS = [[4.9, F3, A4], [10.55, A4, Q4], [19.05, Q4, P4], [33.3, P4, F4]];
const MONEY = [[0, 300], [9.1, 100], [25.4, 640]];
const DELTAS = [[9.1, '-$200', K.red, false], [25.4, '+$540', K.green, false]];
const CAM = [
  [0, 560, -2900, .9], [4.9, 560, -2900, .9], [5.4, 820, -3020, 1], [10.55, 820, -3020, 1], [11.05, 840, -3200, 1], [19.05, 840, -3200, 1],
  [19.55, 700, -3400, 1], [33.3, 700, -3400, 1], [33.9, 540, -3680, .95], [34.6, 540, -3900, .86], [99, 540, -3900, .86],
];
const D1 = 5.5, D2 = 11.1, D3 = 19.6;
const BRO = 1.5, MKT = 5.0, WED = 6.4, FRI = 4.0;   // parts of the lunch scene (D2) and of the loudspeaker scene (D3), local seconds
const DIVES = [
  { p: () => F3, a: -1, b: -.55, c: 3.35, d: 3.8, f: 'teaser' },
  { p: () => A4, a: D1, b: D1 + .45, c: 10.1, d: 10.55, f: 'deal' },
  { p: () => Q4, a: D2, b: D2 + .45, c: 18.6, d: 19.05, f: 'lunch' },
  { p: () => P4, a: D3, b: D3 + .45, c: 26.9, d: 27.35, f: 'loud' },
];
const T_FACT = 27.6, T_FORK = 33.4;
const OPT_T = [34.5, 36.6, 38.9, 41.3];
const E = OPT_T[3], T_COM = E + 1.0;
EP.end = { ask: 'A, B OR C?', tCom: T_COM, tFirst: 999, tSub: 999 };   // no "subscribe" and no "first voters…" in the voice (they go in the pinned comment)
EP.musicDips = [[16.0, 17.3], [21.9, 23.2]];
const END = T_COM + 1.9;
const SECTIONS = [[0, 'THE VOTE'], [D1, 'THE DEAL'], [D2, 'LUNCH BREAK'], [D2 + BRO, 'LITTLE BRO'], [D2 + WED, 'WEDNESDAY'], [D3, 'THE LOUDSPEAKER'], [D3 + FRI, 'FRIDAY'], [T_FACT, 'REAL FACT'], [T_FORK, 'MOVE 4: YOU DECIDE']];
// Script: each block is one voice run; each phrase [story start, caption, (spoken text when it has numbers)]. No "..." mid-phrase in English.
const BLOCKS = [
  { e: 3.4, c: [[.15, 'The principal bans your vending machine,'], [2.0, 'then he starts selling your snacks.']] },
  { e: 5.2, c: [[3.95, 'C wins,'], [4.55, 'eight to four!']] },
  { e: 9.8, c: [[6.1, 'So you make him a deal:'], [7.5, 'the school gets 10% of every sale.', 'the school gets ten percent of every sale.']] },
  { e: 15.9, c: [[11.7, 'Lunch break.'], [12.6, 'Your little brother, the freshman,'], [14.2, 'grabs 30 snacks for his friends.', 'grabs thirty snacks for his friends.']] },
  { e: 17.2, c: [[16.1, 'He calls it marketing.']] },
  { e: 18.5, c: [[17.5, 'By Wednesday, sales are dead.']] },
  { e: 23.4, c: [[20.2, 'Then the principal grabs the loudspeaker:'], [22.0, '"Snacks, main hallway!"']] },
  { e: 26.8, c: [[23.6, 'Friday: 400 snacks at $1.50.', 'Friday: four hundred snacks at a dollar fifty.'], [25.4, '$600, $60 for the school.', 'Six hundred bucks, sixty for the school.']] },
  { e: 33.0, c: [[27.7, 'Real fact:'], [28.5, "give someone a cut of every sale, and they'll help you sell."], [31.4, "That's a commission."]] },
  { e: OPT_T[1] - .05, c: [[OPT_T[0] + .05, 'Path A:'], [OPT_T[0] + .7, 'hire your best friend.']] },
  { e: OPT_T[2] - .05, c: [[OPT_T[1] + .05, 'Path B:'], [OPT_T[1] + .7, 'buy a used arcade machine.']] },
  { e: OPT_T[3] - .05, c: [[OPT_T[2] + .05, 'Path C:'], [OPT_T[2] + .7, 'sell at the Friday football games.']] },
  { e: T_COM - .1, c: [[E + .1, 'A, B, or C?']] },
  { e: END - .4, c: [[T_COM, 'Comment your letter.']] },
];
// REAL first voters from Ep. 3, in the order they arrived (counted Nov 12, held-for-review comments included).
// Result: C 8 · A 4 · B 0 ("a and c" doesn't count). Full list in the description and the pinned comment.
const VOTES = ['@KyraElledge', '@TannerVR3-pk7pe', '@EthanZeledon', '@TorimomEikermann', '@that_asian_dude'];

// ----- icons and props (from Ep. 2 and 3) -----
const CANDY_COLS = [K.red, K.green, K.purple, K.blue, K.pink, K.orange, '#21c4c4', K.gold];
function candy(x, y, s, col = K.red, rot = 0) {
  withT(x, y, s, () => {
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 40, 0); ctx.lineTo(sd * 78, -26); ctx.lineTo(sd * 70, 0); ctx.lineTo(sd * 78, 26); ctx.closePath(); fillStroke(col, 5, K.ink); }
    ctx.beginPath(); ctx.ellipse(0, 0, 46, 34, 0, 0, 7); fillStroke(col, 6, K.ink);
    for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(k * 18 - 8, -30); ctx.lineTo(k * 18 + 8, 30); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke(); }
  }, rot);
}
function chips(x, y, s, col = K.orange, rot = 0) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-40, -56); ctx.lineTo(40, -56); ctx.lineTo(46, 56); ctx.lineTo(-46, 56); ctx.closePath(); fillStroke(col, 6, K.ink); for (const yy of [-56, 56]) { ctx.beginPath(); for (let k = 0; k <= 8; k++) ctx.lineTo(-44 + k * 11, yy + (k % 2 ? 6 : -6) * Math.sign(yy)); ctx.lineWidth = 5; ctx.strokeStyle = K.ink; ctx.stroke(); } circle(0, 4, 22, K.gold, 4); }, rot); }
function snack(x, y, s, i, rot = 0) { if (i % 2) chips(x, y, s * .82, CANDY_COLS[i % 8], rot); else candy(x, y, s, CANDY_COLS[i % 8], rot); }
function vendingIcon() {
  rr(-52, -80, 104, 160, 12); fillStroke(K.blue, 6, K.ink); rr(-40, -66, 60, 104, 6); fillStroke('#e8f3ff', 5, K.ink);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) candy(-24 + c * 28, -48 + r * 32, .22, CANDY_COLS[(r * 2 + c) % 8]);
  rr(28, -50, 16, 40, 4); fillStroke('#1d2b3a', 4, K.ink); rr(-40, 50, 80, 20, 5); fillStroke('#1d2b3a', 4, K.ink);
}
function cookie(x, y, r) { circle(x, y, r, '#d9a066', Math.max(4, r * .1)); for (const [dx, dy] of [[-.4, -.3], [.3, -.4], [.1, .1], [-.3, .4], [.45, .3]]) circle(x + dx * r, y + dy * r, r * .12, '#5a3a22', 0); }
function dumbbell(x, y, s) { withT(x, y, s, () => { rr(-60, -8, 120, 16, 6); fillStroke('#a9b1c2', 4, K.ink); for (const sd of [-1, 1]) { rr(sd * 60 - 12, -34, 24, 68, 8); fillStroke('#3a3f4d', 4, K.ink); } }); }
function schoolIcon() {
  ctx.beginPath(); ctx.moveTo(-70, -10); ctx.lineTo(0, -60); ctx.lineTo(70, -10); ctx.closePath(); fillStroke(K.red, 6, K.ink);
  rr(-60, -12, 120, 72, 6); fillStroke('#ffe9c7', 6, K.ink); rr(-14, 20, 28, 40, 4); fillStroke('#8fd3ff', 4, K.ink);
  for (const x of [-46, 24]) { rr(x, 2, 22, 20, 3); fillStroke('#8fd3ff', 4, K.ink); }
  rr(-2, -96, 4, 40, 2); fillStroke(K.ink, 0); ctx.beginPath(); ctx.moveTo(2, -96); ctx.lineTo(34, -86); ctx.lineTo(2, -76); ctx.closePath(); fillStroke(K.gold, 4, K.ink);
}
function optIcon3(i) { // move 3 (voted)
  if (i === 0) { withT(-24, 6, .72, vendingIcon); withT(30, -6, .72, vendingIcon); dumbbell(0, 66, .6); }
  if (i === 1) { cookie(-16, 10, 44); cookie(34, -30, 30); }
  if (i === 2) schoolIcon();
}
function arcadeIcon() {
  rr(-48, -84, 96, 168, 10); fillStroke(K.purple, 6, K.ink); rr(-36, -70, 72, 56, 6); fillStroke('#1d2b3a', 5, K.ink);
  for (let k = 0; k < 3; k++) rr(-26 + k * 20, -54 + (k % 2) * 14, 12, 12, 2), ctx.fillStyle = ['#5ff0ff', K.gold, K.pink][k], ctx.fill();
  rr(-44, -4, 88, 26, 6); fillStroke('#3a3f4d', 5, K.ink); rr(-24, -16, 6, 16, 3); fillStroke('#a9b1c2', 3, K.ink); circle(-21, -18, 7, K.red, 3); circle(14, 9, 6, K.gold, 3); circle(28, 9, 6, K.green, 3);
}
function footballIcon() { // american football + stadium light
  withT(0, 10, 1, () => { ctx.beginPath(); ctx.ellipse(0, 0, 62, 36, -.35, 0, 7); fillStroke('#a0522d', 6, K.ink); ctx.save(); ctx.rotate(-.35); ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(22, 0); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke(); for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(k * 9, -8); ctx.lineTo(k * 9, 8); ctx.stroke(); } ctx.restore(); });
  withT(40, -50, .5, () => snack(0, 0, 1, 1));
}
function optIcon(i) { // move 4
  if (i === 0) { withT(-30, 64, .52, () => pawnChar(0, 0, 1, { c: 'you', pose: 'up', face: 'happy', shadow: false })); withT(34, 64, .52, () => pawnChar(0, 0, 1, { c: 'green', pose: 'up', face: 'happy', shadow: false })); heart(2, -92, 18, K.pink); }
  if (i === 1) arcadeIcon();
  if (i === 2) footballIcon();
}

// ----- characters -----
// the principal: blue pawn, glasses and a tie
function principal(x, y, s, t, o = {}) {
  pawnChar(x, y, s, { c: 'blue', t, shadow: false, ...o });
  withT(x, y - (o.jump || 0), s, () => {
    ctx.beginPath(); ctx.moveTo(0, -112); ctx.lineTo(-12, -100); ctx.lineTo(0, -40); ctx.lineTo(12, -100); ctx.closePath(); fillStroke(K.red, 4, K.ink);
    for (const ex of [-16, 16]) { ctx.beginPath(); ctx.arc(ex, -158, 15, 0, 7); ctx.lineWidth = 5; ctx.strokeStyle = K.ink; ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-2, -160); ctx.lineTo(2, -160); ctx.lineWidth = 5; ctx.stroke();
  });
  if (o.label !== false) pill(x, y - (o.jump || 0) - 262 * s, o.labelS !== undefined ? o.labelS : 1, 'PRINCIPAL', '#fff', K.blue, 24);
}
// your little brother (Ep. 2): yellow, backwards cap; now a high-school freshman
function brother(x, y, s, t, o = {}) {
  pawnChar(x, y, s, { c: 'yellow', t, shadow: false, ...o });
  const yy = y - (o.jump || 0);
  withT(x, yy, s, () => { ctx.beginPath(); ctx.arc(0, -196, 44, Math.PI * 1.08, Math.PI * 1.92); ctx.closePath(); fillStroke(K.blue, 6, K.ink); rr(-84, -206, 52, 14, 7); fillStroke(K.blue, 5, K.ink); });   // backwards cap, sitting on the head
  if (o.shades) withT(x, yy, s, () => { rr(-34, -170, 30, 22, 8); fillStroke(K.ink, 0); rr(4, -170, 30, 22, 8); fillStroke(K.ink, 0); rr(-6, -164, 12, 5, 2); ctx.fillStyle = K.ink; ctx.fill(); });
  if (o.label !== false) pill(x, yy - 290 * s, o.labelS !== undefined ? o.labelS : 1, 'LITTLE BRO · FRESHMAN', '#fff', '#c9961a', 22);
}

// ----- scenes -----
// the vending machine (from Ep. 3, repaired: green light). o: { tape: 0..1 "BANNED" tape, shake }
function vending(x, y, s, t, o = {}) {
  const sh = o.shake ? o.shake * 6 * Math.sin(t * 50) : 0;
  withT(x + sh, y, s, () => {
    ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(0, 6, 190, 22, 0, 0, 7); ctx.fill();
    rr(-170, -620, 340, 610, 22); fillStroke('#e2483d', 8, K.ink);
    rr(-150, -600, 300, 40, 12); fillStroke('#fff3d6', 5, K.ink); txt('SNACKS', 0, -579, 30, '#e2483d');
    rr(-150, -540, 210, 400, 12); fillStroke('#dff2ff', 6, K.ink);
    const n = o.empty ? 0 : 12;
    for (let r = 0; r < 4; r++) { for (let c = 0; c < 3; c++) { const k = r * 3 + c; if (k >= n) continue; if (k % 2) chips(-115 + c * 70, -490 + r * 96, .42, CANDY_COLS[k % 8]); else candy(-115 + c * 70, -484 + r * 96, .5, CANDY_COLS[(k + 3) % 8]); } rr(-146, -446 + r * 96, 202, 8, 3); ctx.fillStyle = '#9aa7b8'; ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(-130, -520); ctx.lineTo(-70, -430); ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineCap = 'round'; ctx.stroke();
    rr(78, -540, 74, 270, 10); fillStroke('#c9d1de', 6, K.ink);
    rr(102, -516, 26, 52, 6); fillStroke('#1d2b3a', 4, K.ink); rr(110, -508, 10, 36, 3); ctx.fillStyle = '#556'; ctx.fill();
    for (let k = 0; k < 4; k++) circle(115, -430 + k * 40, 13, '#fff', 4);
    circle(115, -290, 12, K.green, 4);
    rr(-150, -120, 300, 80, 10); fillStroke('#1d2b3a', 6, K.ink); rr(-130, -104, 260, 50, 8); ctx.fillStyle = '#2a2f3d'; ctx.fill();
    for (const [rx, ry, r] of [[-160, -300, 14], [150, -60, 12], [-60, -40, 10]]) { ctx.beginPath(); ctx.arc(rx, ry, r, 0, 7); ctx.fillStyle = 'rgba(140,70,30,.6)'; ctx.fill(); }
    if (o.tape) { const a = o.tape; for (const [y0, rot] of [[-420, -.32], [-260, .3]]) withT(0, y0, 1, () => { ctx.beginPath(); ctx.rect(-220 * a, -26, 440 * a, 52); ctx.fillStyle = K.gold; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.save(); ctx.clip(); for (let k = -6; k < 6; k++) txt('BANNED', k * 170, 2, 30, K.ink); ctx.restore(); }, rot); }
  });
}
function buildOffice() { // the principal's office
  return onCanvas(off(W, H), () => {
    ctx.drawImage(buildRoom('#e8f0d8', 'rgba(110,150,80,.12)'), 0, 0);
    rr(620, 360, 380, 300, 16); fillStroke('#bfe6ff', 8, K.ink); ctx.beginPath(); ctx.moveTo(680, 420); ctx.lineTo(780, 540); ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineCap = 'round'; ctx.stroke();
    rr(110, 380, 300, 220, 14); fillStroke('#fff', 7, K.ink); rr(130, 400, 260, 150, 6); fillStroke('#cfe6ff', 4, K.ink); txt('HIGH SCHOOL', 260, 576, 26, K.ink); withT(260, 480, .9, schoolIcon);
  });
}
function buildSchool() { // hallway with lockers (same school as Ep. 2)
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
function pieDeal(x, y, s, t, k) { // 90% you / 10% school
  if (s <= 0) return;
  withT(x, y, s, () => {
    circle(0, 0, 150, K.pink, 8);
    const a0 = -Math.PI / 2, a1 = a0 + Math.PI * 2 * .1 * k, out = 22;
    ctx.beginPath(); ctx.moveTo(Math.cos(a0 + .31) * out, Math.sin(a0 + .31) * out); ctx.arc(Math.cos(a0 + .31) * out, Math.sin(a0 + .31) * out, 150, a0, a1); ctx.closePath(); fillStroke(K.blue, 8, K.ink);
    txt('90%', -20, 40, 64, '#fff', 'center', { stroke: 12, strokeColor: K.ink }); txt('YOU', -20, 92, 30, '#fff', 'center', { stroke: 8, strokeColor: K.ink });
    if (k > .5) { txt('10%', 120, -170, 44, K.blue, 'center', { stroke: 10, strokeColor: '#fff' }); txt('SCHOOL', 120, -130, 24, K.blue, 'center', { stroke: 7, strokeColor: '#fff' }); }
  });
}
function scTeaser(lt, t) { // HOOK: readable on mute — the principal bans your machine… then sells your snacks
  const FLIP = 2.0;
  ctx.drawImage(BG.schoolB, 0, 0); dim(.15);
  vending(700, 1230, .95, t, { tape: eOut(seg(t, -.4, .3)) });
  const flip = t > FLIP;
  principal(330, 1240, 1.45, t, { pose: flip ? 'give' : 'idle', face: flip ? 'happy' : 'sad', jump: flip ? 14 * Math.abs(Math.sin(t * 9)) : 0, label: false });
  if (!flip) withT(330, 820, 1, () => { rr(-130, -60, 260, 120, 16); fillStroke('#fff', 7, K.ink); txt('NO!', 0, 4, 76, K.red); }, -.06);
  else withT(330, 820, pop(t, FLIP, .3), () => { rr(-170, -60, 340, 120, 16); fillStroke(K.green, 7, K.ink); txt('BUY HERE →', 0, 4, 46, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); }, .06);
  const g = ctx.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, 'rgba(10,14,30,.85)'); g.addColorStop(1, 'rgba(10,14,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 760);
  pill(540, 230, 1, 'EP. 4 · YOUR HIGH SCHOOL', K.gold, K.ink, 36, -.02);
  withT(540, 385, 1, () => txt('BANNED', 0, 0, 128, K.red, 'center', { stroke: 22, strokeColor: K.ink }), -.03);
  withT(540, 525, 1 + .03 * Math.sin(t * 7), () => txt('BY THE PRINCIPAL', 0, 0, 92, '#fff', 'center', { stroke: 20, strokeColor: K.ink }), -.03);
  if (flip) stamp(700, 660, pop(t, FLIP + .25, .3), 'WAIT, WHAT?!', K.purple, .07, 56);
  vignette(.35);
}
function scDeal(lt, t) { // the deal: 10% of every sale goes to the school (and you restock: -$200)
  const PIE = 1.9, SHAKE = 3.0, BOX = 3.6;
  ctx.drawImage(BG.officeB, 0, 0); dim(.08);
  principal(780, 1200, 1.3, t, { pose: lt > SHAKE ? 'give' : 'hold', face: lt > SHAKE ? 'happy' : 'smile', labelS: pop(lt, .3) });
  pawnChar(290, 1210, 1.35, { pose: lt > SHAKE ? 'give' : 'hold', face: 'happy', t, shadow: false });
  desk('#9a6b45', '#7d5434');
  if (lt > .6 && lt < PIE + .2) withT(540, 740, pop(lt, .6, .3), () => { rr(-150, -190, 300, 380, 12); fillStroke('#fff', 7, K.ink); txt('DEAL', 0, -140, 46, K.ink); for (let k = 0; k < 4; k++) { rr(-110, -80 + k * 46, 220 - (k % 2) * 60, 12, 6); ctx.fillStyle = '#c9d1de'; ctx.fill(); } txt('10%', 0, 140, 56, K.blue); }, -.05);
  if (lt > PIE) pieDeal(540, 720, pop(lt, PIE, .35) * .95, t, eOut(seg(lt, PIE + .2, PIE + .8)));
  if (lt > SHAKE) stamp(540, 960, pop(lt, SHAKE, .25), 'DEAL!', '#2f9e5a', -.06, 64);
  if (lt > BOX) { const u = eOut(seg(lt, BOX, BOX + .4)); withT(900, lerp(-200, 560, u), 1, () => { rr(-90, -60, 180, 120, 12); fillStroke('#d9a066', 6, K.ink); for (let k = 0; k < 4; k++) snack(-60 + k * 40, -66, .32, k, (k - 1.5) * .2); txt('RESTOCK', 0, 2, 28, K.ink); rr(-60, 66, 120, 44, 12); fillStroke(K.red, 5, K.ink); txt('-$200', 0, 89, 28, '#fff'); }, .08); }
  vignette(.3);
}
function scLunch(lt, t) { // lunch line · your little brother grabs 30 snacks ("marketing") · Wednesday: dead
  const cols = ['blue', 'green', 'purple', 'teal', 'orange', 'blue', 'green', 'purple'];
  if (lt < WED) {
    ctx.drawImage(BG.schoolB, 0, 0); dim(.08);
    vending(780, 1300, .9, t, { shake: lt > BRO + 1.6 && lt < BRO + 2.6 ? .6 : 0 });
    // the line
    const adv = seg(lt, .2, 1.4);
    for (let i = 6; i >= 0; i--) { const x = lerp(-150 - i * 90, 560 - i * 92, eOut(adv)); pawnChar(x, 1330 - (i % 2) * 10, .78, { c: cols[i], t: t + i, shadow: false, face: lt > BRO + 1.6 && lt < MKT ? 'wow' : 'smile', pose: i % 3 ? 'idle' : 'up' }); }
    if (lt < BRO) withT(540, 650, pop(lt, .3, .3), () => { rr(-190, -70, 380, 140, 20); fillStroke(K.gold, 7, K.ink); txt('LUNCH', 0, -14, 64, K.ink); txt('12:00', 0, 40, 32, K.ink); }, -.04);
    // little brother cuts the line and grabs 30 snacks
    if (lt > BRO) {
      const l2 = lt - BRO, in_ = eOut(seg(l2, 0, .5)), grab = seg(l2, 1.6, 2.6), mk = lt > MKT;
      const bx = mk ? 560 : lerp(1200, 620, in_);
      brother(bx, 1190, 1.4, t, { pose: grab > 0 ? 'hold' : 'idle', face: 'happy', shades: mk, jump: mk ? 18 * Math.abs(Math.sin(t * 8)) : 0, labelS: mk ? 0 : pop(l2, .3) });
      for (let i = 0; i < 10; i++) { const u = seg(l2, 1.6 + i * .09, 2.0 + i * .09); if (u > 0) snack(lerp(740, bx - 40 + (i % 5) * 20, eOut(u)), lerp(950, 1075 - Math.floor(i / 5) * 40, eOut(u)) - 4 * 120 * u * (1 - u), .42, i, i); }
      if (l2 > 1.8) counterPill(540, 560, pop(l2, 1.8, .3), 'SNACKS GONE', String(countAt(l2, 1.9, 2.8, 0, 30)), K.red);
      if (mk) speech(560, 700, pop(lt, MKT, .25) * (1 + .04 * Math.sin(t * 12)), "IT'S MARKETING!", '#fff', 52, -1);
    }
    vignette(.3);
    return;
  }
  // Wednesday: sales are dead
  const l3 = lt - WED;
  ctx.drawImage(BG.schoolB, 0, 0); dim(.25);
  vending(780, 1300, .9, t, {});
  tumbleweed(lerp(-120, 1200, seg(l3, 0, 2.2)), 1250 - 30 * Math.abs(Math.sin(l3 * 7)), 70, l3 * 8);
  withT(300, 640, pop(l3, .1, .3), () => { rr(-110, -100, 220, 200, 18); fillStroke('#fff', 7, K.ink); rr(-110, -100, 220, 60, [18, 18, 0, 0]); fillStroke(K.red, 7, K.ink); txt('WED', 0, -69, 34, '#fff'); txt('0', 0, 30, 92, K.red); txt('SALES', 0, 82, 22, '#556'); }, -.06);
  pawnChar(170, 1340, 1.15, { pose: 'sad', face: 'sad', t, shadow: false });
  vignette(.4); flashCut(lt, WED);
}
function loudspeaker(x, y, s, on, t) { // horn speaker on the wall
  withT(x, y, s, () => {
    rr(-14, -20, 28, 60, 6); fillStroke('#8a90a0', 5, K.ink);
    ctx.beginPath(); ctx.moveTo(-20, -40); ctx.lineTo(-110, -110); ctx.lineTo(-110, 50); ctx.lineTo(-20, 0); ctx.closePath(); fillStroke('#c9d1de', 6, K.ink);
    if (on) for (let k = 0; k < 3; k++) { const r = 60 + k * 40 + ((t * 120) % 40); ctx.beginPath(); ctx.arc(-110, -30, r, Math.PI * .75, Math.PI * 1.25); ctx.lineWidth = 8; ctx.strokeStyle = `rgba(255,255,255,${.9 - k * .25})`; ctx.stroke(); }
  });
}
function scLoud(lt, t) { // the principal on the loudspeaker · Friday: 400 snacks, $600, $60 for the school
  if (lt < FRI) {
    const MIC = .6, SAY = 2.4;
    ctx.drawImage(BG.officeB, 0, 0); dim(.08);
    loudspeaker(980, 520, 1.1, lt > SAY, t);
    withT(600, 1270, 1, () => { rr(-8, -330, 16, 330, 4); fillStroke('#3a3f4d', 4, K.ink); rr(-50, -12, 100, 16, 6); fillStroke('#3a3f4d', 4, K.ink); rr(-22, -390, 44, 70, 20); fillStroke('#556', 5, K.ink); });
    principal(430, 1270, 1.6, t, { pose: lt > SAY ? 'up' : 'give', face: lt > SAY ? 'happy' : 'smile', jump: lt > SAY ? 16 * Math.abs(Math.sin(t * 9)) : 0, labelS: pop(lt, MIC) });
    if (lt > SAY) { withT(540, 660, pop(lt, SAY, .3) * (1 + .03 * Math.sin(t * 10)), () => { rr(-300, -90, 600, 180, 40); fillStroke('#fff', 8, K.ink); ctx.beginPath(); ctx.moveTo(-60, 86); ctx.lineTo(-110, 160); ctx.lineTo(10, 86); fillStroke('#fff', 8, K.ink); rr(-90, 76, 120, 16, 0); ctx.fillStyle = '#fff'; ctx.fill(); txt('SNACKS,', 0, -30, 64, K.ink); txt('MAIN HALLWAY!', 0, 40, 56, K.red); }, -.03); }
    vignette(.3);
    return;
  }
  // Friday: a line down the hallway, 400 snacks, $600 ($60 to the school)
  const l3 = lt - FRI, c0 = .2, c1 = 1.6, cash = 1.8;
  ctx.drawImage(BG.schoolB, 0, 0); dim(.08);
  vending(820, 1300, .9, t, {});
  const cols = ['blue', 'green', 'purple', 'teal', 'orange', 'yellow'], adv = seg(l3, .1, 1.9) * 6;
  for (let i = 10; i >= 0; i--) { const p = i - adv; if (p < -.6) continue; const x = 610 - p * 95; if (x < -80) continue; ctx.globalAlpha = clamp(1 + p / .6); pawnChar(x, 1335, .78, { c: cols[i % 6], t: t + i, shadow: false, face: p < .5 ? 'happy' : 'smile', pose: i % 3 ? 'idle' : 'up' }); ctx.globalAlpha = 1; }
  for (let i = 0; i < 8; i++) { const u = seg(l3, .2 + i * .2, .6 + i * .2); if (u > 0 && u < 1) snack(lerp(800, 600 - 60 * i % 200, u), lerp(1230, 900, u) - 4 * 120 * u * (1 - u), .5, i); }
  withT(900, 470, pop(l3, .1, .3), () => { rr(-100, -90, 200, 180, 18); fillStroke('#fff', 7, K.ink); rr(-100, -90, 200, 56, [18, 18, 0, 0]); fillStroke(K.red, 7, K.ink); txt('FRI', 0, -62, 38, '#fff'); txt('✓', 0, 26, 80, K.green); }, .06);
  if (l3 < cash) { pill(430, 560, pop(l3, .1, .3), 'SNACKS SOLD', '#fff', K.ink, 36, -.02); bigNum(430, 760, pop(l3, .1, .3) * (l3 > c0 && l3 < c1 ? 1 + .04 * Math.sin(t * 30) : 1), String(countAt(l3, c0, c1, 0, 400)), K.gold, 240); }
  else { bigNum(500, 640, pop(l3, cash, .3) * (1 + .03 * Math.sin(t * 9)), '$600', K.green, 200); withT(500, 820, pop(l3, cash + .5, .3), () => { rr(-330, -48, 660, 96, 48); fillStroke('#1d2b3a', 6, K.gold); txt('SCHOOL $60', -160, 2, 40, '#8fc1ff'); txt('YOU $540', 165, 2, 44, K.green); }); confetti(t, D3 + FRI + cash, 90, 9, [K.green, K.gold, '#fff', K.blue]); }
  vignette(.3); flashCut(lt, FRI);
}
const SCENES = { teaser: scTeaser, deal: scDeal, lunch: scLunch, loud: scLoud };
function buildScenes() { BG.schoolB = blurred(buildSchool(), 6); BG.officeB = blurred(buildOffice(), 6); }

// ----- real fact: commission -----
function factCommission(t) {
  const card = (x, head, hc, l1, l2, t0, fn) => {
    const s = pop(t, t0, .3); if (s <= 0) return;
    withT(x, -20, s, () => {
      rr(-180, -170, 360, 330, 24); fillStroke('#fff', 6, K.ink);
      const w = tw(head, 28) + 40; rr(-w / 2, -196, w, 52, 26); fillStroke(hc, 5, K.ink); txt(head, 0, -169, 28, '#fff');
      fn();
      txt(l1, 0, 90, 26, K.ink); txt(l2, 0, 126, 26, hc);
    });
  };
  card(-205, 'FIXED RENT', '#8a90a0', 'they get paid', 'even if you sell 0', T_FACT + .9, () => withT(0, 50, .62, () => principal(0, 0, 1, t, { pose: 'idle', face: 'sad', label: false })));
  card(205, '10% OF EVERY SALE', '#2f9e5a', 'they only get paid', 'when you sell', T_FACT + 1.7, () => { withT(0, 50, .62, () => principal(0, 0, 1, t, { pose: 'up', face: 'happy', label: false, jump: 14 * Math.abs(Math.sin(t * 8)) })); for (let i = 0; i < 3; i++) { const u = ((t * .9 + i / 3) % 1); coin2(-110 + i * 110, -120 + u * 120, 16, t * 6 + i); } });
  if (t > 31.4) { withT(0, 220, pop(t, 31.4), () => txt('COMMISSION', 0, 0, 78, K.gold, 'center', { stroke: 14, strokeColor: K.ink })); withT(0, 272, pop(t, 31.7), () => txt('a cut of each sale: you win, they win', 0, 0, 26, '#556', 'center', { weight: 800 })); }
}

// ----- board -----
function drawWorld(t) {
  ctx.drawImage(BG.world, WX0, WY0);
  trophyTrails(BR4); trophy(TROPHY[0], TROPHY[1], 1.25, t);
  // episode 3 (done)
  road(Q3, WEEK3); road(WEEK3, F3);
  plusTile(Q3[0], Q3[1], '+$300'); periodTile(WEEK3[0], WEEK3[1], 'WEEK 2', '$300');
  for (const p of [Q3, WEEK3]) check(p[0] + 82, p[1] - 58);
  // new path
  road(A4, Q4, 70); road(Q4, P4, 70); road(P4, F4);
  drawOldFork(F3, BR3, 2, t, XT, 'MOVE 3', optIcon3, D1, 10.55);
  stateTile(Q4[0], Q4[1], t, 11.05, 18.6, () => eventTile(K.gold, '#c9961a', () => withT(0, 0, .9, () => brother(0, 60, .7, t, { label: false })), 'LUNCH'), 'WED: $0', false);
  stateTile(P4[0], P4[1], t, 19.55, 26.9, () => eventTile(K.blue, '#2c63c9', () => loudspeaker(40, 0, .7, true, t), 'FRIDAY'), '+$540');
  for (const [p, tc] of [[Q4, 19.05], [P4, 33.3]]) if (t > tc) check(p[0] + 82, p[1] - 58);
  drawNewFork(F4, BR4, t, 'MOVE 4', optIcon);
  const P = hopPos(HOPS, t, F3);
  pawn(P.pos[0], P.pos[1] - P.lift, 1, P.sq, t < 4.9 ? 'wow' : 'smile', t);
}

// ----- overlays on the board -----
function overlays(t) {
  voteStamp(t, T_RES - .2, T_RES + 1.25, { title: 'C WINS!', col: K.orange, score: '8 VOTES TO 4', handles: VOTES });
  factPanel(t, T_FACT, T_FORK - .1, 'REAL FACT', 600, () => factCommission(t));
  if (t > T_FORK + .2 && t < OPT_T[0] + .1) burst(540, 600, pop(t, T_FORK + .2) * (1 - seg(t, OPT_T[0] - .2, OPT_T[0] + .1)), -.05, 'MOVE 4!', 90, K.blue, '#fff', 6);
  optionCards(t, BR4, optIcon);
  endScreen(t, E, BR4, EP.end);
}

// ----- thumbnail -----
function drawThumb() {
  const t = 22.5;
  ctx.drawImage(BG.schoolB, 0, 0); dim(.1);
  vending(760, 1780, 1.35, t, {});
  principal(330, 1820, 1.7, t, { pose: 'up', face: 'happy', label: false });
  loudspeaker(1000, 1050, 1.3, true, t);
  const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(10,14,30,.9)'); g.addColorStop(1, 'rgba(10,14,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 900);
  pill(540, 150, 1, 'THE COMMENTS DECIDE · EP. 4', K.gold, K.ink, 36);
  bigNum(540, 320, 1, 'THE PRINCIPAL', '#fff', 118);
  bigNum(540, 480, 1, 'SELLS MY SNACKS', K.gold, 104);
  withT(540, 690, 1, () => { rr(-330, -70, 660, 140, 70); fillStroke('#1d2b3a', 9, K.gold); txt('$300', -170, 4, 76, '#fff'); txt('→', 0, 0, 74, K.gold); txt('$640', 170, 4, 84, K.green, 'center', { stroke: 12, strokeColor: K.ink }); });
  vignette(.3);
}

// ----- episode SFX (story time; hops, dives, money, options and the end screen come from the engine) -----
const SFX = [
  [0, 'boom', .3], [0, 'swish', .25], [.15, 'thump', .3], [.3, 'thump', .3], [2.0, 'whoosh', .3], [2.05, 'boing', .3], [2.25, 'popbig', .4], [2.3, 'tada', .2],
  [3.75, 'popbig', .45], [3.8, 'tada', .25], [3.95, 'swish', .2], [4.25, 'thump', .35], [4.27, 'crash', .1],
  [6.1, 'popbig', .3], [6.3, 'swish', .2], [7.4, 'popbig', .35], [7.7, 'ting', .14], [8.0, 'swish', .2], [8.5, 'thump', .4], [8.52, 'tada', .2], [9.1, 'whoosh', .25], [9.5, 'thump', .4],
  [11.3, 'ting', .2], [11.4, 'crowd', .12], [12.6, 'whoosh', .3], [12.9, 'boing', .2], ...Array.from({ length: 10 }, (_, i) => [14.2 + i * .09, 'pop', .18]), [14.6, 'crunch', .2], [15.1, 'popbig', .3],
  [16.1, 'popbig', .4], [16.15, 'bling', .25], [17.5, 'whoosh', .2], [17.6, 'womp', .3], [17.7, 'cricket2', .25],
  [20.2, 'popbig', .3], [20.4, 'tok', .3], [22.0, 'popbig', .45], [22.05, 'crowd', .2], [22.3, 'chord', .2],
  [23.6, 'whoosh', .25], [23.7, 'crowd', .14], ...Array.from({ length: 8 }, (_, i) => [23.8 + i * .2, 'tok', .12]), ...Array.from({ length: 14 }, (_, i) => [23.8 + i * .1, 'pop', .06]), [25.4, 'tada', .25], [25.4, 'applause', .15],
  [27.6, 'popbig', .4], [27.9, 'ting', .14], [28.5, 'pop', .3], [29.3, 'pop', .3], [29.8, 'swish', .2], [31.4, 'thump', .4], [31.42, 'tada', .2],
  [33.6, 'whoosh', .3], [33.65, 'popbig', .35], [33.7, 'chord', .28],
];
