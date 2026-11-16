// pilotos/p1-piedras/video/tools/captions.cjs — genera compositions/captions.html desde assets/audio/lines.json
// (grupos de 2–4 palabras, solo en las frases que no tienen texto grande en pantalla). Uso: node tools/captions.cjs
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const d = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/audio/lines.json'), 'utf8'));
const plan = { 3: [2, 2, 3], 5: [3], 6: [3, 3, 2, 3, 2], 12: [3, 4, 2, 3] };
let html = '', js = [], gi = 0, wi = 0;
for (const [ln, sizes] of Object.entries(plan)) {
  const L = d.lines.find(l => l.line == ln); let k = 0;
  sizes.forEach((n, j) => {
    const ws = L.words.slice(k, k + n); k += n; gi++;
    const nextStart = j < sizes.length - 1 ? L.words[k].start : L.end + 0.25;
    const a = Math.max(0, ws[0].start - 0.05), b = nextStart - 0.02;
    html += `    <div id="cap-g${gi}" class="grp">` + ws.map(w => { wi++; return `<span id="cap-w${wi}">${w.text.toUpperCase().replace(/[«»]/g, '')}</span>`; }).join('') + `</div>\n`;
    js.push(`["#cap-g${gi}", ${a.toFixed(2)}, ${b.toFixed(2)}, [${ws.map((w, i) => `["#cap-w${wi - n + 1 + i}", ${w.start}]`).join(', ')}]]`);
  });
}
fs.writeFileSync(path.join(ROOT, 'compositions/captions.html'), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; font-family: "Archivo Black", sans-serif; }
    #root .grp { position: absolute; left: 0; top: 1092px; width: 936px; text-align: center; white-space: nowrap; font-size: 74px; line-height: 1;
      color: #ffffff; -webkit-text-stroke: 15px #16202e; paint-order: stroke fill; opacity: 0; }
    #root .grp span { display: inline-block; margin: 0 11px; }
  </style>
  <!-- Generado por tools/captions.cjs desde assets/audio/lines.json -->
  <div id="root" data-composition-id="captions" data-width="1080" data-height="1920">
${html}  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    const G = [
      ${js.join(',\n      ')},
    ];
    for (const [g, a, b, ws] of G) {
      tl.fromTo(g, { opacity: 0, scale: 0.82 }, { opacity: 1, scale: 1, duration: 0.12, ease: "back.out(2.4)" }, a);
      for (const [w, t0] of ws) {
        tl.fromTo(w, { color: "#ffffff", scale: 1 }, { color: "#e8b730", scale: 1.14, duration: 0.08, ease: "power2.out" }, t0);
        tl.fromTo(w, { scale: 1.14 }, { scale: 1, duration: 0.18, ease: "power2.out", immediateRender: false }, t0 + 0.08);
      }
      tl.to(g, { opacity: 0, duration: 0.08, ease: "power2.in" }, b - 0.08);
      tl.set(g, { opacity: 0, visibility: "hidden" }, b);
    }
    window.__timelines["captions"] = tl;
  </script>
</template>
`);
console.log(gi, 'grupos');
