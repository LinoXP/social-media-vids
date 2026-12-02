"""Survival Rules #1: subway outbreak (A train, Howard Beach -> Broad Channel). Fictional threat, sourced rules.
Sources (for the post description): nycsubway.org Subway FAQ (3.5 mi, 625 V); Wikipedia IND Rockaway Line (over Jamaica Bay,
longest gap between adjacent stations); MTA Emergency Preparedness (brake only if motion is the danger, tracks may be
electrified, intercom red button, move to another car); Mental Floss (brake reset 5-15 min); NY Codes 21 NYCRR 1050.9(d)."""
VOICE = {"N": ("am_adam", 1.05), "J": ("am_michael", 1.12), "R": ("bf_emma", 1.0)}
RED = {"banging", "inside", "them", "electrified", "torn", "dont"}

def A(**k): return dict(k='aisle', **k)
def SEAT(**k): return dict(k='seat', **k)
def DOOR(**k): return dict(k='door', **k)
def MAP(**k): return dict(k='map', **k)
def RT(**k): return dict(k='route', **k)
def RULE(n, text, under, **k): return dict(k='rule', n=n, text=text, under=under, **k)
def BIG(text, under, **k): return dict(k='big', text=text, under=under, **k)

HOOK = DOOR(bang=True, shake=.25, flash=.5, push=.08)
L = [
 ("N", "If an outbreak starts on the A train, this is the worst place to be.",
  [HOOK, A(glow='red', sil=True, bang=True, crowd=.6, push=.1), RT(p=[0, .04], label='NO STOPS')], dict(chip='SUBWAY OUTBREAK · SURVIVAL RULES')),
 ("N", "Howard Beach to Broad Channel. The longest gap between two stations in New York.",
  [RT(p=[.02, .12], push=.1), BIG('3.5 MILES', RT(p=[.1, .12]), label='LONGEST GAP BETWEEN TWO STOPS', fs=250)], dict(chip='NEXT STOP: BROAD CHANNEL')),
 ("N", "[3.5|Three and a half] miles. No stops. Right over Jamaica Bay.",
  [RT(p=[.12, .2], label='3.5 MI', push=.12), A(bay=True, crowd=.8, speed=1.2, push=.1)], dict(chip='BROAD CHANNEL IN 3.5 MI')),
 ("N", "Jay sits in the second car. Then he hears the [banging].",
  [SEAT(expr='neutral', bay=True), MAP(inf=[7], you=1, push=.04), SEAT(expr='shock', look=-1, bay=True, shake=.1)], dict(sub='CAR 2 · JAY')),
 ("N", "The door to the last car. Something is [inside].",
  [A(glow='red', sil=True, bang=True, crowd=.5, jay=True, jayBack=True, jayZ=.18, push=.14), DOOR(bang=True, shake=.15, red=.08)], dict(sub='LAST CAR')),
 ("J", "Pull the brake! Somebody pull the brake!",
  [SEAT(expr='scared', mouth='open', talk=True, bay=True, shake=.08), dict(k='brake', reach=[0, 1.4, .6], push=.08)]),
 ("N", "His hand goes for the red handle.", [dict(k='brake', reach=[0, 1.2, .95], push=.1)]),
 ("N", "Survival rule one. [Don't] pull the brake.",
  [dict(k='brake', reach=.95, no=.35, shake=.05, push=.04), RULE(1, "DON'T PULL THE BRAKE", dict(k='brake'))], dict(chip='BROAD CHANNEL IN 3.1 MI')),
 ("N", "The MTA says pull it only when the train's motion itself is the danger.",
  [dict(k='brake', push=.08), SEAT(expr='worried', look=.6, bay=True), A(bay=True, crowd=.7, push=.1)]),
 ("N", "Here, moving is the only thing keeping you away from [them].",
  [MAP(inf=[7], you=1, push=.05), A(glow='red', sil=True, bang=True, crowd=.4, push=.14, red=.05)]),
 ("N", "Once it stops, a reset usually takes [5|five] to [15|fifteen] minutes.",
  [MAP(inf=[7], you=1, stopped=.2), BIG('5-15 MIN', MAP(inf=[7], you=1), label='BRAKE RESET, USUALLY', fs=260)], dict(chip='BROAD CHANNEL IN 2.6 MI')),
 ("N", "Stuck over the bay. Trapped with [them].",
  [RT(p=[.42, .42], push=.06, dark=.3), DOOR(bang=True, shake=.2, red=.1)]),
 ("N", "So people want to force the doors and run.",
  [A(crowdStand=6, crowd=.3, bay=True, push=.1, shake=.04), SEAT(expr='worried', look=1, bay=True)]),
 ("N", "Survival rule two. Stay off the tracks.", [dict(k='rail', speed=.5, push=.1), RULE(2, 'STAY OFF THE TRACKS', dict(k='rail'))], dict(chip='BROAD CHANNEL IN 2.0 MI')),
 ("N", "The third rail carries [625|six hundred twenty-five] volts.",
  [dict(k='rail', sparks=True, push=.12, flash=.3), BIG('625 VOLTS', dict(k='rail', sparks=True), label='THIRD RAIL, NEW YORK SUBWAY', fs=270, col='#ffe066')]),
 ("N", "The MTA warns that tracks may still be [electrified].", [dict(k='rail', sparks=True, push=.08), SEAT(expr='shock', bay=True)]),
 ("N", "Survival rule three. Move up, car by car.", [MAP(inf=[7], you=1, push=.05), RULE(3, 'MOVE UP, CAR BY CAR', MAP(inf=[7], you=1), fs=104)], dict(chip='BROAD CHANNEL IN 1.4 MI')),
 ("N", "Walking between cars is [illegal] in New York. Except in an [emergency].",
  [DOOR(sil=False, who='empty', hand=dict(at=.3, d=1.2)), BIG('EMERGENCY ONLY', DOOR(sil=False), label='NEW YORK TRANSIT RULE', fs=150, col='#ffc43c')]),
 ("N", "This counts.", [MAP(inf=[7], you=[1, 0], move=[0, 1.1, 0, 6], push=.04)]),
 ("N", "Survival rule four. Find the red [button].", [dict(k='icom', push=.1), RULE(4, 'FIND THE RED BUTTON', dict(k='icom'))], dict(chip='BROAD CHANNEL IN 0.9 MI')),
 ("N", "Some cars have an intercom near the end. Press the red button, and staff respond.",
  [dict(k='icom', press=[0, .9]), dict(k='icom', press=[0, .4], ok=.8, push=.1), SEAT(expr='worried', look=.5, bay=True)]),
 ("N", "Jay presses it. The conductor answers.", [dict(k='icom', press=[0, .5], ok=.2), SEAT(expr='calm', bay=True)]),
 ("N", "Everyone is in the front car now. The door is held shut.",
  [MAP(inf=[7], you=0, move=[0, .01, 0, 6], safe=1, wall=0, push=.05), A(crowd=1, crowdStand=8, bay=True, push=.1)], ),
 ("N", "[0.4|Zero point four] miles to go.", [RT(p=[.86, .9], label='0.4 MI', push=.1)], dict(chip='BROAD CHANNEL IN 0.4 MI')),
 ("N", "Then someone knocks on the end door.", [A(bay=True, crowd=1, crowdStand=4, push=.16), DOOR(sil=False, who='rosa', expr='scared', bang=True)]),
 ("N", "A woman. Alone. Her sleeve is [torn].", [DOOR(who='rosa', expr='worried', push=.1), SEAT(who='rosa', expr='worried', torn=True, armR=.3, glow='red', s=2.1)]),
 ("R", "Please. It's just a scratch.", [DOOR(who='rosa', expr='sad', mouth='open', talk=True, push=.12)]),
 ("N", "Would you open it?", [SEAT(expr='worried', look=1, bay=True, push=.1), DOOR(who='rosa', expr='worried', hand=dict(at=.0, d=.9), push=.08, w=1.2)]),
]
