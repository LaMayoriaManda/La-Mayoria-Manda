"""motor/tono.py — tono (F0 mediana) y rango de melodía (semitonos, p5–p95) de una toma, para no usar una voz plana.
Referencia: voz plana de los Emúes 126 Hz / 16 st; buenas: Caps 11–12 136–140 Hz / ~20 st, melaza 160 Hz / 18,4 st, robo 157 Hz / 21,9 st.
Uso: python motor/tono.py a.wav [b.wav ...]
"""
import subprocess, sys
import numpy as np

def load(p, sr=16000):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(sr), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float64) / 32768, sr

for p in sys.argv[1:]:
    x, sr = load(p); n, hop = 640, 160; f0 = []
    for i in range(0, len(x) - n, hop):
        fr = x[i:i + n] * np.hanning(n)
        if np.sqrt(np.mean(fr ** 2)) < .02: continue
        ac = np.correlate(fr, fr, 'full')[n - 1:]
        lo, hi = sr // 400, sr // 70
        k = lo + np.argmax(ac[lo:hi])
        if ac[k] / ac[0] > .45: f0.append(sr / k)
    f0 = np.array(f0); p5, p95 = np.percentile(f0, [5, 95])
    print(f'{p}: {len(x)/sr:.1f} s · F0 mediana {np.median(f0):.0f} Hz · rango {12*np.log2(p95/p5):.1f} st')
