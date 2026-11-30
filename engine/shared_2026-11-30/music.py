"""Generates simple royalty-free background tracks (numpy only) into /home/claude/tts/music/. 100 s, mono, 44.1 kHz."""
import numpy as np, soundfile as sf, os
SR = 44100; D = 100; N = SR * D; t = np.arange(N) / SR
rng = np.random.default_rng(3)
hz = lambda n: 440 * 2 ** ((n - 69) / 12)
def lp(x, k):  # crude one-pole low-pass by moving average
    c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([np.zeros(k - 1), y])
def tone(f, dur, a=.01, r=.4, harm=(1, .4, .2)):
    n = int(dur * SR); tt = np.arange(n) / SR; y = sum(h * np.sin(2 * np.pi * f * (i + 1) * tt) for i, h in enumerate(harm))
    e = np.minimum(1, tt / a) * np.exp(-tt / r); return y * e
def put(buf, y, at):
    s = int(at * SR)
    if s < len(buf): e = min(len(buf), s + len(y)); buf[s:e] += y[:e - s]
def noise(n): return rng.standard_normal(n)
def norm(x, p=.5): return (x / (np.abs(x).max() + 1e-9) * p).astype(np.float32)
def pad(freqs, sw=10, lvl=1.0):
    y = np.zeros(N)
    for f in freqs:
        y += np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.003 * t) + .25 * np.sin(2 * np.pi * f * .997 * t)
    return y * (.6 + .4 * np.sin(2 * np.pi * t / sw)) * lvl / len(freqs)

def tension():  # A minor drone + heartbeat pulse + ticks + risers
    y = pad([hz(33), hz(40), hz(45), hz(48)], 8)
    bpm = 72; beat = 60 / bpm
    for b in np.arange(0, D, beat):
        put(y, tone(52, .45, .004, .12, (1, .5)) * .9, b); put(y, tone(48, .4, .004, .1, (1,)) * .5, b + .28)
    for b in np.arange(0, D, beat / 2): put(y, noise(int(.03 * SR)) * np.exp(-np.arange(int(.03 * SR)) / (SR * .006)) * .05, b)
    for s0 in np.arange(14, D - 6, 16):
        n = int(6 * SR); y[int(s0 * SR):int(s0 * SR) + n] += lp(noise(n), 40) * np.linspace(0, 1, n) ** 2 * 1.2
    return norm(y)
def mystery():  # sparse bells over a sus pad
    y = pad([hz(38), hz(45), hz(50), hz(57)], 12, .8)
    sc = [62, 65, 67, 69, 72, 74]
    for b in np.arange(1, D - 3, 1.35):
        if rng.random() < .75:
            n = rng.choice(sc); bell = tone(hz(n + 12), 2.6, .003, .7, (1, .5, .3, .12)); put(y, bell * .5, b); put(y, bell * .22, b + .42)
    return norm(y)
def dark_drive():  # four on the floor + bass line
    y = np.zeros(N); bpm = 104; beat = 60 / bpm; bass = [33, 33, 36, 31]
    for i, b in enumerate(np.arange(0, D, beat)):
        put(y, tone(58, .32, .002, .08, (1, .6)) * 1.0, b)
        for j in range(2):
            f = hz(bass[(i // 2) % 4]); n = int(beat / 2 * SR); tt = np.arange(n) / SR
            saw = 2 * ((f * tt) % 1) - 1; put(y, lp(saw, 14) * np.exp(-tt * 5) * .6, b + j * beat / 2)
        put(y, noise(int(.05 * SR)) * np.exp(-np.arange(int(.05 * SR)) / (SR * .01)) * .1, b + beat / 2)
    y += pad([hz(45), hz(52)], 16, .35)
    return norm(y)
def emotional():  # slow chords
    y = np.zeros(N); ch = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
    for i, b in enumerate(np.arange(0, D, 4)):
        for n in ch[i % 4]: put(y, tone(hz(n), 5.5, .08, 2.2, (1, .35, .12)) * .5, b)
        put(y, tone(hz(ch[i % 4][0] - 12), 5.5, .05, 3, (1, .3)) * .6, b)
    return norm(y)

if __name__ == '__main__':
    os.makedirs('/home/claude/tts/music', exist_ok=True)
    for name, f in (('tension', tension), ('mystery', mystery), ('dark_drive', dark_drive), ('emotional', emotional)):
        sf.write(f'/home/claude/tts/music/{name}.wav', f(), SR); print('wrote', name)
