"""motor/hf_audio.py — sonido del formato nuevo (HyperFrames, desde el Cap 10 / Ep 6): voz + música hecha con código
+ efectos, mezclados a −14 LUFS con pico < −1 dB. Lo que suena y cuándo va en <cap>/audio.json:
  {"dur": 8.3, "voice": [{"file": "voice/gancho.wav", "at": 0, "from": 0.28}],
   "music": {"bpm": 128, "stops": [[4.55, 5.36]]},          # tramos sin música (el silencio también es un golpe)
   "fx": [["siren", 0], ["slam", 5.36], ["whoosh", 5.8, 0.8], ...]}   # [efecto, segundo, ganancia opcional]
Escribe <cap>/assets/audio/mezcla.wav (estéreo). Uso: python motor/hf_audio.py cap10
"""
import json, os, subprocess, sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from scipy.ndimage import maximum_filter1d, minimum_filter1d, uniform_filter1d
import pyloudnorm

SR = 44100
CAP = sys.argv[1]; HERE = os.path.dirname(os.path.abspath(__file__))
cfg = json.load(open(os.path.join(CAP, 'audio.json'), encoding='utf-8'))
N = int(cfg['dur'] * SR); rs = np.random.default_rng(10)
T = lambda n: np.arange(n) / SR
def filt(x, kind, f): return sosfilt(butter(2, f, kind, fs=SR, output='sos'), x)
def add(buf, t0, sig, g=1.0):
    i = int(round(t0 * SR)); sig = sig[max(0, -i):]; i = max(0, i)
    j = min(len(buf), i + len(sig)); buf[i:j] += sig[:j - i] * g
def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float64) / 32768
def env(n, a=.003, d=.1): t = T(n); return np.minimum(1, t / a) * np.exp(-t / d)
mt = lambda m: 440 * 2 ** ((m - 69) / 12)

# ---------- efectos (hechos con código, salvo whoosh y caja, que tienen créditos en motor/sfx/CREDITS.md) ----------
def tone(f, d, a=.003, dec=.1, wave=np.sin): t = T(int(d * SR)); return wave(2 * np.pi * f * t) * env(len(t), a, dec)
FX = {
    'whoosh': lambda: load(os.path.join(HERE, 'sfx/whoosh.mp3')),
    'caja': lambda: load(os.path.join(HERE, 'sfx/caja.mp3'))[:int(1.1 * SR)],
    'siren': lambda: (lambda t: np.sign(np.sin(2 * np.pi * np.cumsum(700 + 260 * np.sin(2 * np.pi * 2.2 * t)) / SR)) * .25 * np.minimum(1, t / .05) * np.exp(-t / 1.4))(T(int(1.6 * SR))),
    'slam': lambda: (lambda t: np.sin(2 * np.pi * np.cumsum(40 + 140 * np.exp(-t / .04)) / SR) * np.exp(-t / .35) + filt(rs.standard_normal(len(t)), 'lowpass', 2500) * np.exp(-t / .08) * .6)(T(int(.9 * SR))),
    'tick': lambda: filt(rs.standard_normal(int(.03 * SR)), 'highpass', 3000) * env(int(.03 * SR), .001, .006),
    'pop': lambda: tone(880, .12, .001, .03) + tone(1320, .12, .001, .02) * .5,
    'coin': lambda: np.concatenate([tone(988, .07, .001, .05, np.sign), tone(1319, .25, .001, .08, np.sign)]) * .3,
    'scratch': lambda: (lambda t: filt(rs.standard_normal(len(t)), 'bandpass', [600, 3000]) * np.sin(np.pi * t / t[-1]) * .7)(T(int(.28 * SR))),
    'riser': lambda: (lambda t: filt(rs.standard_normal(len(t)), 'bandpass', [1200, 6000]) * (t / t[-1]) ** 2 * .5)(T(int(1.0 * SR))),
    'ding': lambda: tone(1568, .9, .002, .35) + tone(2093, .9, .002, .25) * .6,
}
fx = np.zeros(N)
for e in cfg.get('fx', []):
    add(fx, e[1], FX[e[0]](), e[2] if len(e) > 2 else 1.0)
if 'ticks' in cfg:        # un tic por número del contador que cae: [inicio, fin, cuántos], más rápido al final
    a, b, n = cfg['ticks']
    for k in range(n): add(fx, a + (b - a) * (k / n) ** .5, FX['tick'](), .9)

