// ----- HUD (inside the safe zone) -----
function hud(t) {
  const k = eOut(seg(t, 0, .5));
  ctx.save(); ctx.translate(0, (1 - k) * -300);
  const v = moneyAt(t), d = lastDelta(t), hot = d && t - d[0] < 1.2;
  const ps = hot ? 1 + .1 * Math.sin(Math.PI * seg(t - d[0], 0, .5)) : 1;
  withT(540, 214, ps, () => {
    ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(-190, -52, 400, 108, 54); ctx.fill();
    rr(-200, -58, 400, 108, 54); fillStroke('#1d2b3a', 7, hot ? d[2] : K.gold);
    circle(-142, -4, 36, K.gold, 6); txt('$', -142, -1, 44, '#c98a12');
    txt(money(v), 32, -2, 62, hot ? d[2] : '#fff');
  });
  const p = clamp(Math.log10(v / 100) / 4);
  rr(360, 278, 300, 18, 9); fillStroke('rgba(20,30,46,.8)', 5, K.ink); rr(364, 282, Math.max(10, 292 * p), 10, 5); ctx.fillStyle = K.green; ctx.fill();
  txt('META $1M', 672, 288, 22, K.gold, 'left', { stroke: 7, strokeColor: K.ink });
  const cap = 'TU CAMINO AL MILLÓN · CAP. 2', cw = tw(cap, 26) + 44;
  rr(540 - cw / 2, 316, cw, 48, 24); fillStroke('#fff', 5, K.ink); txt(cap, 540, 341, 26, K.ink);
  ctx.restore();
  // vote reminder (pulses)
  const vb = 'VOTA AL FINAL EN LOS COMENTARIOS', vw = tw(vb, 24) + 70, pul = 1 + .04 * Math.sin(t * 5);
  withT(540, 392 + (1 - k) * -300, pul, () => { rr(-vw / 2, -22, vw, 44, 22); fillStroke(K.red, 5, K.ink); rr(-vw / 2 + 14, -12, 26, 24, 4); fillStroke('#fff', 3, K.ink); ctx.beginPath(); ctx.moveTo(-vw / 2 + 19, 0); ctx.lineTo(-vw / 2 + 26, 7); ctx.lineTo(-vw / 2 + 36, -6); ctx.lineWidth = 4; ctx.strokeStyle = K.green; ctx.stroke(); txt(vb, 18, 2, 24, '#fff'); });
}
function deltaFloat(t) {
  for (const [t0, lab, col] of DELTAS) { if (t < t0 || t > t0 + 1.5) continue; const u = seg(t, t0, t0 + 1.5); ctx.globalAlpha = 1 - seg(u, .65, 1); withT(540, 562 - eOut(seg(u, 0, .4)) * 22, 1 + .2 * (1 - seg(u, 0, .2)), () => txt(lab, 0, 0, 64, col, 'center', { stroke: 14, strokeColor: K.ink })); ctx.globalAlpha = 1; }
}
// captions: centred left of the YouTube buttons, above the title area
const CAP_X = 478, CAP_Y = 1215, CAP_W = 690;
function drawCaption(c, T, act) {
  const words = c.text.split(' '), size = 52;
  const sp = tw(' ', size) + 12, ws = words.map(w => tw(w, size));
  const lines = [[]]; let lw = 0;
  words.forEach((w, i) => { if (lw + ws[i] > CAP_W && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(i); lw += ws[i] + sp; });
  withT(CAP_X, CAP_Y, pop(T, c.t0 - .05, .2), () => {
    lines.forEach((ln, li) => {
      const total = ln.reduce((a, i) => a + ws[i], 0) + sp * (ln.length - 1);
      let x = -total / 2; const y = (li - (lines.length - 1) / 2) * 72;
      rr(-total / 2 - 24, y - 38, total + 48, 76, 16); fillStroke('#ffffff', 6, K.ink);
      for (const i of ln) { if (i === act) { rr(x - 7, y - 29, ws[i] + 14, 58, 11); ctx.fillStyle = K.gold; ctx.fill(); } txt(words[i], x + ws[i] / 2, y + 2, size, K.ink); x += ws[i] + sp; }
    });
  });
}
function captionsStory(t) {
  const c = CAPS.find(c => t >= c[0] && t < c[1] + .12); if (!c) return;
  const words = c[2].split(' '), lens = words.map(w => w.length + 2), tot = lens.reduce((a, b) => a + b, 0);
  let acc = 0, act = 0; words.forEach((w, i) => { if (t >= c[0] + (c[1] - c[0]) * acc / tot) act = i; acc += lens[i]; });
  drawCaption({ text: c[2], t0: c[0] }, t, act);
}

