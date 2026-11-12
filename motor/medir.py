#!/usr/bin/env python3
"""motor/medir.py — mide el ritmo de un capítulo ya sincronizado (no opina: da números).

Uso (desde la carpeta del capítulo, después de build.sh o de warp.py):  python3 ../motor/medir.py
Lee voice/warp.json y voice/script.txt. Imprime: duración, palabras por segundo, voz útil,
silencio total entre frases (huecos > 0,45 s) y el hueco más largo, con dónde está.
Metas desde el Cap 9 / Ep 5 (ESTUDIO_SHORTS.md 11): silencio ≤ 10 % del video y ningún hueco > 1 s,
salvo una pausa a propósito antes del giro.
"""
import json
w = json.load(open('voice/warp.json')); dur = w['dur']
caps = sorted(w['caps'], key=lambda c: c['t0'])
words = len(open('voice/script.txt').read().split())
voiced, gaps, prev, prevtxt = 0.0, [], 0.0, 'inicio'
for c in caps:
    g = c['t0'] - prev
    if g > .45: gaps.append((g, prev, prevtxt, c['text']))
    voiced += c['t1'] - c['t0']; prev = c['t1']; prevtxt = c['text']
dead = sum(g[0] for g in gaps)
print(f'ritmo: {dur:.1f} s · {words} palabras · {words / dur:.2f} palabras/s · voz {voiced:.1f} s · '
      f'silencio {dead:.1f} s ({100 * dead / dur:.0f} %, meta ≤ 10 %) en {len(gaps)} huecos · final {dur - prev:.1f} s')
for g, t, a, b in sorted(gaps, reverse=True)[:4]:
    print(f'  hueco {g:.2f} s en {t:5.1f} s: «{a[-30:]}» → «{b[:30]}»' + ('  ← más de 1 s' if g > 1.0 else ''))
