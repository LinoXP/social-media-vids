"""Kokoro TTS, one clip per line, narrator post-processed toward the reference voice (same chain as the Shorts)."""
import json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly
from vpost import expand_f0, eq_match, tighten, warm
from numspeak import speak
from script import L, VOICE
k = Kokoro("/home/claude/tts/model.onnx", "/home/claude/tts/voices.bin")
PROF = json.load(open('voice_profile.json')); WSR = 22050
def style(v): return v if isinstance(v, str) else sum(k.get_voice_style(n) * w for n, w in v)
def ltas(x, n=1024, h=256):
    idx = np.arange(0, len(x) - n, h); fr = np.stack([x[i:i+n] * np.hanning(n) for i in idx])
    P = np.abs(np.fft.rfft(fr, axis=1)) ** 2; e = P.sum(1); return 10 * np.log10(P[e > np.percentile(e, 55)].mean(0) + 1e-12)
cfg = VOICE['N']; raw = []
for d, text, tags in L:
    say = speak(text); a, sr = k.create(say, voice=style(cfg[0]), speed=cfg[1], lang="en-us"); raw.append((say, a.astype(np.float64)))
    print(len(raw), round(len(a) / sr, 1), flush=True)
src = ltas(np.concatenate([resample_poly(a, WSR, sr) for s, a in raw]))
out, meta = [], []
for i, (say, a) in enumerate(raw):
    x = resample_poly(a, WSR, sr); x = expand_f0(x, WSR, gain=PROF['gain'], shift_st=PROF['shift_st'])
    x = eq_match(x, WSR, np.array(PROF['ltas_ref']), src); x = tighten(x, WSR, .32); a = resample_poly(x, sr, WSR)
    # longer breath at chapter starts (lines with a card), normal gap otherwise
    tail = .9 if (i + 1 < len(L) and any(t.startswith('card') for t in L[i + 1][2])) else .38
    if i == 3: tail = 4.4  # after "Let's dive." -> splash + title card
    a = np.concatenate([np.zeros(int(sr * .05)), a, np.zeros(int(sr * tail))]).astype(np.float32)
    env = np.convolve(np.abs(a), np.ones(int(sr * .012)) / int(sr * .012), 'same'); idx = np.where(env > env.max() * .05)[0]
    meta.append(dict(dur=len(a) / sr, a0=float(idx[0] / sr), a1=float(idx[-1] / sr), say=say)); out.append(a)
v = warm(np.concatenate(out).astype(np.float64), sr).astype(np.float32)
sf.write("voice.wav", v, sr); json.dump(meta, open("meta.json", "w"), indent=1)
print('total', round(sum(m['dur'] for m in meta), 1), 's', sum(len(m['say'].split()) for m in meta), 'words')
