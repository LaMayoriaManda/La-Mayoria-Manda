"""pilotos/p1-piedras/video/tools/audio_p1.py — voz (con las pausas recortadas), base funk de los 70, efectos y mezcla a −14 LUFS.
Lee ../voice/mako_raw.wav y ../voice/align.json (alineación palabra por palabra con motor/fa.py).
Escribe assets/audio/mezcla.wav, assets/audio/lines.json (tiempos nuevos de cada frase y palabra) y las pistas por separado.
Uso (desde la carpeta video/): python tools/audio_p1.py
"""
import json, os, subprocess
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from scipy.ndimage import maximum_filter1d, minimum_filter1d, uniform_filter1d

SR = 44100
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE = os.path.join(os.path.dirname(ROOT), 'voice')
os.makedirs(os.path.join(ROOT, 'assets/audio'), exist_ok=True)
rs = np.random.default_rng(75)
T = lambda n: np.arange(n) / SR
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'highpass', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, 'lowpass', fs=SR, output='sos'), x)
def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float64) / 32768
def fade(x, a=.006, b=.03):
    x = x.copy(); fa, fb = min(len(x), int(a * SR)), min(len(x), int(b * SR)); x[:fa] *= np.linspace(0, 1, fa); x[len(x) - fb:] *= np.linspace(1, 0, fb); return x
def add(buf, t0, sig, g=1.0):
    i = int(round(t0 * SR))
    if i < 0: sig = sig[-i:]; i = 0
    j = min(len(buf), i + len(sig)); buf[i:j] += sig[:j - i] * g

# ---------- voz: cada frase entera, cortando solo en el silencio entre frases ----------
A = json.load(open(os.path.join(VOICE, 'align.json'), encoding='utf-8'))
raw = load(os.path.join(VOICE, 'mako_raw.wav'))
GAP = {9: .36, 11: .26, 13: .26}                     # pausas que se dejan a propósito (antes de la cifra, del dato y de la pregunta)
pieces, t, lines = [], .12, []
for k, L in enumerate(A):
    a, b = L['start'] - .05, L['end'] + .07
    if k: t += GAP.get(L['line'], .14)
    off = t - a
    lines.append({'line': L['line'], 'text': L['text'], 'start': round(L['start'] + off, 3), 'end': round(L['end'] + off, 3),
                  'words': [{'text': w['text'], 'start': round(w['start'] + off, 3), 'end': round(w['end'] + off, 3)} for w in L['words']]})
    pieces.append((t, fade(raw[int(a * SR):int(b * SR)]))); t += b - a
