"""Survival Rules (kit look): tornado downtown. Sources (post description only):
- CDC "Safety Guidelines: During a Tornado": signs (dark or green-colored sky, large hail, loud roar like a freight train); tornadoes can strike
  without time for a warning; lowest level, inside room without windows; stay away from windows; avoid large open rooms (cafeterias, gyms);
  cover your head with anything; basement is best.
- Missouri StormAware: taking time to open windows puts you in danger.
- NWS Goodland "Tornado myths" / Missouri StormAware / The Weather Channel: opening windows to equalize pressure is a myth; winds do the damage.
- NPR 2011 (interior room, hallway or stairwell; the more walls between you and the tornado, the better)."""
VOICE = {"N": ([["am_michael", .7], ["am_liam", .3]], 1.07, 'ref'), "M": ("am_echo", 1.1)}
L = [
 ("M", "Is that a train?", []),
 ("N", "There are no train tracks downtown. You're on Main Street, and the sky just turned green.", []),
 ("N", "Survival rule one. Know the signs. A dark, greenish sky. Large hail. A loud roar, like a freight train.", []),
 ("N", "Don't wait for the siren. Sometimes a tornado hits before anyone can warn you.", []),
 ("N", "Rule two. Get inside. The lowest floor. An inside room, away from windows.", []),
 ("N", "A basement is best, if there is one.", []),
 ("N", "This store's front is almost all glass. So you don't stay at the front.", []),
 ("N", "Rule three. Skip the big open sales floor. Go to the back. The more walls between you and the tornado, the better.", []),
 ("N", "Rule four. Don't open the windows to equalize the pressure. That's a myth. The wind does the damage, not the pressure.", []),
 ("N", "Opening them just wastes time you don't have.", []),
 ("N", "Rule five. Get down and cover your head and neck. Use your arms, a coat, anything.", []),
 ("N", "Then you see him. A man across the street, at his car.", []),
 ("M", "I have to get home!", []),
 ("N", "The roar gets louder. The door is still open.", []),
 ("N", "Would you run out and pull him in, or close the door?", []),
]
SHOTS = ['hook', 'green', 'rule1', 'siren', 'rule2', 'basement', 'glass', 'rule3', 'rule4', 'waste', 'rule5', 'him', 'car', 'roar', 'end']
