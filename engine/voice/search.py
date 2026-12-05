import numpy as np, soundfile as sf, itertools, json
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly
from vfeat import *
k = Kokoro('/home/claude/tts/model.onnx', '/home/claude/tts/voices.bin')
ref = feats(load('ref.wav')); print('REF f0 %.0f range %.1f st' % (ref['f0'], ref['range_st']))
TXT = ("The late nineteen forties. A secret Soviet test. Five prisoners are promised freedom if they stay awake thirty days. "
       "They're sealed in with a gas that keeps them awake. Day five. They stop talking. Day nine. One screams for three hours until his voice gives out. "
       "Nobody breathes like that for three days. We're opening it.")
V = ['am_adam', 'am_fenrir', 'am_puck', 'am_liam', 'am_michael', 'am_echo', 'am_onyx', 'am_eric']
sty = {v: k.get_voice_style(v) for v in V}
def synth(style, sp=1.06):
    a, sr = k.create(TXT, voice=style, speed=sp, lang='en-us'); return resample_poly(a, SR, sr)
res = []
for v in V:
    f = feats(synth(sty[v])); res.append((dist(ref, f), v, f['f0'], f['range_st'])); print('%-10s d=%.2f f0=%.0f range=%.1f' % (v, *res[-1][:1], f['f0'], f['range_st']))
top = [r[1] for r in sorted(res)[:5]]
best = sorted(res)[0]
for a, b in itertools.combinations(top, 2):
    for w in (.3, .5, .7):
        f = feats(synth(sty[a] * w + sty[b] * (1 - w))); d = dist(ref, f)
        print('%s*%.1f+%s  d=%.2f f0=%.0f range=%.1f' % (a, w, b, d, f['f0'], f['range_st']))
        if d < best[0]: best = (d, f'{a}*{w}+{b}', f['f0'], f['range_st'])
print('BEST', best)
json.dump(dict(best=best[1], ref_f0=ref['f0'], ref_range=ref['range_st']), open('best.json', 'w'))
