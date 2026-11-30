"""Shared helpers: script token parsing + the tiny scene DSL.
Text syntax in script lines: plain words, [hot word], [display|spoken words] (display text shown, spoken text sent to TTS)."""
import re

TOK = re.compile(r'\[[^\]]+\][^\s\[]*|\S+')


def parse(text):
    out = []
    for m in TOK.findall(text):
        hot = False
        if m.startswith('['):
            inner, rest = m[1:].split(']', 1)
            trail = rest
            hot = True
            d, s = inner.split('|', 1) if '|' in inner else (inner, inner)
        else:
            mm = re.match(r'^(.*?)([.,!?:;]*)$', m)
            d = s = mm.group(1)
            trail = mm.group(2)
        out.append(dict(d=d.split(), s=s.split(), hot=hot, trail=trail))
    return out


def spoken(toks):
    return ' '.join(' '.join(t['s']) + t['trail'] for t in toks)


def syl(w):
    w = w.lower().strip('.,!?:;')
    n = len(re.findall(r'[aeiouy]+', w))
    if w.endswith('e') and not w.endswith(('le', 'ee')) and n > 1:
        n -= 1
    return max(1, n)


# ---- scene DSL (used by script.py) ----
def ch(c, x=0, e='neutral', m='closed', a='down', z=0, back=False, tears=0, look=0, eye=1, step=0, y=0):
    return dict(c=c, x=x, y=y, z=z, e=dict(brows=e, mouth=m, eye=eye, tears=tears, look=look), p=dict(arms=a, back=back, step=step))


def pr(k, x=0, z=-10, s=1, **kw):
    d = dict(k=k, x=x, z=z, s=s)
    d.update(kw)
    return d


def S(bg='town', cam='mid', chars=(), props=(), ui=None, **kw):
    d = dict(bg=bg, cam=cam, chars=list(chars), props=list(props), ui=ui)
    d.update(kw)
    return d
