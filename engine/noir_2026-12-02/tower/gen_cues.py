import json
TL = json.load(open('timeline.json')); sh = TL['shots']
C = [["score", [[0,0,3],[1,0,1],[2,0,3],[4,0,2],[5,0,4],[6,0,2],[8,0,3],[10,0,2],[12,0,3],[14,0,3],[15,0,2],[17,0,0],[17,2.2,0],[18,0,3],[19,0,4],[20,0,1.5],[21,0,4],[22,0,4]], 100],
     ["bed",0,7,"room",.12],["bed",8,22,"stair",.16],["autocuts",.33]]
def at(i,t,name,**kw): C.append([i,t,name,kw])
at(0,0,'impact',lvl=1); at(0,0,'bang_door',lvl=.8,pan=.2); at(0,.3,'growl',lvl=.6,pan=-.3,wet=.4)
at(1,0,'ding',lvl=.5,pan=-.4)
at(2,.1,'fire_alarm',lvl=.3,dur=14,wet=.35); at(2,0,'impact',lvl=.7)
at(3,0,'motor',lvl=.45,dur=2.6); at(3,.2,'whoosh',lvl=.6,dur=1.2,up=False)
at(5,0,'stinger',lvl=.9); at(5,.35,'growl',lvl=.7,wet=.5,hall=True); at(5,.8,'bang_door',lvl=.7,pan=.4)
at(7,0,'steps',lvl=.6,n=10,rate=5,wet=.45,hall=True)
at(8,0,'steps',lvl=.5,n=8,rate=4.5,wet=.45,hall=True)
at(10,.1,'door_slam',lvl=1,wet=.45,hall=True); at(10,.7,'lock_click',lvl=.7)
at(11,.4,'lock_click',lvl=.6,pan=.3); at(11,.6,'metal_bang',lvl=.35,pan=.3); at(11,1.0,'heartbeat',lvl=.8,bpm=118,beats=4)
at(14,.1,'lock_click',lvl=.6,pan=.3); at(14,.3,'metal_bang',lvl=.3,pan=.3); at(14,1.4,'lock_click',lvl=.6,pan=-.3); at(14,1.6,'metal_bang',lvl=.3,pan=-.3); at(14,2.4,'breath',lvl=.45,n=3)
at(16,0,'static',lvl=.3,dur=1.6)
at(17,1.1,'lock_click',lvl=.8,wet=.6,hall=True,pan=-.5); at(17,1.25,'lock_click',lvl=.6,wet=.6,hall=True,pan=.5); at(17,1.45,'lock_click',lvl=.45,wet=.7,hall=True,pan=-.2); at(17,1.7,'lock_click',lvl=.35,wet=.7,hall=True,pan=.3)
at(18,0,'braam',lvl=.9)
at(19,0,'growl',lvl=.8,wet=.55,hall=True,pan=-.4); at(19,.5,'bang_door',lvl=.6,pan=.5,wet=.5,hall=True)
at(20,0,'steps',lvl=.55,n=6,rate=2.6,wet=.65,hall=True); at(20,.3,'heartbeat',lvl=.9,bpm=140,beats=5); at(20,.4,'breath',lvl=.4,n=3,rate=2.2)
at(21,0,'riser',lvl=.75,dur=max(1.5,sh[21]['dur']+.2))
at(22,0,'impact',lvl=1); at(22,0,'bang_door',lvl=.85,pan=.2); at(22,.25,'growl',lvl=.7,wet=.4)
# rule cards and big numbers: hits at the setup start
for i, s in enumerate(sh):
    for j, S in enumerate(s['setups']):
        if S['k'] == 'rule': at(i, s['cuts'][j], 'braam', lvl=.75, dur=1.8); at(i, s['cuts'][j] + .05, 'pop', lvl=.4)
        if S['k'] == 'big': at(i, s['cuts'][j], 'impact', lvl=.75, sub=55)
json.dump(C, open('cues.json', 'w')); print(len(C), 'cues')
