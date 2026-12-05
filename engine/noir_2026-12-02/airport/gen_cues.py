import json
TL = json.load(open('timeline.json')); sh = TL['shots']
C = [["score", [[0,0,3.5],[1,0,1.5],[2,0,2.5],[3,0,2],[4,0,2],[6,0,2.5],[7,0,3.5],[8,0,1.5],[9,0,1],[10,0,2],[11,0,2.5],[12,0,4],[13,0,3],[14,0,4],[15,0,2],[16,0,3],[17,0,1],[18,0,0],[18,1.0,4],[19,0,4]], 100],
     ["bed",0,19,"room",.1],["autocuts",.33]]
def at(i,t,name,**kw): C.append([i,t,name,kw])
at(0,0,'impact',lvl=1); at(0,0,'bang_door',lvl=.8,pan=.2); at(0,.3,'growl',lvl=.65,wet=.4)
at(1,0,'crowd',lvl=.4,dur=3.0); at(1,1.2,'ding',lvl=.4,pan=-.4)
at(2,1.4,'stinger',lvl=.8)
at(4,0,'motor',lvl=.4,dur=2.0,down=False)
at(5,0,'whoosh',lvl=.6,dur=1.2)
at(7,0,'impact',lvl=.8); at(7,.2,'growl',lvl=.6,wet=.5,hall=True)
at(9,0,'steps',lvl=.5,n=10,rate=4,wet=.55,hall=True)
at(11,.6,'fire_alarm',lvl=.25,dur=5,wet=.4)
at(12,0,'crowd',lvl=.55,dur=3.0)
at(14,.4,'heartbeat',lvl=.85,bpm=125,beats=4)
at(16,.3,'whoosh',lvl=.5,dur=1.4,up=False)
at(17,.2,'breath',lvl=.45,n=3,rate=2)
at(18,1.0,'growl',lvl=.75,wet=.55,hall=True,pan=-.4); at(18,0,'riser',lvl=.7,dur=max(1.5,sh[18]['dur']+.4))
at(19,0,'impact',lvl=1); at(19,.1,'bang_door',lvl=.85,pan=.2); at(19,.3,'growl',lvl=.7,wet=.4)
for i, s in enumerate(sh):
    for j, S in enumerate(s['setups']):
        if S['k'] == 'rule': at(i, s['cuts'][j], 'braam', lvl=.75, dur=1.8); at(i, s['cuts'][j] + .05, 'pop', lvl=.4)
        if S['k'] == 'big': at(i, s['cuts'][j], 'impact', lvl=.75, sub=55)
        if S['k'] == 'edoor' and S.get('bar') is not None: at(i, s['cuts'][j] + S['bar'] + .3, 'door_slam', lvl=.8)
json.dump(C, open('cues.json', 'w')); print(len(C), 'cues')
