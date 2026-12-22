"""True story in noir look: the Christmas Truce, Dec 1914. Sources (post description only):
- IWM: trenches ~30 yards apart in places; truce not observed everywhere, casualties on Christmas Day.
- The Gazette / OUP blog: ~100,000 British and German troops; Capt Stockwell 26 Dec 8:30: 3 shots, 'Merry Christmas' flag, 'Thank you' sheet, bowed, saluted.
- History.com: ~5 months, ~1 million lives; NPR: 'A merry Christmas, English! We are not shooting tonight!'; orders against a repeat.
- National Army Museum, TIME: joint burials, carols, football in a few places."""
VOICE = {"N": ([["am_michael", .7], ["am_liam", .3]], 1.1, 'ref'), "G": ("am_onyx", 1.08)}
RED = {"war", "furious", "die", "dead", "shoot", "trap"}
def K(k, **kw): return dict(k=k, **kw)
def BIG(text, under, **k): return dict(k='big', text=text, under=under, **k)
END = 'TRUE STORY · DEC 24, 1914'
L = [
 ("N", "Christmas Eve, [1914]. An enemy soldier climbs out of his trench. Nobody shoots.",
  [K('nml', man=[.1, .75], title=True, push=.08), K('nml', man=[.8, 1.4], close=True, title=True, push=.06), K('trench', expr='shock', push=.12)], dict(chip=END)),
 ("N", "Five months of war. About a [million] men are already dead.", [K('blast', shake=.3, flash=.5, push=.08), K('crosses', push=.14)], dict(chip='WORLD WAR I · 1914')),
 ("N", "You're in a frozen trench. The enemy is [30|thirty] yards away.", [K('trench', expr='worried', snow=True, push=.1), K('cross', push=.06)], dict(chip='WESTERN FRONT')),
 ("N", "Then small lights appear on the German side.", [K('trench', back=True, lights=True, push=.12), K('nml', lights=True, push=.14)], dict(chip='CHRISTMAS EVE')),
 ("N", "Not guns. [Candles], on Christmas trees.", [K('tree', push=.12)]),
 ("N", "Somebody starts singing. And your side sings back.", [K('sing', side='ger', push=.1), K('sing', side='brit', push=.1)]),
 ("G", "Merry Christmas, English! We're not shooting tonight!", [K('sing', side='solo', push=.14), K('nml', lights=True, push=.1)]),
 ("N", "Is it a [trap]? One man puts his head up.", [K('trench', expr='scared', push=.12), K('peek', push=.1)]),
 ("N", "Nothing happens.", [K('peek', up=True, push=.12)]),
 ("N", "Christmas morning. Both sides walk out, without weapons.", [K('field', walk=True, push=.08), K('meet', gap=1, push=.1)], dict(chip='CHRISTMAS DAY')),
 ("N", "They shake hands. They swap buttons, hats, tobacco.", [K('meet', shake2=True, push=.12), K('swap', push=.08)]),
 ("N", "They bury their dead, together.", [K('bury', push=.12)]),
 ("N", "Some even kick a [football] around.", [K('ball', push=.06)]),
 ("N", "Around [100,000|one hundred thousand] soldiers stop fighting.", [BIG('100,000', K('field', many=True), label='SOLDIERS JOIN THE TRUCE', fs=330), K('field', many=True, push=.16)]),
 ("N", "But not everywhere. In other places, men still die that day.", [K('blast', shake=.3, flash=.4, push=.08), K('crosses', push=.1)]),
 ("N", "Then the generals find out. They're furious.", [K('desk', push=.1), K('general', push=.14, shake=.08)], dict(chip='HEADQUARTERS')),
 ("N", "December 26th. A British captain fires [three] shots into the air.", [BIG('8:30 AM', K('field', dawn=True), label='DECEMBER 26, 1914', fs=330), K('pistol', push=.08)], dict(chip='DECEMBER 26')),
 ("N", "He raises a flag. Merry Christmas. The German captain answers. Thank you.", [K('flag', side='brit', push=.1), K('flag', side='ger', push=.1)]),
 ("N", "They bow. They salute. And the war is back on.", [K('salute', push=.08), K('blast', shake=.35, flash=.8, push=.08)]),
 ("N", "It lasts almost [four] more years. A truce this big never happens again.", [K('years', push=.05), K('crosses', push=.14)], dict(chip='1914 – 1918')),
 ("N", "Yesterday you shook his hand. Today your orders are: shoot. Would you?", [K('meet', shake2=True, push=.1), K('aim', push=.12), K('nml', man=[-.1, .1], title=True, push=0)], dict(chip=END)),
]
