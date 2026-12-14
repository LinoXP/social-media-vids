"""Ocean depth journey renderer (cairo, 1920x1080, 30 fps). Every frame is a pure function of time.
usage: python3 render.py FRAME_A FRAME_B out.mp4      (renders frames [A, B))
       python3 render.py --still T out.png           (one frame at time T seconds)"""
import json, math, sys, subprocess, random
import numpy as np, cairocffi as cairo
from scipy.interpolate import PchipInterpolator
from script import L

W, H, FPS = 1920, 1080, 30
SUBX, SUBY = 700, 520
meta = json.load(open('meta.json'))
T = [0.0]
for m in meta: T.append(T[-1] + m['dur'])
END_HOLD = 3.0
TOTAL = T[-1] + END_HOLD
NL = len(L)
TAGS = {}
for i, (d, txt, tags) in enumerate(L):
    for g in tags: TAGS.setdefault(g, []).append(i)
def ti(tag, k=0): return TAGS[tag][k]
def tline(i, f): return T[i] + f * (T[i + 1] - T[i])
def a0(i): return T[i] + meta[i]['a0']

# ---------------- depth + camera ----------------
DT = np.array([T[i] for i in range(NL)] + [TOTAL]); DD = np.array([L[i][0] for i in range(NL)] + [L[-1][0]], float)
# collapse equal-time duplicates; pchip keeps it monotone and flat where depths repeat
_pc = PchipInterpolator(DT, DD)
def depth(t): return float(np.clip(_pc(min(max(t, 0), TOTAL)), 0, 10935))
T_DIVE = a0(ti('dive')) + .5
T_LAND = T[ti('land')] + 1.2
V = 70.0
_ts = np.arange(0, TOTAL + 2, 1 / FPS)
def _sm(x): x = np.clip(x, 0, 1); return x * x * (3 - 2 * x)
_spd = V * _sm((_ts - T_DIVE) / 2.5) * (1 - _sm((_ts - (T_LAND - 4)) / 4))
_u = np.cumsum(_spd) / FPS
def cam(t): return float(np.interp(t, _ts, _u))
U_END = cam(TOTAL)

def sm(x): x = min(max(x, 0.0), 1.0); return x * x * (3 - 2 * x)
def win(t, t0, t1, fi=.5, fo=.5): return sm((t - t0) / fi) * (1 - sm((t - t1 + fo) / fo))
def lerp(a, b, f): return a + (b - a) * f
def lerpc(c1, c2, f): return tuple(lerp(a, b, f) for a, b in zip(c1, c2))
def hexc(h, a=None):
    h = h.lstrip('#'); h = ''.join(ch * 2 for ch in h) if len(h) == 3 else h; c = tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)); return c if a is None else c + (a,)

def amb(d):  # surface light that is left (1 = full daylight)
    return math.exp(-d / 230.0)
LIGHTS_ON = T[ti('freediver')] + .4
def lights(t): return sm((t - LIGHTS_ON) / .35)

BG = [(0, '#3fa6d8', '#1d6fa6'), (30, '#2585bf', '#145a8c'), (120, '#13588f', '#0b3a68'), (300, '#0a3159', '#06203f'),
      (700, '#061a33', '#030f22'), (1200, '#030b18', '#02070f'), (11000, '#02060d', '#010309')]
def bgcols(d):
    for (d0, a0_, b0), (d1, a1, b1) in zip(BG, BG[1:]):
        if d <= d1:
            f = (d - d0) / (d1 - d0); return lerpc(hexc(a0_), hexc(a1), f), lerpc(hexc(b0), hexc(b1), f)
    return hexc(BG[-1][1]), hexc(BG[-1][2])

# ---------------- drawing helpers ----------------
def rr(c, x, y, w, h, r):
    c.new_sub_path(); c.arc(x + w - r, y + r, r, -math.pi / 2, 0); c.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    c.arc(x + r, y + h - r, r, math.pi / 2, math.pi); c.arc(x + r, y + r, r, math.pi, 1.5 * math.pi); c.close_path()
def ell(c, x, y, rx, ry):
    c.save(); c.translate(x, y); c.scale(rx, ry); c.arc(0, 0, 1, 0, 2 * math.pi); c.restore()
def fill(c, col, a=1.0):
    c.set_source_rgba(*(hexc(col) if isinstance(col, str) else col)[:3], a); c.fill()
def fillp(c, col, a=1.0):
    c.set_source_rgba(*(hexc(col) if isinstance(col, str) else col)[:3], a); c.fill_preserve()
def stroke(c, col, w, a=1.0):
    c.set_source_rgba(*(hexc(col) if isinstance(col, str) else col)[:3], a); c.set_line_width(w); c.stroke()
def glow(c, x, y, r, col, a=1.0):
    g = cairo.RadialGradient(x, y, 0, x, y, r); cc = hexc(col)
    g.add_color_stop_rgba(0, *cc, a); g.add_color_stop_rgba(.35, *cc, a * .45); g.add_color_stop_rgba(1, *cc, 0)
    c.set_source(g); c.arc(x, y, r, 0, 2 * math.pi); c.fill()
FONTS = {}
def text(c, s, x, y, size, col='#ffffff', a=1.0, font='Fira Sans', bold=True, align='l', spacing=0):
    c.select_font_face(font, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL)
    c.set_font_size(size)
    if spacing:
        ws = [c.text_extents(ch)[4] + spacing for ch in s]; w = sum(ws) - spacing
    else:
        w = c.text_extents(s)[4]
    x0 = x - w if align == 'r' else x - w / 2 if align == 'c' else x
    c.set_source_rgba(*hexc(col), a)
    if spacing:
        xx = x0
        for ch, cw in zip(s, ws): c.move_to(xx, y); c.show_text(ch); xx += cw
    else:
        c.move_to(x0, y); c.show_text(s)
    return w
def tw(c, s, size, font='Fira Sans', bold=True):
    c.select_font_face(font, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL)
    c.set_font_size(size); return c.text_extents(s)[4]
def fmt(n): return f"{int(round(n)):,}"

# ---------------- creatures & props (drawn at origin, facing right unless noted) ----------------
def fish_shape(c, L_, h, col, tailcol=None, eye=True, outline='#0b1622'):
    c.move_to(L_ * .5, 0); c.curve_to(L_ * .35, -h, -L_ * .25, -h * .9, -L_ * .38, 0); c.curve_to(-L_ * .25, h * .9, L_ * .35, h, L_ * .5, 0)
    fillp(c, col); stroke(c, outline, 2, .5)
    c.move_to(-L_ * .34, 0); c.line_to(-L_ * .55, -h * .8); c.line_to(-L_ * .5, 0); c.line_to(-L_ * .55, h * .8); c.close_path()
    fillp(c, tailcol or col); stroke(c, outline, 2, .5)
    if eye: ell(c, L_ * .3, -h * .18, h * .16, h * .16); fill(c, '#0b0f14')

def draw_sub(c, t, d):
    bob = math.sin(t * 1.3) * 6 if d < 1 else math.sin(t * .9) * 4
    tilt = -0.02 if d < 1 else 0.10 + .02 * math.sin(t * .5)
    if t > T_LAND - 1: tilt = lerp(tilt, 0.0, sm((t - T_LAND + 1) / 2))
    c.save(); c.translate(SUBX, SUBY + bob); c.rotate(tilt)
    # body
    rr(c, -150, -62, 300, 124, 62); fillp(c, '#f4c430'); stroke(c, '#5a4100', 4)
    c.rectangle(-150, 18, 300, 10); fill(c, '#d9a514')
    rr(c, -60, -100, 120, 50, 18); fillp(c, '#e9b520'); stroke(c, '#5a4100', 4)  # sail
    c.move_to(-150, -20); c.line_to(-205, -55); c.line_to(-205, 55); c.line_to(-150, 20); c.close_path(); fillp(c, '#d9a514'); stroke(c, '#5a4100', 4)
    # prop
    ph = (t * 14) % (2 * math.pi)
    ell(c, -212, 0, 8, 44 * abs(math.cos(ph)) + 6); fill(c, '#7a6a40')
    # viewport
    c.arc(95, -4, 42, 0, 2 * math.pi); fillp(c, '#1a3d5c'); stroke(c, '#5a4100', 6)
    c.arc(85, -16, 14, 0, 2 * math.pi); fill(c, '#bfe6ff', .55)
    # portholes
    for px in (-70, -20, 30): c.arc(px, -8, 12, 0, 2 * math.pi); fillp(c, '#2b5578'); stroke(c, '#5a4100', 3)
    # lamp + arm
    c.rectangle(130, 40, 40, 14); fill(c, '#555')
    c.arc(172, 47, 11, 0, 2 * math.pi); fill(c, '#fffbe0' if lights(t) > .5 else '#888')
    # skid
    c.move_to(-110, 62); c.line_to(-120, 86); c.line_to(120, 86); c.line_to(110, 62); stroke(c, '#5a4100', 5)
    c.restore()
    return SUBX + 172 * math.cos(tilt) - 47 * math.sin(tilt), SUBY + bob + 172 * math.sin(tilt) + 47 * math.cos(tilt), tilt

