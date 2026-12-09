import json, re
tl = open('/home/claude/work/kit_test/src/videos/07_quake/timeline.ts').read()
R = json.loads(re.search(r'SHOT_REAL: Record<string, number> = (\{[^}]*\})', tl).group(1))
names = list(R); END = 66.71
tk = open('/home/claude/work/kit_test/src/videos/07_quake/takes.ts').read()
shots = []
for i, n in enumerate(names):
    st = R[n]; en = R[names[i+1]] if i+1 < len(names) else END
    offs = sorted({0.0} | {float(x) for x in re.findall(r"R\.%s \+ ([\d.]+)" % n, tk)})
    shots.append({'start': st, 'dur': en - st, 'cuts': offs, 'setups': [{} for _ in offs]})
json.dump({'shots': shots}, open('timeline.json', 'w'))
I = {n: i for i, n in enumerate(names)}
C = [["score", [[0,0,4],[1,0,3],[2,0,4],[3,0,4],[4,0,4],[5,0,3],[6,0,4],[7,0,4],[8,0,3],[9,0,3],[10,0,4],[11,0,2],[12,0,1],[13,0,3],[14,0,4],[15,0,4],[16,0,3]], 100],
     ["bed",0,16,"room",.07],["autocuts",.18]]
def at(sn, tabs, name, **kw): C.append([I[sn], tabs - R[sn], name, kw])
def W(t): return [n for n in names if R[n] <= t][-1]
def cue(t, name, **kw): at(W(t), t, name, **kw)
cue(0.0,'impact',lvl=.9); cue(0.1,'metal_bang',lvl=.6); cue(0.3,'braam',lvl=.5,dur=1.4)
cue(4.18,'pop',lvl=.35)
import math
t=5.9
while t < 49.2:
    k = 0.5 + 0.3*math.sin(t*0.9)
    cue(t,'impact',lvl=round(0.35*k+0.15,2),sub=35)
    if int(t*10) % 3 == 0: cue(t+0.2,'metal_bang',lvl=round(0.18*k,2))
    t += 0.55
cue(6.0,'braam',lvl=.6,dur=2.2); cue(6.3,'crowd',lvl=.35,dur=3.0)
cue(11.84,'metal_bang',lvl=.5); cue(19.14,'impact',lvl=.6); cue(19.3,'metal_bang',lvl=.5)
cue(23.32,'riser',lvl=.4,dur=1.0); cue(24.66,'stinger',lvl=.5); cue(28.02,'heartbeat',lvl=.45,bpm=100,beats=4)
cue(32.26,'steps',lvl=.3,n=5,rate=2.5,wet=.3); cue(36.18,'metal_bang',lvl=.45); cue(42.12,'stinger',lvl=.45)
cue(43.2,'crowd',lvl=.4,dur=3.5); cue(47.3,'bang_door',lvl=.5)
cue(49.14,'impact',lvl=.6); cue(51.84,'heartbeat',lvl=.4,bpm=70,beats=3)
cue(55.8,'metal_bang',lvl=.3); cue(56.85,'stinger',lvl=.6)
cue(59.4,'impact',lvl=.7,sub=35); cue(59.8,'impact',lvl=.6,sub=35); cue(60.2,'metal_bang',lvl=.45)
cue(61.8,'heartbeat',lvl=.5,bpm=110,beats=4); cue(63.22,'impact',lvl=.6); cue(64.0,'riser',lvl=.45,dur=2.4); cue(66.5,'impact',lvl=.7)
json.dump(C, open('cues.json','w')); print(len(C))
