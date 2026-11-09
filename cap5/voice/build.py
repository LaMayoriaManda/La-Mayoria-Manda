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
 1: [('¡Ganó la A, cinco a tres!', 0.16, 2.01)],
 2: [('Compras 300 pares…', 2.30, 3.68), ('con | todo tu dinero:', 3.87, 4.88), ('$9.000.', 5.07, 6.06)],
 3: [('Solo $30 cada uno…', 6.41, 8.06), ('¡una ganga!', 8.25, 8.90)],
 4: [('Pero el camión…', 9.33, 10.69), ('no | cabe en tu calle.', 10.85, 12.26), ('Y tu mamá…', 12.55, 13.09), ('no está nada feliz.', 13.23, 14.78)],
 5: [('Los primeros 100 vuelan en un día:', 15.32, 17.39), ('¡$12.000!', 17.58, 18.97)],
 6: [('Pero los otros 200…', 19.31, 20.42), ('no se mueven.', 20.77, 21.40), ('Tu dinero está atrapado en cajas.', 21.78, 23.46)],
 7: [('Así que se los vendes a 10 tiendas… a $65 cada uno.', 23.73, 27.04), ('¡$13.000 más!', 27.33, 28.23)],
 8: [('Cierras el mes con $25.000.', 28.62, 30.85)],
 9: [('Dato real:', 31.23, 31.81), ('mientras más compras, | más barato te sale cada uno.', 32.02, 34.68), ('Se llama economía de escala…', 34.97, 36.78), ('y es el secreto de los supermercados gigantes.', 37.03, 39.12)],
 10: [('Nuevo cruce.', 39.53, 40.30)],
 11: [('Camino A: | tu propia tienda.', 40.65, 42.39)],
 12: [('Camino B: | un contenedor desde China.', 42.69, 44.82)],
 13: [('Camino C: | un influencer famoso.', 45.18, 47.12)],
 14: [('Camino D: | todo a cripto.', 47.50, 49.51)],
 15: [('¿Qué haces?', 49.85, 50.33), ('Comenta tu letra… y suscríbete para votar en el próximo capítulo.', 50.71, 53.71)],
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
