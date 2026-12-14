import json, re
tl = open('/home/claude/work/kit_test/src/videos/11_wiper/timeline.ts').read()
R = json.loads(re.search(r'SHOT_REAL: Record<string, number> = (\{[^}]*\})', tl).group(1))
names = list(R); END = 64.25
tk = open('/home/claude/work/kit_test/src/videos/11_wiper/takes.ts').read()
shots = []
for i, n in enumerate(names):
    st = R[n]; en = R[names[i+1]] if i+1 < len(names) else END
    offs = sorted({0.0} | {float(x) for x in re.findall(r"R\.%s \+ ([\d.]+)" % n, tk)})
    shots.append({'start': st, 'dur': en - st, 'cuts': offs, 'setups': [{} for _ in offs]})
json.dump({'shots': shots}, open('timeline.json', 'w'))
I = {n: i for i, n in enumerate(names)}
C = [["score", [[0,0,3],[1,0,2],[2,0,2],[3,0,2],[4,0,4],[5,0,3],[6,0,2],[7,0,3],[8,0,2],[9,0,3],[10,0,3],[11,0,4],[12,0,4],[13,0,2]], 104],
     ["bed",0,13,"room",.07],["autocuts",.2]]
def at(sn, tabs, name, **kw): C.append([I[sn], tabs - R[sn], name, kw])
def W(t): return [n for n in names if R[n] <= t][-1]
def cue(t, name, **kw): at(W(t), t, name, **kw)
C[0] = ["score", [[0,0,3],[1,0,2],[2,0,3],[3,0,4],[4,0,2],[5,0,3],[6,0,3],[7,0,2],[8,0,2],[9,0,3],[10,0,4],[11,0,3],[12,0,4],[13,0,2]], 100]
C[1] = ["bed",0,6,"stair",.06]
cue(0.0,'pop',lvl=.45); cue(0.12,'impact',lvl=.6); cue(3.58,'whoosh',lvl=.4); cue(4.66,'stinger',lvl=.5)
cue(7.38,'swish',lvl=.35); cue(10.68,'whoosh',lvl=.35); cue(12.42,'static',lvl=.25,dur=1.0)
cue(14.42,'swish',lvl=.4); cue(15.86,'swish',lvl=.35); cue(16.3,'swish',lvl=.3); cue(18.38,'metal_bang',lvl=.5); cue(18.4,'impact',lvl=.5,sub=60)
cue(19.82,'impact',lvl=.6); cue(21.24,'whoosh',lvl=.3); cue(22.94,'tick',lvl=.3); cue(23.3,'tick',lvl=.3)
cue(24.22,'lock_click',lvl=.5); cue(25.82,'pop',lvl=.4); cue(28.28,'lock_click',lvl=.5); cue(29.06,'swish',lvl=.5); cue(29.5,'swish',lvl=.45)
cue(30.86,'ding',lvl=.4); cue(33.34,'pop',lvl=.45); cue(35.12,'stinger',lvl=.4); cue(36.66,'ding',lvl=.5)
cue(37.62,'whoosh',lvl=.35); cue(39.56,'door_slam',lvl=.55); cue(40.94,'crowd',lvl=.35,dur=1.6)
cue(44.2,'riser',lvl=.35,dur=1.2); cue(45.44,'impact',lvl=.6)
cue(46.72,'braam',lvl=.6,dur=2.0); cue(48.22,'tick',lvl=.35); cue(49.68,'impact',lvl=.7)
cue(50.66,'motor',lvl=.35,dur=2.0); cue(51.6,'horn',lvl=.3); cue(53.26,'pop',lvl=.5); cue(54.56,'swish',lvl=.45); cue(55.0,'swish',lvl=.4)
cue(57.0,'riser',lvl=.35,dur=1.5); cue(58.56,'impact',lvl=.6); cue(61.44,'stinger',lvl=.5); cue(62.62,'pop',lvl=.5); cue(63.6,'impact',lvl=.45)
json.dump(C, open('cues.json','w')); print(len(C))
