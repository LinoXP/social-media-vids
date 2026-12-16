"""Survival Rules: car sinking in a lake (noir look). Real threat, sourced rules (sources go in the post description only):
- Giesbrecht (Univ. of Manitoba) via CBS News, NPR 2024, JEMS, RCMP Saskatchewan 2025: SWOC / Seatbelts-Windows-Children-Out,
  about 60 s to act; car floats 15-63 s before water reaches the side windows; electric windows normally work 30-60 s;
  a window can be opened in 10-15 s; doors can't be opened shortly after impact (hydrostatic pressure); don't use the phone
  until out; Canada average emergency response about 8 minutes (Edmonton Journal 2022, Giesbrecht).
- Yahoo/Giesbrecht: easier to push than pull children out; cars in deep water usually sink nose first.
- CBS SF / Giesbrecht: don't try to break the windshield, the front is heaviest and sinks first.
- Giesbrecht (1-10-1 background): hypothermia takes more than an hour for most adults; earlier deaths come from cold shock
  and cold incapacitation of muscles."""
VOICE = {"N": ([["am_michael", .7], ["am_liam", .3]], 1.07, 'ref'), "J": ("am_fenrir", 1.12), "L": ("af_sky", 1.12)}
RED = {"lake", "ice", "won't", "wont", "sinks", "under", "freezing", "arms", "dont"}


def K(k, **kw): return dict(k=k, **kw)
def RULE(n, text, under, **k): return dict(k='rule', n=n, text=text, under=under, **k)
def BIG(text, under, **k): return dict(k='big', text=text, under=under, **k)


L = [
 ("N", "If your car goes into a [lake], you have about [60|sixty] seconds.",
  [K('ext', wl=[.18, .3], splash=True, flash=.2, shake=.2, push=.1), K('cab', wl=[.25, .32], expr='shock', shake=.1),
   BIG('60 SEC', K('ext', wl=[.3, .34]), label='TO GET OUT OF A SINKING CAR', fs=290)], dict(chip='CAR IN WATER · SURVIVAL RULES')),
 ("N", "Jay hits black [ice]. His daughter Lily is in the back.",
  [K('road', skid=[0, 1], push=.08), K('back', expr='scared', look=-.6, push=.06)], dict(chip='WINDOWS UNDER IN 0:60')),
 ("N", "The car hits the water and floats. For now.",
  [K('ext', wl=[.12, .26], splash=True, shake=.12, push=.08), K('ext', wl=[.26, .3], push=.14, cam='close')]),
 ("L", "Daddy, the water's coming in!", [K('back', expr='scared', mouth='open', talk=True, floor=[.1, .2], push=.1)]),
 ("N", "His first move is the phone.", [K('phone', dial=[0, 1], push=.08), K('cab', wl=[.32, .35], expr='worried', phone=True)], dict(chip='WINDOWS UNDER IN 0:50')),
 ("N", "Survival rule one. [Don't] call first.", [K('phone', dial=1, no=.35), RULE(1, "DON'T CALL FIRST", K('phone', dial=1))]),
 ("N", "In Canada, help takes about [8|eight] minutes on average. You have one.",
  [BIG('8 MIN', K('ext', wl=[.34, .37]), label='AVERAGE RESPONSE TIME, CANADA', fs=300), BIG('1 MIN', K('cab', wl=[.36, .38], expr='worried'), label='WHAT YOU HAVE', fs=300, col='#ff4058')], dict(chip='WINDOWS UNDER IN 0:45')),
 ("N", "Rule two. Seatbelt off.", [RULE(2, 'SEATBELT OFF', K('belt')), K('belt', click=[.2, .5], push=.1)]),
 ("N", "Then he pushes the door.", [K('door', push2=[0, 1], push=.06), K('cab', wl=[.38, .4], expr='angry', lean=1)], dict(chip='WINDOWS UNDER IN 0:35')),
 ("N", "It [won't] move. The water outside holds it shut.", [K('door', push2=1, arrows=True, no=.3, shake=.05), K('ext', wl=[.4, .42], arrows=True, cam='close', push=.12)]),
 ("N", "Rule three. Forget the door. Open the [window].", [RULE(3, 'OPEN THE WINDOW', K('win', down=0, wl=.36)), K('win', down=[0, .2], wl=.36, push=.1)]),
 ("N", "Power windows usually keep working for [30|thirty] to [60|sixty] seconds.",
  [K('win', down=[.2, .6], wl=.37, push=.08), BIG('30-60 SEC', K('win', down=.6, wl=.38), label='POWER WINDOWS USUALLY STILL WORK', fs=230)], dict(chip='WINDOWS UNDER IN 0:25')),
 ("N", "Fast hands get one open in about [10|ten] seconds.", [K('win', down=[.6, 1], wl=.39, push=.1), K('cab', wl=[.46, .47], expr='worried', open=1)]),
 ("N", "Skip the windshield. The heavy front sinks first.", [K('ext', wl=[.47, .5], tl=[6, 12], push=.08), K('ext', wl=[.5, .52], tl=[12, 14], cam='close', push=.14)], dict(chip='WINDOWS UNDER IN 0:15')),
 ("N", "Rule four. Children first.", [RULE(4, 'CHILDREN FIRST', K('back', expr='scared')), K('back', expr='scared', unbuckle=[.2, .7], push=.1)]),
 ("N", "Unbuckle her. Push her out the window. Pushing is easier than pulling.",
  [K('back', expr='worried', unbuckle=[0, 1]), K('win', down=1, wl=.41, lily=[0, 1], push=.08), K('ext', wl=[.52, .55], tl=[14, 16], climb=[0, 1])], dict(chip='WINDOWS UNDER IN 0:05')),
 ("N", "Then you. Up onto the roof.", [K('roof', sink=[0, .15], jay=[0, 1], push=.08), K('ext', wl=[.58, .66], tl=[16, 18], onroof=True, push=.1)], dict(chip='WATER AT THE WINDOWS')),
 ("N", "Seconds later, the car [sinks], nose first.", [K('ext', wl=[.7, 1.1], tl=[18, 30], onroof=True, push=.06, shake=.05), K('roof', sink=[.3, .8], push=.1)], dict(chip='CAR GOING UNDER')),
 ("N", "Now they're in open water. Near [freezing].", [K('swim', push=.06), K('swim', close=True, expr='worried', push=.12)], dict(chip='OPEN WATER')),
 ("N", "Shore lights, about [50|fifty] meters away.", [K('swim', shore=True, push=.1), BIG('50 M', K('swim', shore=True), label='TO THE SHORE', fs=300)], dict(chip='SHORE: 50 M')),
 ("N", "Hypothermia takes over an hour. Your [arms] can quit much sooner.", [K('swim', close=True, expr='sad', push=.1), BIG('1 HOUR+', K('swim'), label='BEFORE HYPOTHERMIA, MOST ADULTS', fs=260), K('swim', close=True, expr='worried', push=.12)]),
 ("N", "Would you swim for shore with her, or float and wait for headlights?",
  [K('swim', shore=True, push=.1), K('swim', close=True, expr='worried', look=1, push=.1), K('road', empty=True, lights=True, push=.08)]),
]