def dolphin(c, t, s=1):
    c.save(); c.scale(-s, s)  # faces left
    c.move_to(150, 0); c.curve_to(120, -45, -60, -55, -130, -10); c.line_to(-175, -4); c.line_to(-130, 8)
    c.curve_to(-60, 40, 100, 40, 150, 0); fillp(c, '#6f8fa8'); stroke(c, '#22313f', 3, .6)
    c.move_to(20, -45); c.line_to(-5, -85); c.line_to(-30, -44); fill(c, '#5d7c95')
    sw = math.sin(t * 5) * 20
    c.move_to(140, 0); c.line_to(200, -40 + sw); c.line_to(185, 0); c.line_to(200, 40 + sw); c.close_path(); fill(c, '#5d7c95')
    c.arc(-90, -14, 5, 0, 7); fill(c, '#111'); c.restore()
def turtle(c, t, s=1):
    c.save(); c.scale(s, s); f = math.sin(t * 2.2) * .5
    for sx, sy, ang in ((40, -40, -1.0 - f), (40, 40, 1.0 + f), (-50, -30, -2.3), (-50, 30, 2.3)):
        c.save(); c.translate(sx, sy); c.rotate(ang); ell(c, 45 if sx > 0 else 22, 0, 50 if sx > 0 else 25, 14); fill(c, '#5c8a4a'); c.restore()
    ell(c, 0, 0, 80, 62); fillp(c, '#7a5a2e'); stroke(c, '#3a2a12', 3)
    for gx, gy in ((-25, -20), (20, -22), (-25, 22), (20, 22), (0, 0)): ell(c, gx, gy, 18, 14); fill(c, '#93703c')
    ell(c, 98, 0, 26, 20); fill(c, '#6c9a58'); c.arc(110, -6, 4, 0, 7); fill(c, '#111'); c.restore()
def reef(c, t, s=1):
    c.save(); c.scale(s, s)
    c.move_to(-520, 260); c.curve_to(-420, 40, -200, 80, -80, -20); c.curve_to(40, -110, 260, -60, 420, 60); c.line_to(520, 260); c.close_path(); fill(c, '#2c5f80')
    rng = random.Random(4)
    cols = ['#ff7f6e', '#ffb347', '#e86fb8', '#7fd1a8', '#f2e06b', '#c38bff']
    for k in range(26):
        x = rng.uniform(-430, 400); y = -60 + abs(x) * .18 + rng.uniform(0, 60) - (0 if x > -60 else -40)
        col = rng.choice(cols); kind = k % 3; sw = math.sin(t * 1.5 + k) * 4
        if kind == 0:
            for j in range(4):
                c.move_to(x, y); c.curve_to(x - 10 + j * 8, y - 30, x - 20 + j * 14 + sw, y - 55, x - 25 + j * 16 + sw, y - 70 - j * 6); stroke(c, col, 9)
        elif kind == 1: ell(c, x, y - 18, 30, 22); fill(c, col)
        else:
            c.move_to(x - 22, y); c.curve_to(x - 30, y - 60, x + sw, y - 80, x + 4 + sw, y - 90); c.curve_to(x + 10, y - 60, x + 30, y - 40, x + 22, y); fill(c, col)
    c.restore()
def scuba(c, t, s=1, tanks=1, kick=True):
    c.save(); c.scale(s, s); k = math.sin(t * 3) * .35 if kick else 0
    for j in range(tanks): rr(c, -70 + j * 6, -48 - j * 16, 110, 24, 12); fill(c, ['#c9c9c9', '#e0a030', '#d0d0d0', '#60a0d0'][j % 4])
    rr(c, -80, -26, 150, 46, 22); fill(c, '#1f2a36')
    ell(c, 95, -6, 30, 28); fill(c, '#1f2a36'); rr(c, 100, -22, 32, 22, 8); fill(c, '#8fd3ff', .8)
    for sgn in (-1, 1):
        c.save(); c.translate(-80, 0); c.rotate(math.pi + sgn * .12 + k * sgn); rr(c, 0, -10, 95, 20, 10); fill(c, '#1f2a36')
        c.move_to(90, -10); c.line_to(150, -28); c.line_to(150, 28); c.line_to(90, 10); fill(c, '#f2c230'); c.restore()
    c.save(); c.translate(40, 10); c.rotate(.9); rr(c, 0, -8, 70, 16, 8); fill(c, '#1f2a36'); c.restore()
    c.restore()
def bubbles(c, t, x, y, n=7, seed=1, a=.6):
    rng = random.Random(seed)
    for k in range(n):
        ph = (t * .7 + rng.random()) % 1; yy = y - ph * 240; xx = x + math.sin(ph * 9 + k) * 10
        c.arc(xx, yy, 3 + rng.random() * 6, 0, 7); stroke(c, '#dff6ff', 2, a * (1 - ph))
def sled(c, t, s=1):
    c.save(); c.scale(s, s)
    c.move_to(0, -900); c.line_to(0, 400); stroke(c, '#d8d8d8', 3, .5)
    rr(c, -40, -40, 22, 140, 6); fill(c, '#e8e8e8'); rr(c, -46, 90, 34, 24, 4); fill(c, '#9a9a9a')
    c.save(); c.translate(-10, 20); c.rotate(math.pi / 2); rr(c, -60, -16, 120, 32, 16); fill(c, '#151c24')
    ell(c, 80, 0, 22, 20); fill(c, '#151c24'); c.move_to(-60, -10); c.line_to(-140, -30); c.line_to(-140, 30); c.line_to(-60, 10); fill(c, '#151c24'); c.restore()
    c.restore()
def silverfish(c, x, y, L_, flip, col='#9fb3c4'):
    c.save(); c.translate(x, y); c.scale(-1 if flip else 1, 1); fish_shape(c, L_, L_ * .22, col, eye=True, outline='#000'); c.restore()
def lanternfish(c, t, s=1):
    c.save(); c.scale(s, s); fish_shape(c, 120, 26, '#4d6275', eye=False); ell(c, 40, -6, 11, 11); fill(c, '#0c1014'); c.restore()
def lantern_glow(c, t, s=1):
    for k, (x, y) in enumerate(((10, 14), (-5, 16), (-20, 15), (-35, 12), (25, 10), (-10, 4), (-28, 2))):
        tw_ = .7 + .3 * math.sin(t * 4 + k * 1.7); glow(c, x * s, y * s, 10 * s, '#7fe8ff', tw_)
def barreleye(c, t, s=1):
    c.save(); c.scale(s, s)
    fish_shape(c, 300, 46, '#66707f', eye=False)
    for fx in (-40, 20):
        c.move_to(fx, 40); c.line_to(fx - 30, 85 + math.sin(t * 3 + fx) * 8); c.line_to(fx + 10, 42); fill(c, '#3b3f4c', .8)
    # transparent dome
    c.move_to(40, -20); c.curve_to(40, -125, 170, -125, 170, -20); c.close_path(); fillp(c, '#bfe9ff', .16); stroke(c, '#d8f3ff', 3, .55)
    # tubular green eyes looking up
    for ex in (85, 120):
        rr(c, ex - 11, -96, 22, 62, 10); fill(c, '#1d7f3a', .9); ell(c, ex, -96, 11, 8); fill(c, '#79ff9a', .95)
    c.arc(150, 4, 6, 0, 7); fill(c, '#111')  # nostrils (look like eyes)
    c.restore()
def squid(c, t, s=1):
    c.save(); c.scale(s, s)
    # mantle pointing up-left, arms trailing down-right
    for k in range(8):
        ph = t * 1.4 + k * .7; L_ = 260 + (k % 3) * 30
        c.move_to(0, 0)
        c.curve_to(60 + k * 6, 40 + math.sin(ph) * 30, 120 + k * 10, 80 + math.sin(ph + 1) * 40, 170 + k * 12, L_ * .45 + math.sin(ph + 2) * 40)
        stroke(c, '#a3473b', 14 - k * .6)
    for k in range(2):  # two long feeding tentacles
        ph = t * 1.1 + k * 2
        c.move_to(0, 0)
        c.curve_to(150, 120 + math.sin(ph) * 40, 330, 260 + math.sin(ph + 1) * 60, 520 + k * 60, 300 + math.sin(ph + 2) * 70)
        stroke(c, '#963d33', 7)
        ell(c, 520 + k * 60, 300 + math.sin(ph + 2) * 70, 26, 14); fill(c, '#963d33')
    c.save(); c.rotate(-2.35)
    c.move_to(-30, 0); c.curve_to(-50, 150, 0, 330, 0, 380); c.curve_to(0, 330, 50, 150, 30, 0); c.close_path(); fillp(c, '#b9554a'); stroke(c, '#4b1712', 3, .6)
    c.move_to(0, 300); c.line_to(-70, 400); c.line_to(0, 380); c.line_to(70, 400); c.close_path(); fill(c, '#a3473b')
    c.restore()
    ell(c, -20, -10, 46, 40); fill(c, '#b9554a')
    c.arc(-2, -18, 20, 0, 7); fill(c, '#f6f1e0'); c.arc(2, -16, 11, 0, 7); fill(c, '#111')
    c.restore()
def bus_outline(c, a):
    rr(c, 0, 0, 600, 160, 18); stroke(c, '#ffffff', 3, a)
    for k in range(6): rr(c, 30 + k * 90, 25, 70, 55, 6); stroke(c, '#ffffff', 2, a * .8)
    for wx in (110, 480): c.arc(wx, 160, 34, 0, 7); stroke(c, '#ffffff', 3, a)
