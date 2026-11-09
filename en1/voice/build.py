import numpy as np, json
from scipy.io import wavfile
sr, r = wavfile.read('mako.wav'); r = r.astype(np.float64) / 32768
hop = int(.01 * sr)
env = np.array([np.sqrt(np.mean(r[i*hop:(i+1)*hop]**2)) for i in range(len(r)//hop)])
db = 20*np.log10(env+1e-9); voiced = db > db.max() - 32
# speech runs (merge gaps < .12 s)
SEG = []; i = 0
while i < len(voiced):
    if voiced[i]:
        j = i
        while j < len(voiced) and voiced[j]: j += 1
        if SEG and i*.01 - SEG[-1][1] < .12: SEG[-1][1] = j*.01
        else: SEG.append([i*.01, j*.01])
        i = j
    else: i += 1
SEG = [s for s in SEG if s[1]-s[0] > .05]
# blocks: caption chunks (text, start, end) in the voice timeline; '|' splits a chunk across its speech runs
CH = {
 1: [('Can the comments turn $100~18 into one MILLION?', 0.25, 3.56)],
 2: [('This pink pawn is you,', 4.03, 5.57), ('and every single move is voted by the comments.', 5.57, 7.77)],
 3: [('The majority rules,', 8.09, 9.16)],
 4: [("even if it's a terrible idea.", 9.35, 11.10)],
 5: [('You start with $100.~16', 11.52, 12.80)],
 6: [("That's it.", 12.95, 13.25), ("That's all you've got.", 13.41, 14.32)],
 7: [('First move!', 14.77, 15.20)],
 8: [('Path A: | a lemonade stand.', 15.50, 17.03), ('Safe, | but slow.', 17.34, 18.23)],
 9: [('Path B: | spend it all on a broken phone,', 18.60, 21.16), ('fix it, | and | flip it for $300,~22', 21.28, 23.54), ('if you can fix it.', 24.04, 24.91)],
 10: [('Path C: | buy candy in bulk and resell it for double,', 25.31, 28.62), ("if you don't eat it first.", 28.97, 30.05)],
 11: [('A, | B, or C?', 30.47, 31.68)],
 12: [('Comment your letter.', 31.92, 32.61)],
 13: [('The first voters show up in episode 2.~4', 32.90, 34.73)],
 14: [("Subscribe so you don't miss your next move.", 34.97, 36.69)],
}
MAXGAP, PRE, POST = .45, .05, .12
def word_times(text, s, e):
    pieces = [p.split() for p in text.split('|')]
    subs = [(max(s, a), min(e, c)) for a, c in SEG if c > s and a < e and min(e, c) - max(s, a) > .05] or [(s, e)]
    if len(pieces) > 1 and len(pieces) == len(subs): groups = list(zip(pieces, subs))
    else: groups = [(sum(pieces, []), None)]
    wt = []
    for words, sub in groups:
        rng = [sub] if sub else subs
        lens = np.array([int(w.split('~')[1]) + 1 if '~' in w else len(w) + 1 for w in words], float); frac = np.concatenate([[0], np.cumsum(lens)[:-1]]) / lens.sum()
        tot = sum(c - a for a, c in rng)
        for f in frac:
            acc = f * tot
            for a, c in rng:
                if acc <= (c - a) + 1e-9: wt.append(a + acc); break
                acc -= (c - a)
    return ' '.join(w.split('~')[0] for w in sum(pieces, [])), wt
out = {}
for b, chunks in CH.items():
    a0, a1 = chunks[0][1] - PRE, chunks[-1][2] + POST
    i0, i1 = int(max(0, a0) * sr), int(min(len(r) / sr, a1) * sr)
    x = r[i0:i1].copy()
    vm = voiced[i0 // hop: i1 // hop].astype(float); vm = np.convolve(vm, np.ones(9) / 9, mode='same') > 0.01
    keep = np.ones(len(x), bool); k = 0
    while k < len(vm):
        if not vm[k]:
            j = k
            while j < len(vm) and not vm[j]: j += 1
            if 0 < k and j < len(vm) and (j - k) * .01 > MAXGAP:
                keep[int((k * .01 + MAXGAP / 2) * sr):int((j * .01 - MAXGAP / 2) * sr)] = False
            k = j
        else: k += 1
    cum = np.cumsum(keep) / sr
    tmap = lambda t: float(cum[min(len(cum) - 1, max(0, int((t - a0) * sr)))])
    y = x[keep]; fade = int(.01 * sr); y[:fade] *= np.linspace(0, 1, fade); y[-fade:] *= np.linspace(1, 0, fade)
    wavfile.write(f'p{b:02d}.wav', sr, (np.clip(y, -1, 1) * 32767).astype(np.int16))
    caps = []
    for text, s, e in chunks:
        t, wt = word_times(text, s, e)
        caps.append({'text': t, 't0': tmap(s), 't1': tmap(e), 'wt': [tmap(w) for w in wt]})
    out[b] = {'dur': len(y) / sr, 'caps': caps}
    print(b, f'{(a1 - a0):.2f}s -> {len(y) / sr:.2f}s', [c['text'] for c in caps])
json.dump(out, open('voice.json', 'w'), ensure_ascii=False, indent=1)
print('peak', np.abs(r).max())
