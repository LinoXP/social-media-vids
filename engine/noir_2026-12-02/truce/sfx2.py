"""Sound kit v2: punchier, layered, stereo-ready cinematic sounds + procedural tension score.
Every sound returns a mono float array at SR; mix2.py adds pan + reverb."""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 44100
R = np.random.default_rng(11)

def T(d): return np.arange(int(round(d * SR))) / SR
def noise(d): return R.standard_normal(int(round(d * SR)))
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def norm(x, p=1.0): return x / (np.abs(x).max() + 1e-9) * p
def saw(f, t): ph = np.cumsum(np.broadcast_to(f, t.shape)) / SR; return 2 * (ph % 1) - 1
def sq(f, t): return np.sign(np.sin(2 * np.pi * np.cumsum(np.broadcast_to(f, t.shape)) / SR))
def sat(x, k=2.5): return np.tanh(k * x) / np.tanh(k)
def fade(x, a=.005, r=.05):
    n = len(x); e = np.ones(n); ai, ri = int(a * SR), int(r * SR)
    if ai: e[:ai] = np.linspace(0, 1, ai)
    if ri: e[-ri:] *= np.linspace(1, 0, ri)
    return x * e
def sweep_bp(x, f0, f1, q=.35):
    """time-varying band-pass by processing short overlapping blocks"""
    n, B = len(x), 1024; out = np.zeros(n + B); w = np.hanning(B)
    for i, s in enumerate(range(0, n, B // 2)):
        k = s / max(1, n - 1); fc = f0 * (f1 / f0) ** k; lo, hi = fc * (1 - q), min(fc * (1 + q), SR / 2 - 100)
        seg = x[s:s + B]
        if len(seg) < B: seg = np.pad(seg, (0, B - len(seg)))
        out[s:s + B] += bp(seg, max(20, lo), hi) * w
    return out[:n]

# ---------- hits ----------
def impact(lvl=.9, sub=48):
    t = T(2.2); f = sub * 1.9 * np.exp(-t * 9) + sub * .62
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.2)
    click = hp(noise(2.2), 1500) * np.exp(-t * 60) * .5
    crunch = bp(noise(2.2), 120, 1200) * np.exp(-t * 11) * .7
    return norm(sat(body * 1.2 + click + crunch, 1.6)) * lvl
def braam(lvl=.8, dur=2.6, root=55):
    t = T(dur); y = 0
    for m, d in ((1, 0), (1, .35), (1.5, -.2), (2, .25), (2, -.3), (3, .1)):
        y = y + saw(root * m * (1 + d / 100) + .6 * np.sin(2 * np.pi * 5 * t) * m, t)
    cut = lp(y, 300) * (1 - np.exp(-t * 18)); bright = lp(y, 1800) * np.exp(-t * 2.5) * .6
    return norm(fade(sat((cut + bright) * np.exp(-t * .9), 2.2), .01, .6)) * lvl
def stinger(lvl=.7, dur=1.8):
    t = T(dur); y = sum(np.sin(2 * np.pi * f * t * (1 + .004 * np.sin(2 * np.pi * 7 * t))) for f in (1661, 1760, 1864, 1975))
    y = y * (.5 + .5 * np.sin(2 * np.pi * 11 * t)) * np.exp(-t * 1.4)
    return norm(impact(1, 40)[:len(t)] * .8 + norm(y) * .45) * lvl
def metal_bang(lvl=.8):
    t = T(1.6); parts = [(97, 4), (233, 5.5), (391, 7), (612, 9), (877, 12), (1340, 16), (2101, 22)]
    y = sum(np.sin(2 * np.pi * f * t * (1 + R.uniform(-.004, .004))) * np.exp(-t * k) * R.uniform(.5, 1) for f, k in parts)
    th = lp(noise(1.6), 300) * np.exp(-t * 14) * 3 + bp(noise(1.6), 800, 5000) * np.exp(-t * 40)
    return norm(sat(norm(y) * .8 + norm(th) * .9, 1.4)) * lvl
def door_slam(lvl=.8):
    y = metal_bang(1) * .7; c = lock_click(1)
    o = np.zeros(len(y)); o[int(.04 * SR):int(.04 * SR) + len(c)] += c[:len(o) - int(.04 * SR)] * .6
    return norm(y + o + impact(.6, 60)[:len(y)] * .6) * lvl
def lock_click(lvl=.6):
    t = T(.25); y = np.zeros(len(t))
    for off, f in ((0, 3200), (.06, 2100)):
        s = int(off * SR); tt = t[:len(t) - s]; y[s:] += np.sin(2 * np.pi * f * tt) * np.exp(-tt * 140) + hp(noise(len(tt) / SR), 2500) * np.exp(-tt * 200) * .6
    return norm(y) * lvl

# ---------- motion ----------
def whoosh(lvl=.6, dur=.9, up=True):
    x = noise(dur); y = sweep_bp(x, 300 if up else 4000, 4000 if up else 300, .5)
    env = np.sin(np.linspace(0, np.pi, len(y))) ** (1.6 if up else 1.0)
    low = lp(noise(dur), 220) * env * .8
    return norm(y * env + low) * lvl
def swish(lvl=.35, dur=.35):  # tiny cut transition
    return whoosh(lvl, dur)
def riser(lvl=.7, dur=2.5):
    t = T(dur); k = t / dur
    tone = sum(np.sin(2 * np.pi * np.cumsum(f0 * 2 ** (2.5 * k)) / SR) for f0 in (110, 165, 220.5))
    trem = .55 + .45 * np.sin(2 * np.pi * np.cumsum(3 + 22 * k ** 2) / SR)
    nz = sweep_bp(noise(dur), 400, 9000, .6)
    return norm((norm(tone) * .5 + norm(nz) * .7) * trem * k ** 2.2) * lvl
def rev_hit(lvl=.7, dur=1.4):
    x = metal_bang(1)[:int(dur * SR)] * .6 + impact(1)[:int(dur * SR)] * .5
    return norm(x[::-1] * np.linspace(0, 1, len(x)) ** 2) * lvl

# ---------- body / creature ----------
def heartbeat(lvl=.9, bpm=110, beats=4):
    per = 60 / bpm; t = T(per * beats + .4); y = np.zeros(len(t))
    for b in range(beats):
        for off, a in ((0, 1), (.22, .65)):
            s = int((b * per + off) * SR); tt = t[:len(t) - s]
            y[s:] += a * (np.sin(2 * np.pi * (48 + 30 * np.exp(-tt * 40)) * tt) * np.exp(-tt * 13))
    return norm(sat(lp(y, 180), 1.5)) * lvl
def growl(lvl=.7, dur=1.6):
    t = T(dur); f = 78 + 18 * np.sin(2 * np.pi * 3.3 * t) + 10 * lp(noise(dur), 6) * 40
    src = saw(f, t) * (1 + .6 * lp(np.abs(noise(dur)), 30) * 3) + noise(dur) * .25
    y = bp(src, 250, 420) * 1.2 + bp(src, 700, 1100) * .8 + bp(src, 2200, 2800) * .3
    return norm(fade(sat(y, 2), .08, .4)) * lvl
def breath(lvl=.4, n=3, rate=1.6):
    per = 1 / rate; t = T(per * n); y = np.zeros(len(t))
    for i in range(n):
        for off, d, f in ((0, .35, 1200), (.45, .3, 900)):
            s = int((i * per + off * per) * SR); L = int(d * per * SR * 1.6); seg = bp(R.standard_normal(L), f * .5, f * 2) * np.sin(np.linspace(0, np.pi, L)) ** 2
            y[s:s + L] += seg[:len(y) - s]
    return norm(y) * lvl
def steps(lvl=.6, n=8, rate=4.0):
    per = 1 / rate; t = T(per * n + .3); y = np.zeros(len(t))
    for i in range(n):
        s = int(i * per * SR); L = int(.18 * SR); tt = np.arange(L) / SR
        hit = lp(R.standard_normal(L), 900) * np.exp(-tt * 30) + np.sin(2 * np.pi * 90 * tt) * np.exp(-tt * 25) * .8
        y[s:s + L] += hit[:len(y) - s] * R.uniform(.7, 1)
    return norm(y) * lvl
def bang_door(lvl=.8, n=3, rate=2.6):
    per = 1 / rate; one = metal_bang(1)[:int(.9 * SR)] * .7 + lp(noise(.9), 200) * np.exp(-T(.9) * 12) * 1.4
    y = np.zeros(int((per * n + 1) * SR))
    for i in range(n):
        s = int(i * per * SR); y[s:s + len(one)] += one * R.uniform(.75, 1)
    return norm(sat(y, 1.3)) * lvl

# ---------- building ----------
def fire_alarm(lvl=.4, dur=4.0):
    """NFPA temporal-3 pattern horn: 3 x (0.5 on, 0.5 off) then 1.5 off"""
    t = T(dur); ph = t % 4.0; on = (ph < 3.0) & ((ph % 1.0) < .5)
    horn = sq(np.full(len(t), 520.0), t) * .5 + sq(np.full(len(t), 1040.0), t) * .25 + sq(np.full(len(t), 3100.0), t) * .15
    g = lp(on.astype(float), 60)
    return norm(bp(horn, 300, 5000) * g) * lvl
def ding(lvl=.5):
    t = T(1.4); y = np.sin(2 * np.pi * 1318.5 * t) * np.exp(-t * 3) + .4 * np.sin(2 * np.pi * 2637 * t) * np.exp(-t * 5)
    return norm(y) * lvl
def motor(lvl=.4, dur=3.0, down=True):
    t = T(dur); f = 95 * (1 - .25 * t / dur if down else 1 + .25 * t / dur)
    y = sq(f, t) * .4 + saw(f * 2, t) * .3 + bp(noise(dur), 200, 900) * .4
    return norm(fade(lp(y, 900), .3, .5)) * lvl
def buzz(lvl=.35, dur=1.5):  # failing fluorescent light
    t = T(dur); g = (np.sin(2 * np.pi * 7 * t) + np.sin(2 * np.pi * 2.3 * t) > .4).astype(float)
    y = (sq(np.full(len(t), 120.0), t) * .5 + hp(noise(dur), 3000) * .2) * lp(g, 200)
    return norm(lp(y, 4000)) * lvl
def tick(lvl=.4):
    t = T(.06); return norm(np.sin(2 * np.pi * 2600 * t) * np.exp(-t * 170) + hp(noise(.06), 4000) * np.exp(-t * 220) * .5) * lvl
def pop(lvl=.35):
    t = T(.14); return norm(np.sin(2 * np.pi * (220 * t + 1800 * t * t)) * np.exp(-t * 28) + lp(noise(.14), 400) * np.exp(-t * 60) * .4) * lvl
def phone_ring(lvl=.35, dur=2.0):
    t = T(dur); on = ((t % 1.0) < .5).astype(float)
    y = (np.sin(2 * np.pi * 440 * t) + np.sin(2 * np.pi * 480 * t)) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 20 * t)))
    return norm(y * lp(on, 80)) * lvl
