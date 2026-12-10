"""Kokoro TTS, one clip per script line. VOICE entries: (voice_name or [[name, weight], ...], speed[, 'ref'])
'ref' = narrator profile tuned to the reference narrator (pitch shift, wider intonation, EQ, tighter pauses, warm compression).
meta.json stores speech start/end per line; timeline.py spreads word times by syllable weight."""
import json, sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly
sys.path.insert(0, '/home/claude/work/voice')
from vpost import expand_f0, eq_match, tighten, warm
from script import L, VOICE
from common import parse, spoken

k = Kokoro("/home/claude/tts/model.onnx", "/home/claude/tts/voices.bin")
PROF = json.load(open('/home/claude/work/voice/voice_profile.json'))
WSR = 22050
def style(v):
    if isinstance(v, str): return v
    return sum(k.get_voice_style(n) * w for n, w in v)
def ltas(x, n=1024, h=256):
    idx = np.arange(0, len(x) - n, h); fr = np.stack([x[i:i+n] * np.hanning(n) for i in idx])
    P = np.abs(np.fft.rfft(fr, axis=1)) ** 2; e = P.sum(1); return 10 * np.log10(P[e > np.percentile(e, 55)].mean(0) + 1e-12)
raw = []
from numspeak import speak as speak_numbers  # years as people say them: 1935 -> nineteen thirty-five
for line in L:
    who, text = line[0], line[1]; cfg = VOICE[who]
    say = speak_numbers(spoken(parse(text))); a, sr = k.create(say, voice=style(cfg[0]), speed=cfg[1], lang="en-us")
    raw.append((who, say, a.astype(np.float64), len(cfg) > 2 and cfg[2] == 'ref'))
# one EQ curve for the whole narrator, measured on all of its raw lines
refl = [resample_poly(a, WSR, sr) for w, s, a, r in raw if r]
src_ltas = ltas(np.concatenate(refl)) if refl else None
out, meta = [], []
for who, say, a, isref in raw:
    if isref:
        x = resample_poly(a, WSR, sr)
        x = expand_f0(x, WSR, gain=PROF['gain'], shift_st=PROF['shift_st'])
        x = eq_match(x, WSR, np.array(PROF['ltas_ref']), src_ltas)
        x = tighten(x, WSR, .28)
        a = resample_poly(x, sr, WSR)
    tail = .12 if who != "N" else .16
    a = np.concatenate([np.zeros(int(sr * .04)), a, np.zeros(int(sr * tail))]).astype(np.float32)
    env = np.convolve(np.abs(a), np.ones(int(sr * .012)) / int(sr * .012), 'same')
    idx = np.where(env > env.max() * .05)[0]
    meta.append(dict(dur=len(a) / sr, a0=float(idx[0] / sr), a1=float(idx[-1] / sr), say=say)); out.append(a)
v = np.concatenate(out); v = warm(v.astype(np.float64), sr).astype(np.float32)
sf.write("voice.wav", v, sr)
json.dump(meta, open("meta.json", "w"), indent=1)
print('total', round(sum(m['dur'] for m in meta), 1), 's', sum(len(m['say'].split()) for m in meta), 'words')
