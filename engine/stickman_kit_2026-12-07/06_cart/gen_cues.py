import json, re
tl = open('/home/claude/work/kit_test/src/videos/06_cart/timeline.ts').read()
R = json.loads(re.search(r'SHOT_REAL: Record<string, number> = (\{[^}]*\})', tl).group(1))
names = list(R); END = 68.81
tk = open('/home/claude/work/kit_test/src/videos/06_cart/takes.ts').read()
shots = []
for i, n in enumerate(names):
    st = R[n]; en = R[names[i+1]] if i+1 < len(names) else END
    offs = sorted({0.0} | {float(x) for x in re.findall(r"R\.%s \+ ([\d.]+)" % n, tk)})
    shots.append({'start': st, 'dur': en - st, 'cuts': offs, 'setups': [{} for _ in offs]})
json.dump({'shots': shots}, open('timeline.json', 'w'))
I = {n: i for i, n in enumerate(names)}
C = [["score", [[0,0,2],[1,0,2],[2,0,2],[3,0,2],[4,0,3],[5,0,3],[6,0,1],[7,0,2],[8,0,2],[9,0,3],[10,0,3],[11,0,4],[12,0,4],[13,0,2]], 108],
     ["bed",0,13,"room",.07],["autocuts",.2]]
def at(sn, tabs, name, **kw): C.append([I[sn], tabs - R[sn], name, kw])
def W(t): return [n for n in names if R[n] <= t][-1]
def cue(t, name, **kw): at(W(t), t, name, **kw)
cue(0.0,'pop',lvl=.6); cue(0.12,'ding',lvl=.45); cue(5.0,'stinger',lvl=.45)
cue(10.72,'ding',lvl=.4); cue(14.7,'impact',lvl=.5,sub=60); cue(17.0,'swish',lvl=.35)
cue(19.22,'steps',lvl=.35,n=6,rate=3,wet=.2); cue(22.72,'pop',lvl=.4)
cue(25.46,'ding',lvl=.5); cue(27.16,'pop',lvl=.5); cue(28.56,'metal_bang',lvl=.45); cue(29.0,'pop',lvl=.45)
cue(31.38,'metal_bang',lvl=.5); cue(32.0,'metal_bang',lvl=.4); cue(36.3,'riser',lvl=.4,dur=1.4); cue(37.36,'impact',lvl=.6)
cue(38.26,'steps',lvl=.4,n=4,rate=3,wet=.2); cue(38.6,'stinger',lvl=.4)
cue(43.68,'swish',lvl=.4); cue(45.5,'impact',lvl=.45,sub=70)
cue(47.6,'pop',lvl=.5); cue(48.0,'motor',lvl=.2,dur=3.0); cue(53.18,'ding',lvl=.5)
cue(56.5,'pop',lvl=.55); cue(57.2,'crowd',lvl=.25,dur=3.0)
cue(60.68,'ding',lvl=.5); cue(61.0,'pop',lvl=.45); cue(61.4,'pop',lvl=.4); cue(63.56,'impact',lvl=.7)
cue(65.6,'swish',lvl=.3); cue(67.94,'stinger',lvl=.45); cue(68.6,'impact',lvl=.6)
json.dump(C, open('cues.json','w')); print(len(C))
