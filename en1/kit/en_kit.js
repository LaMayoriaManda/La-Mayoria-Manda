// Majority Rules (English channel): avatar 800x800 + banner 2560x1440
const EN = { bg1: '#7cc4ff', bg2: '#1f5fd1', ray: 'rgba(255,255,255,.14)' };
function rays(cx, cy, w, h, c1, c2, c3, R) {
  const g = ctx.createRadialGradient(cx, cy, 40, cx, cy, R); g.addColorStop(0, c1); g.addColorStop(1, c2);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); ctx.fillStyle = c3; const n = 18;
  for (let i = 0; i < n; i++) { const a = i * Math.PI * 2 / n + .1; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 4000, cy + Math.sin(a) * 4000); ctx.lineTo(cx + Math.cos(a + Math.PI / n) * 4000, cy + Math.sin(a + Math.PI / n) * 4000); ctx.closePath(); ctx.fill(); }
}
window.renderAvatar = () => {
  cv.width = 800; cv.height = 800; ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
  rays(400, 430, 800, 800, EN.bg1, EN.bg2, EN.ray, 520);
  spark(230, 120, 18); spark(570, 120, 18); spark(660, 560, 16); spark(140, 560, 14);
  bubble(140, 255, 62, K.blue, 'A'); bubble(400, 118, 62, K.pink, 'B'); bubble(660, 255, 62, '#ff9a1a', 'C');
  pawnChar(400, 740, 2.3, { pose: 'idle', arms: [[-66, -40], [60, -150]], face: 'happy', t: 1 });
  return cv.toDataURL('image/png');
};
window.renderBanner = () => {
  cv.width = 2560; cv.height = 1440; ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
  rays(1280, 720, 2560, 1440, EN.bg1, EN.bg2, EN.ray, 1500);
  // safe area for every device: 1546 x 423 centred (x 507-2053, y 508-931)
  for (const [x, y, r] of [[300, 300, 30], [2250, 360, 26], [420, 1150, 22], [2120, 1100, 30], [1280, 230, 20]]) spark(x, y, r);
  pawnChar(660, 935, 1.45, { pose: 'idle', arms: [[-66, -40], [60, -150]], face: 'happy', t: 1 });
  bubble(550, 612, 42, K.blue, 'A'); bubble(660, 560, 42, K.pink, 'B'); bubble(780, 612, 42, '#ff9a1a', 'C');
  txt('MAJORITY RULES', 1480, 650, 122, '#fff', 'center', { stroke: 26, strokeColor: K.ink });
  const sub = 'THE COMMENTS DECIDE EVERY MOVE', w = tw(sub, 44) + 80;
  rr(1480 - w / 2, 750, w, 88, 44); fillStroke(K.gold, 8, K.ink); txt(sub, 1480, 795, 44, K.ink);
  return cv.toDataURL('image/png');
};
