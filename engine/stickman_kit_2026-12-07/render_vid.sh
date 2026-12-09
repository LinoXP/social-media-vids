#!/bin/bash
# usage: render_vid.sh VIDEO OUTDIR LASTFRAME
cd /home/claude/work/kit_test; V=$1; D=$2; L=$3
for s in $(seq 0 300 $L); do e=$((s+299)); [ $e -gt $L ] && e=$L
  f=$D/c_$(printf %04d $s).mp4; [ -f $f ] && continue
  VIDEO=$V REMOTION_LOOK=full npx remotion render src/index.ts Video $D/tmp.mp4 --frames=$s-$e --concurrency=2 --muted --crf=18 --browser-executable=/usr/bin/google-chrome --gl=swiftshader > $D/log_$s.txt 2>&1 && mv $D/tmp.mp4 $f
done
echo done > $D/ALL_DONE
