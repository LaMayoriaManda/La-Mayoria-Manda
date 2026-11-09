import json, numpy as np
V = json.load(open('voice_dan/voice.json'))
DIVES = [[6.8, 7.25, 13.8, 14.2], [14.8, 15.25, 18.0, 18.4], [20.6, 21.05, 24.0, 24.4], [25.0, 25.45, 28.8, 29.2], [29.8, 30.25, 33.0, 33.4], [37.0, 37.45, 40.4, 40.8], [41.0, 41.45, 44.4, 44.8], [45.0, 45.45, 48.4, 48.8], [49.0, 49.45, 52.4, 52.8]]
TR = sorted([(d[0], d[1]) for d in DIVES] + [(d[2], d[3]) for d in DIVES]); TF = 1.8
WIN = {1: (0.2, 6.1), 2: (7.4, 13.7), 3: (15.3, 17.9), 4: (18.9, 23.9), 5: (25.5, 28.7), 6: (30.3, 32.9), 7: (34.0, 36.8), 8: (37.2, 40.3), 9: (41.2, 44.3), 10: (45.2, 48.3), 11: (49.2, 52.3), 12: (53.0, 58.0)}
END = 59.5
def tr_overlap(a, b): return sum(max(0, min(b, y) - max(a, x)) for x, y in TR)
# factor per window (applied outside transitions)
WF = {}
for b, (s, e) in WIN.items():
    tl = tr_overlap(s, e); L = (e - s - tl) + tl * TF; need = V[str(b)]['dur'] + .12
    WF[b] = 1 + max(0, need - L) / (e - s - tl)
    print(b, f"window {L:.2f}s  voice {V[str(b)]['dur']:.2f}s  factor {WF[b]:.3f}")
# integrate factor over elementary intervals
pts = sorted(set([0, END] + [x for ab in TR for x in ab] + [x for se in WIN.values() for x in se]))
S, O = [0.0], [0.0]
for a, b in zip(pts[:-1], pts[1:]):
    m = (a + b) / 2
    f = TF if any(x <= m < y for x, y in TR) else next((WF[k] for k, (s, e) in WIN.items() if s <= m < e), 1.0)
    S.append(b); O.append(O[-1] + (b - a) * f)
toOut = lambda t: float(np.interp(t, S, O))
caps = []
starts = {}
for b in range(1, 13):
    t0 = toOut(WIN[b][0]); starts[b] = t0
    for c in V[str(b)]['caps']:
        caps.append({'text': c['text'], 't0': t0 + c['t0'], 't1': t0 + c['t1'], 'wt': [t0 + w for w in c['wt']] if c['wt'] else None})
json.dump({'S': S, 'O': O, 'caps': caps, 'starts': starts, 'dur': O[-1]}, open('voice_dan/warp.json', 'w'), ensure_ascii=False)
print('total', round(O[-1], 2), 's')
