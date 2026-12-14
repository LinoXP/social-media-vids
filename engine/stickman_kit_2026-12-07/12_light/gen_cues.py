import json, re
tl = open('/home/claude/work/kit_test/src/videos/12_light/timeline.ts').read()
R = json.loads(re.search(r'SHOT_REAL: Record<string, number> = (\{[^}]*\})', tl).group(1))
names = list(R); END = 73.73
tk = open('/home/claude/work/kit_test/src/videos/12_light/takes.ts').read()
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
C[0] = ["score", [[0,0,3],[1,0,4],[2,0,4],[3,0,2],[4,0,2],[5,0,3],[6,0,2],[7,0,2],[8,0,4],[9,0,3],[10,0,3],[11,0,3],[12,0,3],[13,0,2]], 102]
C[1] = ["bed",0,13,"room",.06]
cue(0.0,'pop',lvl=.45); cue(0.14,'impact',lvl=.6); cue(1.35,'ding',lvl=.4); cue(4.0,'motor',lvl=.3,dur=2.0); cue(5.5,'whoosh',lvl=.35); cue(6.28,'ding',lvl=.5)
cue(7.08,'horn',lvl=.35); cue(7.64,'motor',lvl=.3,dur=2.5); cue(8.3,'steps',lvl=.3); cue(9.5,'horn',lvl=.3); cue(10.2,'crowd',lvl=.3,dur=3.0); cue(11.92,'whoosh',lvl=.35)
cue(14.4,'impact',lvl=.6); cue(15.76,'motor',lvl=.35,dur=1.5); cue(16.0,'horn',lvl=.35)
cue(17.86,'swish',lvl=.35); cue(19.84,'ding',lvl=.45); cue(20.6,'pop',lvl=.5); cue(21.3,'tick',lvl=.35); cue(22.0,'tick',lvl=.35); cue(23.44,'riser',lvl=.3,dur=0.9)
cue(24.34,'stinger',lvl=.45); cue(27.4,'ding',lvl=.4); cue(28.0,'motor',lvl=.3,dur=2.0); cue(30.0,'swish',lvl=.35)
cue(30.94,'swish',lvl=.35); cue(32.96,'lock_click',lvl=.55); cue(34.5,'lock_click',lvl=.55); cue(35.2,'ding',lvl=.35)
cue(36.26,'whoosh',lvl=.3); cue(37.28,'lock_click',lvl=.45); cue(38.4,'pop',lvl=.4)
cue(40.38,'heartbeat',lvl=.45); cue(41.98,'lock_click',lvl=.6); cue(42.2,'braam',lvl=.45,dur=1.2); cue(42.8,'impact',lvl=.75); cue(42.85,'metal_bang',lvl=.5); cue(43.18,'horn',lvl=.4)
cue(45.76,'swish',lvl=.35); cue(47.0,'tick',lvl=.3); cue(49.4,'riser',lvl=.35,dur=1.2); cue(50.64,'impact',lvl=.6); cue(50.7,'ding',lvl=.55)
cue(50.9,'swish',lvl=.35); cue(53.5,'whoosh',lvl=.35); cue(54.6,'metal_bang',lvl=.35); cue(56.9,'lock_click',lvl=.5); cue(57.98,'stinger',lvl=.45); cue(58.8,'steps',lvl=.35); cue(60.0,'whoosh',lvl=.3)
cue(61.46,'pop',lvl=.5); cue(63.1,'ding',lvl=.55); cue(63.2,'crowd',lvl=.3,dur=1.5)
cue(64.74,'riser',lvl=.3,dur=1.0); cue(65.8,'impact',lvl=.5); cue(66.5,'motor',lvl=.3,dur=3.0); cue(67.4,'whoosh',lvl=.35)
cue(70.0,'swish',lvl=.35); cue(71.6,'ding',lvl=.5); cue(72.34,'heartbeat',lvl=.4); cue(72.96,'pop',lvl=.5); cue(73.4,'impact',lvl=.45)
json.dump(C, open('cues.json','w')); print(len(C))
