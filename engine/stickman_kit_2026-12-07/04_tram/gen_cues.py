import json, re
tl = open('/home/claude/work/kit_test/src/videos/04_tram/timeline.ts').read()
R = json.loads(re.search(r'SHOT_REAL: Record<string, number> = (\{[^}]*\})', tl).group(1))
names = list(R); END = 66.08
tk = open('/home/claude/work/kit_test/src/videos/04_tram/takes.ts').read()
shots = []
for i, n in enumerate(names):
    st = R[n]; en = R[names[i+1]] if i+1 < len(names) else END
    offs = sorted({0.0} | {float(x) for x in re.findall(r"R\.%s \+ ([\d.]+)" % n, tk)})
    shots.append({'start': st, 'dur': en - st, 'cuts': offs, 'setups': [{} for _ in offs]})
json.dump({'shots': shots}, open('timeline.json', 'w'))
I = {n: i for i, n in enumerate(names)}
C = [["score", [[0,0,4],[1,0,3],[2,0,3],[3,0,3],[4,0,2],[5,0,2],[6,0,2],[7,0,1],[8,0,2],[9,0,2],[10,0,3],[11,0,3],[12,0,4],[13,0,3],[14,0,4],[15,0,4],[16,0,3]], 90],
     ["bed",0,16,"stair",.16],["autocuts",.2]]
def at(sn, tabs, name, **kw): C.append([I[sn], tabs - R[sn], name, kw])
def W(t): return [n for n in names if R[n] <= t][-1]
def cue(t, name, **kw): at(W(t), t, name, **kw)
cue(0.0,'door_slam',lvl=.8); cue(0.05,'impact',lvl=.8)
cue(1.5,'whoosh',lvl=.6,dur=1.6); cue(3.4,'buzz',lvl=.5,dur=0.5); cue(3.58,'metal_bang',lvl=.7); cue(3.7,'motor',lvl=.5,dur=2.2,down=True)
cue(5.56,'impact',lvl=.7,sub=40); cue(9.16,'stinger',lvl=.6); cue(11.78,'whoosh',lvl=.5,dur=1.4)
cue(12.4,'steps',lvl=.4,n=6,rate=2.4,wet=.5); cue(12.96,'braam',lvl=.5,dur=1.6)
cue(17.66,'stinger',lvl=.55); cue(20.44,'swish',lvl=.4); cue(26.62,'pop',lvl=.4)
cue(27.52,'stinger',lvl=.55); cue(28.62,'pop',lvl=.5); cue(28.9,'pop',lvl=.45); cue(31.96,'breath',lvl=.35)
cue(34.78,'stinger',lvl=.55); cue(36.58,'swish',lvl=.35); cue(39.18,'ding',lvl=.4)
cue(40.04,'stinger',lvl=.55); cue(40.6,'whoosh',lvl=.5,dur=1.2); cue(41.36,'pop',lvl=.5)
cue(44.2,'heartbeat',lvl=.45,bpm=56,beats=3); cue(46.7,'breath',lvl=.3)
cue(49.66,'riser',lvl=.4,dur=2.5); cue(54.7,'impact',lvl=.7,sub=45)
cue(55.9,'heartbeat',lvl=.5,bpm=50,beats=3); cue(58.52,'whoosh',lvl=.5,dur=1.4); cue(59.36,'ding',lvl=.35)
cue(61.86,'door_slam',lvl=.6); cue(63.6,'riser',lvl=.5,dur=2.2); cue(65.9,'impact',lvl=.8)
json.dump(C, open('cues.json','w')); print(len(C))
