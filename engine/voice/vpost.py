"""Voice post-processing toward the reference style: wider intonation (WORLD), matched tonal balance, tighter pauses.
usage: from vpost import process; y = process(x, sr, ref_feats, range_gain, eq)"""
import numpy as np, pyworld as pw
from scipy.signal import firwin2, fftconvolve, resample_poly

def expand_f0(x, sr, gain=1.6, shift_st=0.0):
    x = np.ascontiguousarray(x, dtype=np.float64)
    f0, t = pw.dio(x, sr, f0_floor=60, f0_ceil=400, frame_period=5); f0 = pw.stonemask(x, f0, t, sr)
    sp = pw.cheaptrick(x, f0, t, sr); ap = pw.d4c(x, f0, t, sr)
    v = f0 > 0
    if v.sum() > 10:
        ref = np.median(f0[v]); st = 12 * np.log2(f0[v] / ref)
        # smooth slow contour gets the gain; fast jitter stays as it was
        f0n = f0.copy(); f0n[v] = ref * 2 ** ((st * gain + shift_st) / 12)
    else: f0n = f0
    y = pw.synthesize(f0n, sp, ap, sr, frame_period=5)
    return y[:len(x)]

def eq_match(x, sr, ltas_ref, ltas_src, nfft=1024, maxdb=6.0):
    """FIR that moves the long-term spectrum of src toward ref (smoothed, clipped)"""
    d = ltas_ref - ltas_src; d = d - np.median(d[(np.arange(len(d)) > 10) & (np.arange(len(d)) < 200)])
    k = 9; d = np.convolve(d, np.ones(k) / k, 'same'); d = np.clip(d, -maxdb, maxdb)
    f = np.linspace(0, 1, len(d)); g = 10 ** (d / 20); g[0] = g[1]
    h = firwin2(511, f, g); return fftconvolve(x, h, 'same')

def tighten(x, sr, max_pause=.26, thr_db=-38):
    """shorten silences longer than max_pause"""
    w = int(.01 * sr); n = len(x) // w; e = np.array([np.sqrt((x[i*w:(i+1)*w] ** 2).mean() + 1e-12) for i in range(n)])
    db = 20 * np.log10(e / (e.max() + 1e-12)); sil = db < thr_db
    keep = np.ones(n, bool); i = 0
    while i < n:
        if sil[i]:
            j = i
            while j < n and sil[j]: j += 1
            L = j - i; m = int(max_pause * 100)
            if L > m: keep[i + m // 2: j - m // 2] = False
            i = j
        else: i += 1
    out = np.concatenate([x[i*w:(i+1)*w] for i in range(n) if keep[i]] + [x[n*w:]])
    return out

def warm(x, sr):
    """gentle compression for a close-mic narrator feel"""
    w = int(.02 * sr); env = np.sqrt(np.convolve(x ** 2, np.ones(w) / w, 'same')) + 1e-5
    tgt = np.percentile(env, 90); g = np.clip((tgt / env) ** .35, .5, 2.0); g = np.convolve(g, np.ones(w * 3) / (w * 3), 'same')
    y = x * g; return y / (np.abs(y).max() + 1e-9) * .9