def spermwhale(c, t, s=1):
    c.save(); c.scale(s, s)
    sw = math.sin(t * 1.2) * 25
    c.move_to(260, -90); c.line_to(260, 70); c.curve_to(220, 110, 120, 95, 0, 80)
    c.curve_to(-180, 70, -330, 40, -420, 10); c.line_to(-420, -10); c.curve_to(-300, -60, -120, -95, 40, -100); c.curve_to(150, -105, 230, -110, 260, -90)
    c.close_path(); fillp(c, '#4b5560'); stroke(c, '#1b2128', 4, .7)
    c.move_to(-410, 0); c.line_to(-520, -70 + sw); c.line_to(-480, 0); c.line_to(-520, 70 + sw); c.close_path(); fill(c, '#434c56')
    c.move_to(120, 80); c.line_to(250, 72); stroke(c, '#2a3036', 5)
    c.arc(140, 40, 7, 0, 7); fill(c, '#111')
    for k, (x, y) in enumerate(((40, -40), (0, -20), (70, -10), (-40, -50), (20, 20), (-80, -15))):
        c.arc(x, y, 9 + k % 3 * 3, 0, 7); stroke(c, '#c9d0d6', 2.5, .55)
    c.move_to(-60, 60); c.line_to(-110, 120); c.line_to(-140, 70); fill(c, '#434c56')
    c.restore()
def jelly(c, t, s=1, seed=0):
    c.save(); c.scale(s, s); p = 1 + .08 * math.sin(t * 2 + seed)
    for k in range(7):
        x = -40 + k * 13; c.move_to(x, 0)
        c.curve_to(x + math.sin(t * 2 + k) * 14, 60, x - math.sin(t * 1.5 + k) * 16, 120, x + math.sin(t + k) * 10, 180); stroke(c, '#ff9ed8', 2, .5)
    c.move_to(-55 * p, 0); c.curve_to(-55 * p, -75 / p, 55 * p, -75 / p, 55 * p, 0); c.close_path(); fill(c, '#e27ac0', .55)
    c.restore()
def jelly_glow(c, t, s=1, seed=0, col='#ff5fd2'):
    glow(c, 0, -20 * s, 95 * s, col, .55 + .2 * math.sin(t * 2 + seed))
def angler(c, t, s=1, male=0.0):
    c.save(); c.scale(s, s)
    c.move_to(150, -10); c.curve_to(140, -130, -100, -150, -160, -20); c.curve_to(-140, 90, 120, 120, 150, 40); c.close_path(); fillp(c, '#2d2621'); stroke(c, '#0d0a08', 4)
    c.move_to(-150, -10); c.line_to(-240, -70); c.line_to(-220, 0); c.line_to(-240, 60); c.close_path(); fill(c, '#2d2621')
    c.move_to(150, -10); c.curve_to(110, 20, 60, 30, 0, 20); c.curve_to(60, 70, 120, 60, 150, 40); fill(c, '#120d0a')
    for k in range(7):
        x = 140 - k * 20; c.move_to(x, 0 + k * 2); c.line_to(x - 6, 26 + k * 2); c.line_to(x - 12, 2 + k * 2); fill(c, '#efe8d8')
        c.move_to(x - 4, 48 - k); c.line_to(x - 10, 26 - k); c.line_to(x - 16, 48 - k); fill(c, '#efe8d8')
    c.arc(80, -55, 13, 0, 7); fill(c, '#d9d3c5'); c.arc(83, -55, 6, 0, 7); fill(c, '#111')
    c.move_to(40, -110); c.curve_to(80, -230, 230, -220, 250 + math.sin(t * 1.6) * 10, -150 + math.cos(t * 1.6) * 8); stroke(c, '#3a312b', 5)
    if male > 0:
        c.save(); c.translate(-60, 95); c.rotate(.5); c.scale(.16, .16)
        c.move_to(150, -10); c.curve_to(140, -100, -100, -110, -160, -20); c.curve_to(-140, 70, 120, 90, 150, 40); c.close_path(); fill(c, '#4a3d33', male)
        c.restore()
    c.restore()
def angler_glow(c, t, s=1):
    x, y = (250 + math.sin(t * 1.6) * 10) * s, (-150 + math.cos(t * 1.6) * 8) * s
    glow(c, x, y, 110 * s, '#9ff7ff', .85 + .15 * math.sin(t * 5)); glow(c, x, y, 16 * s, '#ffffff', 1)
def beaked(c, t, s=1):
    c.save(); c.scale(s, s); sw = math.sin(t * 1.5) * 18
    c.move_to(330, 10); c.curve_to(300, -30, 250, -60, 160, -70); c.curve_to(0, -80, -200, -50, -330, -6); c.line_to(-330, 6)
    c.curve_to(-200, 40, 0, 65, 160, 55); c.curve_to(250, 45, 300, 30, 330, 10); fillp(c, '#8a7f72'); stroke(c, '#2c2620', 3, .6)
    c.move_to(-320, 0); c.line_to(-410, -55 + sw); c.line_to(-380, 0); c.line_to(-410, 55 + sw); c.close_path(); fill(c, '#7a7065')
    c.move_to(-60, -62); c.line_to(-100, -100); c.line_to(-120, -55); fill(c, '#7a7065')
    ell(c, 200, -10, 120, 40); fill(c, '#c8bfb1', .55); c.arc(230, -20, 6, 0, 7); fill(c, '#111')
    for k in range(5): c.move_to(-150 + k * 50, -40 + k * 5); c.line_to(-60 + k * 50, -20 + k * 7); stroke(c, '#e8e0d0', 2, .5)
    c.restore()
def titanic(c, t, s=1):
    c.save(); c.scale(s, s)
    c.move_to(-700, 200); c.line_to(-700, -120); c.line_to(300, -150); c.curve_to(420, -150, 520, -170, 560, -260)
    c.line_to(600, -250); c.curve_to(560, -40, 520, 120, 470, 200); c.close_path(); fillp(c, '#4a3328'); stroke(c, '#1d120c', 5)
    c.move_to(-700, -120); c.line_to(300, -150); c.curve_to(420, -150, 520, -170, 560, -260); stroke(c, '#8a5a3a', 6, .8)
    for k in range(14):
        x = -620 + k * 62; c.arc(x, -60 + k * -1.5, 9, 0, 7); fill(c, '#1a0f0a')
        c.arc(x + 20, 10 + k * -1, 8, 0, 7); fill(c, '#1a0f0a')
    for k in range(9):  # rusticles
        x = -600 + k * 120; c.move_to(x, 200); c.line_to(x + 12, 240 + (k % 3) * 25); c.line_to(x + 24, 200); fill(c, '#7a4a2a')
    c.move_to(-700, 200); c.line_to(700, 200); stroke(c, '#2a2018', 8)
    c.restore()
def ledge(c, w, h, col='#26323d', seed=2):
    rng = random.Random(seed); c.move_to(w, -h * .4); n = 9
    for k in range(n + 1):
        x = w - k * w / n; c.line_to(x, -h * .3 + rng.uniform(-18, 18) - math.sin(k / n * math.pi) * h * .15)
    c.line_to(-20, 0); c.line_to(0, h * .25); c.line_to(w, h); c.close_path(); fill(c, col)
def whalefall(c, t, s=1):
    c.save(); c.scale(s, s); ledge(c, 900, 300, '#28323c', 5)
    for k in range(15):  # ribs
        x = 90 + k * 34; hh = 70 - abs(k - 7) * 5
        c.move_to(x, -110); c.curve_to(x - 14, -110 - hh, x + 18, -110 - hh * 1.3, x + 10, -112 - hh * 1.4); stroke(c, '#e4dccb', 7)
    c.move_to(70, -112); c.line_to(640, -108); stroke(c, '#d8cfbe', 10)
    ell(c, 690, -120, 70, 34); fill(c, '#e4dccb')
    rng = random.Random(9)
    for k in range(22):
        x = rng.uniform(80, 700); y = -112 + rng.uniform(-8, 6) + math.sin(t * 2 + k) * 2; ell(c, x, y, 8, 5); fill(c, '#d06a4a')
    c.restore()
def seapig(c, t, s=1, k=0):
    c.save(); c.scale(s, s)
    ell(c, 0, 0, 70, 34); fill(c, '#f0b8c4', .85)
    for j in range(5):
        lx = -50 + j * 22; c.move_to(lx, 25); c.line_to(lx + math.sin(t * 3 + j + k) * 6, 48); stroke(c, '#e7a2b2', 6)
    for j in range(3): c.move_to(-20 + j * 16, -30); c.line_to(-26 + j * 18, -62 + math.sin(t * 2 + j) * 4); stroke(c, '#e7a2b2', 5)
    c.restore()
def dumbo(c, t, s=1):
    c.save(); c.scale(s, s); f = math.sin(t * 2.6) * .45
    for k in range(8):
        a = math.pi * .2 + k * math.pi * .6 / 7; c.move_to(0, 30)
        c.curve_to(math.cos(a) * 60, 60, math.cos(a) * 120 + math.sin(t + k) * 10, 120, math.cos(a) * 150, 150 + math.sin(t * 2 + k) * 10); stroke(c, '#f2a7a0', 10)
    c.move_to(-75, 60); c.curve_to(-120, 80, 120, 80, 75, 60); c.curve_to(110, -10, 90, -110, 0, -110); c.curve_to(-90, -110, -110, -10, -75, 60); fillp(c, '#f6b4ab'); stroke(c, '#7a3d36', 3, .6)
    for sg in (-1, 1):
        c.save(); c.translate(sg * 70, -70); c.rotate(sg * (.4 + f)); ell(c, sg * 40, 0, 48, 22); fill(c, '#f39c90'); c.restore()
    for sg in (-1, 1): c.arc(sg * 35, -20, 12, 0, 7); fill(c, '#fff'); c.arc(sg * 35, -18, 7, 0, 7); fill(c, '#111')
    c.restore()
