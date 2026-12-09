import json, re
tl = open('/home/claude/work/kit_test/src/videos/05_meter/timeline.ts').read()
R = json.loads(re.search(r'SHOT_REAL: Record<string, number> = (\{[^}]*\})', tl).group(1))
names = list(R); END = 73.33
tk = open('/home/claude/work/kit_test/src/videos/05_meter/takes.ts').read()
shots = []
for i, n in enumerate(names):
    st = R[n]; en = R[names[i+1]] if i+1 < len(names) else END
    offs = sorted({0.0} | {float(x) for x in re.findall(r"R\.%s \+ ([\d.]+)" % n, tk)})
    shots.append({'start': st, 'dur': en - st, 'cuts': offs, 'setups': [{} for _ in offs]})
json.dump({'shots': shots}, open('timeline.json', 'w'))
I = {n: i for i, n in enumerate(names)}
C = [["score", [[0,0,3],[1,0,2],[2,0,2],[3,0,3],[4,0,3],[5,0,3],[6,0,4],[7,0,3],[8,0,4],[9,0,2],[10,0,3],[11,0,3],[12,0,3],[13,0,2]], 104],
     ["bed",0,13,"room",.06],["autocuts",.2]]
def at(sn, tabs, name, **kw): C.append([I[sn], tabs - R[sn], name, kw])
def W(t): return [n for n in names if R[n] <= t][-1]
def cue(t, name, **kw): at(W(t), t, name, **kw)
cue(0.0,'impact',lvl=.8); cue(0.14,'pop',lvl=.5); cue(4.58,'stinger',lvl=.5)
cue(5.9,'horn',lvl=.5); cue(6.6,'motor',lvl=.35,dur=2.5); cue(7.56,'horn',lvl=.4); cue(9.4,'steps',lvl=.35,n=6,rate=3,wet=.2)
cue(14.24,'tick',lvl=.4); cue(15.2,'tick',lvl=.35)
cue(20.16,'ding',lvl=.5); cue(21.7,'tick',lvl=.5); cue(22.0,'tick',lvl=.45)
cue(26.4,'pop',lvl=.4); cue(26.5,'ding',lvl=.45)
cue(28.18,'metal_bang',lvl=.5); cue(29.3,'metal_bang',lvl=.45); cue(30.96,'pop',lvl=.55); cue(31.6,'metal_bang',lvl=.45)
cue(35.96,'crowd',lvl=.35,dur=3.6); cue(36.0,'horn',lvl=.4); cue(39.78,'impact',lvl=.6,sub=50)
cue(42.02,'stinger',lvl=.55); cue(43.0,'steps',lvl=.45,n=6,rate=3.2,wet=.2)
cue(45.9,'swish',lvl=.4); cue(47.52,'impact',lvl=.5,sub=60)
cue(49.7,'ding',lvl=.5); cue(50.7,'metal_bang',lvl=.45)
cue(52.08,'pop',lvl=.5); cue(53.2,'ding',lvl=.35); cue(55.4,'motor',lvl=.3,dur=2.0)
cue(58.22,'pop',lvl=.45); cue(58.6,'pop',lvl=.4); cue(60.12,'ding',lvl=.5)
cue(61.2,'riser',lvl=.45,dur=2.8); cue(64.06,'impact',lvl=.6); cue(67.76,'pop',lvl=.5)
cue(68.7,'tick',lvl=.4); cue(71.5,'stinger',lvl=.5); cue(73.0,'impact',lvl=.7)
json.dump(C, open('cues.json','w')); print(len(C))