def static(lvl=.25, dur=1.0):
    return norm(fade(bp(noise(dur), 1500, 7000) * (.6 + .4 * (R.random(int(dur * SR)) > .97)), .02, .2)) * lvl
def crowd(lvl=.35, dur=2.5):
    t = T(dur); y = sum(bp(noise(dur), lo, lo * 2.2) * (1 + .7 * np.sin(2 * np.pi * R.uniform(1, 4) * t + R.uniform(0, 6))) for lo in (250, 420, 700, 1100))
    return norm(fade(y, .2, .5)) * lvl

def horn(lvl=.6, dur=.25):  # ship whistle blast
    t = T(dur + .15); f = 116 * (1 + .003 * np.sin(2 * np.pi * 5 * t))
    y = saw(f, t) + .7 * saw(f * 1.5, t) + .5 * saw(f * 2, t)
    env = np.clip(t / .03, 0, 1) * np.clip((dur + .15 - t) / .12, 0, 1)
    return norm(sat(lp(y, 1400) * env, 1.8)) * lvl

# ---------- beds ----------
def room_tone(dur, lvl=.12):
    return norm(lp(noise(dur), 260) + .3 * np.sin(2 * np.pi * 60 * T(dur))) * lvl
def stair_wind(dur, lvl=.15):
    t = T(dur); return norm(sweep_bp(noise(dur), 200, 600, .8) * (1 + .4 * np.sin(2 * np.pi * .15 * t))) * lvl

