from common import *
VOICE = {"N": ("am_adam", 1.05), "M": ("bf_emma", 1.08), "S": ("am_michael", 1.1)}
TITLE = dict(t="WHAT IF THE SUN HIT US TODAY?", s="WHAT IF? · SOLAR STORM · HOUR 0")
HOOKQ = "WHAT IF A 1859-SIZE SOLAR STORM HIT US TODAY?"
RED = {"fire", "shocked", "spark", "dark", "blacked", "doomed", "missed", "impact"}
def hud(h, p): return dict(l=['HOUR', h], r=['POWER', p])

SUN = lambda **k: pr('sun', -4, -45, 1.0, y=-6, **k)
EARTH = lambda **k: pr('earth', 3.2, -30, 1.0, y=-1, **k)
def space(cam='wide', props=(), **kw): return S('space', cam, props=[SUN(), EARTH()] + list(props), **kw)
def night(cam='wide', chars=(), props=(), lit=1.0, aur=.0, **kw):
    P = list(props)
    if aur: P.append(pr('aurora', 0, -60, 1, y=2, op=aur))
    return S('night', cam, chars, P + [pr('lamp', 1.8, -4, 1)], lit=lit, **kw)
def old(chars=(), **kw): return S('old', 'mid', chars, [pr('desk', -.2, -.5, 1.0)] + kw.pop('props', []), filter='sepia(.55) contrast(1.05)', **kw)
def U(ui, **kw): return S('night', 'mid', ui=ui, **kw)
MM = lambda x=-.9, e='neutral', m='closed', a='down', **k: ch('M', x, e, m, a, **k)
SM = lambda x=.9, e='neutral', m='closed', a='down', **k: ch('S', x, e, m, a, **k)
OP = lambda x=-.6, e='worried', m='open', a='up', **k: ch('T', x, e, m, a, z=-1.6, **k)

