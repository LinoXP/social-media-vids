"""Survival Rules #2: skyscraper outbreak. Fictional threat, sourced rules (sources go in the post description only):
- Las Vegas Fire & Rescue, 'Elevator Configurations': Phase I recall, activated by smoke/heat detection, removes elevators from service
  so occupants do not use them in a fire; alarms on upper floors send the cars to the ground floor.
- Kansas State Fire Marshal, Fire Fact 070: stairs connecting 4+ floors need 2-hour protection; doors self-closing with active latch.
- idighardware.com 'Stairwell Reentry: Myths and Facts': IBC permits stair doors locked from the stairway side; NFPA 101 selected
  re-entry allows no more than 4 locked floors between unlocked floors; NFPA 101 automatic release unlocks all stair doors when the
  fire alarm is initiated; 2009 IBC two-way communication at least every 5th floor where stair doors are locked."""
VOICE = {"N": ("am_adam", 1.06), "J": ("am_michael", 1.14)}
RED = {"trap", "started", "locked", "below", "out", "them", "down", "every"}

def K(k, **kw): return dict(k=k, **kw)
def RULE(n, text, under, **k): return dict(k='rule', n=n, text=text, under=under, **k)
def BIG(text, under, **k): return dict(k='big', text=text, under=under, **k)
HOOK = K('sdoor', sil=True, bang=True, shake=.25, flash=.6, sign1='FLOOR 41 · STAIR B', push=.08)

