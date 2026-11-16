// ===== "Can the comments turn $100 into $1,000,000?" — Majority Rules · Episode 5: game night in the rain (C won, 5 to 3) =====
// Data + board + scenes only. Everything else lives in ../motor/core.js.
// From this episode on (ESTUDIO_SHORTS.md 11.4, 12.8 and 13.4): big HUD with the season countdown (26 LEFT), vote result as bars,
// drawn end options, 3 scenes instead of 4, the voice keeps going through transitions (EP.tf / EP.gf), an open question in the middle,
// a dry question-and-answer joke, and one REAL comment shown big (test 12.6.4, "star comment": @itsjustme_cons asked for drinks).
// B-plot: your little brother (freshman). His usual mischief saves the night this time (13.1). Teen / general audience: never "made for kids".
const EP = {
  lang: 'en', id: 'en5', seed: 95, hudFrom: 3.8, punch: .03, hud2: true, left: 26, tf: 1.0, gf: .55,
  T: { goal: 'FROM $100 TO $1M', tag: 'EP. 5', vote: 'THE COMMENTS DECIDE', comment: 'COMMENT YOUR LETTER', firstNext: '', sub: '', subd: '', left: 'LEFT' },
  keyw: new Set(['rain', 'ruins', 'game', 'sell', 'wins', 'five', 'three', 'friday', 'town', 'stadium', 'drinks', 'kickoff', 'thunder', 'soda', 'storm', 'nobody', 'brother', 'bro', 'never', 'steals', 'cocoa', 'halftime', 'cups', 'real', 'weather', 'hurricanes', 'walmart', 'seven', 'strawberry', 'episodes', 'left', 'food', 'cart', 'sneakers', 'letter']),
  voiceStyle: 'Energetic, charismatic male narrator of a viral YouTube Shorts story series, natural American English, low and grounded voice. Fast, fluent, connected delivery: say each sentence in one smooth breath and never pause in the middle of a phrase. Natural rising and falling intonation like a real YouTuber talking, not robotic. Sound excited on big moments, playful and a little cheeky on the funny lines, real curiosity on questions.',
};

// ----- board (continues Ep. 4) -----
const Q4 = [890, -3180], P4 = [690, -3420], F4 = [540, -3680];
const BR4 = [ // move 4 (voted): C won
  { L: 'A', col: K.blue, p: [230, -3920] }, { L: 'B', col: K.pink, p: [540, -3980] }, { L: 'C', col: K.orange, p: [850, -3920], q: [890, -4160] },
];
const A5 = BR4[2].p, Q5 = BR4[2].q, P5 = [560, -4420], F5 = [540, -4680];
const BR5 = [
  { L: 'A', name: 'BUY A USED FOOD CART', short: 'FOOD CART', col: K.blue, p: [230, -4920], q: [190, -5160], l1: 'Sell at every game,', l2: 'if the old cart survives.' },
  { L: 'B', name: 'HIRE YOUR LITTLE BROTHER', short: 'HIRE BRO', col: K.pink, p: [540, -4980], q: [540, -5220], l1: 'Cheap and full of ideas,', l2: 'but he eats the inventory.' },
  { L: 'C', name: 'FLIP SNEAKERS ONLINE', short: 'SNEAKERS', col: K.orange, p: [850, -4920], q: [890, -5160], l1: 'Buy rare pairs, sell higher,', l2: 'if the hype lasts.' },
];
const TROPHY = [540, -6440];
const WX0 = -700, WY0 = -6820, WW = 2500, WH = 4400;
const LAKES = [[1040, -3600, 110, 62, -.2], [60, -3300, 110, 60, .2], [1000, -4560, 120, 66, -.2], [100, -4660, 110, 60, .2], [1030, -5600, 120, 66, -.1], [80, -5700, 110, 60, .2]];
const WORLD_PATH = [[Q4, P4], [P4, F4], ...BR4.map(b => [F4, b.p]), [A5, Q5], [Q5, P5], [P5, F5], ...BR5.flatMap(b => [[F5, b.p], [b.p, b.q]])];