HOOK = old([OP()], props=[pr('spark', -.9, -.3, 1.6, y=1.1, fl=37), pr('spark', .5, -.3, 1.2, y=1.0, fl=29)], shake=.1, flash=.6, push=.1)
L = [
 ("N", "[1859|eighteen fifty-nine]. Telegraph wires [spark]. Operators get [shocked]. Stations catch [fire].",
  [HOOK, old([OP(.3, 'angry', 'open', 'up')], props=[pr('spark', -1.0, -.3, 1.6, y=1.2, fl=33)], flash=.4, tint='rgba(255,80,20,.18)'), U(dict(k='stat', label='1–2 SEPTEMBER 1859 · THE CARRINGTON EVENT', value='17.6 H', sub='SUN TO EARTH, ABOUT', size=200), src='WIKIPEDIA')], dict(hud=hud('0', 'ON'))),
 ("N", "Now it hits [today].", [night('wide', [MM(-.9, 'worried', 'closed', 'back'.replace('back', 'down')), SM(.9)], aur=.5, dark=.2)]),
 ("N", "Hour [zero|zero]. A flare erupts. Its light reaches Earth in [8|eight] minutes.",
  [space('wide', flash=.7, push=.1), U(dict(k='cme', title='SUN TO EARTH · ABOUT 150 MILLION KM', k0=0, k1=.04, label='HOUR 0', sub='LIGHT ARRIVES IN ~8 MINUTES'), src='NASA')]),
 ("M", "Earth-directed. [Confirmed].", [night('close', [MM(0, 'worried', 'open', 'down')], dark=.35)]),
 ("S", "How long do we [have]?", [night('close', [SM(0, 'worried', 'open', 'down')], dark=.35)]),
 ("M", "About [17|seventeen] hours.", [night('close', [MM(0, 'worried', 'closed', 'down')], dark=.4, push=.12)], dict(hud=hud('0', 'ON'))),
 ("N", "A cloud of plasma crosses [150|one hundred fifty] million kilometers.",
  [space('wide', [pr('cme', -2.5, -35, 1.0, y=-8, vx=3.5)]), U(dict(k='cme', title='THE CLOUD IS ON ITS WAY', k0=.05, k1=.7, label='HOUR 12', sub='1859: ABOUT 17.6 HOURS FOR 150 MILLION KM'), src='WIKIPEDIA')], dict(hud=hud('12', 'ON'))),
 ("N", "The last warning comes [15|fifteen] to [60|sixty] minutes before impact.",
  [space('mid', [pr('sat', 1.2, -12, .8, y=1.5)], push=.15), U(dict(k='stat', label='LAST WARNING FROM A SATELLITE', value='15 TO 60 MIN', sub='BEFORE THE SHOCK ARRIVES', size=130, amber=True), src='WIKIPEDIA · DSCOVR')]),
 ("N", "Hour [17|seventeen]. [Impact].",
  [night('wide', [MM(-.9, 'worried', 'open', 'up'), SM(.9, 'worried', 'open', 'up')], aur=1.0, flash=.8, red=.1, shake=.12)], dict(hud=hud('17.6', 'ON'))),
 ("N", "In [1859|eighteen fifty-nine], auroras glowed over [Cuba] and [Hawaii].",
  [night('low', [MM(-.8, back=True), SM(.8, back=True)], aur=1.0, lit=1), U(dict(k='text', label='THE 1859 STORM', text='AURORAS SEEN IN CUBA AND HAWAII'), src='WIKIPEDIA')]),
 ("M", "Grid control says [brace].", [night('close', [MM(0, 'worried', 'open', 'down')], dark=.4, aur=.6)]),
 ("S", "Brace for [what]?", [night('close', [SM(0, 'worried', 'open', 'up')], dark=.4, aur=.6, shake=.06)]),
 ("N", "In [2022|twenty twenty-two], a smaller storm [doomed] up to [40|forty] of [49|forty-nine] new satellites.",
  [space('mid', [pr('sat', -1.2, -10, .8, y=2, vy=-1.5), pr('sat', 1.4, -12, .8, y=.5, vy=-1.2)], flash=.3), U(dict(k='stat', label='STARLINK · FEBRUARY 2022', value='UP TO 40 OF 49', sub='SATELLITES LOST AFTER A SMALLER STORM', size=130, red=True), src='SPACE.COM')]),
 ("N", "In [1989|nineteen eighty-nine], a smaller one [blacked] out Quebec in under a [minute|minute].",
  [night('wide', [], lit=.5, aur=.5, dark=.2, flash=.3), U(dict(k='grid', title='QUEBEC · 13 MARCH 1989', lit0=1, lit1=0, label='GRID COLLAPSE', sub='IN UNDER A MINUTE'), src='HYDRO-QUEBEC')], dict(hud=hud('17.6', 'OFF'))),
 ("N", "For more than [nine|nine] hours.",
  [U(dict(k='stat', label='QUEBEC WITHOUT POWER', value='9+ HOURS', sub='13 MARCH 1989', size=200, red=True), src='HYDRO-QUEBEC')]),
 ("N", "Lloyd's of London says [20|twenty] to [40|forty] million Americans could lose power.",
  [U(dict(k='stat', label="LLOYD'S · US ONLY", value='20-40 MILLION', sub='PEOPLE AT RISK OF A LONG OUTAGE', size=110, red=True), src="LLOYD'S OF LONDON 2013"), night('wide', [], lit=0, aur=.9, dark=.25)]),
 ("N", "For several weeks, up to [two|two] years.",
  [U(dict(k='stat', label='HOW LONG IT COULD LAST', value='WEEKS TO 2 YRS', sub='LLOYD\'S ESTIMATE · US ONLY', size=110, red=True), src="LLOYD'S OF LONDON 2013"), night('mid', [MM(-.9, 'worried', 'closed', 'hug'), SM(.9, 'worried', 'closed', 'hug')], lit=0, aur=.6, dark=.5)]),
 ("N", "Quebec-level storms come about every [50|fifty] years.",
  [U(dict(k='stat', label="LLOYD'S · QUEBEC-LEVEL STORM", value='EVERY ~50 YRS', sub='VERY EXTREME STORMS: ABOUT EVERY 150', size=120, amber=True), src="LLOYD'S OF LONDON 2013")]),
 ("N", "And [July 2012|July twenty twelve]? A storm [missed] Earth. By about a [week]. A NASA-funded scientist said we would still be picking up the [pieces].",
  [space('wide', [pr('cme', 4, -26, 1.0, y=-8, vx=-8, flip=True)], flash=.2), U(dict(k='text', label='NASA ON THE 2012 STORM', text='IT MISSED EARTH BY ABOUT A WEEK', red=True), src='NASA')]),
 ("N", "One study puts the odds at [12|twelve] percent per decade.",
  [U(dict(k='stat', label='ODDS OF A CARRINGTON-SIZE STORM · NEXT 10 YEARS', value='12%', sub='ONE STUDY · ESTIMATES VARY', size=260, amber=True), src='NASA · RILEY 2014 ANALYSIS')]),
 ("N", "[May 2024|May twenty twenty-four]. The strongest storm since [2003|two thousand three] hits. Tractor GPS fails. Some farmers stop [planting].",
  [night('wide', [], aur=1.0, lit=1, shake=.05), U(dict(k='news', head='G5 STORM · 10-11 MAY 2024', sub='STRONGEST SINCE 2003 · FARM GPS DEGRADED', tag='REAL'), src='WIKIPEDIA')], dict(hud=hud('2024', 'ON'))),
 ("N", "One day, the wires [spark] again.", [night('mid', [MM(-.9, 'worried', 'closed', 'down'), SM(.9, 'worried', 'closed', 'down')], aur=.8, w=1), HOOK]),
]

# extra cut-aways so no setup runs longer than ~2.5 s
_two = [MM(-.9, 'worried', 'closed', 'down'), SM(.9, 'worried', 'closed', 'down')]
L[2][2].append(space('close', flash=.3))
L[6][2].append(space('wide', [pr('sat', 2.4, -14, .7, y=2.2)], push=.1))
L[7][2].append(night('mid', _two, aur=.4, dark=.3))
L[9][2].append(night('wide', [], aur=1.0, lit=1, push=.1))
L[12][2].append(space('wide', [pr('sat', -1.0, -9, .7, y=1.0, vy=-2.5)], red=.05))
L[13][2].append(night('close', [MM(0, 'worried', 'open', 'down')], lit=.3, dark=.35))
L[15][2].append(night('mid', _two, lit=0, aur=.7, dark=.4))
L[17][2].append(night('wide', [], lit=0, aur=.7, dark=.3))
L[18][2].append(space('mid', [pr('cme', 4, -20, 1.0, y=-6, vx=-6)], flash=.2))
L[18][2].append(night('close', [SM(0, 'worried', 'closed', 'down')], aur=.6, dark=.3))
L[19][2].append(night('mid', _two, aur=.5, dark=.3))
L[20][2].append(night('mid', _two, aur=1.0, lit=1))
L[20][2].append(night('close', [MM(0, 'worried', 'open', 'up')], aur=1.0, dark=.2))
