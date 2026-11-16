#!/usr/bin/env python3
"""motor/audio.py — música chiptune + efectos en tiempo de historia + voz, todo automático.

Uso (desde la carpeta del capítulo):  python3 ../motor/audio.py
Lee story.json (efectos SFX del capítulo y señales del motor), voice/warp.json y voice/pNN.wav.
Escribe out/audio_final.wav (objetivo ≈ −14 LUFS). Los efectos "automáticos" salen de la historia:
saltos del peón, inmersiones, dinero que sube/baja, tarjetas de opciones y pantalla final.
"""
import json, sys
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile

SR = 44100
FXBUF = [None]; DUR = 52.0; N = int(DUR * SR)
rs = np.random.default_rng(11)
def T(n): return np.arange(n) / SR
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'highpass', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'lowpass', fs=SR, output='sos'), x)
def add(buf, start, sig, g=1.0):
    if buf is FXBUF[0]: start = toOut(start)
    i = int(round(start * SR))
    if i >= len(buf): return
    if i < 0: sig = sig[-i:]; i = 0
    j = min(len(buf), i + len(sig)); buf[i:j] += sig[:j - i] * g
def noise(n): return rs.standard_normal(n)
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def curve(points):
    xs, ys = zip(*points); xs = [toOut(x) for x in xs]; return np.interp(np.arange(N) / SR, xs, ys)

def rhodes(f, d=1.6):
    t = T(int(d * SR)); trem = 1 + .18 * np.sin(2 * np.pi * 4.2 * t)
    s = np.sin(2 * np.pi * f * t) + .25 * np.sin(2 * np.pi * 2 * f * t) + .18 * np.sin(2 * np.pi * 7.1 * f * t) * np.exp(-t / .05)
    return s * trem * np.minimum(1, t / .008) * np.exp(-t / .9) * np.minimum(1, (d - t) / .05)
def sub(f, d):
    t = T(int(d * SR)); return (np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)) * np.minimum(1, t / .01) * np.exp(-t / 1.2) * np.minimum(1, (d - t) / .04)
def kick():
    t = T(int(.4 * SR)); f = 48 + 85 * np.exp(-t / .03)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .16) + lp(noise(len(t)), 2000) * np.exp(-t / .004) * np.minimum(1, t / .0015) * .3
def snare():
    n = int(.35 * SR); t = T(n); body = bp(noise(n), 900, 5000) * np.exp(-t / .09) * .8 + np.sin(2 * np.pi * 200 * t) * np.exp(-t / .05) * .5
    out = body.copy(); d = int(.06 * SR); out[d:] += body[:-d] * .25; return lp(out, 6000)
def hat(op=False):
    n = int((.25 if op else .08) * SR); t = T(n); return hp(noise(n), 6500) * np.exp(-t / (.08 if op else .018)) * .5
# ---------- sfx ----------
fx = np.zeros(N)
def whoosh(d=.4):
    n = int(d * SR); t = T(n); x = noise(n); k = t / d
    return (bp(x, 300, 1400) * (1 - k) + bp(x, 1400, 6000) * k) * np.sin(np.pi * k ** .6) ** 2
def popfx(big=False):
    d = .14 if big else .09; t = T(int(d * SR)); f = (700 if big else 950) * np.exp(-t / .03) + 220
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / (.05 if big else .03))
def thump():
    t = T(int(.22 * SR)); f = 55 + 70 * np.exp(-t / .02)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .06) + lp(noise(len(t)), 900) * np.exp(-t / .01) * .4
def swish():
    n = int(.4 * SR); t = T(n); return bp(noise(n), 2500, 9500) * np.minimum(1, t / .025) * np.exp(-t / .12)
def bell(f, d=.6):
    t = T(int(d * SR))
    return (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / .08)) * np.exp(-t / .22)
def levelup():
    out = np.zeros(int(1.0 * SR))
    for i, m in enumerate([84, 88, 91, 96]): b = bell(mtof(m), .7); j = int(i * .06 * SR); out[j:j + len(b)] += b[:len(out) - j] * .5
    sh = hp(noise(len(out)), 7000) * np.exp(-T(len(out)) / .25) * .25; return out + sh
