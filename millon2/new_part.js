// ===== timeline (v2: dive into each tile) =====
const HOPS = [[6.2, 0, 1], [14.2, 1, 2], [18.4, 2, 3], [24.4, 3, 4], [29.2, 4, 5], [33.4, 5, 6]];
const MONEY = [[0, 100], [9.0, 40], [16.6, 160], [22.6, 610], [27.6, 570], [31.6, 1000]];
const DELTAS = [[9.0, 1, '-$60', K.red], [16.6, 2, '+$120', K.green], [22.6, 3, '+$450', K.green], [27.6, 4, '-$40', K.red], [31.6, 5, '+$430', K.green]];
const CAM = [
  [0, 540, 1330, 1], [3.0, 540, 1330, 1], [4.3, 540, -620, .52], [5.3, 540, -620, .52], [6.2, 650, 1300, 1], [6.7, 770, 1270, 1],
  [14.2, 770, 1270, 1], [14.7, 560, 1060, 1], [18.4, 560, 1060, 1], [18.9, 320, 860, 1], [24.4, 320, 860, 1], [24.9, 540, 660, 1],
  [29.2, 540, 660, 1], [29.7, 770, 470, 1], [33.4, 770, 470, 1], [33.9, 540, 330, 1], [34.2, 540, 330, 1], [35.3, 540, 110, .85], [99, 540, 110, .85],
];
const optAct = t => t >= 36.8 && t < 40.8 ? 0 : t >= 40.8 && t < 44.8 ? 1 : t >= 44.8 && t < 48.8 ? 2 : t >= 48.8 && t < 52.8 ? 3 : -1;
const DIVES = [
  { p: () => [TILES[1].x, TILES[1].y], a: 6.8, b: 7.25, c: 13.8, d: 14.2, f: 'lemon', tag: 'CASILLA 1 · LIMONADA' },
  { p: () => [TILES[2].x, TILES[2].y], a: 14.8, b: 15.25, c: 18.0, d: 18.4, f: 'week', tag: 'CASILLA 2 · SEMANA 1' },
  { p: () => [TILES[3].x, TILES[3].y], a: 20.6, b: 21.05, c: 24.0, d: 24.4, f: 'heat', tag: 'CARTA · OLA DE CALOR' },
  { p: () => [TILES[4].x, TILES[4].y], a: 25.0, b: 25.45, c: 28.8, d: 29.2, f: 'rain', tag: 'CASILLA 4 · LLUVIA' },
  { p: () => [TILES[5].x, TILES[5].y], a: 29.8, b: 30.25, c: 33.0, d: 33.4, f: 'month', tag: 'CASILLA 5 · FIN DE MES' },
  { p: () => BR[0].pts[1], a: 37.0, b: 37.45, c: 40.4, d: 40.8, f: 'drop', tag: 'A · DROPSHIPPING', col: K.blue },
  { p: () => BR[1].pts[1], a: 41.0, b: 41.45, c: 44.4, d: 44.8, f: 'ropa', tag: 'B · MARCA DE ROPA', col: K.pink },
  { p: () => BR[2].pts[1], a: 45.0, b: 45.45, c: 48.4, d: 48.8, f: 'resell', tag: 'C · REVENTA', col: K.orange },
  { p: () => BR[3].pts[1], a: 49.0, b: 49.45, c: 52.4, d: 52.8, f: 'crypto', tag: 'D · CRIPTO', col: K.purple },
];
function diveAt(t) { for (const d of DIVES) if (t >= d.a && t < d.d) return { d, k: t < d.c ? eInOut(seg(t, d.a, d.b)) : 1 - eInOut(seg(t, d.c, d.d)), lt: t - d.a }; return null; }

// ===== pawn character (for scenes) =====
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

