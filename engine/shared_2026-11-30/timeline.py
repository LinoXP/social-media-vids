"""Builds timeline.json (shots, cuts, caption cards, HUD) from script.py + meta.json."""
import json, re, statistics
from script import L, TITLE, HOOKQ, RED
from common import parse, syl

meta = json.load(open('meta.json'))
shots, t = [], 0.0
hud = {'l': ['', ''], 'r': ['', '']}
for i, (line, m) in enumerate(zip(L, meta)):
    who, text, setups = line[0], line[1], line[2]
    opts = line[3] if len(line) > 3 else {}
    chg = False
    for side in ('l', 'r'):
        if side in opts.get('hud', {}):
            hud[side] = list(opts['hud'][side]); chg = True
    toks = parse(text)
    wt = []
    for tk in toks:
        w = sum(syl(x) for x in tk['s'])
        p = 1.4 if re.search(r'[.!?]', tk['trail']) else .7 if re.search(r'[,;:]', tk['trail']) else 0
        wt.append((w, p))
    tot = sum(w + p for w, p in wt)
    a0, a1 = m['a0'], m['a1']
    sc = (a1 - a0) / tot
    words, acc = [], 0.0
    for tk, (w, p) in zip(toks, wt):
        n = len(tk['d'])
        for j, dw in enumerate(tk['d']):
            st = a0 + (acc + w * j / n) * sc
            txt = dw + (tk['trail'] if j == n - 1 else '')
            key = re.sub(r'[^a-z0-9]', '', dw.lower())
            col = '#ff4058' if key in RED else '#ffc43c' if (tk['hot'] or re.search(r'\d', dw)) else '#f5f5fa'
            words.append((st, txt, col))
        acc += w + p
    cards, cur = [], []
    for j, wd in enumerate(words):
        cur.append(wd)
        if len(cur) == 2 or re.search(r'[.,!?:;]$', wd[1]):
            cards.append(cur); cur = []
    if cur: cards.append(cur)
    cc = [[c[0][0], [[w[1].upper(), w[2]] for w in c]] for c in cards]
    n = len(setups)
    ws = [s.get('w', 1) for s in setups]
    cuts, a = [], 0.0
    for w in ws:
        cuts.append(m['dur'] * a / sum(ws)); a += w
    shots.append(dict(start=t, dur=m['dur'], who=who, setups=setups, cuts=cuts, cards=cc, hud=hud, chg=chg))
    hud = json.loads(json.dumps(hud))
    t += m['dur']
json.dump(dict(shots=shots, total=t, title=TITLE, hookq=HOOKQ), open('timeline.json', 'w'))
gaps = []
for s in shots:
    c = s['cuts'] + [s['dur']]
    gaps += [c[k + 1] - c[k] for k in range(len(s['setups']))]
print('total', round(t, 1), 'lines', len(shots), 'setups', len(gaps), 'median setup', round(statistics.median(gaps), 2), 'max', round(max(gaps), 2))
