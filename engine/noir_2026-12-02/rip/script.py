"""Survival Rules: rip current (noir engine, daylight beach). Sources (post description only):
- NOAA (noaa.gov, oceanservice.noaa.gov): >80% of surf beach lifeguard rescues; avg 1-2 ft/s, measured up to 8 ft/s, faster than an
  Olympic swimmer; panicked swimmers drown from fatigue swimming straight back; ~100 deaths a year (USLA estimate).
- NWS/NHC "Survive a Rip Current": rips pull you away from shore, not under; relax and float; swim parallel, then at an angle with the waves; wave for help.
- NOAA Ocean Today (Dr. Greg Dusek): people who try to make rescues themselves often drown; throw something that floats and get a lifeguard.
- AP: a rip eventually dissipates but may leave the swimmer in deeper water.
- AP / lifeguards: "flip, float and follow"; surface water in a rip often looks calm."""
VOICE = {"N": ([["am_michael", .7], ["am_liam", .3]], 1.07, 'ref'), "J": ("am_fenrir", 1.15), "L": ("af_sky", 1.12)}
RED = {"trap", "rip", "drown", "exhaustion", "under", "empty"}


def K(k, **kw): return dict(k=k, **kw)
def RULE(n, text, under, **k): return dict(k='rule', n=n, text=text, under=under, **k)
def BIG(text, under, **k): return dict(k='big', text=text, under=under, **k)


L = [
 ("N", "The water looks calm. That's the [trap].", [K('aerial', jay=[[.5, .78], [.5, .6]], rip=True, push=.1), K('surf', shore=[.3, .45], expr='shock', push=.1)], dict(chip='RIP CURRENT · SURVIVAL RULES')),
 ("N", "Jay swims into the gap between the waves. It looks flat and safe.", [K('shore', jay='swim', push=.06), K('aerial', jay=[[.5, .8], [.5, .74]], rip=True, glow=True, push=.1)]),
 ("N", "Ten seconds later, the beach is far away.", [K('surf', shore=[.6, 1], expr='worried', push=.1), K('aerial', jay=[[.5, .7], [.5, .45]], rip=True, arrows=True)], dict(chip='SHORE: 30 M')),
 ("J", "I'm swimming hard. I'm not moving!", [K('surf', shore=1, expr='scared', mouth='open', talk=True, splash=True, push=.12)]),
 ("N", "This is a [rip] current. A river running out to sea.", [K('aerial', jay=[.5, .42], rip=True, arrows=True, push=.08), K('cut', jay=.4, flow=True, push=.1)], dict(chip='SHORE: 45 M')),
 ("N", "Over [80|eighty] percent of beach lifeguard rescues are rip currents.", [BIG('80%', K('aerial', jay=[.5, .4], rip=True, arrows=True), label='OF SURF BEACH LIFEGUARD RESCUES', fs=320), K('shore', tower=True, push=.08)]),
 ("N", "Survival rule one. Don't fight it.", [RULE(1, "DON'T FIGHT IT", K('surf', shore=1, expr='scared', splash=True)), K('surf', shore=1, expr='angry', splash=True, push=.1)]),
 ("N", "Rips can hit about [8|eight] feet per second. Faster than an Olympic swimmer.",
  [BIG('8 FT/S', K('aerial', jay=[.5, .38], rip=True, arrows=True), label='TOP MEASURED RIP CURRENT SPEED', fs=280), K('race', push=.08)], dict(chip='SHORE: 60 M')),
 ("N", "Most victims don't get pulled down. They wear out fighting straight back.", [K('surf', shore=1, expr='sad', splash=True, tired=True, push=.12), K('cut', jay=.35, flow=True, push=.08)]),
 ("N", "Rule two. Flip and float.", [RULE(2, 'FLIP AND FLOAT', K('float')), K('float', push=.12)]),
 ("N", "A rip pulls you out. Not [under].", [K('cut', jay=.3, flow=True, labels=True, push=.08), K('float', close=True, push=.1)], dict(chip='SHORE: 70 M')),
 ("N", "Floating saves energy. Rips usually weaken past the breaking waves.", [K('float', push=.1), K('aerial', jay=[.5, .26], rip=True, push=.08)]),
 ("N", "Rule three. Swim parallel to the shore.", [RULE(3, 'SWIM PARALLEL TO SHORE', K('aerial', jay=[.5, .3], rip=True), fs=100), K('aerial', jay=[[.5, .3], [.78, .32]], rip=True, side=True, push=.08)]),
 ("N", "Rips are often narrow. Get out the side, then let the waves carry you in at an angle.",
  [K('aerial', jay=[[.78, .32], [.86, .55]], rip=True, side=True, push=.06), K('surf', shore=[1, .5], expr='worried', push=.1), K('aerial', jay=[[.86, .55], [.82, .8]], rip=True, push=.08)]),
 ("N", "Rule four. Wave and yell for help.", [RULE(4, 'WAVE AND YELL', K('surf', shore=.5, wave=True)), K('surf', shore=.5, wave=True, expr='worried', push=.1)], dict(chip='SHORE: 20 M')),
 ("N", "His feet touch sand. He made it.", [K('shore', jay='out', push=.08), K('surf', shore=.15, expr='happy', push=.1)], dict(chip='SAFE')),
 ("N", "Then Lily points. A boy is in the same calm gap.", [K('shore', lily='point', push=.1), K('aerial', jay=[.84, .86], boy=[[.5, .7], [.5, .55]], rip=True, arrows=True, push=.08)], dict(chip='SHORE: 25 M')),
 ("L", "Daddy, he can't get back!", [K('shore', lily='point', talk=True, push=.12)]),
 ("N", "Lifeguards warn: people who swim out to rescue often [drown] themselves.", [K('cut', jay=.45, boy=True, flow=True, push=.08), K('surf', shore=.9, who='boy', expr='scared', splash=True, push=.1)]),
 ("N", "The tower is [empty]. You have a cooler. It floats.", [K('shore', tower=True, empty=True, push=.1), K('shore', cooler=True, push=.12)]),
 ("N", "Would you swim out to him, or throw the cooler and run for help?",
  [K('aerial', jay=[.84, .9], boy=[.5, .5], rip=True, arrows=True, push=.08), K('shore', jay='stand', cooler=True, lily='point', push=.1), K('surf', shore=.9, who='boy', expr='scared', splash=True, push=.1)]),
]
