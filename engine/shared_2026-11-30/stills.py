import json,subprocess,sys,glob,os
port=sys.argv[1]; tl=json.load(open('timeline.json')); ts=[]
for sh in tl['shots']:
    c=sh['cuts']+[sh['dur']]
    for k in range(len(sh['setups'])): ts.append(round(sh['start']+c[k]+(c[k+1]-c[k])*.55,2))
for f in glob.glob('still_*.jpg'): os.remove(f)
r=subprocess.run(['node','render.js',port,'still',','.join(map(str,ts))],capture_output=True,text=True,env={**os.environ,'NODE_PATH':subprocess.check_output(['npm','root','-g']).decode().strip()})
print(r.stderr[-800:])
from PIL import Image
fs=sorted(glob.glob('still_*.jpg'),key=lambda f:float(f[6:-4])); print(len(fs),'stills')
for n in range(0,len(fs),12):
    g=Image.new('RGB',(6*270,2*480))
    for i,f in enumerate(fs[n:n+12]): g.paste(Image.open(f).resize((270,480)),((i%6)*270,(i//6)*480))
    g.save(f'sheet{n//12}.jpg')
print(ts)
