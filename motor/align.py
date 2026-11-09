#!/usr/bin/env python3
"""motor/align.py — alinea SOLA la voz con el guion (antes se medía cada frase a mano).

Uso (desde la carpeta del capítulo):  python3 ../motor/align.py
Lee story.json (lo escribe `node ../motor/render.js dump`) y voice/mako.wav (44,1 kHz mono).
Escribe voice/voice.json y voice/pNN.wav (un trozo CONTINUO de la toma por bloque: la voz nunca se corta por dentro).

Cómo funciona: alineación forzada palabra por palabra (motor/fa.py) para saber cuándo empieza cada frase; si no
está, reparte el guion por letras ajustado a los silencios. Cada bloque se corta solo en el punto más silencioso
entre bloques, y al final comprueba que lo descartado sea silencio. Si algo quedara mal, voice/override.json puede
fijar tiempos a mano: {"<nº de frase>": [inicio, fin]}.
"""
import json, re, sys, os
import numpy as np
from scipy.io import wavfile

MAXGAP, PRE, POST = .45, .05, .12
NUM_ES = {'0': 'cero'}

def units(text):
    """letras habladas de una frase (los números cuentan como unas 5 letras por cifra)"""
    n = 0
    for w in text.split():
        if '~' in w: n += int(w.split('~')[1]) + 1; continue
        core = re.sub(r"[^\wáéíóúüñÁÉÍÓÚÜÑ$]", '', w)
        digits = len(re.findall(r'\d', core))
        n += (len(core) - digits) + digits * 5 + (8 if '$' in core else 0) + 1
    return max(n, 2)