# ---------- voz ----------
voice = np.zeros(N)
for v in cfg['voice']:
    x = load(os.path.join(CAP, v['file']))[int(v.get('from', 0) * SR):]
    if 'to' in v: x = x[:int((v['to'] - v.get('from', 0)) * SR)]
    fa = int(.005 * SR); x[:fa] *= np.linspace(0, 1, fa)
    add(voice, v['at'], x)

# ---------- música: base de concurso (funk de juego, menor), con cortes secos ----------
m = cfg.get('music', {}); BPM = m.get('bpm', 128); st = 60 / BPM / 4
music = np.zeros(N)
kick = lambda: (lambda t: np.sin(2 * np.pi * np.cumsum(50 + 120 * np.exp(-t / .03)) / SR) * np.exp(-t / .18))(T(int(.35 * SR)))
snare = lambda: filt(rs.standard_normal(int(.18 * SR)), 'bandpass', [1200, 6000]) * env(int(.18 * SR), .001, .05) + tone(190, .18, .001, .04) * .5
hat = lambda: filt(rs.standard_normal(int(.05 * SR)), 'highpass', 7000) * env(int(.05 * SR), .001, .012)
bass = [45, None, 45, 48, None, 45, None, 52, 43, None, 43, 47, None, 43, None, 50]
lead = [69, None, 72, None, 76, 74, None, 72, 71, None, 67, None, 71, 72, None, None]
K, S = kick(), snare(); i = 0; t = 0.0
while t < cfg['dur']:
    s = i % 16
    if s in (0, 6, 10): add(music, t, K, .9)
    if s in (4, 12): add(music, t, S, .45)
    add(music, t, hat(), .14 if s % 2 == 0 else .07)
    if bass[s]: add(music, t, tone(mt(bass[s]), st * 1.6, .004, .12, lambda p: np.tanh(2 * np.sin(p))), .32)
    if lead[s] and (i // 16) % 2 == 0: add(music, t, tone(mt(lead[s]), st * 1.3, .002, .07, np.sign), .07)
    t += st; i += 1
for a, b in m.get('stops', []):
    ia, ib = int(a * SR), int(b * SR); music[ia:ib] = 0
    f = int(.01 * SR); music[ia - f:ia] *= np.linspace(1, 0, f)
fo = int(.2 * SR); music[-fo:] *= np.linspace(1, 0, fo)

# ---------- balance y −14 LUFS (mismo limitador que motor/audio.py) ----------
e = uniform_filter1d(np.abs(voice), int(.2 * SR)); e = np.minimum(1, e / (e.max() * .15 + 1e-9))
music *= 1 - .65 * e
voice *= .9 / (np.abs(voice).max() + 1e-9); music *= .5 / (np.abs(music).max() + 1e-9); fx *= .6 / (np.abs(fx).max() + 1e-9)
def limit(x, c):
    g = np.minimum(1, c / (maximum_filter1d(np.abs(x), int(.006 * SR)) + 1e-9))
    return x * uniform_filter1d(minimum_filter1d(g, int(.012 * SR)), int(.012 * SR))
mix = voice + music + fx; meter = pyloudnorm.Meter(SR)
for _ in range(20): mix = limit(mix * 10 ** ((-14 - meter.integrated_loudness(np.stack([mix, mix], 1))) / 20), 10 ** (-1.5 / 20) * .88)
fi = int(.008 * SR); mix[:fi] *= np.linspace(0, 1, fi); mix[-int(.03 * SR):] *= np.linspace(1, 0, int(.03 * SR))
os.makedirs(os.path.join(CAP, 'assets/audio'), exist_ok=True)
out = os.path.join(CAP, 'assets/audio/mezcla.wav')
wavfile.write(out, SR, (np.clip(np.stack([mix, mix], 1), -1, 1) * 32767).astype(np.int16))
lufs = meter.integrated_loudness(np.stack([mix, mix], 1)); peak = 20 * np.log10(np.abs(mix).max())
assert -14.6 < lufs < -13.4 and peak < -1, (lufs, peak)
print(f'ok: {out} · {cfg["dur"]} s · {lufs:.1f} LUFS · pico {peak:.1f} dB')
