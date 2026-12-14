import json, re
tl = open('/home/claude/work/kit_test/src/videos/13_bag/timeline.ts').read()
R = json.loads(re.search(r'SHOT_REAL: Record<string, number> = (\{[^}]*\})', tl).group(1))
names = list(R); END = 63.09
tk = open('/home/claude/work/kit_test/src/videos/13_bag/takes.ts').read()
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
C[0] = ["score", [[0,0,3],[1,0,2],[2,0,2],[3,0,3],[4,0,2],[5,0,3],[6,0,4],[7,0,4],[8,0,4],[9,0,3],[10,0,4],[11,0,2],[12,0,3],[13,0,2]], 100]
C[1] = ["bed",0,13,"room",.07]
cue(0.0,'pop',lvl=.45); cue(0.14,'impact',lvl=.55); cue(1.9,'metal_bang',lvl=.3); cue(2.5,'tick',lvl=.3); cue(3.2,'tick',lvl=.3); cue(3.8,'pop',lvl=.4); cue(5.36,'braam',lvl=.5,dur=1.6); cue(6.3,'impact',lvl=.6)
cue(7.12,'swish',lvl=.35); cue(9.0,'pop',lvl=.3); cue(9.6,'pop',lvl=.3); cue(10.2,'pop',lvl=.3); cue(10.8,'pop',lvl=.3); cue(11.46,'swish',lvl=.35)
cue(13.2,'swish',lvl=.35); cue(16.4,'riser',lvl=.3,dur=1.1); cue(17.62,'ding',lvl=.5)
cue(18.64,'whoosh',lvl=.35); cue(20.16,'swish',lvl=.4); cue(20.84,'swish',lvl=.4); cue(21.44,'pop',lvl=.45); cue(21.9,'metal_bang',lvl=.35); cue(22.4,'tick',lvl=.3)
cue(23.5,'whoosh',lvl=.3); cue(24.74,'tick',lvl=.35); cue(26.0,'metal_bang',lvl=.4); cue(27.2,'metal_bang',lvl=.45); cue(28.04,'impact',lvl=.5)
cue(28.42,'steps',lvl=.35); cue(30.3,'heartbeat',lvl=.4); cue(31.48,'stinger',lvl=.45); cue(32.98,'whoosh',lvl=.3)
cue(33.84,'swish',lvl=.35); cue(35.62,'braam',lvl=.55,dur=1.8); cue(36.5,'impact',lvl=.7)
cue(38.4,'door_slam',lvl=.45); cue(39.84,'riser',lvl=.3,dur=1.0); cue(40.92,'impact',lvl=.5); cue(41.0,'crowd',lvl=.25,dur=2.4)
cue(44.28,'swish',lvl=.35); cue(45.08,'pop',lvl=.45); cue(45.88,'pop',lvl=.45); cue(46.7,'steps',lvl=.35); cue(47.6,'pop',lvl=.4)
cue(48.82,'metal_bang',lvl=.55); cue(48.9,'impact',lvl=.8); cue(49.4,'crowd',lvl=.4,dur=2.2); cue(50.6,'ding',lvl=.5)
cue(51.88,'swish',lvl=.35); cue(52.1,'pop',lvl=.4); cue(52.4,'pop',lvl=.4); cue(52.7,'pop',lvl=.4); cue(54.4,'ding',lvl=.35)
cue(55.12,'whoosh',lvl=.3); cue(55.5,'tick',lvl=.25); cue(56.0,'tick',lvl=.25); cue(56.34,'pop',lvl=.55); cue(58.06,'swish',lvl=.4); cue(59.62,'stinger',lvl=.5)
cue(60.6,'swish',lvl=.35); cue(61.32,'metal_bang',lvl=.3); cue(62.4,'pop',lvl=.5); cue(62.8,'impact',lvl=.45)
json.dump(C, open('cues.json','w')); print(len(C))
