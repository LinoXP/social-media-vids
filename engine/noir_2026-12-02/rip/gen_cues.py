import json
TL = json.load(open('timeline.json')); sh = TL['shots']
C = [["score", [[0,0,3],[2,0,3],[3,0,4],[5,0,3],[6,0,4],[8,0,3],[9,0,2],[11,0,2],[12,0,3],[14,0,3],[15,0,1],[16,0,2],[17,0,3],[18,0,3],[19,0,.5],[20,0,3]], 92],
     ["bed",0,20,"surf",.24],["autocuts",.3]]
def at(i,t,name,**kw): C.append([i,t,name,kw])
at(0,0,'impact',lvl=.8); at(0,.3,'gull',lvl=.25); at(1,.8,'gull',lvl=.2,pan=.4)
at(2,0,'whoosh',lvl=.6,dur=1.6,up=False); at(2,.6,'heartbeat',lvl=.6,bpm=100,beats=4)
at(3,0,'splash',lvl=.5,dur=1.0); at(3,.3,'breath',lvl=.45,n=2,rate=2.4)
at(4,0,'stinger',lvl=.55)
at(6,.6,'splash',lvl=.45,dur=1.0)
at(8,0,'breath',lvl=.5,n=4,rate=1.8)
at(10,0,'whoosh',lvl=.45,dur=1.0)
at(12,1.2,'swish',lvl=.5)
at(13,0,'splash',lvl=.35,dur=1.0)
at(15,0,'ding',lvl=.35)
at(16,0,'stinger',lvl=.6); at(16,.5,'heartbeat',lvl=.75,bpm=115,beats=5)
at(17,0,'splash',lvl=.4,dur=1.0)
at(19,0,'gull',lvl=.2,pan=-.3)
at(20,sh[20]['cuts'][2],'riser',lvl=.5,dur=1.4)
for i, s in enumerate(sh):
    for j, S in enumerate(s['setups']):
        if S['k'] == 'rule': at(i, s['cuts'][j], 'braam', lvl=.7, dur=1.8); at(i, s['cuts'][j] + .05, 'pop', lvl=.4)
        if S['k'] == 'big': at(i, s['cuts'][j], 'impact', lvl=.7, sub=55)
json.dump(C, open('cues.json', 'w')); print(len(C), 'cues')
