import numpy as np, json
from scipy.io import wavfile
sr, r = wavfile.read('mako.wav'); r = r.astype(np.float64) / 32768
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
 1: [('Triple empate…', 0.32, 1.67), ('y un solo voto lo decidió:', 1.96, 3.37), ('¡ganó | la | A!', 3.65, 4.80)],
 2: [('Así que lo apuestas todo:', 5.14, 6.66), ('$3.900…', 6.96, 8.65), ('en 50 pares.', 8.78, 10.00)],
 3: [('Llegan las cajas…', 10.47, 11.29), ('y no caben en tu cuarto.', 11.52, 12.73)],
 4: [('El primer día vendes 20…', 13.16, 14.53), ('a $150.', 14.83, 15.58)],
 5: [('Y después…', 16.11, 16.75), ('nadie compra más.', 17.28, 18.50)],
 6: [('Así que grabas un video:', 19.14, 20.10), ('«quedan solo 30»…', 20.40, 21.67), ('y se hace viral.', 21.93, 23.09)],
 7: [('Se agotan en una hora…', 23.31, 24.52), ('¡a $200!', 24.80, 25.66)],
 8: [('Cierras el mes con $9.000.', 26.04, 28.00)],
 9: [('Dato real:', 28.63, 29.20), ('queremos más lo que se está acabando.', 29.39, 31.15), ('Se llama escasez.', 31.41, 32.59)],
 10: [('Nuevo cruce.', 33.22, 33.98)],
 11: [('Camino A: | 300 pares.', 34.27, 35.60)],
 12: [('Camino B: | tu propia marca.', 35.91, 37.36)],
 13: [('Camino C: | tienda online.', 37.61, 38.91)],
 14: [('Camino D: | un socio millonario.', 39.14, 40.74)],
 15: [('¿Qué haces?', 41.25, 41.71), ('Comenta tu letra…', 42.00, 42.96), ('los primeros salen en el próximo capítulo.', 43.09, 44.72)],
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
