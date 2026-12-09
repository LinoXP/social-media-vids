import json, re
tl = open('/home/claude/work/kit_test/src/videos/09_bread/timeline.ts').read()
R = json.loads(re.search(r'SHOT_REAL: Record<string, number> = (\{[^}]*\})', tl).group(1))
names = list(R); END = 68.43
tk = open('/home/claude/work/kit_test/src/videos/09_bread/takes.ts').read()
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
cue(0.0,'pop',lvl=.45); cue(3.88,'impact',lvl=.8); cue(3.9,'stinger',lvl=.5)
cue(8.14,'ding',lvl=.35); cue(14.08,'pop',lvl=.45); cue(14.4,'ding',lvl=.4)
cue(19.72,'swish',lvl=.4); cue(20.98,'braam',lvl=.6,dur=2.0); cue(22.86,'impact',lvl=.8); cue(23.0,'static',lvl=.35,dur=2.0)
cue(28.76,'metal_bang',lvl=.45); cue(29.36,'swish',lvl=.4); cue(30.32,'pop',lvl=.45)
cue(32.42,'impact',lvl=.5,sub=60); cue(36.68,'ding',lvl=.45)
cue(41.08,'riser',lvl=.4,dur=1.1); cue(42.24,'impact',lvl=.6); cue(42.3,'ding',lvl=.5)
cue(45.24,'tick',lvl=.35); cue(47.98,'pop',lvl=.55); cue(51.16,'pop',lvl=.45); cue(52.0,'crowd',lvl=.25,dur=2.0)
cue(53.72,'stinger',lvl=.6); cue(57.1,'impact',lvl=.8); cue(57.2,'metal_bang',lvl=.5); cue(60.98,'tick',lvl=.4)
cue(61.84,'crowd',lvl=.45,dur=3.0); cue(64.52,'ding',lvl=.45); cue(67.8,'pop',lvl=.5); cue(68.2,'impact',lvl=.5)
json.dump(C, open('cues.json','w')); print(len(C))
