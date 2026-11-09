// ----- HUD (inside the safe zone); hidden during the hook so the premise reads clean -----
const EP_LABEL = '$100 → $1M · EP. 1', VOTE_LABEL = 'COMMENT TO VOTE · FIRST VOTERS IN EP. 2';
function hud(t) {
  if (t < HOOK_END) return;
  const k = eOut(seg(t, HOOK_END, HOOK_END + .5));
  ctx.save(); ctx.translate(0, (1 - k) * -300);
  const v = moneyAt(t), d = lastDelta(t), hot = d && t - d[0] < 1.2 && t >= d[0];
  const ps = hot ? 1 + .14 * Math.sin(Math.PI * seg(t - d[0], 0, .5)) : 1;
  withT(540, 214, ps, () => {
    ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(-190, -52, 400, 108, 54); ctx.fill();
    rr(-200, -58, 400, 108, 54); fillStroke('#1d2b3a', 7, hot ? d[2] : K.gold);
    circle(-142, -4, 36, K.gold, 6); txt('$', -142, -1, 44, '#c98a12');
    txt(money(v), 32, -2, 62, hot ? d[2] : '#fff');
  });
  const p = clamp(Math.log10(v / 100) / 4);
  rr(360, 278, 300, 18, 9); fillStroke('rgba(20,30,46,.8)', 5, K.ink); rr(364, 282, Math.max(10, 292 * p), 10, 5); ctx.fillStyle = K.green; ctx.fill();
  txt('GOAL $1M', 672, 288, 22, K.gold, 'left', { stroke: 7, strokeColor: K.ink });
  const cw = tw(EP_LABEL, 26) + 44;
  rr(540 - cw / 2, 316, cw, 48, 24); fillStroke('#fff', 5, K.ink); txt(EP_LABEL, 540, 341, 26, K.ink);
  ctx.restore();
  // vote reminder (pulses) — hidden while a scene tag sits there
  if (DIVE_K > .5) return;
  const vw = tw(VOTE_LABEL, 24) + 70, pul = 1 + .04 * Math.sin(t * 5);
  withT(540, 392 + (1 - k) * -300, pul, () => { rr(-vw / 2, -22, vw, 44, 22); fillStroke(K.red, 5, K.ink); rr(-vw / 2 + 14, -12, 26, 24, 4); fillStroke('#fff', 3, K.ink); ctx.beginPath(); ctx.moveTo(-vw / 2 + 19, 0); ctx.lineTo(-vw / 2 + 26, 7); ctx.lineTo(-vw / 2 + 36, -6); ctx.lineWidth = 4; ctx.strokeStyle = K.green; ctx.stroke(); txt(VOTE_LABEL, 18, 2, 24, '#fff'); });
}
function deltaFloat(t) {
  for (const [t0, lab, col, show] of DELTAS) { if (show === false || t < t0 || t > t0 + 1.5) continue; const u = seg(t, t0, t0 + 1.5); ctx.globalAlpha = 1 - seg(u, .65, 1); withT(540, 562 - eOut(seg(u, 0, .4)) * 22, 1 + .2 * (1 - seg(u, 0, .2)), () => txt(lab, 0, 0, 64, col, 'center', { stroke: 14, strokeColor: K.ink })); ctx.globalAlpha = 1; }
}
// captions: ONE big word at a time, dead centre (the viral "word pop" style)
const CAP_X = 540, CAP_Y = 1165, CAP_SIZE = 96, CAP_MAXW = 640;
const KEYW = new Set(['million', 'comments', 'you', 'pawn', 'every', 'majority', 'rules', 'terrible', 'all', 'lemonade', 'safe', 'slow', 'broken', 'phone', 'fix', 'flip', 'poll', 'letter', 'first', 'voters', 'subscribe', 'move', 'candy', 'double', 'eat', 'comment']);
function drawCaptionTimed(text, wt, t1, T) {
  const words = text.split(' ').filter(Boolean); let act = 0; wt.forEach((w, i) => { if (T >= w - .03) act = i; });
  const w = words[act], bare = w.replace(/[¡!¿?.,…:;«»"]/g, ''), key = /[\d$]/.test(w) || KEYW.has(bare.toLowerCase()) || bare === 'A' || bare === 'B' || bare === 'C' || (bare === bare.toUpperCase() && bare.length > 2);
  const size = Math.min(CAP_SIZE, CAP_SIZE * CAP_MAXW / Math.max(1, tw(w, CAP_SIZE)));
  withT(CAP_X, CAP_Y, pop(T, wt[act] - .03, .14), () => txt(w, 0, 0, size, key ? K.gold : '#fff', 'center', { stroke: Math.round(size * .22), strokeColor: K.ink }), (act % 2 ? .025 : -.025));
}
function captionsStory(t) {
  const c = CAPS.find(c => t >= c[0] && t < c[1] + .12); if (!c) return;
  const words = c[2].split(' '), lens = words.map(w => w.length + 2), tot = lens.reduce((a, b) => a + b, 0);
  let acc = 0; const wt = words.map((w, i) => { const v = c[0] + (c[1] - c[0]) * acc / tot; acc += lens[i]; return v; });
  drawCaptionTimed(c[2], wt, c[1], t);
}
