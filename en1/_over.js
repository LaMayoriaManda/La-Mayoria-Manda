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
