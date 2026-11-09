// --- depth: blurred backgrounds + vignette (so the characters pop) ---
function blurred(src, px = 6) { return onCanvas(off(W, H), () => { ctx.filter = `blur(${px}px)`; ctx.drawImage(src, -20, -20, W + 40, H + 40); ctx.filter = 'none'; }); }
function vignette(a = .45) { const g = ctx.createRadialGradient(540, 900, 300, 540, 900, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(10,14,30,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function flashCut(lt, at) { const u = seg(lt, at, at + .22); if (u > 0 && u < 1) { ctx.globalAlpha = 1 - u; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; } }
function speech(x, y, s, text, col = '#fff', size = 46) {
  if (s <= 0) return;
  withT(x, y, s, () => { const w = tw(text, size) + 60; rr(-w / 2, -50, w, 100, 30); fillStroke(col, 7, K.ink); ctx.beginPath(); ctx.moveTo(-10, 46); ctx.lineTo(10, 96); ctx.lineTo(34, 46); fillStroke(col, 7, K.ink); rr(-16, 38, 54, 12, 0); ctx.fillStyle = col; ctx.fill(); txt(text, 0, 2, size, K.ink); });
}
function wallet(x, y, s, open) { // open: 0 closed … 1 wide open (empty inside)
  withT(x, y, s, () => {
    const a = .2 + open * .55;
    for (const sd of [-1, 1]) withT(0, 0, 1, () => {
      ctx.scale(sd, 1); ctx.rotate(-a * .35);
      rr(0, -110, 190, 220, 22); fillStroke('#8a5a33', 8, K.ink);
      rr(18, -84, 154, 50, 10); fillStroke('#6f4626', 5, K.ink); rr(18, -20, 154, 50, 10); fillStroke('#6f4626', 5, K.ink);
      ctx.beginPath(); ctx.moveTo(12, 80); ctx.lineTo(178, 80); ctx.setLineDash([10, 9]); ctx.lineWidth = 4; ctx.strokeStyle = '#c99a6a'; ctx.stroke(); ctx.setLineDash([]);
    });
    rr(-8, -112, 16, 224, 8); fillStroke('#6f4626', 6, K.ink);
  });
}
function moth(x, y, s, t) {
  const f = Math.sin(t * 34);
  withT(x, y, s, () => {
    for (const sd of [-1, 1]) withT(0, 0, 1, () => { ctx.scale(sd, 1); ctx.rotate(-.25 - .5 * f); ctx.beginPath(); ctx.moveTo(4, -6); ctx.quadraticCurveTo(56, -60, 70, -6); ctx.quadraticCurveTo(52, 24, 4, 6); ctx.closePath(); fillStroke('#c9c2b4', 5, K.ink); circle(40, -14, 7, '#a59c8c', 0); });
    ell(0, 0, 12, 26, '#8d8475', 5); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 4, -24); ctx.quadraticCurveTo(sd * 14, -46, sd * 22, -48); ctx.lineWidth = 3; ctx.strokeStyle = K.ink; ctx.stroke(); }
  });
}

// the only dive in the pilot: your whole budget is one $100 bill
const WALLET_T = 2.07;  // "That's it." (scene-local seconds)
function scWallet(lt, t) {
  ctx.drawImage(BG.homeB, 0, 0);
  ctx.fillStyle = 'rgba(15,20,35,.12)'; ctx.fillRect(0, 0, W, H);
  const w = lt > WALLET_T;
  // part 1 — the $100 bill floats in, sparkles
  if (!w || lt < WALLET_T + .45) {
    const into = seg(lt, WALLET_T, WALLET_T + .45), bs = pop(lt, .35, .4) * (1 - .82 * eInOut(into));
    const bx = lerp(580, 640, into), by = lerp(740 + 14 * Math.sin(t * 2.2), 860, eInOut(into));
    if (bs > 0) bill100(bx, by, bs * 1.35, -.06 + .04 * Math.sin(t * 1.7) + into * .4);
    if (!w && lt > .5) for (let k = 0; k < 5; k++) { const u = (lt * .9 + k * .2) % 1; ctx.globalAlpha = Math.sin(Math.PI * u); starPath(330 + k * 130, 560 + ((k * 73) % 5) * 70 - u * 40, 18); fillStroke('#fff6c2', 3, K.ink); ctx.globalAlpha = 1; }
  }
  // part 2 — open the wallet: nothing else in there… except a moth
  if (w) {
    const op = eOut(seg(lt, WALLET_T + .35, WALLET_T + .75));
    wallet(640, 860, pop(lt, WALLET_T, .3) * 1.3, op);
    const mu = seg(lt, WALLET_T + .6, WALLET_T + 1.9);
    if (mu > 0) moth(lerp(640, 820, mu) + 70 * Math.sin(mu * 11), lerp(820, 470, mu) - 40 * Math.sin(mu * 7), .9 + .3 * mu, t);
    if (lt > WALLET_T + .8) for (let k = 0; k < 3; k++) { const u = ((lt - WALLET_T - .8) * .8 + k * .33) % 1; ctx.globalAlpha = (1 - u) * .8; circle(600 + k * 40, 790 - u * 140, 10 + u * 22, '#d8d2c4', 3); ctx.globalAlpha = 1; } // dust puffs
  }
  const happy = lt > .5 && !w;
  pawnChar(200, 1330, 1.45, { pose: w ? 'sad' : happy ? 'up' : 'idle', face: w ? 'sad' : happy ? 'happy' : 'smile', sweat: lt > WALLET_T + .9, t, shadow: false });
  vignette(.35);
  flashCut(lt, WALLET_T);
}
const SCENES = { wallet: scWallet };
function drawScene(dv, t) { SCENES[dv.d.f](dv.lt, t); const tg = dv.d.tag; sceneTag(typeof tg === 'function' ? tg(dv.lt) : tg); }
