import json
TL = json.load(open('timeline.json')); sh = TL['shots']
C = [["score", [[0,0,3],[1,0,1],[2,0,1.5],[3,0,2.5],[4,0,3.5],[5,0,2],[7,0,2.5],[8,0,1],[9,0,2],[10,0,3],[12,0,4],[13,0,2],[15,0,3],[16,0,3.5],[17,0,1.5],[19,0,1],[20,0,0],[20,1.0,4],[21,0,4],[22,0,4]], 96],
     ["bed",0,22,"room",.1],["autocuts",.33]]
def at(i,t,name,**kw): C.append([i,t,name,kw])
def horn(i, t0):
    for k in range(7): at(i, t0 + k*.32, 'horn', dur=.18, lvl=.55, wet=.5, hall=True)
    at(i, t0 + 7*.32 + .1, 'horn', dur=1.2, lvl=.6, wet=.5, hall=True)
at(0,0,'impact',lvl=1); at(0,.1,'growl',lvl=.7,wet=.4); at(0,.3,'motor',lvl=.5,dur=1.9,down=False); at(0,2.2,'door_slam',lvl=.9)
at(1,0,'whoosh',lvl=.5,dur=1.5)
at(3,1.2,'stinger',lvl=.6)
at(4,0,'impact',lvl=.9); at(4,.2,'growl',lvl=.75,wet=.55,hall=True); at(4,.4,'heartbeat',lvl=.8,bpm=110,beats=3)
at(8,0,'buzz',lvl=.35,dur=2.5); at(8,.6,'breath',lvl=.4,n=2)
horn(10, 0)
at(11,0,'crowd',lvl=.5,dur=3.0)
at(12,0,'stinger',lvl=.9); at(12,.3,'growl',lvl=.7,wet=.5,hall=True)
at(14,.4,'motor',lvl=.5,dur=2.2); at(14,2.5,'door_slam',lvl=1,wet=.4,hall=True)
at(15,0,'metal_bang',lvl=.6)
at(16,.1,'bang_door',lvl=.85,n=4,rate=3,wet=.4); at(16,.2,'growl',lvl=.6,wet=.4); at(16,1.3,'door_slam',lvl=.9)
at(18,0,'whoosh',lvl=.4,dur=1.2,up=False)
horn(20, .4); at(20,0,'heartbeat',lvl=.9,bpm=130,beats=4)
at(21,0,'crowd',lvl=.45,dur=3.0); at(21,1.4,'growl',lvl=.6,wet=.5,hall=True); at(21,2.6,'riser',lvl=.7,dur=2.2)
at(22,0,'impact',lvl=1); at(22,.1,'growl',lvl=.8,wet=.4)
for i, s in enumerate(sh):
    for j, S in enumerate(s['setups']):
        if S['k'] == 'rule': at(i, s['cuts'][j], 'braam', lvl=.75, dur=1.8); at(i, s['cuts'][j] + .05, 'pop', lvl=.4)
        if S['k'] == 'big': at(i, s['cuts'][j], 'impact', lvl=.75, sub=55)
json.dump(C, open('cues.json', 'w')); print(len(C), 'cues')
