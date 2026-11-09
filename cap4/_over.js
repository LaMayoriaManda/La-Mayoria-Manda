// ----- overlays -----
function cookie(x, y, r) { circle(x, y, r, '#d9a066', 4); for (const [a, b] of [[-.4, -.3], [.3, -.25], [0, .35], [-.25, .15], [.42, .25]]) circle(x + a * r, y + b * r, r * .14, '#5a3a1e', 0); }
function cookieJar(x, y, s, n) {
  if (s <= 0) return;
  withT(x, y, s, () => {
    rr(-72, -84, 144, 176, 36); fillStroke('rgba(220,240,255,.8)', 6, K.ink);
    ctx.save(); rr(-72, -84, 144, 176, 36); ctx.clip();
    const P = [[-38, 64], [0, 66], [38, 64], [-20, 30], [20, 30], [-40, -2], [0, -4], [40, -2], [-20, -36], [20, -36]];
    for (let i = 0; i < n; i++) cookie(P[i][0], P[i][1], 22);
    ctx.restore(); rr(-72, -84, 144, 176, 36); ctx.lineWidth = 6; ctx.strokeStyle = K.ink; ctx.stroke();
    rr(-60, -108, 120, 30, 10); fillStroke(K.red, 6, K.ink);
  });
}
function overlays(t) {
  // HOOK 1 — triple tie, one vote decides (readable on mute from the very first frame)
  if (t < 4.75) {
    const out = 1 - seg(t, 4.45, 4.75), won = t >= XT, k = eOut(seg(t, XT, XT + .3));
    if (!won) burst(540, 560, (t < .05 ? 1 : pop(t, 0, .3)) * out * (1 + .03 * Math.sin(t * 9)), -.05, '¡TRIPLE EMPATE!', 80, K.gold, K.red, 9);
    else burst(540, 560, pop(t, XT + .05) * out, -.05, '¡GANÓ LA A!', 92, K.blue, '#fff', 5);
    [['A', K.blue], ['B', K.pink], ['D', K.purple]].forEach(([l, col], i) => {
      const win = i === 0, s = (t < .05 ? 1 : pop(t, .1 + i * .12, .3)) * out * (win ? 1 + .22 * k : 1 - .12 * k);
      ctx.globalAlpha = win ? 1 : 1 - .55 * k;
      withT(300 + i * 240, 760, s, () => {
        circle(4, 6, 62, 'rgba(0,0,0,.3)', 0); circle(0, 0, 62, col, 8); txt(l, 0, 4, 76, '#fff', 'center', { stroke: 12, strokeColor: K.ink });
        const two = win && won, v = two ? '2 VOTOS' : '1 VOTO', w = tw(v, 24) + 30; rr(-w / 2, 56, w, 42, 21); fillStroke(two ? K.gold : '#fff', 5, K.ink); txt(v, 0, 78, 24, K.ink);
      });
      ctx.globalAlpha = 1;
    });
    // the deciding vote waits on top… then drops onto A
    if (t > 1.9 && t < XT + .9) {
      const u = seg(t, XT - .35, XT), y = u > 0 ? lerp(470, 700, u * u) : 470 + 8 * Math.sin(t * 6);
      if (u < 1) withT(300, y, pop(t, 1.9) * (1 + .05 * Math.sin(t * 10)), () => { circle(0, 0, 40, K.gold, 6); txt('+1', 0, 2, 38, K.ink); });
      else { const f = seg(t, XT, XT + .9); ctx.globalAlpha = 1 - f; txt('+1', 300, 650 - 80 * f, 54, K.gold, 'center', { stroke: 12, strokeColor: K.ink }); ctx.globalAlpha = 1; }
    }
  }
  // HOOK 2 — you bet it all: the money flies into 50 boxes
  if (t > 4.8 && t < 10.1) {
    const out = 1 - seg(t, 9.8, 10.1);
    withT(540, 600, pop(t, 4.85, .3) * out, () => txt('LO APUESTAS', 0, 0, 100, '#fff', 'center', { stroke: 18, strokeColor: K.ink }), -.04);
    withT(540, 745, pop(t, 5.15, .35) * out * (1 + .04 * Math.sin(t * 7)), () => txt('TODO', 0, 0, 170, K.gold, 'center', { stroke: 22, strokeColor: K.ink }), -.04);
    for (let i = 0; i < 9; i++) coinFly(540, 214, 230, 1060, seg(t, 6.6 + i * .09, 7.3 + i * .09));
  }
  // month end
  if (t > 28.65 && t < 31.55) {
    const o = 1 - seg(t, 31.25, 31.55);
    burst(540, 570, pop(t, 28.85) * o, -.05, '¡$9.000!', 110, K.green, '#fff', 5); confetti(t, 28.85, 120, 6, [K.gold, K.pink, K.green, '#fff', K.blue]);
    if (t > 29.55) withT(540, 705, pop(t, 29.55) * o, () => { const tx = 'DE $100 A $9.000 EN 4 MESES', w = tw(tx, 34) + 56; rr(-w / 2, -34, w, 68, 34); fillStroke('#fff', 6, K.ink); txt(tx, 0, 2, 34, K.ink); });
  }
  // real-world payoff: scarcity (Worchel's cookie jars, 1975)
  if (t > 31.5 && t < 36.1) {
    const s = pop(t, 31.6, .35) * (1 - seg(t, 35.8, 36.1));
    panel(540, 760, 860, 560, s, () => {
      rr(-170, -300, 340, 64, 32); fillStroke(K.gold, 6, K.ink); txt('DATO REAL', 0, -267, 36, K.ink);
      cookieJar(-210, -40, pop(t, 32.3), 10); cookieJar(210, -40, pop(t, 32.8), 2);
      if (t > 32.6) txt('vs', 0, -40, 44, '#889');
      if (t > 33.5) withT(300, -150, pop(t, 33.5) * (1 + .05 * Math.sin(t * 8)), () => { const w = tw('¡LO QUIERO!', 28) + 70; rr(-w / 2, -30, w, 60, 30); fillStroke(K.pink, 6, K.ink); heart(-w / 2 + 30, 2, 13, '#fff'); txt('¡LO QUIERO!', 16, 2, 28, '#fff'); }, .1);
      if (t > 34.4) withT(0, 158, pop(t, 34.4), () => txt('ESCASEZ', 0, 0, 92, K.gold, 'center', { stroke: 16, strokeColor: K.ink }));
      if (t > 34.7) txt('Experimento de las galletas · 1975', 0, 238, 26, '#667', 'center', { weight: 800 });
    }, -.015, K.gold);
  }
  // option cards
  const act = optAct(t);
  if (act >= 0) {
    const b = BR4[act], t0 = OPT_T[act];
    panel(540, 600, 820, 240, pop(t, t0, .25), () => {
      circle(-290, 0, 88, b.col + '33', 0); withT(-290, 0, 1.05, () => optIcon(act));
      circle(-170, -62, 32, b.col, 6); txt(b.L, -170, -60, 42, '#fff', 'center', { stroke: 8, strokeColor: K.ink });
      txt(b.name, -124, -60, b.name.length > 13 ? 38 : 44, K.ink, 'left');
      txt(b.l1, -170, 10, 34, '#445', 'left', { weight: 800 }); txt(b.l2, -170, 58, 34, '#445', 'left', { weight: 800 });
    }, -.015, b.col);
  }
  // end screen: vote + the first voters appear in chapter 5
  const E = OPT_T[4];
  if (t > E) {
    burst(540, 590, pop(t, E + .1), -.04, '¿QUÉ HACES?', 74, K.pink, K.gold, 9);
    const st = eOut(seg(t, E + .6, E + .9)); if (st > 0) { ctx.globalAlpha = st; rr(110, 760, 860, 250, 34); fillStroke('rgba(22,32,46,.85)', 6, K.ink); ctx.globalAlpha = 1; }
    BR4.forEach((b, i) => {
      const s = pop(t, E + .7 + i * .15); if (s <= 0) return;
      const bt = LETTER_T[i], bump = t > bt && t < bt + .5 ? Math.sin(Math.PI * (t - bt) / .5) * .22 : 0;
      withT(220 + i * 213, 860, s * (1 + bump), () => { circle(5, 7, 66, 'rgba(0,0,0,.3)', 0); circle(0, 0, 66, b.col, 8); txt(b.L, 0, 5, 88, '#fff', 'center', { stroke: 12, strokeColor: K.ink }); txt(b.short, 0, 100, b.short.length > 8 ? 22 : 26, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); });
    });
    if (t > E + 1.9) withT(478, 1075, pop(t, E + 1.9) * (1 + .03 * Math.sin(t * 6)), () => { const tx = '⭐ LOS PRIMEROS SALEN EN EL CAP. 5'; const w = tw(tx, 32) + 50; rr(-w / 2, -32, w, 64, 32); fillStroke(K.gold, 6, K.ink); txt(tx, 0, 2, 32, K.ink); });
  }
}
