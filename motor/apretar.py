# motor/apretar.py (desde la raíz:  python motor/apretar.py cap11 cuerpo .25) <cap> <toma> [hueco_max=0.25]: acorta a hueco_max los silencios entre palabras más largos que eso
# (solo corta silencio: comprueba que lo quitado esté bajo −40 dBFS) y corrige <toma>_words.json. Deja <toma>.wav.
import json, sys, numpy as np
from scipy.io import wavfile
cap, toma = sys.argv[1], sys.argv[2]; keep = float(sys.argv[3]) if len(sys.argv) > 3 else .25
sr, x = wavfile.read(f'{cap}/voice/{toma}.wav'); x = x.astype(np.float64) / 32768
W = json.load(open(f'{cap}/voice/{toma}_words.json', encoding='utf-8'))
cuts = []
for p, q in zip(W, W[1:]):
    g = q['start'] - p['end']
    if g > keep + .07:
        a, b = p['end'] + keep / 2, q['start'] - keep / 2
        seg = x[int(a * sr):int(b * sr)]; db = 20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-9)
        if db < -40: cuts.append((a, b, db))
        else: print(f'no corto tras «{p["text"]}»: {db:.1f} dB')
out, last, shift = [], 0, 0.0
for a, b, db in cuts: out.append(x[int(last * sr):int(a * sr)]); last = b
out.append(x[int(last * sr):]); y = np.concatenate(out)
for w in W:
    s = sum(b - a for a, b, _ in cuts if b <= w['start'] + 1e-6)
    w['start'] = round(w['start'] - s, 2); w['end'] = round(w['end'] - s, 2)
wavfile.write(f'{cap}/voice/{toma}.wav', sr, (y * 32767).astype(np.int16))
json.dump(W, open(f'{cap}/voice/{toma}_words.json', 'w', encoding='utf-8'), ensure_ascii=False)
print(f'{len(cuts)} cortes, peor {max([c[2] for c in cuts] or [-99]):.1f} dB; {len(x)/sr:.2f} s → {len(y)/sr:.2f} s')
