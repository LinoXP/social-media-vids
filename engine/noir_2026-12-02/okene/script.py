"""True story in noir look: Harrison Okene, tug Jascon-4, 26-28 May 2013. Sources (post description only):
- AP, NBC, ABC, Reuters: cook, ~4:50 am, in the toilet, tug flipped, 30 m / 100 ft, swept along a passage, 4 ft air pocket, one bottle of cola,
  two small flashlights that failed within a day, underwear, ~60 h; 12 aboard, 11 died; hammering heard; diver light went away, he swam after it;
  hand grabbed the diver; 'He's alive!'; ~60 h decompression.
- NBC (physicist M. Umansky, LLNL): ~6 m3 of pressurised air lasts about 60 hours.
- Explorersweb: certified commercial diver in 2015."""
VOICE = {"N": ([["am_michael", .7], ["am_liam", .3]], 1.1, 'ref'), "D": ("am_fenrir", 1.12)}
RED = {"bodies", "grabs", "black", "away", "kill", "flips", "body"}
def K(k, **kw): return dict(k=k, **kw)
def BIG(text, under, **k): return dict(k='big', text=text, under=under, **k)
END = 'TRUE STORY · MAY 2013'
L = [
 ("N", "A diver searches a sunken ship for bodies. He sees a hand. The hand grabs [him].",
  [K('corr', hand=[.3, .5], title=True, push=.1), K('corr', hand=[.6, 1], title=True, push=.08), K('grab', shake=.25, flash=.4, push=.12)], dict(chip=END)),
 ("N", "Rewind [60|sixty] hours. Harrison is a ship's cook, off Nigeria.", [K('tug', push=.08), K('galley', push=.1)], dict(chip='60 HOURS EARLIER')),
 ("N", "Almost 5 AM. He's on the toilet. A huge wave hits.", [K('toilet', push=.1), K('tug', wave=True, shake=.2, push=.1)], dict(chip='4:50 AM')),
 ("N", "The ship flips upside down. The lights go out.", [K('tug', wave=True, flip=True, shake=.3, push=.05), K('toilet', flip=True, shake=.25, push=.05)]),
 ("N", "Water drags him down a corridor, into another room.", [K('flood', shake=.2, push=.18), K('flood', shake=.2, close=True, push=.14)]),
 ("N", "The ship sinks [100|one hundred] feet, to the bottom of the sea.", [K('sink', a=[0, .75], push=.04), BIG('100 FT', K('sink', a=[.95, 1]), label='BELOW THE SURFACE', fs=330)], dict(chip='HOUR 1')),
 ("N", "But in one corner, the water stops. An air pocket, [four] feet high.", [K('pocket', rise=True, expr='scared', push=.08), K('sect', push=.12)]),
 ("N", "It works like a glass pushed upside down into a sink. The air can't get out.", [K('glass', a=[0, .9], push=.08), K('glass', a=[1, 1], lab=True, push=.12)]),
 ("N", "It's freezing. He has one bottle of [cola], and two small flashlights.", [K('pocket', expr='sad', push=.12), K('cola', push=.1)], dict(chip='TRAPPED')),
 ("N", "Within a day, both lights are dead. Everything is black.", [K('pocket', torch=True, expr='worried', push=.08), K('pocket', dark=True, expr='scared', push=.1)], dict(chip='HOUR 24')),
 ("N", "And every breath uses up his air. It could last about [60|sixty] hours.", [K('air', push=.06), K('pocket', dark=True, expr='sad', fog=True, push=.12)]),
 ("N", "Hour thirty. Hour forty. Hour fifty.", [K('pocket', dark=True, expr='sad', day='HOUR 30', push=.06), K('sect', day='HOUR 40', push=.08), K('pocket', dark=True, expr='worried', day='HOUR 50', fog=True, push=.1)], dict(chip='')),
 ("N", "Then, a sound. Someone is hammering on the hull.", [K('pocket', dark=True, expr='shock', push=.12), K('hull', push=.06)], dict(chip='HOUR 60')),
 ("N", "He sees a light. A diver! Then the light swims away.", [K('pocket', beam=[.1, .5], expr='shock', push=.08), K('pocket', beam=[.5, 1.5], expr='sad', push=.1)]),
 ("N", "So he dives into the [black] water, and reaches out.", [K('swim', push=.12), K('corr', hand=[0, .8], push=.12)]),
 ("N", "The diver thinks it's another body. Until it grabs [back].", [K('diver', push=.1), K('grab', shake=.25, flash=.4, push=.14)]),
 ("D", "He's alive! He's alive!", [K('diver', shock=True, push=.14)], dict(chip='FOUND ALIVE')),
 ("N", "But he can't just swim up. After that long down there, it could kill him.", [K('sink', a=[1, 1], line=True, push=.06), K('pocket', helm=True, expr='worried', push=.1)]),
 ("N", "He spends about [60|sixty] more hours in a pressure chamber.", [K('chamber', push=.12), K('chamber', close=True, push=.1)], dict(chip='DECOMPRESSION')),
 ("N", "Twelve men were on board. He is the only one who made it.", [K('candles12', push=.1), K('galley', sad=True, push=.1)]),
 ("N", "Two years later he goes back underwater. As a [professional] diver.", [K('cert', push=.1), K('reef', push=.08)], dict(chip='2015')),
 ("N", "Would you ever go near the ocean again?", [K('tug', calm=True, push=.08), K('corr', hand=[.1, .3], title=True, push=0)], dict(chip=END)),
]
