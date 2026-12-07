import json, re
R = {'hook':0.0,'counter':4.7,'idea':10.66,'path':17.02,'theft':23.48,'grow':28.98,'copy':34.02,'wall':41.2,'corner':45.34,'rules':53.1,'flood':58.9,'end':64.4}
names = list(R); END = 69.91
tk = open('/home/claude/work/kit_test/src/videos/02_piggly/takes.ts').read()
shots = []
for i, n in enumerate(names):
    st = R[n]; en = R[names[i+1]] if i+1 < len(names) else END
    offs = sorted({0.0} | {float(x) for x in re.findall(r"R\.%s \+ ([\d.]+)" % n, tk)})
    shots.append({'start': st, 'dur': en - st, 'cuts': offs, 'setups': [{} for _ in offs]})
json.dump({'shots': shots}, open('timeline.json', 'w'))
I = {n: i for i, n in enumerate(names)}
C = [["score", [[0,0,3],[1,0,1],[2,0,2],[3,0,3],[4,0,2],[5,0,3],[6,0,3],[7,0,4],[8,0,4],[9,0,3],[10,0,1],[11,0,1],[11,4.0,2]], 104],
     ["bed",0,4,"room",.10],["bed",11,11,"room",.10],["autocuts",.22]]
def at(sn, tabs, name, **kw): C.append([I[sn], tabs - R[sn], name, kw])
at('hook',0.0,'impact',lvl=.9); at('hook',0.15,'door_slam',lvl=.8,wet=.3)
at('counter',4.8,'ding',lvl=.5); at('counter',7.0,'steps',lvl=.4,n=5,rate=3,wet=.3); at('counter',9.0,'tick',lvl=.35)
at('idea',13.8,'pop',lvl=.6); at('idea',13.85,'ding',lvl=.45)
at('path',17.1,'lock_click',lvl=.7); at('path',18.64,'pop',lvl=.4); at('path',19.0,'steps',lvl=.45,n=8,rate=3.5,wet=.3)
at('theft',23.48,'stinger',lvl=.5); at('theft',25.5,'swish',lvl=.4); at('theft',28.26,'ding',lvl=.55)
for t in (28.98, 30.18, 32.22): at('grow',t,'pop',lvl=.6)
at('grow',32.22,'impact',lvl=.6,sub=55)
for t in (37.86, 38.86, 40.08): at('copy',t,'pop',lvl=.55)
at('wall',41.2,'braam',lvl=.7,dur=1.8); at('wall',41.5,'crowd',lvl=.3,dur=3.0); at('wall',44.46,'impact',lvl=.6,sub=45)
at('corner',45.5,'heartbeat',lvl=.5,bpm=90,beats=4); at('corner',49.0,'riser',lvl=.6,dur=2.7); at('corner',51.74,'impact',lvl=.9); at('corner',51.8,'pop',lvl=.5)
at('rules',53.4,'metal_bang',lvl=.6); at('rules',53.9,'metal_bang',lvl=.45); at('rules',56.42,'braam',lvl=.6,dur=1.5)
at('flood',58.9,'crowd',lvl=.35,dur=3.0); at('flood',60.9,'impact',lvl=.8,sub=40); at('flood',61.2,'heartbeat',lvl=.5,bpm=60,beats=3)
at('end',64.6,'swish',lvl=.3); at('end',67.52,'ding',lvl=.5)
json.dump(C, open('cues.json','w')); print(len(C), 'cues', [len(s['cuts']) for s in shots])