def voiced_runs(r, sr):
    hop = int(.01 * sr)
    env = np.array([np.sqrt(np.mean(r[i * hop:(i + 1) * hop] ** 2)) for i in range(len(r) // hop)])
    db = 20 * np.log10(env + 1e-9); voiced = db > db.max() - 32
    SEG = []; i = 0
    while i < len(voiced):
        if voiced[i]:
            j = i
            while j < len(voiced) and voiced[j]: j += 1
            if SEG and i * .01 - SEG[-1][1] < .12: SEG[-1][1] = j * .01
            else: SEG.append([i * .01, j * .01])
            i = j
        else: i += 1
    return [s for s in SEG if s[1] - s[0] > .05], voiced, hop

def align(chunks_units, SEG, verbose=False):
    """devuelve [(inicio, fin)] por frase, en segundos del audio"""
    N = len(chunks_units)
    vdur = [b - a for a, b in SEG]; vcum = np.concatenate([[0], np.cumsum(vdur)])       # voz acumulada antes de cada tramo
    gaps = [(SEG[i][1], SEG[i + 1][0], vcum[i + 1]) for i in range(len(SEG) - 1)]        # (inicio, fin, voz acumulada)
    def v2t(v):                                                                         # voz acumulada → tiempo real
        i = int(np.clip(np.searchsorted(vcum, v, side='right') - 1, 0, len(SEG) - 1)); return SEG[i][0] + min(v - vcum[i], vdur[i])
    U = np.cumsum(chunks_units, dtype=float); Vtot = vcum[-1]
    pred = list(Vtot * U[:-1] / U[-1])                                                  # dónde caería cada frontera por letras
    choice = [None] * (N - 1)
    for it in range(3):
        G = len(gaps); INF = 1e9
        # dp[k][g] = mejor costo con la frontera k en el silencio g (g = G → sin silencio)
        dp = np.full((N - 1, G + 1), INF); bk = np.zeros((N - 1, G + 1), int)
        def cost(k, g):
            if g == G: return 1.6
            s0, s1, v = gaps[g]; sc = .30 + .06 * chunks_units[k] ** .5 if it else .55
            return ((v - pred[k]) / sc) ** 2 - 1.2 * min(s1 - s0, .6)
        for g in range(G + 1): dp[0][g] = cost(0, g)
        for k in range(1, N - 1):
            # mejor anterior con silencio < g (o cualquiera si el anterior no usó silencio)
            best_prev = np.full(G + 1, INF); arg = np.zeros(G + 1, int); m, a = INF, 0
            for g in range(G):
                best_prev[g], arg[g] = (m, a) if m < dp[k - 1][G] else (dp[k - 1][G], G)
                if dp[k - 1][g] < m: m, a = dp[k - 1][g], g
            best_prev[G], arg[G] = (m, a) if m < dp[k - 1][G] else (dp[k - 1][G], G)
            for g in range(G + 1): dp[k][g] = best_prev[g] + cost(k, g); bk[k][g] = arg[g]
        g = int(np.argmin(dp[N - 2])) if N > 1 else G
        for k in range(N - 2, -1, -1):
            choice[k] = None if g == G else g
            g = bk[k][g]
        # un silencio usado dos veces no vale: (la DP ya exige orden estricto salvo tras "sin silencio")
        used = [c for c in choice if c is not None]
        for k in range(1, N - 1):
            if choice[k] is not None and any(c is not None and c >= choice[k] for c in choice[:k]): choice[k] = None
        # volver a predecir entre fronteras ya fijadas (ritmo local)
        anchors = [(-1, 0.0)] + [(k, gaps[c][2]) for k, c in enumerate(choice) if c is not None] + [(N - 1, Vtot)]
        for (k0, v0), (k1, v1) in zip(anchors[:-1], anchors[1:]):
            u0 = U[k0] if k0 >= 0 else 0.0
            for k in range(k0 + 1, k1):
                pred[k] = v0 + (v1 - v0) * (U[k] - u0) / (U[k1] - u0)
    out = []; start = SEG[0][0]
    for k in range(N):
        if k == N - 1: end = SEG[-1][1]; nxt = None
        elif choice[k] is not None: end, nxt = gaps[choice[k]][0], gaps[choice[k]][1]
        else: end = nxt = v2t(pred[k])
        out.append((start, end)); start = nxt
    return out

def word_times(text, s, e, SEG):
    """tiempo de cada palabra: repartidas por letras sobre los tramos con voz; si hay tantas pausas como signos, cada grupo va a su tramo"""
    words = text.split()
    subs = [(max(s, a), min(e, c)) for a, c in SEG if c > s and a < e and min(e, c) - max(s, a) > .05] or [(s, e)]
    groups = [[]]
    for w in words:
        groups[-1].append(w)
        if re.search(r'[,…:;.!?]$', w): groups.append([])
    groups = [g for g in groups if g]
    plan = list(zip(groups, [[x] for x in subs])) if len(groups) == len(subs) and len(groups) > 1 else [(words, subs)]
    wt = []
    for ws, rng in plan:
        lens = np.array([units(w) for w in ws], float); frac = np.concatenate([[0], np.cumsum(lens)[:-1]]) / lens.sum()
        tot = sum(c - a for a, c in rng)
        for f in frac:
            acc = f * tot
            for a, c in rng:
                if acc <= (c - a) + 1e-9: wt.append(a + acc); break
                acc -= (c - a)
    return wt

def trim(x, vm, sr, maxgap):
    """recorta silencios internos más largos que maxgap; devuelve audio y función de tiempo"""
    keep = np.ones(len(x), bool); k = 0
    while k < len(vm):
        if not vm[k]:
            j = k
            while j < len(vm) and not vm[j]: j += 1
            if 0 < k and j < len(vm) and (j - k) * .01 > maxgap: keep[int((k * .01 + maxgap / 2) * sr):int((j * .01 - maxgap / 2) * sr)] = False
            k = j
        else: k += 1
    cum = np.cumsum(keep) / sr
    return x[keep], (lambda t: float(cum[min(len(cum) - 1, max(0, int(t * sr)))]))

def pause_after(text):
    """pausa natural después de una frase, según su puntuación"""
    t = text.rstrip()
    if t.endswith('…'): return .30
    if t[-1:] in '.!?': return .22
    if t.endswith(':'): return .14
    if t.endswith(','): return .08
    return .05

def cap_word_times(text, said):
    """inicio de cada palabra del subtítulo a partir de las palabras habladas (p. ej. "$20.000" = "veinte mil dólares")"""
    from difflib import SequenceMatcher
    from fa import norm
    cw = text.split(); cn = [norm(w) for w in cw]; sn = [norm(w) for w, a, b in said]
    out = [None] * len(cw)
    for op, i1, i2, j1, j2 in SequenceMatcher(None, cn, sn, autojunk=False).get_opcodes():
        if op == 'equal':
            for k in range(i2 - i1): out[i1 + k] = said[j1 + k][1]
        elif i2 > i1:
            if j2 > j1: t0, t1 = said[j1][1], said[j2 - 1][2]
            else: t0 = t1 = said[j1 - 1][2] if j1 else said[0][1]
            lens = [units(w) for w in cw[i1:i2]]; acc = 0
            for k, L in enumerate(lens): out[i1 + k] = t0 + (t1 - t0) * acc / sum(lens); acc += L
    for k in range(len(out)):
        if out[k] is None: out[k] = out[k - 1] if k else said[0][1]
    return out

def main():
    story = json.load(open('story.json'))
    sr, r = wavfile.read('voice/mako.wav'); r = r.astype(np.float64) / 32768
    SEG, voiced, hop = voiced_runs(r, sr)
    flat = [(bi, c) for bi, b in enumerate(story['blocks']) for c in b['c']]
    N = len(flat)
    WT = None
    try:                                                    # 1) alineación forzada palabra por palabra (lo normal)
        from fa import align_words, norm
        say = [c['say'].split() for _, c in flat]
        res = align_words('voice/mako.wav', [w for ws in say for w in ws], story['lang'])
        times, WT, k = [], [], 0
        for i, (_, c) in enumerate(flat):
            ws = res[k:k + len(say[i])]; k += len(say[i])
            times.append((ws[0][1], ws[-1][2])); WT.append(ws)
        print('modo: alineación forzada (pocketsphinx)')
    except Exception as ex:                                 # 2) respaldo: reparto por letras ajustado a los silencios
        print('modo reparto (sin alineador):', ex)
        times = align([units(c['say']) for _, c in flat], SEG)
    if os.path.exists('voice/override.json'):
        for k, (a, b) in json.load(open('voice/override.json')).items(): times[int(k)] = (a, b)
    cap = lambda s: ' '.join(w.split('~')[0] for w in s.split())
    # ---- la voz NO se corta dentro de un bloque: cada bloque es un trozo continuo de la toma original ----
    # (antes se partía frase por frase y se metían pausas: donde dos frases iban pegadas se comía o repetía sílabas)
    hopd = .01; env = np.array([np.sqrt(np.mean(r[i * hop:(i + 1) * hop] ** 2)) for i in range(len(r) // hop)])
    db = 20 * np.log10(np.convolve(env, np.ones(5) / 5, mode='same') + 1e-9); dmax = db.max()
    talk = db > dmax - 40                                   # cualquier sonido de voz, también consonantes suaves
    nb = len(story['blocks']); bidx = [[i for i, (x, _) in enumerate(flat) if x == bi] for bi in range(nb)]
    cuts = [0.0]
    for bi in range(nb - 1):                                # frontera entre bloques: el punto más silencioso del hueco
        e0, s1 = times[bidx[bi][-1]][1], times[bidx[bi + 1][0]][0]
        for pad in (.1, .3, .6):
            lo, hi = int(max(0, min(e0, s1) - pad) / hopd), int(min(len(db) - 1, max(e0, s1) + pad) / hopd) + 1
            k = lo + int(np.argmin(db[lo:hi]))
            if db[k] < dmax - 40: break
        if db[k] >= dmax - 40: print(f'  OJO: entre los bloques {bi + 1} y {bi + 2} no hay silencio claro ({db[k] - dmax:.0f} dB)')
        cuts.append(max(cuts[-1], k * hopd))
    cuts.append(len(r) / sr)
    out = {}; spans = []
    for bi, b in enumerate(story['blocks']):
        c0, c1 = cuts[bi], cuts[bi + 1]
        f = np.where(talk[int(c0 / hopd):int(c1 / hopd)])[0]
        a0 = max(c0, c0 + f[0] * hopd - .06) if len(f) else c0
        a1 = min(c1, c0 + f[-1] * hopd + hopd + .12) if len(f) else c1
        a0 = min(a0, max(c0, times[bidx[bi][0]][0] - .03)); a1 = max(a1, min(c1, times[bidx[bi][-1]][1] + .05))
        y = r[int(a0 * sr):int(a1 * sr)].copy(); fade = int(.008 * sr)
        y[:fade] *= np.linspace(0, 1, fade); y[-fade:] *= np.linspace(1, 0, fade)
        wavfile.write(f'voice/p{bi + 1:02d}.wav', sr, (np.clip(y, -1, 1) * 32767).astype(np.int16))
        spans.append((a0, a1)); caps = []
        for i in bidx[bi]:
            s, e = times[i]; c = flat[i][1]; text = cap(c['text'])
            wt = cap_word_times(text, WT[i]) if WT else word_times(text, s, e, SEG)
            cl = lambda t: float(min(max(t - a0, 0), a1 - a0))
            caps.append({'text': text, 'story': c['t'], 't0': cl(s), 't1': cl(e), 'wt': [cl(w) for w in wt]})
            print(f"{i:3d}  {s:6.2f} {e:6.2f}  ({e - s:4.2f}s)  {text}")
        out[str(bi + 1)] = {'dur': len(y) / sr, 'story_end': b['e'], 'caps': caps, 'src': [round(a0, 3), round(a1, 3)]}
    # comprobación: lo que queda fuera de los bloques tiene que ser silencio (nada de voz perdida ni repetida)
    holes = [(0.0, spans[0][0])] + [(spans[i][1], spans[i + 1][0]) for i in range(nb - 1)] + [(spans[-1][1], len(r) / sr)]
    worst = max([db[int(a / hopd):int(b / hopd)].max() - dmax for a, b in holes if b - a > hopd] or [-99])
    over = sum(max(0, spans[i][1] - spans[i + 1][0]) for i in range(nb - 1))
    print(f'voz descartada: máx {worst:.0f} dB bajo el pico (debe ser < −40) · solapes {over:.3f}s (debe ser 0)')
    if worst > -40 or over > 0: print('  OJO: revisar la voz, puede faltar o repetirse un trozo')
    json.dump(out, open('voice/voice.json', 'w'), ensure_ascii=False, indent=1)
    tot = sum(v['dur'] for v in out.values())
    print(f'voz: {len(r) / sr:.2f}s · {len(SEG)} tramos · {N} frases · voz útil {tot:.2f}s · pico {np.abs(r).max():.2f}')

if __name__ == '__main__':
    main()
