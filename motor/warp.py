#!/usr/bin/env python3
"""motor/warp.py — sincroniza la animación con la voz, FRASE POR FRASE (sin tocar números a mano).

Uso (desde la carpeta del capítulo):  python3 ../motor/warp.py
Lee story.json y voice/voice.json. Escribe sync.js (lo carga index.html) y voice/warp.json (lo usa el audio).

Cada frase del guion tiene su momento en la historia; aquí ese momento se clava al instante en que el
narrador la empieza. Entre bloques la historia corre un poco más rápido (GF) y las inmersiones (iris) más lentas (TF).
"""
import json
st = json.load(open('story.json')); V = json.load(open('voice/voice.json'))
# Cada capítulo puede fijar las suyas con EP.tf y EP.gf (desde el Cap 9 / Ep 5: menos silencio entre bloques; ver ESTUDIO_SHORTS.md 11).
TF = st.get('tf') or 1.4      # velocidad relativa de las inmersiones (iris): >1 = más lentas
GF = st.get('gf') or .8       # tiempo entre bloques sin voz (saltos, sellos…): <1 = más ágil
END = st['end']
TR = sorted([(a, b) for a, b, c, d in st['dives'] if a >= 0] + [(c, d) for a, b, c, d in st['dives']])

def natural(s0, s1):
    """duración de salida de un tramo de historia sin voz (pausas × GF, inmersiones × TF)"""
    if s1 <= s0: return 0.0
    tr = sum(max(0, min(s1, y) - max(s0, x)) for x, y in TR)
    return (s1 - s0 - tr) * GF + tr * TF

S, O = [0.0], [0.0]
def anchor(s, o):
    if s <= S[-1] + 1e-6: return
    o = max(o, O[-1] + .05 * (s - S[-1]))          # siempre hacia adelante
    S.append(round(s, 4)); O.append(round(o, 4))

caps, starts = [], {}
for bi, b in enumerate(st['blocks']):
    v = V[str(bi + 1)]; ph = v['caps']
    t_first = ph[0]['story']
    Ob = O[-1] + natural(S[-1], t_first) - ph[0]['t0']   # dónde arranca el trozo de voz
    if Ob < O[-1] - .02:                                   # el bloque anterior se alargó: empujar
        Ob = O[-1] - .02
    starts[bi + 1] = round(Ob, 4)
    for c in ph:
        anchor(c['story'], Ob + c['t0'])
        caps.append({'text': c['text'], 't0': Ob + c['t0'], 't1': Ob + c['t1'], 'wt': [Ob + w for w in c['wt']]})
    last = ph[-1]
    anchor(b['e'], Ob + max(v['dur'] + .1, last['t0'] + (b['e'] - last['story']) * .7))
anchor(END, O[-1] + (END - S[-1]))
dur = O[-1]
json.dump({'S': S, 'O': O, 'caps': caps, 'starts': starts, 'dur': dur}, open('voice/warp.json', 'w'), ensure_ascii=False)
open('sync.js', 'w').write(
    '// generado por motor/warp.py — tiempos del narrador (Gemini TTS, voz Mako)\n'
    f'WARP_S = {json.dumps(S)}; WARP_O = {json.dumps(O)};\n'
    f'CAPS_OUT = {json.dumps(caps, ensure_ascii=False)};\n')
print(f'duración final {dur:.2f}s')
for i, c in enumerate(caps): print(f"{c['t0']:6.2f}–{c['t1']:6.2f}  {c['text']}")
