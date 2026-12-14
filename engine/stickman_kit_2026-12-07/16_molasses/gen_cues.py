import json, re
tl = open('/home/claude/work/kit_test/src/videos/16_molasses/timeline.ts').read()
R = json.loads(re.search(r'SHOT_REAL: Record<string, number> = (\{[^}]*\})', tl).group(1))
names = list(R); END = 65.11
tk = open('/home/claude/work/kit_test/src/videos/16_molasses/takes.ts').read()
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
C[0] = ["score", [[0,0,4],[1,0,2],[2,0,2],[3,0,3],[4,0,2],[5,0,4],[6,0,4],[7,0,4],[8,0,3],[9,0,2],[10,0,3],[11,0,3],[12,0,2],[13,0,2]], 100]
C[1] = ["bed",0,13,"stair",.07]
cue(0.0,'pop',lvl=.45); cue(0.1,'impact',lvl=.6); cue(1.16,'growl',lvl=.5,dur=2.5); cue(3.8,'whoosh',lvl=.5,dur=1.2); cue(6.52,'braam',lvl=.5,dur=1.4); cue(7.86,'impact',lvl=.75)
cue(8.98,'swish',lvl=.35); cue(10.84,'metal_bang',lvl=.35); cue(13.34,'pop',lvl=.45)
cue(15.18,'swish',lvl=.35); cue(16.58,'steps',lvl=.3); cue(17.0,'tick',lvl=.3); cue(17.8,'tick',lvl=.3)
cue(19.82,'swish',lvl=.35); cue(21.58,'pop',lvl=.45); cue(22.9,'stinger',lvl=.35)
cue(23.42,'whoosh',lvl=.3); cue(25.0,'ding',lvl=.35); cue(28.54,'crowd',lvl=.25,dur=1.5); cue(29.3,'growl',lvl=.55,dur=1.6); cue(30.02,'metal_bang',lvl=.3)
cue(30.68,'heartbeat',lvl=.45)
cue(32.14,'impact',lvl=.9); cue(32.2,'metal_bang',lvl=.7); cue(32.3,'braam',lvl=.6,dur=2.2)
for i in range(8): cue(33.7+i*0.12,'tick',lvl=.45)
cue(35.7,'whoosh',lvl=.6,dur=1.5); cue(36.6,'metal_bang',lvl=.6); cue(36.7,'impact',lvl=.7); cue(37.9,'door_slam',lvl=.5); cue(38.5,'impact',lvl=.5); cue(39.6,'crowd',lvl=.4,dur=2.0)
cue(41.8,'steps',lvl=.5,n=10,rate=6.0); cue(42.5,'breath',lvl=.35); cue(44.5,'riser',lvl=.3,dur=1.0); cue(45.62,'impact',lvl=.5)
cue(46.34,'braam',lvl=.4,dur=2.0); cue(48.06,'heartbeat',lvl=.35)
cue(49.88,'swish',lvl=.35); cue(51.68,'impact',lvl=.5); cue(51.7,'static',lvl=.3,dur=0.8)
cue(51.9,'whoosh',lvl=.3); cue(54.72,'metal_bang',lvl=.5); cue(56.5,'impact',lvl=.6); cue(56.55,'ding',lvl=.5)
cue(59.04,'swish',lvl=.35); cue(60.6,'lock_click',lvl=.5); cue(61.54,'pop',lvl=.45)
cue(63.14,'swish',lvl=.35); cue(64.36,'pop',lvl=.5); cue(64.7,'impact',lvl=.45)
json.dump(C, open('cues.json','w')); print(len(C))
