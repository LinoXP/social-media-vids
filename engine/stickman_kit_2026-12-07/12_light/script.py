"""True story (kit look): the first electric traffic light.
Sources: History.com (first electric traffic signal, Euclid Ave & E 105th St, Cleveland, Aug 5 1914; Morgan T-shaped design patented 1923,
sold to GE); Smithsonian Magazine 'A Brief History of the Stoplight' (police waving arms, few drivers paid attention; Hoge borrowed red and green
from railroads; by 1930 all major American cities had at least one electric signal); WorldAtlas / Hans India (policeman in a booth with a manual
switch; conflicting signals impossible); Wikipedia William Potts (three-colour four-way tower, Detroit, Oct 1920); FHWA highways.dot.gov
(Morgan: T-shaped, Stop, Go and all-directional stop; sold to GE for $40,000); USPTO 2001 press release."""
VOICE = {"N": ([["am_michael", .7], ["am_liam", .3]], 1.07, 'ref'), "J": ("am_fenrir", 1.12)}
L = [
 ("N", "In 1914, one corner in Cleveland got something no street had ever had. A light that told you when to stop.", []),
 ("N", "Back then, cars, horses, bikes and streetcars all fought for the same crossing. Police stood in the middle and waved their arms.", []),
 ("J", "Stop! Hey! I said stop!", []),
 ("N", "Few drivers paid attention.", []),
 ("N", "An engineer named James Hoge had an idea. Take the red and green lights from the railroads, and put them on the street.", []),
 ("N", "On August fifth, 1914, his signal went up at Euclid Avenue and East 105th Street.", []),
 ("N", "It wasn't automatic. A policeman sat in a booth on the corner and flipped a switch by hand.", []),
 ("N", "And the wiring made it impossible to show green both ways at once.", []),
 ("N", "But there was nothing between green and red. The light just flipped, and drivers got no warning.", []),
 ("N", "In 1920, a Detroit police officer named William Potts added a third color. Yellow.", []),
 ("N", "In 1923, Cleveland inventor Garrett Morgan patented a T-shaped signal with a third position. It stopped every direction, so the crossing could clear.", []),
 ("N", "General Electric bought his patent for $40,000.", []),
 ("N", "By 1930, every major American city had at least one electric traffic light.", []),
 ("N", "Be honest. When the light turns yellow, do you speed up or stop?", []),
]
SHOTS = ['hook', 'chaos', 'cop', 'ignore', 'hoge', 'corner', 'booth', 'safe', 'problem', 'potts', 'morgan', 'ge', 'today', 'end']
