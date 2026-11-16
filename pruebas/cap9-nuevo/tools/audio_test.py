"""pruebas/cap9-nuevo/tools/audio_test.py — las tres pistas de la prueba (voz, música, efectos) en assets/audio/.
Voz: los mismos trozos de la toma del Cap 9 (cap9/voice/mako.wav), sin el bloque del voto y con los silencios recortados.
Música: una base nueva hecha con código (trap lento "de villano", 140 BPM), distinta del chiptune de la serie.
Efectos: los que dio `npx hyperframes media-use resolve --type sfx` (.media/audio/sfx) más un spray de pintura sintético.
Uso (desde la carpeta de la prueba): python tools/audio_test.py
"""
import json, os, subprocess
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 44100; DUR = 13.4; N = int(DUR * SR)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); REPO = os.path.dirname(os.path.dirname(ROOT))
os.makedirs(os.path.join(ROOT, 'assets/audio'), exist_ok=True)
rs = np.random.default_rng(9)
T = lambda n: np.arange(n) / SR
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'highpass', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, 'lowpass', fs=SR, output='sos'), x)
def add(buf, t0, sig, g=1.0):
    i = int(round(t0 * SR));
    if i < 0: sig = sig[-i:]; i = 0
    j = min(len(buf), i + len(sig)); buf[i:j] += sig[:j - i] * g
def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float64) / 32768
def fade(x, a=.005, b=.03):
    x = x.copy(); fa, fb = int(a * SR), int(b * SR); x[:fa] *= np.linspace(0, 1, fa); x[-fb:] *= np.linspace(1, 0, fb); return x

# ---------- voz: bloques enteros (nunca se corta dentro de un bloque) ----------
V = json.load(open(os.path.join(REPO, 'cap9/voice/voice.json'), encoding='utf-8'))
mako = load(os.path.join(REPO, 'cap9/voice/mako.wav'))
PLACE = {'1': .15, '3': 4.60, '4': 10.65}           # dónde arranca cada bloque en la prueba
voice = np.zeros(N); words = []
for k, at in PLACE.items():
    a, b = V[k]['src']; add(voice, at, fade(mako[int(a * SR):int(b * SR)]))
    for c in V[k]['caps']:
        for w, wt in zip(c['text'].split(), c['wt']): words.append({'text': w, 'start': round(at + wt, 3)})
json.dump(words, open(os.path.join(ROOT, 'assets/audio/words.json'), 'w'), ensure_ascii=False, indent=0)

# ---------- música: trap lento de villano (La menor), corta en seco en "Pero hay algo que no compró" ----------
BPM = 140; beat = 60 / BPM; CUT = 10.62
music = np.zeros(N)
def kick():
    t = T(int(.4 * SR)); f = 45 + 110 * np.exp(-t / .03); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .22)
def clap():
    t = T(int(.22 * SR)); n = bp(rs.standard_normal(len(t)), 900, 5000)
    env = sum(np.exp(-np.maximum(0, t - d) / .012) * (t >= d) for d in (0, .012, .024)) * .5 + np.exp(-t / .08) * .6
    return n * env
def hat(d=.035): t = T(int(.06 * SR)); return hp(rs.standard_normal(len(t)), 7000) * np.exp(-t / d)
def bass808(f, d):
    t = T(int(d * SR)); ff = f * (1 + .5 * np.exp(-t / .02)); s = np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(ff) / SR))
    return s * np.exp(-t / (d * .6)) * np.minimum(1, t / .003)
def pluck(f, d=.22):
    t = T(int(d * SR)); return (np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t)) * np.exp(-t / .08) * np.minimum(1, t / .002)
