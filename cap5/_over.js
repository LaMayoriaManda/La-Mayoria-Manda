// ----- overlays -----
function namePill(x, y, s, name, col) { if (s <= 0) return; withT(x, y, s, () => { const w = tw(name, 24) + 34; rr(-w / 2, -21, w, 42, 21); fillStroke(col, 4, K.ink); txt(name, 0, 2, 24, K.ink); }); }
function scaleBars(t) { // economies of scale: price per pair drops as you buy more
  const B = [['1 PAR', 100, K.red, 34.0], ['50 PARES', 78, K.orange, 34.5], ['300 PARES', 30, K.green, 35.0]];
  B.forEach(([lab, p, col, t0], i) => {
    const x = -260 + i * 260, s = pop(t, t0, .3); if (s <= 0) return;
    const h = 190 * p / 100 * eOut(seg(t, t0, t0 + .45));
    rr(x - 62, 100 - h, 124, h, 14); fillStroke(col, 6, K.ink);
    withT(x, 100 - h - 38, s, () => txt('$' + p, 0, 0, 48, col, 'center', { stroke: 10, strokeColor: K.ink }));
    txt(lab, x, 134, 28, K.ink);
  });
  if (t > 35.4) withT(0, -215, pop(t, 35.4), () => txt('MÁS COMPRAS = MENOS PAGAS', 0, 0, 34, K.pink, 'center', { stroke: 0 }));
}
function cart(x, y, s) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-60, -40); ctx.lineTo(-40, -40); ctx.lineTo(-20, 30); ctx.lineTo(50, 30); ctx.lineTo(64, -20); ctx.lineTo(-30, -20); ctx.lineWidth = 9; ctx.strokeStyle = K.ink; ctx.lineJoin = 'round'; ctx.stroke(); circle(-10, 50, 11, K.ink, 0); circle(42, 50, 11, K.ink, 0); for (let k = 0; k < 3; k++) shoeBox(-8 + k * 26, -38 - (k % 2) * 16, .26); }); }
function bell(x, y, s) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-26, 18); ctx.quadraticCurveTo(-24, -30, 0, -30); ctx.quadraticCurveTo(24, -30, 26, 18); ctx.lineTo(32, 26); ctx.lineTo(-32, 26); ctx.closePath(); fillStroke('#fff', 5, K.ink); circle(0, 34, 7, '#fff', 4); }); }
function overlays(t) {
  // HOOK 1 — the result + the first voters (readable on mute from the very first frame)
  if (t < 2.25) {
    const out = 1 - seg(t, 1.95, 2.25), k = eOut(seg(t, XT, XT + .3));
    ctx.fillStyle = `rgba(12,18,32,${.5 * out})`; ctx.fillRect(0, 0, W, H);
    burst(540, 560, (t < .05 ? 1 : pop(t, 0, .3)) * out * (1 + .03 * Math.sin(t * 9)), -.05, '¡GANÓ LA A!', 92, K.blue, '#fff', 5);
    [['A', K.blue, '5 VOTOS', 330, VOTERS.A], ['C', K.orange, '3 VOTOS', 750, VOTERS.C]].forEach(([l, col, v, x, names], i) => {
      const win = i === 0, s = (t < .05 ? 1 : pop(t, .1 + i * .12, .3)) * out * (win ? 1 + .15 * k : 1 - .1 * k);
      ctx.globalAlpha = win ? 1 : 1 - .35 * k;
      withT(x, 740, s, () => { circle(4, 6, 62, 'rgba(0,0,0,.3)', 0); circle(0, 0, 62, col, 8); txt(l, 0, 4, 76, '#fff', 'center', { stroke: 12, strokeColor: K.ink }); const w = tw(v, 26) + 30; rr(-w / 2, 56, w, 44, 22); fillStroke(win ? K.gold : '#fff', 5, K.ink); txt(v, 0, 79, 26, K.ink); });
      ctx.globalAlpha = 1;
      names.forEach((n, j) => namePill(x, 862 + j * 50, pop(t, .45 + (i * 2 + j) * .12, .25) * out, n, '#fff'));
    });
    withT(540, 740, pop(t, .2) * out, () => txt('VS', 0, 0, 44, '#fff', 'center', { stroke: 10, strokeColor: K.ink }));
    withT(540, 652, pop(t, .35) * out, () => { const tx = '⭐ LOS PRIMEROS EN VOTAR'; const w = tw(tx, 24) + 34; rr(-w / 2, -21, w, 42, 21); fillStroke(K.gold, 4, K.ink); txt(tx, 0, 2, 24, K.ink); });
  }
  // HOOK 2 — 300 pairs with all your money
  if (t > 2.25 && t < 6.4) {
    const out = 1 - seg(t, 6.0, 6.35);
    withT(540, 600, pop(t, 2.3, .3) * out, () => txt('COMPRAS', 0, 0, 92, '#fff', 'center', { stroke: 18, strokeColor: K.ink }), -.04);
    withT(540, 745, pop(t, 2.55, .35) * out * (1 + .04 * Math.sin(t * 7)), () => txt('300 PARES', 0, 0, 150, K.gold, 'center', { stroke: 22, strokeColor: K.ink }), -.04);
    for (let i = 0; i < 9; i++) coinFly(540, 214, 200, 1040, seg(t, 4.0 + i * .09, 4.7 + i * .09));
  }
  // month end
  if (t > 30.9 && t < 33.1) {
    const o = 1 - seg(t, 32.8, 33.1);
    burst(540, 570, pop(t, 31.0) * o, -.05, '¡$25.000!', 104, K.green, '#fff', 5); confetti(t, 31.0, 120, 6, [K.gold, K.pink, K.green, '#fff', K.blue]);
    if (t > 31.6) withT(540, 705, pop(t, 31.6) * o, () => { const tx = 'DE $9.000 A $25.000 EN 1 MES', w = tw(tx, 34) + 56; rr(-w / 2, -34, w, 68, 34); fillStroke('#fff', 6, K.ink); txt(tx, 0, 2, 34, K.ink); });
  }
  // real-world payoff: economies of scale
  if (t > 33.0 && t < 41.3) {
    const s = pop(t, 33.1, .35) * (1 - seg(t, 41.0, 41.3));
    panel(540, 770, 880, 620, s, () => {
      rr(-170, -330, 340, 64, 32); fillStroke(K.gold, 6, K.ink); txt('DATO REAL', 0, -297, 36, K.ink);
      scaleBars(t);
      if (t > 36.85) withT(0, 205, pop(t, 36.85), () => txt('ECONOMÍA DE ESCALA', 0, 0, 62, K.gold, 'center', { stroke: 12, strokeColor: K.ink }));
      if (t > 38.9) { withT(-300, 262, pop(t, 38.9), () => cart(0, 0, .55)); withT(30, 268, pop(t, 39.0), () => txt('el secreto de los súper gigantes', 0, 0, 30, '#556', 'center', { weight: 800 })); }
    }, -.015, K.gold);
  }
  // option cards
  const act = optAct(t);
  if (act >= 0) {
    const b = BR5[act], t0 = OPT_T[act];
    panel(540, 600, 820, 240, pop(t, t0, .25), () => {
      circle(-290, 0, 88, b.col + '33', 0); withT(-290, 0, 1.05, () => optIcon(act));
      circle(-170, -62, 32, b.col, 6); txt(b.L, -170, -60, 42, '#fff', 'center', { stroke: 8, strokeColor: K.ink });
      txt(b.name, -124, -60, b.name.length > 15 ? 34 : b.name.length > 12 ? 38 : 44, K.ink, 'left');
      txt(b.l1, -170, 10, 34, '#445', 'left', { weight: 800 }); txt(b.l2, -170, 58, 34, '#445', 'left', { weight: 800 });
    }, -.015, b.col);
  }
  // end screen: vote + subscribe
  const E = OPT_T[4];
  if (t > E) {
    burst(540, 590, pop(t, E + .1), -.04, '¿QUÉ HACES?', 74, K.pink, K.gold, 9);
    const st = eOut(seg(t, E + .6, E + .9)); if (st > 0) { ctx.globalAlpha = st; rr(110, 760, 860, 250, 34); fillStroke('rgba(22,32,46,.85)', 6, K.ink); ctx.globalAlpha = 1; }
    BR5.forEach((b, i) => {
      const s = pop(t, E + .7 + i * .15); if (s <= 0) return;
      withT(220 + i * 213, 860, s, () => { circle(5, 7, 66, 'rgba(0,0,0,.3)', 0); circle(0, 0, 66, b.col, 8); txt(b.L, 0, 5, 88, '#fff', 'center', { stroke: 12, strokeColor: K.ink }); txt(b.short, 0, 100, b.short.length > 8 ? 22 : 26, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); });
    });
    const swap = E + 2.2;
    if (t > E + 1.0 && t < swap) withT(478, 1075, pop(t, E + 1.0) * (1 + .03 * Math.sin(t * 6)), () => { const tx = '⭐ LOS PRIMEROS SALEN EN EL CAP. 6'; const w = tw(tx, 32) + 50; rr(-w / 2, -32, w, 64, 32); fillStroke(K.gold, 6, K.ink); txt(tx, 0, 2, 32, K.ink); });
    if (t >= swap) {
      const clickT = swap + .9, pressed = t > clickT && t < clickT + .25, done = t >= clickT;
      withT(478, 1075, pop(t, swap) * (pressed ? .92 : 1), () => {
        const tx = done ? 'SUSCRITO ✓' : 'SUSCRÍBETE', w = tw(tx, 36) + 110;
        rr(-w / 2, -36, w, 72, 36); fillStroke(done ? '#3a3f4d' : '#ff2d2d', 6, K.ink); bell(-w / 2 + 44, -4, .8); txt(tx, 22, 2, 36, '#fff');
      });
      const hu = eInOut(seg(t, swap + .2, clickT)); // a hand cursor taps the button
      if (t < clickT + 1.2) withT(lerp(760, 560, hu), lerp(1260, 1105, hu), 1, () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 64); ctx.lineTo(16, 50); ctx.lineTo(28, 76); ctx.lineTo(40, 70); ctx.lineTo(28, 46); ctx.lineTo(48, 46); ctx.closePath(); fillStroke('#fff', 5, K.ink); });
    }
  }
}
