
const K = { ink: '#16202e', gold: '#ffd23f', green: '#3ccf7a', red: '#ff5a5a', pink: '#ff4f8b', blue: '#4f8cff', orange: '#ff9a1a', purple: '#9b6bff', paper: '#fffaf0' };
const PC = { you: [K.pink, '#c2185b'], blue: [K.blue, '#2c63c9'], green: [K.green, '#239a58'], orange: [K.orange, '#c96f0a'], purple: [K.purple, '#6a40c9'], teal: ['#21c4c4', '#168f8f'], yellow: ['#ffc83d', '#c9961a'] };
const ARM = { idle: [[-64, -40], [64, -40]], up: [[-78, -205], [78, -205]], give: [[-62, -40], [104, -110]], hold: [[-40, -78], [40, -78]], sad: [[-38, -24], [38, -24]], umbrella: [[-62, -40], [36, -160]], type: [[-52, -64], [52, -58]] };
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


const S = 800;
function bg(c1, c2, c3) {
  const g = ctx.createRadialGradient(400, 420, 40, 400, 420, 520); g.addColorStop(0, c1); g.addColorStop(1, c2);
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  ctx.fillStyle = c3; const n = 16;
  for (let i = 0; i < n; i++) { const a = i * Math.PI * 2 / n + .1; ctx.beginPath(); ctx.moveTo(400, 430); ctx.lineTo(400 + Math.cos(a) * 900, 430 + Math.sin(a) * 900); ctx.lineTo(400 + Math.cos(a + Math.PI / n) * 900, 430 + Math.sin(a + Math.PI / n) * 900); ctx.closePath(); ctx.fill(); }
}
function spark(x, y, r, col = '#fff') { ctx.save(); ctx.translate(x, y); ctx.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * .25 : r, a = i * Math.PI / 4; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
function bubble(x, y, r, col, L) { circle(x + 5, y + 7, r, 'rgba(0,0,0,.25)', 0); circle(x, y, r, col, 8); txt(L, x, y + 4, r * 1.3, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
const V = {
  saludo() { bg('#ffe066', '#ff9a1a', 'rgba(255,255,255,.18)'); spark(170, 230, 26); spark(640, 200, 20); spark(660, 560, 16); pawnChar(390, 700, 2.3, { pose: 'idle', arms: [[-66, -40], [88, -215]], face: 'happy', t: 1 }); },
  decide() { bg('#b48cff', '#5b2fb8', 'rgba(255,255,255,.12)'); bubble(165, 300, 62, K.green, 'A'); bubble(400, 150, 62, '#21c4c4', 'B'); bubble(635, 300, 62, K.pink, 'C'); pawnChar(400, 730, 2.35, { pose: 'idle', arms: [[-70, -40], [44, -150]], face: 'wow', t: 1 }); },
  millon() { bg('#7ef0a8', '#159a5a', 'rgba(255,255,255,.15)'); spark(160, 240, 24); spark(650, 230, 22); spark(150, 560, 16);
    pawnChar(400, 715, 2.35, { pose: 'hold', arms: [[-46, -52], [46, -52]], face: 'happy', t: 1, item: () => { circle(0, -46, 46, K.gold, 8); circle(0, -46, 33, null, 5); txt('$', 0, -43, 56, '#c98a12'); } }); },
};
window.renderV = name => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, S, S); V[name](); return document.getElementById('c').toDataURL('image/png'); };
window.ready = document.fonts.load('900 40px Inter');
