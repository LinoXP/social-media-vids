const SC = {};
// ---------------- house-fire scenes ----------------
CH.lily = { skin: '#f3c7a5', skinD: '#dca886', top: '#d9577e', topD: '#a83c5e', hair: '#5a3420', pig: true };
const iv = (v, u) => Array.isArray(v) ? lerp(v[0], v[1], eio(u)) : (v === undefined ? 0 : v);

function flames(x, y, w, h, T, seed = 1, op = 1) {
  const R = rnd(seed); let s = `<g opacity="${op}" filter="url(#glowS)">`;
  const n = Math.max(3, Math.round(w / 60));
  for (const [col, k] of [['#e0311a', 1], ['#ff8a24', .72], ['#ffd65a', .42]]) {
    for (let i = 0; i < n; i++) {
      const cx = x + (i + .5) * w / n + (R() - .5) * 20, hh = h * k * (.6 + .4 * R()) * (1 + .18 * Math.sin(T * (6 + R() * 4) + i * 2)), ww = w / n * (.9 + .5 * R()) * k + 20;
      const sway = Math.sin(T * 5 + i * 1.7 + k) * ww * .35;
      s += `<path d="M${f1(cx - ww / 2)} ${y} Q${f1(cx - ww / 2)} ${f1(y - hh * .5)} ${f1(cx + sway)} ${f1(y - hh)} Q${f1(cx + ww / 2)} ${f1(y - hh * .5)} ${f1(cx + ww / 2)} ${y}Z" fill="${col}"/>`;
    }
  }
  return s + '</g>';
}
function smoke(frac, T, x0 = 0, w = 1080, y0 = 0, H = 1920, col = '#3a3438', op = .88) {
  if (frac <= 0) return '';
  const yb = y0 + frac * H, R = rnd(3);
  let p = `M${x0} ${y0} L${x0 + w} ${y0} L${x0 + w} ${f1(yb)}`;
  for (let i = 12; i >= 0; i--) { const x = x0 + i * w / 12; p += ` Q${f1(x + w / 24)} ${f1(yb + 26 * Math.sin(T * 1.3 + i))} ${f1(x)} ${f1(yb + 10 * Math.cos(T + i * 2))}`; }
  let s = `<path d="${p}Z" fill="${col}" opacity="${op}"/>`;
  for (let i = 0; i < 14; i++) { const cx = x0 + fr(R() + T * (.02 + .02 * R())) * w, cy = y0 + R() * frac * H; s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(50 + 90 * R())}" fill="#56505a" opacity="${f1(.25 + .2 * R())}" filter="url(#b16)"/>`; }
  return s;
}
function nightBg(T) {
  let s = `<linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060a18"/><stop offset="1" stop-color="#1d2244"/></linearGradient><rect width="1080" height="1920" fill="url(#nsky)"/>`;
  const R = rnd(21); for (let i = 0; i < 50; i++) s += `<circle cx="${f1(R() * 1080)}" cy="${f1(R() * 700)}" r="${f1(1 + R() * 2)}" fill="#dfe6ff" opacity="${f1(.3 + .5 * Math.abs(Math.sin(T * 2 + i)))}"/>`;
  return s;
}
function redPulse(T, k = .12) { return `<rect width="1080" height="1920" fill="#ff2030" opacity="${f1(k * (Math.sin(T * 7) > 0 ? 1 : .25))}"/>`; }
SC.bed = (S, st, u, T) => {
  const sm = iv(S.smoke, u), wk = S.wake === undefined ? 1 : iv(S.wake, u);
  let s = `<rect width="1080" height="1920" fill="#1a1420"/><rect x="0" y="1380" width="1080" height="540" fill="#120d16"/>`;
  s += `<rect x="70" y="520" width="300" height="420" rx="12" fill="#0e1430"/><rect x="70" y="520" width="300" height="420" rx="12" fill="none" stroke="#2b2230" stroke-width="18"/><path d="M220 520 L220 940 M70 730 L370 730" stroke="#2b2230" stroke-width="12"/>`;
  s += `<rect x="820" y="1000" width="160" height="180" rx="14" fill="#2a1f2a"/><rect x="845" y="1030" width="110" height="40" rx="8" fill="#ff3a3a" opacity=".85" filter="url(#glowS)"/><text x="900" y="1062" text-anchor="middle" font-family="BB" font-size="34" fill="#200">3:02</text>`;
  s += char({ who: 'jay', long: true, x: 520, y: lerp(1900, 1640, ease(wk)), s: 1.9, expr: S.expr || 'scared', look: S.look === undefined ? -.3 : S.look, mouth: S.mouth, talk: S.talk, sweat: true, ph: .6, armL: S.talk ? .9 : 0 }, T);
  s += `<path d="M40 1520 Q540 1440 1040 1520 L1040 1920 L40 1920Z" fill="#3d4c7a"/><path d="M40 1520 Q540 1440 1040 1520" stroke="#2c375a" stroke-width="14" fill="none"/>`;
  s += smoke(sm * .62, T);
  s += `<circle cx="540" cy="90" r="26" fill="#f2f2f2"/><circle cx="540" cy="90" r="9" fill="#ff2a3a" opacity="${Math.sin(T * 7) > 0 ? 1 : .2}" filter="url(#glowS)"/>`;
  return s + redPulse(T, .1);
};
SC.alarm = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#d9d4cc"/><rect width="1080" height="1920" fill="#120c10" opacity=".55"/>`;
  s += `<circle cx="540" cy="820" r="300" fill="#f4f1ea" filter="url(#shad)"/><circle cx="540" cy="820" r="230" fill="none" stroke="#d6d1c6" stroke-width="10"/>`;
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; s += `<rect x="${f1(540 + Math.cos(a) * 160 - 30)}" y="${f1(820 + Math.sin(a) * 160 - 6)}" width="60" height="12" rx="6" fill="#bfb9ad" transform="rotate(${f1(a * 57.3)} ${f1(540 + Math.cos(a) * 160)} ${f1(820 + Math.sin(a) * 160)})"/>`; }
  const on = Math.sin(T * 7) > 0;
  s += `<circle cx="540" cy="820" r="40" fill="${on ? '#ff2a3a' : '#6a1018'}" ${on ? 'filter="url(#glowS)"' : ''}/>`;
  for (let k = 0; k < 3; k++) { const ph = fr(T * 1.6 + k / 3); s += `<circle cx="540" cy="820" r="${f1(320 + ph * 380)}" fill="none" stroke="#ff4058" stroke-width="${f1(14 * (1 - ph))}" opacity="${f1(1 - ph)}"/>`; }
  s += smoke(.25 + .05 * Math.sin(T), T, 0, 1080, 1100, 820, '#2c2730', .7);
  return s + redPulse(T, .12);
};
SC.house = (S, st, u, T) => {
  const sm = iv(S.smoke, u);
  let s = nightBg(T) + `<rect x="0" y="1560" width="1080" height="360" fill="#0b0f18"/>`;
  // house body 900 wide; floors: upstairs y 700..1100, downstairs 1100..1560
  s += `<path d="M90 700 L540 360 L990 700Z" fill="#2a1d24" stroke="#120a0e" stroke-width="12"/>`;
  s += `<rect x="90" y="700" width="900" height="860" fill="#3a2a30" stroke="#120a0e" stroke-width="12"/>`;
  const rooms = [[110, 'jay'], [400, 'hall'], [690, 'lily']];
  for (const [x, w] of rooms) {
    const wd = 280;
    s += `<rect x="${x}" y="720" width="${wd}" height="360" fill="${w === 'hall' ? '#3a1a10' : w === 'lily' ? '#1c2440' : '#2a2030'}"/>`;
    if (w === 'jay') s += char({ who: 'jay', x: x + 140, y: 1080, s: .62, expr: 'scared', ph: .2 }, T) + smoke(sm * .8, T, x, wd, 720, 360);
    if (w === 'hall') { if (S.fireHall) s += flames(x, 1080, wd, 260, T, 5); s += smoke(Math.min(1, sm * 1.1), T, x, wd, 720, 360, '#2a2428'); }
    if (w === 'lily') s += char({ who: 'lily', x: x + 150, y: 1080, s: .5, expr: 'scared', ph: 1.4 }, T) + smoke(.08, T, x, wd, 720, 360);
  }
  // doors (closed) between rooms
  s += `<rect x="388" y="860" width="16" height="220" fill="#8a5a36"/><rect x="676" y="860" width="16" height="220" fill="#8a5a36"/>`;
  s += `<rect x="90" y="1095" width="900" height="16" fill="#120a0e"/>`;
  // downstairs: fire glow behind windows
  for (const x of [170, 450, 730]) { s += `<rect x="${x}" y="1220" width="180" height="200" fill="#ff7a22" opacity="${f1(.7 + .2 * Math.sin(T * 6 + x))}" filter="url(#glowS)"/>` + flames(x, 1420, 180, 160, T, x); }
  s += `<rect x="90" y="1160" width="900" height="400" fill="none" stroke="#120a0e" stroke-width="12"/>`;
  if (S.focus) { const xs = S.focus === 'both' ? [250, 830] : [830]; for (const x of xs) s += `<circle cx="${x}" cy="960" r="${f1(150 + 10 * Math.sin(T * 5))}" fill="none" stroke="#ffc43c" stroke-width="10" stroke-dasharray="26 16" filter="url(#glowS)"/>`; }
  s += `<path d="M540 360 L540 120" stroke="#2a2428" stroke-width="0"/>` + smoke(.16 + sm * .1, T, 200, 700, 80, 1200, '#2a262c', .55);
  return s;
};
SC.lroom = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#161d36"/><rect x="0" y="1420" width="1080" height="500" fill="#0f1428"/>`;
  s += `<rect x="760" y="560" width="260" height="860" fill="#6e4a30" stroke="#2a1a10" stroke-width="12"/><circle cx="800" cy="1000" r="18" fill="#c9a35a"/>`;
  s += `<rect x="760" y="1412" width="260" height="10" fill="#ff8a24" opacity="${f1(.7 + .3 * Math.sin(T * 9))}" filter="url(#glowS)"/>`;
  s += `<rect x="90" y="520" width="240" height="300" rx="10" fill="#0e1430"/><circle cx="260" cy="590" r="30" fill="#e7ecff" opacity=".8"/>`;
  s += char({ who: 'lily', long: true, x: 420, y: 1700, s: 1.7, expr: S.expr || 'scared', look: .7, mouth: S.mouth, talk: S.talk, armR: S.talk ? .8 : .2, ph: 2 }, T);
  s += `<path d="M40 1560 Q420 1500 800 1560 L800 1920 L40 1920Z" fill="#d9577e" opacity=".55"/>`;
  if (S.therm) s += `<g transform="translate(880,420)"><rect x="-110" y="-46" width="220" height="92" rx="46" fill="#081a1a" stroke="#40dcc8" stroke-width="4"/><text x="0" y="22" text-anchor="middle" font-family="BB" font-size="64" fill="#40dcc8">&lt;100°F</text></g>`;
  return s;
};
SC.crawl = (S, st, u, T) => {
  const sm = iv(S.smoke, u), cl = S.close;
  let s = `<rect width="1080" height="1920" fill="#1a1420"/><rect x="0" y="1640" width="1080" height="280" fill="#2a1d1a"/>`;
  for (let x = 0; x < 1080; x += 120) s += `<rect x="${x}" y="1640" width="4" height="280" fill="#1a110e"/>`;
  s += `<rect x="760" y="700" width="260" height="940" fill="#6e4a30" stroke="#2a1a10" stroke-width="12"/>`;
  const sc = cl ? 2.0 : 1.25, cx = (cl ? 520 : 470) + Math.sin(T * 3) * 14;
  s += `<g transform="translate(${f1(cx)},${cl ? 2050 : 1920}) rotate(-8)">${char({ who: 'jay', x: 0, y: 0, s: sc, expr: 'worried', look: .8, ph: .7, armL: 1.3, armR: 1.1 }, T)}</g>`;
  s += smoke(sm, T);
  if (S.labels) {
    s += `<g opacity="${f1(clamp(st / .3))}"><rect x="300" y="380" width="480" height="76" rx="38" fill="#120a0e" stroke="#ff4058" stroke-width="4"/><text x="540" y="434" text-anchor="middle" font-family="BB" font-size="54" fill="#ff4058" letter-spacing="2">SMOKE + GASES</text>`;
    s += `<rect x="300" y="1700" width="480" height="76" rx="38" fill="#071a18" stroke="#40dcc8" stroke-width="4"/><text x="540" y="1754" text-anchor="middle" font-family="BB" font-size="54" fill="#40dcc8" letter-spacing="2">CLEANER AIR</text></g>`;
  }
  return s;
};
SC.door = (S, st, u, T) => {
  const h = iv(S.heat, u);
  let s = `<rect width="1080" height="1920" fill="#2a1d1a"/><rect x="140" y="160" width="800" height="1760" fill="#7a5236" stroke="#2a1a10" stroke-width="16"/>`;
  s += `<rect x="220" y="260" width="640" height="560" rx="10" fill="none" stroke="#5e3e28" stroke-width="12"/><rect x="220" y="900" width="640" height="880" rx="10" fill="none" stroke="#5e3e28" stroke-width="12"/>`;
  s += `<circle cx="780" cy="1050" r="40" fill="#c9a35a"/>`;
  s += `<radialGradient id="heatg" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#ff5a1a" stop-opacity="${f1(h * .55)}"/><stop offset="1" stop-color="#ff2a10" stop-opacity="${f1(h * .2)}"/></radialGradient><rect x="140" y="160" width="800" height="1760" fill="url(#heatg)"/>`;
  if (h > .3) for (let i = 0; i < 7; i++) { const y = 1700 - fr(T * .7 + i / 7) * 1400; s += `<path d="M${200 + i * 100} ${f1(y)} q20 -40 0 -80 q-20 -40 0 -80" stroke="#ffb070" stroke-width="5" fill="none" opacity="${f1(.35 * h)}"/>`; }
  if (h > .5) s += `<rect x="140" y="150" width="800" height="16" fill="#ff8a24" filter="url(#glowS)" opacity="${f1(h)}"/>` + smoke(.07 * h, T, 140, 800, 160, 1760, '#2a2428', .8);
  if (S.touch !== undefined) { const k = iv(S.touch, u); s += hand(lerp(560, 540, k), lerp(2100, 1150, ease(k)), 0, 1.5, '#2f7480'); }
  if (S.palm) s += `<g transform="translate(540,1500)"><rect x="-300" y="-60" width="270" height="110" rx="55" fill="#071a18" stroke="#40dcc8" stroke-width="5"/><text x="-165" y="18" text-anchor="middle" font-family="BB" font-size="56" fill="#40dcc8">BACK ✓</text><rect x="30" y="-60" width="270" height="110" rx="55" fill="#1a070a" stroke="#ff4058" stroke-width="5"/><text x="165" y="18" text-anchor="middle" font-family="BB" font-size="56" fill="#ff4058">PALM ✗</text></g>`;
  return s + (h > .8 ? redPulse(T, .08) : '');
};
SC.hall = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#2a0e08"/>`;
  s += `<path d="M0 0 L380 620 L700 620 L1080 0Z" fill="#3a1610"/><path d="M0 1920 L380 1300 L700 1300 L1080 1920Z" fill="#24100a"/><rect x="380" y="620" width="320" height="680" fill="#ff6a1a" filter="url(#glowS)"/>`;
  s += flames(380, 1300, 320, 600, T, 7) + flames(0, 1920, 400, 900, T, 8) + flames(680, 1920, 400, 1000, T, 9);
  s += smoke(.32, T, 0, 1080, 0, 1920, '#1e1618', .85);
  s += `<rect width="1080" height="1920" fill="#ff6a1a" opacity="${f1(.06 + .05 * Math.sin(T * 9))}"/>`;
  return s;
};
SC.towel = (S, st, u, T) => {
  const k = iv(S.k2, u);
  let s = `<rect width="1080" height="1920" fill="#1a1420"/><rect x="0" y="0" width="1080" height="1300" fill="#7a5236" stroke="#2a1a10" stroke-width="16"/><rect x="0" y="1300" width="1080" height="34" fill="#140c0a"/><rect x="0" y="1334" width="1080" height="586" fill="#2a1d1a"/>`;
  s += `<rect x="0" y="1300" width="1080" height="30" fill="#ff7a22" opacity="${f1((1 - k) * (.6 + .3 * Math.sin(T * 9)))}" filter="url(#glowS)"/>`;
  for (let i = 0; i < 6; i++) { const ph = fr(T * .8 + i / 6); s += `<circle cx="${f1(100 + i * 170 + 40 * Math.sin(T + i))}" cy="${f1(1330 - ph * 500)}" r="${f1(40 + ph * 80)}" fill="#4a4448" opacity="${f1((1 - ph) * .7 * (1 - k))}" filter="url(#b16)"/>`; }
  const tx = lerp(1300, 0, ease(k));
  s += `<rect x="${f1(tx)}" y="1290" width="1100" height="110" rx="40" fill="#e9e4f2"/><path d="M${f1(tx + 40)} 1320 L${f1(tx + 1080)} 1320 M${f1(tx + 40)} 1370 L${f1(tx + 1080)} 1370" stroke="#c9c2d6" stroke-width="8"/>`;
  s += hand(tx + 120, 1480, -80, 1.2, '#2f7480') + hand(tx + 520, 1500, -90, 1.2, '#2f7480');
  return s;
};
SC.window = (S, st, u, T) => {
  const wide = S.wide, sir = iv(S.sirens, u);
  let s = nightBg(T);
  const sc = wide ? .6 : 1, ox = wide ? 220 : 0, oy = wide ? 520 : 0;
  s += `<g transform="translate(${ox},${oy}) scale(${sc})"><rect x="0" y="300" width="1080" height="1700" fill="#3a2a30"/>`;
  for (let y = 300; y < 2000; y += 60) s += `<path d="M0 ${y} L1080 ${y}" stroke="#2a1d22" stroke-width="5"/>`;
  s += `<rect x="240" y="640" width="600" height="700" fill="#1a1012"/>` + smoke(.3, T, 240, 600, 640, 700, '#3a3438', .9);
  s += char({ who: 'jay', x: 540, y: 1460, s: 1.5, expr: 'worried', look: -.6, armR: 2.4 + .3 * Math.sin(T * 7), ph: .4 }, T);
  const cx = 760 + 40 * Math.sin(T * 7), cy = 640;
  if (S.wave) s += `<path d="M${f1(cx)} ${cy} q80 ${f1(-30 + 30 * Math.sin(T * 9))} 170 ${f1(10 * Math.sin(T * 9))} l-10 150 q-80 ${f1(20 * Math.sin(T * 9 + 1))} -170 -10Z" fill="#f4f1ea"/>`;
  s += `<rect x="220" y="1320" width="640" height="40" fill="#2a1d22"/><rect x="230" y="630" width="620" height="720" fill="none" stroke="#1a1012" stroke-width="22"/>`;
  for (let i = 0; i < 4; i++) { const ph = fr(T * .5 + i / 4); s += `<circle cx="${f1(400 + 300 * Math.sin(i * 2.1))}" cy="${f1(620 - ph * 500)}" r="${f1(60 + ph * 120)}" fill="#3a3438" opacity="${f1(.7 * (1 - ph))}" filter="url(#b16)"/>`; }
  s += `</g>`;
  if (sir > 0) { const on = Math.sin(T * 10) > 0; s += `<circle cx="80" cy="1800" r="${f1(220 * sir + 40)}" fill="${on ? '#ff2a3a' : '#2a5aff'}" opacity="${f1(.35 + .4 * sir)}" filter="url(#b16)"/><circle cx="180" cy="1820" r="${f1(160 * sir + 30)}" fill="${on ? '#2a5aff' : '#ff2a3a'}" opacity="${f1(.3 + .4 * sir)}" filter="url(#b16)"/>`; }
  return s;
};
SC.phone = (S, st, u, T) => {
  const k = iv(S.dial, u);
  let s = `<g filter="url(#b8)">${SC.bed({ smoke: .7, wake: 1, expr: 'worried' }, st, u, T)}</g><rect width="1080" height="1920" fill="#05070d" opacity=".35"/>`;
  s += hand(560, 1500, 0, 1.4, '#2f7480');
  s += `<rect x="330" y="540" width="460" height="880" rx="56" fill="#0b0d12" filter="url(#shad)"/><rect x="352" y="570" width="416" height="820" rx="40" fill="#17233f"/>`;
  const num = '911'.slice(0, Math.max(0, Math.min(3, Math.floor(k * 3.99))));
  s += `<text x="560" y="760" text-anchor="middle" font-family="BB" font-size="170" fill="#fff" letter-spacing="10">${num || '&#160;'}</text>`;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += `<circle cx="${450 + c * 110}" cy="${900 + r * 120}" r="44" fill="#26355a"/><text x="${450 + c * 110}" y="${918 + r * 120}" text-anchor="middle" font-family="IB" font-weight="700" font-size="44" fill="#dfe6ff">${r * 3 + c + 1}</text>`;
  s += `<circle cx="560" cy="1290" r="52" fill="#2bd46a"/>`;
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
${S.label ? `<text x="540" y="455" text-anchor="middle" font-family="IB" font-weight="700" font-size="34" fill="#e9edf5" letter-spacing="5" opacity="${clamp(st / .2)}">${S.label}</text>` : ''}
<g transform="translate(540,${S.y || 760}) scale(${f1(Math.max(.01, k))})"><text x="0" y="0" text-anchor="middle" font-family="BB" font-size="${S.fs || 300}" fill="${S.col || '#ffc43c'}" stroke="#120c02" stroke-width="10" paint-order="stroke" filter="url(#glowS)" letter-spacing="2">${S.text}</text></g>`;
};
