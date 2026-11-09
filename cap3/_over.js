// ----- overlays -----
function overlays(t) {
  // vote result
  if (t > .4 && t < 4.2) {
    const s = pop(t, .4, .4) * (1 - seg(t, 3.9, 4.2));
    panel(540, 690, 700, 330, s, () => {
      txt('RESULTADO DE TU VOTO', 0, -124, 30, '#556');
      const V = [['A', 0, K.blue], ['B', 1, K.pink], ['C', 0, K.orange], ['D', 5, K.purple]];
      V.forEach(([L, n, col], i) => {
        const y = -64 + i * 52, w = 360 * (n / 5) * eOut(seg(t, .7 + i * .1, 1.4 + i * .1));
        circle(-270, y, 20, col, 4); txt(L, -270, y + 1, 24, '#fff');
        rr(-230, y - 16, 380, 32, 16); ctx.fillStyle = '#eee'; ctx.fill(); if (w > 2) { rr(-230, y - 16, Math.max(32, w), 32, 16); ctx.fillStyle = col; ctx.fill(); }
        txt(String(n), 190, y + 1, 28, K.ink, 'left');
      });
      if (t > 1.1) withT(150, 150, pop(t, 1.1), () => { rr(-150, -30, 300, 60, 30); fillStroke(K.purple, 5, K.ink); txt('¡GANÓ LA D!', 0, 2, 32, '#fff'); });
    }, -.02, K.purple);
  }
  // surprise card on the board: BLACK FRIDAY
  if (t > 14.1 && t < 16.9) {
    const f = seg(t, 15.0, 15.6), sx = Math.abs(Math.cos(Math.PI * f)), front = f > .5, s = pop(t, 14.1) * (1 - seg(t, 16.6, 16.9));
    withT(540, 760, s, () => {
      ctx.scale(Math.max(.02, sx), 1);
      ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(-200, -250, 420, 520, 30); ctx.fill();
      rr(-210, -260, 420, 520, 30); fillStroke(front ? K.paper : K.purple, 8, K.ink);
      if (!front) txt('?', 0, 0, 220, '#fff', 'center', { stroke: 16, strokeColor: K.ink });
      else {
        txt('CARTA SORPRESA', 0, -214, 30, '#889');
        rr(-170, -176, 340, 190, 24); fillStroke('#14111b', 7, K.ink); txt('BLACK', 0, -122, 70, '#fff'); txt('FRIDAY', 0, -46, 70, K.gold);
        withT(150, -170, 1, () => { circle(0, 0, 44, K.red, 6); txt('%', 0, 3, 50, '#fff'); }, .2);
        txt('¡TODO EN', 0, 76, 46, K.ink); txt('OFERTA!', 0, 128, 52, K.pink, 'center', { stroke: 10, strokeColor: K.ink });
        rr(-130, 182, 260, 56, 28); fillStroke(K.green, 5, K.ink); txt('VENTAS ↑↑', 0, 211, 32, '#fff');
      }
    }, -.04);
  }
  // month end
  if (t > 31.7 && t < 35.5) {
    const s = pop(t, 32.0) * (1 - seg(t, 35.1, 35.5));
    burst(540, 680, s, -.06, '¡$3.900!', 110, K.green, '#fff', 5); confetti(t, 32.0, 120, 6, [K.gold, K.pink, K.green, '#fff', K.blue]);
    withT(540, 880, pop(t, 32.6) * (1 - seg(t, 35.1, 35.5)), () => { const a = 'NEGOCIO $3.000', b = 'AHORRO $900', wa = tw(a, 34) + 40, wb = tw(b, 34) + 40, g = 20, x0 = -(wa + wb + g) / 2;
      rr(x0, -32, wa, 64, 32); fillStroke(K.orange, 6, K.ink); txt(a, x0 + wa / 2, 2, 34, '#fff'); rr(x0 + wa + g, -32, wb, 64, 32); fillStroke(K.purple, 6, K.ink); txt(b, x0 + wa + g + wb / 2, 2, 34, '#fff'); });
  }
  // option cards
  const act = optAct(t);
  if (act >= 0) {
    const b = BR3[act], t0 = OPT_T[act];
    panel(540, 600, 820, 240, pop(t, t0, .3), () => {
      circle(-290, 0, 88, b.col + '33', 0); withT(-290, 0, 1.05, () => optIcon(act));
      circle(-170, -62, 32, b.col, 6); txt(b.L, -170, -60, 42, '#fff', 'center', { stroke: 8, strokeColor: K.ink });
      txt(b.name, -124, -60, 44, K.ink, 'left');
      txt(b.l1, -170, 10, 34, '#445', 'left', { weight: 800 }); txt(b.l2, -170, 58, 34, '#445', 'left', { weight: 800 });
    }, -.015, b.col);
  }
  // end screen
  if (t > 48.3) {
    burst(540, 600, pop(t, 48.4), -.04, '¿QUÉ HACES?', 74, K.pink, K.gold, 9);
    const st = eOut(seg(t, 49.2, 49.5)); if (st > 0) { ctx.globalAlpha = st; rr(110, 770, 860, 250, 34); fillStroke('rgba(22,32,46,.85)', 6, K.ink); ctx.globalAlpha = 1; }
    BR3.forEach((b, i) => {
      const s = pop(t, 49.3 + i * .15); if (s <= 0) return;
      const bt = LETTER_T[i], bump = t > bt && t < bt + .5 ? Math.sin(Math.PI * (t - bt) / .5) * .22 : 0;
      withT(220 + i * 213, 870, s * (1 + bump), () => { circle(5, 7, 66, 'rgba(0,0,0,.3)', 0); circle(0, 0, 66, b.col, 8); txt(b.L, 0, 5, 88, '#fff', 'center', { stroke: 12, strokeColor: K.ink }); txt(b.short, 0, 100, 26, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); });
    });
  }
}

