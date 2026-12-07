"""Pilot in the Stickman kit style: Clarence Saunders / Piggly Wiggly. Sources (post description only):
Wikipedia 'Clarence Saunders (grocer)' (first store 6 Sept 1916, 79 Jefferson, Memphis; turnstiles, baskets, path past all goods, clerks removed;
patent 1,242,872 granted 9 Oct 1917; 615 stores in 1921, 1,267 by 1923; 1923 bear raid, $10M borrowed, 196,000 of 200,000 shares, $39 -> $124,
NYSE corner, five days instead of 24 hours; resigned mid-Aug 1923, assets to creditors; imitators Handy Andy, Helpy Selfy, Jitney Jungle).
Wikipedia 'Piggly Wiggly' (shoplifting losses offset by impulse purchasing)."""
VOICE = {"N": ([["am_michael", .7], ["am_liam", .3]], 1.07, 'ref')}
L = [
 ("N", "He fired the clerks in his grocery store, and made his customers do their job.", []),
 ("N", "Back then, you handed your list to a clerk behind the counter. The clerk fetched every item. You waited.", []),
 ("N", "Clarence Saunders thought that was slow and expensive. So in Memphis, he opened a store called Piggly Wiggly.", []),
 ("N", "A turnstile at the door. A basket in your hand. One long path past every shelf. And no clerk to ask.", []),
 ("N", "Yes, shoplifting got easier. But people grabbed things they never planned to buy. That paid for it.", []),
 ("N", "One store. Then six hundred fifteen stores. Then twelve hundred sixty-seven.", []),
 ("N", "He patented the self-serving store, and copycats popped up everywhere. Handy Andy. Helpy Selfy. Jitney Jungle.", []),
 ("N", "Then Wall Street came for him. Speculators bet his stock would crash.", []),
 ("N", "Saunders borrowed ten million dollars and bought almost every share. The price went from thirty-nine dollars to one hundred twenty-four.", []),
 ("N", "So the stock exchange changed the rules. The sellers got five days instead of one to deliver.", []),
 ("N", "Stock poured in from everywhere. By August, Saunders had to hand everything to his creditors.", []),
 ("N", "He lost the store he invented. But the next time you grab a basket, you're doing his clerk's job.", []),
]
SHOTS = ['hook', 'counter', 'idea', 'path', 'theft', 'grow', 'copy', 'wall', 'corner', 'rules', 'flood', 'end']
