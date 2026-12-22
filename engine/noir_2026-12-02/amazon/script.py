"""True story in noir look: Juliane Koepcke, LANSA Flight 508, 24 Dec 1971. Sources (post description only):
- BBC World Service Outlook 2012 (first-person): free fall strapped to seat; day 10 boat, thought she was hallucinating; hut, gasoline on wound; 91 others died.
- Irish Times/NYT 2021: ~10,000 ft / 3,050 m; broken collarbone, eye swollen shut; bag of candy; creek -> stream -> river; day 11 forest workers;
  zoologist, later ran Panguana, declared a private conservation area in 2011.
- VICE interview: searched a full day for her mother; search planes heard, then stopped; three people found her.
- Wikipedia: father urged them to avoid the airline; 92 aboard."""
VOICE = {"N": ([["am_michael", .7], ["am_liam", .3]], 1.1, 'ref')}
RED = {"falls", "apart", "black", "gone", "stop", "caimans", "died", "alone", "warned"}


def K(k, **kw): return dict(k=k, **kw)
def BIG(text, under, **k): return dict(k='big', text=text, under=under, **k)


L = [
 ("N", "Christmas Eve, [1971]. This girl falls [two miles]. Still strapped to her seat.",
  [K('fall', s=.8, spin=[-14, 10], push=.1, title=True), K('fall', s=.42, spin=[20, 160], far=True, title=True, push=.06), K('fall', s=1.35, spin=[-8, 6], face=True, push=.1)], dict(chip='TRUE STORY · DEC 24, 1971')),
 ("N", "Juliane is [17|seventeen], flying home for Christmas.", [K('cabin', calm=True, push=.1), K('ticket', push=.1)], dict(chip='FLIGHT 508 · PERU')),
 ("N", "Her father had warned them not to fly this airline.", [K('dad', push=.12)]),
 ("N", "[92|Ninety-two] people on board. Then the sky turns black.", [K('plane', push=.08), K('cabin', dark=True, shake=.15, push=.12)], dict(chip='ALTITUDE 10,000 FT')),
 ("N", "Lightning hits. The plane breaks apart.", [K('plane', bolt=True, shake=.35, flash=.8, push=.1), K('plane', brk=True, shake=.4, flash=.6, push=.08)]),
 ("N", "The noise stops. She's outside. Falling, alone.", [K('fall', s=.55, spin=[150, 215], push=.08), K('fall', s=1.4, spin=[6, -8], face=True, push=.12)], dict(chip='ALTITUDE 8,000 FT')),
 ("N", "[10,000|ten thousand] feet, straight into the Amazon.", [BIG('10,000 FT', K('fall', s=.5, spin=[30, 120], far=True), label='STRAPPED TO A ROW OF SEATS', fs=250), K('canopy', dive=True, push=.5, flash=.2)], dict(chip='ALTITUDE 1,000 FT')),
 ("N", "She wakes up on the jungle floor. Broken collarbone. One eye swollen shut.", [K('wake', push=.1), K('jungle', who=1, s=1.5, expr='sad', hurt=True, push=.12), K('jungle', who=1, s=2.1, expr='scared', hurt=True, mouth='wavy', push=.08)], dict(chip='DAY 1 · ALONE')),
 ("N", "Her mother sat next to her. That seat is [empty].", [K('jungle', who=1, s=1.7, expr='worried', hurt=True, look=1, push=.08), K('jungle', seats=True, push=.12, w=1.4)]),
 ("N", "Her only food? One bag of [candy].", [K('candy', push=.14)]),
 ("N", "Search planes fly over. The trees hide her. Then they stop.", [K('canopy', plane=True, push=.06), K('jungle', who=1, s=1.3, expr='scared', hurt=True, wave=True, mouth='open', push=.1), K('canopy', push=.12, dark=.5)], dict(chip='LOST IN THE AMAZON')),
 ("N", "But her parents are zoologists. She knows this jungle.", [K('photo', push=.12, w=1.3), K('jungle', who=1, s=1.9, expr='angry', hurt=True, push=.12)]),
 ("N", "Her father's rule: find water. Follow it [downstream].", [K('jungle', who=1, s=1.5, expr='neutral', hurt=True, push=.1), K('creek', w=.12, push=.1), BIG('FOLLOW THE WATER', K('creek', w=.14), label="HER FATHER'S RULE", fs=138)]),
 ("N", "A creek becomes a stream. The stream becomes a river.", [K('flow', a=[0, .5]), K('flow', a=[.5, 1])], dict(chip='FOLLOWING THE WATER')),
 ("N", "Day six. Day seven. Day eight.", [K('creek', w=.25, girl=True, day='DAY 6', push=.08), K('creek', w=.45, girl=True, day='DAY 7', night=True, push=.08), K('creek', w=.7, girl=True, day='DAY 8', push=.08)], dict(chip='')),
 ("N", "Caimans live in this water. She swims anyway.", [K('caiman', push=.1), K('caiman', swim=True, push=.12)], dict(chip='DAY 9 · ALONE')),
 ("N", "Day [ten]. She thinks she's hallucinating. It's a [boat].", [K('creek', w=.8, girl=True, push=.08), K('jungle', who=1, s=2, expr='shock', hurt=True, push=.1), K('boat', push=.12)], dict(chip='DAY 10 · ALONE')),
 ("N", "Next to it, a hut. And gasoline, to clean her infected wound.", [K('hut', push=.12), K('can', push=.12), K('jungle', who=1, s=1.6, expr='angry', hurt=True, mouth='wavy', hutbg=True, push=.1)]),
 ("N", "Day [eleven]. Three men walk in.", [K('men', push=.12), K('jungle', who=1, s=1.9, expr='shock', hurt=True, hutbg=True, warm=True, push=.1)], dict(chip='DAY 11 · FOUND')),
 ("N", "[91|Ninety-one] people died. She was the only survivor.", [K('candles', push=.08), K('jungle', who=1, s=1.5, expr='sad', hurt=True, push=.1)], dict(chip='FLIGHT 508 · PERU')),
 ("N", "She became a biologist. And she went [back], to protect that same jungle.", [K('jungle', who='adult', s=1.4, expr='calm', day=True, push=.1), K('canopy', day=True, push=.1)], dict(chip='TODAY · PROTECTED FOREST')),
 ("N", "Would you wait by the wreck, or follow the water?", [K('split', push=.05), K('fall', s=.8, spin=[-26, -14], title=True, push=0)], dict(chip='TRUE STORY · DEC 24, 1971')),
]