SOUNDS = dict(impact=impact, braam=braam, stinger=stinger, metal_bang=metal_bang, door_slam=door_slam, lock_click=lock_click,
              whoosh=whoosh, swish=swish, riser=riser, rev_hit=rev_hit, heartbeat=heartbeat, growl=growl, breath=breath, steps=steps,
              bang_door=bang_door, fire_alarm=fire_alarm, ding=ding, motor=motor, buzz=buzz, tick=tick, pop=pop, phone_ring=phone_ring,
              static=static, crowd=crowd, horn=horn)
BEDS = dict(room=room_tone, stair=stair_wind)

# ---------- reverb ----------
def ir(seconds=1.6, damp=4500, seed=3):
    r = np.random.default_rng(seed); n = int(seconds * SR); t = np.arange(n) / SR
    out = []
    for ch in range(2):
        x = r.standard_normal(n) * np.exp(-t * 6.9 / seconds); x = lp(x, damp); x[:int(.012 * SR)] *= np.linspace(0, 1, int(.012 * SR))
        out.append(x / np.sqrt((x ** 2).sum()))
    return np.stack(out, 1)
def reverb(x, IR, wet=.3):
    y = np.stack([fftconvolve(x, IR[:, c])[:len(x) + len(IR) - 1] for c in (0, 1)], 1)
    dry = np.pad(np.stack([x, x], 1), ((0, len(y) - len(x)), (0, 0)))
    return dry * (1 - wet) + y * wet * 3

