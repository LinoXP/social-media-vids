import json
TL = json.load(open('timeline.json')); sh = TL['shots']; n = len(sh)
ix = lambda w: next(i for i, s in enumerate(sh) if any(S['k'] == w or S.get('under', {}).get('k') == w for S in s['setups']))
cut = lambda i, j: sh[i]['cuts'][j]
wake, candy, plane, flow, cai, boat, hut, men, cand = [ix(k) for k in ('wake','candy','canopy','flow','caiman','boat','hut','men','candles')]
C = [["score", [[0,0,4],[1,0,1],[3,0,3],[4,0,4],[5,0,3],[7,0,1],[9,0,2],[flow,0,3],[cai,0,3],[boat,0,2],[hut,0,2],[men,0,3],[cand,0,.5],[n-2,0,2],[n-1,0,3]], 92],
     ["bed",0,0,"rain",.24],["bed",3,6,"rain",.24],["bed",7,n-2,"jungle",.2],["bed",n-1,n-1,"rain",.24],["autocuts",.28]]
def at(i,t,name,**kw): C.append([i,t,name,kw])
at(0,0,'thunder',lvl=.8); at(0,cut(0,1)-.1,'whoosh',lvl=.6,dur=1.4,up=False); at(0,cut(0,2),'heartbeat',lvl=.5,bpm=110,beats=3)
at(1,.1,'ding',lvl=.35); at(2,.6,'stinger',lvl=.45)
at(3,cut(3,1),'thunder',lvl=.6); at(3,cut(3,1)+.3,'creak',lvl=.35)
at(4,0,'thunder',lvl=1.0); at(4,cut(4,1),'metal_bang',lvl=.8); at(4,cut(4,1),'impact',lvl=.9)
at(5,0,'whoosh',lvl=.6,dur=2.0,up=False); at(5,cut(5,1)+.2,'heartbeat',lvl=.7,bpm=120,beats=4)
at(6,cut(6,1)-.2,'riser',lvl=.6,dur=1.2); at(7,0,'impact',lvl=.9,sub=42)
at(7,.6,'breath',lvl=.45,n=3,rate=1.2); at(7,1.6,'bird',lvl=.2,pan=.6)
at(8,cut(8,1),'stinger',lvl=.45); at(candy,.1,'pop',lvl=.3)
at(10,0,'prop_plane',lvl=.5,dur=2.6); at(11,.2,'bird',lvl=.18,pan=-.6)
at(flow,0,'splash',lvl=.3,dur=1.0); at(flow,cut(flow,1),'whoosh',lvl=.45,dur=1.2)
for j in range(3): at(flow+1,cut(flow+1,j),'impact',lvl=.5,sub=60)
at(cai,.2,'growl',lvl=.45,dur=1.4); at(cai,cut(cai,1),'splash',lvl=.45,dur=1.2)
at(boat,cut(boat,1),'heartbeat',lvl=.6,bpm=100,beats=3); at(boat,cut(boat,2),'ding',lvl=.4)
at(hut,cut(hut,1),'gurgle',lvl=.35,dur=1.2); at(hut,cut(hut,2),'breath',lvl=.45,n=2,rate=2)
at(men,0,'steps',lvl=.5,n=5,rate=3); at(men,0,'braam',lvl=.45,dur=1.8)
at(cand,0,'impact',lvl=.4,sub=40); at(n-2,.4,'bird',lvl=.25,pan=.5)
at(n-1,cut(n-1,0),'pop',lvl=.35); at(n-1,cut(n-1,1)-.3,'riser',lvl=.5,dur=1.3)
for i, s in enumerate(sh):
    for j, S in enumerate(s['setups']):
        if S['k'] == 'big': at(i, s['cuts'][j], 'impact', lvl=.7, sub=55)
json.dump(C, open('cues.json', 'w')); print(len(C), 'cues')
