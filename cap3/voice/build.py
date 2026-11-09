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
 1: [('¡Ganó la D!', 0.05, 0.98), ('Tienes tres mil dólares…', 1.31, 2.86), ('y guardas la mitad.', 3.25, 4.20)],
 2: [('Mil quinientos van a tu alcancía.', 4.66, 6.34), ('Con los otros mil quinientos…', 6.75, 8.20), ('sigues revendiendo.', 8.43, 9.50)],
 3: [('Compras diez pares a 150…', 9.86, 12.01)],
 4: [('y sacas una carta:', 12.36, 13.44), ('¡Black Friday!', 13.73, 14.78)],
 5: [('Todos quieren descuentos…', 15.15, 16.43), ('y vendes los diez pares a 300.', 16.67, 18.83)],
 6: [('Pero se te rompe el celular…', 19.15, 20.79), ('y sin celular, no vendes.', 21.07, 22.82)],
 7: [('Arreglarlo cuesta 600…', 23.11, 24.89), ('¡pero lo pagas con tu ahorro!', 25.15, 26.57)],
 8: [('Cierras el mes con tres mil novecientos dólares.', 26.88, 29.61)],
 9: [('Nuevo cruce.', 30.12, 30.86)],
 10: [('Camino A: | compras cincuenta pares al mayor.', 31.31, 33.97)],
 11: [('Camino B: | creas tu propia marca.', 34.44, 36.70)],
 12: [('Camino C: | vendes en vivo por redes.', 37.15, 39.61)],
 13: [('Camino D: | inviertes en la bolsa.', 40.03, 42.23)],
 14: [('¿Qué haces?', 42.67, 43.24)],
 15: [('Comenta A, | B, | C | o D.', 43.62, 45.91)],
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
