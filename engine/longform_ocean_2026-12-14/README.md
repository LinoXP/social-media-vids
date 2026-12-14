# Long-form pilot: Journey to the bottom of the ocean (16:9, ~6:52)

Pure cairo renderer (no browser), ~15 fps per core on the sandbox, so a 7-minute video renders in about 8 minutes on 2 cores.

Pipeline (run in a work dir with `vpost.py`, `voice_profile.json` from `engine/voice/` and `numspeak.py` from the stickman kit):
1. `script.py`: lines `(depth_m, text, [tags])`. Depth keyframes drive the camera, HUD and light; tags place creatures, chips and cards.
2. `python3 tts.py`: Kokoro narrator (michael/liam mix + reference post-processing) -> `voice.wav`, `meta.json`
3. `python3 render.py --still T out.png` to check frames; full render in chunks: `python3 render.py A B chunks/cN.mp4`
4. `python3 audio.py`: generated music bed (bright pad fading into deep drone), SFX (splash, bubbles, lights, sonar, creaks, crack, thud), limiter -> `mix.wav`
5. concat chunks with `-c copy`, mux `mix.wav`.

Needs: `pip install kokoro-onnx soundfile scipy cairocffi pyworld`, model files from the kokoro-onnx GitHub release into /home/claude/tts/.
