import json, re
tl = open('/home/claude/work/kit_test/src/videos/14_bolt/timeline.ts').read()
R = json.loads(re.search(r'SHOT_REAL: Record<string, number> = (\{[^}]*\})', tl).group(1))
names = list(R); END = 62.18
tk = open('/home/claude/work/kit_test/src/videos/14_bolt/takes.ts').read()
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
C[0] = ["score", [[0,0,4],[1,0,3],[2,0,3],[3,0,4],[4,0,2],[5,0,4],[6,0,3],[7,0,3],[8,0,2],[9,0,3],[10,0,3],[11,0,2],[12,0,4]], 100]
C[1] = ["bed",1,8,"rain",.10]; C.append(["bed",10,12,"rain",.10])
cue(0.0,'thunder',lvl=.55,dur=3.0,near=0.0); cue(2.9,'heartbeat',lvl=.35)
for t,l in [(5.64,.85),(17.22,.95),(29.26,.95),(39.86,.8),(48.98,.9),(58.7,.8)]: cue(t,'thunder',lvl=l,dur=3.2); cue(t,'impact',lvl=.5)
cue(9.88,'swish',lvl=.35); cue(10.5,'pop',lvl=.5); cue(11.6,'steps',lvl=.4); cue(13.72,'door_slam',lvl=.4)
cue(14.62,'pop',lvl=.5); cue(15.56,'stinger',lvl=.4); cue(18.32,'tick',lvl=.35)
cue(22.0,'swish',lvl=.35); cue(23.68,'metal_bang',lvl=.35); cue(24.78,'lock_click',lvl=.45)
cue(25.76,'whoosh',lvl=.3); cue(27.04,'rev_hit',lvl=.4); cue(28.4,'braam',lvl=.45,dur=1.0); cue(29.5,'static',lvl=.35,dur=1.0)
cue(32.52,'pop',lvl=.5); cue(34.34,'swish',lvl=.35); cue(37.4,'tick',lvl=.35)
cue(38.66,'whoosh',lvl=.35); cue(41.42,'steps',lvl=.4); cue(42.28,'door_slam',lvl=.45)
cue(42.96,'pop',lvl=.5); cue(44.0,'tick',lvl=.35); cue(44.5,'tick',lvl=.35); cue(45.0,'tick',lvl=.35); cue(45.5,'tick',lvl=.35); cue(46.0,'ding',lvl=.4)
cue(47.08,'swish',lvl=.3); cue(48.2,'riser',lvl=.3,dur=0.8)
cue(50.34,'whoosh',lvl=.3); cue(52.16,'impact',lvl=.5); cue(53.8,'steps',lvl=.4)
cue(56.0,'swish',lvl=.35); cue(57.5,'heartbeat',lvl=.45); cue(61.64,'pop',lvl=.5); cue(61.9,'impact',lvl=.45)
json.dump(C, open('cues.json','w')); print(len(C))
