from common import *
VOICE = {"N": ("am_adam", 1.05), "M": ("bf_emma", 1.08), "S": ("am_michael", 1.1)}
TITLE = dict(t="WHAT IF EVERY QUAKE GOT STRONGER?", s="WHAT IF? · MAGNITUDE 9 · SECOND 0")
HOOKQ = "WHAT IF EVERY EARTHQUAKE WAS 32X STRONGER?"
RED = {"dead", "died", "killed", "collapse", "ever"}

# energy ladder rows (USGS: x32 energy per magnitude step)
E = [('M3', 'X1'), ('M4', 'X32'), ('M5', 'X1K'), ('M6', 'X32K'), ('M7', 'X1M'), ('M8', 'X32M'), ('M9', 'X1B'), ('M10', 'X32B')]
ROWS = [[m, e, round(.1 + .9 * (i * 1.5 / 10.5), 2)] for i, (m, e) in enumerate(E)]
def hud(m, e): return dict(l=['MAGNITUDE', m], r=['ENERGY VS M3', e])

def calm(**kw): return [pr('house', -3.1, -9, 1.0, c='#e8c37a', **kw), pr('house', .1, -9.5, 1.1, c='#9fc3e8', **kw), pr('house', 3.3, -9, 1.0, c='#e8a0a0', **kw), pr('tower', -1.8, -20, 1.2, **kw), pr('tower', 2.2, -24, 1.4, c='#8aa0b8', **kw), pr('lamp', 1.6, -4, 1), pr('tree', -2.4, -5, .8)]
def crash(at=-.5, k=1.0, dust=.85):
    return [pr('tower', -1.8, -20, 1.2, fall=k, at=at, dur=1.2, dir=1), pr('tower', 2.2, -24, 1.4, c='#8aa0b8', fall=k, at=at + .2, dur=1.2, dir=-1),
            pr('house', -3.1, -9, 1.0, c='#e8c37a', fall=k, at=at, dur=1.0, dir=-1), pr('house', .1, -9.5, 1.1, c='#9fc3e8', fall=k, at=at + .1, dur=1.0, dir=1),
            pr('house', 3.3, -9, 1.0, c='#e8a0a0', fall=k, at=at + .2, dur=1.0, dir=-1), pr('lamp', 1.6, -4, 1, fall=k, at=at, dur=.8, dir=1), pr('dust', 0, -7, 1.6, y=.2, op=dust)]
def sway(a=.03): return [pr('house', -3.1, -9, 1.0, c='#e8c37a', sway=a), pr('house', .1, -9.5, 1.1, c='#9fc3e8', sway=a), pr('house', 3.3, -9, 1.0, c='#e8a0a0', sway=a), pr('tower', -1.8, -20, 1.2, sway=a / 2), pr('tower', 2.2, -24, 1.4, c='#8aa0b8', sway=a / 2), pr('lamp', 1.6, -4, 1, sway=a), pr('tree', -2.4, -5, .8, sway=a)]
MS = lambda x=-.9, e='worried', m='open', a='up', **k: ch('M', x, e, m, a, **k)
SS = lambda x=.9, e='worried', m='open', a='up', **k: ch('S', x, e, m, a, **k)
def T(cam='mid', chars=(), props=None, **kw): return S('town', cam, chars, calm() if props is None else props, **kw)
def U(ui, **kw): return S('town', 'mid', ui=ui, **kw)

