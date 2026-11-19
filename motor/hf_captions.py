"""motor/hf_captions.py — escribe <cap>/compositions/captions.html desde las palabras alineadas de la voz.
Grupos de hasta 3 palabras (corta también en cada signo de puntuación), la palabra que suena se enciende;
números y palabras clave en dorado. Los subtítulos van escritos en el HTML (HyperFrames los edita en Studio).
Uso: python motor/hf_captions.py cap10 voice/cuerpo_words.json 9.3 [--top 1330]
  el número es dónde arranca esa toma en el video (segundos); si la toma se recortó con "from", ya va restado aquí.
"""
import json, re, sys, html
cap, words_file, offset = sys.argv[1], sys.argv[2], float(sys.argv[3])
top = int(sys.argv[sys.argv.index('--top') + 1]) if '--top' in sys.argv else 1330
W = json.load(open(f'{cap}/{words_file}', encoding='utf-8'))
NUM = re.compile(r'\d|^(uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|mil|cien|quinientos|cuatrocientos|veinticinco|'
                 r'one|two|three|four|five|six|seven|eight|nine|ten|thousand|hundred|fifty|thirty-nine|thirty-four|ninety-nine|million|millón)$', re.I)
groups, cur = [], []
for w in W:
    cur.append(w)
    if len(cur) == 3 or re.search(r'[.,:;!?…]$', w['text']): groups.append(cur); cur = []
if cur: groups.append(cur)
out, js = [], []
for gi, g in enumerate(groups):
    spans = ''.join(f'<span id="cw{gi}_{k}">{html.escape(w["text"].upper())}</span>' for k, w in enumerate(g))
    size = min(76, int(1200 / max(1, len(' '.join(w['text'] for w in g)))))   # grupos largos: letra más chica para no salirse
    out.append(f'    <div id="cg{gi}" class="grp" style="top:{top}px;font-size:{size}px">{spans}</div>')
    a = g[0]['start'] + offset - .04
    b = (groups[gi + 1][0]['start'] + offset - .04) if gi + 1 < len(groups) else g[-1]['end'] + offset + .3
    b = min(b, g[-1]['end'] + offset + .6)
    ws = ', '.join(f'["#cw{gi}_{k}", {w["start"] + offset:.3f}, "{"#ffd23f" if NUM.search(w["text"].strip(".,:;!?…¿¡")) else "#7df0a8"}"]' for k, w in enumerate(g))
    js.append(f'      ["#cg{gi}", {a:.3f}, {b:.3f}, [{ws}]],')
start = groups[0][0]['start'] + offset - .1; end = groups[-1][-1]['end'] + offset + .4
doc = f'''<template>
  <style>
    #root {{ position: absolute; inset: 0; pointer-events: none; font-family: "Archivo Black", sans-serif; }}
    #root .grp {{ position: absolute; left: 0; width: 1080px; text-align: center; white-space: nowrap; font-size: 76px; line-height: 1;
      color: #ffffff; -webkit-text-stroke: 16px #16202e; paint-order: stroke fill; opacity: 0; }}
    #root .grp span {{ display: inline-block; margin: 0 6px; padding: 10px 14px 4px; border-radius: 18px; background: rgba(11,14,26,.62); }}  /* fondo oscuro: se lee sobre cualquier escena (18 nov) */
  </style>
  <!-- generado por motor/hf_captions.py desde {words_file} (no editar a mano: se rehace) -->
  <div id="root" data-composition-id="captions" data-width="1080" data-height="1920">
    <div id="cap-host" class="clip" data-start="{start:.3f}" data-duration="{end - start:.3f}" style="position:absolute;inset:0">
{chr(10).join(out)}
    </div>
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    const G = [
{chr(10).join(js)}
    ];
    for (const [g, a, b, ws] of G) {{
      tl.fromTo(g, {{ opacity: 0, scale: 0.82 }}, {{ opacity: 1, scale: 1, duration: 0.1, ease: "back.out(2.4)" }}, a);
      for (const [w, t0, col] of ws) {{
        tl.fromTo(w, {{ color: "#ffffff", scale: 1 }}, {{ color: col, scale: 1.14, duration: 0.08, ease: "power2.out" }}, t0);
        tl.fromTo(w, {{ scale: 1.14 }}, {{ scale: 1, duration: 0.16, ease: "power2.out", immediateRender: false }}, t0 + 0.08);
      }}
      tl.to(g, {{ opacity: 0, duration: 0.08, ease: "power2.in" }}, b - 0.08);
    }}
    window.__timelines["captions"] = tl;
  </script>
</template>
'''
open(f'{cap}/compositions/captions.html', 'w', encoding='utf-8').write(doc)
print(f'ok: {len(groups)} grupos, {start:.2f}–{end:.2f} s')
