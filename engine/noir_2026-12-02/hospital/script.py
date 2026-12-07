"""Survival Rules #5: hospital outbreak. Fictional threat, sourced facts (sources in the post description only):
- The Joint Commission, Fire Protection – Clinical Impact: healthcare occupancies protect occupants by defending in place rather than evacuation.
- NFPA 101 19.3.7.1 (via ICC KTAGS doc) / Joint Commission: smoke compartments max 22,500 sq ft; travel distance to a smoke barrier door max 200 ft.
- Cummins white paper on NFPA 110 Type 10 / NEC: life-safety power must be restored within 10 seconds.
- CDC Guidelines for Environmental Infection Control, key terms: airborne isolation rooms are under negative pressure, air flows
  from the corridor into the room; >=12 air changes per hour for new construction."""
VOICE = {"N": ([["am_michael", .7], ["am_liam", .3]], 1.07, 'ref'), "J": ("am_fenrir", 1.12), "R": ("bf_emma", 1.05)}
RED = {"dont", "torn", "dark", "screaming", "bitten"}

def K(k, **kw): return dict(k=k, **kw)
def RULE(n, text, under, **k): return dict(k='rule', n=n, text=text, under=under, **k)
def BIG(text, under, **k): return dict(k='big', text=text, under=under, **k)
HOOK = K('iso', inside='zomb', bang=True, shake=.22, flash=.6, push=.1)

L = [
 ("R", "Don't open that door!", [HOOK, K('face', bg='hcorr', who='nurse', expr='scared', mouth='open', talk=True, glowBg='red')], dict(chip='HOSPITAL OUTBREAK · SURVIVAL RULES')),
 ("N", "If an outbreak starts in a hospital, your first instinct is to run outside. [Don't].",
  [K('hcorr', glow='red', zomb=2, push=.14, alarm=True), K('hplan', inf=[2], you=0, push=.04), K('hcorr', jay=True, jayBack=True, glow='red', push=.1)]),
 ("N", "Floor four. Three in the morning. Jay came in with a broken wrist.",
  [K('hcorr', jay=True, expr='neutral', look=.4, push=.08), K('face', bg='hcorr', expr='neutral', look=-.4)], dict(chip='FLOOR 4 · 3:02 AM')),
 ("N", "Then the [screaming] starts on the floor below.", [K('hcorr', flicker=True, push=.16, shake=.05), K('face', bg='hcorr', expr='shock', look=.8, flicker=True)]),
 ("N", "Survival rule one. Don't run for the exit.", [K('hcorr', alarm=True, push=.08), RULE(1, "DON'T RUN FOR THE EXIT", K('hcorr'))], dict(chip='FLOOR 4 · 3:06 AM')),
 ("N", "Hospitals are built so patients don't have to leave. It's called defend in place.",
  [K('hplan', you=0, push=.04), BIG('DEFEND IN PLACE', K('hplan'), label='HOW HOSPITALS ARE DESIGNED', fs=190)]),
 ("N", "Every floor is split into sealed zones of up to [22,500|twenty-two thousand five hundred] square feet.",
  [K('hplan', inf=[2], you=0, push=.04), BIG('22,500 SQ FT', K('hplan', inf=[2]), label='MAX SIZE OF ONE SMOKE ZONE', fs=200)]),
 ("N", "Survival rule two. Cross the smoke door.", [K('sbar', push=.08), RULE(2, 'CROSS THE SMOKE DOOR', K('sbar'))]),
 ("N", "From anywhere on the floor, one is no more than [200|two hundred] feet away.",
  [K('hplan', inf=[1, 2], you=[1, .2], ruler=True), K('hcorr', jay=True, jayBack=True, push=.14, glow='red')], dict(chip='FLOOR 4 · 3:09 AM')),
 ("J", "Help me shut it!", [K('face', bg='hcorr', expr='scared', mouth='open', talk=True, glowBg='red'), K('sbar', zomb=True, close=.2, hand=True, shake=.08)]),
 ("N", "Survival rule three. Count to ten in the [dark].", [K('hcorr', out=.2, push=.06), RULE(3, 'COUNT TO TEN IN THE DARK', K('hcorr', out=0), fs=92)], dict(chip='FLOOR 4 · POWER OUT')),
 ("N", "When the power dies, emergency power has to come back within [ten|ten] seconds.",
  [K('hcorr', out=0, push=.1), BIG('10 SEC', K('hcorr', out=0), label='BACKUP POWER, LIFE SAFETY', fs=300)]),
 ("J", "One. Two. Three. Four. Five.", [K('face', bg='hcorr', expr='scared', sweat=True, dark=.6), K('hcorr', out=0, push=.12, zomb=1)]),
 ("J", "Six. Seven. Eight. Nine.", [K('hcorr', out=0, zomb=2, push=.16, shake=.04), K('face', bg='hcorr', expr='scared', sweat=True, dark=.7)]),
 ("N", "Ten. The lights come back.", [K('hcorr', out=.5, back=.5, jay=True, jayBack=True, zomb=1, glow='red', flash=.6, push=.1)], dict(chip='FLOOR 4 · 3:14 AM')),
 ("N", "Survival rule four. Find the room where the air flows in.", [K('iso', flow=True, push=.06), RULE(4, 'FIND THE ROOM WHERE AIR FLOWS IN', K('iso'), fs=72)]),
 ("N", "Isolation rooms pull air in from the hallway, so what's inside can't drift out. At least [12|twelve] air changes an hour.",
  [K('iso', flow=True, push=.06), BIG('12 PER HOUR', K('iso', flow=True), label='AIR CHANGES, ISOLATION ROOM', fs=230), K('iso', inside='jay', expr='worried', push=.08)]),
 ("N", "Jay locks himself inside.", [K('iso', inside='jay', expr='worried', hand=False, push=.12)]),
 ("N", "Then the nurse knocks on the glass. Her sleeve is [torn].",
  [K('iso', inside='nurse', knock=True, expr='scared', push=.08), K('face', bg='hcorr', who='nurse', expr='worried', torn=True, armR=.5, glowBg='red')]),
 ("R", "I'm not [bitten]. Please. Let me in.", [K('iso', inside='nurse', expr='sad', mouth='open', talk=True, knock=True, push=.12)]),
 ("N", "Would you open it?", [K('face', bg='hcorr', expr='worried', look=1, push=.1, w=.9), dict(HOOK, w=1.1)], dict(chip='FLOOR 4 · 3:21 AM')),
]
