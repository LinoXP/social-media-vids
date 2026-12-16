// ---------------- car-in-lake scenes ----------------
CH.lily = { skin: '#f3c7a5', skinD: '#dca886', top: '#d9577e', topD: '#a83c5e', hair: '#5a3420', pig: true };
const iv = (v, u) => Array.isArray(v) ? lerp(v[0], v[1], eio(u)) : (v === undefined ? 0 : v);

function sky(T, glow = 1) {
  let s = `<linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060a18"/><stop offset=".55" stop-color="#121a36"/><stop offset="1" stop-color="#2a2f55"/></linearGradient>`;
  s += `<rect width="1080" height="1920" fill="url(#nsky)"/>`;
  const R = rnd(21);
  for (let i = 0; i < 70; i++) { const x = R() * 1080, y = R() * 900, tw = .4 + .6 * Math.abs(Math.sin(T * (1 + R() * 2) + i)); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1 + R() * 2.2)}" fill="#dfe6ff" opacity="${(tw * .8).toFixed(2)}"/>`; }
  s += `<circle cx="820" cy="330" r="150" fill="url(#coldglow)" opacity="${.7 * glow}"/><circle cx="820" cy="330" r="62" fill="#eef1ff"/><circle cx="846" cy="318" r="12" fill="#cfd5ea"/><circle cx="800" cy="350" r="8" fill="#cfd5ea"/>`;
  return s;
}
function treeline(y, col = '#070a14', seed = 4) {
  const R = rnd(seed); let p = `M-20 ${y + 40}`;
  for (let x = -20; x <= 1100; x += 34) p += ` L${x} ${f1(y - 40 - R() * 90)} L${x + 17} ${f1(y - 10 - R() * 30)}`;
  return `<path d="${p} L1100 ${y + 40} Z" fill="${col}"/>`;
}
function shoreLights(y, T, big = 1) {
  let s = '';
  for (const [x, c] of [[120, '#ffcf7a'], [230, '#ffe3a6'], [300, '#ffcf7a'], [610, '#fff1c9']]) {
    s += `<circle cx="${x}" cy="${y}" r="${f1(30 * big)}" fill="url(#amberglow)" opacity="${f1(.6 + .2 * Math.sin(T * 3 + x))}"/><circle cx="${x}" cy="${y}" r="${f1(5 * big)}" fill="${c}"/>`;
    s += `<rect x="${x - 3}" y="${y + 20}" width="6" height="${f1(110 * big)}" fill="${c}" opacity=".22" filter="url(#b3)"/>`;
  }
  return s;
}
function waterSurf(y, T, op = .9, col = '#0d2440') {
  let s = `<linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity="${op * .8}"/><stop offset="1" stop-color="#03070f" stop-opacity="${Math.min(1, op + .05)}"/></linearGradient>`;
  s += `<rect x="-60" y="${f1(y)}" width="1200" height="${f1(2000 - y)}" fill="url(#wat)"/>`;
  const R = rnd(9);
  for (let i = 0; i < 26; i++) { const yy = y + 8 + Math.pow(R(), 1.6) * 700, x = fr(R() + T * (.02 + R() * .03)) * 1300 - 110, w = 40 + R() * 140; s += `<rect x="${f1(x)}" y="${f1(yy)}" width="${f1(w)}" height="4" rx="2" fill="#9fb6e8" opacity="${f1(.12 + .25 * R())}"/>`; }
  s += `<path d="M-60 ${f1(y)} ${Array.from({ length: 24 }, (_, i) => `Q${i * 50 - 35} ${f1(y - 7 + 5 * Math.sin(T * 2.4 + i))} ${i * 50 - 10} ${f1(y)}`).join(' ')} L1140 ${f1(y)}" stroke="#bcd0ff" stroke-width="4" fill="none" opacity=".55"/>`;
  return s;
}
// sedan in side view. origin = bottom centre; body 760 x 300; nose points right
function carSide(T, o = {}) {
  const heads = o.heads !== false;
  let s = `<g transform="translate(${f1(o.x || 540)},${f1(o.y || 1100)}) rotate(${f1(o.tilt || 0)}) scale(${o.s || 1})">`;
  if (o.beams) s += `<path d="M370 -120 L1100 -230 L1100 40 Z" fill="#fff3c8" opacity=".16" filter="url(#b16)"/>`;
  s += `<path d="M-380 -40 Q-384 -130 -340 -150 L-210 -160 Q-160 -275 -60 -290 L130 -290 Q220 -282 280 -170 L360 -150 Q392 -132 388 -40 Q388 0 350 0 L-350 0 Q-382 0 -380 -40Z" fill="#7a1d2a" stroke="#2a0a10" stroke-width="8"/>`;
  s += `<path d="M-370 -90 L380 -90" stroke="#a53142" stroke-width="10" opacity=".8"/><path d="M-200 -160 L370 -150" stroke="#4d1019" stroke-width="5" opacity=".7"/>`;
  // windows with warm glow
  const wg = `fill="#2a3352"`;
  s += `<path d="M-190 -170 Q-150 -262 -70 -272 L20 -272 L20 -170Z" ${wg}/><path d="M50 -170 L50 -272 L120 -272 Q200 -264 250 -172Z" ${wg}/>`;
  if (o.lit !== false) s += `<path d="M-190 -170 Q-150 -262 -70 -272 L20 -272 L20 -170Z" fill="#ffc86a" opacity=".22"/><path d="M50 -170 L50 -272 L120 -272 Q200 -264 250 -172Z" fill="#ffc86a" opacity=".25"/>`;
  if (heads) {
    s += `<clipPath id="cw"><path d="M-190 -170 Q-150 -262 -70 -272 L250 -272 L250 -170Z"/></clipPath><g clip-path="url(#cw)">`;
    s += `<circle cx="-70" cy="-200" r="44" fill="#f3c7a5"/><path d="M-112 -210 Q-110 -252 -70 -252 Q-30 -252 -28 -210 Q-50 -236 -70 -236 Q-92 -236 -112 -210Z" fill="#5a3420"/>`;
    s += `<circle cx="150" cy="-200" r="48" fill="#f1c09a"/><path d="M100 -214 Q104 -258 150 -258 Q196 -258 200 -214Z" fill="#e3a62a"/></g>`;
  }
  s += `<path d="M30 -275 L30 -168" stroke="#2a0a10" stroke-width="12"/>`;
  s += `<rect x="40" y="-140" width="44" height="10" rx="5" fill="#3a0e15"/><rect x="-160" y="-140" width="44" height="10" rx="5" fill="#3a0e15"/>`;
  s += `<rect x="350" y="-120" width="36" height="34" rx="8" fill="#fff6d8" ${o.lightsOn === false ? 'opacity=".3"' : 'filter="url(#glowS)"'}/><rect x="-384" y="-118" width="22" height="30" rx="6" fill="#ff3b4e" filter="url(#glowS)"/>`;
  for (const wx of [-230, 230]) s += `<circle cx="${wx}" cy="0" r="66" fill="#121318"/><circle cx="${wx}" cy="0" r="30" fill="#5c6274"/>`;
  if (o.arrows) for (const [ax, ay] of [[-130, -60], [130, -60], [-20, -110]]) s += `<g transform="translate(${ax},${ay + 170})" opacity="${f1(.7 + .3 * Math.sin(T * 8))}"><path d="M-26 40 L0 0 L26 40 L10 40 L10 90 L-10 90 L-10 40Z" fill="#ff4058" stroke="#2a0a10" stroke-width="5"/></g>`;
  if (o.onroof) { s += char({ who: 'jay', x: 120, y: -282, s: .42, expr: 'worried', armL: .6, ph: .4 }, T) + char({ who: 'lily', x: -60, y: -282, s: .32, expr: 'scared', armR: 1.2 }, T); }
  if (o.climb !== undefined) { const k = o.climb; s += char({ who: 'lily', x: lerp(-60, -60, k), y: lerp(-150, -282, k), s: .32, expr: 'scared', armL: 1.8, armR: 1.8 }, T); }
  return s + '</g>';
}
SC.ext = (S, st, u, T) => {
  const wl = iv(S.wl, u), tilt = iv(S.tilt, u), close = S.cam === 'close';
  const sc = close ? 1.75 : 1.05, cy = close ? 1300 : 1180, carY = cy + 300 * sc * wl * 0 ;
  const surfY = close ? 1020 : 1120, bob = Math.sin(T * 1.7) * 6;
  // car bottom placed so that the waterline sits at fraction wl of the body height
  const yb = surfY + 300 * sc * wl + bob;
  let s = sky(T) + treeline(1060, '#0a0f1e', 4) + shoreLights(1040, T, .8);
  s += `<rect x="0" y="1060" width="1080" height="80" fill="#0b1426"/>`;
  s += waterSurf(surfY, T, .35);
  s += carSide(T, { x: close ? 560 : 520, y: yb, s: sc, tilt, beams: wl < .55, arrows: S.arrows, onroof: S.onroof, climb: S.climb !== undefined ? iv(S.climb, u) : undefined, lit: wl < .8 });
  s += `<g opacity=".86">${waterSurf(surfY, T, .85)}</g>`;
  if (S.splash) { const k = clamp(st / 1.1), R = rnd(17); for (let i = 0; i < 60; i++) { const a = -Math.PI * (.1 + .8 * R()), v = 300 + 700 * R(), x = 540 + 380 * (R() - .5) + Math.cos(a) * v * k, y = surfY + Math.sin(a) * v * k + 900 * k * k; s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(5 + 12 * R())}" fill="#dfe9ff" opacity="${f1((1 - k) * .9)}"/>`; } }
  if (wl > .45 && !S.onroof) { const R = rnd(31); for (let i = 0; i < 12; i++) { const ph = fr(R() + T * .7); s += `<circle cx="${f1(400 + 300 * R())}" cy="${f1(surfY + 200 - ph * 200)}" r="${f1(4 + 8 * R())}" fill="none" stroke="#cfe0ff" stroke-width="3" opacity="${f1(.7 * (1 - ph))}"/>`; } }
  return s;
};
SC.road = (S, st, u, T) => {
  let s = sky(T, .8) + treeline(900, '#0a0f1e', 7);
  s += `<rect x="0" y="900" width="1080" height="1020" fill="#0b1426"/>` + waterSurf(1200, T, .8);
  s += `<path d="M-40 1120 L700 1120 L760 1200 L-40 1200Z" fill="#2a2e3a"/><path d="M-40 1112 L700 1112" stroke="#c9cdd8" stroke-width="5" stroke-dasharray="60 40"/>`;
  const R = rnd(5); for (let i = 0; i < 14; i++) s += `<rect x="${f1(R() * 680)}" y="${f1(1130 + R() * 60)}" width="${f1(30 + R() * 60)}" height="4" fill="#cfe6ff" opacity="${f1(.4 + .4 * Math.abs(Math.sin(T * 4 + i)))}"/>`;
  for (let x = 0; x < 720; x += 90) s += `<rect x="${x}" y="1060" width="12" height="60" fill="#585e6c"/>`;
  s += `<rect x="0" y="1066" width="700" height="12" fill="#7d8494"/>`;
  if (S.empty) {
    const k = ease(u); s += `<circle cx="${f1(-60 + 260 * k)}" cy="1080" r="${f1(90 + 60 * k)}" fill="url(#amberglow)" opacity=".8"/><circle cx="${f1(-20 + 260 * k)}" cy="1086" r="14" fill="#fff6d8"/><circle cx="${f1(-90 + 260 * k)}" cy="1086" r="14" fill="#fff6d8"/>`;
    s += `<rect x="0" y="1210" width="1080" height="710" fill="#000" opacity=".15"/>`;
    return s;
  }
  const k = iv(S.skid, u), x = lerp(120, 760, k), rot = Math.sin(k * 9) * 8 * k + 14 * Math.max(0, k - .75) / .25;
  for (let i = 1; i < 5; i++) s += `<rect x="${f1(x - 380 - i * 90)}" y="${f1(1030 + i * 6)}" width="80" height="5" fill="#cfd8ff" opacity="${f1(.35 - i * .07)}"/>`;
  s += carSide(T, { x, y: 1150, s: .5, tilt: rot, beams: true, heads: true });
  if (k > .3) s += `<path d="M${f1(x - 200)} 1150 q60 -8 120 4" stroke="#e8f2ff" stroke-width="6" fill="none" opacity=".5"/>`;
  return s;
};
function windowView(x0, y0, w, h, wl, T, down = 0) {
  // what you see through a side window: night sky and the rising water outside. wl .25 -> water at the window bottom, .5 -> top
  const wy = y0 + h - clamp((wl - .25) / .25) * h + Math.sin(T * 2) * 6;
  let s = `<clipPath id="wv${x0}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26"/></clipPath><g clip-path="url(#wv${x0})">`;
  s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#0f1a33"/><circle cx="${x0 + w * .7}" cy="${y0 + h * .2}" r="34" fill="#e7ecff" opacity=".8"/>`;
  s += `<rect x="${x0}" y="${f1(wy)}" width="${w}" height="${h + 40}" fill="#0b2a46"/><path d="M${x0} ${f1(wy)} Q${x0 + w / 4} ${f1(wy - 14)} ${x0 + w / 2} ${f1(wy)} T${x0 + w} ${f1(wy)}" stroke="#9fc3ff" stroke-width="5" fill="none" opacity=".8"/>`;
  const R = rnd(13); for (let i = 0; i < 8; i++) { const ph = fr(R() + T * .6); s += `<circle cx="${f1(x0 + R() * w)}" cy="${f1(wy + 30 + (1 - ph) * 200)}" r="${f1(4 + 6 * R())}" fill="none" stroke="#bcd6ff" stroke-width="3" opacity="${f1(.6 * (1 - ph))}"/>`; }
  // glass, sliding down
  const gy = y0 + down * h;
  s += `<rect x="${x0}" y="${f1(gy)}" width="${w}" height="${h}" fill="#a9c4ff" opacity=".12"/><path d="M${x0 + 40} ${f1(gy)} l80 0 l-120 ${h} l-80 0z" fill="#fff" opacity=".08"/><rect x="${x0}" y="${f1(gy)}" width="${w}" height="8" fill="#cfd8ea" opacity="${down > 0 ? .5 : 0}"/>`;
  return s + `</g><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26" fill="none" stroke="#1a1f2c" stroke-width="22"/>`;
}
SC.cab = (S, st, u, T) => {
  const wl = iv(S.wl, u);
  let s = `<rect width="1080" height="1920" fill="#141a28"/><rect x="0" y="0" width="1080" height="420" fill="#0c101b"/>`;
  s += windowView(40, 440, 420, 560, wl, T, S.open || 0);
  s += `<rect x="0" y="1040" width="1080" height="880" fill="#1d2434"/>`;
  s += `<rect width="1080" height="1920" fill="#ffc86a" opacity=".05"/>`;
  s += char({ who: 'jay', long: true, x: 640 + (S.lean ? -40 * Math.sin(T * 9) : 0), y: 1620, s: 2.0, expr: S.expr || 'worried', look: S.look === undefined ? -.8 : S.look, mouth: S.mouth, talk: S.talk, sweat: true, ph: .8, armL: S.lean ? .8 : 0 }, T);
  s += `<path d="M420 1150 L900 1580" stroke="#2b2f3a" stroke-width="54" stroke-linecap="round"/><path d="M420 1150 L900 1580" stroke="#41475a" stroke-width="10" stroke-dasharray="30 20"/>`;
  s += `<ellipse cx="380" cy="1760" rx="300" ry="120" fill="none" stroke="#0c0e14" stroke-width="44"/><rect x="0" y="1800" width="1080" height="140" fill="#0f131d"/>`;
  if (S.phone) s += hand(840, 1460, -18, 1.0, '#2f7480') + `<rect x="770" y="1150" width="150" height="270" rx="22" fill="#0b0d12" transform="rotate(-18 845 1285)"/><rect x="782" y="1166" width="126" height="230" rx="14" fill="#3a6fd8" transform="rotate(-18 845 1285)" filter="url(#glowS)"/>`;
  if (wl > .3) s += `<rect x="0" y="${f1(1900 - (wl - .3) * 600)}" width="1080" height="400" fill="#0b2a46" opacity=".7"/>`;
  return s;
};
SC.back = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#121826"/>`;
  s += windowView(620, 420, 400, 520, .3 + .2 * u, T);
  s += `<rect x="0" y="1000" width="1080" height="920" fill="#1b2232"/><rect x="60" y="1000" width="960" height="140" rx="40" fill="#2a3246"/>`;
  s += `<rect x="250" y="1080" width="580" height="840" rx="60" fill="#3d3a52"/><rect x="250" y="1080" width="90" height="840" fill="#2c2a3c"/><rect x="740" y="1080" width="90" height="840" fill="#2c2a3c"/>`;
  s += char({ who: 'lily', long: true, x: 540, y: 1640, s: 1.7, expr: S.expr || 'scared', look: S.look, mouth: S.mouth, talk: S.talk, armR: S.talk ? .6 + .3 * Math.sin(T * 8) : 0, ph: 2.1 }, T);
  const ub = S.unbuckle ? clamp((st - S.unbuckle[0] * 1) / Math.max(.1, S.unbuckle[1] - S.unbuckle[0]) ) : 0;
  s += `<path d="M330 1230 L${f1(700 + 200 * ub)} ${f1(1620 + 200 * ub)}" stroke="#23262e" stroke-width="46" stroke-linecap="round"/><path d="M330 1230 L${f1(700 + 200 * ub)} ${f1(1620 + 200 * ub)}" stroke="#3c4152" stroke-width="8" stroke-dasharray="26 18"/>`;
  s += `<rect x="${f1(670 + 200 * ub)}" y="${f1(1590 + 200 * ub)}" width="70" height="56" rx="10" fill="#9aa2b2"/>`;
  if (S.unbuckle) s += hand(lerp(1000, 760, ease(st / .4)), lerp(1900, 1700, ease(st / .4)), -30, .8, '#2f7480');
  const fl = iv(S.floor, u);
  if (fl) s += `<rect x="0" y="${f1(1920 - fl * 900)}" width="1080" height="900" fill="#0b2a46" opacity=".75"/><path d="M0 ${f1(1920 - fl * 900)} ${Array.from({ length: 12 }, (_, i) => `Q${i * 90 + 45} ${f1(1912 - fl * 900 + 8 * Math.sin(T * 3 + i))} ${i * 90 + 90} ${f1(1920 - fl * 900)}`).join(' ')}" stroke="#9fc3ff" stroke-width="5" fill="none" opacity=".7"/>`;
  return s;
};
SC.belt = (S, st, u, T) => {
  const c = S.click ? clamp((st - S.click[0]) / (S.click[1] - S.click[0])) : 0;
  let s = `<rect width="1080" height="1920" fill="#171d2b"/><rect width="1080" height="1920" fill="url(#coldglow)" opacity=".12"/>`;
  s += `<rect x="380" y="900" width="320" height="230" rx="40" fill="#1f2230" filter="url(#shad)"/><rect x="420" y="940" width="240" height="70" rx="14" fill="#c3162b"/><text x="540" y="992" text-anchor="middle" font-family="BB" font-size="54" fill="#fff" letter-spacing="3">PRESS</text>`;
  s += `<rect x="440" y="1130" width="200" height="700" fill="#2b2f3a"/>`;
  const ty = -260 * ease(c * 1.4 - .3);
  s += `<g transform="translate(${f1(-200 * ease(c * 1.4 - .3))},${f1(ty)})"><rect x="470" y="700" width="140" height="230" rx="18" fill="#c3c9d6"/><rect x="505" y="760" width="70" height="60" rx="10" fill="#7e8698"/><rect x="430" y="100" width="220" height="620" fill="#2b2f3a"/><rect x="430" y="100" width="220" height="620" fill="none" stroke="#41475a" stroke-width="8" stroke-dasharray="40 24"/></g>`;
  s += hand(lerp(760, 600, ease(st / .3)), lerp(1500, 1080, ease(st / .3)) + (c > 0 && c < .4 ? 16 : 0), -10, .95, '#2f7480', 1);
  if (c > .2) s += `<text x="540" y="1420" text-anchor="middle" font-family="BB" font-size="120" fill="#40dcc8" opacity="${f1(clamp((c - .2) * 4))}" filter="url(#glowS)">CLICK</text>`;
  return s;
};
SC.door = (S, st, u, T) => {
  const p = iv(S.push2, u);
  let s = `<rect width="1080" height="1920" fill="#161c2a"/>`;
  s += windowView(60, 260, 960, 420, .42, T);
  s += `<rect x="20" y="700" width="1040" height="1220" rx="40" fill="#2a3040"/><rect x="80" y="820" width="920" height="120" rx="30" fill="#383f52"/><rect x="130" y="1080" width="300" height="80" rx="30" fill="#1b1f2a"/><rect x="160" y="1100" width="200" height="40" rx="18" fill="#9aa2b2"/>`;
  s += `<rect x="560" y="1250" width="380" height="300" rx="30" fill="#232836"/><circle cx="750" cy="1400" r="80" fill="#1a1e28"/>`;
  s += hand(lerp(560, 520, p) + Math.sin(T * 40) * 4 * p, lerp(1700, 1200, ease(st / .35)), 0, 1.15, '#2f7480');
  if (S.arrows) for (let i = 0; i < 4; i++) { const y = 900 + i * 220, k = fr(T * 1.5 + i * .25); s += `<g transform="translate(${f1(-120 + 160 * k)},${y})" opacity="${f1(.9 * (1 - k * .5))}"><path d="M0 -40 L90 0 L0 40 L0 18 L-100 18 L-100 -18 L0 -18Z" fill="#ff4058" filter="url(#glowS)"/></g>`; }
  if (S.no) { const k = back((st - S.no) / .3); if (st > S.no) s += `<g transform="translate(540,1150) scale(${f1(Math.max(.01, k))})"><circle r="230" fill="none" stroke="#ff4058" stroke-width="40" filter="url(#glowS)"/><path d="M-160 160 L160 -160" stroke="#ff4058" stroke-width="40"/></g>`; }
  return s;
};
SC.win = (S, st, u, T) => {
  const d = iv(S.down, u), wl = iv(S.wl, u);
  let s = `<rect width="1080" height="1920" fill="#141a28"/>`;
  s += windowView(80, 360, 920, 980, wl, T, d);
  s += `<rect x="0" y="1400" width="1080" height="520" fill="#2a3040"/><rect x="200" y="1470" width="300" height="90" rx="20" fill="#1b1f2a"/><rect x="230" y="1490" width="110" height="50" rx="12" fill="#9aa2b2"/><rect x="360" y="1490" width="110" height="50" rx="12" fill="#5c6474"/>`;
  if (S.down !== undefined && !S.lily) s += hand(330, lerp(1800, 1620, ease(st / .3)), 0, .7, '#2f7480', 1);
  if (S.lily) { const k = iv(S.lily, u); s += char({ who: 'lily', x: lerp(560, 600, k), y: lerp(1500, 700, k), s: .9, expr: 'scared', armL: 2, armR: 2, back: true }, T) + hand(lerp(560, 600, k), lerp(1900, 1250, k), 0, 1.1, '#2f7480'); }
  return s;
};
SC.phone = (S, st, u, T) => {
  const k = iv(S.dial, u);
  let s = `<g filter="url(#b8)">${SC.cab({ wl: .34, expr: 'worried' }, st, u, T)}</g><rect width="1080" height="1920" fill="#05070d" opacity=".35"/>`;
  s += hand(560, 1500, 0, 1.4, '#2f7480');
  s += `<rect x="330" y="540" width="460" height="880" rx="56" fill="#0b0d12" filter="url(#shad)"/><rect x="352" y="570" width="416" height="820" rx="40" fill="#17233f"/>`;
  const num = '911'.slice(0, Math.max(0, Math.min(3, Math.floor(k * 3.99))));
  s += `<text x="560" y="760" text-anchor="middle" font-family="BB" font-size="170" fill="#fff" letter-spacing="10">${num || '&#160;'}</text>`;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += `<circle cx="${450 + c * 110}" cy="${900 + r * 120}" r="44" fill="#26355a"/><text x="${450 + c * 110}" y="${918 + r * 120}" text-anchor="middle" font-family="IB" font-weight="700" font-size="44" fill="#dfe6ff">${r * 3 + c + 1}</text>`;
  s += `<circle cx="560" cy="1290" r="52" fill="#2bd46a"/>`;
  if (S.no) { const kk = back((st - S.no) / .3); if (st > S.no) s += `<g transform="translate(560,980) scale(${f1(Math.max(.01, kk))})"><circle r="260" fill="none" stroke="#ff4058" stroke-width="44" filter="url(#glowS)"/><path d="M-180 180 L180 -180" stroke="#ff4058" stroke-width="44"/></g>`; }
  return s;
};
SC.roof = (S, st, u, T) => {
  const sk = iv(S.sink, u), jy = S.jay === undefined ? 1 : iv(S.jay, u), bob = Math.sin(T * 1.6) * 5;
  let s = sky(T) + treeline(860, '#0a0f1e', 11) + shoreLights(840, T, 1);
  s += `<rect x="0" y="860" width="1080" height="200" fill="#0b1426"/>` + waterSurf(1180, T, .4);
  const ry = 1150 + sk * 260 + bob;
  s += `<path d="M120 ${f1(ry)} Q140 ${f1(ry - 60)} 260 ${f1(ry - 70)} L820 ${f1(ry - 70)} Q940 ${f1(ry - 60)} 960 ${f1(ry)} Z" fill="#7a1d2a" stroke="#2a0a10" stroke-width="10"/><rect x="100" y="${f1(ry)}" width="880" height="300" fill="#5a1520"/>`;
  s += char({ who: 'lily', x: 380, y: ry - 66, s: .95, expr: 'scared', armR: .4, ph: .3 }, T);
  s += char({ who: 'jay', x: lerp(980, 700, jy), y: lerp(ry + 200, ry - 66, jy), s: 1.2, expr: 'worried', look: -.7, armL: .9, ph: 1 }, T);
  s += `<g opacity=".88">${waterSurf(1180, T, .9)}</g>`;
  return s;
};
SC.swim = (S, st, u, T) => {
  const close = S.close, sy = close ? 1230 : 1150;
  let s = sky(T) + treeline(S.shore ? 960 : 880, '#0a0f1e', 12) + shoreLights(S.shore ? 950 : 870, T, S.shore ? 1.4 : .8);
  s += `<rect x="0" y="${S.shore ? 960 : 880}" width="1080" height="400" fill="#0b1426"/>` + waterSurf(sy - 40, T, .4);
  const b1 = Math.sin(T * 1.9) * 12, b2 = Math.sin(T * 1.9 + 1.2) * 12, sc = close ? 1.9 : 1.0, x0 = close ? 560 : 540;
  s += char({ who: 'jay', x: x0 + 150 * sc, y: sy + 300 * sc + b1, s: sc, expr: S.expr || 'worried', look: S.look || -.5, ph: 1 }, T);
  s += char({ who: 'lily', x: x0 - 130 * sc, y: sy + 230 * sc + b2, s: sc * .8, expr: S.expr === 'sad' ? 'sad' : 'scared', ph: 2, armR: 1.3 }, T);
  s += `<g opacity=".92">${waterSurf(sy, T, .95)}</g>`;
  const R = rnd(41); for (let i = 0; i < 6; i++) s += `<ellipse cx="${f1(x0 + (R() - .5) * 700 * sc)}" cy="${f1(sy + 6)}" rx="${f1(40 + 50 * Math.abs(Math.sin(T * 2 + i)))}" ry="8" fill="none" stroke="#cfe0ff" stroke-width="3" opacity=".5"/>`;
  s += `<rect width="1080" height="1920" fill="#6aa8ff" opacity=".05"/>`;
  return s;
};
const under = (S, st, u, T) => SC[S.under.k](S.under, st, u, T);
SC.rule = (S, st, u, T) => {
  const k = back(st / .32), y = 820;
  return `<g filter="url(#b16)">${under(S, st, u, T)}</g><rect width="1080" height="1920" fill="#05070d" opacity=".45"/>
<g transform="translate(540,${y}) scale(${f1(.6 + .4 * k)})" opacity="${clamp(st / .12)}" filter="url(#shad)"><rect x="-420" y="-90" width="840" height="180" rx="10" fill="#f4f1ea"/><rect x="-420" y="80" width="840" height="12" fill="#d8283a"/>
<rect x="-150" y="-122" width="300" height="52" rx="6" fill="#d8283a"/><text x="0" y="-84" text-anchor="middle" font-family="IB" font-weight="700" font-size="28" fill="#fff" letter-spacing="4">SURVIVAL RULE #${S.n}</text>
<text x="0" y="40" text-anchor="middle" font-family="BB" font-size="${S.fs || 112}" fill="#15161c" letter-spacing="1">${S.text}</text></g>`;
};
SC.big = (S, st, u, T) => {
  const k = back((st - .05) / .4);
  return `<g filter="url(#b8)">${under(S, st, u, T)}</g><rect width="1080" height="1920" fill="#05070d" opacity=".35"/>
${S.label ? `<text x="540" y="560" text-anchor="middle" font-family="IB" font-weight="700" font-size="34" fill="#e9edf5" letter-spacing="5" opacity="${clamp(st / .2)}">${S.label}</text>` : ''}
<g transform="translate(540,${S.y || 760}) scale(${f1(Math.max(.01, k))})"><text x="0" y="0" text-anchor="middle" font-family="BB" font-size="${S.fs || 300}" fill="${S.col || '#ffc43c'}" stroke="#120c02" stroke-width="10" paint-order="stroke" filter="url(#glowS)" letter-spacing="2">${S.text}</text></g>`;
};