# ---------- procedural tension score ----------
def score(total, plan, bpm=104, root=55.0):
    """plan: list of (time, intensity 0..4, hit flag). 0 silent-ish drone, 1 drone, 2 +pulse, 3 +ticks, 4 +kick + higher pulse"""
    n = int(total * SR); t = np.arange(n) / SR
    pts = sorted(plan); xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    I = np.interp(t, xs, ys); I = lp(I, 2, 1)
    beat = 60 / bpm; e8 = beat / 2; e16 = beat / 4
    drone = sum(saw(root * m * (1 + d), t) for m, d in ((.5, 0), (.5, .003), (.75, -.002), (1, .002)))
    drone = lp(drone, 400) * (.35 + .1 * np.sin(2 * np.pi * .07 * t))
    # pulse bass: 8ths, pattern of root / minor second for menace
    notes = np.where(((t // (beat * 8)) % 2) == 1, np.where(((t // e8) % 8) >= 6, root * 1.0595, root), root)
    ph8 = (t % e8) / e8; pe = np.exp(-ph8 * 5)
    pulse = lp(saw(notes, t) + .5 * sq(notes / 2, t), 500) * pe
    ph16 = (t % e16) / e16; hat = hp(R.standard_normal(n), 6000) * np.exp(-ph16 * 40)
    phb = (t % beat) / beat; kick = np.sin(2 * np.pi * (45 + 90 * np.exp(-phb * beat * 30)) * phb * beat) * np.exp(-phb * beat * 9)
    hi = sum(np.sin(2 * np.pi * f * t) for f in (440 * 2, 466.2 * 2)) * (.5 + .5 * np.sin(2 * np.pi * 6 * t))
    c = lambda a, b: np.clip((I - a) / (b - a), 0, 1)
    y = drone * (.25 + .75 * c(0, 1)) + pulse * .7 * c(1, 2) + hat * .12 * c(2, 3) + kick * .9 * c(3, 4) + hi * .05 * c(3, 4)
    return norm(sat(y, 1.2)) * .9

# ---------- water / car kit (2026-12-16) ----------
def splash(lvl=.9, dur=1.6):
    t = T(dur); n = noise(dur)
    body = lp(n, 1800) * np.exp(-t * 3.2); hiss = bp(n, 2500, 9000) * np.exp(-t * 5) * .5
    thump = np.sin(2 * np.pi * 50 * t) * np.exp(-t * 9)
    return norm(sat(body + hiss + thump, 1.5)) * lvl
def gurgle(lvl=.5, dur=2.0, n=14):
    out = np.zeros(int(dur * SR)); rr = np.random.default_rng(4)
    for _ in range(n):
        d = .05 + .07 * rr.random(); t = T(d); f0 = 300 + 500 * rr.random()
        b = np.sin(2 * np.pi * np.cumsum(f0 * (1 + 2.5 * t / d)) / SR) * np.exp(-t * 30)
        s = int(rr.random() * (dur - d) * SR); out[s:s + len(b)] += b[:len(out) - s]
    return norm(out) * lvl
def skid(lvl=.6, dur=1.4):
    t = T(dur); y = bp(noise(dur), 1800, 3200, 4) * (1 + .5 * np.sin(2 * np.pi * 9 * t))
    return norm(y * np.clip(t / .08, 0, 1) * np.clip((dur - t) / .3, 0, 1)) * lvl
def lap_bed(dur, lvl=.2):
    t = T(dur); y = lp(noise(dur), 700) * (1 + .7 * np.sin(2 * np.pi * .45 * t) ** 2)
    return norm(y) * lvl
def underwater_bed(dur, lvl=.2):
    t = T(dur); return norm(lp(noise(dur), 180) + .4 * np.sin(2 * np.pi * 42 * t)) * lvl
SOUNDS.update(splash=splash, gurgle=gurgle, skid=skid)
BEDS.update(lake=lap_bed, deep=underwater_bed)

# ---------- fire kit (2026-12-18) ----------
def smoke_alarm(lvl=.4, dur=4.0):
    # temporal-3 pattern: three 0.5 s beeps, 0.5 s apart, then 1.5 s pause (NFPA 72), about 3.1 kHz
    out = np.zeros(int(dur * SR)); t = T(.5); b = np.sign(np.sin(2 * np.pi * 3100 * t)) * .5 + np.sin(2 * np.pi * 3100 * t) * .5
    b *= np.clip(t / .01, 0, 1) * np.clip((.5 - t) / .01, 0, 1)
    k = 0.0
    while k < dur:
        for j in range(3):
            s = int((k + j * 1.0) * SR)
            if s < len(out): out[s:s + len(b)] += b[:len(out) - s]
        k += 4.0
    return norm(lp(out, 6000)) * lvl
def crackle(lvl=.4, dur=2.0):
    rr = np.random.default_rng(8); out = lp(noise(dur), 400) * .25
    for _ in range(int(dur * 40)):
        s = int(rr.random() * (dur - .02) * SR); n = int(.002 * SR + rr.random() * .006 * SR)
        out[s:s + n] += rr.standard_normal(n) * np.exp(-np.arange(n) / (n / 3)) * (.4 + rr.random())
    return norm(out) * lvl
def siren(lvl=.3, dur=3.0):
    t = T(dur); f = 950 + 450 * np.sin(2 * np.pi * .45 * t)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR); y += .3 * np.sin(2 * np.pi * np.cumsum(2 * f) / SR)
    return norm(lp(y, 3000) * np.clip(t / .5, 0, 1)) * lvl
def fire_bed(dur, lvl=.2):
    t = T(dur); return norm(lp(noise(dur), 300) * (1 + .3 * np.sin(2 * np.pi * .3 * t)) + .3 * crackle(1, dur)) * lvl
SOUNDS.update(smoke_alarm=smoke_alarm, crackle=crackle, siren=siren)
BEDS.update(fire=fire_bed)

# ---------- beach kit (2026-12-18) ----------
def surf_bed(dur, lvl=.22):
    t = T(dur); env = .45 + .55 * np.clip(np.sin(2 * np.pi * t / 6.5), 0, 1) ** 2
    return norm(bp(noise(dur), 300, 4000) * env + .5 * lp(noise(dur), 200)) * lvl
def gull(lvl=.25, dur=.9):
    t = T(dur); f = 1500 - 500 * (t / dur) + 200 * np.sin(2 * np.pi * 7 * t)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-((t - .35) / .25) ** 2)
    return norm(y) * lvl
SOUNDS.update(gull=gull)
BEDS.update(surf=surf_bed)

# ---------- storm / jungle kit (2026-12-22) ----------
def thunder(lvl=.9, dur=3.0):
    t = T(dur); crack = hp(noise(dur), 1200) * np.exp(-t * 16); roll = lp(noise(dur), 130, 3) * np.exp(-t * 1.3) * (1 + .6 * np.sin(2 * np.pi * 3.1 * t) * np.sin(2 * np.pi * 1.3 * t))
    return norm(sat(norm(roll) * 1.1 + norm(crack) * .7, 1.8)) * lvl
def creak(lvl=.5, dur=.9):
    t = T(dur); f = 170 + 120 * (t / dur) + 25 * np.sin(2 * np.pi * 11 * t)
    return norm(bp(saw(f, t) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 27 * t))), 250, 2200) * np.sin(np.pi * t / dur)) * lvl
