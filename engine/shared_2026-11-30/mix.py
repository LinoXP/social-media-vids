"""usage: python3 mix.py timeline.json voice.wav cues.json out.wav
cues: ["music", name, level] | ["drop", shotIdx, t0, t1] (music drops out) | ["bed", shotA, shotB, kind, lvl] | [shotIdx, t, soundName, {kwargs}]"""
import json, sys, numpy as np, soundfile as sf
import sfx
from sfx import SR, band_noise, env

def zap(lvl=.4):
    n = int(.5 * SR); t = np.arange(n) / SR
    return (np.sign(np.sin(2 * np.pi * 120 * t)) * band_noise(.5, 800, 6000) * np.exp(-t * 7)) * lvl
def static(lvl=.3, dur=1.2):
    n = int(dur * SR); return band_noise(dur, 1500, 9000) * env(n, .02, .3) * lvl
def crack(lvl=.7):
    n = int(.8 * SR); t = np.arange(n) / SR
    return (band_noise(.8, 200, 4000) * np.exp(-t * 9) * (1 + 2 * (np.random.default_rng(2).random(n) > .999)) + .5 * np.sin(2 * np.pi * 60 * np.exp(-t * 3) * t) * np.exp(-t * 4)) * lvl
def riser(dur=2.0, lvl=.5):
    n = int(dur * SR); return band_noise(dur, 300, 7000) * np.linspace(0, 1, n) ** 2 * lvl
sfx.SOUNDS.update(zap=zap, static=static, crack=crack, riser=riser)
def gate(total, wins):
    g = np.ones(total); r = int(.15 * SR)
    for a, b in wins:
        a, b = int(a * SR), int(b * SR); g[a:b] = .08
        g[max(0, a - r):a] = np.linspace(1, .08, a - max(0, a - r)); g[b:b + r] = np.linspace(.08, 1, len(g[b:b + r]))
    return g
def main(tl_p, voice_p, cues_p, out):
    TL = json.load(open(tl_p)); cues = json.load(open(cues_p)); starts = [s['start'] for s in TL['shots']]
    v, vsr = sf.read(voice_p, dtype='float32')
    v = np.interp(np.arange(0, len(v), vsr / SR), np.arange(len(v)), v).astype(np.float32); total = len(v)
    bed = np.zeros(total); music = np.zeros(total); drops = []
    def add(arr, y, at):
        s = int(at * SR); e = min(total, s + len(y))
        if 0 <= s < total: arr[s:e] += y[:e - s]
    for c in cues:
        if c[0] == 'music':
            m, _ = sf.read(f'/home/claude/tts/music/{c[1]}.wav', dtype='float32'); m = np.tile(m, int(np.ceil(total / len(m))))[:total]
            m = m * np.minimum(1, np.arange(total) / (SR * .6)) * np.minimum(1, (total - np.arange(total)) / (SR * .8)); music += m * (c[2] if len(c) > 2 else .3)
        elif c[0] == 'drop': drops.append((starts[c[1]] + c[2], starts[c[1]] + c[3]))
        elif c[0] == 'bed':
            _, a, b, kind, lvl = c; t0 = starts[a]; t1 = starts[b] + TL['shots'][b]['dur']; add(bed, {'drone': sfx.drone, 'hum': sfx.hum, 'wind': sfx.windroar}[kind](t1 - t0, lvl), t0)
        else:
            shot, t, name = c[:3]; kw = c[3] if len(c) > 3 else {}; add(bed, sfx.SOUNDS[name](**kw), starts[shot] + t)
    music *= gate(total, drops)
    win = int(.05 * SR); ve = np.convolve(np.abs(v), np.ones(win) / win, 'same'); duck = 1 - .5 * np.clip(ve / (ve.max() * .25 + 1e-9), 0, 1)
    duck = np.convolve(duck, np.ones(win * 4) / (win * 4), 'same')
    mix = v + bed * duck * .55 + music * duck * .55
    mix /= max(1.0, np.abs(mix).max() / .95); sf.write(out, mix.astype(np.float32), SR)
    print('mix', round(total / SR, 1), 's, peak', round(float(np.abs(mix).max()), 2))
if __name__ == '__main__': main(*sys.argv[1:5])
