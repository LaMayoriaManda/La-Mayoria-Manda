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