DUR = round(t + 1.1, 2)                               # cola: la última toma queda en pantalla
N = int(DUR * SR); voice = np.zeros(N)
for t0, s in pieces: add(voice, t0, s)
json.dump({'duration': DUR, 'lines': lines}, open(os.path.join(ROOT, 'assets/audio/lines.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# ---------- música: funk de los 70 (112 BPM), se corta antes del "Dato real" y vuelve en la pregunta ----------
L = {l['line']: l for l in lines}
BPM = 112; beat = 60 / BPM; step = beat / 4
def kick():
    tt = T(int(.3 * SR)); f = 50 + 90 * np.exp(-tt / .025); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / .16)
def snare():
    tt = T(int(.2 * SR)); return bp(rs.standard_normal(len(tt)), 1200, 6000) * np.exp(-tt / .07) * .8 + np.sin(2 * np.pi * 190 * tt) * np.exp(-tt / .05) * .5
def hat(d=.03): tt = T(int(.06 * SR)); return hp(rs.standard_normal(len(tt)), 7500) * np.exp(-tt / d)
def bass(f, d):
    tt = T(int(d * SR)); s = np.sin(2 * np.pi * f * tt) + .45 * np.sin(4 * np.pi * f * tt) + .2 * np.sin(6 * np.pi * f * tt)
    return lp(s, 900) * np.exp(-tt / (d * .8)) * np.minimum(1, tt / .004)
def clav(fs, d=.12):   # acorde corto tipo clavinet
    tt = T(int(d * SR)); s = sum(np.sign(np.sin(2 * np.pi * f * tt)) * .5 + np.sin(4 * np.pi * f * tt) * .3 for f in fs)
    return bp(s, 400, 3500) * np.exp(-tt / .05) * np.minimum(1, tt / .002)
mt = lambda m: 440 * 2 ** ((m - 69) / 12)
music = np.zeros(N)
bass_pat = [40, None, 40, 52, None, 40, None, 43, 45, None, 45, 57, None, 47, 45, 43]   # mi
chord_steps = {2: [64, 67, 71], 6: [64, 67, 71], 10: [62, 66, 69], 14: [62, 66, 69]}
OFF = [(L[11]['start'] - .35, L[13]['start'] - .1)]   # silencio musical: dato real y el final de la moda
K, S = kick(), snare()
t, i = 0.0, 0
while t < DUR - .3:
    s = i % 16; mute = any(a <= t < b for a, b in OFF)
    if not mute:
        if s in (0, 8, 10): add(music, t, K, .8)
        if s in (4, 12): add(music, t, S, .42)
        add(music, t, hat(.025 if s % 2 else .04), .1 if s % 2 else .14)
        if bass_pat[s] is not None: add(music, t, bass(mt(bass_pat[s]), step * 1.8), .32)
        if s in chord_steps: add(music, t, clav([mt(m) for m in chord_steps[s]]), .1)
    t += step; i += 1
for a, b in OFF:                                      # en el silencio, un tic-tac suave
    k = 0
    while a + .3 + k * beat < b - .1: add(music, a + .3 + k * beat, hat(.012), .1); k += 1
fo = int(.4 * SR); music[-fo:] *= np.linspace(1, 0, fo)

# ---------- efectos ----------
SFX = os.path.join(ROOT, '.media/audio/sfx')
def sfx(name, start=0, dur=None):
    x = load(os.path.join(SFX, name))[int(start * SR):]
    return fade(x[:int(dur * SR)] if dur else x)
W = lambda n, k=0: L[n]['words'][k]['start']
fx = np.zeros(N)
for t0, s, g in [
    (0.0, sfx('sfx_008.mp3', 0, .6), .8),                                   # la caja cae (cuadro 0)
    (W(2), sfx('sfx_002.mp3', 0, 1.0), .6),                                 # millonario: caja registradora
    (L[3]['start'] - .1, sfx('sfx_001.mp3'), .6),                           # al bar
    (L[4]['start'] + .9, sfx('sfx_004.mp3', 0, .3), .5),                    # "la mascota perfecta"
    (L[5]['start'], sfx('sfx_007.mp3', 0, 1.3), .7),                        # todos se ríen
    (L[6]['start'] - .1, sfx('sfx_001.mp3'), .6), (L[6]['start'] + .3, sfx('sfx_008.mp3', 0, .5), .6),
    (W(6, 9), sfx('sfx_009.mp3', 0, .6), .8),                               # el manual: hoja
    (W(7, 0), sfx('sfx_004.mp3', 0, .25), .5), (W(7, 3), sfx('sfx_004.mp3', 0, .25), .5), (W(7, 6), sfx('sfx_003.mp3', 0, .5), .4),
    (L[8]['start'] - .1, sfx('sfx_001.mp3'), .6),
    (L[9]['start'], sfx('sfx_003.mp3', 0, .9), .7), (L[9]['start'] + .1, sfx('sfx_002.mp3', 0, 1.0), .6),
    (W(10, 4), sfx('sfx_004.mp3', 0, .25), .5), (W(10, 8), sfx('sfx_002.mp3', 0, .9), .6),
    (L[11]['start'] - .2, sfx('sfx_006.mp3'), .5), (W(11, 6), sfx('sfx_004.mp3', 0, .3), .5),
    (L[12]['start'], sfx('sfx_010.mp3', 0, 1.6), .5), (W(12, 4), sfx('sfx_003.mp3', 0, .8), .6), (W(12, 9), sfx('sfx_002.mp3', 0, 1.0), .6),
    (L[13]['start'] - .1, sfx('sfx_001.mp3'), .6), (W(13, 5), sfx('sfx_004.mp3', 0, .3), .5), (W(13, 7), sfx('sfx_004.mp3', 0, .3), .5),
]:
    add(fx, t0, s, g)

# ---------- mezcla: la música baja ~9 dB con la voz; −14 LUFS en estéreo y techo de −1,5 dB ----------
env = np.convolve(np.abs(voice), np.ones(int(.2 * SR)) / int(.2 * SR), 'same'); env = np.minimum(1, env / (env.max() * .15 + 1e-9))
music *= (1 - .65 * env)
voice *= .9 / np.abs(voice).max(); music *= .5 / (np.abs(music).max() + 1e-9); fx *= .55 / (np.abs(fx).max() + 1e-9)
for name, x in [('voz', voice), ('musica', music), ('efectos', fx)]:
    wavfile.write(os.path.join(ROOT, f'assets/audio/{name}.wav'), SR, (np.clip(x, -1, 1) * 32767).astype(np.int16))
def limit(x, c):
    g = np.minimum(1, c / (maximum_filter1d(np.abs(x), int(.006 * SR)) + 1e-9))
    return x * uniform_filter1d(minimum_filter1d(g, int(.012 * SR)), int(.012 * SR))
import pyloudnorm
meter = pyloudnorm.Meter(SR); mix = voice + music + fx
for _ in range(20): mix = limit(mix * 10 ** ((-14 - meter.integrated_loudness(np.stack([mix, mix], 1))) / 20), 10 ** (-1.5 / 20) * .88)
fi, fo = int(.008 * SR), int(.05 * SR); mix[:fi] *= np.linspace(0, 1, fi); mix[-fo:] *= np.linspace(1, 0, fo)
wavfile.write(os.path.join(ROOT, 'assets/audio/mezcla.wav'), SR, (np.clip(np.stack([mix, mix], 1), -1, 1) * 32767).astype(np.int16))
print(f'ok: {DUR:.2f} s')
for l in lines: print(f"{l['line']:2d} {l['start']:6.2f}-{l['end']:6.2f}  {l['text']}")
