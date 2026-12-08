"""Survival Rules (kit look) #1: supermarket outbreak. Fictional threat, sourced facts (sources in post description only):
- OSHA 29 CFR 1910.36(d)(1): exit route doors must open from the inside at all times without keys, tools or special knowledge;
  a panic bar that locks only from the outside is permitted on exit discharge doors.
- NFSA / municipal fire departments: sprinkler heads activate individually by heat (commonly 135-165 F, 155 F typical); smoke does not
  trigger them; most fires controlled by one head (NFSA: ~90% of cases one head).
- USDA FSIS / CDC: fridge keeps food safe ~4 h without power if closed; full freezer ~48 h, half-full ~24 h; freezer at 0 F or below.
- WAC 296-800-31067 / Cal. Title 8 §3249: walk-in freezer doors must open from the inside even when locked from outside."""
VOICE = {"N": ([["am_michael", .7], ["am_liam", .3]], 1.07, 'ref'), "J": ("am_fenrir", 1.12), "R": ("bf_emma", 1.05)}
L = [
 ("J", "Don't touch that door!", []),
 ("N", "Closing time. An outbreak starts outside. You're stuck in a grocery store with one clerk. His name is Jay.", []),
 ("N", "Survival rule one. Don't panic about the locked doors. An exit door has to open from the inside. No key. No code.", []),
 ("N", "That push bar only locks from the outside. They can't get in. But you can always get out.", []),
 ("J", "I'm blocking it anyway.", []),
 ("N", "Rule two. Don't set off the sprinklers as a distraction. They don't all go off at once.", []),
 ("N", "Each head opens on its own, from heat, around one hundred fifty-five degrees. Usually, just one.", []),
 ("N", "Rule three. Eat in the right order. The power is out.", []),
 ("N", "The fridge aisle is safe for about four hours. A full freezer, about forty-eight.", []),
 ("N", "So the milk and the meat go first. The cans can wait for weeks.", []),
 ("N", "Rule four. The walk-in freezer can't trap you. Its door has to open from the inside.", []),
 ("N", "But it's zero degrees in there. It's a hiding spot, not a home.", []),
 ("N", "Hour nine. Knocking. A mother and her son are at the glass.", []),
 ("R", "Please. We're not bitten.", []),
 ("J", "Two more people. Our forty-eight hours just got shorter.", []),
 ("N", "One push on the bar opens it. Would you let them in?", []),
]
SHOTS = ['hook', 'intro', 'rule1', 'bar', 'carts', 'rule2', 'heat', 'rule3', 'fridge', 'order', 'rule4', 'cold', 'knock', 'rosa', 'jay', 'end']
