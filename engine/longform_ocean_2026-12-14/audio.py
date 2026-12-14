"""Music + sound effects for the ocean video, mixed under voice.wav -> mix.wav (44.1 kHz stereo). numpy only, royalty-free."""
import numpy as np, soundfile as sf, math
from scipy.signal import resample_poly, butter, sosfilt
import render as R

SR = 44100; N = int(R.TOTAL * SR) + SR; t = np.arange(N) / SR
rng = np.random.default_rng(5)
hz = lambda n: 440 * 2 ** ((n - 69) / 12)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def put(buf, y, at):
    s = int(at * SR)
    if 0 <= s < len(buf): e = min(len(buf), s + len(y)); buf[s:e] += y[:e - s]
def env(n, a, r): tt = np.arange(n) / SR; return np.minimum(1, tt / max(a, 1e-4)) * np.exp(-tt / r)

dep = np.array([R.depth(x) for x in np.arange(0, R.TOTAL + 1, .1)]); dep = np.interp(t, np.arange(len(dep)) * .1, dep)
deep = np.clip(np.log10(1 + dep) / np.log10(11000), 0, 1)  # 0 surface .. 1 bottom

# ---- music: bright pad (fades with depth) + deep drone (grows) ----
chords = [[57, 64, 69, 72], [53, 60, 65, 69], [55, 62, 67, 71], [52, 59, 64, 67]]
bright = np.zeros(N); ln = 8.0
for k, s0 in enumerate(np.arange(0, R.TOTAL, ln)):
    n = int((ln + 3) * SR); tt = np.arange(n) / SR; e = np.minimum(1, tt / 2.5) * np.minimum(1, np.maximum(0, (ln + 3 - tt) / 3))
    y = sum(np.sin(2 * np.pi * hz(m) * tt) + .3 * np.sin(2 * np.pi * hz(m) * 2.002 * tt) for m in chords[k % 4]) * e / 4
    put(bright, y, s0)
for b in np.arange(1, R.TOTAL, 1.6):  # sparse bells
    if rng.random() < .55:
        m = rng.choice([69, 72, 74, 76, 79, 81]); n = int(3 * SR); tt = np.arange(n) / SR
        put(bright, (np.sin(2 * np.pi * hz(m) * tt) + .3 * np.sin(2 * np.pi * hz(m) * 3 * tt)) * env(n, .005, .9) * .35, b)
drone = np.zeros(N)
for f, a in ((hz(33), 1), (hz(40), .6), (hz(45), .4), (hz(28), .7)):
    drone += a * np.sin(2 * np.pi * f * t + np.sin(2 * np.pi * .05 * t) * 2)
drone += lp(rng.standard_normal(N), 180) * 3
drone *= .55 + .45 * np.sin(2 * np.pi * t / 11) ** 2
pulse = np.zeros(N)
for b in np.arange(0, R.TOTAL, 60 / 54):
    n = int(.6 * SR); tt = np.arange(n) / SR; put(pulse, np.sin(2 * np.pi * 46 * tt) * env(n, .01, .18), b)
music = lp(bright, 3000) * (1 - deep) ** 1.3 * .55 + drone / np.abs(drone).max() * (.25 + .6 * deep) + pulse * .35 * np.clip((deep - .55) / .3, 0, 1)
# dip at the Everest reveal, swell at the end
music *= 1 - .6 * np.clip(1 - np.abs(t - (R.T[R.ti('everest')] + 1)) / 2.5, 0, 1)
music *= 1 + .35 * np.clip((t - R.T[R.ti('zoomout')]) / 4, 0, 1)
music = music / np.abs(music).max()

# ---- sound effects ----
fx = np.zeros(N)
def noise(sec): return rng.standard_normal(int(sec * SR))
# surface waves until the dive
w = lp(noise(R.T_DIVE + 3), 900) * (.6 + .4 * np.sin(2 * np.pi * np.arange(int((R.T_DIVE + 3) * SR)) / SR / 4.5)) * .22
w *= np.clip((R.T_DIVE + 3 - np.arange(len(w)) / SR) / 2.5, 0, 1); put(fx, w, 0)
# splash + bubbles
sp = lp(noise(2.5), 2500) * env(int(2.5 * SR), .01, .5) * 1.1; put(fx, sp, R.T_DIVE - .25)
def bubble_burst(at, n=25, dur=3.0, vol=.25):
    for k in range(n):
        f = rng.uniform(400, 1400); m = int(.07 * SR); tt = np.arange(m) / SR
        y = np.sin(2 * np.pi * (f * tt + f * 3 * tt * tt)) * env(m, .002, .02); put(fx, y * vol, at + rng.uniform(0, dur))
