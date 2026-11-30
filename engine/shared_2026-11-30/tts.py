"""Kokoro TTS, one clip per script line. No Whisper (HuggingFace is blocked here): meta.json stores
the detected speech start/end per line, timeline.py spreads word times by syllable weight."""
import json, numpy as np, soundfile as sf, sys
from kokoro_onnx import Kokoro
from script import L, VOICE
from common import parse, spoken

k = Kokoro("/home/claude/tts/model.onnx", "/home/claude/tts/voices.bin")
out, meta = [], []
for line in L:
    who, text = line[0], line[1]
    v, sp = VOICE[who]
    say = spoken(parse(text))
    a, sr = k.create(say, voice=v, speed=sp, lang="en-us")
    tail = .12 if who != "N" else .2
    a = np.concatenate([np.zeros(int(sr * .04), a.dtype), a, np.zeros(int(sr * tail), a.dtype)]).astype(np.float32)
    env = np.convolve(np.abs(a), np.ones(int(sr * .012)) / int(sr * .012), 'same')
    idx = np.where(env > env.max() * .05)[0]
    a0, a1 = idx[0] / sr, idx[-1] / sr
    meta.append(dict(dur=len(a) / sr, a0=float(a0), a1=float(a1), say=say))
    out.append(a)
sf.write("voice.wav", np.concatenate(out), sr)
json.dump(meta, open("meta.json", "w"), indent=1)
tot = sum(m['dur'] for m in meta)
words = sum(len(m['say'].split()) for m in meta)
print('total', round(tot, 1), 's', words, 'spoken words', [round(m['dur'], 1) for m in meta])