// ----- story timeline (story seconds; the narrator re-times it phrase by phrase) -----
const T_RES = 3.95, XT = 4.25;
const HOPS = [[4.9, F4, A5], [11.95, A5, Q5], [19.15, Q5, P5], [33.4, P5, F5]];
const MONEY = [[0, 640], [7.7, 500], [24.3, 1250]];
const DELTAS = [[7.7, '-$140', K.red, false], [24.3, '+$750', K.green, false]];
const CAM = [
  [0, 560, -3800, .9], [4.9, 560, -3800, .9], [5.4, 820, -3960, 1], [11.95, 820, -3960, 1], [12.45, 840, -4170, 1], [19.15, 840, -4170, 1],
  [19.65, 600, -4420, 1], [33.4, 600, -4420, 1], [34.0, 540, -4680, .95], [34.7, 540, -4900, .86], [99, 540, -4900, .86],
];
const D1 = 5.5, D2 = 12.5, D3 = 19.7;              // each scene's first phrase starts with its dive
const LOAD = 2.1, SAID = 4.1;                       // parts of the game scene (local seconds)
const SODA = 1.6, BRO = 3.7, UHOH = 5.4;            // parts of the storm scene
const PRICE = 2.4, HALF = 3.6;                      // parts of the cocoa scene
const DIVES = [
  { p: () => F4, a: -1, b: -.55, c: 3.35, d: 3.8, f: 'teaser' },
  { p: () => A5, a: D1, b: D1 + .45, c: 11.5, d: 11.95, f: 'game' },
  { p: () => Q5, a: D2, b: D2 + .45, c: 18.7, d: 19.15, f: 'storm' },
  { p: () => P5, a: D3, b: D3 + .45, c: 26.2, d: 26.65, f: 'cocoa' },
];
const T_FACT = 26.85, T_LEFT = 33.5, T_FORK = 36.0;
const OPT_T = [36.9, 38.9, 40.9, 43.0];
const E = OPT_T[3], T_COM = E + 1.0;
EP.end = { ask: 'A, B OR C?', tCom: T_COM, tFirst: 999, tSub: 999, icons: i => optIcon(i) };   // no "subscribe" / "first voters…" in the voice; drawn options
EP.musicDips = [[17.6, 18.7], [13.2, 14.0]];
const END = T_COM + 1.9;
const SECTIONS = [[0, 'THE VOTE'], [D1, 'GAME NIGHT'], [D2, 'THE STORM'], [D2 + BRO, 'LITTLE BRO'], [D3, 'HOT COCOA'], [T_FACT, 'REAL FACT'], [T_FORK, 'MOVE 5: YOU DECIDE']];
// Script: each block is one voice run; each phrase [story start, caption, (spoken text when it has numbers)]. No "..." mid-phrase in English.
const BLOCKS = [
  { e: 3.4, c: [[.15, 'Rain ruins the big game,'], [1.9, 'and you sell out.']] },
  { e: 5.2, c: [[3.95, 'C wins,'], [4.5, 'five to three!']] },
  { e: 11.4, c: [[5.5, 'Friday night, the whole town is at the stadium.'], [7.6, 'You spend $140 on snacks and drinks,', 'You spend a hundred forty bucks on snacks and drinks,'], [9.6, 'because one of you said: drinks!']] },
  { e: 15.9, c: [[12.5, 'Kickoff. Thunder.'], [14.1, 'Cold soda in a storm? Nobody wants it.']] },
  { e: 18.6, c: [[16.2, 'Your little brother: "Bro, I got this."'], [17.9, "That's never good."]] },
  { e: 26.1, c: [[19.7, "He steals the coach's hot water and makes hot cocoa."], [22.1, 'Three bucks a cup.'], [23.3, 'By halftime: 250 cups, $750!', 'By halftime: two hundred fifty cups, seven hundred fifty bucks!']] },
  { e: 33.3, c: [[26.95, 'Real fact:'], [27.7, 'weather changes what people buy.'], [29.5, 'Before hurricanes, Walmart sold seven times more strawberry Pop-Tarts.']] },
  { e: 35.9, c: [[T_LEFT, "You're at $1,250, with 26 episodes left.", "You're at twelve hundred fifty bucks, with twenty-six episodes left."]] },
  { e: OPT_T[1] - .05, c: [[OPT_T[0] + .05, 'Path A:'], [OPT_T[0] + .7, 'buy a used food cart.']] },
  { e: OPT_T[2] - .05, c: [[OPT_T[1] + .05, 'Path B:'], [OPT_T[1] + .7, 'hire your little brother.']] },
  { e: OPT_T[3] - .05, c: [[OPT_T[2] + .05, 'Path C:'], [OPT_T[2] + .7, 'flip sneakers online.']] },
  { e: T_COM - .1, c: [[E + .1, 'A, B, or C?']] },
  { e: END - .4, c: [[T_COM, 'Comment your letter.']] },
];
// REAL first voters from Ep. 4, in the order they arrived (counted Nov 15, held-for-review comments included).
// Result: C 5 · A 3 · B 1. Full list in the description and the pinned comment.
const VOTES = ['@FrancesNiedzialkia', '@FIRDOUSBANO-h7w', '@TorimomEikermann', '@itsjustme_cons', '@TannerVR3-pk7pe'];
// The star comment (REAL, word for word): @itsjustme_cons on Ep. 4.
const STAR = ['@itsjustme_cons', 'drink vending machine in letter C to be better'];

