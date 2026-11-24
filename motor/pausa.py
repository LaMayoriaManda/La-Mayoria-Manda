# motor/pausa.py (desde la raíz, después de apretar.py):  python motor/pausa.py <cap> <toma> <tempo> [<n.º de palabra>:<segundos> ...]
# Mete silencio después de esas palabras (p. ej. 1 s para pensar la respuesta de "¿tú qué harías?"), acelera con atempo
# y corrige <toma>_words.json igual. Deja <toma>.wav y escribe voice/tempo.
import json, subprocess, sys
import numpy as np
from scipy.io import wavfile
cap, toma, tempo = sys.argv[1], sys.argv[2], float(sys.argv[3])
pausas = {int(a): float(b) for a, b in (p.split(':') for p in sys.argv[4:])}
wav, wj = f'{cap}/voice/{toma}.wav', f'{cap}/voice/{toma}_words.json'
sr, x = wavfile.read(wav); W = json.load(open(wj, encoding='utf-8'))
partes, desde, corr = [], 0, 0.0
for i, w in enumerate(W):
    w['start'] += corr; w['end'] += corr
    if i in pausas:
        cut = int(round((w['end'] - corr + .05) * sr))   # un poco después del final de la palabra, ya en silencio
        partes += [x[desde:cut], np.zeros(int(pausas[i] * sr), x.dtype)]; desde = cut; corr += pausas[i]
partes.append(x[desde:])
wavfile.write(wav, sr, np.concatenate(partes))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-filter:a', f'atempo={tempo}', wav + '.t.wav'], check=True)
import os; os.replace(wav + '.t.wav', wav)
for w in W: w['start'] = round(w['start'] / tempo, 3); w['end'] = round(w['end'] / tempo, 3)
json.dump(W, open(wj, 'w', encoding='utf-8'), ensure_ascii=False)
open(f'{cap}/voice/tempo', 'w').write(str(tempo))
print(f'{cap}: {len(W)} palabras, voz hasta {W[-1]["end"]} s')
