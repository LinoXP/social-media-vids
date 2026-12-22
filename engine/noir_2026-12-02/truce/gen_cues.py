import json
TL = json.load(open('timeline.json')); sh = TL['shots']; cut = lambda i, j: sh[i]['cuts'][j]
C = [["score", [[0,0,3],[1,0,4],[2,0,2],[3,0,1],[5,0,.5],[7,0,3],[8,0,1],[9,0,2],[11,0,.5],[12,0,2],[14,0,3],[16,0,1],[18,0,1],[18,cut(18,1),4],[19,0,3],[20,0,2]], 84], ["bed",0,20,"wind",.22], ["autocuts",.25]]
def at(i,t,name,**kw): C.append([i,t,name,kw])
at(0,0,'impact',lvl=.7); at(0,.4,'heartbeat',lvl=.6,bpm=80,beats=5)
for i,j in ((1,0),(14,0),(18,1)): at(i,cut(i,j),'explosion',lvl=.9); at(i,cut(i,j)+.7,'explosion',lvl=.5,pan=.6)
at(2,.2,'breath',lvl=.4,n=2,rate=1.2); at(3,0,'rev_hit',lvl=.35); at(4,.1,'ding',lvl=.4)
at(5,.1,'choir',lvl=.6); at(6,.2,'choir',lvl=.3,notes=[[587,1.0],[587,.5],[494,1.6]])
at(7,0,'heartbeat',lvl=.8,bpm=115,beats=5); at(8,0,'rev_hit',lvl=.3)
at(9,0,'steps',lvl=.5,n=8,rate=3); at(10,.1,'cheer',lvl=.25)
for k in range(4): at(10,cut(10,1)+k*.16,'pop',lvl=.35)
at(11,0,'choir',lvl=.35,notes=[[330,.8],[294,.8],[262,.9]])
at(12,.05,'kick',lvl=.7); at(12,1.1,'kick',lvl=.7); at(12,0,'cheer',lvl=.35,dur=2.4); at(13,cut(13,1),'cheer',lvl=.4)
at(15,.4,'door_slam',lvl=.6); at(15,cut(15,1),'growl',lvl=.4); at(15,cut(15,1)+.1,'bang_door',lvl=.5,n=3,rate=4)
for k in range(3): at(16,cut(16,1)+k*.55,'gunshot',lvl=.85,hall=True)
at(17,0,'whoosh',lvl=.35); at(17,cut(17,1),'whoosh',lvl=.35); at(18,0,'choir',lvl=.3,notes=[[262,1.3]])
for k in range(5): at(19,.05+k*.42,'impact',lvl=.45,sub=50)
at(20,cut(20,1),'heartbeat',lvl=.9,bpm=95,beats=4); at(20,cut(20,2)-.4,'riser',lvl=.4,dur=1.4)
for i, s in enumerate(sh):
    for j, S in enumerate(s['setups']):
        if S['k'] == 'big': at(i, s['cuts'][j], 'impact', lvl=.7, sub=55)
json.dump(C, open('cues.json', 'w')); print(len(C), 'cues')