// ----- props (snacks from Ep. 2–4) -----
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
function sodaCan(x, y, s, col = K.red, rot = 0) {
  withT(x, y, s, () => {
    rr(-26, -50, 52, 100, 12); fillStroke(col, 5, K.ink); rr(-22, -56, 44, 12, 5); fillStroke('#c9d1de', 4, K.ink);
    rr(-26, -12, 52, 22, 0); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-14, -36); ctx.lineTo(-14, 36); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.stroke();
  }, rot);
}
function cocoaCup(x, y, s, t = 0) { // paper cup of hot cocoa with steam
  withT(x, y, s, () => {
    for (let k = 0; k < 3; k++) { const ph = t * 2 + k * 2.1; ctx.beginPath(); ctx.moveTo(-20 + k * 20, -66); ctx.bezierCurveTo(-34 + k * 20 + 10 * Math.sin(ph), -96, -6 + k * 20 - 10 * Math.sin(ph), -116, -20 + k * 20, -146); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineCap = 'round'; ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-44, -56); ctx.lineTo(44, -56); ctx.lineTo(32, 50); ctx.lineTo(-32, 50); ctx.closePath(); fillStroke('#fff', 6, K.ink);
    ctx.beginPath(); ctx.ellipse(0, -56, 44, 12, 0, 0, 7); fillStroke('#7a4a2a', 5, K.ink);
    rr(-40, -16, 80, 30, 4); ctx.fillStyle = K.red; ctx.fill(); txt('COCOA', 0, 0, 18, '#fff');
  });
}
function football(x, y, r, rot = 0) {
  withT(x, y, 1, () => { ctx.beginPath(); ctx.ellipse(0, 0, r, r * .58, 0, 0, 7); fillStroke('#a0522d', Math.max(4, r * .1), K.ink); ctx.beginPath(); ctx.moveTo(-r * .35, 0); ctx.lineTo(r * .35, 0); ctx.lineWidth = Math.max(3, r * .08); ctx.strokeStyle = '#fff'; ctx.stroke(); for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(k * r * .14, -r * .13); ctx.lineTo(k * r * .14, r * .13); ctx.stroke(); } }, rot);
}
function urn(x, y, s, label = true) { // the coach's big orange cooler of hot water (base at y)
  withT(x, y, s, () => {
    rr(-80, -200, 160, 200, 26); fillStroke(K.orange, 7, K.ink); rr(-90, -226, 180, 40, 16); fillStroke('#fff', 6, K.ink);
    rr(-40, -246, 80, 24, 10); fillStroke('#fff', 5, K.ink);
    rr(70, -70, 34, 24, 6); fillStroke('#c9d1de', 5, K.ink);
    if (label) { rr(-62, -150, 124, 64, 10); fillStroke('#fff', 5, K.ink); txt('HOT', 0, -132, 24, K.red); txt('WATER', 0, -104, 24, K.red); }
  });
}
// your wagon stand. o: { cocoa: switches to hot cocoa, sold: "SOLD OUT" banner, items: 0..1 how full }
function wagon(x, y, s, t, o = {}) {
  const items = o.items === undefined ? 1 : o.items;
  withT(x, y, s, () => {
    ctx.beginPath(); ctx.moveTo(170, -60); ctx.lineTo(300, -130); ctx.lineWidth = 12; ctx.strokeStyle = K.ink; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#8a90a0'; ctx.stroke();
    if (items > 0) {
      const n = Math.round(items * 6);
      rr(-160, -210, 150, 110, 10); fillStroke('#3d7bff', 6, K.ink); rr(-166, -226, 162, 28, 8); fillStroke('#fff', 5, K.ink); txt('DRINKS', -85, -150, 26, '#fff');   // cooler
      if (o.cocoa) { urn(70, -100, .55, false); for (let k = 0; k < 3; k++) cocoaCup(-120 + k * 50, -226, .38, t + k); }
      else for (let k = 0; k < n; k++) snack(10 + (k % 3) * 52, -120 - Math.floor(k / 3) * 46, .36, k, (k - 2) * .2);
    }
    rr(-180, -100, 360, 90, 14); fillStroke(K.red, 7, K.ink); rr(-170, -88, 340, 16, 6); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
    for (const wx of [-120, 120]) { circle(wx, -6, 38, '#2a2f3d', 7); circle(wx, -6, 14, '#c9d1de', 5); }
    rr(-6, -380, 12, 300, 5); fillStroke('#8a5a33', 4, K.ink);
    const sign = o.cocoa ? ['HOT COCOA', '$3'] : ['SNACKS $1.50', 'DRINKS $2'];
    withT(0, -400, 1, () => { rr(-150, -60, 300, 120, 14); fillStroke(o.cocoa ? '#7a4a2a' : '#fff', 7, K.ink); txt(sign[0], 0, -22, 34, o.cocoa ? '#fff' : K.ink); txt(sign[1], 0, 26, 40, o.cocoa ? K.gold : K.red); }, -.04);
    if (o.sold) withT(0, -400, o.sold, () => { rr(-190, -40, 380, 80, 12); fillStroke(K.red, 7, K.ink); txt('SOLD OUT', 0, 2, 48, '#fff'); }, .12);
  });
}
// your little brother (Ep. 2–4): yellow, backwards cap; a high-school freshman
function brother(x, y, s, t, o = {}) {
  pawnChar(x, y, s, { c: 'yellow', t, shadow: false, ...o });
  const yy = y - (o.jump || 0);
  withT(x, yy, s, () => { ctx.beginPath(); ctx.arc(0, -196, 44, Math.PI * 1.08, Math.PI * 1.92); ctx.closePath(); fillStroke(K.blue, 6, K.ink); rr(-84, -206, 52, 14, 7); fillStroke(K.blue, 5, K.ink); });
  if (o.shades) withT(x, yy, s, () => { rr(-34, -170, 30, 22, 8); fillStroke(K.ink, 0); rr(4, -170, 30, 22, 8); fillStroke(K.ink, 0); rr(-6, -164, 12, 5, 2); ctx.fillStyle = K.ink; ctx.fill(); });
  if (o.label !== false) pill(x, yy - 290 * s, o.labelS !== undefined ? o.labelS : 1, 'LITTLE BRO · FRESHMAN', '#fff', '#c9961a', 22);
}
// the coach: green pawn, dark cap, whistle
function coach(x, y, s, t, o = {}) {
  pawnChar(x, y, s, { c: 'green', t, shadow: false, ...o });
  const yy = y - (o.jump || 0);
  withT(x, yy, s, () => { ctx.beginPath(); ctx.arc(0, -184, 46, Math.PI, 0); ctx.closePath(); fillStroke('#1d2b3a', 6, K.ink); rr(-6, -196, 70, 14, 7); fillStroke('#1d2b3a', 5, K.ink); ctx.beginPath(); ctx.moveTo(-18, -112); ctx.quadraticCurveTo(0, -70, 18, -112); ctx.lineWidth = 3; ctx.strokeStyle = '#c9d1de'; ctx.stroke(); rr(-8, -84, 16, 12, 4); fillStroke('#c9d1de', 3, K.ink); });
  if (o.label !== false) pill(x, yy - 290 * s, o.labelS !== undefined ? o.labelS : 1, 'COACH', '#fff', '#239a58', 24);
}
// a fan under an umbrella
function umbrellaFan(x, y, s, c, col, t, o = {}) {
  pawnChar(x, y, s, { c, t, shadow: false, pose: 'umbrella', ...o });
  withT(x, y - (o.jump || 0), s, () => { rr(34, -250, 6, 96, 3); fillStroke('#3a3f4d', 3, K.ink); ctx.beginPath(); ctx.arc(37, -250, 110, Math.PI, 0); ctx.closePath(); fillStroke(col, 6, K.ink); for (const dx of [-36, 0, 36]) { ctx.beginPath(); ctx.moveTo(37, -360); ctx.quadraticCurveTo(37 + dx, -300, 37 + dx * 2, -250); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.stroke(); } });
}
function standFlashes(t) { // phone flashes in the stands: something always moves (freeze check, ESTUDIO 13.4.5)
  const r = rng(1 + Math.floor(t * 8)); for (let i = 0; i < 6; i++) { const x = r() * W, y = 590 + r() * 320, s = 6 + r() * 10; const g = ctx.createRadialGradient(x, y, 0, x, y, s * 3); g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = g; ctx.fillRect(x - s * 3, y - s * 3, s * 6, s * 6); }
}
function rainFx(t, k = 1) { // streaks of rain over the scene
  if (k <= 0) return;
  const r = rng(17); ctx.lineWidth = 4; ctx.strokeStyle = `rgba(200,225,255,${.55 * k})`; ctx.lineCap = 'round'; ctx.beginPath();
  for (let i = 0; i < 140; i++) { const x0 = r() * (W + 300), y0 = r() * H, sp = 1500 + r() * 700; const x = (x0 + t * 260) % (W + 300) - 150, y = (y0 + t * sp) % H; ctx.moveTo(x, y); ctx.lineTo(x - 14, y - 52); }
  ctx.stroke();
}
function flashAt(t, at, d = .35) { const u = seg(t, at, at + d); if (u > 0 && u < 1) { ctx.globalAlpha = .85 * (1 - u); ctx.fillStyle = '#eef4ff'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; } }
function bolt(x, y, s, a) { if (a <= 0) return; ctx.globalAlpha = a; withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-40, 140); ctx.lineTo(10, 140); ctx.lineTo(-30, 300); ctx.lineTo(70, 110); ctx.lineTo(20, 110); ctx.lineTo(60, 0); ctx.closePath(); fillStroke('#fff6b0', 6, K.ink); }); ctx.globalAlpha = 1; }

