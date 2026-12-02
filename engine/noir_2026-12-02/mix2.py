"""Stereo mix v2. usage: python3 mix2.py timeline.json voice.wav cues.json out.wav
cues: ["score", [[shot, t, intensity], ...], bpm] | ["bed", shotA, shotB, kind, lvl] | ["autocuts", lvl]
      | [shot, t, name, {kwargs, pan:-1..1, wet:0..1}]"""
import json, sys, numpy as np, soundfile as sf
import sfx2 as S
from scipy.signal import fftconvolve
SR = S.SR

def main(tl_p, voice_p, cues_p, out):
    TL = json.load(open(tl_p)); cues = json.load(open(cues_p)); shots = TL['shots']; starts = [s['start'] for s in shots]
    v, vsr = sf.read(voice_p, dtype='float32')
    if v.ndim > 1: v = v.mean(1)
    v = np.interp(np.arange(0, len(v), vsr / SR), np.arange(len(v)), v)
    v = S.hp(v, 75); total = len(v) + int(.2 * SR)
    v = np.pad(v, (0, total - len(v)))
    # gentle leveler on voice
    win = int(.03 * SR); rms = np.sqrt(np.convolve(v ** 2, np.ones(win) / win, 'same')) + 1e-4
    g = np.clip(.12 / rms, .6, 2.2); g = np.convolve(g, np.ones(win * 6) / (win * 6), 'same'); v = v * g
    v = S.norm(v, .9)
    IR_room, IR_hall = S.ir(.9, 5000, 1), S.ir(2.2, 3500, 2)
    sfx = np.zeros((total, 2)); bed = np.zeros((total, 2)); mus = np.zeros((total, 2))
    def put(arr, y, at, pan=0., wet=.25, hall=False):
        y = S.reverb(y, IR_hall if hall else IR_room, wet) if wet > 0 else np.stack([y, y], 1)
        l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
        y = y * np.array([l, r]) * np.sqrt(2)
        s = int(at * SR); e = min(total, s + len(y))
        if 0 <= s < total: arr[s:e] += y[:e - s]
    rng = np.random.default_rng(5)
    for c in cues:
        if c[0] == 'score':
            plan = [(starts[a] + t, lvl) for a, t, lvl in c[1]] + [(0, c[1][0][2]), (total / SR, c[1][-1][2])]
            m = S.score(total / SR, plan, c[2] if len(c) > 2 else 104)
            m = S.reverb(m, IR_hall, .25)[:total]; mus[:len(m)] += m
        elif c[0] == 'bed':
            _, a, b, kind, lvl = c; t0 = starts[a]; t1 = starts[b] + shots[b]['dur']
            put(bed, S.BEDS[kind](t1 - t0, lvl), t0, 0, .2)
        elif c[0] == 'autocuts':
            k = 0
            for s in shots:
                for j, ct in enumerate(s['cuts']):
                    if s['start'] + ct < .3: continue
                    put(sfx, S.swish(c[1] * rng.uniform(.7, 1), rng.uniform(.25, .4)), s['start'] + ct - .12, (-1) ** k * .6, .15); k += 1
        else:
            shot, t, name = c[:3]; kw = dict(c[3]) if len(c) > 3 else {}
            pan = kw.pop('pan', rng.uniform(-.35, .35)); wet = kw.pop('wet', .3); hall = kw.pop('hall', False)
            put(sfx, S.SOUNDS[name](**kw), starts[shot] + t, pan, wet, hall)
    db = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-12)
    def act_rms(x):  # RMS over the active (non-silent) part
        m = np.abs(x).max(1) if x.ndim > 1 else np.abs(x); a = x[m > m.max() * .02] if m.max() > 0 else x
        return np.sqrt((a ** 2).mean()) + 1e-12
    vv = S.reverb(v, IR_room, .06)[:total]
    vv *= 10 ** (-18 / 20) / act_rms(vv)
    if np.abs(mus).max() > 0: mus *= 10 ** (-27 / 20) / act_rms(mus)
    if np.abs(bed).max() > 0: bed *= 10 ** (-36 / 20) / act_rms(bed)
    if np.abs(sfx).max() > 0: sfx *= .5 / np.percentile(np.abs(sfx), 99.95)
    env = np.sqrt(np.convolve(vv[:, 0] ** 2, np.ones(win * 3) / (win * 3), 'same')); env = np.clip(env / (env.max() * .3 + 1e-9), 0, 1)
    env = np.convolve(env, np.ones(int(.25 * SR)) / int(.25 * SR), 'same')
    duckM = (1 - .5 * env)[:, None]; duckS = (1 - .3 * env)[:, None]
    mix = vv + sfx * duckS + bed * duckM + mus * duckM
    pk = np.abs(mix).max(); mix = np.tanh(mix * 1.3) / np.tanh(1.3) if pk > .9 else mix
    mix = mix / max(1e-9, np.abs(mix).max()) * .97
    sf.write(out, mix.astype(np.float32), SR)
    print('mix', round(total / SR, 1), 's  total', round(db(mix), 1), 'dB | stems: voice', round(db(vv), 1), ' sfx', round(db(sfx * duckS), 1), ' music', round(db(mus * duckM), 1), ' bed', round(db(bed * duckM), 1))
if __name__ == '__main__': main(*sys.argv[1:5])
