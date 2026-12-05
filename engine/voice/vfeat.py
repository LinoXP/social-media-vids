import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
from scipy.fft import dct
import pyworld as pw
SR = 22050
def load(p):
    x, sr = sf.read(p)
    if x.ndim > 1: x = x.mean(1)
    if sr != SR: x = resample_poly(x, SR, sr)
    return x.astype(np.float64)
def melfb(n=40, nfft=1024, lo=60, hi=8000):
    m = lambda f: 2595 * np.log10(1 + f / 700); im = lambda m_: 700 * (10 ** (m_ / 2595) - 1)
    pts = im(np.linspace(m(lo), m(hi), n + 2)); b = np.floor((nfft + 1) * pts / SR).astype(int)
    F = np.zeros((n, nfft // 2 + 1))
    for i in range(n):
        F[i, b[i]:b[i+1]] = np.linspace(0, 1, b[i+1] - b[i], endpoint=False); F[i, b[i+1]:b[i+2]] = np.linspace(1, 0, b[i+2] - b[i+1], endpoint=False)
    return F
FB = melfb()
def frames(x, n=1024, h=256):
    idx = np.arange(0, len(x) - n, h); return np.stack([x[i:i+n] * np.hanning(n) for i in idx])
def feats(x):
    fr = frames(x); P = np.abs(np.fft.rfft(fr, axis=1)) ** 2; e = P.sum(1)
    act = e > np.percentile(e, 55)          # loud frames = speech (music bed is quieter)
    M = np.log(P[act] @ FB.T + 1e-10); C = dct(M, norm='ortho', axis=1)[:, 1:14]
    ltas = 10 * np.log10(P[act].mean(0) + 1e-12)
    x = np.ascontiguousarray(x, dtype=np.float64); f0, t = pw.harvest(x, SR, f0_floor=60, f0_ceil=400, frame_period=10)
    v = f0[f0 > 0]; st = 12 * np.log2(v / np.median(v))
    return dict(mfcc=C.mean(0), mfcc_sd=C.std(0), ltas=ltas, f0=np.median(v), range_st=np.percentile(st, 90) - np.percentile(st, 10))
def dist(a, b): return float(np.sqrt(((a['mfcc'] - b['mfcc']) ** 2).sum()))