def snailfish(c, t, s=1):
    c.save(); c.scale(s, s); w = math.sin(t * 3) * 10
    c.move_to(-60, -40); c.curve_to(40, -60, 90, -20, 90, 10); c.curve_to(90, 40, 30, 50, -60, 30)
    c.curve_to(-140, 25 + w, -220, 15 + w * 1.5, -260, 5 + w * 2); c.curve_to(-220, -10 + w * 1.5, -140, -30 + w, -60, -40); c.close_path()
    fillp(c, '#f1d9d4', .85); stroke(c, '#b89089', 2, .6)
    c.arc(55, -10, 7, 0, 7); fill(c, '#2a2020')
    c.restore()
def amphipod(c, x, y, s, t, k):
    c.save(); c.translate(x, y); c.rotate(math.sin(t * 3 + k) * .4); c.scale(s, s)
    for j in range(5): ell(c, -24 + j * 12, 0, 9, 11 - j * .6); fill(c, '#e9e4d8')
    for j in range(4): c.move_to(-18 + j * 12, 8); c.line_to(-22 + j * 12, 20 + math.sin(t * 9 + j + k) * 3); stroke(c, '#d9d2c2', 2)
    c.restore()
def trieste(c, t, s=1):
    c.save(); c.scale(s, s)
    c.move_to(-330, -60); c.curve_to(-330, -150, 330, -150, 360, -80); c.line_to(360, -20); c.curve_to(330, 30, -330, 30, -330, -60); c.close_path()
    fillp(c, '#c9c2b0'); stroke(c, '#3a3328', 4)
    rr(c, -30, -190, 60, 70, 8); fill(c, '#b7ae98')
    c.move_to(0, 15); c.line_to(0, 60); stroke(c, '#3a3328', 10)
    c.arc(0, 110, 58, 0, 7); fillp(c, '#9a927f'); stroke(c, '#3a3328', 5)
    c.arc(30, 100, 12, 0, 7); fill(c, '#e8e1cf')
    c.restore()
def challenger(c, t, s=1):
    c.save(); c.scale(s, s)
    rr(c, -45, -300, 90, 600, 45); fillp(c, '#6fa83a'); stroke(c, '#26400f', 4)
    c.arc(0, 230, 46, 0, 7); fillp(c, '#dfe5ea'); stroke(c, '#26400f', 4)
    rr(c, -20, -250, 40, 330, 18); fill(c, '#5a8d2c')
    for k in range(4): c.arc(-50, -200 + k * 90, 10, 0, 7); fill(c, '#fffbe0', .9)
    c.restore()
def plasticbag(c, t, s=1):
    c.save(); c.scale(s, s); w = math.sin(t * 1.3) * 18
    c.move_to(-60, -80); c.curve_to(-75, -30, -95 + w, 60, -70 + w, 110); c.curve_to(-20 + w, 135, 30 + w, 130, 75 + w, 105)
    c.curve_to(90, 40, 70, -30, 60, -80); c.line_to(40, -130); c.line_to(25, -82); c.line_to(-25, -82); c.line_to(-40, -132); c.close_path()
    fillp(c, '#f4f6f8', .55); stroke(c, '#ffffff', 2.5, .8)
    c.move_to(-30, -20); c.curve_to(-20, 30, 10, 60, 40 + w * .5, 90); stroke(c, '#ffffff', 2, .4)
    c.restore()

# ---------------- world objects: (tag-time, x, parallax, draw, glowfn, label, extra) ----------------
class Obj:
    def __init__(s, t0, x, p, fn, gfn=None, label=None, sub=None, lx=0, ly=-120, vis=None, dx=0, yo=0, fog=0):
        s.t0 = t0; s.until = None; s.u = cam(t0); s.x = x; s.p = p; s.fn = fn; s.gfn = gfn; s.label = label; s.sub = sub; s.lx = lx; s.ly = ly; s.vis = vis; s.dx = dx; s.yo = yo; s.fog = fog
    def pos(s, t):
        return s.x + s.dx * t, SUBY + s.yo + (s.u - cam(t)) * s.p
OBJ = []
def add(tag, f, x, p, fn, gfn=None, label=None, sub=None, k=0, **kw):
    i = ti(tag, k); until = kw.pop('until', None); o = Obj(tline(i, f), x, p, fn, gfn, label, sub, **kw); o.lab1 = T[i + 1] + 1.5; o.until = until; OBJ.append(o)

add('reef', .5, 330, .55, lambda c, t: reef(c, t, 1.2), fog=.35, yo=240)
add('dolphins', .45, 1500, .85, lambda c, t: (dolphin(c, t, 1.0), c.translate(230, 110), dolphin(c, t + .7, .8)), dx=14)
add('turtle', .85, 1560, 1.15, lambda c, t: turtle(c, t, .9), label='SEA TURTLE', ly=-110)
add('redfish', .5, 1320, .9, lambda c, t: (c.scale(-1, 1), fish_shape(c, 200, 50, lerpc(hexc('#e8382f'), hexc('#5a2a22'), sm((depth(t) - 8) / 30)), eye=True)), dx=-6)
add('diver40', .5, 1250, .95, lambda c, t: scuba(c, t, 1.0), lambda c, t: None, 'SCUBA DIVER', 'recreational limit ≈ 40 m', ly=-120)
add('freediver', .5, 1300, .9, lambda c, t: sled(c, t, 1.0), None, 'HERBERT NITSCH · 2007', '214 m on one breath (253 m in 2012)', lx=40, ly=-160)
add('gabr', .5, 1330, .95, lambda c, t: (bubbles(c, t, 130, -40, 9, 3), scuba(c, t, 1.0, tanks=4)), None, 'AHMED GABR · 2014', 'deepest scuba dive: 332 m', ly=-150)
def fishcloud(c, t):
    rng = random.Random(7)
    for k in range(70):
        ang = rng.uniform(0, 6.28); r = rng.uniform(0, 1) ** .5
        x = math.cos(ang + t * .15) * 520 * r; y = math.sin(ang + t * .15) * 220 * r
        silverfish(c, x, y, rng.uniform(26, 48), math.cos(ang + t * .15 + 1.57) > 0, '#8da2b5')
add('fishcloud', .5, 1250, .75, fishcloud, fog=.2)
add('lanternfish', .5, 1300, .9, lambda c, t: [ (c.save(), c.translate(dx_, dy_), lanternfish(c, t + k, 1), c.restore()) for k, (dx_, dy_) in enumerate(((0, 0), (160, 60), (-150, 90), (60, -120), (220, -70), (-60, 170), (260, 150)))],
    lambda c, t: [(c.save(), c.translate(dx_, dy_), lantern_glow(c, t + k, 1), c.restore()) for k, (dx_, dy_) in enumerate(((0, 0), (160, 60), (-150, 90), (60, -120), (220, -70), (-60, 170), (260, 150)))],
    'LANTERNFISH', 'glowing spots along the belly', ly=-190, lx=-330, yo=110)
add('barreleye', .5, 1250, .9, lambda c, t: barreleye(c, t, 1.25), None, 'BARRELEYE', 'see-through head, eyes inside', ly=-200)
add('squid', .9, 1250, .5, lambda c, t: squid(c, t, 1.0), None, 'GIANT SQUID', 'up to ~12 m long', ly=-260, lx=-120)
add('spermwhale', .5, 1280, .8, lambda c, t: (c.rotate(.28), spermwhale(c, t, 1.05)), None, 'SPERM WHALE', 'hunts 1,000-2,000 m down', ly=-200)
def jellies(c, t):
    for k, (x, y, s) in enumerate(((0, 0, 1.2), (330, 160, .8), (-260, 200, .9), (180, -220, .7), (480, -60, 1.0))):
        c.save(); c.translate(x, y + math.sin(t * .8 + k) * 15); jelly(c, t, s, k); c.restore()
def jellies_g(c, t):
    cols = ['#ff5fd2', '#5fd7ff', '#7dff9d', '#5fd7ff', '#ff5fd2']
    for k, (x, y, s) in enumerate(((0, 0, 1.2), (330, 160, .8), (-260, 200, .9), (180, -220, .7), (480, -60, 1.0))):
        c.save(); c.translate(x, y + math.sin(t * .8 + k) * 15); jelly_glow(c, t, s, k, cols[k]); c.restore()