def ping():
    return bell(mtof(88), .4) * .6 + np.concatenate([np.zeros(int(.07 * SR)), bell(mtof(93), .4) * .5])[:int(.4 * SR)]
def spray(d=.55):
    n = int(d * SR); t = T(n); return hp(noise(n), 3000) * np.minimum(1, t / .03) * np.minimum(1, (d - t) / .1) * (1 + .3 * np.sin(2 * np.pi * 9 * t))
def ting():
    t = T(int(.8 * SR)); return (np.sin(2 * np.pi * 3520 * t) + .5 * np.sin(2 * np.pi * 5280 * t)) * np.exp(-t / .2)
def stab():
    t = T(int(1.2 * SR)); s = sum(np.sign(np.sin(2 * np.pi * mtof(m) * t)) for m in (33, 45, 52)) / 3
    return lp(s, 1200) * np.exp(-t / .35) + bp(noise(len(t)), 3000, 9000) * np.minimum(1, t / .4) * np.exp(-t / .5) * .25
def whistle(d=.5):
    t = T(int(d * SR)); f = 2900 + 120 * np.sign(np.sin(2 * np.pi * 28 * t))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .04) * .6
def beep(): t = T(int(.16 * SR)); return np.sign(np.sin(2 * np.pi * 1046 * t)) * np.minimum(1, (.16 - t) / .02) * .4
def riser(d):
    n = int(d * SR); t = T(n); k = t / d; x = noise(n); return (bp(x, 500, 2000) * (1 - k) + bp(x, 2000, 9000) * k) * k ** 2
def buzzer(d=.95):
    t = T(int(d * SR)); s = np.sign(np.sin(2 * np.pi * 233 * t)) + np.sign(np.sin(2 * np.pi * 236.5 * t))
    return lp(s, 2600) * np.minimum(1, t / .01) * np.minimum(1, (d - t) / .03) * .5
def boom():
    t = T(int(1.4 * SR)); f = 40 + 60 * np.exp(-t / .05)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .5) + hp(noise(len(t)), 4000) * np.exp(-t / .6) * .35
def heartbeat():
    out = np.zeros(int(.5 * SR))
    for dt, g in ((0, 1), (.19, .7)):
        t = T(int(.18 * SR)); s = np.sin(2 * np.pi * (48 + 25 * np.exp(-t / .02)) * t) * np.exp(-t / .05); i = int(dt * SR); out[i:i + len(s)] += s * g
    return out
def shutter():
    n = int(.12 * SR); t = T(n); return bp(noise(n), 1500, 8000) * (np.exp(-t / .006) + .6 * np.exp(-np.maximum(0, t - .05) / .006) * (t > .05))
def crowd(d, lo=300, hi=2600, wob=.25):
    n = int(d * SR); x = bp(noise(n), lo, hi); m = lp(rs.standard_normal(n), 3); return x * (1 + wob * m / (np.abs(m).max() + 1e-9))
def applause(d, dens=280):
    n = int(d * SR); out = np.zeros(n); cl = int(.012 * SR); ct = T(cl)
    for _ in range(int(d * dens)):
        i = rs.integers(0, n - cl); out[i:i + cl] += bp(noise(cl), rs.uniform(900, 1600), rs.uniform(3500, 6000)) * np.exp(-ct / .004) * rs.uniform(.3, 1)
    return out
def env(sig, pts):
    xs, ys = zip(*pts); return sig * np.interp(T(len(sig)), xs, ys)




ST = json.load(open('story.json')); _W = json.load(open('voice/warp.json'))
OUT = sys.argv[1] if len(sys.argv) > 1 else 'out/audio_final.wav'
def toOut(t): return float(np.interp(t, _W['S'], _W['O']))
DUR = round(_W['dur'] * 30) / 30; N = int(DUR * SR); END = ST['end']
def curve(points):
    xs, ys = zip(*points); xs = [toOut(x) for x in xs]; return np.interp(np.arange(N) / SR, xs, ys)
