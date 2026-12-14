"""Long-form pilot: "A journey to the bottom of the ocean" (16:9, ~7 min).
Each line: (depth_m at line start, text spoken, [visual tags]). Numbers are written as words so TTS reads them right.
Sources (checked 2026-12-14):
- NOAA Ocean Service / Ocean Explorer: zones 0-200 / 200-1,000 / 1,000-4,000 / 4,000-6,000 / 6,000+ m; no surface light below 1,000 m;
  ~4 C in the midnight zone; pressure +1 atm per 10 m; Titanic at 3,800 m; Challenger Deep ~10,935 m (Greenaway et al. 2021);
  deepest fish: snailfish filmed at 8,336 m (Jamieson et al. 2023), likely limit ~8,400 m.
- NSF / WHOI: sunlit zone ~3 % of the ocean; twilight zone may hold more fish biomass than the rest of the ocean combined.
- PADI via Scientific American: recreational limit 40 m. Guinness: Ahmed Gabr 332.35 m scuba, 2014 (~12 min down, ~14 h up).
- Guinness/AIDA: Herbert Nitsch 214 m no-limits 2007; 253 m in 2012 (severe decompression sickness).
- Scientific American: diel vertical migration, largest on Earth, ~10 billion tons daily.
- Kubodera & Mori 2005: first photos of live giant squid, 900 m, Ogasawara, 2004; first video in habitat 2012 (Nature).
- NHM: sperm whales regularly 1,000-2,000 m; Cuvier's beaked whale 2,992 m and 137.5 min (Schorr et al. 2014, Guinness).
- Martini & Haddock 2017: ~3/4 of observed water-column animals bioluminescent (Monterey Bay).
- Trieste 1960 (US Navy history): ~5 h down, 20 min on the bottom; window cracked on the way down; Cameron solo 2012 (52 years later);
  until 2019 only three people had been to Challenger Deep. Guinness/JAMSTEC: plastic bag at 10,898 m, reported 2018.
- Dumbo octopus at 6,957 m (Jamieson & Vecchione 2020). Everest 8,849 m -> ~2 km of water above its peak in Challenger Deep.
"""
VOICE = {"N": ([["am_michael", .7], ["am_liam", .3]], 1.0, 'ref')}
L = [
 # cold open at the surface
 (0, "Twelve people have walked on the Moon. But for almost sixty years, only three people had ever been to the deepest point of the ocean.", ['moon']),
 (0, "It's nearly eleven kilometers down, where the water pushes on you more than a thousand times harder than the air does up here.", ['bigstat_1000']),
 (0, "Today, we're going all the way down. Meter by meter. And we'll meet the things that live along the way.", ['sub_surface']),
 (0, "Let's dive.", ['dive']),
 # sunlight zone
 (2, "This is the sunlight zone, the top two hundred meters. It's only about three percent of the ocean, but it holds most of the sea life you've ever seen. Reefs, dolphins, turtles, and most of the fish we eat.", ['card_sun', 'reef', 'dolphins', 'turtle']),
 (6, "It's the only layer with enough light for things to grow. Tiny drifting algae called phytoplankton live up here, and they make a big part of the oxygen you breathe.", ['plankton']),
 (8, "Notice the colors fading? Water swallows red light first. A few meters down, a red fish already looks brownish. Deeper still, it looks almost black.", ['redfish']),
 (10, "At ten meters, the pressure has already doubled. Every ten meters of water adds the weight of the entire atmosphere again.", ['gauge_2']),
 (40, "Forty meters. That's about as deep as most recreational scuba divers ever go.", ['diver40']),
 # twilight zone
 (200, "Two hundred meters. Welcome to the twilight zone. There's still a faint glow from above, but not enough for anything to grow.", ['card_twilight']),
 (214, "In two thousand seven, Herbert Nitsch rode a weighted sled down to two hundred and fourteen meters, on a single breath. Five years later, he reached two hundred and fifty-three, and barely survived it.", ['freediver']),
 (332, "The deepest scuba dive ever recorded reached three hundred and thirty-two meters. Ahmed Gabr got down in about twelve minutes. Coming back up safely took him almost fourteen hours.", ['gabr']),
 (380, "Scientists think the twilight zone may hold more fish than the rest of the ocean combined.", ['fishcloud']),
 (430, "And every night, something huge happens here. As the sun sets, trillions of animals, from tiny shrimp to fish and squid, swim up toward the surface to feed in the dark. Before dawn, they sink back down.", ['migration']),
 (500, "It's the largest migration on Earth. Roughly ten billion tons of animals, moving up and down, every single day.", ['bigstat_10bt']),
 (560, "Many of them make their own light. Lanternfish are covered in tiny glowing spots.", ['lanternfish']),
 (620, "Around here lives one of the strangest fish ever filmed, the barreleye. Its head is see-through, and its big green eyes sit inside it, looking straight up.", ['barreleye']),
 (700, "This is also where the legend of the kraken comes from. The giant squid. It can grow about as long as a bus.", ['squid']),
 (800, "For centuries, nobody had seen a live one in the deep. The first photos were taken in two thousand four, about nine hundred meters down, off Japan. The first video only came in twenty twelve.", ['squid', 'camera']),
 (880, "Its biggest enemy comes from above. Sperm whales hunt between one thousand and two thousand meters down, on a single breath. Some carry round scars from squid suckers.", ['spermwhale']),
 # midnight zone
 (1000, "One thousand meters. The last trace of sunlight is gone. From here to the bottom, it's completely dark. Forever.", ['card_midnight', 'lights_on']),
 (1100, "The water is about four degrees Celsius now, and it'll stay close to that all the way down.", ['thermo']),
 (1250, "In the dark, light becomes a weapon. About three out of four animals out here can glow.", ['jellies']),
 (1500, "The anglerfish dangles a glowing lure in front of its mouth. Whatever swims toward the light gets eaten.", ['angler']),
 (1800, "Finding a partner in this darkness is so hard that in some anglerfish species, the tiny male bites onto the female and fuses with her body. For life.", ['angler_male']),
 (2992, "Two thousand nine hundred and ninety-two meters. That's the deepest dive ever recorded for a mammal. A Cuvier's beaked whale, on a single breath. Another one stayed under for more than two hours.", ['beaked']),
 (3700, "Around three thousand seven hundred meters, we pass the average depth of the whole ocean.", ['avgline']),
 (3800, "And at three thousand eight hundred meters, in the North Atlantic, lies the Titanic. It sank in nineteen twelve, and nobody found it until nineteen eighty-five.", ['titanic']),
 (3850, "The pressure here is about three hundred and eighty times the surface. No diver could ever reach it. Only machines built for the deep.", ['gauge_380']),
 # abyss
 (4000, "Four thousand meters. The abyss. Down here, vast plains of mud cover a huge part of our planet.", ['card_abyss', 'plain']),
 (4300, "Food is incredibly scarce. Almost everything depends on what sinks from above. Dead plankton, waste, tiny flakes of debris. Scientists call it marine snow.", ['snow']),
 (4700, "Sometimes, a feast arrives. When a whale dies and sinks, its body can feed whole communities of animals for years. Even decades.", ['whalefall']),
 (5200, "And out on the mud, sea pigs, a kind of sea cucumber, wander in groups, eating their way across the floor.", ['seapigs']),
 # hadal
 (6000, "Six thousand meters. From here on, there's no open seafloor left. Only trenches. Deep cracks where one tectonic plate slides under another. This is the hadal zone, named after Hades, the Greek god of the underworld.", ['card_hadal', 'walls']),
 (6957, "Dumbo octopuses flap through the dark with fins that look like ears. One was filmed at almost seven thousand meters, the deepest octopus ever seen.", ['dumbo']),
 (8000, "Eight thousand meters. The pressure is now about eight hundred times the surface.", ['gauge_800']),
 (8336, "And here is the deepest fish ever filmed. A small, pale snailfish, eight thousand three hundred and thirty-six meters down, off Japan.", ['snailfish']),
 (8400, "Fish fight pressure with special molecules inside their cells. Around eight thousand four hundred meters, they can't pack in any more. Scientists think this is the limit for any fish.", ['fishlimit']),
 (8600, "Below this line, there are no fish at all. But life doesn't stop. Shrimp-like amphipods swarm over anything that falls, and giant single-celled creatures sit on the mud.", ['amphipods']),
 (9300, "In nineteen sixty, Jacques Piccard and Don Walsh rode a vessel called the Trieste down here. The descent took almost five hours. On the way, a loud crack shook the cabin. A window had cracked. They kept going.", ['trieste']),
 (10000, "They got only twenty minutes on the bottom. The next person to make it was James Cameron, alone, in twenty twelve. Fifty-two years later.", ['cameron']),
 (10600, "In twenty eighteen, scientists going through decades of deep-sea footage reported something lying almost ten thousand nine hundred meters down. A plastic shopping bag.", ['bag']),
 # the bottom
 (10935, "Ten thousand nine hundred and thirty-five meters. The Challenger Deep. The bottom of the world.", ['card_bottom', 'land']),
 (10935, "It's pitch black and just above freezing. The water presses down more than a thousand times harder than at the surface. That's more than an elephant's weight on every square inch of your body.", ['gauge_1094']),
 (10935, "If you dropped Mount Everest in here, its peak would still be about two kilometers underwater.", ['everest']),
 (10935, "We have better maps of the Moon and Mars than of our own seafloor. Most of the deep ocean has never been seen by human eyes.", ['zoomout']),
 (10935, "So, if you had a seat in that submarine, how deep would you go? Tell me in the comments.", ['question']),
]
