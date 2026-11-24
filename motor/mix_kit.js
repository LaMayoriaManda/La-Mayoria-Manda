// motor/mix_kit.js — piezas del estilo "mix" (23 nov) para no reescribirlas en cada video: fondos dibujados, monedas,
// sellos, subtítulos desde voice/*_words.json (vía assets/datos.js), tarjeta de voto y ayudas de animación.
// Va con motor/peon_mix.js. En cada proyecto se copian los dos a assets/ (las rutas de HyperFrames son assets/...).
(function () {
  const O = "#16202e";
  const css = `
  #root .scene { position: absolute; inset: 0; opacity: 0; overflow: hidden; }
  #root .cam { position: absolute; inset: 0; }
  #root .bg { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }
  #root .pawn { position: absolute; } #root .pawn svg { width: 100%; height: 100%; overflow: visible; display: block; }
  #root .obj { position: absolute; } #root .obj svg { width: 100%; height: 100%; overflow: visible; display: block; }
  #root .coin { position: absolute; left: 0; top: 0; border-radius: 50%; border: 6px solid ${O}; display: flex; align-items: center; justify-content: center;
    font-family: "Archivo Black", sans-serif; font-weight: 900; box-shadow: inset 0 0 0 7px rgba(255,255,255,.3), 0 6px 0 rgba(22,32,46,.35); }
  #root .coin.cobre { background: radial-gradient(circle at 34% 30%, #ffd1a1 0 14%, #f08a45 38%, #b9581f 78%); color: #7a330d; }
  #root .coin.bronce { background: radial-gradient(circle at 34% 30%, #fff0b0 0 14%, #e0a23a 40%, #9a5a12 80%); color: #5a3208; }
  #root .coin.acero { background: radial-gradient(circle at 34% 30%, #ffffff 0 14%, #c4cad6 40%, #7d8597 80%); color: #3a4152; }
  #root .boom { position: absolute; font-family: "Archivo Black", sans-serif; font-size: 100px; color: #ffd23f; -webkit-text-stroke: 16px ${O};
    paint-order: stroke fill; white-space: nowrap; opacity: 0; text-shadow: 0 8px 0 ${O}; }
  #root .stamp { position: absolute; left: 0; width: 1080px; text-align: center; opacity: 0; }
  #root .stamp span { display: inline-block; padding: 16px 40px 8px; border: 14px solid #e0282e; border-radius: 26px; color: #e0282e; background: rgba(255,255,255,.95);
    font-family: "League Gothic", sans-serif; font-size: 170px; line-height: 1; letter-spacing: 4px; }
  #root .pill { position: absolute; left: 0; width: 1080px; text-align: center; opacity: 0; }
  #root .pill span { display: inline-block; padding: 14px 34px 8px; border-radius: 26px; border: 7px solid ${O}; font-family: "Archivo Black", sans-serif;
    font-size: 50px; line-height: 1; box-shadow: 0 8px 0 ${O}; white-space: nowrap; }
  #root .big { position: absolute; left: 0; width: 1080px; text-align: center; font-family: "League Gothic", sans-serif; line-height: .95; color: #ffd23f;
    -webkit-text-stroke: 18px ${O}; paint-order: stroke fill; text-shadow: 0 10px 0 ${O}; opacity: 0; white-space: nowrap; }
  #root .hud { position: absolute; left: 50px; top: 186px; width: 980px; height: 156px; border-radius: 32px; background: #120c26; border: 7px solid #ffd23f;
    box-shadow: 0 0 34px rgba(255,210,63,.75), inset 0 0 26px rgba(255,210,63,.25), 0 12px 0 ${O}; }
  #root .hud .lab { position: absolute; font-family: "Archivo Black", sans-serif; font-size: 28px; color: #a9adff; letter-spacing: 1px; white-space: nowrap; }
  #root .hud .val { position: absolute; font-family: "League Gothic", sans-serif; font-size: 108px; line-height: 1; color: #ffd23f; text-shadow: 0 0 16px #ffb000, 0 0 40px #ff8a00; white-space: nowrap; }
  #root .hud .bar { position: absolute; left: 520px; top: 74px; width: 300px; height: 40px; border-radius: 20px; background: #2b2456; border: 5px solid #3f3a7a; overflow: hidden; }
  #root .hud .bar i { position: absolute; left: 0; top: 0; bottom: 0; width: 14px; border-radius: 20px; background: #3ad16b; box-shadow: 0 0 14px #3ad16b; }
  #root .voto { position: absolute; left: 40px; top: 430px; width: 1000px; height: 880px; opacity: 0; }
  #root .voto .lado { position: absolute; top: 0; width: 486px; height: 880px; border-radius: 36px; border: 9px solid ${O}; box-shadow: 0 14px 0 ${O}; overflow: hidden; }
  #root .voto .lado b { position: absolute; left: 0; top: 34px; width: 100%; text-align: center; font-family: "League Gothic", sans-serif; font-size: 128px; line-height: 1;
    color: #fff; -webkit-text-stroke: 16px ${O}; paint-order: stroke fill; }
  #root .voto .ox { position: absolute; left: 430px; top: 380px; width: 140px; height: 140px; border-radius: 50%; background: #fff; border: 9px solid ${O};
    font-family: "Archivo Black", sans-serif; font-size: 60px; display: flex; align-items: center; justify-content: center; color: ${O}; z-index: 2; }
  #root .grp { position: absolute; left: 0; top: 1110px; width: 1080px; text-align: center; white-space: nowrap; font-family: "League Gothic", sans-serif; font-size: 150px; line-height: 1;
    color: #fff; -webkit-text-stroke: 22px ${O}; paint-order: stroke fill; text-shadow: 0 10px 0 ${O}; opacity: 0; }
  #root .grp span { display: inline-block; margin: 0 9px; } #root .grp .k { color: #ffd23f; }
  #root .flash { position: absolute; inset: 0; background: #fff; opacity: 0; }`;

  const svg = (inner, defs) => `<svg class="bg" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs || ""}</defs>${inner}</svg>`;
  const sky = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const stars = `<g fill="#fff6d8"><circle cx="90" cy="430" r="5"/><circle cx="210" cy="520" r="3"/><circle cx="330" cy="400" r="4"/><circle cx="760" cy="410" r="3"/><circle cx="1010" cy="600" r="4"/><circle cx="700" cy="530" r="4"/></g>`;
  const floor = (y, c, c2) => `<rect x="-20" y="${y}" width="1120" height="${1940 - y}" fill="${c}" stroke="${O}" stroke-width="12"/><rect x="-20" y="${y}" width="1120" height="30" fill="${c2}"/>`;
  const BG = {
    // cuarto de noche con un foco: para primeros planos y datos
    foco: (a, b) => svg(`<rect width="1080" height="1920" fill="url(#gF)"/><ellipse cx="540" cy="1000" rx="520" ry="760" fill="url(#rF)"/>`,
      sky("gF", a || "#1a1d55", b || "#3b2f86") + `<radialGradient id="rF"><stop offset="0" stop-color="#fff2b8" stop-opacity=".35"/><stop offset="1" stop-color="#fff2b8" stop-opacity="0"/></radialGradient>`),
    // tu cuarto lleno de monedas
    cuarto: () => svg(`<rect width="1080" height="1920" fill="#2e2a6e"/><rect x="0" y="0" width="1080" height="1360" fill="url(#pz)"/>
      <rect x="700" y="420" width="260" height="300" rx="14" fill="#1a1d55" stroke="${O}" stroke-width="12"/>${stars.replace('<g', '<g transform="translate(620 0) scale(.4)"')}
      <circle cx="880" cy="500" r="34" fill="#fff4c9" stroke="${O}" stroke-width="8"/>
      ${floor(1360, "#5b3c8c", "#7a55b0")}
      <path d="M-40 1920 L-40 1380 Q 80 1240 220 1320 Q 330 1180 460 1290 Q 560 1200 680 1300 Q 800 1220 900 1310 Q 1010 1250 1120 1350 L1120 1920 Z" fill="#d8722f" stroke="${O}" stroke-width="14" stroke-linejoin="round"/>
      <g fill="#f39a55" stroke="${O}" stroke-width="8"><ellipse cx="120" cy="1400" rx="48" ry="20"/><ellipse cx="320" cy="1360" rx="50" ry="21"/><ellipse cx="560" cy="1380" rx="46" ry="19"/><ellipse cx="780" cy="1370" rx="52" ry="21"/><ellipse cx="980" cy="1410" rx="48" ry="20"/>
      <ellipse cx="220" cy="1500" rx="50" ry="21"/><ellipse cx="460" cy="1480" rx="46" ry="19"/><ellipse cx="700" cy="1490" rx="52" ry="21"/><ellipse cx="900" cy="1520" rx="48" ry="20"/><ellipse cx="340" cy="1620" rx="50" ry="21"/><ellipse cx="620" cy="1640" rx="46" ry="19"/></g>`,
      `<pattern id="pz" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="#3a3486"/><circle cx="60" cy="60" r="8" fill="#463f9a"/></pattern>`),
    // cocina con horno (el horno es un objeto aparte, para que se lo puedan llevar)
    cocina: () => svg(`<rect width="1080" height="1920" fill="url(#tl)"/>
      <rect x="600" y="440" width="380" height="380" rx="18" fill="#1a1d55" stroke="${O}" stroke-width="14"/><rect x="620" y="460" width="340" height="340" fill="url(#nw)"/>
      <rect x="690" y="560" width="200" height="240" fill="#4b2f9e" stroke="${O}" stroke-width="10"/><rect x="730" y="610" width="120" height="110" rx="10" fill="#ffd87a" stroke="${O}" stroke-width="8"/>
      <line x1="790" y1="460" x2="790" y2="800" stroke="${O}" stroke-width="10"/><line x1="620" y1="630" x2="960" y2="630" stroke="${O}" stroke-width="10"/>
      <rect x="60" y="500" width="400" height="60" rx="10" fill="#b37a4f" stroke="${O}" stroke-width="10"/><rect x="90" y="420" width="70" height="80" rx="8" fill="#ff9dbb" stroke="${O}" stroke-width="8"/><rect x="190" y="400" width="60" height="100" rx="8" fill="#9ff0c6" stroke="${O}" stroke-width="8"/>
      ${floor(1330, "#b37a4f", "#cf9566")}<g stroke="#8a5a3c" stroke-width="8"><line x1="0" y1="1500" x2="1080" y2="1500"/><line x1="0" y1="1700" x2="1080" y2="1700"/></g>`,
      `<pattern id="tl" width="100" height="100" patternUnits="userSpaceOnUse"><rect width="100" height="100" fill="#e9e4ff"/><path d="M0 0 H100 V100" stroke="#cfc8f0" stroke-width="6" fill="none"/></pattern>` + sky("nw", "#1a1d55", "#3b2f86")),
    // la puerta de tu casa (para cuando toca el de enfrente)
    puerta: () => svg(`<rect width="1080" height="1920" fill="#ff9dbb"/><rect x="640" y="0" width="440" height="1920" fill="#f58aae" opacity=".55"/>
      <rect x="250" y="420" width="580" height="1000" rx="20" fill="#7a2c4a" stroke="${O}" stroke-width="16"/><rect x="300" y="480" width="210" height="400" rx="12" fill="#8e3a5c" stroke="${O}" stroke-width="10"/>
      <rect x="570" y="480" width="210" height="400" rx="12" fill="#8e3a5c" stroke="${O}" stroke-width="10"/><circle cx="760" cy="960" r="24" fill="#ffd23f" stroke="${O}" stroke-width="8"/>
      ${floor(1420, "#4c4f93", "#6266b0")}<rect x="180" y="1420" width="720" height="60" fill="#c7376e" stroke="${O}" stroke-width="10"/>`),
    // subasta: telón y atril
    subasta: () => svg(`<rect width="1080" height="1920" fill="#5a1020"/><g fill="#7a1a2e" stroke="${O}" stroke-width="8">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M ${i * 190 - 20} 0 Q ${i * 190 + 75} 700 ${i * 190 - 20} 1400 L ${i * 190 + 170} 1400 Q ${i * 190 + 75} 700 ${i * 190 + 170} 0 Z"/>`).join("")}</g>
      <ellipse cx="540" cy="1000" rx="480" ry="700" fill="url(#rS)"/>${floor(1400, "#3a1a10", "#5a2a18")}`,
      `<radialGradient id="rS"><stop offset="0" stop-color="#fff2b8" stop-opacity=".45"/><stop offset="1" stop-color="#fff2b8" stop-opacity="0"/></radialGradient>`),
    // bodega (dilema real: dónde trabajaba)
    bodega: () => svg(`<rect width="1080" height="1920" fill="#d9d3c2"/><g stroke="${O}" stroke-width="10">${[0, 1, 2].map(r => `<rect x="40" y="${470 + r * 300}" width="1000" height="26" fill="#8a5a3c"/>` + [0, 1, 2, 3, 4].map(c => `<rect x="${70 + c * 195}" y="${330 + r * 300}" width="${150 - (c % 2) * 30}" height="140" fill="${c % 2 ? '#d89a5a' : '#c8843f'}"/>`).join("")).join("")}</g>
      <g stroke="#a86a2f" stroke-width="6">${[0, 1, 2].map(r => [0, 1, 2, 3, 4].map(c => `<line x1="${70 + c * 195}" y1="${400 + r * 300}" x2="${220 - (c % 2) * 30 + c * 195}" y2="${400 + r * 300}"/>`).join("")).join("")}</g>
      ${floor(1330, "#8f8a7c", "#a9a493")}<g stroke="#ffd23f" stroke-width="14" stroke-dasharray="60 40"><line x1="0" y1="1560" x2="1080" y2="1560"/></g>`),
    // oficina del jefe
    oficina: () => svg(`<rect width="1080" height="1920" fill="#e8e1d0"/><rect x="0" y="0" width="1080" height="380" fill="#d6ccb4"/>
      <rect x="640" y="430" width="340" height="250" rx="12" fill="#fff" stroke="${O}" stroke-width="10"/><polyline points="670,640 740,580 800,610 870,500 950,470" fill="none" stroke="#e0282e" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="90" y="440" width="200" height="200" rx="14" fill="#3a428c" stroke="${O}" stroke-width="10"/><circle cx="190" cy="540" r="70" fill="#fff6d8" stroke="${O}" stroke-width="9"/><path d="M190 540 L190 492 M190 540 L225 560" stroke="${O}" stroke-width="9" stroke-linecap="round"/>
      ${floor(1330, "#9b8f74", "#b3a88d")}`),
    // tribunal
    tribunal: () => svg(`<rect width="1080" height="1920" fill="#5a3a24"/><g stroke="#3e2616" stroke-width="10">${[0, 1, 2, 3, 4, 5, 6].map(i => `<line x1="${i * 170 + 40}" y1="0" x2="${i * 170 + 40}" y2="1300"/>`).join("")}</g>
      <circle cx="540" cy="520" r="120" fill="#ffd23f" stroke="${O}" stroke-width="12"/><path d="M480 520 L600 520 M540 440 L540 600 M490 470 L590 470" stroke="${O}" stroke-width="12" stroke-linecap="round"/>
      ${floor(1300, "#3e2616", "#4e3220")}`),
    // la pantalla de un celular grande (app del banco)
    tel: () => svg(`<rect width="1080" height="1920" fill="url(#gT)"/>`, sky("gT", "#14204a", "#2a3d8c")),
  };
  const coin = (s, txt, metal) => `<div class="coin ${metal || "cobre"}" style="width:${s}px;height:${s}px;font-size:${Math.round(s * (txt && txt.length > 2 ? .26 : .5))}px">${txt || "¢"}</div>`;
  const pawnDiv = (id, x, y, w) => `<div id="${id}" class="pawn" style="left:${x}px;top:${y}px;width:${w}px;height:${Math.round(w * 880 / 600)}px"></div>`;

  // ayudas sobre una línea de tiempo (todo depende solo del tiempo: el render es idéntico cada vez)
  function helpers(tl) {
    const face = (p, eyes, mouth, t) => {
      ["eOpen", "eStar", "eShock", "eHappy", "eSpiral"].forEach(e => tl.set(`#${p}-${e}`, { opacity: e === eyes ? 1 : 0 }, t));
      ["mGrin", "mO", "mWob", "mSmirk", "mLaugh"].forEach(m => tl.set(`#${p}-${m}`, { opacity: m === mouth ? 1 : 0 }, t));
    };
    const pose = (p, aL, aR, t, d) => {
      tl.to(`#${p}-aL`, { rotation: aL, svgOrigin: "0 0", duration: d || .18, ease: "back.out(2)" }, t);
      tl.to(`#${p}-aR`, { rotation: aR, svgOrigin: "0 0", duration: (d || .18) * 1.15, ease: "back.out(2)" }, t + .03);
    };
    const arms = (p, aL, aR, t) => tl.set(`#${p}-aL`, { rotation: aL, svgOrigin: "0 0" }, t).set(`#${p}-aR`, { rotation: aR, svgOrigin: "0 0" }, t);
    const brows = (p, l, r, y, t) => { tl.to(`#${p}-bL`, { rotation: l, y: y || 0, svgOrigin: "248 204", duration: .12 }, t); tl.to(`#${p}-bR`, { rotation: r, y: y || 0, svgOrigin: "352 204", duration: .12 }, t); };
    const hop = (sel, t, h) => {
      tl.to(sel, { scaleY: .92, scaleX: 1.06, transformOrigin: "50% 100%", duration: .06 }, t - .06)
        .to(sel, { y: -(h || 40), scaleY: 1.06, scaleX: .96, duration: .14, ease: "power2.out" }, t)
        .to(sel, { y: 0, scaleY: 1, scaleX: 1, duration: .16, ease: "power2.in" }, t + .14)
        .to(sel, { scaleY: .94, scaleX: 1.04, duration: .05 }, t + .3).to(sel, { scaleY: 1, scaleX: 1, duration: .12, ease: "back.out(3)" }, t + .35);
    };
    const shake = (sel, t, a) => { a = a || 18; tl.to(sel, { keyframes: [{ x: a, y: -a * .6 }, { x: -a * .8, y: a * .5 }, { x: a * .5, y: a * .3 }, { x: -a * .3, y: -a * .2 }, { x: 0, y: 0 }], duration: .28, ease: "none" }, t); };
    const flash = t => tl.set("#flash", { opacity: .85 }, t).set("#flash", { opacity: 0 }, t + .067);
    const pop = (sel, t, out, rot) => {
      tl.set(sel, { opacity: 1 }, t).fromTo(sel, { scale: .2, rotation: rot || -8 }, { scale: 1, rotation: (rot || -8) * .5, duration: .2, ease: "back.out(3)" }, t);
      if (out) tl.to(sel, { opacity: 0, scale: 1.15, duration: .12 }, out);
    };
    const slam = (sel, t, out) => { tl.set(sel, { opacity: 1 }, t).fromTo(sel, { scale: 2.6, rotation: -20 }, { scale: 1, rotation: -9, duration: .14, ease: "power3.in" }, t); if (out) tl.set(sel, { opacity: 0 }, out); };
    const scenes = (ids, starts, end) => ids.forEach((id, i) => { tl.set("#" + id, { opacity: 1 }, starts[i]); tl.set("#" + id, { opacity: 0 }, i + 1 < ids.length ? starts[i + 1] : end); });
    const push = (sel, t0, t1, s0, s1, o) => tl.fromTo(sel, { scale: s0, transformOrigin: o || "540px 900px" }, { scale: s1, duration: t1 - t0, ease: "none" }, t0);
    const count = (el, t0, d, a, b, fmt) => { const o = { v: a }; el.textContent = fmt(a); tl.to(o, { v: b, duration: d, ease: "power2.out", onUpdate: () => { el.textContent = fmt(Math.round(o.v)); } }, t0); };
    // vida: cada escena se acerca despacio y los peones respiran (desfasados), para que nunca haya un cuadro quieto
    const life = (ids, starts, end, pawns) => {
      ids.forEach((id, i) => { const b = i + 1 < ids.length ? starts[i + 1] : end; tl.fromTo("#" + id, { scale: 1 }, { scale: 1.05, transformOrigin: "540px 1000px", duration: b - starts[i], ease: "none" }, starts[i]); });
      pawns.forEach((p, k) => tl.fromTo(`#${p}-all`, { scaleY: 1, scaleX: 1 }, { scaleY: 1.03, scaleX: .985, svgOrigin: "300 770", duration: .55 + (k % 3) * .07, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(end / .55) }, (k * .17) % .5));
    };
    return { face, pose, arms, brows, hop, shake, flash, pop, slam, scenes, push, count, life };
  }

  // subtítulos: 1–3 palabras por grupo, corte en la puntuación; números y palabras clave en amarillo
  function captions(tl, host, words, keys, end) {
    const norm = s => s.toUpperCase().replace(/[^A-ZÁÉÍÓÚÑÜ0-9]/g, "");
    const K = new Set((keys || []).map(norm));
    const groups = []; let g = [];
    words.forEach((w, i) => { g.push(w); const fin = /[.,:;?!…»]$/.test(w.w) || w.n; if (g.length === 3 || fin || i === words.length - 1) { groups.push(g); g = []; } });
    groups.forEach((g, i) => {
      const d = document.createElement("div"); d.className = "grp";
      d.innerHTML = g.map(w => `<span${w.n || K.has(norm(w.w)) ? ' class="k"' : ""}>${w.w.toUpperCase().replace(/[«»"]/g, "")}</span>`).join("");
      const n = d.textContent.length; if (n > 12) d.style.fontSize = Math.max(96, Math.round(150 * 12 / n)) + "px";
      host.appendChild(d);
      const a = g[0].s - .04, b = i + 1 < groups.length ? groups[i + 1][0].s - .04 : end;
      const hit = g.some(w => w.n || K.has(norm(w.w)));
      tl.set(d, { opacity: 1 }, a).fromTo(d, { scale: hit ? 1.4 : 1.16, y: 10, rotation: hit ? -3 : 0 }, { scale: 1, y: 0, rotation: 0, duration: hit ? .22 : .14, ease: "back.out(3)" }, a).set(d, { opacity: 0 }, b);
    });
  }
  const voto = (id, izq, der, cI, cD, artI, artD) => `<div id="${id}" class="voto"><div class="lado" style="left:0;background:${cI}">${artI || ""}<b>${izq}</b></div>
    <div class="lado" style="left:514px;background:${cD}">${artD || ""}<b>${der}</b></div><div class="ox">O</div></div>`;
  window.Kit = { O, css, svg, BG, coin, pawnDiv, helpers, captions, voto };
})();
