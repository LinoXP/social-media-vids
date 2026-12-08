"""Survival Rules (kit look) #2: streetcar stuck in a blizzard. Real winter-storm guidance (sources in post description only):
- New Bedford Emergency Management / Mass.gov / Illinois Extension: stay with your vehicle; don't leave to search for help unless
  help is visible within 100 yards; disorientation comes quickly in blowing snow.
- CT DPH (Winter Driving) / CDC via WV DHHR: huddle together for warmth; use newspapers, maps, floor mats as insulation; clap hands,
  move arms and legs; if more than one person, take turns sleeping.
- CDC / ND Response / Illinois Extension: do not eat snow, it lowers body temperature; melt it first.
- NWS / Illinois Extension: tie a colored cloth, preferably red, to the antenna or door so rescuers can see you.
- CDC: hypothermia warning signs: shivering, exhaustion, confusion, fumbling hands, memory loss, slurred speech, drowsiness.
  Mayo Clinic / WebMD: shivering may stop as body temperature drops; shivering means heat regulation is still active.
- Michigan State Police OHSP: no blankets? use floor mats, newspapers, seat covers for insulation."""
VOICE = {"N": ([["am_michael", .7], ["am_liam", .3]], 1.07, 'ref'), "J": ("am_fenrir", 1.12), "O": ("bm_george", 0.9)}
L = [
 ("J", "Nobody leaves this car!", []),
 ("N", "A blizzard hits the city. The power line snaps. Your streetcar stops dead, halfway across town. Four people on board.", []),
 ("N", "Survival rule one. Stay with the vehicle.", []),
 ("N", "In blowing snow, people get lost fast. Only walk for help if you can see it, within a hundred yards.", []),
 ("N", "Rule two. Huddle together and share body heat. Stuff newspapers inside your coat. Layers trap heat.", []),
 ("N", "No blankets? Use floor mats, maps, seat covers. Anything.", []),
 ("N", "Rule three. Keep moving. Clap your hands. Move your arms and legs.", []),
 ("N", "And take turns sleeping. Someone always stays awake.", []),
 ("N", "Rule four. Thirsty? Don't eat the snow. It lowers your body temperature. Melt it first.", []),
 ("N", "Rule five. Tie something red outside, so rescuers can find you.", []),
 ("N", "Hour six. The old man stops shivering.", []),
 ("N", "Shivering means his body is still fighting the cold.", []),
 ("N", "That's not good news. Confusion. Slurred speech. Sleepiness. Those are signs of hypothermia.", []),
 ("O", "I'm fine. Just let me sleep.", []),
 ("N", "Through the snow, you see the lights of the depot. Half a mile away.", []),
 ("J", "Rule one. Nobody leaves.", []),
 ("N", "Would you carry him there, or wait for rescue?", []),
]
SHOTS = ['hook', 'intro', 'rule1', 'lost', 'rule2', 'mats', 'rule3', 'sleep', 'rule4', 'rule5', 'hour6', 'fight', 'signs', 'old', 'lights', 'driver', 'end']