add('jellies', .5, 1200, .8, jellies, jellies_g)
ANG_MALE_T = a0(ti('angler_male'))
add('angler', .95, 1270, .45, lambda c, t: angler(c, t, 1.25, sm((t - ANG_MALE_T - 2.5) / 1.5)), lambda c, t: angler_glow(c, t, 1.25), 'ANGLERFISH', 'glowing lure, ~1,000-4,000 m', ly=-260)
add('beaked', .5, 1250, .85, lambda c, t: (c.rotate(.22), beaked(c, t, 1.1)), None, "CUVIER'S BEAKED WHALE", 'mammal record: 2,992 m', ly=-170)
add('titanic', .55, 1420, .5, lambda c, t: titanic(c, t, .78), None, 'RMS TITANIC', '3,800 m · North Atlantic', ly=-320, fog=.2)
add('whalefall', .5, 1100, .85, lambda c, t: whalefall(c, t, 1.0), None, 'WHALE FALL', 'one carcass can feed animals for decades', lx=300, ly=-260)
add('seapigs', .5, 1050, .85, lambda c, t: (ledge(c, 950, 260, '#2a333c', 8), [(c.save(), c.translate(150 + k * 150, -100 - (k % 2) * 10), seapig(c, t, .9, k), c.restore()) for k in range(5)]), None, 'SEA PIGS', 'sea cucumbers that walk the mud', lx=350, ly=-240)
add('dumbo', .5, 1260, .85, lambda c, t: (c.translate(0, math.sin(t * 1.3) * 20), dumbo(c, t, 1.05)), None, 'DUMBO OCTOPUS', 'filmed at 6,957 m', ly=-220)
add('snailfish', .5, 1260, .85, lambda c, t: (snailfish(c, t, 1.1), c.translate(-180, 170), snailfish(c, t + 1, .6), c.translate(380, 40), snailfish(c, t + 2, .5)), None, 'HADAL SNAILFISH', 'deepest fish ever filmed: 8,336 m', ly=-150)
def amph(c, t):
    ledge(c, 760, 240, '#262d33', 11)
    rng = random.Random(3)
    ell(c, 300, -95, 90, 30); fill(c, '#8a6a5a')  # bait / carcass chunk
    for k in range(40):
        a = rng.uniform(0, 6.28); r = rng.uniform(40, 170)
        amphipod(c, 300 + math.cos(a + t * .5 * (1 if k % 2 else -1)) * r, -120 + math.sin(a + t * .5) * r * .45, rng.uniform(.6, 1.1), t, k)
    for k in range(3): ell(c, 560 + k * 70, -112, 26 - k * 4, 18 - k * 3); fill(c, '#c7b79a', .9)
add('amphipods', .5, 1050, .85, amph, None, 'AMPHIPODS', 'scavengers that live all the way down', lx=300, ly=-280)
add('trieste', .45, 1300, .6, lambda c, t: trieste(c, t, 1.0), None, 'TRIESTE · 1960', 'Jacques Piccard & Don Walsh', ly=-230)
add('cameron', .5, 1380, .7, lambda c, t: (c.rotate(-.05), challenger(c, t, .8)), None, 'DEEPSEA CHALLENGER · 2012', 'James Cameron, solo', lx=80, ly=-290)
add('bag', .55, 1300, .9, lambda c, t: (c.rotate(math.sin(t * .7) * .2), plasticbag(c, t, 1.0)), None, 'PLASTIC BAG', 'reported at 10,898 m (2018)', ly=-180, until=T[ti('land')] + 1)

# horizontal markers (world lines)
LINES = [(cam(tline(ti('avgline'), .5)), 'AVERAGE OCEAN DEPTH ≈ 3,700 m', '#8fd3ff'),
         (cam(tline(ti('fishlimit'), .45)), 'FISH LIMIT ≈ 8,400 m', '#ff6b6b')]

# trieste crack moment
def word_time(i, word):
    txt = meta[i]['say']; k = txt.find(word); f = k / max(1, len(txt))
    return a0(i) + f * (meta[i]['a1'] - meta[i]['a0'])
T_CRACK = word_time(ti('trieste'), 'crack shook') + .1
T_FLASH = word_time(ti('camera'), 'photos') + .1

# ---------------- overlays: chips, cards, stats ----------------
def panel(c, x, y, w, h, a, border='#5fd3ff'):
    rr(c, x, y, w, h, 18); fillp(c, (0.02, 0.07, 0.12), .78 * a); stroke(c, border, 2, .55 * a)
def chip(c, x, y, title, value, sub=None, a=1.0, w=None, vcol='#ffffff'):
    if a <= 0.01: return
    vs = 64; wv = tw(c, value, vs, 'Fira Sans Black'); wt = tw(c, title, 22)
    ws = tw(c, sub, 24, bold=False) if sub else 0
    w = w or max(wv, wt, ws) + 64; h = 150 if sub else 118
    yy = y + (1 - a) * 20
    panel(c, x, yy, w, h, a)
    text(c, title, x + 32, yy + 40, 22, '#7fdcff', a, spacing=2)
    text(c, value, x + 32, yy + 100, vs, vcol, a, font='Fira Sans Black')
    if sub: text(c, sub, x + 32, yy + 134, 24, '#c7d6e2', a, bold=False)
def card(c, t, t0, num, title, rng_txt):
    a = win(t, t0, t0 + 4.2, .7, .9)
    if a <= 0.01: return
    g = cairo.LinearGradient(0, 680, 0, 1080); g.add_color_stop_rgba(0, 0, 0, 0, 0); g.add_color_stop_rgba(.55, 0, 0, 0, .6 * a); g.add_color_stop_rgba(1, 0, 0, 0, .3 * a)
    c.set_source(g); c.rectangle(0, 680, W, 400); c.fill()
    s = 1 + .03 * (t - t0)
    text(c, num, W / 2, 800, 28, '#7fdcff', a, align='c', spacing=6)
    c.save(); c.translate(W / 2, 915); c.scale(s, s); text(c, title, 0, 0, 120, '#ffffff', a, font='Anton', bold=False, align='c', spacing=4); c.restore()
    text(c, rng_txt, W / 2, 985, 34, '#d5e6f2', a, bold=False, align='c', spacing=1)
CARDS = [('card_sun', 'ZONE 1 OF 5', 'THE SUNLIGHT ZONE', '0 – 200 m'),
         ('card_twilight', 'ZONE 2 OF 5', 'THE TWILIGHT ZONE', '200 – 1,000 m'),
         ('card_midnight', 'ZONE 3 OF 5', 'THE MIDNIGHT ZONE', '1,000 – 4,000 m'),
         ('card_abyss', 'ZONE 4 OF 5', 'THE ABYSS', '4,000 – 6,000 m'),
         ('card_hadal', 'ZONE 5 OF 5', 'THE HADAL ZONE', '6,000 m – the bottom'),
         ('card_bottom', '10,935 m', 'CHALLENGER DEEP', 'Mariana Trench · the deepest point on Earth')]

def chips(c, t):
    X = 1350
    def at(tag, f0=.08, f1=1.0, k=0):
        i = ti(tag, k); return win(t, tline(i, f0), T[i + 1] + .2, .5, .6)
    # cold open
    a = at('moon', .05)
    if a > 0:
        panel(c, 1080, 200, 720, 340, a)
        text(c, '12', 1140, 360, 150, '#ffffff', a, font='Anton', bold=False); text(c, 'people have walked', 1290, 300, 34, '#d5e6f2', a, bold=False); text(c, 'on the Moon', 1290, 345, 34, '#d5e6f2', a, bold=False)
        b = a * sm((t - word_time(ti('moon'), 'only three')) / .5)
        text(c, '3', 1155, 500, 150, '#ffcf3a', b, font='Anton', bold=False); text(c, 'reached the deepest', 1290, 440, 34, '#d5e6f2', b, bold=False); text(c, 'point (1960 – 2019)', 1290, 485, 34, '#d5e6f2', b, bold=False)
    a = at('bigstat_1000')
    if a > 0:
        chip(c, 1100, 220, 'DEPTH OF THE DEEPEST POINT', '≈ 11 km', None, a, w=640)
        chip(c, 1100, 380, 'PRESSURE AT THE BOTTOM', '> 1,000 ×', 'compared with the surface', a * sm((t - word_time(ti('bigstat_1000'), 'thousand')) / .4), w=640)
    a = at('dive', .3, 1)
    if a > 0:
        pass
    a = at('plankton', .15); chip(c, X, 640, 'PHYTOPLANKTON', 'Oxygen makers', 'microscopic drifting algae', a)
    a = at('redfish', .25)
    if a > 0:
        panel(c, X - 60, 660, 560, 190, a); text(c, 'COLOR OF A RED FISH', X - 28, 704, 22, '#7fdcff', a, spacing=2)
        for k, (dd, col) in enumerate(((0, '#e8382f'), (5, '#a34a33'), (15, '#5e3a30'), (30, '#2b2b30'))):
            rr(c, X - 28 + k * 128, 726, 104, 70, 10); fill(c, col, a); text(c, f'{dd} m', X + 24 + k * 128, 830, 26, '#d5e6f2', a, align='c', bold=False)
    a = at('gauge_2', .2); chip(c, X, 640, 'PRESSURE AT 10 m', '2 atm', 'double the surface', a)
    a = at('gabr', .35)
    if a > 0:
        chip(c, X - 330, 760, 'DOWN', '12 min', None, a, w=280); chip(c, X - 30, 760, 'BACK UP', '≈ 14 h', 'decompression stops', a * sm((t - word_time(ti('gabr'), 'Coming')) / .4), w=330)
    a = at('fishcloud', .15); chip(c, X, 700, 'TWILIGHT ZONE', 'Most fish?', 'may outweigh all other ocean fish', a)
    i = ti('migration')
    a = win(t, tline(i, .1), T[i + 2], .6, .6)
    if a > 0:
        panel(c, 120 + 170, 720, 520, 150, a)
        text(c, 'EVERY 24 HOURS', 320, 762, 22, '#7fdcff', a, spacing=2)
        text(c, 'DUSK ↑  surface', 320, 812, 36, '#ffffff', a); text(c, 'DAWN ↓  deep', 320, 852, 36, '#c7d6e2', a)
    a = at('bigstat_10bt', .1); chip(c, X - 120, 640, 'DIEL VERTICAL MIGRATION', '≈ 10 billion t', 'of animals, every day', a)
    i = ti('squid'); a = win(t, word_time(i, 'bus') - .4, T[i + 1] + .4, .5, .6)
    if a > 0:
        c.save(); c.translate(1200, 800); bus_outline(c, a * .9); c.restore(); text(c, 'CITY BUS ≈ 12 m', 1500, 1000, 24, '#ffffff', a * .9, align='c')
    a = at('camera', .2)
    if a > 0:
        chip(c, 160 + 180, 740, 'FIRST PHOTO', '2004', '≈ 900 m, off Japan', a, w=330)
        chip(c, 160 + 540, 740, 'FIRST VIDEO', '2012', 'in its own habitat', a * sm((t - word_time(ti('camera'), 'video')) / .4), w=330)
    a = at('thermo', .15); chip(c, X, 680, 'WATER TEMPERATURE', '≈ 4 °C', 'all the way down', a)
    a = at('jellies', .3); chip(c, X - 60, 760, 'BIOLUMINESCENCE', '≈ 3 in 4', 'animals here make light', a)
    a = at('beaked', .55); chip(c, 300, 760, 'LONGEST DIVE', '137 min', 'on one breath', a)
    a = at('gauge_380', .15); chip(c, X, 680, 'PRESSURE', '≈ 380 atm', 'no diver could survive this', a)
    a = at('snow', .2); chip(c, X, 700, 'MARINE SNOW', 'Falling food', 'dead plankton, waste, debris', a)
    a = at('gauge_800', .15); chip(c, X, 680, 'PRESSURE', '≈ 800 atm', '8,000 m below the surface', a)
    a = at('gauge_1094', .15)
    if a > 0:
        chip(c, X - 150, 290, 'PRESSURE', '≈ 1,094 atm', None, a, w=600)
        chip(c, X - 150, 440, 'ON EVERY SQUARE INCH', '≈ 7 tonnes', 'more than an elephant weighs', a * sm((t - word_time(ti('gauge_1094'), 'elephant')) / .4), w=600)
        chip(c, X - 150, 630, 'WATER', '≈ 1–2 °C', 'just above freezing', a, w=600)

