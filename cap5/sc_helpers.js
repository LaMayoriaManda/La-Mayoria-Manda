function desk(col = '#c98b4f', col2 = '#a8693a') { rr(60, 1100, 960, 60, 12); fillStroke(col, 7, K.ink); rr(80, 1160, 920, 180, 10); fillStroke(col2, 7, K.ink); }
function tumbleweed(x, y, r, a) {
  withT(x, y, 1, () => { for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.ellipse(0, 0, r, r * (.35 + (k % 3) * .2), k * .7, 0, 7); ctx.lineWidth = 5; ctx.strokeStyle = '#a8793f'; ctx.stroke(); } ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.lineWidth = 6; ctx.strokeStyle = '#7a5428'; ctx.stroke(); }, a);
}
function buildStreet() {
  return onCanvas(off(W, H), () => {
    const g = ctx.createLinearGradient(0, 0, 0, 1290); g.addColorStop(0, '#8fd3ff'); g.addColorStop(1, '#dcf3ff'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1300);
    for (const [x, y, w, col] of [[-30, 560, 300, '#ffb3a7'], [262, 420, 290, '#ffe08a'], [544, 500, 290, '#a7d8ff'], [826, 380, 290, '#c7b3ff']]) {
      rr(x, y, w, 1300 - y, 0); fillStroke(col, 7, K.ink); rr(x - 10, y - 24, w + 20, 30, 6); fillStroke('#ffffff', 6, K.ink);
      for (let wy = y + 60; wy < 1170; wy += 130) for (let wx = x + 44; wx < x + w - 60; wx += 92) { rr(wx, wy, 52, 72, 6); fillStroke('#fffbe8', 5, K.ink); }
    }
    rr(-10, 1290, W + 20, 34, 0); fillStroke('#c9ccd6', 6, K.ink);
    ctx.fillStyle = '#7d8494'; ctx.fillRect(0, 1324, W, H - 1324);
    ctx.setLineDash([70, 50]); ctx.lineWidth = 12; ctx.strokeStyle = '#f4f4f4'; ctx.beginPath(); ctx.moveTo(0, 1560); ctx.lineTo(W, 1560); ctx.stroke(); ctx.setLineDash([]);
  });
}
function flashCut(lt, at) { const u = seg(lt, at, at + .22); if (u > 0 && u < 1) { ctx.globalAlpha = 1 - u; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; } }
