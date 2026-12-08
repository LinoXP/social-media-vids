import json, re
tl = open('/home/claude/work/kit_test/src/videos/03_market/timeline.ts').read()
R = json.loads(re.search(r'SHOT_REAL: Record<string, number> = (\{[^}]*\})', tl).group(1))
names = list(R); END = 65.13
tk = open('/home/claude/work/kit_test/src/videos/03_market/takes.ts').read()
shots = []
for i, n in enumerate(names):
    st = R[n]; en = R[names[i+1]] if i+1 < len(names) else END
    offs = sorted({0.0} | {float(x) for x in re.findall(r"R\.%s \+ ([\d.]+)" % n, tk)})
    shots.append({'start': st, 'dur': en - st, 'cuts': offs, 'setups': [{} for _ in offs]})
json.dump({'shots': shots}, open('timeline.json', 'w'))
I = {n: i for i, n in enumerate(names)}
C = [["score", [[0,0,4],[1,0,2],[2,0,3],[3,0,3],[5,0,3],[6,0,2],[7,0,1],[8,0,2],[10,0,3],[11,0,2],[12,0,4],[13,0,3],[14,0,4],[15,0,2]], 96],
     ["bed",0,6,"room",.10],["bed",7,15,"room",.07],["autocuts",.22]]
def at(sn, tabs, name, **kw): C.append([I[sn], tabs - R[sn], name, kw])
def W(t): return [n for n in names if R[n] <= t][-1]
def cue(t, name, **kw): at(W(t), t, name, **kw)
cue(0.0,'bang_door',lvl=.9); cue(0.05,'impact',lvl=.8); cue(0.4,'growl',lvl=.5)
cue(2.38,'braam',lvl=.6,dur=1.6); cue(3.0,'crowd',lvl=.25,dur=4.0); cue(5.64,'growl',lvl=.4)
cue(8.28,'stinger',lvl=.6); cue(11.4,'lock_click',lvl=.7); cue(13.0,'metal_bang',lvl=.5)
cue(15.48,'bang_door',lvl=.7); cue(16.6,'bang_door',lvl=.6); cue(17.2,'growl',lvl=.5); cue(18.5,'metal_bang',lvl=.6)
cue(20.82,'metal_bang',lvl=.7); cue(21.2,'swish',lvl=.4)
cue(21.98,'stinger',lvl=.6); cue(23.6,'static',lvl=.25,dur=1.2); cue(26.28,'pop',lvl=.5)
cue(28.68,'riser',lvl=.4,dur=1.6); cue(30.3,'pop',lvl=.5); cue(32.48,'ding',lvl=.45)
cue(33.2,'stinger',lvl=.6); cue(35.12,'buzz',lvl=.5,dur=0.6); cue(35.3,'impact',lvl=.7,sub=40)
cue(37.74,'tick',lvl=.4); cue(39.98,'pop',lvl=.55); cue(42.18,'swish',lvl=.35)
cue(44.98,'stinger',lvl=.6); cue(45.3,'steps',lvl=.45,n=6,rate=2.6,wet=.4); cue(47.82,'lock_click',lvl=.6)
cue(50.42,'heartbeat',lvl=.45,bpm=58,beats=3); cue(50.6,'breath',lvl=.4)
cue(53.6,'bang_door',lvl=.6); cue(54.3,'bang_door',lvl=.55); cue(54.72,'bang_door',lvl=.6)
cue(57.44,'heartbeat',lvl=.5,bpm=80,beats=4)
cue(58.98,'tick',lvl=.4); cue(59.96,'impact',lvl=.6,sub=45)
cue(62.16,'metal_bang',lvl=.4); cue(62.5,'riser',lvl=.5,dur=2.4); cue(64.9,'impact',lvl=.8)
json.dump(C, open('cues.json','w')); print(len(C))