BPM = 112; beat = 60 / BPM; bar = 4 * beat
lead = np.zeros(N); bassb = np.zeros(N); drums = np.zeros(N)
prog = [(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [60, 64, 69]), (41, [60, 65, 69])]
motif = [0, 2, 4, 2, 7, 4, 2, 0, 4, 4, 7, 9, 7, 4, 2, 4]
scale = [60, 62, 64, 67, 69, 72, 74, 76, 79, 81]
def pulse(f, d, duty=.25):
    t = T(int(d * SR)); ph = (f * t) % 1; s = np.where(ph < duty, 1.0, -1.0)
    return lp(s, 3500) * np.exp(-t / (d * .9)) * np.minimum(1, t / .004) * np.minimum(1, (d - t) / .01)
def tri(f, d):
    t = T(int(d * SR)); ph = (f * t) % 1; s = 4 * np.abs(ph - .5) - 1
    return s * np.minimum(1, t / .004) * np.minimum(1, (d - t) / .01)
def cnoise(d, dec):
    n = int(d * SR); return hp(noise(n), 4000) * np.exp(-T(n) / dec) * np.minimum(1, T(n) / .002)   # 2 ms de ataque: sin picos al codificar en AAC
KS = kick()
for b in range(int(DUR / bar) + 1):
    t0 = b * bar; root, ch = prog[b % 4]
    for k in range(8): add(bassb, t0 + k * beat / 2, tri(mtof(root - 12 + (12 if k % 2 else 0)), beat / 2 * .9), .32)
    for k in range(16):
        if b % 2 == 0: m = scale[motif[k] // 1 % len(scale)] if k % 2 == 0 else ch[k % 3] + 12
        else: m = ch[(k // 2) % 3] + 12
        add(lead, t0 + k * beat / 4, pulse(mtof(m), beat / 4 * .95, .25 if b % 4 < 2 else .125), .06 if k % 4 == 0 else .045)
    for k in range(4):
        add(drums, t0 + k * beat, KS, .5)
        if k in (1, 3): add(drums, t0 + k * beat, cnoise(.15, .05) + np.pad(np.sin(2 * np.pi * 220 * T(int(.08 * SR))) * np.exp(-T(int(.08 * SR)) / .03), (0, int(.07 * SR))), .32)
        for h in range(2): add(drums, t0 + k * beat + h * beat / 2, cnoise(.05, .012), .18)

dl, dd = [(0, .9)], [(0, 1)]
for a, b in ST['dips']: dl += [(a - .2, .9), (a, .3), (b, .3), (b + .4, .9)]; dd += [(a - .2, 1), (a, .15), (b, .15), (b + .4, 1)]
dl += [(END - 1.2, .9), (END, 0)]; dd += [(END - 1.2, 1), (END, 0)]
music = lead * curve(dl) + drums * curve(dd) + bassb * curve([(0, 1), (END - 1.2, 1), (END, 0)])
def boing():
    t = T(int(.22 * SR)); f = 280 + 520 * (t / .22) ** .6
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .12) * .7
def tok():
    t = T(int(.08 * SR)); return np.sin(2 * np.pi * 820 * t) * np.exp(-t / .025) + hp(noise(len(t)), 3000) * np.exp(-t / .004) * .3
def blingc():
    out = np.zeros(int(.6 * SR))
    for f, dt in ((1568, 0), (2093, .07)): b = bell(f, .5); i = int(dt * SR); out[i:i + len(b)] += b[:len(out) - i] * .5
    return out
def womp():
    out = np.zeros(int(1.0 * SR))
    for i, f in enumerate((392, 370, 349, 330)):
        t = T(int(.22 * SR)); s = pulse(f * (1 - .03 * t / .22), .22, .5); j = int(i * .2 * SR); out[j:j + len(s)] += s[:len(out) - j]
    return out * .6
def tada():
    out = np.zeros(int(1.2 * SR))
    for i, m in enumerate((72, 76, 79, 84)): b = bell(mtof(m), .8); j = int(i * .08 * SR); out[j:j + len(b)] += b[:len(out) - j] * .45
    return out
def rain(d):
    n = int(d * SR); x = bp(noise(n), 800, 7000) * .35; drops = np.zeros(n)
    for _ in range(int(d * 60)): i = rs.integers(0, n - 400); drops[i:i + 400] += bp(noise(400), 2000, 8000) * np.exp(-T(400) / .003)
    return x + drops * .6
def chord_mystery():
    t = T(int(1.6 * SR)); s = sum(np.sin(2 * np.pi * mtof(m) * t) for m in (57, 60, 64, 67, 71)) / 5
    return s * np.minimum(1, t / .3) * np.exp(-np.maximum(0, t - .6) / .5)
def blip(): t = T(int(.12 * SR)); return pulse(1046, .06, .5)[:len(t)] if False else np.concatenate([pulse(1046, .06, .5), pulse(1568, .06, .5)])
def cashreg():
    out = np.zeros(int(.9 * SR)); ka = bp(noise(int(.05 * SR)), 1500, 6000) * np.exp(-T(int(.05 * SR)) / .01); out[:len(ka)] += ka * .6
    for f, dt in ((1975, .05), (2637, .1)): b = bell(f, .7); i = int(dt * SR); out[i:i + len(b)] += b[:len(out) - i] * .5
    return out

def irisin():
    d = .81; t = T(int(d * SR)); f = 300 + 900 * (t / d) ** 1.5
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) * .5 + hp(noise(len(t)), 5000) * np.sin(np.pi * t / d) * .15
def irisout():
    d = .72; t = T(int(d * SR)); f = 1100 - 800 * (t / d) ** .7
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) * .45
def thunder():
    n = int(1.6 * SR); t = T(n); return lp(noise(n), 180) * np.exp(-t / .6) * 3