HOOK = T('wide', [MS(-.9, z=3.5), SS(.9, z=3.5)], crash(), shake=.22, flash=.8, red=.1, push=.12)
L = [
 ("N", "Each step up the scale is [10|ten] times the shaking. And [32|thirty-two] times the energy.",
  [HOOK, U(dict(k='ladder', title='ENERGY PER MAGNITUDE STEP', rows=ROWS[:7], cur=6), src='USGS')], dict(hud=hud('9.0', 'X1 BILLION'))),
 ("N", "Magnitude [3|three]. You barely feel it.",
  [T('mid', [MS(-.6, 'neutral', 'closed', 'down'), SS(.8, 'neutral', 'smile', 'down')], shake=.015, src='ALASKA EARTHQUAKE CENTER'), U(dict(k='seismo', m='M3.0', title='A MINOR QUAKE', sub='BARELY FELT', amp=.08))], dict(hud=hud('3.0', 'X1'))),
 ("N", "Magnitude [5.8|five point eight]. Virginia, [2011|twenty eleven]. Nearly [150,000|one hundred fifty thousand] people reported feeling it.",
  [T('mid', [MS(-.8, 'worried', 'open', 'down'), SS(.9, 'worried', 'closed', 'down')], sway(.05), shake=.07), U(dict(k='route', title='M5.8 · VIRGINIA · 2011', nodes=[dict(n='FLORIDA', s='FELT'), dict(n='VIRGINIA', s='M5.8'), dict(n='CANADA', s='FELT')]), src='USGS'), T('wide', [MS(-.9, z=1), SS(.9, z=1)], sway(.08), shake=.09, src='USGS')], dict(hud=hud('5.8', 'X16,000'))),
 ("N", "Magnitude [6|six]. About [140|one hundred forty] a year.",
  [T('mid', [MS(-.8, 'worried', 'open', 'up'), SS(.9, 'worried', 'open', 'up')], sway(.1), shake=.12), U(dict(k='stat', label='M6 QUAKES WORLDWIDE', value='~140', sub='EVERY YEAR', size=230), src='USGS')], dict(hud=hud('6.0', 'X32,000'))),
 ("N", "Magnitude [7|seven]. Haiti, [2010|twenty ten]. About [300,000|three hundred thousand] dead.",
  [T('wide', [MS(-.9, z=2, tears=1), SS(.9, z=2)], crash(-.2, .5, .6), shake=.15, red=.08), U(dict(k='news', head='HAITI · 12 JAN 2010', sub='M7.0 · ABOUT 300,000 DEAD (ESTIMATE)', tag='M7.0'), src='USGS'), T('mid', [MS(-.8, 'worried', 'open', 'up', tears=1), SS(.9)], crash(-.5, .8, .9), shake=.1)], dict(hud=hud('7.0', 'X1 MILLION'))),
 ("N", "About [15|fifteen] a year.",
  [U(dict(k='stat', label='M7 AND UP WORLDWIDE', value='~15', sub='EVERY YEAR', size=250), src='USGS')]),
 ("N", "Magnitude [8|eight]. Mexico, [2017|twenty seventeen]. About [one] a year.",
  [T('far', [], crash(-.3, .7, .9), shake=.18, red=.1), U(dict(k='seismo', m='M8.2', title='CHIAPAS, MEXICO · 7 SEP 2017', sub='M8+ ABOUT ONCE A YEAR', amp=.8, red=True), src='USGS')], dict(hud=hud('8.0', 'X32 MILLION'))),
 ("N", "Magnitude [9|nine]. Only [five] since [1900|nineteen hundred].",
  [U(dict(k='stat', label='M9 OR BIGGER SINCE 1900', value='5', sub='1952 · 1960 · 1964 · 2004 · 2011', size=300, red=True), src='USGS'), T('wide', [MS(-.9, z=2, tears=1), SS(.9, z=2)], crash(-.4, 1, .9), shake=.2, red=.14)], dict(hud=hud('9.0', 'X1 BILLION'))),
 ("N", "Japan, [2011|twenty eleven]. It shifted Earth's axis about [17|seventeen] centimeters.",
  [S('space', 'wide', props=[pr('earth', 0, -20, 3.2, y=-2)], flash=.4), U(dict(k='stat', label="EARTH'S AXIS MOVED BY ABOUT", value='17 CM', sub='M9.1 · TOHOKU · 2011', size=210), src='NASA / JPL')], dict(hud=hud('9.1', 'X1.4 BILLION'))),
 ("N", "It made the day [1.8|one point eight] microseconds shorter.",
  [U(dict(k='stat', label='A DAY GOT SHORTER BY', value='1.8 µS', sub='THAT IS 0.0000018 SECONDS', size=190, amber=True), src='NASA / JPL'), S('space', 'mid', props=[pr('earth', 0, -14, 2.4, y=0)])]),
 ("N", "The wave reached almost [40|forty] meters.",
  [T('mid', [MS(-.8, 'worried', 'open', 'up'), SS(.9, 'worried', 'open', 'up')], [pr('wave', 0, -6, 1.8, y=-3.2, vy=3.6, vx=-.4)] + calm(), shake=.1), U(dict(k='stat', label='TSUNAMI HEIGHT IN IWATE', value='~40 M', sub='ALMOST 130 FEET', size=230, red=True), src='NOAA NCEI')]),
 ("N", "More than [15,000|fifteen thousand] people [died].",
  [T('close', [MS(0, 'worried', 'frown', 'down', tears=1)], [pr('dust', 0, -4, 1.4, y=.3, op=.5)], dark=.5, push=.1), U(dict(k='stat', label='DEAD IN JAPAN, 2011', value='15,901', sub='AND 2,519 MISSING', size=200, red=True), src='JAPAN POLICE VIA NOAA NCEI')]),
 ("N", "Magnitude [9.5|nine point five]. Chile, [1960|nineteen sixty]. The biggest [ever] recorded.",
  [U(dict(k='seismo', m='M9.5', title='CHILE · 22 MAY 1960', sub='LARGEST EVER RECORDED', amp=1, red=True), src='USGS'), T('wide', [MS(-.9, z=2, tears=1), SS(.9, z=2)], crash(-.5, 1, .95), shake=.3, flash=.5, red=.18, push=.14)], dict(hud=hud('9.5', 'X5.6 BILLION'))),
 ("N", "The fault broke for more than [900|nine hundred] kilometers.",
  [U(dict(k='earthfault', title='THE FAULT THAT BROKE', frac=.025, label='900+ KM'), src='BRITANNICA'), U(dict(k='stat', label='FAULT LENGTH', value='900+ KM', sub='ABOUT 560 TO 620 MILES', size=190), src='BRITANNICA')]),
 ("N", "Its waves killed people in [Hawaii]. Then in [Japan], [22|twenty-two] hours later.",
  [U(dict(k='route', title='THE TSUNAMI TRAVELS', nodes=[dict(n='CHILE', s='THE QUAKE'), dict(n='HAWAII', s='61 DEAD'), dict(n='JAPAN', s='138 DEAD · 22 H LATER')]), src='BRITANNICA'), S('town', 'mid', [SS(0, 'worried', 'open', 'up')], [pr('wave', 0, -6, 1.8, y=-3.2, vy=3.0, vx=-.6)] + calm(), shake=.08)]),
 ("N", "Alaska, [1964|nineteen sixty four]. The ground shook for [4.5|four point five] minutes.",
  [T('mid', [MS(-.9, 'worried', 'open', 'up'), SS(.9, 'worried', 'open', 'up')], sway(.12), shake=.16, red=.06), U(dict(k='stat', label='GREAT ALASKA EARTHQUAKE · M9.2', value='4.5 MIN', sub='OF SHAKING', size=190, red=True), src='USGS')]),
 ("N", "Sumatra, [2004|two thousand four]. The whole planet [rang like a bell].",
  [S('space', 'wide', props=[pr('earth', 0, -20, 3.2, y=-2), pr('glow', 0, -18, 6, y=-3.5, c='rgba(120,200,255,.5)')], flash=.3), U(dict(k='text', label='AFTER THE M9.1 QUAKE', text='THE EARTH RANG LIKE A BELL', red=False), src='NBC NEWS')]),
 ("N", "Now one more step. Magnitude [10|ten]. [32|thirty-two] times a magnitude nine.",
  [U(dict(k='ladder', title='ENERGY PER MAGNITUDE STEP', rows=ROWS, cur=7, red=True), src='USGS'), T('far', [], crash(-.2, 1, 1), shake=.3, flash=.6, red=.2)], dict(hud=hud('10.0', 'X32 BILLION'))),
 ("N", "No known fault could do it. It would have to wrap around most of the [planet].",
  [U(dict(k='earthfault', title='A MAGNITUDE 10 FAULT', frac=.85, label='AROUND MOST OF THE PLANET', red=True), src='USGS'), S('space', 'wide', props=[pr('earth', 0, -20, 3.2, y=-2)], dark=.3)]),
 ("N", "Magnitude [3|three] is where it all starts.",
  [T('mid', [MS(-.6, 'neutral', 'closed', 'down'), SS(.8, 'neutral', 'closed', 'down')], shake=.015, w=2), HOOK], dict(hud=hud('3.0', 'X1'))),
]
