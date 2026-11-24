// motor/peon_mix.js — el peón del estilo "mix" (desde el 23 nov): contorno grueso, sombreado de dibujo y caras con gestos.
// Uso en una composición HyperFrames: <script src="assets/peon_mix.js"></script> y después
// el.innerHTML = PeonMix.pawn("id", PeonMix.YOU, {hat, mustache, monocle, thickBrows, tie, shovel, cap: "#color"}).
// Partes animables: #id-all, #id-aL/#id-aR (brazos, rotation con svgOrigin "0 0"), #id-head, #id-pup,
// ojos #id-eOpen/eStar/eShock/eHappy, cejas #id-bL/#id-bR, bocas #id-mGrin/mO/mWob/mSmirk/mLaugh, sudor #id-sw.
(function () {
  const O = "#16202e";
  // ---------- peón dibujado (sombreado de dibujo animado, contorno grueso, caras con gestos) ----------
  function arm(c) {
    return `<path d="M0 0 C -18 -70 -26 -140 -16 -200" stroke="${O}" stroke-width="64" stroke-linecap="round" fill="none"/>
      <path d="M0 0 C -18 -70 -26 -140 -16 -200" stroke="${c.main}" stroke-width="40" stroke-linecap="round" fill="none"/>
      <path d="M-8 -20 C -20 -80 -24 -130 -20 -170" stroke="${c.light}" stroke-width="8" stroke-linecap="round" fill="none" opacity=".7"/>
      <circle cx="-16" cy="-210" r="40" fill="${c.main}" stroke="${O}" stroke-width="12"/>
      <circle cx="-30" cy="-224" r="10" fill="${c.light}" opacity=".9"/>`;
  }
  function eye(x, y) {
    return `<ellipse cx="${x}" cy="${y}" rx="38" ry="48" fill="#fff" stroke="${O}" stroke-width="10"/>`;
  }
  function star(x, y, r) {
    let p = [];
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; p.push((x + rr * Math.cos(a)).toFixed(1) + "," + (y + rr * Math.sin(a)).toFixed(1)); }
    return `<polygon points="${p.join(" ")}" fill="#ffd23f" stroke="${O}" stroke-width="6" stroke-linejoin="round"/>`;
  }
  function pawn(id, c, x) {
    x = x || {};
    const BODY = "M 212 452 C 202 560 182 640 160 724 L 440 724 C 418 640 398 560 388 452 Z";
    const L = [248, 284], R = [352, 284];
    let s = `<svg viewBox="0 -60 600 880" xmlns="http://www.w3.org/2000/svg">
      <defs><clipPath id="${id}-hc"><circle cx="300" cy="290" r="150"/></clipPath><clipPath id="${id}-bc"><path d="${BODY}"/></clipPath></defs>
      <g id="${id}-all">
      <ellipse cx="300" cy="770" rx="236" ry="40" fill="#000" opacity=".28"/>
      <ellipse cx="300" cy="736" rx="204" ry="54" fill="${c.dark}" stroke="${O}" stroke-width="14"/>
      <ellipse cx="300" cy="722" rx="184" ry="34" fill="${c.shade}"/>
      <path d="${BODY}" fill="${c.main}"/>
      <g clip-path="url(#${id}-bc)"><path d="M 336 440 C 362 560 380 650 404 740 L 480 740 L 480 440 Z" fill="${c.shade}"/></g>
      <path d="M 232 486 C 222 566 206 640 194 700" stroke="${c.light}" stroke-width="16" stroke-linecap="round" fill="none" opacity=".75"/>
      <path d="${BODY}" fill="none" stroke="${O}" stroke-width="14" stroke-linejoin="round"/>
      ${x.tie ? `<path d="M300 470 L 326 500 L 312 620 L 300 640 L 288 620 L 274 500 Z" fill="#ff4a5a" stroke="${O}" stroke-width="8" stroke-linejoin="round"/>` : ""}
      <ellipse cx="300" cy="452" rx="120" ry="30" fill="${c.shade}" stroke="${O}" stroke-width="12"/>
      <g transform="translate(222 500)"><g id="${id}-aL">${arm(c)}</g></g>
      <g transform="translate(378 500) scale(-1 1)"><g id="${id}-aR">${arm(c)}${x.shovel ? `
        <line x1="-16" y1="-120" x2="-16" y2="-372" stroke="${O}" stroke-width="30" stroke-linecap="round"/>
        <line x1="-16" y1="-120" x2="-16" y2="-372" stroke="#b37a4f" stroke-width="14" stroke-linecap="round"/>
        <path d="M -76 -372 L 44 -372 L 30 -470 Q -16 -500 -62 -470 Z" fill="#9aa3c7" stroke="${O}" stroke-width="12" stroke-linejoin="round"/>
        <g fill="#f08a45" stroke="${O}" stroke-width="7"><ellipse cx="-40" cy="-470" rx="26" ry="12"/><ellipse cx="10" cy="-478" rx="26" ry="12"/><ellipse cx="-16" cy="-492" rx="26" ry="12"/></g>` : ""}</g></g>
      <g id="${id}-head">
        <g clip-path="url(#${id}-hc)"><circle cx="300" cy="290" r="150" fill="${c.shade}"/><circle cx="276" cy="262" r="150" fill="${c.main}"/></g>
        <path d="M 196 226 A 118 118 0 0 1 280 160" stroke="${c.light}" stroke-width="20" stroke-linecap="round" fill="none" opacity=".9"/>
        <circle cx="300" cy="290" r="150" fill="none" stroke="${O}" stroke-width="14"/>
        <ellipse cx="208" cy="352" rx="30" ry="17" fill="${c.blush}" opacity=".5"/><ellipse cx="392" cy="352" rx="30" ry="17" fill="${c.blush}" opacity=".5"/>
        <g id="${id}-face">
          <g id="${id}-eOpen">${eye(L[0], L[1])}${eye(R[0], R[1])}
            <g id="${id}-pup"><ellipse cx="${L[0] + 6}" cy="${L[1] + 8}" rx="19" ry="25" fill="${O}"/><ellipse cx="${R[0] + 6}" cy="${R[1] + 8}" rx="19" ry="25" fill="${O}"/>
            <circle cx="${L[0] + 1}" cy="${L[1] - 2}" r="7" fill="#fff"/><circle cx="${R[0] + 1}" cy="${R[1] - 2}" r="7" fill="#fff"/></g></g>
          <g id="${id}-eStar" opacity="0">${eye(L[0], L[1])}${eye(R[0], R[1])}${star(L[0], L[1] + 4, 26)}${star(R[0], R[1] + 4, 26)}</g>
          <g id="${id}-eShock" opacity="0"><ellipse cx="${L[0] - 4}" cy="${L[1] - 4}" rx="44" ry="56" fill="#fff" stroke="${O}" stroke-width="10"/><ellipse cx="${R[0] + 4}" cy="${R[1] - 4}" rx="44" ry="56" fill="#fff" stroke="${O}" stroke-width="10"/>
            <circle cx="${L[0] - 2}" cy="${L[1]}" r="9" fill="${O}"/><circle cx="${R[0] + 2}" cy="${R[1]}" r="9" fill="${O}"/></g>
          <g id="${id}-eSpiral" opacity="0">${eye(L[0], L[1])}${eye(R[0], R[1])}<g stroke="${O}" stroke-width="7" fill="none" stroke-linecap="round"><path d="M ${L[0]} ${L[1]} m -4 0 a 4 4 0 1 1 8 0 a 10 10 0 1 1 -20 0 a 16 16 0 1 1 32 0 a 22 22 0 1 1 -44 0"/><path d="M ${R[0]} ${R[1]} m -4 0 a 4 4 0 1 1 8 0 a 10 10 0 1 1 -20 0 a 16 16 0 1 1 32 0 a 22 22 0 1 1 -44 0"/></g></g>
              <g id="${id}-eHappy" opacity="0" stroke="${O}" stroke-width="13" stroke-linecap="round" fill="none">
            <path d="M ${L[0] - 32} ${L[1] + 10} Q ${L[0]} ${L[1] - 34} ${L[0] + 32} ${L[1] + 10}"/><path d="M ${R[0] - 32} ${R[1] + 10} Q ${R[0]} ${R[1] - 34} ${R[0] + 32} ${R[1] + 10}"/></g>
          ${x.monocle ? `<circle cx="${R[0]}" cy="${R[1]}" r="54" fill="none" stroke="#ffd23f" stroke-width="10"/><circle cx="${R[0]}" cy="${R[1]}" r="60" fill="none" stroke="${O}" stroke-width="4"/>
            <path d="M ${R[0] + 40} ${R[1] + 40} Q 430 420 400 470" stroke="#ffd23f" stroke-width="5" fill="none"/>` : ""}
          <g stroke="${O}" stroke-width="${x.thickBrows ? 20 : 14}" stroke-linecap="round" fill="none">
            <path id="${id}-bL" d="M ${L[0] - 34} ${L[1] - 74} Q ${L[0]} ${L[1] - 90} ${L[0] + 34} ${L[1] - 74}"/>
            <path id="${id}-bR" d="M ${R[0] - 34} ${R[1] - 74} Q ${R[0]} ${R[1] - 90} ${R[0] + 34} ${R[1] - 74}"/></g>
          <g id="${id}-mGrin" opacity="0"><path d="M 236 354 Q 300 366 364 354 Q 358 436 300 440 Q 242 436 236 354 Z" fill="#5a1020" stroke="${O}" stroke-width="10" stroke-linejoin="round"/>
            <path d="M 248 359 L 352 359 L 349 376 L 251 376 Z" fill="#fff"/><path d="M 262 420 Q 300 396 338 420 Q 320 437 300 438 Q 280 437 262 420 Z" fill="#ff7aa2"/></g>
          <g id="${id}-mO" opacity="0"><ellipse cx="300" cy="392" rx="25" ry="33" fill="#5a1020" stroke="${O}" stroke-width="10"/></g>
          <g id="${id}-mWob" opacity="0"><path d="M 246 398 Q 258 380 272 396 Q 286 412 300 396 Q 314 380 328 396 Q 342 412 354 394" stroke="${O}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
          <g id="${id}-mSmirk" opacity="0"><path d="M 252 392 Q 306 412 356 366" stroke="${O}" stroke-width="13" fill="none" stroke-linecap="round"/></g>
          <g id="${id}-mLaugh" opacity="0"><path d="M 222 350 Q 300 364 378 350 Q 370 460 300 464 Q 230 460 222 350 Z" fill="#5a1020" stroke="${O}" stroke-width="10" stroke-linejoin="round"/>
            <path d="M 236 356 L 364 356 L 360 376 L 240 376 Z" fill="#fff"/><path d="M 256 440 Q 300 410 344 440 Q 322 461 300 462 Q 278 461 256 440 Z" fill="#ff7aa2"/></g>
          ${x.mustache ? `<path d="M 300 346 C 268 322 226 328 214 360 C 236 346 262 352 300 370 C 338 352 364 346 386 360 C 374 328 332 322 300 346 Z" fill="${O}"/>` : ""}
        </g>
        ${x.beard ? `<path id="${id}-beard" d="M 160 300 Q 168 470 300 478 Q 432 470 440 300 Q 404 410 300 418 Q 196 410 160 300 Z" fill="#3a2a1e" stroke="${O}" stroke-width="10" stroke-linejoin="round"/>` : ""}
            <path id="${id}-sw" opacity="0" d="M 446 168 Q 478 222 462 248 Q 446 266 430 248 Q 416 224 446 168 Z" fill="#8fd8ff" stroke="${O}" stroke-width="9"/>
        ${x.cap ? `<g id="${id}-cap"><path d="M 168 236 Q 170 120 300 112 Q 430 120 432 236 Z" fill="${x.cap}" stroke="${O}" stroke-width="12" stroke-linejoin="round"/><path d="M 400 228 Q 500 226 540 252 Q 470 268 396 252 Z" fill="${x.cap}" stroke="${O}" stroke-width="12" stroke-linejoin="round"/><circle cx="300" cy="114" r="12" fill="${O}"/></g>` : ""}
            ${x.hat ? `<g id="${id}-hat" transform="rotate(-7 300 160)"><rect x="204" y="-14" width="192" height="178" rx="18" fill="#1d1a2b" stroke="${O}" stroke-width="12"/>
          <rect x="210" y="104" width="180" height="36" fill="#ff4a5a"/><path d="M 228 10 L 228 96" stroke="#4a4466" stroke-width="14" stroke-linecap="round"/>
          <ellipse cx="300" cy="164" rx="172" ry="30" fill="#1d1a2b" stroke="${O}" stroke-width="12"/></g>` : ""}
      </g>
      </g></svg>`;
    return s;
  }
  const YOU = { main: "#ff4f8b", shade: "#d42d6c", dark: "#a3164d", light: "#ffb3cf", blush: "#ff2d6f" };
  const RIV = { main: "#9a6bff", shade: "#7446e6", dark: "#5a2fc0", light: "#d6c5ff", blush: "#ff6fb0" };
  const GREEN = { main: "#2fc27a", shade: "#1f9a5e", dark: "#14724a", light: "#9ff0c6", blush: "#ff6f8f" };
  const GRAY = { main: "#9aa3b8", shade: "#7a8399", dark: "#596178", light: "#dbe0ea", blush: "#ff8fa8" };
  const BLUE = { main: "#3d7bff", shade: "#2a5bd6", dark: "#1d3f9e", light: "#a9c6ff", blush: "#ff7fa6" };
  const DARK = { main: "#4a4f66", shade: "#363a4d", dark: "#24273a", light: "#9aa0bd", blush: "#ff8fa8" };
  window.PeonMix = { pawn, O, YOU, RIV, GREEN, GRAY, BLUE, DARK };
})();