// ===== scene backgrounds =====
function buildPark() {
  return onCanvas(off(W, H), () => {
    let g = ctx.createLinearGradient(0, 0, 0, 1260); g.addColorStop(0, '#6fc8ff'); g.addColorStop(1, '#d9f3ff'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1260);
    for (const [x, y, s] of [[160, 560, 1], [620, 470, .8], [980, 640, .9]]) for (const [dx, dy, r] of [[-50, 0, 40], [0, -18, 52], [50, 0, 40]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(0, 1180); for (let x = 0; x <= W; x += 60) ctx.lineTo(x, 1150 + Math.sin(x / 90) * 26); ctx.lineTo(W, 1300); ctx.lineTo(0, 1300); ctx.closePath(); fillStroke('#a6dd8a', 6, K.ink);
    for (const x of [60, 250, 860, 1030]) tree(x, 1250, 1.3, '#4fb35a');
    g = ctx.createLinearGradient(0, 1250, 0, H); g.addColorStop(0, '#8bd46f'); g.addColorStop(1, '#69bf57'); ctx.fillStyle = g; ctx.fillRect(0, 1250, W, H - 1250);
    rr(-10, 1440, W + 20, 150, 0); fillStroke('#efe0c4', 6, K.ink);
    ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.lineWidth = 4; for (let x = 0; x < W; x += 120) { ctx.beginPath(); ctx.moveTo(x, 1443); ctx.lineTo(x - 30, 1587); ctx.stroke(); }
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
function buildScenes() {
  BG.park = buildPark(); BG.home = buildRoom('#ffe9c7', 'rgba(255,200,140,.25)'); BG.office = buildRoom('#e3ecff', 'rgba(150,180,255,.18)');
  BG.studio = buildRoom('#ffe3ef', 'rgba(255,150,190,.2)'); BG.shop = buildRoom('#2e2a3e', 'rgba(255,255,255,.04)');
}

// ===== scene props =====
function standBig(x, y, s, o = {}) {
  withT(x, y, s, () => {
    rr(-196, -430, 22, 300, 6); fillStroke('#c98b4f', 6, K.ink); rr(174, -430, 22, 300, 6); fillStroke('#c98b4f', 6, K.ink);
    ctx.beginPath(); ctx.moveTo(-250, -420); ctx.lineTo(250, -420); ctx.lineTo(214, -520); ctx.lineTo(-214, -520); ctx.closePath(); fillStroke(K.gold, 7, K.ink);
    for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.arc(-219 + i * 62.5, -420, 31, 0, Math.PI); fillStroke(i % 2 ? K.gold : '#fff', 6, K.ink); }
    rr(-236, -176, 472, 30, 10); fillStroke('#c98b4f', 6, K.ink);
    if (o.items) o.items();
    rr(-220, -150, 440, 150, 14); fillStroke('#fff', 7, K.ink);
    ctx.save(); rr(-220, -150, 440, 150, 14); ctx.clip(); for (let i = -220; i < 220; i += 60) { ctx.fillStyle = 'rgba(255,210,63,.35)'; ctx.fillRect(i, -150, 30, 150); } ctx.restore();
    rr(-150, -128, 300, 104, 14); fillStroke(K.paper, 5, K.ink); txt('LIMONADA', 0, -94, 46, K.ink); txt('$2 el vaso', 0, -50, 30, '#2f9e5a');
  });
}
function cup(x, y, s) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-20, -50); ctx.lineTo(20, -50); ctx.lineTo(15, 0); ctx.lineTo(-15, 0); ctx.closePath(); fillStroke('#fff8b0', 5, K.ink); ctx.beginPath(); ctx.moveTo(-18, -38); ctx.lineTo(18, -38); ctx.lineWidth = 4; ctx.strokeStyle = K.gold; ctx.stroke(); ctx.beginPath(); ctx.moveTo(8, -50); ctx.lineTo(16, -74); ctx.lineWidth = 5; ctx.strokeStyle = K.pink; ctx.stroke(); }); }
function pitcher(x, y, s) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-36, -110); ctx.lineTo(36, -110); ctx.lineTo(42, 0); ctx.lineTo(-42, 0); ctx.closePath(); fillStroke('rgba(255,240,140,.9)', 6, K.ink); ctx.beginPath(); ctx.arc(46, -56, 24, -Math.PI / 2, Math.PI / 2); ctx.lineWidth = 8; ctx.strokeStyle = K.ink; ctx.stroke(); lemon(-6, -60, .5); }); }
function sugar(x, y, s) { withT(x, y, s, () => { rr(-34, -80, 68, 80, 10); fillStroke('#fff', 6, K.ink); txt('AZÚCAR', 0, -40, 16, K.ink); }); }
function coin2(x, y, r, rot = 0) { withT(x, y, 1, () => { ctx.scale(Math.max(.15, Math.abs(Math.cos(rot))), 1); circle(0, 0, r, K.gold, Math.max(4, r * .18)); txt('$', 0, 2, r * 1.1, '#c98a12'); }); }
function sceneCard(x, y, w, h, s, fn, head = K.gold) { panel(x, y, w, h, s, fn, -.015, head); }
function bills(x, y, s, n = 5) { withT(x, y, s, () => { for (let i = 0; i < n; i++) { rr(-80, -i * 16 - 30, 160, 30, 6); fillStroke('#8fd49a', 5, K.ink); circle(0, -i * 16 - 15, 9, '#bfe8c4', 3); } }); }
function shirt(x, y, s, col, logo = true) { withT(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-30, -50); ctx.quadraticCurveTo(0, -30, 30, -50); ctx.lineTo(70, -26); ctx.lineTo(52, 4); ctx.lineTo(36, -6); ctx.lineTo(36, 56); ctx.lineTo(-36, 56); ctx.lineTo(-36, -6); ctx.lineTo(-52, 4); ctx.lineTo(-70, -26); ctx.closePath(); fillStroke(col, 6, K.ink); if (logo) { starPath(0, 10, 18); fillStroke(K.gold, 4, K.ink); } }); }
function shoeBox(x, y, s) { withT(x, y, s, () => { rr(-70, -40, 140, 80, 6); fillStroke(K.orange, 5, K.ink); rr(-74, -46, 148, 20, 5); fillStroke('#e0750a', 5, K.ink); ctx.beginPath(); ctx.moveTo(-30, 10); ctx.quadraticCurveTo(0, -10, 30, 10); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke(); }); }
function tag(text, col = K.ink) { // scene tag pill under the HUD
  const w = tw(text, 34) + 60;
  withT(560, 385, 1, () => { rr(-w / 2, -34, w, 68, 34); fillStroke(col, 6, K.ink); txt(text, 0, 2, 34, '#fff'); });
}