def everest_diag(c, t):
    i = ti('everest'); a = win(t, tline(i, .03), T[i + 1] + .1, .7, .6)
    if a <= 0.01: return
    x0, y0, w, h = 1040, 140, 760, 800
    panel(c, x0, y0, w, h, a)
    text(c, 'MOUNT EVEREST IN THE CHALLENGER DEEP', x0 + 36, y0 + 52, 24, '#7fdcff', a, spacing=1)
    top, bot = y0 + 120, y0 + h - 60; sc = (bot - top) / 10935
    c.rectangle(x0 + 40, top, w - 80, bot - top); fill(c, '#0b3a68', .55 * a)
    c.move_to(x0 + 40, top); c.line_to(x0 + w - 40, top); stroke(c, '#8fd3ff', 3, a)
    text(c, 'SEA LEVEL', x0 + 50, top - 10, 22, '#8fd3ff', a)
    grow = sm((t - tline(i, .1)) / 2.2)
    eh = 8849 * sc * grow; base = bot; cx = x0 + w / 2
    c.move_to(cx - 260, base); c.line_to(cx - 90, base - eh * .55); c.line_to(cx - 40, base - eh * .7); c.line_to(cx, base - eh)
    c.line_to(cx + 50, base - eh * .78); c.line_to(cx + 120, base - eh * .5); c.line_to(cx + 260, base); c.close_path(); fill(c, '#9aa3ad', a)
    c.move_to(cx - 30, base - eh * .86); c.line_to(cx, base - eh); c.line_to(cx + 35, base - eh * .84); fill(c, '#ffffff', a)
    text(c, 'EVEREST 8,849 m', cx + 150, base - eh * .5, 26, '#ffffff', a * grow)
    b = a * sm((t - word_time(i, 'still')) / .5)
    if b > 0:
        y1 = top; y2 = base - 8849 * sc
        c.move_to(cx + 300, y1); c.line_to(cx + 300, y2); stroke(c, '#ffcf3a', 4, b)
        for yy in (y1, y2): c.move_to(cx + 285, yy); c.line_to(cx + 315, yy); stroke(c, '#ffcf3a', 4, b)
        text(c, '≈ 2 km', cx + 120, (y1 + y2) / 2 + 12, 40, '#ffcf3a', b, font='Fira Sans Black')
    text(c, 'BOTTOM 10,935 m', x0 + 50, bot + 40, 22, '#c7d6e2', a)

ICONS = [(40, 'Scuba limit'), (214, 'Breath-hold record'), (332, 'Scuba record'), (900, 'Giant squid photo'), (2992, 'Beaked whale'),
         (3800, 'Titanic'), (6957, 'Dumbo octopus'), (8336, 'Deepest fish'), (10898, 'Plastic bag'), (10935, 'Challenger Deep')]
def zoom_diag(c, t):
    i = ti('zoomout'); a = win(t, tline(i, .03), T[i + 1] + .4, .8, .6)
    if a <= 0.01: return
    c.set_source_rgba(0, 0, 0, .55 * a); c.rectangle(0, 0, W, H); c.fill()
    x0, y0, x1, y1 = 360, 120, 1560, 990
    text(c, 'THE JOURNEY', W / 2, 88, 34, '#7fdcff', a, align='c', spacing=6)
    # linear depth scale: zones as bands
    def Y(d): return y0 + d / 10935 * (y1 - y0)
    zc = [(0, 200, '#2a86c0'), (200, 1000, '#13507f'), (1000, 4000, '#0a2a4a'), (4000, 6000, '#081d33'), (6000, 10935, '#050f1d')]
    zn = ['SUNLIGHT', 'TWILIGHT', 'MIDNIGHT', 'ABYSS', 'HADAL']
    for (d0, d1, col), n in zip(zc, zn):
        c.rectangle(x0, Y(d0), 420, Y(d1) - Y(d0)); fill(c, col, a)
        if d1 - d0 > 900: text(c, n, x0 + 20, (Y(d0) + Y(d1)) / 2 + 10, 26, '#ffffff', a * .8, spacing=3)
    c.rectangle(x0, y0, 420, y1 - y0); stroke(c, '#7fdcff', 2, .6 * a)
    prog = sm((t - tline(i, .05)) / 6.0)
    for k, (d, name) in enumerate(ICONS):
        b = a * sm((prog * len(ICONS) - k) / 1.0)
        if b <= 0: continue
        y = Y(d); c.move_to(x0 + 420, y); c.line_to(x0 + 500, y); stroke(c, '#ffcf3a', 2, b)
        c.arc(x0 + 420, y, 6, 0, 7); fill(c, '#ffcf3a', b)
        yy = y0 + 30 + k * (y1 - y0 - 30) / (len(ICONS) - 1)
        c.move_to(x0 + 500, y); c.line_to(x0 + 540, yy - 10); stroke(c, '#ffcf3a', 2, b * .6)
        text(c, f'{fmt(d)} m', x0 + 550, yy, 30, '#ffcf3a', b, font='Fira Sans Black')
        text(c, name, x0 + 720, yy, 30, '#ffffff', b, bold=False)
    c2 = a * sm((t - word_time(i, 'Most')) / .6)
    text(c, 'Most of the deep ocean has never been seen.', W / 2 + 240, y1 + 60, 30, '#c7d6e2', c2, bold=False, align='c')

def question(c, t):
    i = ti('question'); a = win(t, tline(i, .02), TOTAL + 5, .8, .6)
    if a <= .01: return
    c.set_source_rgba(0, 0, 0, .35 * a); c.rectangle(0, 0, W, H); c.fill()
    text(c, 'HOW DEEP WOULD YOU GO?', W / 2, 330, 120, '#ffffff', a, font='Anton', bold=False, align='c', spacing=3)
    text(c, 'Tell me in the comments', W / 2, 410, 40, '#ffcf3a', a * sm((t - word_time(i, 'Tell')) / .5), align='c', bold=False)

def title_card(c, t):
    t0 = a0(ti('dive')) + 1.0; a = win(t, t0, T[ti('dive') + 1] - .1, .7, .8)
    if a <= .01: return
    g = cairo.LinearGradient(0, 680, 0, 1080); g.add_color_stop_rgba(0, 0, 0, 0, 0); g.add_color_stop_rgba(.55, 0, 0, 0, .55 * a); g.add_color_stop_rgba(1, 0, 0, 0, .3 * a)
    c.set_source(g); c.rectangle(0, 680, W, 400); c.fill()
    text(c, 'JOURNEY TO THE', W / 2, 790, 44, '#d5e6f2', a, align='c', spacing=10)
    text(c, 'BOTTOM OF THE OCEAN', W / 2, 925, 136, '#ffffff', a, font='Anton', bold=False, align='c', spacing=4)
    text(c, '10,935 meters down', W / 2, 990, 36, '#ffcf3a', a, bold=False, align='c', spacing=2)