L = [
 ("N", "If an outbreak hits a skyscraper, the elevator is the first [trap].",
  [HOOK, K('well', eyes=6, push=.2), K('tower', inf=[1, 3], jay=62, push=.04)], dict(chip='SKYSCRAPER OUTBREAK · SURVIVAL RULES')),
 ("N", "Floor sixty-two. Jay is waiting for the elevator.",
  [K('hall', jay=True, called=True, push=.08), K('face', bg='office', expr='neutral', look=-.5)], dict(chip='FLOOR 62')),
 ("N", "Then smoke hits the detector by the [elevators].", [K('hall', strobe=True, alarm=True, called=True, push=.1, flash=.4), K('hall', strobe=True, alarm=True, jay=True, expr='shock', called=True, shake=.06)]),
 ("N", "And every elevator in the building goes [down]. Without him.",
  [K('elev', n0=61, n1=1, d=1.8), K('tower', inf=[3, 3], jay=62, cars=dict(f=[60, 64], d=1.6)), K('face', bg='hall', expr='shock', strobe=True, alarm=True)]),
 ("N", "That's real. When smoke detectors trip, elevators are sent to the ground floor, so nobody rides them in a fire.",
  [K('elev', n0=9, n1=1, d=1, label='SMOKE DETECTED: RECALL'), BIG('GROUND FLOOR', K('elev', n0=1, n1=1), label='ALL ELEVATORS GO TO', fs=230), K('hall', nums=[[1, 1], [1, 1]], strobe=True, alarm=True)]),
 ("N", "And the ground floor is where it [started].",
  [K('tower', inf=[2, 6], jay=62, flash=.5, shake=.1, push=.1), K('sdoor', sil=True, bang=True, sign1='LOBBY · STAIR B', sign2='EXIT', red=.08)]),
 ("N", "Survival rule one. Elevators are a [trap].", [K('elev', n0=1, n1=1, push=.08), RULE(1, 'ELEVATORS ARE A TRAP', K('elev', n0=1, n1=1))], dict(chip='FLOOR 62 · ALARM ON')),
 ("J", "Stairs. Now.", [K('face', bg='hall', expr='scared', mouth='open', talk=True, strobe=True, alarm=True, shake=.06)]),
 ("N", "Rule two. Take the stairs.", [K('landing', num=62, jay=True, back=True, jx=520, push=.08), RULE(2, 'TAKE THE STAIRS', K('landing', num=62))]),
 ("N", "In a building this tall, stair walls are built to hold back fire for [two|two] hours.",
  [K('well', push=.16), BIG('2 HOURS', K('landing', num=62), label='FIRE PROTECTION, 4+ FLOOR STAIRS', fs=280), K('landing', num=61, jay=True, expr='worried', jx=430)]),
 ("N", "And the doors close and latch on their own.", [K('sdoor', sign1='FLOOR 62 · STAIR B', shake=.12, flash=.25), K('sdoor', sign1='FLOOR 62 · STAIR B', lock='locked', push=.1)]),
 ("N", "Jay tries the handle. [Locked].", [K('sdoor', sign1='FLOOR 62 · STAIR B', hand=True, rattle=True, lock='locked'), K('face', bg='stair', num=62, expr='shock', look=.8)]),
 ("N", "Rule three. Know your re-entry floors.", [K('landing', num=60, push=.06), RULE(3, 'KNOW YOUR RE-ENTRY FLOORS', K('landing', num=60), fs=78)], dict(chip='FLOOR 60')),
 ("N", "Many codes let stair doors lock from the stairwell side. Some allow up to [four|four] locked floors in a row.",
  [K('sdoor', sign1='FLOOR 60 · STAIR B', lock='locked'), BIG('4 IN A ROW', K('landing', num=60), label='LOCKED FLOORS ALLOWED, SOME CODES', fs=240), K('tower', jay=[60, 58], inStair=True, inf=[6, 7])]),
 ("N", "Fifty-nine. [Locked]. Fifty-eight. [Locked].",
  [K('sdoor', sign1='FLOOR 59 · STAIR B', hand=True, rattle=True, lock='locked'), K('sdoor', sign1='FLOOR 58 · STAIR B', hand=True, rattle=True, lock='locked', shake=.05), K('face', bg='stair', num=58, expr='scared', sweat=True)], dict(chip='FLOOR 58')),
 ("N", "Rule four. Find the phone. Where stair doors lock, codes want a phone at least every [fifth|fifth] floor.",
  [RULE(4, 'FIND THE PHONE', K('phone')), K('phone', push=.08), K('landing', num=58, jay=True, jx=420, look=1)]),
 ("J", "Hello? Is anyone there?", [K('phone', lift=.1), K('face', bg='stair', num=58, expr='worried', mouth='open', talk=True)]),
 ("N", "Silence. Then every door in the stairwell clicks open.",
  [K('phone', lift=0, dead=.1, push=.04), K('sdoor', sign1='FLOOR 58 · STAIR B', lock='locked', lockAt=.5, push=.12), K('well', push=.1)]),
 ("N", "Because the alarm does that too. It unlocks [every] stair door, so people can get back in.",
  [K('sdoor', sign1='FLOOR 57 · STAIR B', lock='open'), K('tower', jay=58, inStair=True, inf=[8, 9]), K('landing', num=58, sign='RE-ENTRY OPEN')]),
 ("N", "Which means anything can get [out].",
  [K('tower', jay=58, inStair=True, inf=[9, 10], redStair=dict(max=40), shake=.06), K('landing', num=57, doorRed=True, sil=True, sign='RE-ENTRY OPEN', red=.06)]),
 ("N", "Footsteps. [Below] him.", [K('well', eyes=8, sway=1, push=.2), K('face', bg='stair', num=58, expr='scared', look=.3, sweat=True, glow='red')]),
 ("N", "Up to the roof, or down past [them]?", [K('tower', jay=58, inStair=True, inf=[10, 10], redStair=dict(max=48)), K('face', bg='stair', num=58, expr='worried', look=-1, sweat=True), HOOK]),
 ("N", "Which way do you run?", [K('well', eyes=10, push=.12, w=.8), K('sdoor', sil=True, bang=True, sign1='FLOOR 41 · STAIR B', shake=.2, red=.06, w=1.2)], dict(chip='FLOOR 58')),
]