bubble_burst(R.T_DIVE, 45, 4, .3)
for tag in ('diver40', 'gabr'): bubble_burst(R.T[R.ti(tag)] + 1, 18, 5, .15)
# card whooshes
for tag, *_ in R.CARDS:
    n = int(2.2 * SR); y = bp(noise(2.2), 200, 1800) * np.sin(np.linspace(0, np.pi, n)) ** 2 * .35; put(fx, y, R.T[R.ti(tag)] - .6)
# lights on: clunk + hum
n = int(.4 * SR); put(fx, lp(noise(.4), 400) * env(n, .002, .06) * 1.2, R.LIGHTS_ON)
n = int(1.2 * SR); tt = np.arange(n) / SR; put(fx, np.sin(2 * np.pi * 120 * tt) * np.minimum(1, tt / .2) * np.exp(-tt / .6) * .12, R.LIGHTS_ON + .05)
# sonar pings in the dark
for b in np.arange(R.T[R.ti('card_midnight')] + 6, R.T_LAND, 19):
    n = int(2.5 * SR); tt = np.arange(n) / SR; p = np.sin(2 * np.pi * 1180 * tt) * env(n, .003, .35) * .16
    put(fx, p, b); put(fx, p * .35, b + .55); put(fx, p * .12, b + 1.1)
# hull creaks in the hadal zone
for b in np.arange(R.T[R.ti('card_hadal')] + 4, R.T_LAND, 13):
    n = int(1.4 * SR); tt = np.arange(n) / SR; f = 70 + 40 * tt
    y = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.sin(np.pi * tt / 1.4) ** 2; put(fx, lp(y, 700) * .12, b + rng.uniform(0, 3))
# camera flash click, window crack, landing thud
n = int(.25 * SR); put(fx, hp(noise(.25), 2000) * env(n, .001, .02) * .8, R.T_FLASH)
n = int(1.2 * SR); put(fx, hp(noise(1.2), 1500) * env(n, .001, .05) * 1.4 + lp(noise(1.2), 150) * env(n, .002, .3) * 2.0, R.T_CRACK)
n = int(2 * SR); put(fx, lp(noise(2), 120) * env(n, .01, .4) * 2.2, R.T_LAND - .3)

# ---- mix ----
v, vsr = sf.read('voice.wav'); v = resample_poly(v, SR, vsr) if vsr != SR else v
voice = np.zeros(N); voice[:min(N, len(v))] = v[:N]
ve = lp(np.abs(voice), 4) ; ve = ve / (ve.max() + 1e-9)
duck = 1 - .45 * np.clip(ve * 6, 0, 1)
bed = music * .16 * duck + fx * .5
out = voice * .92 + bed
fo = np.clip((R.TOTAL - t) / 1.5, 0, 1); out *= fo
out = out / max(1, np.abs(out).max() / .97)
st = np.stack([out, out], 1)
sf.write('mix.wav', st.astype(np.float32), SR)
print('mix', round(N / SR, 1), 's')

# ---- loudness: bring speech up to ~ -16 dBFS RMS with a simple look-ahead peak limiter ----
from scipy.ndimage import minimum_filter1d, uniform_filter1d
x = out * (10 ** ((-16 - 20 * np.log10(np.sqrt((voice ** 2)[voice != 0].mean()) * .92 + 1e-9)) / 20))
thr = .89; g = np.minimum(1, thr / (np.abs(x) + 1e-9))
g = minimum_filter1d(g, int(.005 * SR)); g = uniform_filter1d(g, int(.005 * SR)); g = np.minimum(g, minimum_filter1d(g, int(.005 * SR)))
x = np.clip(x * g, -.97, .97)
sf.write('mix.wav', np.stack([x, x], 1).astype(np.float32), SR)
print('final rms', round(20 * np.log10(np.sqrt((x ** 2).mean())), 1), 'peak', round(np.abs(x).max(), 2))
