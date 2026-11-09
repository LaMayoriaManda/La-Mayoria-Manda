const K = { ink: '#16202e', gold: '#ffd23f', green: '#3ccf7a', red: '#ff5a5a', pink: '#ff4f8b', blue: '#4f8cff', orange: '#ff9a1a', purple: '#9b6bff', paper: '#fffaf0', grassA: '#9be07f', grassB: '#7fcf6c' };
const money = v => '$' + String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, window.LANG === 'en' ? ',' : '.');
const PC = { you: [K.pink, '#c2185b'], blue: [K.blue, '#2c63c9'], green: [K.green, '#239a58'], orange: [K.orange, '#c96f0a'], purple: [K.purple, '#6a40c9'], teal: ['#21c4c4', '#168f8f'], yellow: ['#ffc83d', '#c9961a'] };
const ARM = { idle: [[-64, -40], [64, -40]], up: [[-78, -205], [78, -205]], give: [[-62, -40], [104, -110]], hold: [[-40, -78], [40, -78]], sad: [[-38, -24], [38, -24]], umbrella: [[-62, -40], [36, -160]], type: [[-52, -64], [52, -58]] };
function tree(x, y, s, c) { rr(x - 9 * s, y - 40 * s, 18 * s, 44 * s, 5); fillStroke('#8a5a33', 4, K.ink); circle(x, y - 70 * s, 46 * s, c, 5); circle(x - 26 * s, y - 52 * s, 30 * s, c, 0); circle(x + 26 * s, y - 52 * s, 30 * s, c, 0); ctx.beginPath(); ctx.arc(x, y - 70 * s, 46 * s, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 5; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.beginPath(); ctx.arc(x - 12 * s, y - 84 * s, 16 * s, Math.PI, Math.PI * 1.6); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.stroke(); }
function road(a, b, w = 92, col = '#f4e6c8', glow = null) {
  const mx = (a[0] + b[0]) / 2 + (b[1] - a[1]) * .12, my = (a[1] + b[1]) / 2 - (b[0] - a[0]) * .12;
  const p = () => { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(mx, my, b[0], b[1]); };
  ctx.lineCap = 'round';
  if (glow) { p(); ctx.lineWidth = w + 50; ctx.strokeStyle = glow; ctx.stroke(); }
  p(); ctx.lineWidth = w + 14; ctx.strokeStyle = K.ink; ctx.stroke();
  p(); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke();
  p(); ctx.setLineDash([26, 22]); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.stroke(); ctx.setLineDash([]);
}
function tileBlock(x, y, top, side, w = 200, h = 150) {
  rr(x - w / 2, y - h / 2 + 24, w, h, 30); fillStroke(side, 7, K.ink);
  rr(x - w / 2, y - h / 2, w, h, 30); fillStroke(top, 7, K.ink);
  rr(x - w / 2 + 14, y - h / 2 + 10, w - 28, 18, 9); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
}
function sun(x, y, r) { ctx.strokeStyle = K.ink; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r * 1.25, y + Math.sin(a) * r * 1.25); ctx.lineTo(x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 1.6); ctx.lineWidth = r * .22; ctx.strokeStyle = K.ink; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = r * .12; ctx.strokeStyle = K.gold; ctx.stroke(); } circle(x, y, r, K.gold, Math.max(4, r * .12)); }
function cloudIcon(x, y, s, col = '#dfe6f2') { withT(x, y, s, () => { ctx.beginPath(); for (const [dx, dy, rad] of [[-34, 6, 26], [0, -10, 34], [36, 6, 26]]) { ctx.moveTo(dx + rad, dy); ctx.arc(dx, dy, rad, 0, 7); } ctx.lineWidth = 14; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.fillStyle = col; ctx.fill(); rr(-60, 4, 120, 28, 14); ctx.fill(); }); }
function lemon(x, y, s) { withT(x, y, s, () => { ctx.beginPath(); ctx.ellipse(10, -24, 16, 8, -.6, 0, 7); fillStroke('#4caf50', 4, K.ink); ctx.beginPath(); ctx.moveTo(-40, 6); ctx.quadraticCurveTo(-30, -26, 0, -24); ctx.quadraticCurveTo(30, -26, 40, -8); ctx.quadraticCurveTo(30, 26, 0, 24); ctx.quadraticCurveTo(-30, 26, -40, 6); ctx.closePath(); fillStroke('#ffe14d', 5, K.ink); ctx.beginPath(); ctx.ellipse(-8, -6, 8, 4, -.3, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); }); }
function pawn(x, y, s, sq, face = 'smile', t = 0) {
  ctx.beginPath(); ctx.ellipse(x, y + 6, 58 * s, 18 * s, 0, 0, 7); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  withT(x, y, s, () => {
    ctx.scale(1 / Math.sqrt(sq), sq);
    ctx.beginPath(); ctx.ellipse(0, -8, 52, 20, 0, 0, 7); fillStroke('#c2185b', 7, K.ink);
    ctx.beginPath(); ctx.moveTo(-40, -14); ctx.quadraticCurveTo(-34, -80, -20, -112); ctx.lineTo(20, -112); ctx.quadraticCurveTo(34, -80, 40, -14); ctx.closePath(); fillStroke(K.pink, 7, K.ink);
    ctx.beginPath(); ctx.ellipse(0, -114, 32, 11, 0, 0, 7); fillStroke('#c2185b', 6, K.ink);
    circle(0, -160, 46, K.pink, 7);
    ctx.beginPath(); ctx.arc(-16, -176, 18, Math.PI * 1.1, Math.PI * 1.6); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineCap = 'round'; ctx.stroke();
    const bl = blinkAt(t, .4);
    for (const ex of [-16, 16]) { ctx.beginPath(); ctx.ellipse(ex, -158, 9, 12 * bl, 0, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = K.ink; ctx.stroke(); if (bl > .5) circle(ex + 2, -156, 5, K.ink, 0); }
    ctx.beginPath();
    if (face === 'wow') { ctx.ellipse(0, -132, 8, 10, 0, 0, 7); ctx.fillStyle = K.ink; ctx.fill(); }
    else if (face === 'sad') { ctx.arc(0, -124, 12, Math.PI * 1.2, Math.PI * 1.8); ctx.lineWidth = 5; ctx.strokeStyle = K.ink; ctx.stroke(); }
    else { ctx.arc(0, -140, 13, Math.PI * .15, Math.PI * .85); ctx.lineWidth = 5; ctx.strokeStyle = K.ink; ctx.stroke(); }
  });
  withT(x, y - (232 * s) * sq, 1, () => { rr(-40, -26, 80, 50, 25); fillStroke('#fff', 5, K.ink); txt('TÚ', 0, 1, 30, K.ink); ctx.beginPath(); ctx.moveTo(-10, 24); ctx.lineTo(0, 38); ctx.lineTo(10, 24); fillStroke('#fff', 0); });
}
function trophy(x, y, s, t) {
  withT(x, y, s, () => {
    const g = ctx.createRadialGradient(0, -150, 30, 0, -150, 420); g.addColorStop(0, 'rgba(255,220,90,.75)'); g.addColorStop(1, 'rgba(255,220,90,0)'); ctx.fillStyle = g; ctx.fillRect(-420, -570, 840, 840);
    for (let i = 0; i < 12; i++) { const a = t * .4 + i * Math.PI / 6; ctx.beginPath(); ctx.moveTo(0, -160); ctx.lineTo(Math.cos(a) * 360, -160 + Math.sin(a) * 360); ctx.lineTo(Math.cos(a + .12) * 360, -160 + Math.sin(a + .12) * 360); ctx.closePath(); ctx.fillStyle = 'rgba(255,240,170,.25)'; ctx.fill(); }
    rr(-90, -30, 180, 50, 10); fillStroke('#6b4a2f', 7, K.ink); rr(-24, -110, 48, 84, 8); fillStroke(K.gold, 7, K.ink);
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 110, -230, 44, sd > 0 ? -Math.PI / 2 : Math.PI / 2, sd > 0 ? Math.PI / 2 : Math.PI * 1.5); ctx.lineWidth = 26; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = K.gold; ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-120, -310); ctx.lineTo(120, -310); ctx.quadraticCurveTo(110, -130, 0, -110); ctx.quadraticCurveTo(-110, -130, -120, -310); ctx.closePath(); fillStroke(K.gold, 8, K.ink);
    txt('$', 0, -220, 110, '#c98a12'); txt('$1.000.000', 0, 70, 70, '#fff', 'center', { stroke: 14, strokeColor: K.ink });
  });
}
function burst(x, y, s, rot, text, size, fill, tcol = '#fff', seed = 3) {
  if (s <= 0) return;
  withT(x, y, s, () => {
    const w = tw(text, size) / 2 + 70, h = size * .9 + 46, n = 16, r = rng(seed);
    ctx.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, k = i % 2 ? .66 + r() * .1 : 1 + r() * .12; ctx.lineTo(Math.cos(a) * w * k, Math.sin(a) * h * k); } ctx.closePath();
    ctx.save(); ctx.translate(10, 12); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill(); ctx.restore(); fillStroke(fill, 8, K.ink);
    txt(text, 0, 4, size, tcol, 'center', { stroke: 14, strokeColor: K.ink });
  }, rot);
}
function panel(x, y, w, h, s, fn, rot = 0, head = null) {
  if (s <= 0) return;
  withT(x, y, s, () => {
    ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(-w / 2 + 10, -h / 2 + 12, w, h, 28); ctx.fill();
    rr(-w / 2, -h / 2, w, h, 28); fillStroke(K.paper, 7, K.ink);
    if (head) { ctx.save(); rr(-w / 2, -h / 2, w, h, 28); ctx.clip(); ctx.fillStyle = head; ctx.fillRect(-w / 2, -h / 2, w, 16); ctx.restore(); }
    fn();
  }, rot);
}
function pawnChar(x, y, s, o = {}) {
  const [c1, c2] = PC[o.c || 'you'], face = o.face || 'smile', t = o.t || 0;
  if (o.shadow !== false) { ctx.beginPath(); ctx.ellipse(x, y + 6, 60 * s, 18 * s, 0, 0, 7); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill(); }
  withT(x, y - (o.jump || 0), s, () => {
    const sq = o.sq || 1; ctx.scale(1 / Math.sqrt(sq), sq);
    ctx.beginPath(); ctx.ellipse(0, -8, 52, 20, 0, 0, 7); fillStroke(c2, 7, K.ink);
    ctx.beginPath(); ctx.moveTo(-40, -14); ctx.quadraticCurveTo(-34, -80, -20, -112); ctx.lineTo(20, -112); ctx.quadraticCurveTo(34, -80, 40, -14); ctx.closePath(); fillStroke(c1, 7, K.ink);
    ctx.beginPath(); ctx.ellipse(0, -114, 32, 11, 0, 0, 7); fillStroke(c2, 6, K.ink);
    circle(0, -160, 46, c1, 7);
    ctx.beginPath(); ctx.arc(-16, -176, 18, Math.PI * 1.1, Math.PI * 1.6); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineCap = 'round'; ctx.stroke();
    // face
    const bl = face === 'happy' ? 1 : blinkAt(t, (o.ph || 0));
    for (const ex of [-16, 16]) {
      if (face === 'happy') { ctx.beginPath(); ctx.moveTo(ex - 9, -156); ctx.quadraticCurveTo(ex, -170, ex + 9, -156); ctx.lineWidth = 5; ctx.strokeStyle = K.ink; ctx.stroke(); continue; }
      ctx.beginPath(); ctx.ellipse(ex, -158, face === 'wow' ? 11 : 9, (face === 'wow' ? 14 : 12) * bl, 0, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = K.ink; ctx.stroke();
      if (bl > .5) circle(ex + 2, -156 + (face === 'sad' ? 3 : 0), face === 'wow' ? 4 : 5, K.ink, 0);
      if (face === 'sad') { ctx.beginPath(); ctx.moveTo(ex - 10, -176 + (ex < 0 ? 4 : -2)); ctx.lineTo(ex + 10, -176 + (ex < 0 ? -2 : 4)); ctx.lineWidth = 4; ctx.stroke(); }
    }
    ctx.beginPath(); ctx.lineWidth = 5; ctx.strokeStyle = K.ink;
    if (face === 'wow') { ctx.ellipse(0, -132, 8, 11, 0, 0, 7); ctx.fillStyle = K.ink; ctx.fill(); }
    else if (face === 'sad') { ctx.arc(0, -124, 12, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke(); }
    else if (face === 'happy') { ctx.moveTo(-16, -142); ctx.quadraticCurveTo(0, -116, 16, -142); ctx.closePath(); ctx.fillStyle = '#7a1f2b'; ctx.fill(); ctx.stroke(); }
    else { ctx.arc(0, -140, 13, Math.PI * .15, Math.PI * .85); ctx.stroke(); }
    if (o.sweat) { ctx.beginPath(); ctx.moveTo(40, -196); ctx.quadraticCurveTo(54, -170, 40, -164); ctx.quadraticCurveTo(26, -170, 40, -196); fillStroke('#8fd8ff', 4, K.ink); }
    // arms
    const A = o.arms || ARM[o.pose || 'idle'];
    for (const [i, h] of A.entries()) {
      const sh = [i ? 30 : -30, -86];
      ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sh[0], sh[1]); ctx.quadraticCurveTo((sh[0] + h[0]) / 2 + (i ? 14 : -14), (sh[1] + h[1]) / 2 + 12, h[0], h[1]);
      ctx.lineWidth = 31; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.lineWidth = 17; ctx.strokeStyle = c1; ctx.stroke();
    }
    if (o.item) o.item(A);
    for (const h of A) circle(h[0], h[1], 15, c1, 6);
  });
}
function buildRoom(wall, stripe) {
  return onCanvas(off(W, H), () => {
    ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = stripe; for (let x = 0; x < W; x += 90) ctx.fillRect(x, 0, 36, 1300);
    rr(-10, 1290, W + 20, 30, 0); fillStroke('#c9a27a', 6, K.ink);
    const g = ctx.createLinearGradient(0, 1320, 0, H); g.addColorStop(0, '#d9a66b'); g.addColorStop(1, '#b9844e'); ctx.fillStyle = g; ctx.fillRect(0, 1320, W, H - 1320);
    ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.lineWidth = 4; for (let y = 1380; y < H; y += 70) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  });
}
function coin2(x, y, r, rot = 0) { withT(x, y, 1, () => { ctx.scale(Math.max(.15, Math.abs(Math.cos(rot))), 1); circle(0, 0, r, K.gold, Math.max(4, r * .18)); txt('$', 0, 2, r * 1.1, '#c98a12'); }); }
function bills(x, y, s, n = 5) { withT(x, y, s, () => { for (let i = 0; i < n; i++) { rr(-80, -i * 16 - 30, 160, 30, 6); fillStroke('#8fd49a', 5, K.ink); circle(0, -i * 16 - 15, 9, '#bfe8c4', 3); } }); }
function shoeBox(x, y, s) { withT(x, y, s, () => { rr(-70, -40, 140, 80, 6); fillStroke(K.orange, 5, K.ink); rr(-74, -46, 148, 20, 5); fillStroke('#e0750a', 5, K.ink); ctx.beginPath(); ctx.moveTo(-30, 10); ctx.quadraticCurveTo(0, -10, 30, 10); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke(); }); }
function shirt(x, y, s, col, logo = true) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-30, -50); ctx.quadraticCurveTo(0, -30, 30, -50); ctx.lineTo(70, -26); ctx.lineTo(52, 4); ctx.lineTo(36, -6); ctx.lineTo(36, 56); ctx.lineTo(-36, 56); ctx.lineTo(-36, -6); ctx.lineTo(-52, 4); ctx.lineTo(-70, -26); ctx.closePath(); fillStroke(col, 6, K.ink); if (logo) { starPath(0, 10, 18); fillStroke(K.gold, 4, K.ink); } }); }
function cup(x, y, s) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-20, -50); ctx.lineTo(20, -50); ctx.lineTo(15, 0); ctx.lineTo(-15, 0); ctx.closePath(); fillStroke('#fff8b0', 5, K.ink); ctx.beginPath(); ctx.moveTo(-18, -38); ctx.lineTo(18, -38); ctx.lineWidth = 4; ctx.strokeStyle = K.gold; ctx.stroke(); ctx.beginPath(); ctx.moveTo(8, -50); ctx.lineTo(16, -74); ctx.lineWidth = 5; ctx.strokeStyle = K.pink; ctx.stroke(); }); }
function icon(kind, s = 1) {
  withT(0, 0, s, () => {
    if (kind === 'A') { rr(-50, -40, 100, 80, 8); fillStroke('#d9a066', 6, K.ink); ctx.beginPath(); ctx.moveTo(-50, -10); ctx.lineTo(50, -10); ctx.moveTo(0, -40); ctx.lineTo(0, -10); ctx.lineWidth = 6; ctx.strokeStyle = K.ink; ctx.stroke(); rr(-30, 6, 36, 16, 3); ctx.fillStyle = '#fff'; ctx.fill(); ctx.beginPath(); ctx.moveTo(30, 60); ctx.lineTo(62, 60); ctx.lineTo(62, 46); ctx.lineTo(84, 66); ctx.lineTo(62, 86); ctx.lineTo(62, 72); ctx.lineTo(30, 72); ctx.closePath(); fillStroke(K.blue, 5, K.ink); }
    if (kind === 'B') { ctx.beginPath(); ctx.moveTo(-30, -50); ctx.quadraticCurveTo(0, -30, 30, -50); ctx.lineTo(70, -26); ctx.lineTo(52, 4); ctx.lineTo(36, -6); ctx.lineTo(36, 56); ctx.lineTo(-36, 56); ctx.lineTo(-36, -6); ctx.lineTo(-52, 4); ctx.lineTo(-70, -26); ctx.closePath(); fillStroke(K.pink, 6, K.ink); starPath(0, 10, 18); fillStroke('#fff', 4, K.ink); }
    if (kind === 'C') { ctx.beginPath(); ctx.moveTo(-70, 30); ctx.lineTo(-62, -14); ctx.quadraticCurveTo(-40, -10, -26, -30); ctx.lineTo(10, -8); ctx.quadraticCurveTo(60, 4, 72, 22); ctx.lineTo(72, 36); ctx.lineTo(-70, 36); ctx.closePath(); fillStroke(K.orange, 6, K.ink); rr(-74, 30, 150, 16, 8); fillStroke('#fff', 5, K.ink); for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-34 + k * 14, -14 + k * 4); ctx.lineTo(-22 + k * 14, -4 + k * 4); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke(); } }
    if (kind === 'D') { circle(0, 0, 52, K.purple, 6); circle(0, 0, 38, null, 4); ctx.beginPath(); const p = [[-30, 18], [-14, -2], [0, 10], [12, -22], [30, -8]]; p.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.lineWidth = 7; ctx.strokeStyle = '#fff'; ctx.lineJoin = 'round'; ctx.stroke(); }
  });
}
