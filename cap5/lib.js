// ===== Base helpers =====
const W = 1080, H = 1920, FPS = 30;
const cv = document.getElementById('c');
let ctx = cv.getContext('2d');
const OL = '#262626', LW = 7;
const F = "'Inter', sans-serif";
const C = {
  cream: '#f6ead2', creamD: '#ecdbb8', navy: '#1f3a6b', navyD: '#152a50', gold: '#f3b52f',
  red: '#d9443a', green: '#2f9e4f', orange: '#ee8a2e', skin: '#f0c29a',
};

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const eOut = t => 1 - Math.pow(1 - t, 3);
const eInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const eBack = t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const pop = (t, t0, d = .35) => t < t0 ? 0 : eBack(seg(t, t0, t0 + d));
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function off(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function onCanvas(c, fn) { const old = ctx; ctx = c.getContext('2d'); fn(); ctx = old; return c; }

function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function fillStroke(fill, lw = LW, stroke = OL) {
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.stroke(); }
}
function circle(x, y, r, fill, lw = LW) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); fillStroke(fill, lw); }
function ell(x, y, rx, ry, fill, lw = LW) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); fillStroke(fill, lw); }
function font(size, weight = 900) { ctx.font = `${weight} ${size}px ${F}`; }
window.__T = s => { if (typeof s !== 'string') return s; if (window.__HARVEST) window.__S.add(s); if (window.LANG !== 'en' || !window.TR) return s; if (window.TR[s] !== undefined) return window.TR[s]; return /\d/.test(s) ? window.TR_NUM(s) : s; };
function txt(s, x, y, size, color, align = 'center', o = {}) {
  s = window.__T(s);
  ctx.font = `${o.weight || 900} ${size}px ${o.font || F}`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  if (o.stroke) { ctx.lineWidth = o.stroke; ctx.strokeStyle = o.strokeColor || OL; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); }
  ctx.fillStyle = color; ctx.fillText(s, x, y);
}
function tw(s, size, weight = 900) { s = window.__T(s); font(size, weight); return ctx.measureText(s).width; }
function withT(x, y, s, fn, rot = 0, sx = 1) { ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.scale(s * sx, s); fn(); ctx.restore(); }
function starPath(x, y, r, ri = r * .48) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? ri : r; ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  ctx.closePath();
}
function shadowRR(x, y, w, h, r, dx = 8, dy = 10) { rr(x + dx, y + dy, w, h, r); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill(); }

// quadratic helpers for limbs
function qpt(p0, p1, p2, u) { const a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u; return [a * p0[0] + b * p1[0] + c * p2[0], a * p0[1] + b * p1[1] + c * p2[1]]; }
function subQ(p0, p1, p2, a, b) {
  const s = qpt(p0, p1, p2, a), e = qpt(p0, p1, p2, b);
  const d = [2 * (1 - a) * (p1[0] - p0[0]) + 2 * a * (p2[0] - p1[0]), 2 * (1 - a) * (p1[1] - p0[1]) + 2 * a * (p2[1] - p1[1])];
  return [s, [s[0] + (b - a) * d[0] / 2, s[1] + (b - a) * d[1] / 2], e];
}
function strokeQ(p0, p1, p2, w, col, cap = 'round') {
  ctx.lineCap = cap; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]);
  ctx.lineWidth = w + LW * 2; ctx.strokeStyle = OL; ctx.stroke();
  ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke();
  ctx.lineCap = 'butt';
}

// ===== Characters =====
const POSES = {
  down:    { L: [[-86, -428], [-114, -345], [-106, -262]], R: [[86, -428], [114, -345], [106, -262]] },
  clasp:   { L: [[-86, -428], [-118, -345], [-22, -318]], R: [[86, -428], [118, -345], [22, -318]] },
  hold:    { L: [[-86, -428], [-128, -350], [-60, -332]], R: [[86, -428], [128, -350], [60, -332]] },
  shoot:   { L: [[-86, -428], [-150, -590], [-40, -740]], R: [[86, -428], [150, -610], [44, -770]] },
  up:      { L: [[-86, -428], [-178, -520], [-182, -652]], R: [[86, -428], [178, -520], [182, -652]] },
  lift:    { L: [[-86, -428], [-165, -560], [-70, -700]], R: [[86, -428], [165, -560], [70, -700]] },
  dribble: { L: [[-86, -428], [-114, -345], [-106, -262]], R: [[86, -428], [150, -352], [160, -262]] },
  point:   { L: [[-86, -428], [-114, -345], [-106, -262]], R: [[86, -428], [190, -440], [285, -478]] },
  clip:    { L: [[-86, -428], [-130, -345], [-48, -352]], R: [[86, -428], [126, -330], [36, -330]] },
  block:   { L: [[-86, -428], [-138, -545], [-112, -665]], R: [[86, -428], [138, -545], [112, -665]] },
  chin:    { L: [[-86, -428], [-118, -345], [34, -352]], R: [[86, -428], [160, -390], [46, -468]], front: true },
  head:    { L: [[-86, -428], [-182, -560], [-112, -650]], R: [[86, -428], [182, -560], [112, -650]], front: true },
};
function blendPose(a, b, k) {
  const A = POSES[a], B = POSES[b || a];
  const m = (p, q) => p.map((v, i) => [lerp(v[0], q[i][0], k), lerp(v[1], q[i][1], k)]);
  return { L: m(A.L, B.L), R: m(A.R, B.R) };
}
const P0 = {
  skin: C.skin, hair: 'short', hairC: '#5b3a24', top: 'tank', topC: '#fff', trim: C.red, num: '', numC: null, team: null,
  bottom: 'shorts', botC: '#33415e', shoes: '#fff', sock: '#fff', face: 'smile', pose: 'down', pose2: null, poseK: 0,
  handDY: 0, headband: null, hbStripe: null, glasses: null, beard: null, mustache: null, belly: 0, legs: 'stand',
  blink: 1, eyes: 'dot', blush: true, headS: 1, lookX: 0, lookY: 0, captain: false, item: null, capC: C.red, sweat: false, whistle: false,
};