def bird(lvl=.25, dur=.8):
    t = T(dur); f = 2100 + 700 * np.sin(2 * np.pi * 5 * t); g = (np.sin(2 * np.pi * 5 * t) > -.2) * np.sin(np.pi * t / dur)
    return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.convolve(g, np.ones(400) / 400, 'same')) * lvl
def prop_plane(lvl=.4, dur=2.4):
    t = T(dur); f = 98 - 14 * t / dur; return norm(lp(saw(f, t) + .6 * saw(f * 1.51, t), 900) * np.sin(np.pi * t / dur)) * lvl
def rain_bed(dur, lvl=.2):
    t = T(dur); return norm(bp(noise(dur), 900, 7000) * .5 + lp(noise(dur), 300) * (1 + .5 * np.sin(2 * np.pi * .3 * t))) * lvl
def jungle_bed(dur, lvl=.2):
    t = T(dur); c = np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 17 * t) > 0) * (.5 + .5 * np.sin(2 * np.pi * .7 * t)) + .6 * np.sin(2 * np.pi * 3600 * t) * (np.sin(2 * np.pi * 11 * t) > .3) * (.5 + .5 * np.sin(2 * np.pi * .43 * t + 1))
    return norm(lp(c, 6000) * .35 + bp(noise(dur), 300, 2500) * .3) * lvl