# ---------------- HUD ----------------
ZB = [0, 200, 1000, 4000, 6000, 10935]; ZN = ['SUNLIGHT', 'TWILIGHT', 'MIDNIGHT', 'ABYSS', 'HADAL']
ZC = ['#3fa6d8', '#1c6aa0', '#11406a', '#0c2c4b', '#071a2e']
def zy(d, y0=150, y1=930):
    for k in range(5):
        if d <= ZB[k + 1]: return y0 + (k + (d - ZB[k]) / (ZB[k + 1] - ZB[k])) * (y1 - y0) / 5
    return y1
def temp(d):
    return float(np.interp(d, [0, 50, 200, 600, 1000, 4000, 10935], [24, 22, 15, 7, 4, 2.0, 1.5]))
def hud(c, t, d):
    a = sm((t - T_DIVE - 1) / 1.5) * (1 - sm((t - tline(ti('everest'), 0)) / .8))
    if a <= .01: return
    x = 70
    for k in range(5):
        c.rectangle(x, zy(ZB[k]), 16, zy(ZB[k + 1]) - zy(ZB[k])); fill(c, ZC[k], .85 * a)
        c.move_to(x - 6, zy(ZB[k])); c.line_to(x + 22, zy(ZB[k])); stroke(c, '#ffffff', 2, .5 * a)
        on = ZB[k] <= d < ZB[k + 1] or (k == 4 and d >= 6000)
        text(c, ZN[k], x + 34, (zy(ZB[k]) + zy(ZB[k + 1])) / 2 + 7, 20, '#ffffff', a * (.95 if on else .4), spacing=2)
    c.move_to(x - 6, 930); c.line_to(x + 22, 930); stroke(c, '#ffffff', 2, .5 * a)
    y = zy(d); c.move_to(x + 20, y); c.line_to(x + 42, y - 11); c.line_to(x + 42, y + 11); c.close_path(); fill(c, '#ffcf3a', a)
    c.move_to(x - 8, y); c.line_to(x + 22, y); stroke(c, '#ffcf3a', 3, a)
    # readouts
    px, py = 1440, 50
    panel(c, px, py, 430, 196, a, '#2f6f95')
    text(c, 'DEPTH', px + 28, py + 40, 20, '#7fdcff', a, spacing=2)
    text(c, f'{fmt(d)} m', px + 28, py + 102, 60, '#ffffff', a, font='Fira Sans Black')
    text(c, f'{fmt(d * 3.28084)} ft', px + 402, py + 102, 24, '#9fb6c8', a, align='r', bold=False)
    p_atm = 1 + d / 10.0
    text(c, 'PRESSURE', px + 28, py + 140, 18, '#7fdcff', a, spacing=2); text(c, f'{fmt(p_atm)} atm', px + 28, py + 174, 28, '#ffffff', a)
    text(c, 'TEMP', px + 200, py + 140, 18, '#7fdcff', a, spacing=2); text(c, f'{temp(d):.0f} °C', px + 200, py + 174, 28, '#ffffff', a)
    lp = 100 * math.exp(-d / 43.0)
    ls = f'{lp:.0f}%' if lp >= 1 else (f'{lp:.1f}%' if lp >= .1 else ('<0.1%' if d < 1000 else 'NONE'))
    text(c, 'LIGHT', px + 318, py + 140, 18, '#7fdcff', a, spacing=2); text(c, ls, px + 318, py + 174, 28, '#ffffff', a)

# ---------------- environment ----------------
SNOW = [(random.Random(k).random(), random.Random(k + 999).random(), random.Random(k + 555).uniform(.4, 1.6)) for k in range(260)]
def snow(c, t, d):
    dens = .35 + .65 * sm((d - 150) / 600) + .9 * sm((t - T[ti('snow')]) / 3)
    n = int(min(len(SNOW), 90 * dens)); u = cam(t)
    for k in range(n):
        rx, ry, z = SNOW[k]
        x = (rx * W + math.sin(t * .3 + k) * 20 * z) % W
        y = (ry * H * 1.3 - u * z * .9 - t * 6 * z) % (H * 1.3) - 100
        c.arc(x, y, 1.2 + z * 1.6, 0, 7); fill(c, '#dfeaf2', .25 + .35 * (z / 1.6))
def specks(c, t):
    i = ti('plankton'); a = win(t, T[i], T[i + 1] + 1, 1.5, 1.5)
    if a > .01:
        rng = random.Random(11)
        for k in range(180):
            x = rng.uniform(0, W) + math.sin(t * .5 + k) * 8; y = (rng.uniform(0, H) - t * 10) % H
            c.arc(x, y, rng.uniform(1.5, 3.5), 0, 7); fill(c, '#9dff7a', .55 * a)
    i = ti('migration'); a = win(t, tline(i, .25), T[i + 2], 1.2, 1.5)
    if a > .01:
        rng = random.Random(12)
        for k in range(120):
            sp = rng.uniform(80, 220); x = rng.uniform(900, W - 60) + math.sin(t + k) * 10
            y = (rng.uniform(0, H + 200) - t * sp) % (H + 200) - 100
            c.save(); c.translate(x, y); c.rotate(-math.pi / 2 + math.sin(t * 2 + k) * .2)
            if k % 4 == 0: fish_shape(c, 40, 9, '#9fb3c4', eye=False, outline='#000')
            else: ell(c, 0, 0, 9, 4); fill(c, '#e8b0a0', .9)
            c.restore()

def rays(c, t, d):
    a = (1 - sm((d - 20) / 200)) * .22
    if a <= .005: return
    for k in range(7):
        x = 200 + k * 260 + math.sin(t * .2 + k) * 60
        g = cairo.LinearGradient(0, 0, 0, H); g.add_color_stop_rgba(0, 1, 1, 1, a); g.add_color_stop_rgba(1, 1, 1, 1, 0)
        c.set_source(g); c.move_to(x - 40, 0); c.line_to(x + 60, 0); c.line_to(x + 260, H); c.line_to(x + 80, H); c.close_path(); c.fill()
def surface(c, t, u):
    ys = SUBY - u
    if ys < -40: return
    # sky
    g = cairo.LinearGradient(0, 0, 0, max(ys, 1)); g.add_color_stop_rgb(0, *hexc('#78c4f0')); g.add_color_stop_rgb(1, *hexc('#d6eefb'))
    c.set_source(g); c.rectangle(0, 0, W, max(0, ys)); c.fill()
    glow(c, 1650, ys - 330, 160, '#fff6d0', .9); c.arc(1650, ys - 330, 55, 0, 7); fill(c, '#fffbe8')
    a = win(t, T[0], T[1] + .5, .3, .8)
    c.arc(320, ys - 330, 50, 0, 7); fill(c, '#f2f4f6', .55 + .35 * a); ell(c, 300, ys - 345, 10, 8); fill(c, '#d7dbe0', .5); ell(c, 340, ys - 310, 14, 9); fill(c, '#d7dbe0', .5)
    for k in range(4):
        cx = (k * 520 + t * 12) % (W + 400) - 200; cy = ys - 420 + k * 40
        for j in range(4): ell(c, cx + j * 50, cy + (j % 2) * 10, 70, 32); fill(c, '#ffffff', .85)
    # water band above the camera-ocean
    c.move_to(0, ys)
    for x in range(0, W + 40, 40): c.line_to(x, ys + math.sin(x * .012 + t * 2) * 8)
    c.line_to(W, ys + 30); c.line_to(0, ys + 30); c.close_path(); fill(c, '#3fa6d8', .9)
    c.move_to(0, ys)
    for x in range(0, W + 40, 40): c.line_to(x, ys + math.sin(x * .012 + t * 2) * 8)
    stroke(c, '#e8f7ff', 4, .9)
def splash(c, t, u):
    t0 = T_DIVE - .2
    if not (t0 < t < t0 + 3): return
    f = (t - t0) / 3; ys = SUBY - u
    rng = random.Random(2)
    for k in range(60):
        ang = rng.uniform(-2.8, -.3); sp = rng.uniform(150, 420)
        x = SUBX + rng.uniform(-150, 150) + math.cos(ang) * sp * f; y = ys + math.sin(ang) * sp * f + 500 * f * f
        c.arc(x, y, rng.uniform(3, 9) * (1 - f), 0, 7); fill(c, '#ffffff', (1 - f))
    for k in range(40):
        ph = (k * .37) % 1; x = SUBX + rng.uniform(-220, 220); y = SUBY + 120 - (f * 400 + ph * 200)
        c.arc(x, y, rng.uniform(3, 10), 0, 7); stroke(c, '#e8f7ff', 2, (1 - f) * .8)
def walls(c, t, u):
    w = sm((t - T[ti('walls')]) / 6) * 300
    if w < 2: return
    for side in (0, 1):
        c.move_to(0 if side == 0 else W, -50)
        for k in range(0, 24):
            y = -50 + k * 52; yy = y + u
            off = w * (.75 + .25 * math.sin(yy * .011 + side * 3) + .12 * math.sin(yy * .043 + side))
            c.line_to(off if side == 0 else W - off, y)
        c.line_to(0 if side == 0 else W, H + 60); c.close_path(); fill(c, '#252d35')
