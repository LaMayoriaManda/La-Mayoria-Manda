// ----- scene props -----
function shelfWall() { for (let r = 0; r < 4; r++) { rr(40, 520 + r * 190, 1000, 20, 6); fillStroke('#6b5b4b', 5, K.ink); for (let c = 0; c < 6; c++) shoeBox(120 + c * 168, 480 + r * 190, .95); } }
function sneaker(x, y, s, col = K.orange, rot = 0, logoOK = true) {
  withT(x, y, s, () => {
    ctx.beginPath(); ctx.moveTo(-110, 40); ctx.lineTo(-100, -30); ctx.quadraticCurveTo(-60, -20, -40, -60); ctx.lineTo(20, -20); ctx.quadraticCurveTo(100, -6, 116, 30); ctx.lineTo(116, 46); ctx.lineTo(-110, 46); ctx.closePath(); fillStroke(col, 7, K.ink);
    rr(-116, 38, 236, 22, 10); fillStroke('#fff', 6, K.ink);
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-58 + k * 18, -24 + k * 6); ctx.lineTo(-40 + k * 18, -10 + k * 6); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke(); }
    ctx.save(); ctx.translate(20, 14); if (!logoOK) ctx.rotate(.7);
    starPath(0, 0, 16); fillStroke(logoOK ? '#fff' : '#ffef9a', 4, K.ink); ctx.restore();
  }, rot);
}
function phoneUI(x, y, s, fn) {
  withT(x, y, s, () => {
    ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(-232, -412, 480, 820, 60); ctx.fill();
    rr(-240, -420, 480, 820, 60); fillStroke('#14121c', 8, K.ink);
    rr(-218, -398, 436, 776, 44); ctx.fillStyle = '#f4f6fb'; ctx.fill();
    ctx.save(); rr(-218, -398, 436, 776, 44); ctx.clip(); fn(); ctx.restore();
    rr(-60, -394, 120, 26, 13); ctx.fillStyle = '#14121c'; ctx.fill();
  });
}
function stamp(x, y, s, text, col, rot = -.12) {
  if (s <= 0) return;
  withT(x, y, s, () => { const w = tw(text, 54) + 60; rr(-w / 2, -46, w, 92, 14); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = col; ctx.stroke(); txt(text, 0, 3, 54, col); }, rot);
}
function priceTag(x, y, s, label, val, col, strike = null) {
  withT(x, y, s, () => {
    ctx.beginPath(); ctx.moveTo(-120, -110); ctx.lineTo(120, -110); ctx.lineTo(120, 90); ctx.lineTo(0, 140); ctx.lineTo(-120, 90); ctx.closePath(); fillStroke(K.paper, 7, K.ink); circle(0, -80, 11, K.ink, 0);
    txt(label, 0, -40, 26, '#667'); txt(val, 0, 16, 66, col);
    if (strike) { txt(strike, 0, 70, 32, '#aab'); ctx.beginPath(); ctx.moveTo(-50, 72); ctx.lineTo(50, 68); ctx.lineWidth = 5; ctx.strokeStyle = K.red; ctx.stroke(); }
  }, Math.sin(Date.now() * 0) * 0);
}
function sceneTag(text, col = K.ink) { const w = tw(text, 32) + 56; withT(540, 458, 1, () => { rr(-w / 2, -32, w, 64, 32); fillStroke(col, 6, K.ink); txt(text, 0, 2, 32, '#fff'); }); }