SOUNDS.update(thunder=thunder, creak=creak, bird=bird, prop_plane=prop_plane)
BEDS.update(rain=rain_bed, jungle=jungle_bed)

# ---------- truce / wreck kit (2026-12-22) ----------
def choir(lvl=.4, notes=((392, .75), (440, .25), (392, .5), (330, 1.6)), parts=(1, .5, .7492)):
    """soft hummed voices; default = opening of 'Silent Night' (1818, public domain)"""
    out = []
    for f, d in notes:
        t = T(d + .12); y = 0
        for p in parts:
            for det in (.996, 1, 1.004):
                ph = 2 * np.pi * f * p * det * t + .035 * f / 60 * np.sin(2 * np.pi * 5 * t)
                y = y + np.sin(ph) + .4 * np.sin(2 * ph) + .18 * np.sin(3 * ph)
        e = np.clip(t / .09, 0, 1) * np.clip((d + .12 - t) / .12, 0, 1); out.append((y * e, d))
    tot = np.zeros(int((sum(d for _, d in notes) + .3) * SR)); p = 0
    for y, d in out: s = int(p * SR); tot[s:s + len(y)] += y[:len(tot) - s]; p += d
    return norm(lp(tot, 1500)) * lvl
def gunshot(lvl=.8, dur=1.2):
    t = T(dur); return norm(sat(hp(noise(dur), 700) * np.exp(-t * 45) + .8 * lp(noise(dur), 500) * np.exp(-t * 9) + np.sin(2 * np.pi * 70 * t) * np.exp(-t * 18), 2.2)) * lvl
def explosion(lvl=.9, dur=2.6):
    t = T(dur); return norm(sat(lp(noise(dur), 260, 3) * np.exp(-t * 1.9) * 2 + .4 * bp(noise(dur), 400, 2500) * np.exp(-t * 5) + np.sin(2 * np.pi * (55 - 9 * t) * t) * np.exp(-t * 2.5), 2)) * lvl
def cheer(lvl=.3, dur=1.8):
    t = T(dur); return norm(sum(bp(noise(dur), f, f * 1.35) for f in (420, 700, 1100)) * np.sin(np.pi * t / dur) ** .6 * (1 + .4 * np.sin(2 * np.pi * 6 * t))) * lvl
def kick(lvl=.6, dur=.25):
    t = T(dur); return norm(np.sin(2 * np.pi * (150 - 260 * t) * t) * np.exp(-t * 24) + .3 * noise(dur) * np.exp(-t * 90)) * lvl
def wind_bed(dur, lvl=.2):
    t = T(dur); return norm(bp(noise(dur), 200, 900) * (1 + .6 * np.sin(2 * np.pi * .17 * t) + .3 * np.sin(2 * np.pi * .41 * t))) * lvl
SOUNDS.update(choir=choir, gunshot=gunshot, explosion=explosion, cheer=cheer, kick=kick)
BEDS.update(wind=wind_bed)
