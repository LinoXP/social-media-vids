import json
TL = json.load(open('timeline.json')); sh = TL['shots']
C = [["score", [[0,0,4],[1,0,3],[2,0,1],[3,0,3],[4,0,2],[6,0,2],[7,0,2],[8,0,3],[9,0,4],[10,0,1],[11,0,0.5],[12,0,1],[13,0,2],[14,0,4],[15,0,2],[17,0,1],[18,0,0],[19,0,0],[19,1.0,3],[20,0,4]], 98],
     ["bed",0,10,"room",.12],["bed",11,20,"room",.12],["autocuts",.33]]
def at(i,t,name,**kw): C.append([i,t,name,kw])
at(0,0,'impact',lvl=1); at(0,0,'bang_door',lvl=.9,pan=.1,wet=.3); at(0,.4,'growl',lvl=.65,wet=.4)
at(1,0,'fire_alarm',lvl=.22,dur=6,wet=.4)
at(2,0,'heartbeat',lvl=.5,bpm=70,beats=3)
at(3,.3,'growl',lvl=.7,wet=.6,hall=True,pan=-.3); at(3,.3,'crowd',lvl=.35,dur=2.0)
at(8,0,'steps',lvl=.55,n=8,rate=5,wet=.45,hall=True)
at(9,.6,'metal_bang',lvl=.6); at(9,1.3,'door_slam',lvl=1,wet=.4,hall=True)
at(10,.3,'impact',lvl=.8,sub=40); at(10,.3,'buzz',lvl=.3,dur=.6)
at(12,0,'heartbeat',lvl=.95,bpm=120,beats=6); at(12,1.5,'breath',lvl=.45,n=3,rate=2)
at(13,0,'steps',lvl=.5,n=6,rate=2.2,wet=.7,hall=True); at(13,1.0,'growl',lvl=.7,wet=.6,hall=True,pan=.3)
at(14,.4,'stinger',lvl=.9)
at(15,0,'static',lvl=.2,dur=2.0)
at(17,.2,'lock_click',lvl=.7)
for k in range(3): at(18, .5 + k*.45, 'metal_bang', lvl=.35, pan=.2)
at(19,0,'riser',lvl=.7,dur=max(1.5,sh[19]['dur']+sh[20]['dur']*.5))
at(20,sh[20]['cuts'][1],'impact',lvl=1); at(20,sh[20]['cuts'][1]+.1,'bang_door',lvl=.9)
for i, s in enumerate(sh):
    for j, S in enumerate(s['setups']):
        if S['k'] == 'rule': at(i, s['cuts'][j], 'braam', lvl=.75, dur=1.8); at(i, s['cuts'][j] + .05, 'pop', lvl=.4)
        if S['k'] == 'big': at(i, s['cuts'][j], 'impact', lvl=.75, sub=55)
json.dump(C, open('cues.json', 'w')); print(len(C), 'cues')
