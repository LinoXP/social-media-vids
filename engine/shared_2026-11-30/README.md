Rebuilt 2026-11-30 (data-driven scene DSL). Per video: new folder, symlink these files, write script.py + cues.json.
Run: export PYTHONPATH=$PWD NODE_PATH=$(npm root -g) HF_HUB_OFFLINE=1; python3 tts.py; python3 timeline.py; python3 stills.py PORT
Serve the folder first: python3 -m http.server PORT. Render: node render.js PORT frames F0 F1 chunkN.mp4 (2 workers), concat, python3 mix.py timeline.json voice.wav cues.json mix.wav, mux.
Needs: npm three + @fontsource/anton + inter (woff copied as anton.woff/inter.woff), Kokoro model files, music.py output.
Word timing is estimated (no Whisper in the sandbox).
