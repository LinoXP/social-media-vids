#!/bin/bash
# finish.sh DIR MIX OUT : concat chunks, mux audio, print duration, contact sheet
D=$1; M=$2; O=$3; cd $D
for f in c_*.mp4; do echo "file $f"; done > list.txt
ffmpeg -v error -y -f concat -i list.txt -c copy video.mp4 && ffmpeg -v error -y -i video.mp4 -i $M -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest $O
ffprobe -v error -show_entries format=duration -of csv=p=0 $O
ffmpeg -v error -y -i $O -vf "select='not(mod(n\,60))',scale=180:320,tile=11x3" -frames:v 1 ${O%.mp4}_sheet.jpg
