import json, re
tl = open('/home/claude/work/kit_test/src/videos/10_tornado/timeline.ts').read()
R = json.loads(re.search(r'SHOT_REAL: Record<string, number> = (\{[^}]*\})', tl).group(1))
names = list(R); END = 62.35
tk = open('/home/claude/work/kit_test/src/videos/10_tornado/takes.ts').read()
shots = []
for i, n in enumerate(names):
    st = R[n]; en = R[names[i+1]] if i+1 < len(names) else END
    offs = sorted({0.0} | {float(x) for x in re.findall(r"R\.%s \+ ([\d.]+)" % n, tk)})
    shots.append({'start': st, 'dur': en - st, 'cuts': offs, 'setups': [{} for _ in offs]})
json.dump({'shots': shots}, open('timeline.json', 'w'))
I = {n: i for i, n in enumerate(names)}
C = [["score", [[0,0,4],[1,0,3],[2,0,3],[3,0,4],[4,0,3],[5,0,2],[6,0,3],[7,0,3],[8,0,2],[9,0,2],[10,0,3],[11,0,3],[12,0,4],[13,0,4],[14,0,4]], 96],
     ["bed",0,4,"stair",.22],["bed",5,14,"stair",.12],["autocuts",.18]]
def at(sn, tabs, name, **kw): C.append([I[sn], tabs - R[sn], name, kw])
def W(t): return [n for n in names if R[n] <= t][-1]
def cue(t, name, **kw): at(W(t), t, name, **kw)
import math
cue(0.0,'motor',lvl=.45,dur=3.5); cue(0.54,'braam',lvl=.5,dur=1.8); cue(2.0,'whoosh',lvl=.5,dur=2.0)
cue(5.8,'stinger',lvl=.55); cue(8.36,'stinger',lvl=.45)
for t in (10.7,10.95,11.2,11.4,11.7): cue(t,'tick',lvl=.35)
cue(11.82,'motor',lvl=.5,dur=2.5); cue(14.28,'horn',lvl=.35); cue(14.5,'whoosh',lvl=.5,dur=1.6)
cue(19.32,'door_slam',lvl=.6); cue(23.52,'impact',lvl=.45,sub=50); cue(27.32,'metal_bang',lvl=.35)
cue(29.3,'steps',lvl=.45,n=8,rate=3.5,wet=.4); cue(31.42,'whoosh',lvl=.4,dur=1.2)
cue(37.28,'stinger',lvl=.5); cue(40.96,'impact',lvl=.55); cue(43.2,'whoosh',lvl=.4,dur=1.0)
cue(46.6,'heartbeat',lvl=.45,bpm=96,beats=4); cue(48.32,'breath',lvl=.35)
cue(51.54,'whoosh',lvl=.55,dur=1.6); cue(52.0,'metal_bang',lvl=.4); cue(54.86,'impact',lvl=.5)
cue(56.27,'motor',lvl=.6,dur=4.0); cue(56.98,'riser',lvl=.5,dur=3.0); cue(57.9,'bang_door',lvl=.55)
cue(59.5,'heartbeat',lvl=.55,bpm=120,beats=5); cue(61.9,'impact',lvl=.85)
json.dump(C, open('cues.json','w')); print(len(C))
