import numpy as np, json
from scipy.io import wavfile
sr, r = wavfile.read('/home/claude/sync/voice_residual.wav'); r = r.astype(np.float64) / 32767
SEG = np.load('/home/claude/sync/segs.npy')  # detected speech runs (s)
# caption chunks per block: (text, start, end) in the uploaded voice timeline
CH = {
 1: [('Tienes 18 años', 0.00, 1.45), ('y 100 dólares.', 1.61, 2.89), ('Tu meta: llegar al millón.', 3.40, 5.00), ('Pero el camino lo eliges tú.', 5.56, 7.52)],
 2: [('Primera casilla:', 8.03, 8.77), ('un puesto de limonada.', 9.11, 10.27), ('Cada vaso te cuesta 50 centavos…', 10.67, 12.61), ('y lo vendes a 2 dólares.', 13.17, 14.55)],
 3: [('Primera semana: vendes 80 vasos.', 15.15, 17.50)],
 4: [('Sacas una carta…', 20.51, 21.43), ('¡ola de calor! Vendes el triple.', 21.71, 23.90)],
 5: [('Luego llueve una semana…', 27.31, 29.22), ('y se te dañan los limones.', 29.47, 30.90)],
 6: [('Cierras el mes', 32.66, 33.85), ('con mil dólares.', 34.13, 34.95)],
 7: [('Y llegas al primer cruce:', 37.73, 39.19), ('cuatro caminos.', 39.38, 40.29)],
 8: [('Camino A: dropshipping.', 40.65, 42.08), ('Vendes online sin tener inventario.', 42.33, 44.16)],
 9: [('Camino B: tu propia marca de ropa.', 45.51, 47.82), ('Más lenta… pero tuya.', 48.23, 49.92)],
 10: [('Camino C: reventa.', 50.04, 51.61), ('Compras zapatillas y las vendes más caras.', 51.97, 54.23)],
 11: [('Camino D: lo metes todo en cripto.', 54.66, 56.74), ('Puede multiplicarse… o desaparecer.', 57.31, 59.53)],
 12: [('¿Qué camino tomas?', 59.94, 60.81), ('Comenta A, B, C o D.', 61.18, 63.35), ('La mayoría decide el capítulo 2.', 63.72, 65.63)],
}
MAXGAP, PRE, POST = .32, .06, .14
hop = int(.01 * sr)
env = np.array([np.sqrt(np.mean(r[i*hop:(i+1)*hop]**2)) for i in range(len(r)//hop)])
voiced_all = np.convolve(20*np.log10(env+1e-9), np.ones(5)/5, mode='same') > -34
out = {}
for b, chunks in CH.items():
    a0, a1 = chunks[0][1] - PRE, chunks[-1][2] + POST
    i0, i1 = int(max(0, a0) * sr), int(min(len(r) / sr, a1) * sr)
    x = r[i0:i1].copy()
    # noise gate: keep voiced frames, pull the rest down 22 dB (smooth)
    f0, f1 = i0 // hop, i1 // hop
    vm = voiced_all[f0:f1].astype(float)
    vm = np.convolve(vm, np.ones(9) / 9, mode='same') > 0.01  # widen a little around speech
    g = np.where(vm, 1.0, 10 ** (-22 / 20)); g = np.repeat(g, hop)[:len(x)]
    if len(g) < len(x): g = np.pad(g, (0, len(x) - len(g)), constant_values=g[-1])
    g = np.convolve(g, np.ones(441) / 441, mode='same'); x = x * g
    # cap long pauses inside the block
    vv = vm; keep = np.ones(len(x), bool); k = 0
    while k < len(vv):
        if not vv[k]:
            j = k
            while j < len(vv) and not vv[j]: j += 1
            if 0 < k and j < len(vv) and (j - k) * .01 > MAXGAP:
                cut0 = int((k * .01 + MAXGAP / 2) * sr); cut1 = int((j * .01 - MAXGAP / 2) * sr); keep[cut0:cut1] = False
            k = j
        else: k += 1
    # time map original(block-relative) -> trimmed
    cum = np.cumsum(keep) / sr
    tmap = lambda t: float(cum[min(len(cum) - 1, max(0, int((t - a0) * sr)))])
    y = x[keep]
    fade = int(.01 * sr); y[:fade] *= np.linspace(0, 1, fade); y[-fade:] *= np.linspace(1, 0, fade)
    y = y / (np.abs(y).max() + 1e-9) * 10 ** (-1.5 / 20)
    wavfile.write(f'p{b:02d}.wav', sr, (y * 32767).astype(np.int16))
    caps = []
    for text, s, e in chunks:
        # words spread over the voiced time inside [s, e], by character length
        subs = [(max(s, a), min(e, c)) for a, c in SEG if c > s and a < e and min(e, c) - max(s, a) > .05] or [(s, e)]
        words = text.split(); lens = np.array([len(w) + 1 for w in words], float); frac = np.concatenate([[0], np.cumsum(lens)[:-1]]) / lens.sum()
        tot = sum(c - a for a, c in subs); wt = []
        for f in frac:
            acc = f * tot
            for a, c in subs:
                if acc <= (c - a) + 1e-9: wt.append(a + acc); break
                acc -= (c - a)
        caps.append({'text': text, 't0': tmap(s), 't1': tmap(e), 'wt': [tmap(w) for w in wt]})
    out[b] = {'dur': len(y) / sr, 'caps': caps}
    print(b, f'{(a1 - a0):.2f}s -> {len(y) / sr:.2f}s')
json.dump(out, open('voice.json', 'w'), ensure_ascii=False, indent=1)