def plain(c, t, u):
    i = ti('plain'); a = win(t, T[i], T[i + 2], 2, 2)
    if a <= .01: return
    y = 780 + (cam(tline(i, .6)) - u) * .25
    c.move_to(0, y)
    for x in range(0, W + 60, 60): c.line_to(x, y + math.sin(x * .004) * 30 + math.sin(x * .017) * 8)
    c.line_to(W, H); c.line_to(0, H); c.close_path(); fill(c, '#1b232b', a)
FLOOR_U = U_END + 150
def floor(c, t, u):
    y = SUBY + (FLOOR_U - u)
    if y > H + 50: return
    c.move_to(0, y + 40)
    for x in range(0, W + 40, 40): c.line_to(x, y + 40 + math.sin(x * .006) * 25 + math.sin(x * .03) * 5 - (60 if 500 < x < 900 else 0) * math.sin((x - 500) / 400 * math.pi))
    c.line_to(W, H + 10); c.line_to(0, H + 10); c.close_path(); fill(c, '#5c5a4c')
    if t > T_LAND - 1.5:
        f = (t - T_LAND + 1.5) / 4
        if f < 1:
            rng = random.Random(5)
            for k in range(30):
                x = SUBX + rng.uniform(-250, 250); r = 20 + f * rng.uniform(60, 140)
                c.arc(x, y + 20 - f * 40, r, 0, 7); fill(c, '#8a8674', .25 * (1 - f))

def darkness(c, t, d, lamp):
    a = 1 - max(amb(d), 0.0)
    if a < .01: return
    m = cairo.ImageSurface(cairo.FORMAT_A8, W // 4, H // 4); mc = cairo.Context(m); mc.scale(.25, .25)
    mc.set_source_rgba(0, 0, 0, a); mc.paint()
    lo = lights(t)
    mc.set_operator(cairo.OPERATOR_DEST_OUT)
    # ambient floor so silhouettes never fully vanish
    mc.set_source_rgba(0, 0, 0, .24 * lo); mc.paint()
    if lo > 0:
        lx, ly, tilt = lamp; ang = tilt - .02
        for half, al in ((.30, .45), (.42, .35), (.55, .25)):
            g = cairo.RadialGradient(lx, ly, 0, lx, ly, 1500); g.add_color_stop_rgba(0, 0, 0, 0, al * lo); g.add_color_stop_rgba(.6, 0, 0, 0, al * .6 * lo); g.add_color_stop_rgba(1, 0, 0, 0, 0)
            mc.set_source(g); mc.move_to(lx, ly); mc.arc(lx, ly, 1500, ang - half, ang + half); mc.close_path(); mc.fill()
        g = cairo.RadialGradient(SUBX, SUBY, 0, SUBX, SUBY, 420); g.add_color_stop_rgba(0, 0, 0, 0, .55 * lo); g.add_color_stop_rgba(1, 0, 0, 0, 0)
        mc.set_source(g); mc.paint()
    m.flush()
    bc = bgcols(d)[1]
    c.save(); c.scale(4, 4); c.set_source_rgb(*[x * .4 for x in bc]); p = cairo.SurfacePattern(m); p.set_filter(cairo.FILTER_BILINEAR); c.mask(p); c.restore()
def beam(c, t, lamp):
    lo = lights(t)
    if lo <= 0: return
    lx, ly, tilt = lamp; ang = tilt - .02
    flick = 1 if t > LIGHTS_ON + .5 else (.3 + .7 * (int(t * 18) % 2))
    g = cairo.RadialGradient(lx, ly, 0, lx, ly, 1300); g.add_color_stop_rgba(0, .8, .93, 1, .16 * lo * flick); g.add_color_stop_rgba(1, .8, .93, 1, 0)
    c.set_source(g); c.move_to(lx, ly); c.arc(lx, ly, 1300, ang - .32, ang + .32); c.close_path(); c.fill()
    glow(c, lx, ly, 60, '#fffbe0', .9 * lo * flick)

def label(c, o, t, x, y, a):
    if not o.label or a <= .01: return
    lx, ly = x + o.lx, max(310, y + o.ly)
    w1 = tw(c, o.label, 26); w2 = tw(c, o.sub, 22, bold=False) if o.sub else 0; w = max(w1, w2) + 40
    rr(c, lx - 20, ly - 36, w, 84 if o.sub else 52, 10); fillp(c, (0.02, 0.07, 0.12), .7 * a); stroke(c, '#ffcf3a', 2, .7 * a)
    text(c, o.label, lx, ly, 26, '#ffcf3a', a, spacing=1)
    if o.sub: text(c, o.sub, lx, ly + 34, 22, '#e2ecf3', a, bold=False)

# ---------------- frame ----------------
def frame(t, surf=None):
    s = surf or cairo.ImageSurface(cairo.FORMAT_RGB24, W, H)
    c = cairo.Context(s); d = depth(t); u = cam(t)
    top, bot = bgcols(d)
    g = cairo.LinearGradient(0, 0, 0, H); g.add_color_stop_rgb(0, *top); g.add_color_stop_rgb(1, *bot); c.set_source(g); c.paint()
    rays(c, t, d)
    plain(c, t, u)
    # far + mid world objects
    vis = []
    for o in OBJ:
        x, y = o.pos(t)
        if -900 < y < H + 900: vis.append((o, x, y))
    for o, x, y in sorted(vis, key=lambda v: v[0].p):
        fa = 1 - o.fog
        if o.until: fa *= 1 - sm((t - o.until) / 2)
        if fa <= .01: continue
        if fa < .999: c.push_group()
        c.save(); c.translate(x, y); o.fn(c, t); c.restore()
        if fa < .999: c.pop_group_to_source(); c.paint_with_alpha(fa)
    snow(c, t, d)
    for yl, txt, col in LINES:
        y = SUBY + (yl - u)
        if -50 < y < H + 50:
            c.set_dash([18, 12]); c.move_to(0, y); c.line_to(W, y); stroke(c, col, 3, .9); c.set_dash([])
    walls(c, t, u)
    floor(c, t, u)
    lamp = (SUBX + 172, SUBY + 47, .1)
    darkness(c, t, d, lamp)
    specks(c, t)
    for yl, txt, col in LINES:  # line labels stay readable
        y = SUBY + (yl - u)
        if -50 < y < H + 50: text(c, txt, W - 120, y - 14, 28, col, 1, align='r', spacing=1)
    surface(c, t, u)
    splash(c, t, u)
    lamp = draw_sub(c, t, d)
    beam(c, t, lamp)
    # glow layer
    c.set_operator(cairo.OPERATOR_ADD)
    for o, x, y in vis:
        if o.gfn: c.save(); c.translate(x, y); o.gfn(c, t); c.restore()
    c.set_operator(cairo.OPERATOR_OVER)
    # labels when the object is near the middle of the screen
    for o, x, y in vis:
        a = (1 - sm((abs(y - SUBY) - 260) / 180)) * (1 - sm((t - o.lab1) / .8)); label(c, o, t, x, y, a)
    # flashes
    if T_FLASH < t < T_FLASH + .6: c.set_source_rgba(1, 1, 1, .7 * (1 - (t - T_FLASH) / .6)); c.paint()
    if T_CRACK < t < T_CRACK + 1.6:
        f = (t - T_CRACK) / 1.6; sh = (1 - f) * 10
        c.set_source_rgba(1, 1, 1, .35 * (1 - f) ** 2); c.paint()
        rng = random.Random(1); c.save(); c.translate(SUBX + 95, SUBY - 4)
        for k in range(9):
            c.move_to(0, 0); x = y = 0; a_ = rng.uniform(0, 6.28)
            for j in range(4): x += math.cos(a_) * 30; y += math.sin(a_) * 30; a_ += rng.uniform(-.6, .6); c.line_to(x, y)
            stroke(c, '#ffffff', 2, 1 - f)
        c.restore()
    for tag, num, title, rng_txt in CARDS: card(c, t, T[ti(tag)] + .1, num, title, rng_txt)
    title_card(c, t)
    chips(c, t)
    everest_diag(c, t)
    hud(c, t, d)
    zoom_diag(c, t)
    question(c, t)
    # vignette
    g = cairo.RadialGradient(W / 2, H / 2, H * .45, W / 2, H / 2, H * 1.05); g.add_color_stop_rgba(0, 0, 0, 0, 0); g.add_color_stop_rgba(1, 0, 0, 0, .5)
    c.set_source(g); c.paint()
    # fade in/out
    fo = sm((t - (TOTAL - 1.2)) / 1.2); fi = 1 - sm(t / .4)
    if fo + fi > 0: c.set_source_rgba(0, 0, 0, max(fo, fi * 0)); c.paint()
    s.flush(); return s

if __name__ == '__main__':
    if sys.argv[1] == '--still':
        frame(float(sys.argv[2])).write_to_png(sys.argv[3]); sys.exit()
    if sys.argv[1] == '--info':
        print('TOTAL', TOTAL, 'frames', int(TOTAL * FPS), 'T_DIVE', T_DIVE, 'T_LAND', T_LAND); sys.exit()
    fa, fb, out = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', '-threads', '1', out + '.tmp.mp4'], stdin=subprocess.PIPE)
    s = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H)
    for f in range(fa, fb):
        frame(f / FPS, s); p.stdin.write(bytes(s.get_data()))
    p.stdin.close(); rc = p.wait()
    if rc == 0:
        import os; os.rename(out + '.tmp.mp4', out)