function person(o) {
  o = Object.assign({}, P0, o);
  const sk = o.skin;
  // legs
  const legs = o.legs === 'tuck'
    ? { L: [[-40, -165], [-82, -112], [-48, -64]], R: [[40, -165], [74, -104], [50, -58]] }
    : { L: [[-40, -165], [-41, -100], [-42, -36]], R: [[40, -165], [41, -100], [42, -36]] };
  const pants = o.bottom === 'pants';
  for (const sd of ['L', 'R']) {
    const p = legs[sd];
    strokeQ(p[0], p[1], p[2], pants ? 54 : 44, pants ? o.botC : sk);
    if (!pants) {
      const [s, c, e] = subQ(p[0], p[1], p[2], 0.62, 1);
      strokeQ(s, c, e, 46, o.sock, 'butt');
      const q = qpt(p[0], p[1], p[2], 0.68);
      ctx.beginPath(); ctx.moveTo(q[0] - 22, q[1]); ctx.lineTo(q[0] + 22, q[1]); ctx.lineWidth = 7; ctx.strokeStyle = o.trim; ctx.stroke();
    }
    const f = p[2], dir = sd === 'L' ? -1 : 1;
    rr(f[0] - 40 + dir * 8, f[1] - 8, 80, 42, 18); fillStroke(o.shoes);
    ctx.beginPath(); ctx.moveTo(f[0] - 36 + dir * 8, f[1] + 22); ctx.lineTo(f[0] + 36 + dir * 8, f[1] + 22); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke();
  }
  // shorts / pants
  if (!pants) {
    ctx.beginPath(); ctx.moveTo(-90, -282); ctx.lineTo(90, -282); ctx.lineTo(102, -140); ctx.lineTo(10, -140); ctx.lineTo(0, -176); ctx.lineTo(-10, -140); ctx.lineTo(-102, -140); ctx.closePath(); fillStroke(o.botC);
    ctx.beginPath(); ctx.moveTo(-84, -270); ctx.lineTo(-94, -148); ctx.moveTo(84, -270); ctx.lineTo(94, -148); ctx.lineWidth = 11; ctx.strokeStyle = o.trim; ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(-94, -290); ctx.lineTo(94, -290); ctx.lineTo(72, -150); ctx.lineTo(12, -150); ctx.lineTo(0, -172); ctx.lineTo(-12, -150); ctx.lineTo(-72, -150); ctx.closePath(); fillStroke(o.botC);
  }
  // neck + shoulders skin
  rr(-30, -508, 60, 100, 22); fillStroke(sk);
  if (o.top === 'tank') ell(0, -428, 102, 40, sk);
  // arms pass 1 (full)
  let ps = blendPose(o.pose, o.pose2, o.poseK);
  if (o.handDY) ps.R[2][1] += o.handDY;
  if (o.handDX) ps.R[2][0] += o.handDX;
  for (const sd of ['L', 'R']) { const p = ps[sd]; strokeQ(p[0], p[1], p[2], 40, sk); }
  // torso
  const bw = 92 + o.belly * 46;
  if (o.top === 'tank') {
    ctx.beginPath();
    ctx.moveTo(-62, -460); ctx.quadraticCurveTo(0, -386, 62, -460);
    ctx.lineTo(84, -454); ctx.quadraticCurveTo(66, -392, 98, -352);
    ctx.quadraticCurveTo(bw + 6, -300, bw, -248); ctx.lineTo(-bw, -248);
    ctx.quadraticCurveTo(-bw - 6, -300, -98, -352); ctx.quadraticCurveTo(-66, -392, -84, -454);
    ctx.closePath(); fillStroke(o.topC);
    // trims
    ctx.lineCap = 'round'; ctx.lineWidth = 9; ctx.strokeStyle = o.trim;
    ctx.beginPath(); ctx.moveTo(-55, -452); ctx.quadraticCurveTo(0, -388, 55, -452); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(78, -446); ctx.quadraticCurveTo(62, -392, 90, -356); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-78, -446); ctx.quadraticCurveTo(-62, -392, -90, -356); ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-60, -466); ctx.quadraticCurveTo(0, -428, 60, -466);
    ctx.lineTo(102, -446); ctx.quadraticCurveTo(bw + 6, -360, bw, -248); ctx.lineTo(-bw, -248);
    ctx.quadraticCurveTo(-bw - 6, -360, -102, -446); ctx.closePath(); fillStroke(o.topC);
    if (o.top === 'tee') { ctx.beginPath(); ctx.moveTo(-52, -462); ctx.quadraticCurveTo(0, -414, 52, -462); ctx.lineWidth = 9; ctx.strokeStyle = o.trim; ctx.lineCap = 'round'; ctx.stroke(); }
    else {
    ctx.beginPath(); ctx.moveTo(-44, -462); ctx.lineTo(-6, -420); ctx.lineTo(-30, -404); ctx.lineTo(-58, -452); ctx.closePath(); fillStroke(o.trim, 5);
    ctx.beginPath(); ctx.moveTo(44, -462); ctx.lineTo(6, -420); ctx.lineTo(30, -404); ctx.lineTo(58, -452); ctx.closePath(); fillStroke(o.trim, 5);
    }
  }
  if (o.team) txt(o.team, 0, -398, o.team.length > 6 ? 22 : 26, o.numC || o.trim, 'center', { stroke: 6 });
  if (o.num) txt(o.num, 0, o.team ? -328 : -340, 92, o.numC || o.trim, 'center', { stroke: 10 });
  if (o.whistle) {
    ctx.beginPath(); ctx.moveTo(-34, -455); ctx.quadraticCurveTo(0, -360, 34, -455); ctx.lineWidth = 4; ctx.strokeStyle = '#ddd'; ctx.stroke();
    rr(-14, -392, 28, 18, 6); fillStroke('#c8c8c8', 4);
  }
  if (o.item) o.item();
  // arms pass 2 (forearms on top)
  for (const sd of ['L', 'R']) {
    const p = ps[sd];
    if (o.top === 'shirt' || o.top === 'tee') { const [s, c, e] = subQ(p[0], p[1], p[2], 0, 0.36); strokeQ(s, c, e, 58, o.topC); }
    // outline from u=.46, fill from u=.42 so the fill hides the anti-aliased seam at the cut
    let [s, c, e] = subQ(p[0], p[1], p[2], 0.46, 1);
    ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(s[0], s[1]); ctx.quadraticCurveTo(c[0], c[1], e[0], e[1]); ctx.lineWidth = 40 + LW * 2; ctx.strokeStyle = OL; ctx.stroke();
    [s, c, e] = subQ(p[0], p[1], p[2], 0.42, 1);
    ctx.beginPath(); ctx.moveTo(s[0], s[1]); ctx.quadraticCurveTo(c[0], c[1], e[0], e[1]); ctx.lineWidth = 40; ctx.strokeStyle = sk; ctx.stroke();
    circle(p[2][0], p[2][1], 25, sk);
  }
  if (o.captain) {
    const p = ps.L; const q = qpt(p[0], p[1], p[2], 0.3), q2 = qpt(p[0], p[1], p[2], 0.34);
    const ang = Math.atan2(q2[1] - q[1], q2[0] - q[0]);
    withT(q[0], q[1], 1, () => { rr(-14, -30, 28, 60, 6); fillStroke(C.gold, 5); }, ang);
    txt('C', q[0], q[1], 26, OL);
  }
  // head
  const hy = -578 + (o.headDY || 0), R = 105;
  ctx.save(); ctx.translate(0, -470); ctx.scale(o.headS, o.headS); ctx.translate(0, 470);
  if (o.hair === 'curly') curlyBack(o, hy, R);
  circle(-R + 4, hy + 12, 22, sk); circle(R - 4, hy + 12, 22, sk);
  circle(0, hy, R, sk);
  hair(o, hy, R);
  faceDraw(o, hy, R);
  ctx.restore();
  if (POSES[o.pose].front) for (const sd of ['L', 'R']) circle(ps[sd][2][0], ps[sd][2][1], 25, sk);
}

