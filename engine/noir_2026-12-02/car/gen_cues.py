import json
TL = json.load(open('timeline.json')); sh = TL['shots']
# score intensity plan: tense, drop at the twist (roof goes under), back up for the question
C = [["score", [[0,0,4],[1,0,3],[3,0,3],[5,0,2],[7,0,3],[9,0,3],[11,0,4],[13,0,4],[15,0,4],[16,0,3],[17,0,4],[18,0,.5],[19,0,1],[20,0,2],[21,0,3]], 96],
     ["bed",0,17,"lake",.2],["bed",18,21,"lake",.25],["autocuts",.3]]
def at(i,t,name,**kw): C.append([i,t,name,kw])
at(0,0,'impact',lvl=1); at(0,0,'splash',lvl=1,wet=.35); at(0,.5,'gurgle',lvl=.5,dur=2.5)
at(1,.2,'skid',lvl=.7,dur=1.5,pan=-.3)
at(2,0,'splash',lvl=.85); at(2,1.0,'gurgle',lvl=.45,dur=2)
at(3,0,'gurgle',lvl=.5,dur=1.6,pan=.4)
at(4,.4,'tick',lvl=.4); at(4,.7,'tick',lvl=.4); at(4,1.0,'tick',lvl=.4)
at(6,0,'heartbeat',lvl=.7,bpm=100,beats=6)
at(7,sh[7]['cuts'][1]+.2,'lock_click',lvl=.8)
at(8,.2,'metal_bang',lvl=.45); at(8,.9,'metal_bang',lvl=.5)
at(9,0,'breath',lvl=.4,n=3,rate=2); at(9,.5,'stinger',lvl=.6)
at(10,1.2,'motor',lvl=.45,dur=1.6,down=True)
at(11,0,'motor',lvl=.4,dur=2.0,down=True)
at(12,0,'motor',lvl=.45,dur=1.6,down=True)
at(13,0,'gurgle',lvl=.6,dur=3.0)
at(14,0,'heartbeat',lvl=.9,bpm=125,beats=5)
at(15,.2,'lock_click',lvl=.7); at(15,1.4,'whoosh',lvl=.6,dur=.8,up=True); at(15,2.4,'splash',lvl=.5)
at(16,.2,'whoosh',lvl=.5,dur=.7,up=True)
at(17,0,'riser',lvl=.5,dur=1.2); at(17,.6,'gurgle',lvl=.9,dur=2.4); at(17,.8,'impact',lvl=.8,sub=40)
at(18,.3,'breath',lvl=.5,n=4,rate=2.2)
at(20,0,'heartbeat',lvl=.7,bpm=80,beats=5)
at(21,sh[21]['cuts'][2],'riser',lvl=.5,dur=1.4)
for i, s in enumerate(sh):
    for j, S in enumerate(s['setups']):
        if S['k'] == 'rule': at(i, s['cuts'][j], 'braam', lvl=.75, dur=1.8); at(i, s['cuts'][j] + .05, 'pop', lvl=.4)
        if S['k'] == 'big': at(i, s['cuts'][j], 'impact', lvl=.75, sub=55)
json.dump(C, open('cues.json', 'w')); print(len(C), 'cues')
