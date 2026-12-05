"""Survival Rules #4: airport outbreak (Atlanta, ATL). Fictional threat, sourced facts (sources in the post description only):
- ACI / AJC / NBC: ATL world's busiest airport in 2024, 108.1 million passengers.
- ATL Fact Sheet (atl.com) + Wikipedia 'The Plane Train': underground people mover in the secure area, connects all concourses,
  runs about every two minutes, more than 250,000 passengers per day; two tunnels bracketing a pedestrian walkway (Transportation Mall).
- CBS News / Yahoo (Sept 2022): at Newark, a person in a TSA line went through a security door, so all of Terminal B was cleared;
  CBS (2013 Newark): all passengers had to be rescreened. Palm Springs: everyone had to exit and go through TSA screening again.
- Quartz (Aug 2016): at LAX, passengers evacuated through emergency exits onto the airfield."""
VOICE = {"N": ([["am_michael", .7], ["am_liam", .3]], 1.07, 'ref'), "J": ("am_fenrir", 1.12)}
RED = {"red", "them", "cancelled", "closed", "evacuated", "everyone"}

def K(k, **kw): return dict(k=k, **kw)
def RULE(n, text, under, **k): return dict(k='rule', n=n, text=text, under=under, **k)
def BIG(text, under, **k): return dict(k='big', text=text, under=under, **k)
HOOK = K('aisle', glow='red', sil=True, bang=True, crowd=.9, crowdStand=5, shake=.22, flash=.6, push=.12)

L = [
 ("N", "If an outbreak hits the world's busiest airport, the worst place to be is the train.",
  [HOOK, K('atl', inf=['E'], train=[0, 5], push=.04), K('term', glow='red', zomb=3, crowd=6, run=True, push=.14)], dict(chip='AIRPORT OUTBREAK · SURVIVAL RULES')),
 ("N", "Atlanta. [108|One hundred eight] million passengers a year.",
  [K('term', crowd=14, push=.08), BIG('108 MILLION', K('term', crowd=14), label='PASSENGERS AT ATLANTA IN 2024', fs=210)], dict(chip='ATL · 9:47 PM')),
 ("N", "Jay lands at Concourse E. Then every flight on the board turns [red].",
  [K('term', jay=True, jayBack=True, crowd=8, push=.1), K('board', cancel=.3, push=.06), K('face', bg='term', expr='shock', look=-.6)], dict(chip='CONCOURSE E · 9:51 PM')),
 ("J", "Cancelled? All of them?", [K('face', bg='term', expr='worried', mouth='open', talk=True), K('board', cancel=-5)]),
 ("N", "Survival rule one. Stay off the train.", [K('atl', inf=['E'], you=5, train=[3, 4], push=.04), RULE(1, 'STAY OFF THE TRAIN', K('atl', inf=['E'], you=5))]),
 ("N", "The Plane Train runs underground. One comes about every [two|two] minutes.",
  [K('aisle', crowd=.9, crowdStand=4, speed=1.4, push=.1), BIG('EVERY 2 MIN', K('aisle', crowd=.9), label='PLANE TRAIN, ATLANTA', fs=220)]),
 ("N", "It carries more than [250,000|two hundred fifty thousand] people a day.",
  [BIG('250,000+', K('atl', train=[0, 6]), label='RIDERS PER DAY', fs=250), K('aisle', crowd=1, crowdStand=8, push=.12)]),
 ("N", "One sick rider, and every car becomes a [closed] box.", [K('aisle', glow='red', sil=True, crowd=1, crowdStand=6, shake=.08, push=.14), K('atl', inf=['E', 'D', 'F'], train=[4, 6], shake=.04)], dict(chip='CONCOURSE E · 9:58 PM')),
 ("N", "Survival rule two. Walk the tunnel.", [K('walk', jay=True, push=.08), RULE(2, 'WALK THE TUNNEL', K('walk'))]),
 ("N", "Between the train tunnels runs a walkway. It links every concourse.",
  [K('atl', you=[5, 4.4], youX=540, inf=['E'], push=.04), K('walk', jay=True, jayZ=.3, push=.12), K('walk', sign='◀ CONCOURSE D  ·  C  ·  B', push=.1)], dict(chip='TRANSPORTATION MALL · 10:04 PM')),
 ("N", "Survival rule three. Never open an alarmed door.", [K('edoor', push=.06), RULE(3, 'NEVER OPEN AN ALARMED DOOR', K('edoor'), fs=82)]),
 ("N", "In [2022|twenty twenty-two], one person in a security line went through a door at Newark.",
  [K('term', crowd=12, push=.08), K('edoor', bar=.2, alarmOn=.5, flash=.3)]),
 ("N", "The entire terminal was [evacuated].", [K('term', crowd=16, run=True, alarm=True, shake=.05, push=.12), BIG('EVACUATED', K('term', crowd=16, run=True), label='NEWARK, TERMINAL B, 2022', fs=230, col='#ff4058')]),
 ("N", "After breaches like that, [everyone] gets screened again.", [K('atl', inf=['E'], you=4, label='ALL BACK THROUGH SECURITY', labelCol='#ff4058', push=.04), K('term', crowd=18, alarm=True, push=.1)]),
 ("N", "Thousands of people, packed into one line. Including [them].",
  [K('term', crowd=22, alarm=True, push=.08), K('term', crowd=16, glow='red', zomb=4, alarm=True, run=True, shake=.06, red=.05)], dict(chip='CONCOURSE D · 10:12 PM')),
 ("N", "Survival rule four. Know where the exits lead.", [K('tarmac', push=.06), RULE(4, 'KNOW WHERE THE EXITS LEAD', K('tarmac'), fs=84)]),
 ("N", "Some emergency exits lead onto the airfield. In [2016|twenty sixteen], panicked passengers at LAX ran through them onto the tarmac.",
  [K('edoor', push=.05), K('tarmac', people=14, push=.1), K('tarmac', people=20, alarm=True, push=.06)]),
 ("J", "There's a door right here.", [K('face', bg='term', expr='worried', mouth='open', talk=True, look=.8, glowBg='red'), K('edoor', push=.12)]),
 ("N", "Behind it, open runway. Behind Jay, [them].", [K('tarmac', zomb=0, push=.1), K('walk', glow='red', push=.16, shake=.05), K('face', bg='term', expr='scared', sweat=True, glowBg='red')], dict(chip='CONCOURSE D · 10:19 PM')),
 ("N", "Do you push it?", [K('edoor', bar=.6, push=.08, w=.9), dict(HOOK, w=1.1)]),
]
