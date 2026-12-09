#!/bin/bash
# renders every job in queue.txt (VIDEO DIR LAST) in order; finished jobs have DIR/ALL_DONE
O=/home/claude/work/kit_test/out
while pgrep -f "remotion render" >/dev/null; do sleep 20; done
while read V D L; do [ -z "$V" ] && continue; [ -f $D/ALL_DONE ] && continue; rm -f $D/tmp.mp4; $O/render_vid.sh $V $D $L; done < $O/queue.txt
