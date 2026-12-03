"""Survival Rules #3: cruise ship outbreak. Fictional threat, sourced facts (sources go in the post description only):
- Wikipedia 'COVID-19 pandemic on Diamond Princess': 3,711 aboard, 712 infected, quarantine off Yokohama from ~3 Feb 2020.
- CDC Vessel Sanitation Program FAQ: an outbreak is 3% or more of passengers or crew with GI symptoms.
- Wikipedia 'General emergency signal': seven or more short blasts and one long; grab life vests, go to muster stations.
- Gard 'Power-operated watertight doors can be deadly': crew crushed and killed; bridge 'doors closed' mode closes doors automatically.
- IMO 'Passenger ships': ships should remain viable for at least three hours for orderly evacuation.
- Wikipedia 'Lifeboat (shipboard)': 3 litres of fresh water for each person the lifeboat is designed to hold."""
VOICE = {"N": ("am_adam", 1.06), "J": ("am_michael", 1.14)}
RED = {"ocean", "them", "crushed", "death", "anymore", "infected"}

def K(k, **kw): return dict(k=k, **kw)
def RULE(n, text, under, **k): return dict(k='rule', n=n, text=text, under=under, **k)
def BIG(text, under, **k): return dict(k='big', text=text, under=under, **k)
HOOK = K('wtd', sil=2, close=[.3, 2.2], shake=.15, flash=.6, push=.06)

L = [
 ("N", "If an outbreak starts on a cruise ship, there is nowhere to run. Just [ocean].",
  [HOOK, K('corr', glow='red', sil=True, flicker=True, push=.16), K('ship', redDecks=2, flicker=True, push=.08)], dict(chip='CRUISE SHIP OUTBREAK · SURVIVAL RULES')),
 ("N", "Deck nine. Two in the morning. Three days from the next port.",
  [K('ship', push=.1, drift=1), K('corr', jay=True, jayBack=True, jayZ=.22, push=.12)], dict(chip='DECK 9 · 2:04 AM')),
 ("N", "It has happened before. In [2020|twenty twenty], the Diamond Princess carried [3,711|three thousand seven hundred eleven] people.",
  [K('ship', push=.06), BIG('3,711', K('ship'), label='PEOPLE ON THE DIAMOND PRINCESS, 2020', fs=300), K('deck', push=.04)]),
 ("N", "A virus spread on board. [712|Seven hundred twelve] were [infected].",
  [K('deck', reds=40, push=.05), BIG('712', K('deck', reds=40), label='INFECTED ON BOARD', fs=320, col='#ff4058')]),
 ("N", "Tonight, it is not a virus.", [K('corr', glow='red', sil=True, push=.2, flash=.4, shake=.08)]),
 ("N", "Survival rule one. Count the sick.", [K('deck', reds=10, push=.04), RULE(1, 'COUNT THE SICK', K('deck', reds=10))], dict(chip='DECK 9 · 2:11 AM')),
 ("N", "The CDC calls it an outbreak when [3|three] percent of passengers or crew get sick.",
  [BIG('3%', K('deck', reds=10), label='CDC OUTBREAK LINE ON A CRUISE SHIP', fs=360), K('deck', reds=12)]),
 ("N", "On a ship that size, that's about one hundred eleven people.", [K('deck', reds=111, push=.06, label='~111 PEOPLE', labelCol='#ff4058'), K('face', bg='corr', expr='worried', look=.6)]),
 ("J", "Why is the hallway so quiet?", [K('face', bg='corr', expr='worried', mouth='open', talk=True, flicker=True), K('corr', flicker=True, push=.14)]),
 ("N", "Survival rule two. Know the signal.", [K('signal', at=9), RULE(2, 'KNOW THE SIGNAL', K('signal', at=9))]),
 ("N", "Seven short blasts, one long. Grab your life vest. Go to your muster station.",
  [K('signal', at=0, push=.05), K('muster', push=.08), K('deck', reds=0, push=.04)], dict(chip='DECK 9 · ALARM')),
 ("N", "Everyone on board goes to the same few rooms.", [K('deck', converge=[0, 2], reds=20, push=.03), K('muster', push=.1)]),
 ("N", "Including [them].", [K('deck', converge=[-5, 1], reds=111, shake=.06, push=.04), K('muster', eyes=.18, red=.06, push=.12)]),
 ("N", "Survival rule three. Respect the watertight doors.", [K('wtd', push=.08), RULE(3, 'RESPECT THE WATERTIGHT DOORS', K('wtd'), fs=76)], dict(chip='DECK 9 · 2:19 AM')),
 ("N", "From the bridge, the crew can switch them to closed. Then they close on their own.",
  [K('wtd', close=[.4, 2.6], push=.06), K('face', bg='corr', expr='shock', look=-.8)]),
 ("N", "Doors like these have [crushed] crew members to [death].", [K('wtd', closed=True, push=.1, shake=.05), BIG('CRUSHED', K('wtd', closed=True), label='POWER-OPERATED WATERTIGHT DOORS', fs=260, col='#ff4058')]),
 ("N", "But a closed door also stops [them].", [K('wtd', sil=2, close=[.2, 1.4], shake=.12)]),
 ("N", "Survival rule four. The ship is built to buy you time.", [K('boat', push=.06), RULE(4, 'THE SHIP BUYS YOU TIME', K('boat'), fs=88)], dict(chip='DECK 9 · 2:26 AM')),
 ("N", "Passenger ships are designed to stay viable for at least [three|three] hours, so everyone can get off.",
  [K('ship', push=.06), BIG('3 HOURS', K('ship'), label='MINIMUM TIME TO EVACUATE, BY DESIGN', fs=290), K('boat', push=.08)]),
 ("N", "And every lifeboat carries [3|three] liters of water per seat.", [K('boat', water=True, push=.06), K('ship', redDecks=1, push=.08)]),
 ("N", "Then the alarm sounds. Seven short. One long.", [K('signal', at=0, push=.04, red=.05), K('face', bg='corr', expr='shock', flicker=True, glowBg='red')], dict(chip='DECK 9 · ALARM')),
 ("N", "Your muster station is full of people. And some of them aren't people [anymore].",
  [K('muster', push=.08), K('muster', eyes=.22, push=.14, red=.05), K('face', bg='muster', expr='scared', sweat=True)]),
 ("N", "Do you go?", [K('corr', glow='red', sil=True, flicker=True, push=.16, w=.9), dict(HOOK, w=1.1)]),
]
