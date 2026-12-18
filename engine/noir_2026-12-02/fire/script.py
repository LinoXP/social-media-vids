"""Survival Rules: house fire at night (noir look). Sources (post description only):
- ready.gov "Home Fires": crawl low, heavy smoke and poisonous gases collect first along the ceiling; feel the door, if hot use second way out.
- NFPA / Oregon State Fire Marshal / NC OSFM: as little as 2 minutes to escape after the smoke alarm sounds.
- Georgia GEMA / Milpitas FD: back of the hand, not palm or fingers (burns there impair crawling and ladders).
- NC OSFM: a small flame can become a major fire in under 30 s; Lincoln County NC (NFPA): back of the hand is more sensitive to heat.
- UL FSRI "Close Before You Doze": closed-door rooms under 100 F vs 1,000+ F in open-door rooms.
- USFA/FEMA, NFPA hotel sheet, Tempe FD: if trapped, close the door, seal cracks with towels, call 911, signal at the window
  with a light-coloured cloth or flashlight; never go back inside."""
VOICE = {"N": ([["am_michael", .7], ["am_liam", .3]], 1.07, 'ref'), "J": ("am_fenrir", 1.15), "L": ("af_sky", 1.12)}
RED = {"hot", "fire", "trapped", "poison", "ceiling", "shut", "1,000", "thousand"}


def K(k, **kw): return dict(k=k, **kw)
def RULE(n, text, under, **k): return dict(k='rule', n=n, text=text, under=under, **k)
def BIG(text, under, **k): return dict(k='big', text=text, under=under, **k)


L = [
 ("N", "Your smoke alarm goes off. You may have about [2|two] minutes.",
  [K('bed', smoke=[.35, .5], wake=1, expr='shock', flash=.15, push=.1), K('alarm', push=.12),
   BIG('2 MIN', K('house', smoke=.5), label='TO GET OUT AFTER THE ALARM', fs=300)], dict(chip='HOUSE FIRE · SURVIVAL RULES')),
 ("N", "It's three in the morning. Jay wakes up in thick smoke.", [K('house', smoke=[.3, .45], push=.08), K('bed', smoke=[.45, .55], wake=[0, 1], expr='scared', push=.1)], dict(chip='3:02 AM')),
 ("J", "Lily! Lily, get up!", [K('bed', smoke=.55, wake=1, expr='angry', mouth='open', talk=True, push=.12)]),
 ("N", "His daughter sleeps across the hall.", [K('house', smoke=.55, focus='lily', push=.1), K('lroom', expr='sad', sleep=True, push=.08)]),
 ("N", "A small flame can turn into a major fire in under [30|thirty] seconds.", [K('hall', push=.1), BIG('30 SEC', K('house', smoke=.55, fireHall=True), label='SMALL FLAME TO MAJOR FIRE', fs=300)]),
 ("N", "Survival rule one. Get low.", [RULE(1, 'GET LOW', K('bed', smoke=.6, wake=1)), K('crawl', smoke=.6, push=.1)]),
 ("N", "Heavy smoke and [poison] gases collect at the [ceiling] first. The cleaner air is near the floor.",
  [K('crawl', smoke=[.6, .66], labels=True, push=.06), K('crawl', smoke=.66, close=True, push=.12), K('house', smoke=[.6, .7], push=.1)], dict(chip='3:03 AM')),
 ("N", "Rule two. Test the door with the back of your hand.", [RULE(2, 'BACK OF THE HAND', K('door', heat=0)), K('door', heat=[0, .4], touch=[0, 1], push=.1)]),
 ("N", "Not your palm. The back feels heat faster, and you may need your palms to climb out.", [K('door', heat=.4, touch=1, palm=True, push=.08), K('bed', smoke=.7, wake=1, expr='worried', look=.8, push=.1)]),
 ("N", "The door is [hot].", [K('door', heat=[.5, 1], touch=1, push=.14, shake=.06)]),
 ("N", "Rule three. A hot door stays [shut].", [RULE(3, 'A HOT DOOR STAYS SHUT', K('door', heat=1), fs=96), K('hall', push=.1)]),
 ("N", "The [fire] could be right on the other side.", [K('hall', push=.12, shake=.05), K('house', smoke=.75, fireHall=True, push=.08)], dict(chip='3:04 AM')),
 ("N", "Rule four. If you're [trapped], seal the door.", [RULE(4, 'TRAPPED? SEAL THE DOOR', K('towel', k2=0), fs=96), K('towel', k2=[0, 1], push=.1)]),
 ("N", "Towels in the cracks. Call [911|nine one one]. Wave something light at the window.",
  [K('towel', k2=1, push=.06), K('phone', dial=[0, 1]), K('window', wave=True, push=.1)]),
 ("N", "Sirens. Still far away.", [K('window', wave=True, sirens=[0, .3], wide=True, push=.06), K('window', wave=True, sirens=.3, push=.12)], dict(chip='3:05 AM')),
 ("N", "Then he remembers. Lily's door. Was it closed?", [K('bed', smoke=.6, wake=1, expr='scared', look=.8, push=.12), K('house', smoke=.8, fireHall=True, focus='lily', push=.1)]),
 ("N", "In fire tests, rooms behind closed doors stayed under about [100|a hundred] degrees Fahrenheit.",
  [K('lroom', expr='scared', push=.08, therm=100), BIG('100°F', K('lroom', expr='scared'), label='ROOM BEHIND A CLOSED DOOR', fs=300, col='#40dcc8')]),
 ("N", "Open-door rooms passed [1,000|a thousand].", [BIG('1,000°F', K('hall'), label='ROOM WITH AN OPEN DOOR', fs=260, col='#ff4058'), K('hall', push=.12)]),
 ("L", "Daddy? I'm scared!", [K('lroom', expr='scared', mouth='open', talk=True, push=.12)]),
 ("N", "Her voice comes through the wall. Her door is shut.", [K('house', smoke=.85, fireHall=True, focus='both', push=.08), K('lroom', expr='sad', push=.1)], dict(chip='3:06 AM')),
 ("N", "Would you open the [hot] door to reach her, or trust her door and wait for the ladder?",
  [K('door', heat=1, touch=0, push=.1), K('bed', smoke=.8, wake=1, expr='worried', look=.8, push=.1), K('house', smoke=.85, fireHall=True, focus='both', push=.08)]),
]
