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
  // savings chip (left of the money pill)
  if (t >= SAVE[0][0]) {
    const sv = saveAt(t), hs = SAVE.length > 1 && t > SAVE[1][0] && t < SAVE[1][0] + 1.2, cs = (SAVE[0][0] <= 0 ? 1 : pop(t, SAVE[0][0], .4)) * (hs ? 1 + .12 * Math.sin(Math.PI * seg(t - SAVE[1][0], 0, .5)) : 1);
    withT(222, 214, cs, () => { rr(-102, -38, 204, 76, 38); fillStroke('#fff', 6, hs ? K.red : K.ink); withT(-62, 4, .25, () => piggy(0, 0, 1)); txt(money(sv), 30, 2, 36, hs ? K.red : K.purple); });
  }
  const p = clamp(Math.log10(v / 100) / 4);
  rr(360, 278, 300, 18, 9); fillStroke('rgba(20,30,46,.8)', 5, K.ink); rr(364, 282, Math.max(10, 292 * p), 10, 5); ctx.fillStyle = K.green; ctx.fill();
  txt('META $1M', 672, 288, 22, K.gold, 'left', { stroke: 7, strokeColor: K.ink });
  const cap = 'TU CAMINO AL MILLÓN · CAP. 4', cw = tw(cap, 26) + 44;
  rr(540 - cw / 2, 316, cw, 48, 24); fillStroke('#fff', 5, K.ink); txt(cap, 540, 341, 26, K.ink);
  ctx.restore();
  // vote reminder (pulses)
  const vb = 'VOTA: LOS PRIMEROS SALEN EN EL CAP. 5', vw = tw(vb, 24) + 70, pul = 1 + .04 * Math.sin(t * 5);
  withT(540, 392 + (1 - k) * -300, pul, () => { rr(-vw / 2, -22, vw, 44, 22); fillStroke(K.red, 5, K.ink); rr(-vw / 2 + 14, -12, 26, 24, 4); fillStroke('#fff', 3, K.ink); ctx.beginPath(); ctx.moveTo(-vw / 2 + 19, 0); ctx.lineTo(-vw / 2 + 26, 7); ctx.lineTo(-vw / 2 + 36, -6); ctx.lineWidth = 4; ctx.strokeStyle = K.green; ctx.stroke(); txt(vb, 18, 2, 24, '#fff'); });
}
function deltaFloat(t) {
  for (const [t0, lab, col, show] of DELTAS) { if (show === false || t < t0 || t > t0 + 1.5) continue; const u = seg(t, t0, t0 + 1.5); ctx.globalAlpha = 1 - seg(u, .65, 1); withT(540, 562 - eOut(seg(u, 0, .4)) * 22, 1 + .2 * (1 - seg(u, 0, .2)), () => txt(lab, 0, 0, 64, col, 'center', { stroke: 14, strokeColor: K.ink })); ctx.globalAlpha = 1; }
}
// captions: short punchy chunks (≤4 words), centred left of the YouTube buttons, above the title area
const CAP_X = 540, CAP_Y = 1210, CAP_W = 580, CAP_SIZE = 62;
function chunkify(words) {
  const sp = tw(' ', CAP_SIZE) + 12, ch = []; let cur = [], w = 0;
  words.forEach((wd, i) => {
    const ww = tw(wd, CAP_SIZE);
    if (cur.length && (w + sp + ww > CAP_W || cur.length >= 4)) { ch.push(cur); cur = []; w = 0; }
    w += (cur.length ? sp : 0) + ww; cur.push(i);
    if (/[,.…:!?]$/.test(wd) && cur.length >= 2 && i < words.length - 1) { ch.push(cur); cur = []; w = 0; }
  });
  if (cur.length) ch.push(cur);
  return ch;
}
function drawChunk(words, idx, act, tStart, T) {
  const sp = tw(' ', CAP_SIZE) + 12, ws = idx.map(i => tw(words[i], CAP_SIZE)), total = ws.reduce((a, b) => a + b, 0) + sp * (idx.length - 1);
  withT(CAP_X, CAP_Y, pop(T, tStart - .04, .16), () => {
    rr(-total / 2 - 26, -46, total + 52, 92, 18); fillStroke('#ffffff', 7, K.ink);
    let x = -total / 2;
    idx.forEach((i, k) => { if (i === act) { rr(x - 8, -36, ws[k] + 16, 72, 12); ctx.fillStyle = K.gold; ctx.fill(); } txt(words[i], x + ws[k] / 2, 2, CAP_SIZE, K.ink); x += ws[k] + sp; });
  });
}
function drawCaptionTimed(text, wt, t1, T) {
  const words = text.split(' '); let act = 0; wt.forEach((w, i) => { if (T >= w - .03) act = i; });
  const ch = chunkify(words), c = ch.find(c => c.includes(act)) || ch[0];
  drawChunk(words, c, act, wt[c[0]], T);
}
function captionsStory(t) {
  const c = CAPS.find(c => t >= c[0] && t < c[1] + .12); if (!c) return;
  const words = c[2].split(' '), lens = words.map(w => w.length + 2), tot = lens.reduce((a, b) => a + b, 0);
  let acc = 0; const wt = words.map((w, i) => { const v = c[0] + (c[1] - c[0]) * acc / tot; acc += lens[i]; return v; });
  drawCaptionTimed(c[2], wt, c[1], t);
}