function curlyPts(hy, R) {
  const pts = [];
  for (let i = 0; i <= 8; i++) { const a = Math.PI * (1.06 + i * 0.11); pts.push([Math.cos(a) * (R + 4), hy + Math.sin(a) * (R + 4) - 6, 34]); }
  for (let i = 0; i <= 5; i++) { const a = Math.PI * (1.18 + i * 0.128); pts.push([Math.cos(a) * (R - 26), hy + Math.sin(a) * (R - 26) - 30, 36]); }
  return pts;
}
function curlyBack(o, hy, R) {
  const pts = curlyPts(hy, R);
  ctx.beginPath(); for (const [x, y, r] of pts) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 7); }
  ctx.lineWidth = LW * 2; ctx.strokeStyle = OL; ctx.stroke();
  ctx.fillStyle = o.hairC; ctx.fill();
}
function hair(o, hy, R) {
  if (o.hair === 'curly') {
    ctx.beginPath(); ctx.moveTo(R + 2, hy - 2); ctx.arc(0, hy, R + 2, -0.02, Math.PI + 0.02, true);
    ctx.quadraticCurveTo(-R + 10, hy - 40, -50, hy - 50); ctx.quadraticCurveTo(0, hy - 62, 50, hy - 50); ctx.quadraticCurveTo(R - 10, hy - 40, R + 2, hy - 2);
    ctx.closePath(); fillStroke(o.hairC);
    const pts = curlyPts(hy, R);
    ctx.fillStyle = o.hairC; for (const [x, y, r] of pts) { ctx.beginPath(); ctx.arc(x, y, r - LW / 2, 0, 7); ctx.fill(); }
    ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (const [x, y, r] of pts.slice(9)) { ctx.beginPath(); ctx.arc(x - 4, y - 4, r * .45, Math.PI * 1.1, Math.PI * 1.6); ctx.stroke(); }
  } else if (o.hair === 'short') {
    ctx.beginPath();
    ctx.moveTo(R + 3, hy + 12);
    ctx.arc(0, hy, R + 5, 0.12, Math.PI - 0.12, true);
    ctx.quadraticCurveTo(-R + 6, hy - 40, -74, hy - 54);
    ctx.quadraticCurveTo(-58, hy - 26, -38, hy - 52);
    ctx.quadraticCurveTo(-18, hy - 24, 4, hy - 54);
    ctx.quadraticCurveTo(26, hy - 26, 46, hy - 52);
    ctx.quadraticCurveTo(66, hy - 28, 80, hy - 50);
    ctx.quadraticCurveTo(R - 2, hy - 36, R + 3, hy + 12);
    ctx.closePath(); fillStroke(o.hairC);
  } else if (o.hair === 'buzz') {
    ctx.beginPath();
    ctx.moveTo(R + 2, hy + 2);
    ctx.arc(0, hy, R + 3, 0.02, Math.PI - 0.02, true);
    ctx.quadraticCurveTo(-R + 4, hy - 44, -60, hy - 50);
    ctx.quadraticCurveTo(0, hy - 60, 60, hy - 50);
    ctx.quadraticCurveTo(R - 4, hy - 44, R + 2, hy + 2);
    ctx.closePath(); fillStroke(o.hairC);
  } else if (o.hair === 'bald') {
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * (R - 6), hy - 6, 20, 38, 0, 0, 7); fillStroke(o.hairC, 6); }
    ctx.beginPath(); ctx.arc(-30, hy - 62, 22, Math.PI * 1.1, Math.PI * 1.6); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineCap = 'round'; ctx.stroke();
  } else if (o.hair === 'capback') {
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * (R - 6), hy + 4, 20, 30, 0, 0, 7); fillStroke(o.hairC, 6); }
    ctx.beginPath(); ctx.arc(0, hy - 12, R + 6, Math.PI, 0); ctx.closePath(); fillStroke(o.capC);
    ctx.beginPath(); ctx.moveTo(0, hy - 12 - R); ctx.lineTo(0, hy - 40); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, hy - 12, 40, 26, 0, Math.PI, 0); ctx.closePath(); fillStroke(o.hairC, 6);
    ctx.beginPath(); ctx.moveTo(-30, hy - 30); ctx.lineTo(30, hy - 30); ctx.lineWidth = 6; ctx.strokeStyle = '#ddd'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-R - 6, hy - 12); ctx.lineTo(R + 6, hy - 12); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-70, hy - 14); ctx.quadraticCurveTo(-56, hy + 6, -40, hy - 12); ctx.quadraticCurveTo(-24, hy + 8, -8, hy - 12); ctx.quadraticCurveTo(10, hy + 6, 26, hy - 12); ctx.quadraticCurveTo(44, hy + 4, 62, hy - 14); ctx.closePath(); fillStroke(o.hairC, 5);
    circle(0, hy - 18 - R, 9, o.capC, 5);
  } else if (o.hair === 'cap') {
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * (R - 8), hy + 2, 18, 26, 0, 0, 7); fillStroke(o.hairC, 6); }
    ctx.beginPath(); ctx.arc(0, hy - 16, R + 4, Math.PI, 0); ctx.closePath(); fillStroke(o.capC);
    ctx.beginPath(); ctx.moveTo(0, hy - 120); ctx.lineTo(0, hy - 20); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, hy - 18, R + 34, 26, 0, 0, Math.PI); fillStroke(o.capC);
    circle(0, hy - 122, 9, o.capC, 5);
  }
  if (o.headband) {
    ctx.save(); ctx.beginPath(); ctx.arc(0, hy, R + 7, 0, 7); ctx.clip();
    ctx.beginPath();
    ctx.moveTo(-R - 12, hy - 52); ctx.quadraticCurveTo(0, hy - 96, R + 12, hy - 52);
    ctx.lineTo(R + 12, hy - 22); ctx.quadraticCurveTo(0, hy - 66, -R - 12, hy - 22); ctx.closePath();
    fillStroke(o.headband);
    if (o.hbStripe) { ctx.beginPath(); ctx.moveTo(-R - 12, hy - 37); ctx.quadraticCurveTo(0, hy - 81, R + 12, hy - 37); ctx.lineWidth = 7; ctx.strokeStyle = o.hbStripe; ctx.stroke(); }
    ctx.restore();
  }
}

