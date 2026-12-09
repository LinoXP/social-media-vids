"""Survival Rules (kit look): earthquake in a grocery store. Sources (post description only):
- Earthquake Country Alliance / ShakeOut "Earthquake Safety in Stores" and Recommended Safety Actions: Drop, Cover, Hold On; in a store
  getting next to a shopping cart may provide extra protection (also FEMA P-1078); if you must move away from heavy items on shelves,
  drop first and crawl only a short distance; walk out slowly after shaking, watching for aftershocks.
- Kirkland WA OEM: most common injuries come from unsecured objects and trying to move or run while shaking; doorways are a myth.
- CDC: stay inside if inside; greatest danger from falling debris is just outside doorways and close to outer walls; move away from display shelves.
- ShakeOut: do not run outside, do not stand in a doorway; a small jolt might be the start of a large earthquake.
- CDC: inside a crowded place, do not rush for doorways, others will have the same idea."""
VOICE = {"N": ([["am_michael", .7], ["am_liam", .3]], 1.07, 'ref'), "J": ("am_fenrir", 1.12), "R": ("bf_emma", 1.05)}
L = [
 ("J", "Get down! Get away from the shelves!", []),
 ("N", "Saturday morning. You're in aisle five with a full cart. Then the floor starts to move.", []),
 ("N", "Survival rule one. Don't run for the door.", []),
 ("N", "Most earthquake injuries come from falling objects, and from people trying to move while the ground shakes.", []),
 ("N", "And the danger zone is right outside the door, where glass and bricks come down.", []),
 ("N", "And you can't tell if a small jolt is the start of the big one.", []),
 ("N", "Rule two. Drop, before the earthquake drops you. Cover your head and neck. Hold on.", []),
 ("N", "Rule three. Get away from the tall shelves. But don't walk. Crawl, only as far as you have to.", []),
 ("N", "Rule four. Get next to your shopping cart. Safety experts say it can give you extra protection.", []),
 ("N", "Rule five. Forget the doorway. That's a myth.", []),
 ("N", "A door frame won't protect you. And in a crowded store, everyone rushes for the same door.", []),
 ("N", "Hold on until the shaking stops. Then walk out slowly. Aftershocks can hit at any moment.", []),
 ("N", "Thirty seconds later, it's quiet. Cans everywhere.", []),
 ("R", "Help! My husband is under the shelf!", []),
 ("N", "The shelf is heavy. The next aftershock could come any second.", []),
 ("J", "We have to get out. Now!", []),
 ("N", "Would you stay and lift it, or run for the door?", []),
]
SHOTS = ['hook', 'intro', 'rule1', 'injury', 'outside', 'jolt', 'rule2', 'rule3', 'rule4', 'rule5', 'crowd', 'after', 'quiet', 'rosa', 'heavy', 'jay', 'end']
