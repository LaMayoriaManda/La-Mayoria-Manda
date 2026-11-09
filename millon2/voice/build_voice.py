import numpy as np, json
from scipy.io import wavfile
from scipy.signal import resample_poly
SR_IN, SR = 24000, 44100
# word timings (ms) from the transcriptions, per block
WORDS = {
 1: [(100,700),(700,1100),(1100,1600),(2200,2300),(2300,2800),(3900,4000),(4000,4500),(4700,5000),(5000,5100),(5100,5400),(6100,6300),(6300,6300),(6300,7400),(7500,7600),(7600,7900),(7900,8100)],
 2: [(100,400),(400,1000),(1000,1300),(1300,1600),(1600,1700),(1700,2400),(2400,2700),(2700,3000),(3000,3100),(3100,3400),(3400,3900),(3900,4600),(4800,5000),(5000,5200),(5200,5600),(5600,5900),(5900,6600)],
 3: [(100,500),(500,900),(1000,1500),(1500,2000),(2000,2500)],
 4: [(100,400),(400,600),(600,1100),(1300,1500),(1500,1600),(1600,2100),(2200,2500),(2500,2600),(2600,3000)],
 5: [(100,400),(400,600),(600,800),(800,1400),(1800,2000),(2000,2200),(2200,2300),(2300,2500),(2500,2600),(2600,3200)],
 6: [(100,500),(500,600),(600,1600),(2100,2300),(2300,3100)],
 7: [(100,200),(200,500),(500,600),(600,900),(900,1300),(2100,2400),(2400,3000)],
 8: [(100,600),(700,800),(1200,1900),(2000,2400),(2400,2800),(2800,2900),(2900,3200),(3200,3800)],
 9: [(100,600),(700,800),(1500,1600),(1600,2000),(2000,2400),(2400,2500),(2500,2900),(3700,4000),(4000,4400),(5000,5200),(5200,5600)],
 10: [(100,500),(500,800),(1100,1700),(2300,2600),(2600,3300),(3300,3400),(3400,3500),(3500,3800),(3800,4000),(4000,4400)],
 11: [(100,500),(500,700),(1100,1200),(1200,1800),(1900,2100),(2100,2200),(2200,2900),(3000,3200),(3200,4300),(4900,5000),(5000,5600)],
 12: [(100,200),(200,600),(600,1300),(1400,2000),(2000,2400),(2500,3000),(3000,3600),(3600,3800),(3800,4000),(4800,4900),(4900,5300),(5300,5700),(5700,5800),(5800,6300),(6300,6600)],
}
# caption chunks per block: (text, number of transcribed tokens it covers)
CHUNKS = {
 1: [('Tienes 18 años', 3), ('y 100 dólares.', 2), ('Tu meta: llegar al millón.', 5), ('Pero el camino lo eliges tú.', 6)],
 2: [('Primera casilla:', 2), ('un puesto de limonada.', 4), ('Cada vaso te cuesta 50 centavos…', 6), ('y lo vendes a 2 dólares.', 5)],
 3: [('Primera semana: vendes 80 vasos.', 5)],
 4: [('Sacas una carta…', 3), ('¡ola de calor! Vendes el triple.', 6)],
 5: [('Luego llueve una semana…', 4), ('y se te dañan los limones.', 6)],
 6: [('Cierras el mes', 3), ('con mil dólares.', 2)],
 7: [('Y llegas al primer cruce:', 5), ('cuatro caminos.', 2)],
 8: [('Camino A: dropshipping.', 3), ('Vendes online sin tener inventario.', 5)],
 9: [('Camino B: tu propia marca de ropa.', 7), ('Más lenta… pero tuya.', 4)],
 10: [('Camino C: reventa.', 3), ('Compras zapatillas y las vendes más caras.', 7)],
 11: [('Camino D: lo metes todo en cripto.', 7), ('Puede multiplicarse… o desaparecer.', 4)],
 12: [('¿Qué camino tomas?', 3), ('Comenta A, B, C o D.', 6), ('La mayoría decide el capítulo 2.', 6)],
}
MAXGAP, LEAD, TAIL = .30, .03, .10
out = {}
for b in range(1, 13):
    sr, x = wavfile.read(f'b{b:02d}.wav'); x = x.astype(np.float32) / 32768
    hop = int(.01 * sr); n = len(x) // hop
    rms = np.array([np.sqrt(np.mean(x[i*hop:(i+1)*hop]**2)) for i in range(n)])
    voiced = rms > 10 ** (-42 / 20)
    idx = np.where(voiced)[0]; first, last = idx[0], idx[-1]
    # build keep-segments (in frames): speech runs, with gaps capped at MAXGAP
    segs = []; i = first
    while i <= last:
        j = i
        while j <= last and voiced[j]: j += 1
        segs.append([i, j])          # speech run [i, j)
        k = j
        while k <= last and not voiced[k]: k += 1
        i = k
    pieces, mapping, tnew = [], [], 0.0
    lead = int(LEAD * sr); start0 = max(0, segs[0][0] * hop - lead)
    pieces.append(x[start0:segs[0][0] * hop]); tnew += (segs[0][0] * hop - start0) / sr
    for si, (a, c) in enumerate(segs):
        mapping.append((a * hop / sr, tnew)); seg = x[a * hop:c * hop]; pieces.append(seg); tnew += len(seg) / sr
        mapping.append((c * hop / sr, tnew))
        if si + 1 < len(segs):
            gap0, gap1 = c * hop, segs[si + 1][0] * hop; g = gap1 - gap0
            keep = min(g, int(MAXGAP * sr))
            # keep the start and end of the gap (natural decay/onset), drop the middle
            h = keep // 2
            pieces.append(np.concatenate([x[gap0:gap0 + h], x[gap1 - (keep - h):gap1]])); tnew += keep / sr
    tail = x[segs[-1][1] * hop: segs[-1][1] * hop + int(TAIL * sr)]; pieces.append(tail); tnew += len(tail) / sr
    y = np.concatenate(pieces)
    fade = int(.01 * sr); y[:fade] *= np.linspace(0, 1, fade); y[-fade:] *= np.linspace(1, 0, fade)
    y = y / (np.abs(y).max() + 1e-9) * 10 ** (-1.5 / 20)
    y44 = resample_poly(y, 147, 80).astype(np.float32)
    wavfile.write(f'p{b:02d}.wav', SR, (y44 * 32767).astype(np.int16))
    mx, my = zip(*mapping)
    m = lambda t: float(np.interp(t, mx, my))
    words = [(m(s / 1000), m(e / 1000)) for s, e in WORDS[b]]
    caps, k = [], 0
    for text, nt in CHUNKS[b]:
        ws = words[k:k + nt]; k += nt
        nw = len(text.split())
        caps.append({'text': text, 't0': ws[0][0], 't1': ws[-1][1], 'wt': [w[0] for w in ws] if nw == nt else None})
    assert k == len(words), (b, k, len(words))
    out[b] = {'dur': len(y) / sr, 'orig': len(x) / sr, 'caps': caps}
    print(b, f"{len(x)/sr:.2f}s -> {len(y)/sr:.2f}s")
json.dump(out, open('voice.json', 'w'), ensure_ascii=False, indent=1)