function faceDraw(o, hy, R) {
  const ey = hy + 10, ex = 38, f = o.face, bl = o.blink;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (o.beard) {
    ctx.beginPath(); ctx.moveTo(-R + 4, hy + 4); ctx.quadraticCurveTo(-R + 8, hy + R + 14, 0, hy + R + 16);
    ctx.quadraticCurveTo(R - 8, hy + R + 14, R - 4, hy + 4); ctx.lineTo(R - 26, hy + 22);
    ctx.quadraticCurveTo(0, hy + 30, -R + 26, hy + 22); ctx.closePath(); fillStroke(o.beard, 6);
  }
  if (o.blush && !o.beard && f !== 'shout') {
    ctx.fillStyle = 'rgba(235,110,100,.30)';
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * 64, hy + 42, 19, 12, 0, 0, 7); ctx.fill(); }
  }
  // eyes
  if (o.glasses !== 'sun') {
    for (const x of [-ex, ex]) {
      if (f === 'happy') { ctx.beginPath(); ctx.moveTo(x - 16, ey + 5); ctx.quadraticCurveTo(x, ey - 17, x + 16, ey + 5); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke(); }
      else if (f === 'surprise') {
        ctx.beginPath(); ctx.ellipse(x, ey, 16, 19 * bl, 0, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke();
        ctx.beginPath(); ctx.ellipse(x, ey + 2, 8, 9 * bl, 0, 0, 7); ctx.fillStyle = OL; ctx.fill();
      } else if (o.eyes === 'comic') {
        const sad = f === 'sad' || f === 'nervous', fierce = f === 'determined' || f === 'shout';
        ctx.beginPath(); ctx.ellipse(x, ey, 17, 21 * bl, 0, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke();
        if (bl > .4) {
          ctx.save(); ctx.beginPath(); ctx.ellipse(x, ey, 17, 21 * bl, 0, 0, 7); ctx.clip();
          circle(x + 3 + o.lookX, ey + 3 + o.lookY + (sad ? 3 : 0), f === 'surprise' ? 7 : 10, OL, 0);
          circle(x + 6 + o.lookX, ey - 2 + o.lookY, 3.4, '#fff', 0);
          if (fierce || sad) {
            const side = x < 0 ? -1 : 1, ix = x - side * 20, ox = x + side * 20;
            ctx.beginPath(); ctx.moveTo(ix, fierce ? ey - 6 : ey - 18); ctx.lineTo(ox, fierce ? ey - 18 : ey - 8); ctx.lineTo(ox, ey - 30); ctx.lineTo(ix, ey - 30); ctx.closePath(); ctx.fillStyle = o.skin; ctx.fill();
            ctx.beginPath(); ctx.moveTo(ix, fierce ? ey - 6 : ey - 18); ctx.lineTo(ox, fierce ? ey - 18 : ey - 8); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke();
          }
          ctx.restore();
        }
      } else {
        const ry = (f === 'determined' || f === 'shout' ? 9 : 13) * bl;
        ctx.beginPath(); ctx.ellipse(x, ey + (f === 'sad' ? 4 : 0), 10, Math.max(ry, 1.5), 0, 0, 7); ctx.fillStyle = OL; ctx.fill();
        if (bl > .5) { ctx.beginPath(); ctx.arc(x + 3, ey - 4, 3.2, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); }
      }
    }
  }
  // brows
  const browC = o.hair === 'bald' ? '#8a8a8a' : OL;
  ctx.lineWidth = 7; ctx.strokeStyle = browC;
  for (const [x, side] of [[-ex, -1], [ex, 1]]) {
    const ix = x - side * 17, ox = x + side * 17;
    ctx.beginPath();
    if (f === 'surprise') { ctx.moveTo(ix, ey - 40); ctx.quadraticCurveTo(x, ey - 54, ox, ey - 40); }
    else if (f === 'determined' || f === 'shout') { ctx.moveTo(ix, ey - 22); ctx.lineTo(ox, ey - 36); }
    else if (f === 'nervous' || f === 'sad') { ctx.moveTo(ix, ey - 40); ctx.lineTo(ox, ey - 27); }
    else { ctx.moveTo(ix, ey - 30); ctx.quadraticCurveTo(x, ey - 40, ox, ey - 30); }
    ctx.stroke();
  }
  if (o.glasses === 'sun') {
    for (const x of [-ex, ex]) { rr(x - 29, ey - 18, 58, 36, 12); fillStroke('#2a2a2a', 6); ctx.beginPath(); ctx.moveTo(x - 14, ey - 8); ctx.lineTo(x - 4, ey - 12); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-9, ey - 6); ctx.lineTo(9, ey - 6); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke();
  } else if (o.glasses === 'clear') {
    for (const x of [-ex, ex]) { ctx.beginPath(); ctx.arc(x, ey, 26, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-12, ey - 4); ctx.lineTo(12, ey - 4); ctx.lineWidth = 6; ctx.stroke();
  }
  // nose
  ctx.beginPath(); ctx.arc(0, hy + 24, 9, 0.15 * Math.PI, 0.85 * Math.PI); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke();
  if (o.mustache) {
    ctx.beginPath(); ctx.moveTo(-38, hy + 46); ctx.quadraticCurveTo(-20, hy + 26, 0, hy + 38); ctx.quadraticCurveTo(20, hy + 26, 38, hy + 46);
    ctx.quadraticCurveTo(0, hy + 50, -38, hy + 46); ctx.closePath(); fillStroke(o.mustache, 5);
  }
  // mouth
  const my = o.mustache ? 12 : 0;
  ctx.lineWidth = 7; ctx.strokeStyle = OL;
  if (f === 'smile' || f === 'think') { ctx.beginPath(); ctx.arc(f === 'think' ? 10 : 0, hy + 38 + my, 30, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke(); }
  else if (f === 'happy') {
    ctx.save();
    ctx.beginPath(); ctx.moveTo(-42, hy + 42); ctx.quadraticCurveTo(0, hy + 52, 42, hy + 42);
    ctx.quadraticCurveTo(38, hy + 96, 0, hy + 96); ctx.quadraticCurveTo(-38, hy + 96, -42, hy + 42); ctx.closePath();
    ctx.fillStyle = '#6b2121'; ctx.fill(); ctx.clip();
    ell(0, hy + 92, 26, 15, '#ef7b7b', 0); rr(-40, hy + 36, 80, 18, 4); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(-42, hy + 42); ctx.quadraticCurveTo(0, hy + 52, 42, hy + 42);
    ctx.quadraticCurveTo(38, hy + 96, 0, hy + 96); ctx.quadraticCurveTo(-38, hy + 96, -42, hy + 42); ctx.closePath();
    ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke();
  }
  else if (f === 'surprise') ell(0, hy + 64 + my, 16, 21, '#6b2121', 6);
  else if (f === 'nervous') { ctx.beginPath(); ctx.moveTo(-28, hy + 62); ctx.quadraticCurveTo(-14, hy + 52, 0, hy + 62); ctx.quadraticCurveTo(14, hy + 72, 28, hy + 62); ctx.lineWidth = 6; ctx.stroke(); }
  else if (f === 'determined') { ctx.beginPath(); ctx.moveTo(-26, hy + 60 + my); ctx.quadraticCurveTo(4, hy + 66 + my, 30, hy + 54 + my); ctx.stroke(); }
  else if (f === 'shout') { rr(-32, hy + 46, 64, 44, 20); fillStroke('#6b2121', 6); rr(-24, hy + 49, 48, 10, 4); ctx.fillStyle = '#fff'; ctx.fill(); }
  else if (f === 'sad') { ctx.beginPath(); ctx.arc(0, hy + 82, 24, 1.2 * Math.PI, 1.8 * Math.PI); ctx.stroke(); }
  if (o.sweat) {
    ctx.beginPath(); ctx.moveTo(R - 18, hy - 46); ctx.quadraticCurveTo(R + 4, hy - 8, R - 18, hy - 2); ctx.quadraticCurveTo(R - 40, hy - 8, R - 18, hy - 46);
    fillStroke('#7fd0ff', 5);
  }
}

function blinkAt(t, ph = 0) { const p = (t + ph) % 3.4; return p < 0.13 ? 0.12 : 1; }
function shadowE(x, y, rx, a = .18) { ctx.beginPath(); ctx.ellipse(x, y, rx, rx * 0.16, 0, 0, 7); ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.fill(); }

// ===== Props =====
function ball(x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fillStyle = C.orange; ctx.fill();
  ctx.save(); ctx.clip();
  ctx.beginPath(); ctx.arc(r * .35, r * .35, r, 0, 7); ctx.fillStyle = 'rgba(0,0,0,.10)'; ctx.fill();
  ctx.strokeStyle = OL; ctx.lineWidth = Math.max(3, r * .1);
  ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke();
  ctx.beginPath(); ctx.arc(-r * 1.45, 0, r * 1.05, -0.8, 0.8); ctx.stroke();
  ctx.beginPath(); ctx.arc(r * 1.45, 0, r * 1.05, Math.PI - 0.8, Math.PI + 0.8); ctx.stroke();
  ctx.restore();
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.lineWidth = Math.max(4, r * .15); ctx.strokeStyle = OL; ctx.stroke();
  ctx.restore();
}
function hoopBack(x, y, s, poleLen = 400) {
  withT(x, y, s, () => {
    rr(-15, -100, 30, poleLen, 8); fillStroke('#7b8794');
    rr(-130, -205, 260, 168, 12); fillStroke('#ffffff');
    rr(-48, -118, 96, 76, 4); ctx.lineWidth = 8; ctx.strokeStyle = C.red; ctx.stroke();
    rr(-14, -42, 28, 30, 4); fillStroke('#9aa5b1', 5);
    ctx.beginPath(); ctx.ellipse(0, 0, 64, 17, 0, Math.PI, Math.PI * 2);
    ctx.lineWidth = 16; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#e8562a'; ctx.stroke();
  });
}
function hoopFront(x, y, s, stretch = 0) {
  withT(x, y, s, () => {
    const n = 8, top = 64, bot = 38, h = 92 * (1 + stretch), bx = bot * (1 - stretch * .25);
    const tp = i => [Math.cos(Math.PI * i / n) * top, Math.sin(Math.PI * i / n) * 17];
    const bp = i => [Math.cos(Math.PI * i / n) * bx, h + Math.sin(Math.PI * i / n) * 10];
    for (const [w, c] of [[8, OL], [4, '#fff']]) {
      ctx.lineWidth = w; ctx.strokeStyle = c; ctx.lineCap = 'round';
      for (let i = 0; i <= n; i++) {
        const a = tp(i), b = bp(Math.min(n, i + 1)), b2 = bp(Math.max(0, i - 1));
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.moveTo(a[0], a[1]); ctx.lineTo(b2[0], b2[1]); ctx.stroke();
      }
      ctx.beginPath(); ctx.ellipse(0, h, bx, 10, 0, 0, Math.PI); ctx.stroke();
    }
    ctx.beginPath(); ctx.ellipse(0, 0, 64, 17, 0, 0, Math.PI);
    ctx.lineWidth = 16; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#e8562a'; ctx.stroke();
  });
}

const TEAMS = {
  HAL: { c1: C.navy, c2: C.gold, band: '#fff', tc: C.navy, abbr: 'HAL' },
  TIT: { c1: C.red, c2: '#fff', band: '#fff', tc: C.red, abbr: 'TIT' },
  UNI: { c1: '#7a1f2b', c2: '#f1e3c6', band: '#f1e3c6', tc: '#7a1f2b', abbr: 'UNIV' },
  BRA: { c1: '#1f5fbf', c2: '#ffffff', band: '#ffffff', tc: '#1f5fbf', abbr: 'BRAVO' },
};
function shieldPath() {
  ctx.beginPath(); ctx.moveTo(-46, -54); ctx.lineTo(46, -54); ctx.lineTo(46, 6);
  ctx.quadraticCurveTo(46, 46, 0, 62); ctx.quadraticCurveTo(-46, 46, -46, 6); ctx.closePath();
}
function crest(id, x, y, s) {
  withT(x, y, s, () => {
    if (id === 'none') {
      circle(0, 0, 50, '#e9e4da', 6); ball(0, 0, 30, .5); return;
    }
    const T = TEAMS[id];
    shieldPath(); ctx.fillStyle = T.c1; ctx.fill();
    ctx.save(); shieldPath(); ctx.clip();
    for (let i = -3; i <= 3; i += 2) { ctx.fillStyle = T.c2; ctx.fillRect(i * 13 - 6.5, -20, 13, 90); }
    ctx.fillStyle = T.band; ctx.fillRect(-50, -54, 100, 34);
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(-46, -20); ctx.lineTo(46, -20); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke();
    shieldPath(); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke();
    txt(T.abbr, 0, -36, T.abbr.length > 3 ? 20 : 26, T.tc);
  });
}
function flagVE(x, y, w, h) {
  ctx.save(); rr(x, y, w, h, 7); ctx.clip();
  ctx.fillStyle = '#FFCC00'; ctx.fillRect(x, y, w, h / 3);
  ctx.fillStyle = '#00247D'; ctx.fillRect(x, y + h / 3, w, h / 3);
  ctx.fillStyle = '#CF142B'; ctx.fillRect(x, y + 2 * h / 3, w, h / 3 + 1);
  const cx = x + w / 2, cy = y + h * .78, r = h * .36;
  for (let i = 0; i < 8; i++) { const a = Math.PI + Math.PI * (0.18 + i * 0.64 / 7); starPath(cx + Math.cos(a) * r, cy + Math.sin(a) * r, h * .045); ctx.fillStyle = '#fff'; ctx.fill(); }
  ctx.restore(); rr(x, y, w, h, 7); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke();
}

function banner(t, t0, str, y = 480, size = 60, o = {}) {
  if (t < t0) return;
  let s = pop(t, t0);
  if (o.out && t > o.out) s *= 1 - eOut(seg(t, o.out, o.out + .2));
  if (s <= 0.001) return;
  const w = tw(str, size) + size * 1.1, h = size * 1.6;
  withT(o.x || W / 2, y, s, () => {
    shadowRR(-w / 2, -h / 2, w, h, 22);
    rr(-w / 2, -h / 2, w, h, 22); fillStroke(o.bg || '#fff', 7);
    txt(str, 0, 3, size, o.color || OL);
  }, o.rot || 0);
}
function bubble(x, y, w, h, tx, ty, str, size, s) {
  if (s <= 0) return;
  withT(x, y, s, () => {
    const paths = () => { rr(-w / 2, -h / 2, w, h, 34); };
    const tail = () => { ctx.beginPath(); ctx.moveTo(tx - 34, h / 2 - 4); ctx.lineTo(tx + 10, ty); ctx.lineTo(tx + 30, h / 2 - 4); ctx.closePath(); };
    ctx.lineJoin = 'round';
    paths(); ctx.lineWidth = LW * 2; ctx.strokeStyle = OL; ctx.stroke();
    tail(); ctx.stroke();
    paths(); ctx.fillStyle = '#fff'; ctx.fill(); tail(); ctx.fill();
    txt(str, 0, 2, size, OL);
  });
}
function stamp(x, y, s, rot, l1, l2, col = C.green) {
  if (s <= 0) return;
  withT(x, y, s, () => {
    const w = Math.max(tw(l1, 46), tw(l2 || '', 62)) + 70, h = l2 ? 170 : 110;
    rr(-w / 2, -h / 2, w, h, 18); ctx.fillStyle = 'rgba(255,255,255,.82)'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = col; ctx.stroke();
    rr(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 10); ctx.lineWidth = 4; ctx.stroke();
    if (l2) { txt(l1, 0, -30, 46, col); txt(l2, 0, 34, 62, col); } else txt(l1, 0, 2, 52, col);
  }, rot);
}
function confetti(t, t0, n = 150, seed = 3, cols = [C.gold, C.red, '#3fb3e8', '#ffffff', '#6cc160', '#ff8ac2']) {
  if (t < t0) return;
  const r = rng(seed), dt = t - t0;
  for (let i = 0; i < n; i++) {
    const x0 = r() * W, sp = 380 + r() * 520, y0 = -60 - r() * 1300, ph = r() * 6.28, spin = 3 + r() * 6, col = cols[Math.floor(r() * cols.length)];
    const y = y0 + sp * dt; if (y < -60 || y > H + 60) continue;
    const x = x0 + Math.sin(dt * 2.4 + ph) * 46;
    ctx.save(); ctx.translate(x, y); ctx.rotate(ph + dt * spin * .4); ctx.scale(1, Math.cos(dt * spin + ph));
    ctx.fillStyle = col; ctx.fillRect(-9, -15, 18, 30); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.strokeRect(-9, -15, 18, 30);
    ctx.restore();
  }
}
function bigMark(x, y, s, ch, col) {
  if (s <= 0) return;
  withT(x, y, s, () => { txt(ch, 0, 0, 150, col, 'center', { stroke: 16 }); });
}
function rays(t, c1 = C.cream, c2 = '#efdcb6', cx = W / 2, cy = 1000) {
  ctx.fillStyle = c1; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = c2; const n = 22, a0 = t * .12;
  for (let i = 0; i < n; i++) {
    const a = a0 + i * Math.PI * 2 / n;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 2400, cy + Math.sin(a) * 2400);
    ctx.lineTo(cx + Math.cos(a + Math.PI / n) * 2400, cy + Math.sin(a + Math.PI / n) * 2400); ctx.closePath(); ctx.fill();
  }
}