// ===== scenes =====
function scLemon(lt, t) {
  ctx.drawImage(BG.park, 0, 0);
  const items = () => {
    if (lt > 1.0) withT(-150, -176, pop(lt, 1.0), () => { lemon(-10, -26, .9); lemon(34, -20, .8); lemon(10, -48, .8); });
    if (lt > 1.3) sugar(-60, -176, pop(lt, 1.3));
    if (lt > 1.6) withT(40, -176, pop(lt, 1.6), () => { for (let i = 0; i < 4; i++) cup(i * 26, -i * 6, .7); });
    if (lt > 3.8) pitcher(170, -176, pop(lt, 3.8) * .9);
  };
  const happy = lt > 6.0;
  pawnChar(430, 1390, 1.9, { pose: happy ? 'up' : 'idle', face: happy ? 'happy' : 'smile', t, shadow: false, jump: happy ? Math.abs(Math.sin((lt - 6) * 8)) * 20 : 0 });
  const bs = pop(lt, .45, .45);
  if (bs > 0) withT(430, 1520, bs, () => standBig(0, 0, 1.6, { items: () => items() }));
  // shopping list
  sceneCard(560, 610, 760, 300, lt < 3.6 ? pop(lt, .6) * (1 - seg(lt, 3.35, 3.6)) : 0, () => {
    txt('TU INVERSIÓN', 0, -108, 34, '#556');
    const rows = [['Limones', '$25', .9], ['Azúcar', '$10', 1.2], ['Vasos', '$15', 1.5], ['Mesa', '$10', 1.8]];
    rows.forEach(([a, b, t0], i) => { if (lt < t0) return; const x = i % 2 ? 60 : -300, y = -46 + Math.floor(i / 2) * 56; ctx.globalAlpha = seg(lt, t0, t0 + .15); txt(a, x, y, 36, K.ink, 'left', { weight: 800 }); txt(b, x + 240, y, 38, K.ink, 'right'); ctx.globalAlpha = 1; });
    if (lt > 2.2) withT(0, 100, pop(lt, 2.2), () => { rr(-170, -32, 340, 64, 32); fillStroke(K.red, 5, K.ink); txt('TOTAL  -$60', 0, 2, 36, '#fff'); });
  });
  // unit economics
  sceneCard(560, 610, 820, 280, lt > 3.75 ? pop(lt, 3.75) : 0, () => {
    txt('CADA VASO', 0, -96, 34, '#556');
    const row = (t0, x, lab, val, col) => { if (lt < t0) return; withT(x, 10, pop(lt, t0, .3), () => { txt(val, 0, -6, 64, col); txt(lab, 0, 48, 26, '#667', 'center', { weight: 800 }); }); };
    row(3.8, -265, 'TE CUESTA', '$0,50', K.red); row(5.3, 0, 'LO VENDES', '$2,00', K.ink); row(5.9, 265, 'GANAS', '$1,50', '#2f9e5a');
    if (lt > 5.3) txt('→', -132, 2, 54, '#99a'); if (lt > 5.9) txt('=', 132, 2, 54, '#99a');
  });
}
function queue(lt, n, t, sweat = false, speed = 1) {
  const cols = ['blue', 'green', 'orange', 'purple', 'teal', 'yellow', 'blue', 'green'];
  for (let i = n - 1; i >= 0; i--) {
    const k = eOut(seg(lt, .2 + i * .12 * speed, .8 + i * .12 * speed)), x = lerp(1300 + i * 140, 830 + i * 130, k);
    pawnChar(x, 1640 + (i % 2) * 14, 1.45, { c: cols[i], face: sweat ? 'sad' : 'smile', sweat, t, ph: i * .7, jump: Math.abs(Math.sin(t * 6 + i)) * 8 });
  }
}
function sellCups(lt, t0, t1, rate) { for (let i = 0; i < 12; i++) { const s0 = t0 + i / rate, u = seg(lt, s0, s0 + .45); if (u <= 0 || u >= 1 || s0 > t1) continue; cup(lerp(620, 830, u), lerp(1200, 1300, u) - 4 * 120 * u * (1 - u), .9); } }
function counterCard(lt, label, n, t0, t1) {
  sceneCard(560, 600, 560, 220, pop(lt, .3), () => { txt(label, 0, -60, 30, '#556'); txt(String(Math.round(lerp(0, n, eOut(seg(lt, t0, t1))))), 0, 24, 100, K.ink); });
}
function scWeek(lt, t) {
  ctx.drawImage(BG.park, 0, 0);
  const giving = lt > .8 && Math.sin(lt * 9) > 0;
  pawnChar(430, 1390, 1.9, { pose: giving ? 'give' : 'idle', face: 'happy', t, shadow: false });
  standBig(430, 1520, 1.6, { items: () => { pitcher(150, -176, .9); for (let i = 0; i < 3; i++) cup(-150 + i * 30, -176, .7); } });
  queue(lt, 3, t);
  sellCups(lt, .8, 3.0, 3);
  counterCard(lt, 'VASOS VENDIDOS', 80, .5, 2.6);
}
function scHeat(lt, t) {
  ctx.drawImage(BG.park, 0, 0);
  ctx.fillStyle = 'rgba(255,140,40,.22)'; ctx.fillRect(0, 0, W, H);
  withT(880, 760, 1 + .05 * Math.sin(t * 6), () => { ctx.rotate(t * .5); sun(0, 0, 110); });
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 5; for (let i = 0; i < 6; i++) { const y = 900 + i * 60; ctx.beginPath(); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, y + Math.sin(x / 40 + t * 8 + i) * 8); ctx.stroke(); }
  withT(120, 860, pop(lt, .4), () => { rr(-26, -150, 52, 240, 26); fillStroke('#fff', 6, K.ink); rr(-12, -90 + (1 - seg(lt, .5, 1.5)) * 120, 24, 160 - (1 - seg(lt, .5, 1.5)) * 120, 12); ctx.fillStyle = K.red; ctx.fill(); circle(0, 100, 36, K.red, 6); txt('40°', 0, -190, 50, '#fff', 'center', { stroke: 12, strokeColor: K.ink }); });
  const giving = Math.sin(lt * 16) > 0;
  pawnChar(430, 1390, 1.9, { pose: giving ? 'give' : 'idle', face: 'happy', sweat: true, t, shadow: false });
  standBig(430, 1520, 1.6, { items: () => { pitcher(150, -176, .9); pitcher(-140, -176, .9); } });
  queue(lt, 5, t, true, .6);
  sellCups(lt, .4, 3.4, 6);
  counterCard(lt, 'VASOS VENDIDOS', 300, .4, 2.4);
  burst(820, 960, pop(lt, .7) * (1 - seg(lt, 3.0, 3.3)), .08, 'x3', 110, K.orange, '#fff', 4);
}
function scRain(lt, t) {
  ctx.drawImage(BG.park, 0, 0);
  ctx.fillStyle = 'rgba(30,40,80,.45)'; ctx.fillRect(0, 0, W, H);
  for (const [x, y, rx] of [[220, 1520, 120], [760, 1560, 160], [520, 1700, 140]]) { ell(x, y, rx, rx * .22, 'rgba(120,170,230,.55)', 4); const rp = (t * 1.3 + x) % 1; ctx.beginPath(); ctx.ellipse(x, y, rx * rp, rx * .22 * rp, 0, 0, 7); ctx.lineWidth = 3; ctx.strokeStyle = `rgba(255,255,255,${1 - rp})`; ctx.stroke(); }
  const rot = seg(lt, 1.4, 2.4);
  const items = () => {
    const col = rot > 0 ? `rgb(${Math.round(lerp(255, 150, rot))},${Math.round(lerp(225, 160, rot))},${Math.round(lerp(77, 60, rot))})` : null;
    for (const [x, y, s] of [[-140, -200, .9], [-90, -196, .8], [-115, -228, .8], [60, -200, .9], [110, -198, .8]]) {
      lemon(x, y, s);
      if (rot > 0) { ctx.beginPath(); ctx.ellipse(x, y, 34 * s, 22 * s, 0, 0, 7); ctx.fillStyle = `rgba(110,130,50,${rot * .75})`; ctx.fill(); }
    }
    if (lt > 2.0) for (let i = 0; i < 3; i++) { const a = t * 6 + i * 2; circle(-20 + Math.cos(a) * 80, -260 + Math.sin(a * 1.3) * 30, 6, K.ink, 0); }
  };
  pawnChar(430, 1390, 1.9, { pose: 'umbrella', face: 'sad', t, shadow: false, item: (A) => { const h = A[1]; ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.lineTo(h[0], h[1] - 120); ctx.lineWidth = 8; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.beginPath(); ctx.arc(h[0], h[1] - 120, 120, Math.PI, 0); ctx.closePath(); fillStroke(K.blue, 7, K.ink); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(h[0], h[1] - 240); ctx.quadraticCurveTo(h[0] + i * 30, h[1] - 180, h[0] + i * 48, h[1] - 120); ctx.lineWidth = 4; ctx.stroke(); } } });
  standBig(430, 1520, 1.6, { items });
  const r = rng(5); ctx.strokeStyle = 'rgba(210,230,255,.8)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 140; i++) { const x0 = r() * (W + 200), sp = 1500 + r() * 600, y = (r() * H + t * sp) % (H + 100) - 50, x = ((x0 - y * .18) % (W + 200) + W + 200) % (W + 200); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 48); ctx.stroke(); }
  cloudIcon(780, 820, 2.2 * pop(lt, .3), '#8e98ad'); cloudIcon(300, 760, 1.6 * pop(lt, .5), '#7d879c');
  if (lt > 2.0) burst(800, 1120, pop(lt, 2.0), -.06, 'LIMONES DAÑADOS', 46, K.red, '#fff', 8);
}
function scMonth(lt, t) {
  ctx.drawImage(BG.home, 0, 0);
  rr(660, 520, 300, 360, 16); fillStroke('#1d2a4a', 8, K.ink); circle(820, 640, 50, '#fff4c8', 5); ctx.beginPath(); ctx.moveTo(810, 520); ctx.lineTo(810, 880); ctx.moveTo(660, 700); ctx.lineTo(960, 700); ctx.lineWidth = 10; ctx.strokeStyle = '#c9a27a'; ctx.stroke();
  const win = lt > 1.8;
  pawnChar(540, 1380, 1.9, { pose: win ? 'up' : 'hold', face: win ? 'happy' : 'smile', t, shadow: false, jump: win ? Math.abs(Math.sin((lt - 1.8) * 8)) * 26 : 0 });
  rr(80, 1250, 920, 50, 12); fillStroke('#a8693a', 7, K.ink); rr(130, 1300, 40, 200, 8); fillStroke('#8a5530', 6, K.ink); rr(910, 1300, 40, 200, 8); fillStroke('#8a5530', 6, K.ink);
  // jar
  const fill = eOut(seg(lt, .3, 1.8));
  withT(330, 1250, 1, () => { ctx.save(); rr(-90, -230, 180, 230, 30); ctx.clip(); ctx.fillStyle = K.gold; ctx.fillRect(-90, -230 * fill, 180, 230 * fill); for (let i = 0; i < 14; i++) if (i / 14 < fill) circle(-60 + (i % 4) * 40, -16 - Math.floor(i / 4) * 38, 18, '#ffe27a', 4); ctx.restore(); rr(-90, -230, 180, 230, 30); ctx.lineWidth = 7; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.25)'; rr(-70, -210, 26, 160, 13); ctx.fill(); rr(-70, -260, 140, 34, 10); fillStroke('#c9a27a', 6, K.ink); });
  bills(760, 1250, 1.1 * pop(lt, .8), 6);
  for (let i = 0; i < 10; i++) { const u = seg(lt, .3 + i * .12, .8 + i * .12); if (u > 0 && u < 1) coin2(lerp(540, 330, u), lerp(1000, 1080, u) - 4 * 160 * u * (1 - u), 22, t * 9 + i); }
  burst(560, 760, pop(lt, 1.8) * (1 - seg(lt, 3.1, 3.4)), -.06, '¡$1.000!', 110, K.green, '#fff', 5);
  confetti(lt, 1.8, 120, 6, [K.gold, K.pink, K.green, '#fff', K.blue]);
}
function scDrop(lt, t) {
  ctx.drawImage(BG.office, 0, 0);
  rr(60, 1200, 960, 50, 12); fillStroke('#8a6a4a', 7, K.ink);
  withT(560, 1200, 1, () => { rr(-280, -380, 560, 360, 20); fillStroke('#2b3140', 8, K.ink); rr(-252, -352, 504, 304, 10); fillStroke('#fff', 0); ctx.fillStyle = K.blue; ctx.fillRect(-252, -352, 504, 56); txt('MI TIENDA ONLINE', 0, -324, 30, '#fff'); for (let i = 0; i < 3; i++) { rr(-232 + i * 162, -280, 140, 150, 10); fillStroke('#eef3ff', 4, '#c9d4ee'); shirt(-162 + i * 162, -210, .6, [K.pink, K.green, K.orange][i], false); } ctx.beginPath(); ctx.moveTo(-320, -20); ctx.lineTo(320, -20); ctx.lineTo(280, 0); ctx.lineTo(-280, 0); ctx.closePath(); fillStroke('#3a4152', 6, K.ink); });
  ['Nuevo pedido  +$12', 'Nuevo pedido  +$18', 'Nuevo pedido  +$15'].forEach((m, i) => { const s = pop(lt, .7 + i * .55); if (s <= 0) return; withT(600, 560 + i * 110, s, () => { rr(-300, -42, 600, 84, 26); fillStroke('#fff', 5, K.ink); circle(-250, 0, 26, K.green, 4); txt('✓', -250, 2, 30, '#fff'); txt(m, 30, 2, 32, K.ink, 'center'); }); });
  // truck: supplier -> customer
  const u = seg(lt, .3, 3.4);
  withT(lerp(-120, 1200, u), 1560, 1, () => { rr(-110, -110, 150, 100, 10); fillStroke('#fff', 6, K.ink); txt('PEDIDO', -35, -60, 22, K.ink); rr(40, -80, 80, 70, 10); fillStroke(K.blue, 6, K.ink); circle(-70, 0, 26, '#444', 6); circle(70, 0, 26, '#444', 6); });
  pawnChar(170, 1180, 1.25, { pose: 'up', face: 'happy', t, shadow: false });
  withT(830, 1440, pop(lt, 1.9), () => { rr(-170, -40, 340, 80, 16); fillStroke(K.blue, 6, K.ink); txt('SIN INVENTARIO', 0, 2, 32, '#fff'); }, -.08);
}
function scRopa(lt, t) {
  ctx.drawImage(BG.studio, 0, 0);
  rr(80, 600, 560, 16, 8); fillStroke('#888', 5, K.ink); rr(90, 600, 14, 420, 6); fillStroke('#888', 5, K.ink); rr(616, 600, 14, 420, 6); fillStroke('#888', 5, K.ink);
  [K.pink, '#fff', K.blue, K.green].forEach((c, i) => { ctx.beginPath(); ctx.moveTo(170 + i * 125, 608); ctx.lineTo(170 + i * 125, 640); ctx.lineWidth = 5; ctx.strokeStyle = K.ink; ctx.stroke(); shirt(170 + i * 125, 700, .95 + .02 * Math.sin(t * 3 + i), c); });
  rr(560, 1220, 460, 40, 10); fillStroke('#c98b4f', 7, K.ink);
  shirt(790, 1150, 1.4, '#fff', lt > 1.2);
  const press = lt < 1.2 ? -120 + 120 * eInOut(seg(lt, .6, 1.15)) : -120 * eOut(seg(lt, 1.3, 1.8));
  withT(790, 900 + press, 1, () => { rr(-60, -160, 120, 140, 14); fillStroke('#555', 6, K.ink); rr(-80, -24, 160, 40, 10); fillStroke('#777', 6, K.ink); });
  if (lt > 1.15 && lt < 1.6) { ctx.globalAlpha = 1 - seg(lt, 1.15, 1.6); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(790 + Math.cos(a) * 110, 1160 + Math.sin(a) * 70); ctx.lineTo(790 + Math.cos(a) * 160, 1160 + Math.sin(a) * 100); ctx.lineWidth = 8; ctx.strokeStyle = K.gold; ctx.stroke(); } ctx.globalAlpha = 1; }
  pawnChar(300, 1500, 1.6, { pose: 'hold', face: 'happy', t, item: (A) => shirt(0, -60, .9, K.pink) });
  withT(800, 1440, pop(lt, 1.5), () => { rr(-150, -40, 300, 80, 16); fillStroke(K.pink, 6, K.ink); txt('TU MARCA', 0, 2, 36, '#fff'); }, .06);
}
function scResell(lt, t) {
  ctx.drawImage(BG.shop, 0, 0);
  for (let r = 0; r < 4; r++) { rr(40, 560 + r * 200, 1000, 20, 6); fillStroke('#6b5b4b', 5, K.ink); for (let c = 0; c < 6; c++) shoeBox(120 + c * 168, 520 + r * 200, .95); }
  pawnChar(330, 1560, 1.7, { pose: 'hold', face: lt > 1.4 ? 'happy' : 'smile', t, item: () => withT(0, -76, .85, () => icon('C')) });
  // price tag
  const sw = Math.sin(t * 3) * .08;
  withT(780, 1020, pop(lt, .4), () => {
    ctx.rotate(sw); ctx.beginPath(); ctx.moveTo(0, -200); ctx.lineTo(0, -120); ctx.lineWidth = 5; ctx.strokeStyle = '#ddd'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-120, -120); ctx.lineTo(120, -120); ctx.lineTo(120, 110); ctx.lineTo(0, 170); ctx.lineTo(-120, 110); ctx.closePath(); fillStroke(K.paper, 7, K.ink); circle(0, -90, 12, K.ink, 0);
    txt('COMPRAS', 0, -50, 28, '#667'); txt('$100', 0, 0, 60, lt > 1.4 ? '#aab' : K.ink);
    if (lt > 1.4) { ctx.beginPath(); ctx.moveTo(-70, 4); ctx.lineTo(70, -4); ctx.lineWidth = 8; ctx.strokeStyle = K.red; ctx.stroke(); withT(0, 80, pop(lt, 1.4), () => { txt('VENDES', 0, -28, 24, '#667'); txt('$250', 0, 20, 64, '#2f9e5a'); }); }
  });
  burst(800, 1420, pop(lt, 1.8), -.06, '+$150', 70, K.green, '#fff', 4);
}
function scCrypto(lt, t) {
  ctx.fillStyle = '#12122a'; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(120,120,255,.12)'; ctx.lineWidth = 2; for (let x = 0; x < W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  const up = [[80, 1300], [200, 1240], [300, 1270], [420, 1120], [520, 1160], [640, 900], [740, 760]], down = [[740, 760], [820, 1000], [880, 960], [960, 1380]];
  const draw = (pts, k, col) => { const n = (pts.length - 1) * k; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); let last = pts[0]; for (let i = 1; i <= Math.ceil(n) && i < pts.length; i++) { const f = Math.min(1, n - (i - 1)); last = [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]; ctx.lineTo(last[0], last[1]); } ctx.lineWidth = 22; ctx.strokeStyle = K.ink; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = col; ctx.stroke(); return last; };
  const tip = draw(up, eInOut(seg(lt, .3, 1.6)), K.green);
  if (lt < 1.9) withT(tip[0], tip[1] - 40, 1, () => { ctx.rotate(-.6); rr(-20, -60, 40, 90, 20); fillStroke('#fff', 6, K.ink); ctx.beginPath(); ctx.moveTo(-20, -40); ctx.quadraticCurveTo(0, -100, 20, -40); fillStroke(K.red, 6, K.ink); circle(0, -14, 10, K.blue, 4); ctx.beginPath(); ctx.moveTo(-12, 30); ctx.lineTo(0, 30 + 40 + Math.sin(t * 30) * 10); ctx.lineTo(12, 30); fillStroke(K.orange, 5, K.ink); });
  if (lt > 1.6) burst(640, 640, pop(lt, 1.6) * (1 - seg(lt, 2.1, 2.3)), -.06, '+300%', 80, K.green, '#fff', 3);
  if (lt > 1.9) { const e = draw(down, eOut(seg(lt, 1.9, 2.5)), K.red); if (lt > 2.4) burst(800, 1120, pop(lt, 2.4), .06, '-90%', 90, K.red, '#fff', 7); }
  pawnChar(190, 1600, 1.6, { pose: lt < 1.9 ? 'up' : 'sad', face: lt < 1.9 ? 'wow' : 'sad', t, c: 'you' });
}
const SCENES = { lemon: scLemon, week: scWeek, heat: scHeat, rain: scRain, month: scMonth, drop: scDrop, ropa: scRopa, resell: scResell, crypto: scCrypto };
function drawScene(dv, t) { SCENES[dv.d.f](dv.lt, t); tag(dv.d.tag, dv.d.col || K.ink); }

