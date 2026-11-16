"""motor/fa.py — alineación forzada palabra por palabra con pocketsphinx (el modelo viene dentro del paquete,
no hace falta internet). En inglés usa el diccionario CMU; en español convierte cada palabra a fonemas con
reglas (la ortografía española es casi fonética) y las aproxima a los fonemas del modelo inglés.
Uso: words = align_words('voice/mako.wav', ['palabra', ...], lang) → [(palabra, inicio, fin)] en segundos.
Instalar una vez:  pip install --break-system-packages pocketsphinx
"""
import os, re, subprocess, tempfile, unicodedata

def norm(w):
    w = w.lower().replace('’', "'")
    return re.sub(r"[^a-záéíóúüñ0-9']", '', w).strip("'")

V_ES = {'a': 'AA', 'á': 'AA', 'e': 'EH', 'é': 'EH', 'i': 'IY', 'í': 'IY', 'o': 'OW', 'ó': 'OW', 'u': 'UW', 'ú': 'UW', 'ü': 'W'}
def g2p_es(w):
    w = w.replace('ch', 'Ç').replace('ll', 'Y').replace('rr', 'R').replace('qu', 'k').replace('gue', 'Ge').replace('gui', 'Gi').replace('güe', 'GWe').replace('güi', 'GWi')
    out = []
    for i, c in enumerate(w):
        nx = w[i + 1] if i + 1 < len(w) else ''
        if c in 'aáeéiíoóuú':
            if c in 'iu' and (nx in 'aáeéoó') and nx: out.append('Y' if c == 'i' else 'W')
            else: out.append(V_ES[c])
        elif c == 'ü': out.append('W')
        elif c == 'Ç': out.append('CH')
        elif c == 'Y': out.append('Y')
        elif c == 'R': out.append('R')
        elif c == 'G': out.append('G')
        elif c == 'W': out.append('W')
        elif c == 'c': out.append('S' if nx in 'eéií' else 'K')
        elif c == 'g': out.append('HH' if nx in 'eéií' else 'G')
        elif c == 'h': continue
        elif c == 'j': out.append('HH')
        elif c == 'ñ': out += ['N', 'Y']
        elif c == 'v': out.append('B')
        elif c == 'x': out += ['K', 'S']
        elif c == 'z': out.append('S')
        elif c == 'y': out.append('IY' if not nx or nx not in 'aáeéiíoóuú' else 'Y')
        elif c == 'q': out.append('K')
        elif c in 'bdfklmnprstw': out.append({'b': 'B', 'd': 'D', 'f': 'F', 'k': 'K', 'l': 'L', 'm': 'M', 'n': 'N', 'p': 'P', 'r': 'R', 's': 'S', 't': 'T', 'w': 'W'}[c])
    return ' '.join(out) or 'AH'

L_EN = {'a': 'AE', 'b': 'B', 'c': 'K', 'd': 'D', 'e': 'EH', 'f': 'F', 'g': 'G', 'h': 'HH', 'i': 'IH', 'j': 'JH', 'k': 'K', 'l': 'L', 'm': 'M', 'n': 'N', 'o': 'AA',
        'p': 'P', 'q': 'K', 'r': 'R', 's': 'S', 't': 'T', 'u': 'AH', 'v': 'V', 'w': 'W', 'x': 'K S', 'y': 'Y', 'z': 'Z'}
def g2p_en(w): return ' '.join(L_EN[c] for c in w if c in L_EN) or 'AH'

def align_words(wav, words, lang):
    from pocketsphinx import Decoder
    tmp = tempfile.mktemp(suffix='.raw')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-ac', '1', '-ar', '16000', '-f', 's16le', tmp], check=True)
    raw = open(tmp, 'rb').read(); os.remove(tmp)
    d = Decoder(lm=None, loglevel='FATAL', beam=1e-80, wbeam=1e-60, pbeam=1e-80)
    toks = []
    for i, w in enumerate(words):
        n = norm(w) or 'ah'
        if lang == 'es' or d.lookup_word(n) is None:
            key = f'w{i}x' if lang == 'es' else n
            if d.lookup_word(key) is None: d.add_word(key, g2p_es(n) if lang == 'es' else g2p_en(n), False)
            toks.append(key)
        else: toks.append(n)
    d.set_align_text(' '.join(toks))
    d.start_utt(); d.process_raw(raw, full_utt=True); d.end_utt()
    segs = [(s.word, s.start_frame / 100, (s.end_frame + 1) / 100) for s in d.seg()]
    out, k = [], 0
    for wd, a, b in segs:
        base = re.sub(r'\(\d+\)$', '', wd)
        if k < len(toks) and base == toks[k]: out.append((words[k], a, b)); k += 1
    miss = len(words) - k
    if 0 < miss <= 3 and k > 0:
        # (15 nov) A veces el decodificador no encuentra las últimas 1–3 palabras de la toma aunque se oyen (Cap 9: "tu letra").
        # Se reparten, junto con la última palabra encontrada, hasta donde termina la voz (último tramo a menos de −35 dB del pico).
        import numpy as np
        x = np.frombuffer(raw, np.int16).astype(np.float64); fr = 160
        e = np.sqrt(np.convolve(x * x, np.ones(fr) / fr, 'valid')[::fr]); pk = e.max()
        t_end = (np.nonzero(e > pk * 10 ** (-35 / 20))[0][-1] + 1) * fr / 16000
        w0, a0, _ = out.pop(); rest = [w0] + list(words[k:]); lens = [max(1, len(norm(w))) for w in rest]
        t_end = max(t_end, a0 + .15 * len(rest)); acc = 0
        for w, L in zip(rest, lens):
            a = a0 + (t_end - a0) * acc / sum(lens); acc += L; out.append((w, a, a0 + (t_end - a0) * acc / sum(lens)))
        print(f'(fa) las últimas {miss} palabras se repartieron hasta el final de la voz ({t_end:.2f} s)')
        k = len(words)
    if k != len(words): raise RuntimeError(f'alineación incompleta: {k}/{len(words)} palabras')
    return out
