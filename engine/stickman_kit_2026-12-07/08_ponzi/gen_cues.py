import json, re
tl = open('/home/claude/work/kit_test/src/videos/08_ponzi/timeline.ts').read()
R = json.loads(re.search(r'SHOT_REAL: Record<string, number> = (\{[^}]*\})', tl).group(1))
names = list(R); END = 65.67
tk = open('/home/claude/work/kit_test/src/videos/08_ponzi/takes.ts').read()
shots = []
for i, n in enumerate(names):
    st = R[n]; en = R[names[i+1]] if i+1 < len(names) else END
    offs = sorted({0.0} | {float(x) for x in re.findall(r"R\.%s \+ ([\d.]+)" % n, tk)})
    shots.append({'start': st, 'dur': en - st, 'cuts': offs, 'setups': [{} for _ in offs]})
json.dump({'shots': shots}, open('timeline.json', 'w'))
I = {n: i for i, n in enumerate(names)}
C = [["score", [[0,0,4],[1,0,3],[2,0,2],[3,0,3],[4,0,2],[5,0,3],[6,0,4],[7,0,4],[8,0,4],[9,0,4],[10,0,3],[11,0,2],[12,0,3],[13,0,3],[14,0,2]], 112],
     ["bed",0,14,"room",.06],["autocuts",.2]]
def at(sn, tabs, name, **kw): C.append([I[sn], tabs - R[sn], name, kw])
def W(t): return [n for n in names if R[n] <= t][-1]
def cue(t, name, **kw): at(W(t), t, name, **kw)
cue(0.0,'crowd',lvl=.45,dur=4.5); cue(0.12,'impact',lvl=.8); cue(4.44,'pop',lvl=.5)
cue(6.28,'ding',lvl=.55); cue(8.02,'pop',lvl=.5); cue(10.76,'swish',lvl=.35); cue(13.86,'lock_click',lvl=.4)
cue(19.22,'ding',lvl=.5); cue(19.78,'pop',lvl=.45); cue(23.18,'whoosh',lvl=.35,dur=1.0)
cue(25.56,'pop',lvl=.5); cue(25.9,'pop',lvl=.45); cue(26.2,'ding',lvl=.4)
cue(28.0,'crowd',lvl=.35,dur=4.6); cue(31.48,'tick',lvl=.35)
cue(33.0,'horn',lvl=.3); cue(33.3,'steps',lvl=.4,n=8,rate=4,wet=.2); cue(35.52,'crowd',lvl=.5,dur=2.0)
cue(36.22,'impact',lvl=.6); cue(37.36,'riser',lvl=.45,dur=3.0); cue(40.4,'impact',lvl=.7)
cue(42.36,'stinger',lvl=.6); cue(44.52,'braam',lvl=.5,dur=1.6)
cue(47.14,'heartbeat',lvl=.45,bpm=90,beats=4); cue(50.76,'impact',lvl=.6,sub=45); cue(53.86,'pop',lvl=.35)
cue(54.94,'swish',lvl=.35); cue(57.04,'pop',lvl=.4); cue(60.66,'impact',lvl=.8); cue(60.7,'ding',lvl=.4)
cue(61.68,'tick',lvl=.4); cue(62.68,'tick',lvl=.4); cue(64.78,'stinger',lvl=.5); cue(65.4,'impact',lvl=.6)
json.dump(C, open('cues.json','w')); print(len(C))