// ===== world / overlays (v2) =====
function drawWorld(t) {
  ctx.drawImage(BG.world, WX0, WY0, WW, WH);
  ctx.setLineDash([4, 40]); ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(255,255,255,.7)';
  for (const b of BR) { ctx.beginPath(); ctx.moveTo(b.pts[2][0], b.pts[2][1]); ctx.quadraticCurveTo((b.pts[2][0] + TROPHY[0]) / 2, -700, TROPHY[0], TROPHY[1] + 80); ctx.stroke(); }
  ctx.setLineDash([]);
  trophy(TROPHY[0], TROPHY[1], 1, t);
  const act = optAct(t);
  for (let i = 0; i < 4; i++) { const b = BR[i]; road(b.pts[0], b.pts[1], 80, '#f4e6c8', act === i ? b.col + '88' : null); road(b.pts[1], b.pts[2], 70, '#efe2c4'); }
  for (let i = 0; i < TILES.length - 1; i++) road([TILES[i].x, TILES[i].y], [TILES[i + 1].x, TILES[i + 1].y]);
  for (let i = 0; i < 4; i++) {
    const b = BR[i], [x, y] = b.pts[1], on = act === i, s = on ? 1 + .08 * Math.sin(t * 8) : 1;
    withT(x, y, s, () => { tileBlock(0, 0, b.col, '#00000055'); circle(-46, -8, 40, '#fff', 6); txt(b.L, -46, -6, 58, K.ink); withT(40, -4, .62, () => icon(b.L)); });
    const [x2, y2] = b.pts[2]; tileBlock(x2, y2, '#ffffff', '#c9c9d4', 160, 120); txt('?', x2, y2, 70, '#b0b0c0');
  }
  const visited = i => HOPS.some(h => h[2] === i && t > h[0] + 1.2 && i < 6);
  for (let i = 0; i < TILES.length; i++) {
    const T = TILES[i], x = T.x, y = T.y;
    if (T.type === 'start') { tileBlock(x, y, '#ffffff', '#c9c9d4'); txt('SALIDA', x, y - 22, 34, K.ink); txt('$100', x, y + 22, 36, '#2f9e5a'); }
    if (T.type === 'lemon') { tileBlock(x, y, '#ffe066', '#d1b13c'); lemon(x - 34, y - 14, 1.0); lemon(x + 36, y - 6, .85); txt('LIMONADA', x, y + 46, 26, K.ink); }
    if (T.type === 'plus') { tileBlock(x, y, '#5fd38a', '#2f9e5a'); txt(T.val, x, y, 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
    if (T.type === 'minus') { tileBlock(x, y, '#ff7676', '#c94444'); txt(T.val, x, y, 46, '#fff', 'center', { stroke: 10, strokeColor: K.ink }); }
    if (T.type === 'card') { tileBlock(x, y, K.gold, '#c9a12a'); rr(x - 34, y - 46, 68, 92, 10); fillStroke(K.purple, 6, K.ink); txt('?', x, y + 2, 64, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); }
    if (T.type === 'fork') { tileBlock(x, y, '#2b2b4a', '#16162a', 230, 160); starPath(x, y - 14, 34); fillStroke(K.gold, 5, K.ink); txt('CRUCE', x, y + 42, 30, '#fff'); }
    if (visited(i) && i > 0) { circle(x + 82, y - 58, 26, K.green, 6); ctx.beginPath(); ctx.moveTo(x + 70, y - 58); ctx.lineTo(x + 80, y - 48); ctx.lineTo(x + 96, y - 68); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.stroke(); }
  }
  if (t > 6.9) withT(TILES[1].x + 150, TILES[1].y + 40, 1, () => lemonStand(0, 0, .8));
  if (t > 18.9 && t < 20.7) withT(TILES[3].x + 20, TILES[3].y - 240, pop(t, 19.6) * (1 - seg(t, 20.5, 20.7)), () => sun(0, 0, 50));
  const P = pawnAt(t), face = t > 19.6 && t < 20.7 ? 'wow' : 'smile';
  pawn(P.pos[0], P.pos[1] - P.lift, 1, P.sq, face, t);
}
function overlays(t) {
  if (t > 3.7 && t < 6.0) {
    const s = pop(t, 3.7, .45) * (1 - eInOut(seg(t, 5.5, 5.95)));
    withT(540, 1280, s, () => {
      ctx.transform(1, 0, -.12, 1, 0, 0);
      txt('TU CAMINO', 8, -66, 110, '#2f9e5a', 'center', { stroke: 28, strokeColor: '#2f9e5a' }); txt('TU CAMINO', 0, -76, 110, '#fff', 'center', { stroke: 18, strokeColor: K.ink });
      txt('AL MILLÓN', 8, 74, 140, K.pink, 'center', { stroke: 30, strokeColor: K.pink }); txt('AL MILLÓN', 0, 64, 140, K.gold, 'center', { stroke: 20, strokeColor: K.ink });
    }, -.05);
  }
  if (t > 18.95 && t < 20.75) {
    const f = seg(t, 19.15, 19.75), sx = Math.abs(Math.cos(Math.PI * f)), front = f > .5, s = pop(t, 18.95) * (1 - seg(t, 20.45, 20.7));
    withT(540, 700, s, () => {
      ctx.scale(Math.max(.02, sx), 1);
      ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(-200, -250, 420, 520, 30); ctx.fill();
      rr(-210, -260, 420, 520, 30); fillStroke(front ? K.paper : K.purple, 8, K.ink);
      if (!front) { rr(-180, -230, 360, 460, 22); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.stroke(); txt('?', 0, 0, 220, '#fff', 'center', { stroke: 16, strokeColor: K.ink }); }
      else { txt('CARTA SORPRESA', 0, -210, 30, '#889'); sun(0, -70, 70); txt('¡OLA DE', 0, 80, 56, K.ink); txt('CALOR!', 0, 138, 64, K.orange, 'center', { stroke: 10, strokeColor: K.ink }); rr(-120, 182, 240, 56, 28); fillStroke(K.green, 5, K.ink); txt('VENTAS x3', 0, 211, 32, '#fff'); }
    }, -.04);
  }
  if (t > 52.8) {
    burst(560, 560, pop(t, 52.9), -.04, '¿QUÉ CAMINO TOMAS?', 62, K.pink, K.gold, 9);
    const st = eOut(seg(t, 54.2, 54.5)); if (st > 0) { ctx.globalAlpha = st; rr(20, 1222, 1040, 236, 34); fillStroke('rgba(22,32,46,.82)', 6, K.ink); ctx.globalAlpha = 1; }
    BR.forEach((b, i) => {
      const s = pop(t, 54.3 + i * .15); if (s <= 0) return;
      const bump = t > 54.5 && t < 56.4 ? Math.max(0, Math.sin((t - 54.5 - i * .3) * 6)) * .15 : 0;
      withT(180 + i * 240, 1316, s * (1 + bump), () => { circle(5, 7, 72, 'rgba(0,0,0,.3)', 0); circle(0, 0, 72, b.col, 8); txt(b.L, 0, 5, 96, '#fff', 'center', { stroke: 12, strokeColor: K.ink }); txt(b.short, 0, 104, 26, '#fff', 'center', { stroke: 8, strokeColor: K.ink }); });
    });
    if (t > 58.1) withT(560, CAP_Y, pop(t, 58.1), () => { rr(-330, -48, 660, 96, 22); fillStroke(K.gold, 6, K.ink); txt('COMENTA ABAJO ↓', 0, 3, 54, K.ink); });
  }
}
function deltaFloat(t) {
  for (const [t0, , lab, col] of DELTAS) { if (t < t0 || t > t0 + 1.5) continue; const u = seg(t, t0, t0 + 1.5); ctx.globalAlpha = 1 - seg(u, .65, 1); withT(560, 340 + (1 - eOut(seg(u, 0, .3))) * 60, 1 + .2 * (1 - seg(u, 0, .2)), () => txt(lab, 0, 0, 60, col, 'center', { stroke: 14, strokeColor: K.ink })); ctx.globalAlpha = 1; }
}
const CAPS = [
  [0.2, 1.5, 'Tienes 18 años'], [1.5, 3.0, 'y 100 dólares.'], [3.1, 4.6, 'Tu meta: llegar al millón.'], [4.7, 6.0, 'Pero el camino lo eliges tú.'],
  [7.4, 8.9, 'Primera casilla:'], [8.9, 10.4, 'un puesto de limonada.'], [10.6, 12.1, 'Cada vaso te cuesta 50 centavos…'], [12.1, 13.6, 'y lo vendes a 2 dólares.'],
  [15.3, 17.6, 'Semana uno: vendes 80 vasos.'], [18.9, 20.2, 'Sacas una carta…'], [20.3, 22.6, '¡ola de calor! Vendes el triple.'],
  [25.5, 27.0, 'Luego llueve una semana…'], [27.0, 28.6, 'y se te dañan los limones.'], [30.3, 31.5, 'Cierras el mes'], [31.5, 32.8, 'con mil dólares.'],
  [34.0, 35.4, 'Y llegas al primer cruce:'], [35.4, 36.7, 'cuatro caminos.'],
  [37.2, 38.6, 'A: dropshipping.'], [38.6, 40.3, 'Vendes online sin tener inventario.'], [41.2, 42.9, 'B: tu propia marca de ropa.'], [42.9, 44.4, 'Más lenta… pero tuya.'],
  [45.2, 47.0, 'C: reventa. Compras zapatillas'], [47.0, 48.4, 'y las vendes más caras.'], [49.2, 50.8, 'D: lo metes todo en cripto.'], [50.8, 52.4, 'Puede multiplicarse… o desaparecer.'],
  [53.0, 54.4, '¿Qué camino tomas?'], [54.5, 56.2, 'Comenta A, B, C o D.'], [56.3, 58.0, 'La mayoría decide el capítulo 2.'],
];
const SCN = [[0, 6.2], [6.2, 14.2], [14.2, 18.4], [18.4, 24.4], [24.4, 29.2], [29.2, 33.4], [33.4, 40.8], [40.8, 48.8], [48.8, 52.8], [52.8, 59.5]].map(([a, b]) => ({ a, b }));
const SC = off(W, H);
function draw(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const dv = diveAt(t), k = dv ? dv.k : 0;
  if (k < .999) {
    ctx.fillStyle = '#86d16f'; ctx.fillRect(0, 0, W, H);
    let [cx, cy, z] = camAt(t), iris = null;
    if (dv) { const [px, py] = dv.d.p(); cx = lerp(cx, px, k); cy = lerp(cy, py, k); z = z * (1 + 2.2 * k); iris = [540 + (px - cx) * z, 1050 + (py - cy) * z]; }
    ctx.save(); ctx.translate(540, 1050); ctx.scale(z, z); ctx.translate(-cx, -cy); drawWorld(t); ctx.restore();
    overlays(t);
    if (dv) {
      const r = 1500 * Math.pow(clamp((k - .12) / .88), 1.4);
      if (r > 1) {
        onCanvas(SC, () => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H); drawScene(dv, t); });
        ctx.save(); ctx.beginPath(); ctx.arc(iris[0], iris[1], r, 0, 7); ctx.clip(); ctx.drawImage(SC, 0, 0); ctx.restore();
        ctx.beginPath(); ctx.arc(iris[0], iris[1], r, 0, 7); ctx.lineWidth = 28; ctx.strokeStyle = K.ink; ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = '#fff'; ctx.stroke();
      }
    }
  } else drawScene(dv, t);
  hud(t); deltaFloat(t); captions(t);
}
window.ready = (async () => { for (const w of ['900', '800', '700']) await document.fonts.load(`${w} 40px Inter`); BG.world = buildWorld(); buildScenes(); return true; })();
