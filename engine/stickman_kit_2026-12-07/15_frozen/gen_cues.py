import json, re
tl = open('/home/claude/work/kit_test/src/videos/15_frozen/timeline.ts').read()
R = json.loads(re.search(r'SHOT_REAL: Record<string, number> = (\{[^}]*\})', tl).group(1))
names = list(R); END = 68.79
tk = open('/home/claude/work/kit_test/src/videos/15_frozen/takes.ts').read()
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
C[0] = ["score", [[0,0,3],[1,0,2],[2,0,3],[3,0,2],[4,0,3],[5,0,3],[6,0,4],[7,0,3],[8,0,4],[9,0,3],[10,0,2],[11,0,2]], 98]
C[1] = ["bed",0,2,"stair",.10]; C.append(["bed",3,9,"room",.06]); C.append(["bed",10,10,"stair",.10]); C.append(["bed",11,11,"room",.06])
cue(0.0,'pop',lvl=.45); cue(0.24,'impact',lvl=.5); cue(2.9,'whoosh',lvl=.4); cue(3.4,'swish',lvl=.4); cue(4.8,'static',lvl=.3,dur=0.8); cue(5.0,'ding',lvl=.45); cue(6.74,'riser',lvl=.3,dur=0.8); cue(7.56,'impact',lvl=.6); cue(7.6,'ding',lvl=.5)
cue(8.58,'whoosh',lvl=.35); cue(12.4,'steps',lvl=.3); cue(14.44,'tick',lvl=.3)
cue(15.48,'swish',lvl=.35); cue(17.18,'static',lvl=.35,dur=1.0); cue(17.52,'stinger',lvl=.4)
cue(20.12,'swish',lvl=.35); cue(21.24,'tick',lvl=.3); cue(22.28,'ding',lvl=.5)
cue(23.4,'swish',lvl=.35); cue(24.96,'braam',lvl=.4,dur=1.0); cue(26.38,'tick',lvl=.35); cue(26.9,'tick',lvl=.35); cue(27.4,'tick',lvl=.35); cue(28.84,'growl',lvl=.25,dur=0.8)
cue(29.32,'swish',lvl=.35); cue(30.58,'ding',lvl=.4); cue(32.26,'pop',lvl=.5); cue(32.6,'metal_bang',lvl=.3); cue(34.74,'swish',lvl=.4); cue(35.98,'pop',lvl=.4)
cue(36.76,'whoosh',lvl=.3); cue(38.8,'pop',lvl=.35); cue(40.08,'heartbeat',lvl=.4); cue(41.2,'impact',lvl=.75); cue(41.25,'braam',lvl=.45,dur=1.2)
cue(42.14,'swish',lvl=.35); cue(44.22,'pop',lvl=.4); cue(44.92,'motor',lvl=.3,dur=1.2); cue(45.62,'metal_bang',lvl=.55); cue(46.0,'static',lvl=.3,dur=1.0)
cue(47.5,'whoosh',lvl=.35); cue(50.92,'impact',lvl=.6); cue(51.0,'ding',lvl=.55); cue(51.3,'crowd',lvl=.3,dur=1.4)
cue(52.7,'swish',lvl=.35); cue(53.6,'pop',lvl=.45); cue(54.64,'steps',lvl=.35); cue(57.62,'pop',lvl=.4); cue(58.56,'pop',lvl=.4); cue(58.82,'pop',lvl=.4); cue(59.6,'crowd',lvl=.3,dur=1.8)
cue(61.92,'whoosh',lvl=.35); cue(64.48,'ding',lvl=.4)
cue(65.92,'swish',lvl=.35); cue(67.62,'pop',lvl=.5); cue(68.0,'impact',lvl=.45)
json.dump(C, open('cues.json','w')); print(len(C))