mt = lambda m: 440 * 2 ** ((m - 69) / 12)
K, C = kick(), clap()
melody = [57, 60, 64, 63, 64, None, 60, None, 57, 60, 64, 67, 66, None, 64, None]   # la menor, "a escondidas"
bassline = [33, None, None, 33, None, None, 36, None, 31, None, None, 31, None, None, 28, None]
t, step = 0.0, beat / 4; i = 0
while t < CUT:
    s = i % 16
    if s in (0, 7, 10): add(music, t, K, .9)
    if s == 8: add(music, t, C, .5)
    add(music, t, hat(), .16 if s % 2 == 0 else .09)
    if (i // 16) % 2 == 1 and s >= 12: add(music, t + step / 2, hat(.02), .1)          # redoble de hats
    if bassline[s] is not None: add(music, t, bass808(mt(bassline[s] + 12), beat * 1.4), .38)
    if melody[s] is not None and t > .1: add(music, t, pluck(mt(melody[s] + 12)), .14)
    t += step; i += 1
music[int(CUT * SR):] = 0
# después del corte: un zumbido grave y un tic-tac (la pregunta abierta), y un ascenso al final
tt = T(N - int(CUT * SR)); drone = np.sin(2 * np.pi * 55 * tt) * .18 * np.minimum(1, tt / .6); music[int(CUT * SR):] += drone
for k in range(int((DUR - CUT - .3) / (beat / 2))): add(music, CUT + .45 + k * beat / 2, hat(.015) * (1 if k % 2 == 0 else .6), .14)
fo = int(.25 * SR); music[-fo:] *= np.linspace(1, 0, fo)

# ---------- efectos ----------
def sfx(name, start=0, dur=None):
    x = load(os.path.join(ROOT, '.media/audio/sfx', name))[int(start * SR):]
    return fade(x[:int(dur * SR)] if dur else x)
spray = hp(rs.standard_normal(int(1.2 * SR)), 3000) * .35; spray = fade(spray, .05, .2)
fx = np.zeros(N)
for t0, s, g in [(0.0, sfx('sfx_003.mp3', 0, 1.2), .7), (2.28, sfx('sfx_001.mp3'), .9), (3.26, sfx('sfx_004.mp3', 0, .3), .5),
                 (4.45, sfx('sfx_001.mp3'), .8), (4.5, sfx('sfx_004.mp3', 0, .3), .6), (4.95, sfx('sfx_001.mp3'), .6),
                 (6.4, sfx('sfx_002.mp3', 0, 1.1), .7), (7.35, sfx('sfx_001.mp3'), .6), (7.6, spray, 1.0),
                 (9.2, sfx('sfx_003.mp3', 0, .9), .6), (10.62, sfx('sfx_003.mp3', 0, 2.2), 1.0), (11.94, sfx('sfx_004.mp3', 0, .3), .6),
                 (11.9, sfx("sfx_006.mp3"), .8), (13.0, sfx("sfx_005.mp3", 0, .4), .5)]:
    add(fx, t0, s, g)

# ---------- balance: la música baja ~9 dB mientras habla la voz ----------
env = np.convolve(np.abs(voice), np.ones(int(.2 * SR)) / int(.2 * SR), 'same'); env = np.minimum(1, env / (env.max() * .15 + 1e-9))
music *= (1 - .65 * env)
voice *= .9 / np.abs(voice).max(); music *= .55 / (np.abs(music).max() + 1e-9); fx *= .6 / (np.abs(fx).max() + 1e-9)
try:                                     # que la suma quede en −14 LUFS: se reparte la misma ganancia en las tres pistas
    import pyloudnorm
    mix = voice + music + fx; g = 10 ** ((-14 - pyloudnorm.Meter(SR).integrated_loudness(np.stack([mix, mix], 1))) / 20)
    peak = np.abs(mix * g).max(); g *= min(1, .8 / peak); voice, music, fx = voice * g, music * g, fx * g
except ImportError: pass
for name, x in [('voz', voice), ('musica', music), ('efectos', fx)]:
    wavfile.write(os.path.join(ROOT, f'assets/audio/{name}.wav'), SR, (np.clip(x, -1, 1) * 32767).astype(np.int16))
# ---------- mezcla final a −14 LUFS con limitador (el mismo método que motor/audio.py) ----------
from scipy.ndimage import maximum_filter1d, minimum_filter1d, uniform_filter1d
def limit(x, c):
    g = np.minimum(1, c / (maximum_filter1d(np.abs(x), int(.006 * SR)) + 1e-9))
    return x * uniform_filter1d(minimum_filter1d(g, int(.012 * SR)), int(.012 * SR))
mix = voice + music + fx
import pyloudnorm
meter = pyloudnorm.Meter(SR)
for _ in range(20): mix = limit(mix * 10 ** ((-14 - meter.integrated_loudness(np.stack([mix, mix], 1))) / 20), 10 ** (-1.5 / 20) * .88)
fi, fo = int(.008 * SR), int(.03 * SR); mix[:fi] *= np.linspace(0, 1, fi); mix[-fo:] *= np.linspace(1, 0, fo)
wavfile.write(os.path.join(ROOT, 'assets/audio/mezcla.wav'), SR, (np.clip(np.stack([mix, mix], 1), -1, 1) * 32767).astype(np.int16))   # estéreo: así se mide igual que en YouTube
print('ok: assets/audio/mezcla.wav (más voz.wav, musica.wav, efectos.wav por separado) y words.json ·', len(words), 'palabras')
