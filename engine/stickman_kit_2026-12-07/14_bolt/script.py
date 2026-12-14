"""Survival Rules (kit look): lightning downtown. Sources (post description only):
- NOAA JetStream "Lightning Safety": rubber soles or rubber tires offer zero protection; US lightning kills 20-30 people per year on average; only lightning
  can strike outside the storm itself; When Thunder Roars, Go Indoors, stay 30 minutes after the last thunder.
- NWS Lightning Safety / NWS Upton "Myths and Facts": crouching doesn't make you safer outdoors; you are not safe anywhere outdoors; delayed action leads to
  many deaths; hard-topped metal vehicle with windows up is safe; "bolts from the blue" can strike far from the storm.
- Fox Weather (NWS stopped recommending the lightning crouch in 2008; the metal frame, not the tires, protects you).
- Environment and Climate Change Canada "Lightning facts and myths": 20% of lightning deaths occur from people sheltering under a tree or open gazebo."""
VOICE = {"N": ([["am_michael", .7], ["am_liam", .3]], 1.07, 'ref'), "M": ("am_echo", 1.1)}
L = [
 ("N", "You hear thunder. The sky above you is still blue. You're already in danger.", []),
 ("N", "Lightning can strike miles away from the storm. If you can hear thunder, you're close enough to be hit.", []),
 ("N", "Survival rule one. When thunder roars, go indoors. Not in a minute. Now.", []),
 ("N", "Rule two. Never hide under a tree. In Canada, about one in five lightning deaths happen under trees or open shelters.", []),
 ("N", "No building close? A car with a metal roof works. Windows up.", []),
 ("N", "But not because of the rubber tires. That's a myth. The metal body carries the strike around you, into the ground.", []),
 ("N", "Rule three. Forget the old lightning crouch. Weather experts stopped recommending it in 2008.", []),
 ("N", "There is no safe place outside. Your only real move is to get in.", []),
 ("N", "Rule four. Wait 30 minutes after the last thunder before you go back out.", []),
 ("N", "The sky can look clear and lightning can still reach you.", []),
 ("N", "In the US, lightning kills about 20 people a year. Many of them simply waited too long.", []),
 ("M", "Relax, it's miles away!", []),
 ("N", "Your friend won't move. Do you go in without him, or drag him with you?", []),
]
SHOTS = ['hook', 'reach', 'rule1', 'tree', 'car', 'tires', 'crouch', 'nowhere', 'wait', 'clear', 'number', 'friend', 'end']
