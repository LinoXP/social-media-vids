#!/bin/bash
# usage: stills.sh VIDEO OUTPREFIX frame...   -> contact sheet OUTPREFIX_sheet.jpg (4 per row)
cd /home/claude/work/kit_test; V=$1; O=$2; shift 2
for f in "$@"; do VIDEO=$V REMOTION_LOOK=full timeout 400 nice npx remotion still src/index.ts Video out/${O}_$f.png --frame=$f --browser-executable=/usr/bin/google-chrome --gl=swiftshader >/dev/null 2>&1 || echo fail $f; done
python3 - "$O" "$@" <<'PY'
import sys
from PIL import Image
o=sys.argv[1]; F=sys.argv[2:]; W,H=216,384; n=len(F); cols=4; rows=(n+cols-1)//cols
c=Image.new('RGB',(W*cols,H*rows))
for i,f in enumerate(F):
    try: c.paste(Image.open(f'out/{o}_{f}.png').resize((W,H)),((i%cols)*W,(i//cols)*H))
    except Exception as e: print(e)
c.save(f'out/{o}_sheet.jpg',quality=82)
PY
