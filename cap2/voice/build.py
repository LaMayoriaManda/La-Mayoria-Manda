import numpy as np, json
from scipy.io import wavfile
sr, r = wavfile.read('dan.wav'); r = r.astype(np.float64) / 32768
hop = int(.01 * sr)
env = np.array([np.sqrt(np.mean(r[i*hop:(i+1)*hop]**2)) for i in range(len(r)//hop)])
db = 20*np.log10(env+1e-9); voiced = db > db.max() - 32
# speech runs (merge gaps < .12 s)
SEG = []; i = 0
while i < len(voiced):
    if voiced[i]:
        j = i
        while j < len(voiced) and voiced[j]: j += 1
        if SEG and i*.01 - SEG[-1][1] < .12: SEG[-1][1] = j*.01
        else: SEG.append([i*.01, j*.01])
        i = j
    else: i += 1
SEG = [s for s in SEG if s[1]-s[0] > .05]
# blocks: caption chunks (text, start, end) in the voice timeline; '|' splits a chunk across its speech runs
CH = {
 1: [('Ganó la C: | reventa.', 0.06, 1.84), ('Tienes mil dólares…', 2.29, 3.60), ('y vas a vender zapatillas.', 3.88, 5.49), ('Y al final, decides tú otra vez.', 5.97, 8.08)],
 2: [('Primera casilla:', 8.60, 9.45), ('compras cuatro pares en oferta,', 9.82, 11.55), ('a 150 cada uno.', 11.60, 13.16)],
 3: [('Los publicas a 250…', 13.53, 15.44), ('y se venden en dos días.', 15.74, 17.40)],
 4: [('Carta sorpresa:', 17.79, 18.70)],
 5: [('¡Un famoso sale con ese modelo!', 19.01, 20.94), ('Ahora todos lo quieren.', 21.22, 22.56)],
 6: [('Compras ocho pares más a 150…', 22.91, 25.21), ('y los vendes a 400.', 25.47, 27.15)],
 7: [('Pero un par era falso…', 27.47, 29.09), ('y tienes que devolver 400.', 29.44, 31.29)],
 8: [('Cierras el mes con tres mil dólares.', 31.67, 33.76), ('¡El triple!', 33.95, 34.71)],
 9: [('Nuevo cruce.', 35.17, 35.94)],
 10: [('Camino A: | abres una tienda física.', 36.25, 38.54)],
 11: [('Camino B: | contratas a un ayudante.', 38.91, 41.09)],
 12: [('Camino C: | todo a un par de edición limitada.', 41.47, 44.29)],
 13: [('Camino D: | guardas la mitad.', 44.67, 46.43)],
 14: [('¿Qué haces?', 46.91, 47.48)],
 15: [('Comenta A, | B, | C | o D.', 47.87, 50.21)],
}
MAXGAP, PRE, POST = .45, .05, .12
def word_times(text, s, e):
    pieces = [p.split() for p in text.split('|')]
    subs = [(max(s, a), min(e, c)) for a, c in SEG if c > s and a < e and min(e, c) - max(s, a) > .05] or [(s, e)]
    if len(pieces) > 1 and len(pieces) == len(subs): groups = list(zip(pieces, subs))
    else: groups = [(sum(pieces, []), None)]
    wt = []
    for words, sub in groups:
        rng = [sub] if sub else subs
        lens = np.array([len(w) + 1 for w in words], float); frac = np.concatenate([[0], np.cumsum(lens)[:-1]]) / lens.sum()
        tot = sum(c - a for a, c in rng)
        for f in frac:
            acc = f * tot
            for a, c in rng:
                if acc <= (c - a) + 1e-9: wt.append(a + acc); break
                acc -= (c - a)
    return ' '.join(sum(pieces, [])), wt
out = {}
for b, chunks in CH.items():
    a0, a1 = chunks[0][1] - PRE, chunks[-1][2] + POST
    i0, i1 = int(max(0, a0) * sr), int(min(len(r) / sr, a1) * sr)
    x = r[i0:i1].copy()
    vm = voiced[i0 // hop: i1 // hop].astype(float); vm = np.convolve(vm, np.ones(9) / 9, mode='same') > 0.01
    keep = np.ones(len(x), bool); k = 0
    while k < len(vm):
        if not vm[k]:
            j = k
            while j < len(vm) and not vm[j]: j += 1
            if 0 < k and j < len(vm) and (j - k) * .01 > MAXGAP:
                keep[int((k * .01 + MAXGAP / 2) * sr):int((j * .01 - MAXGAP / 2) * sr)] = False
            k = j
        else: k += 1
    cum = np.cumsum(keep) / sr
    tmap = lambda t: float(cum[min(len(cum) - 1, max(0, int((t - a0) * sr)))])
    y = x[keep]; fade = int(.01 * sr); y[:fade] *= np.linspace(0, 1, fade); y[-fade:] *= np.linspace(1, 0, fade)
    wavfile.write(f'p{b:02d}.wav', sr, (np.clip(y, -1, 1) * 32767).astype(np.int16))
    caps = []
    for text, s, e in chunks:
        t, wt = word_times(text, s, e)
        caps.append({'text': t, 't0': tmap(s), 't1': tmap(e), 'wt': [tmap(w) for w in wt]})
    out[b] = {'dur': len(y) / sr, 'caps': caps}
    print(b, f'{(a1 - a0):.2f}s -> {len(y) / sr:.2f}s', [c['text'] for c in caps])
json.dump(out, open('voice.json', 'w'), ensure_ascii=False, indent=1)
print('peak', np.abs(r).max())
