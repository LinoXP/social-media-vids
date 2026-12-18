import json
TL = json.load(open('timeline.json')); sh = TL['shots']
C = [["score", [[0,0,4],[1,0,3],[2,0,3],[4,0,3],[5,0,2],[6,0,3],[8,0,3],[9,0,4],[10,0,4],[12,0,3],[14,0,2],[15,0,1],[16,0,2],[17,0,3],[18,0,.5],[19,0,2],[20,0,3]], 96],
     ["bed",0,20,"fire",.16],["autocuts",.3]]
def at(i,t,name,**kw): C.append([i,t,name,kw])
at(0,0,'impact',lvl=.9); at(0,0,'smoke_alarm',lvl=.38,dur=14)
at(1,0,'heartbeat',lvl=.6,bpm=95,beats=4)
at(2,0,'breath',lvl=.4,n=2,rate=2)
at(3,0,'stinger',lvl=.5)
at(4,0,'crackle',lvl=.6,dur=2.6); at(4,.2,'whoosh',lvl=.6,dur=1.2,up=True)
at(6,0,'breath',lvl=.45,n=4,rate=1.6)
at(9,0,'crackle',lvl=.7,dur=1.6); at(9,.3,'heartbeat',lvl=.8,bpm=120,beats=3)
at(10,0,'stinger',lvl=.6)
at(11,0,'crackle',lvl=.9,dur=2.4); at(11,.4,'impact',lvl=.7,sub=45)
at(12,1.0,'swish',lvl=.5)
at(13,1.2,'beep' if False else 'tick',lvl=.4); at(13,1.5,'tick',lvl=.4); at(13,1.8,'tick',lvl=.4)
at(14,0,'siren',lvl=.18,dur=sh[14]['dur']+sh[15]['dur'])
at(15,.4,'heartbeat',lvl=.8,bpm=110,beats=4)
at(17,0,'crackle',lvl=.8,dur=2.2)
at(18,0,'stinger',lvl=.55)
at(19,0,'siren',lvl=.25,dur=sh[19]['dur']+sh[20]['dur'])
at(20,sh[20]['cuts'][2],'riser',lvl=.5,dur=1.4)
for i, s in enumerate(sh):
    for j, S in enumerate(s['setups']):
        if S['k'] == 'rule': at(i, s['cuts'][j], 'braam', lvl=.75, dur=1.8); at(i, s['cuts'][j] + .05, 'pop', lvl=.4)
        if S['k'] == 'big': at(i, s['cuts'][j], 'impact', lvl=.75, sub=55)
json.dump(C, open('cues.json', 'w')); print(len(C), 'cues')