def engine(d):
    n = int(d * SR); t = T(n); return lp(np.sign(np.sin(2 * np.pi * (55 + 6 * np.sin(2 * np.pi * 3 * t)) * t)), 400) * .5
def crash():
    t = T(int(.7 * SR)); f = 900 * np.exp(-t / .25) + 80
    return pulse(1, .7, .5)[:0] if False else np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-t / .5) * .35
def crunch():
    out = np.zeros(int(.5 * SR))
    for k in range(5): s = bp(noise(int(.06 * SR)), 1500, 7000) * np.exp(-T(int(.06 * SR)) / .015); i = int(k * .08 * SR); out[i:i + len(s)] += s * (1 - k * .12)
    return out

fx = np.zeros(N); FXBUF[0] = fx
def hop(t0, g=.35): add(fx, t0, boing(), g); add(fx, t0 + .5, tok(), g + .15)
def cricket(d):
    tt = np.arange(int(d * SR)) / SR; car = np.sin(2 * np.pi * 4300 * tt); am = (np.sin(2 * np.pi * 32 * tt) > .2) * (np.sin(2 * np.pi * 1.6 * tt) > .3)
    return car * am * .5
LIB = {
    'boom': boom, 'popbig': lambda: popfx(True), 'pop': popfx, 'tada': tada, 'whoosh': whoosh, 'thump': thump, 'womp': womp,
    'crash': lambda: crash()[:int(.25 * SR)], 'ting': ting, 'swish': swish, 'boing': boing, 'chord': chord_mystery, 'tok': tok,
    'cashreg': cashreg, 'crunch': crunch, 'levelup': levelup, 'bling': blingc, 'cricket2': lambda: cricket(1.6),
    'crowd': lambda: env(crowd(2.2), [(0, 0), (.3, 1), (1.8, 1), (2.2, 0)]), 'applause': lambda: env(applause(2.0, 300), [(0, 0), (.2, 1), (1.6, .8), (2.0, 0)]),
    'thunder': thunder, 'rain': lambda: env(rain(3.0), [(0, 0), (.4, 1), (2.6, 1), (3.0, 0)]),   # desde el Ep 5 (tormenta)
}
# señales automáticas del motor
for t0 in ST['hops']: hop(t0)
for a, b, c, d in ST['dives']:
    if a >= 0: add(fx, a, irisin(), .35)
    add(fx, c, irisout(), .32)
for t0, good in ST['deltas']:
    if good: add(fx, t0, cashreg(), .35); add(fx, t0 + .02, levelup(), .22); add(fx, t0, popfx(True), .35)
    else: add(fx, t0, cashreg(), .3); add(fx, t0 + .02, womp(), .2)
