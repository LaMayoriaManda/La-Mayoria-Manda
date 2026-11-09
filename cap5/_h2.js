function oldTile5(T) {
  const { x, y } = T;
  if (T.t === 'plus') { tileBlock(x, y, '#5fd38a', '#2f9e5a'); txt(T.v, x, y, 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
  if (T.t === 'month') { tileBlock(x, y, '#5fd38a', '#2f9e5a'); txt('FIN DE MES', x, y - 22, 28, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); txt(T.v, x, y + 22, 40, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
}
function storeIcon(w = 1, awn = K.red) { // little shop with a striped awning
  withT(0, 0, w, () => {
    rr(-56, -30, 112, 78, 8); fillStroke('#fff7e8', 6, K.ink); rr(-18, 4, 36, 44, 4); fillStroke('#8fd3ff', 5, K.ink);
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-60 + k * 30, -44); ctx.lineTo(-30 + k * 30, -44); ctx.lineTo(-30 + k * 30, -22); ctx.arc(-45 + k * 30, -22, 15, 0, Math.PI); ctx.closePath(); fillStroke(k % 2 ? '#fff' : awn, 4, K.ink); }
    rr(-62, -60, 124, 20, 6); fillStroke(awn, 5, K.ink);
  });
}
function optIcon(i) { // chapter 5 fork icons
  if (i === 0) storeIcon(.95, K.blue);
  if (i === 1) { // shipping container
    rr(-70, -44, 140, 88, 6); fillStroke('#e8742c', 6, K.ink);
    for (let k = -50; k <= 50; k += 20) { ctx.beginPath(); ctx.moveTo(k, -36); ctx.lineTo(k, 36); ctx.lineWidth = 4; ctx.strokeStyle = '#a84a12'; ctx.stroke(); }
    txt('x3000', 0, 4, 30, '#fff', 'center', { stroke: 8, strokeColor: K.ink });
  }
  if (i === 2) { // star with a megaphone-ish phone
    starPath(0, 0, 58); fillStroke(K.gold, 6, K.ink); rr(-20, -30, 40, 64, 8); fillStroke('#1d1b26', 5, K.ink); circle(0, -8, 9, K.red, 0);
  }
  if (i === 3) { // crypto coin with a wild chart
    circle(0, 0, 56, '#f7b731', 7); circle(0, 0, 40, '#ffd36a', 4);
    ctx.beginPath(); ctx.moveTo(-26, 18); ctx.lineTo(-10, -6); ctx.lineTo(2, 8); ctx.lineTo(24, -26); ctx.lineWidth = 7; ctx.strokeStyle = K.green; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24, -26); ctx.lineTo(30, 26); ctx.lineWidth = 7; ctx.strokeStyle = K.red; ctx.stroke();
  }
}
// 300 boxes fall onto the board beside tile A in the hook (5-4-3-2-1 pile)
const PILE = []; [5, 4, 3, 2, 1].forEach((m, r) => { for (let c = 0; c < m; c++) PILE.push([40 + (c - (m - 1) / 2) * 70, -3870 - r * 40]); });
const PILE_T = i => 2.6 + i * .08;
function drawPile(t) {
  PILE.forEach(([x, y], i) => {
    const t0 = PILE_T(i), u = seg(t, t0, t0 + .26); if (u <= 0) return;
    const sq = t > t0 + .26 && t < t0 + .42 ? 1 - .18 * Math.sin(Math.PI * seg(t, t0 + .26, t0 + .42)) : 1;
    withT(x, lerp(y - 760, y, u * u), 1, () => { ctx.scale(1 / Math.sqrt(sq), sq); shoeBox(0, 0, .52); });
  });
  if (t > 3.9) withT(40, -4120, pop(t, 3.9), () => { rr(-72, -32, 144, 64, 32); fillStroke(K.gold, 6, K.ink); txt('x300', 0, 2, 40, K.ink); });
}
function stateTile(x, y, t, t1, t2, mid, res) { // '?' until the pawn lands (t1), then the event tile, then the result (t2)
  if (t < t1) { tileBlock(x, y, '#ffffff', '#c9c9d4'); txt('?', x, y, 80, '#b0b0c0'); return; }
  if (t < t2) { withT(x, y, pop(t, t1, .3), mid); return; }
  withT(x, y, pop(t, t2, .35), () => { tileBlock(0, 0, '#5fd38a', '#2f9e5a'); txt(res, 0, 0, res.length > 7 ? 40 : 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); });
}
function drawWorld(t) {
  ctx.drawImage(BG.world, WX0, WY0);
  ctx.setLineDash([4, 40]); ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(255,255,255,.7)';
  for (const b of BR5) { ctx.beginPath(); ctx.moveTo(b.pts[2][0], b.pts[2][1]); ctx.quadraticCurveTo((b.pts[2][0] + TROPHY[0]) / 2, -6000, TROPHY[0], TROPHY[1] + 80); ctx.stroke(); }
  ctx.setLineDash([]);
  trophy(TROPHY[0], TROPHY[1], 1, t);
  // chapter 4 (visited)
  road([OLD4[0].x, OLD4[0].y], [OLD4[1].x, OLD4[1].y]); road([OLD4[1].x, OLD4[1].y], F4);
  for (const T of OLD4) { oldTile5(T); check(T.x + 82, T.y - 58); }
  // fourth fork: A won 5–3
  BR4.forEach((b, i) => { const lose = i > 0 && t > XT; road(F4, b.p, 80, lose ? '#d9d2bf' : '#f4e6c8', i === 0 && t > XT && t < 6.3 ? K.blue + '88' : null); });
  road(A5, P1, 70); road(P1, P2, 70); road(P2, MONTH5, 70); road(MONTH5, F5);
  tileBlock(F4[0], F4[1], '#2b2b4a', '#16162a', 230, 160); starPath(F4[0], F4[1] - 14, 34); fillStroke(K.gold, 5, K.ink); txt('CRUCE 4', F4[0], F4[1] + 42, 28, '#fff');
  // the new path (far → near)
  if (t < 30.9) { tileBlock(MONTH5[0], MONTH5[1], '#ffffff', '#c9c9d4'); txt('?', MONTH5[0], MONTH5[1], 80, '#b0b0c0'); }
  else withT(MONTH5[0], MONTH5[1], pop(t, 30.9, .35), () => oldTile5({ x: 0, y: 0, t: 'month', v: '$25.000' }));
  stateTile(P2[0], P2[1], t, 25.2, 30.0, () => { tileBlock(0, 0, K.purple, '#6a40c9'); withT(0, -8, .62, () => storeIcon(1, K.gold)); txt('x10', 0, 48, 26, '#fff', 'center', { stroke: 7, strokeColor: K.ink }); }, '+$13.000');
  stateTile(P1[0], P1[1], t, 15.9, 24.3, () => { tileBlock(0, 0, K.orange, '#c96f0a'); withT(0, -6, .55, () => boxPyr('')); txt('VENTAS', 0, 50, 24, '#fff', 'center', { stroke: 7, strokeColor: K.ink }); }, '+$12.000');
  for (const [p, tc] of [[P1, 24.7], [P2, 30.4], [MONTH5, 41.25]]) if (t > tc) check(p[0] + 82, p[1] - 58);
  BR4.forEach((b, i) => {
    const [x, y] = b.p;
    if (i === 0) { withT(x, y, 1, () => letterTile('A', K.blue, () => optIcon4(0), t > XT && t < 6.3 ? 1 + .06 * Math.sin(t * 8) : 1)); if (t > 15.4) check(x + 82, y - 58); return; }
    const xs = t < .05 ? 0 : pop(t, XT + i * .08, .3);
    if (xs <= 0) { withT(x, y, 1, () => letterTile(b.L, b.col, () => optIcon4(i))); return; }
    ctx.globalAlpha = .55; tileBlock(x, y, '#b9b9c6', '#8a8a99'); circle(x - 46, y - 8, 40, '#fff', 6); txt(b.L, x - 46, y - 6, 58, '#8a8a99'); ctx.globalAlpha = 1;
    withT(x, y, xs, () => { ctx.beginPath(); ctx.moveTo(-50, -50); ctx.lineTo(50, 50); ctx.moveTo(50, -50); ctx.lineTo(-50, 50); ctx.lineWidth = 16; ctx.strokeStyle = K.ink; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = K.red; ctx.stroke(); });
  });
  drawPile(t);
  // fifth fork
  const act = optAct(t);
  for (let i = 0; i < 4; i++) { const b = BR5[i]; road(b.pts[0], b.pts[1], 80, '#f4e6c8', act === i ? b.col + '88' : null); road(b.pts[1], b.pts[2], 70, '#efe2c4'); }
  tileBlock(F5[0], F5[1], '#2b2b4a', '#16162a', 230, 160); starPath(F5[0], F5[1] - 14, 34); fillStroke(K.gold, 5, K.ink); txt('CRUCE 5', F5[0], F5[1] + 42, 28, '#fff');
  for (let i = 0; i < 4; i++) {
    const b = BR5[i], [x, y] = b.pts[1], on = act === i, s = on ? 1 + .08 * Math.sin(t * 8) : 1;
    const [x2, y2] = b.pts[2]; tileBlock(x2, y2, '#ffffff', '#c9c9d4', 160, 120); txt('?', x2, y2, 70, '#b0b0c0');
    withT(x, y, 1, () => letterTile(b.L, b.col, () => optIcon(i), s));
  }
  const P = hopPos(HOPS, t, F4), face = t < 6.3 ? 'wow' : 'smile';
  pawn(P.pos[0], P.pos[1] - P.lift, 1, P.sq, face, t);
}