// ----- icons -----
function footballIcon() { withT(0, 10, 1, () => football(0, 0, 62, -.35)); withT(40, -50, .5, () => snack(0, 0, 1, 1)); }   // move 4 (voted)
function arcadeIcon() {
  rr(-48, -84, 96, 168, 10); fillStroke(K.purple, 6, K.ink); rr(-36, -70, 72, 56, 6); fillStroke('#1d2b3a', 5, K.ink);
  for (let k = 0; k < 3; k++) rr(-26 + k * 20, -54 + (k % 2) * 14, 12, 12, 2), ctx.fillStyle = ['#5ff0ff', K.gold, K.pink][k], ctx.fill();
  rr(-44, -4, 88, 26, 6); fillStroke('#3a3f4d', 5, K.ink); circle(-21, -18, 7, K.red, 3); circle(14, 9, 6, K.gold, 3); circle(28, 9, 6, K.green, 3);
}
function optIcon4(i) { // move 4 (voted)
  if (i === 0) { withT(-30, 64, .52, () => pawnChar(0, 0, 1, { c: 'you', pose: 'up', face: 'happy', shadow: false })); withT(34, 64, .52, () => pawnChar(0, 0, 1, { c: 'green', pose: 'up', face: 'happy', shadow: false })); heart(2, -92, 18, K.pink); }
  if (i === 1) arcadeIcon();
  if (i === 2) footballIcon();
}
function foodCartIcon() {
  ctx.beginPath(); ctx.moveTo(-74, -40); ctx.lineTo(74, -40); ctx.lineTo(60, -76); ctx.lineTo(-60, -76); ctx.closePath(); fillStroke(K.red, 6, K.ink);
  for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-60 + k * 30, -76); ctx.lineTo(-45 + k * 30, -76); ctx.lineTo(-37 + k * 37, -40); ctx.lineTo(-55 + k * 37, -40); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); }
  for (const sx of [-60, 60]) { rr(sx - 4, -40, 8, 34, 3); fillStroke('#8a90a0', 3, K.ink); }
  rr(-70, -8, 140, 62, 10); fillStroke('#ffe9c7', 6, K.ink); txt('FOOD', 0, 24, 26, K.red);
  for (const wx of [-42, 42]) circle(wx, 62, 16, '#2a2f3d', 5);
}
function sneakerFlipIcon() {
  sneaker(-10, 26, .5, K.orange, -.1);
  ctx.beginPath(); ctx.moveTo(30, -10); ctx.lineTo(30, -60); ctx.lineTo(10, -60); ctx.lineTo(48, -100); ctx.lineTo(86, -60); ctx.lineTo(66, -60); ctx.lineTo(66, -10); ctx.closePath(); fillStroke(K.green, 6, K.ink);
  txt('$', 48, -40, 34, '#fff', 'center', { stroke: 6, strokeColor: K.ink });
}
function optIcon(i) { // move 5
  if (i === 0) foodCartIcon();
  if (i === 1) withT(0, 76, .52, () => brother(0, 0, 1, 0, { label: false, shades: true, pose: 'up', face: 'happy' }));
  if (i === 2) sneakerFlipIcon();
}
function poptart(x, y, s, rot = 0) { // generic toaster pastry (no brand)
  withT(x, y, s, () => {
    rr(-46, -60, 92, 120, 12); fillStroke('#e6b877', 5, K.ink); rr(-34, -48, 68, 96, 10); fillStroke(K.pink, 4, K.ink);
    const r = rng(3); for (let k = 0; k < 9; k++) { rr(-26 + r() * 50, -40 + r() * 76, 10, 4, 2); ctx.fillStyle = ['#fff', K.gold, K.blue][k % 3]; ctx.fill(); }
  }, rot);
}
function hurricaneIcon(x, y, s, t) {
  withT(x, y, s, () => { for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let a = 0; a < 5.5; a += .2) { const r = 12 + a * 11 + k * 6; ctx.lineTo(Math.cos(a + k * 2.1 - t * 3) * r, Math.sin(a + k * 2.1 - t * 3) * r * .8); } ctx.lineWidth = 9; ctx.strokeStyle = ['#8a9bb8', '#a9b8d4', '#6c7c99'][k]; ctx.lineCap = 'round'; ctx.stroke(); } circle(0, 0, 12, '#3a3f4d', 4); });
}

