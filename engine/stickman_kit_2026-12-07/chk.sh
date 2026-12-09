#!/bin/bash
# chk.sh DIR : per chunk, count sampled frames that look broken (nearly white or very dark)
for f in $1/c_*.mp4; do ffmpeg -v error -i $f -vf "select='not(mod(n\,15))',scale=64:114,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-" -f null - 2>/dev/null | grep -o "YAVG=[0-9.]*" | awk -F= -v c=$(basename $f) '{if($2<60||$2>235)n++; s+=$2; k++} END{printf "%s bad=%d avg=%.0f\n", c, n+0, s/k}'; done