OPT = ST['opt']; E = OPT[-1]; nopt = len(OPT) - 1
for t0 in OPT[:-1]: add(fx, t0, popfx(True), .4); add(fx, t0 + .05, ting(), .1)
add(fx, E - .75, riser(.65), .22); add(fx, E + .1, popfx(True), .5); add(fx, E + .12, boom(), .3); add(fx, E + .15, tada(), .3)
for i in range(nopt): add(fx, E + .4 + i * .14, popfx(), .32)
et = ST['endT']
add(fx, et['tCom'], popfx(True), .3); add(fx, et['tFirst'], popfx(True), .3); add(fx, et['tFirst'] + .05, ting(), .12)
add(fx, et['tSub'], popfx(True), .35); add(fx, et['tSub'] + .9, tok(), .4); add(fx, et['tSub'] + .92, ting(), .2); add(fx, et['tSub'] + .95, levelup(), .2)
# efectos propios del capítulo
for t0, name, g in ST['sfx']: add(fx, t0, LIB[name](), g)

# ---------- narrador ----------
voice = np.zeros(N)
for b, t0 in _W['starts'].items():
    _sr, v = wavfile.read(f'voice/p{int(b):02d}.wav'); v = v.astype(np.float64) / 32768
    i = int(round(float(t0) * SR))
    if i < 0: v = v[-i:]; i = 0                 # (15 nov) el primer trozo puede empezar en −0,02 s (warp.py lo permite): se recorta
    j = min(N, i + len(v)); voice[i:j] += v[:j - i]
voice *= .84 / (np.abs(voice).max() + 1e-9)
env_v = np.abs(voice); k = int(.25 * SR)
env_v = np.convolve(env_v, np.ones(k) / k, mode='same'); env_v = np.minimum(1, env_v / (env_v.max() * .15 + 1e-9))
music = music * (1 - .68 * env_v)            # música unos −10 dB mientras habla el narrador
fx = fx * (1 - .35 * env_v)
mix = music * .8 + fx + voice
mix = np.tanh(mix * 1.1) / np.tanh(1.1)
mix = lp(mix, 16000, 4)                       # el AAC corta ahí de todos modos; quitarlo antes evita picos al codificar
fi, fo = int(.008 * SR), int(.03 * SR)        # sin arranque/corte en seco (un golpe en la muestra 0 hace que el AAC se pase de 0 dB)
mix[:fi] *= np.linspace(0, 1, fi); mix[-fo:] *= np.linspace(1, 0, fo)
# ---------- master: −14 LUFS (lo que usa YouTube) con limitador y techo de −1,5 dB de pico real ----------
from scipy.signal import resample_poly
from scipy.ndimage import maximum_filter1d, minimum_filter1d, uniform_filter1d
import os
CEIL = 10 ** (float(os.environ.get('CEIL_DB', -1.5)) / 20)   # CEIL_DB=-2.2 si el AAC del video final se pasa de −1 dB (Ep 4)
def limit(x, c):
    """limitador con anticipación: baja el volumen unos ms antes de cada pico y lo suelta suave"""
    g = np.minimum(1, c / (maximum_filter1d(np.abs(x), int(.006 * SR)) + 1e-9))
    g = uniform_filter1d(minimum_filter1d(g, int(.012 * SR)), int(.012 * SR))
    GR[0] = GR[0] * g
    return x * g
def truepeak(x): return np.abs(resample_poly(x, 4, 1)).max()
GR = [np.ones(len(mix))]
try:
    import pyloudnorm                         # pip install --break-system-packages pyloudnorm
    meter = pyloudnorm.Meter(SR)
    for _ in range(6):                        # sube/baja hasta −14 LUFS; el limitador se come los picos
        mix = limit(mix * 10 ** ((-14 - meter.integrated_loudness(np.stack([mix, mix], 1))) / 20), CEIL * .88)   # se mide en estéreo, como YouTube; .88 deja margen para los picos entre muestras
    gr = -20 * np.log10(GR[0].min()); print(f'limitador: máx {gr:.1f} dB · más de 3 dB el {100 * np.mean(GR[0] < 10 ** (-3 / 20)):.1f} % del tiempo')
except ImportError:
    print('(sin pyloudnorm: solo se ajusta el pico)')
mix *= min(1, CEIL / truepeak(mix))           # techo final −1,5 dBTP: el video no satura al decodificarlo
wavfile.write(OUT, SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16))
print('ok', OUT, f'{DUR:.2f}s')