// ----- backgrounds -----
function buildStadium(night = true) { // high-school football stadium under the lights
  return onCanvas(off(W, H), () => {
    const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, night ? '#141c3a' : '#6fbaf0'); g.addColorStop(1, night ? '#33416e' : '#bfe6ff'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 900);
    for (const x of [110, 970]) {
      rr(x - 12, 120, 24, 520, 6); fillStroke('#8a90a0', 5, K.ink);
      const lg = ctx.createRadialGradient(x, 110, 10, x, 110, 260); lg.addColorStop(0, 'rgba(255,250,210,.9)'); lg.addColorStop(1, 'rgba(255,250,210,0)'); ctx.fillStyle = lg; ctx.fillRect(x - 260, -150, 520, 520);
      rr(x - 90, 70, 180, 90, 12); fillStroke('#fffbe8', 6, K.ink); for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) circle(x - 60 + c * 40, 98 + r * 36, 13, '#fff6b0', 3);
    }
    ctx.beginPath(); ctx.moveTo(-10, 560); ctx.lineTo(W + 10, 520); ctx.lineTo(W + 10, 930); ctx.lineTo(-10, 930); ctx.closePath(); fillStroke('#5d6577', 6, K.ink);
    const r = rng(8), cols = [K.red, '#fff', K.gold, K.blue, K.purple, '#21c4c4', K.orange];
    for (let row = 0; row < 7; row++) for (let i = 0; i < 26; i++) { const x = 20 + i * 41 + (row % 2) * 20 + r() * 8, y = 580 + row * 50 + r() * 6; circle(x, y, 15, cols[Math.floor(r() * cols.length)], 3); circle(x, y + 22, 12, '#3a3f4d', 0); }
    rr(-10, 930, W + 20, 60, 0); fillStroke('#fff', 6, K.ink); for (let k = 0; k < 6; k++) { rr(20 + k * 180, 940, 160, 40, 8); ctx.fillStyle = [K.red, K.gold, K.blue][k % 3]; ctx.fill(); }
    for (let y = 990; y < H; y += 120) { ctx.fillStyle = Math.floor((y - 990) / 120) % 2 ? '#3f9a4a' : '#4aa956'; ctx.fillRect(0, y, W, 120); }
    ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 8; for (let y = 1110; y < H; y += 240) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    withT(900, 1000, 1, () => { rr(-8, -10, 16, 120, 4); fillStroke(K.gold, 4, K.ink); rr(-120, -20, 240, 16, 6); fillStroke(K.gold, 4, K.ink); for (const sx of [-112, 112]) { rr(sx - 8, -260, 16, 250, 4); fillStroke(K.gold, 4, K.ink); } });
  });
}

// ----- scenes -----
function scTeaser(lt, t) { // HOOK (readable on mute): rain ruins the big game… and you sell out?
  const SOLD = 1.9;
  ctx.drawImage(BG.nightB, 0, 0); dim(.25);
  bolt(820, 500, 1.1, t > .15 && t < .5 ? 1 - seg(t, .15, .5) : 0);
  wagon(560, 1340, 1.15, t, { sold: t > SOLD ? pop(t, SOLD, .3) : 0 });
  pawnChar(230, 1340, 1.2, { pose: t > SOLD ? 'up' : 'sad', face: t > SOLD ? 'wow' : 'sad', sweat: t < SOLD, t, shadow: false });
  rainFx(t, 1);
  flashAt(t, .15);
  const g = ctx.createLinearGradient(0, 0, 0, 780); g.addColorStop(0, 'rgba(10,14,30,.88)'); g.addColorStop(1, 'rgba(10,14,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 780);
  pill(540, 235, 1, 'EP. 5 · GAME NIGHT', K.gold, K.ink, 38, -.02);
  withT(540, 390, 1, () => txt('RAIN RUINS', 0, 0, 120, '#fff', 'center', { stroke: 22, strokeColor: K.ink }), -.03);
  withT(540, 525, 1 + .03 * Math.sin(t * 7), () => txt('THE BIG GAME', 0, 0, 104, '#7fc4ff', 'center', { stroke: 20, strokeColor: K.ink }), -.03);
  if (t > SOLD) stamp(540, 680, pop(t, SOLD + .05, .3), '…AND YOU SELL OUT?!', '#2f9e5a', .05, 58);
  vignette(.35);
}
function scGame(lt, t) { // Friday night at the stadium · you spend $140 on snacks and drinks · because one of you said: drinks!
  ctx.drawImage(BG.nightB, 0, 0); dim(.08); standFlashes(t);
  const fill = lt < LOAD ? .15 : eOut(seg(lt, LOAD, LOAD + 1.0));
  wagon(lerp(-300, 600, eOut(seg(lt, 0, .8))), 1340, 1.0, t, { items: fill });
  pawnChar(lerp(-500, 260, eOut(seg(lt, 0, .8))), 1340, 1.15, { pose: lt > SAID ? 'up' : 'idle', face: 'happy', t, shadow: false, jump: lt > SAID + .3 ? 16 * Math.abs(Math.sin(t * 9)) : 0 });
  if (lt < LOAD) { pill(540, 560, pop(lt, .1), 'FRIDAY NIGHT LIGHTS', K.gold, K.ink, 42, -.02); counterPill(540, 690, pop(lt, .4), 'FANS IN THE STANDS', money(countAt(lt, .5, 1.8, 0, 2000)).slice(1), K.gold); }
  else if (lt < SAID) {
    for (let i = 0; i < 6; i++) { const u = seg(lt, LOAD + i * .12, LOAD + .4 + i * .12); if (u > 0 && u < 1) snack(lerp(540 + (i - 2.5) * 80, 620, u), lerp(-80, 1180, u * u), .5, i, i); }
    bigNum(540, 600, pop(lt, LOAD, .3) * (1 + .03 * Math.sin(t * 9)), '-$140', K.red, 150);
    pill(540, 740, pop(lt, LOAD + .5), 'YOU HAVE $500 LEFT', '#1d2b3a', K.red, 34, .02);
  } else {
    const l3 = lt - SAID;
    pill(540, 545, pop(l3, .05), 'ONE OF YOU SAID:', '#fff', K.ink, 36, -.02);
    commentCard(540, 670, pop(l3, .15, .3) * 1.15, K.blue, STAR[0], STAR[1], -.02, 820);
    for (let i = 0; i < 4; i++) { const u = seg(l3, .6 + i * .15, 1.0 + i * .15); if (u > 0) sodaCan(lerp(540, 470 + i * 26, eOut(u)), lerp(800, 1150, eOut(u)) - 4 * 160 * u * (1 - u), .7, [K.red, K.blue, K.green, K.orange][i], (1 - u) * 3); }
    if (l3 > .6) stamp(800, 870, pop(l3, .6, .25), 'DRINKS!', K.blue, .08, 66);
  }
  vignette(.3);
}
function scStorm(lt, t) { // kickoff, thunder · cold soda in a storm? nobody wants it · "Bro, I got this." · that's never good
  const THUNDER = .9, rk = seg(lt, THUNDER, THUNDER + .6);
  ctx.drawImage(BG.nightB, 0, 0); dim(.08 + .3 * rk); standFlashes(t);
  if (lt < SODA) {
    const u = seg(lt, .05, .9); if (u > 0 && u < 1) football(lerp(100, 980, u), lerp(1200, 560, u) - 4 * 260 * u * (1 - u), 50, u * 12);
    pill(540, 560, pop(lt, .05), 'KICKOFF!', '#fff', K.ink, 52, -.03);
    bolt(560, 470, 1.4, lt > THUNDER && lt < THUNDER + .45 ? 1 - seg(lt, THUNDER, THUNDER + .45) : 0);
    if (lt > THUNDER) stamp(540, 760, pop(lt, THUNDER, .2), 'KRA-KOOM!', '#3a3f4d', -.08, 76);
    wagon(600, 1340, 1.0, t, {});
    pawnChar(260, 1340, 1.15, { pose: 'idle', face: lt > THUNDER ? 'wow' : 'happy', t, shadow: false });
  } else {
    wagon(600, 1340, 1.0, t, {});
    for (let i = 0; i < 3; i++) { const u = seg(lt, SODA + i * .6, SODA + 2.6 + i * .6); if (u > 0 && u < 1) umbrellaFan(lerp(1250, -200, u), 1500, .85, ['blue', 'purple', 'teal'][i], [K.red, K.blue, K.gold][i], t + i); }
    if (lt < BRO) {
      pawnChar(260, 1340, 1.15, { pose: 'give', face: lt > SODA + 1.0 ? 'sad' : 'smile', t, shadow: false, item: A => sodaCan(A[1][0], A[1][1] - 30, .7, K.red) });
      counterPill(540, 570, pop(lt, SODA + .1), 'SODAS SOLD', '0', K.red);
      if (lt > SODA + 1.0) stamp(560, 740, pop(lt, SODA + 1.0, .25), 'NOBODY.', K.red, -.07, 84);
    } else {
      const l3 = lt - BRO, uh = lt > UHOH;
      pawnChar(260, 1340, 1.15, { pose: 'sad', face: uh ? 'wow' : 'sad', sweat: uh, t, shadow: false });
      brother(lerp(1250, 800, eOut(seg(l3, 0, .5))), 1340, 1.3, t, { pose: 'up', face: 'happy', shades: true, label: false });
      if (!uh) speech(620, 830, pop(l3, .35, .25) * (1 + .04 * Math.sin(t * 12)), '"BRO, I GOT THIS."', '#fff', 52, 1);
      else stamp(560, 700, pop(lt, UHOH, .25), 'UH-OH.', K.purple, .07, 84);
    }
  }
  rainFx(t, rk); flashAt(lt, THUNDER, .3);
  vignette(.35);
}
function scCocoa(lt, t) { // he steals the coach's hot water and makes hot cocoa · $3 a cup · by halftime: 250 cups, $750
  ctx.drawImage(BG.nightB, 0, 0); dim(.28); standFlashes(t);
  if (lt < PRICE) {
    const grab = eInOut(seg(lt, .5, 1.5)), ux = lerp(760, 470, grab);
    coach(880, 1340, 1.15, t, { pose: 'up', face: 'happy', labelS: pop(lt, .1) });
    if (lt < 1.3) speech(760, 760, pop(lt, .1, .2), 'GO, GO, GO!', '#fff', 46, 1);
    wagon(330, 1340, .95, t, { cocoa: lt > 1.6 });
    urn(ux, 1340 - 60 * Math.sin(Math.PI * grab), .9);
    brother(ux + 110, 1340, 1.1, t, { pose: 'hold', face: 'happy', shades: true, label: false });
    if (lt > 1.6) stamp(540, 600, pop(lt, 1.6, .25), 'HOT COCOA!', '#7a4a2a', -.06, 70);
  } else if (lt < HALF) {
    wagon(330, 1340, .95, t, { cocoa: true });
    brother(620, 1340, 1.1, t, { pose: 'give', face: 'happy', shades: true, label: false, item: A => cocoaCup(A[1][0] + 10, A[1][1] - 40, .55, t) });
    for (let i = 0; i < 4; i++) { const u = eOut(seg(lt, PRICE + i * .15, PRICE + .8 + i * .15)); umbrellaFan(lerp(1300, 820 + i * 110, u), 1500, .8, ['blue', 'purple', 'teal', 'orange'][i], [K.red, K.blue, K.gold, K.green][i], t + i); }
    bigNum(540, 640, pop(lt, PRICE, .3) * (1 + .03 * Math.sin(t * 9)), '$3 A CUP', K.gold, 140);
  } else {
    const l3 = lt - HALF, cash = 1.2;
    wagon(330, 1340, .95, t, { cocoa: true });
    brother(640, 1340, 1.1, t, { pose: 'up', face: 'happy', shades: true, label: false, jump: 20 * Math.abs(Math.sin(t * 8)) });
    coach(900, 1340, .95, t, { pose: 'give', face: 'happy', label: false, item: A => cocoaCup(A[1][0], A[1][1] - 30, .45, t) });   // even the coach buys one
    for (let i = 0; i < 8; i++) { const u = seg(l3, .05 + i * .14, .5 + i * .14); if (u > 0 && u < 1) cocoaCup(lerp(330, 300 + i * 70, u), lerp(1000, 760, u) - 4 * 120 * u * (1 - u), .45, t); }
    if (l3 < cash) { pill(540, 560, pop(l3, .05), 'CUPS SOLD BY HALFTIME', '#fff', K.ink, 34); bigNum(540, 720, pop(l3, .05, .3) * 1.03, String(countAt(l3, .1, 1.1, 0, 250)), K.gold, 220); }
    else { bigNum(540, 680, pop(l3, cash, .3) * (1 + .03 * Math.sin(t * 9)), '+$750', K.green, 200); confetti(t, D3 + HALF + cash, 90, 9, [K.green, K.gold, '#fff', '#c98b4f']); }
  }
  rainFx(t, .55);
  vignette(.33); flashCut(lt, PRICE); flashCut(lt, HALF);
}
const SCENES = { teaser: scTeaser, game: scGame, storm: scStorm, cocoa: scCocoa };
function buildScenes() { BG.nightB = blurred(buildStadium(true), 5); }

// ----- real fact: the weather changes what people buy (Walmart, The New York Times, Nov 14, 2004) -----
function factWeather(t) {
  pill(0, -206, pop(t, T_FACT + .5), 'THE NEW YORK TIMES, 2004', '#fff', K.ink, 26);
  if (t > 27.7) withT(0, 222, pop(t, 27.7), () => txt('WEATHER CHANGES WHAT PEOPLE BUY', 0, 0, fitSize('WEATHER CHANGES WHAT PEOPLE BUY', 44, 800), K.gold, 'center', { stroke: 10, strokeColor: K.ink }));
  const col = (x, head, hc, h, t0, tb, ico) => {   // t0: header + weather icon ("weather changes…") · tb: the bar grows ("before hurricanes…")
    const s = pop(t, t0, .3); if (s <= 0) return;
    withT(x, -140, s, () => { const w = tw(head, 28) + 44; rr(-w / 2, -26, w, 52, 26); fillStroke(hc, 5, K.ink); txt(head, 0, 2, 28, '#fff'); });
    withT(x - 105, 40, s * .75, ico);
    const sb = pop(t, tb, .3); if (sb <= 0) return;
    const g = h * eOut(seg(t, tb + .1, tb + .8));
    rr(x - 50, 150 - Math.max(10, g), 100, Math.max(10, g), 12); fillStroke(K.pink, 6, K.ink);
    poptart(x + 100, 150 - Math.max(10, g) + 20, .5 * sb, .15);
  };
  col(-200, 'NORMAL WEEK', '#8a90a0', 24, 27.8, 29.6, () => sun(0, 0, 50));
  col(200, 'BEFORE A HURRICANE', '#4a5d80', 168, 28.3, 30.2, () => hurricaneIcon(0, 0, 1.2, t));
  if (t > 31.2) withT(200, 75, pop(t, 31.2) * (1 + .04 * Math.sin(t * 8)), () => txt('×7', 0, 0, 72, '#fff', 'center', { stroke: 13, strokeColor: K.ink }), -.1);
  if (t > 29.6) txt('STRAWBERRY POP-TARTS SOLD', 0, 180, 22, '#556', 'center', { weight: 800 });
}

// ----- board -----
function drawWorld(t) {
  ctx.drawImage(BG.world, WX0, WY0);
  trophyTrails(BR5); trophy(TROPHY[0], TROPHY[1], 1.25, t);
  // episode 4 (done)
  road(Q4, P4); road(P4, F4);
  plusTile(Q4[0], Q4[1], 'WED: $0', false); plusTile(P4[0], P4[1], '+$540');
  for (const p of [Q4, P4]) check(p[0] + 82, p[1] - 58);
  // new path
  road(A5, Q5, 70); road(Q5, P5, 70); road(P5, F5);
  drawOldFork(F4, BR4, 2, t, XT, 'MOVE 4', optIcon4, D1, 11.95);
  stateTile(Q5[0], Q5[1], t, 12.45, 18.7, () => eventTile('#4a5d80', '#2f3d5a', () => withT(0, 0, .9, () => bolt(-10, -120, .7, 1)), 'STORM'), 'SODA: 0', false);
  stateTile(P5[0], P5[1], t, 19.65, 26.2, () => eventTile('#7a4a2a', '#53321c', () => cocoaCup(0, 30, .9, t), 'COCOA'), '+$750');
  for (const [p, tc] of [[Q5, 19.15], [P5, 33.4]]) if (t > tc) check(p[0] + 82, p[1] - 58);
  drawNewFork(F5, BR5, t, 'MOVE 5', optIcon);
  const P = hopPos(HOPS, t, F4);
  pawn(P.pos[0], P.pos[1] - P.lift, 1, P.sq, t < 4.9 ? 'wow' : 'smile', t);
}

// ----- overlays on the board -----
function overlays(t) {
  voteBars(t, T_RES - .2, T_RES + 1.9, { title: 'C WINS!', col: K.orange, win: 2, rows: [['A', 'Hire your best friend', 3, K.blue], ['B', 'Used arcade machine', 1, K.pink], ['C', 'Sell at football games', 5, K.orange]], handles: VOTES });
  factPanel(t, T_FACT, T_LEFT - .1, 'REAL FACT', 560, () => factWeather(t));
  if (t > T_LEFT && t < T_FORK) { const s = pop(t, T_LEFT, .3) * (1 - seg(t, T_FORK - .3, T_FORK)); burst(540, 620, s * (1 + .03 * Math.sin(t * 8)), -.04, '26 EPISODES LEFT', 66, K.pink, '#fff', 4); pill(540, 760, s, 'SEASON 1 · $1,250 SO FAR', '#1d2b3a', K.gold, 34); }
  if (t > T_FORK + .1 && t < OPT_T[0] + .1) burst(540, 600, pop(t, T_FORK + .1) * (1 - seg(t, OPT_T[0] - .2, OPT_T[0] + .1)), -.05, 'MOVE 5!', 90, K.blue, '#fff', 6);
  optionCards(t, BR5, optIcon);
  endScreen(t, E, BR5, EP.end);
}

// ----- thumbnail -----
function drawThumb() {
  const t = 24.5;
  ctx.drawImage(BG.nightB, 0, 0); dim(.2);
  wagon(330, 1800, 1.35, t, { cocoa: true });
  brother(760, 1800, 1.75, t, { pose: 'give', face: 'happy', shades: true, label: false, item: A => cocoaCup(A[1][0] + 10, A[1][1] - 40, .55, t) });
  rainFx(t, .8);
  const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(10,14,30,.92)'); g.addColorStop(1, 'rgba(10,14,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 900);
  pill(540, 150, 1, 'THE COMMENTS DECIDE · EP. 5', K.gold, K.ink, 36);
  withT(540, 320, 1, () => txt('IT RAINED ON', 0, 0, 118, '#fff', 'center', { stroke: 20, strokeColor: K.ink }), -.04);
  withT(540, 470, 1, () => txt('GAME NIGHT', 0, 0, 132, '#7fc4ff', 'center', { stroke: 22, strokeColor: K.ink }), -.04);
  stamp(540, 655, 1.05, '…AND I SOLD OUT', '#2f9e5a', -.05, 64);
  withT(540, 830, 1, () => { rr(-330, -70, 660, 140, 70); fillStroke('#1d2b3a', 9, K.gold); txt('$640', -170, 4, 76, '#fff'); txt('→', 0, 0, 74, K.gold); txt('$1,250', 170, 4, 76, K.green, 'center', { stroke: 12, strokeColor: K.ink }); });
  vignette(.3);
}

// ----- episode SFX (story time; hops, dives, money, options and the end screen come from the engine) -----
const SFX = [
  [0, 'rain', .35], [.15, 'thunder', .5], [.2, 'boom', .2], [1.9, 'popbig', .4], [1.95, 'tada', .22],
  [3.75, 'popbig', .45], [3.8, 'tada', .25], [3.95, 'swish', .2], [4.25, 'thump', .35], [4.27, 'crash', .1],
  [5.5, 'crowd', .16], [5.6, 'whoosh', .25], [6.0, 'applause', .12], ...Array.from({ length: 6 }, (_, i) => [7.6 + i * .12, 'pop', .16]), [7.7, 'thump', .4], [8.2, 'swish', .2],
  [9.6, 'popbig', .35], [9.7, 'ting', .2], ...Array.from({ length: 4 }, (_, i) => [10.2 + i * .15, 'tok', .14]), [10.2, 'bling', .22],
  [12.5, 'whoosh', .3], [12.55, 'thump', .3], [12.6, 'crowd', .14], [13.4, 'thunder', .7], [13.45, 'rain', .4], [15.0, 'rain', .3], [14.6, 'womp', .3], [15.2, 'thump', .4],
  [16.2, 'whoosh', .25], [16.5, 'popbig', .35], [16.55, 'boing', .2], [17.9, 'thump', .4], [17.95, 'womp', .3], [18.0, 'cricket2', .15],
  [19.7, 'rain', .25], [19.9, 'crowd', .1], [20.2, 'swish', .25], [21.0, 'thump', .3], [21.3, 'popbig', .35], [21.35, 'bling', .2],
  [22.1, 'popbig', .4], [22.2, 'cashreg', .25], [22.6, 'rain', .2], ...Array.from({ length: 8 }, (_, i) => [23.35 + i * .14, 'pop', .14]), [24.3, 'cashreg', .35], [24.3, 'tada', .3], [24.35, 'applause', .18],
  [26.9, 'popbig', .4], [27.2, 'ting', .14], [27.7, 'swish', .2], [29.6, 'pop', .3], [30.2, 'pop', .3], [31.2, 'thump', .4], [31.22, 'tada', .2],
  [33.5, 'popbig', .4], [33.55, 'chord', .25], [36.1, 'whoosh', .3], [36.15, 'popbig', .35], [36.2, 'chord', .28],
];
