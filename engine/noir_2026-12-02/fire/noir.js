// "Noir" 2D vector renderer: every frame is a pure function of time. Scenes are SVG strings with depth blur + glow.
const TL = await (await fetch('timeline.json')).json();
const $ = id => document.getElementById(id);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = x => 1 - (1 - clamp(x)) ** 3, eio = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2; };
const back = x => { x = clamp(x); const c = 1.7; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };
const lerp = (a, b, k) => a + (b - a) * k, fr = x => x - Math.floor(x);
const rnd = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const f1 = n => n.toFixed(1);
const pts = a => a.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ');
const poly = (a, fill, x = '') => `<polygon points="${pts(a)}" fill="${fill}" ${x}/>`;

const DEFS = `<defs>
<filter id="b3" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="b8" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="b16" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16"/></filter>
<filter id="b30" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="30"/></filter>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="glowS" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="shad" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#000" flood-opacity=".55"/></filter>
<radialGradient id="redglow"><stop offset="0" stop-color="#ff3b4e" stop-opacity=".95"/><stop offset=".55" stop-color="#b3112a" stop-opacity=".55"/><stop offset="1" stop-color="#3a0610" stop-opacity="0"/></radialGradient>
<radialGradient id="amberglow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb030" stop-opacity="0"/></radialGradient>
<radialGradient id="coldglow"><stop offset="0" stop-color="#dfe9ff" stop-opacity=".55"/><stop offset="1" stop-color="#8fa8ff" stop-opacity="0"/></radialGradient>
<linearGradient id="steel" x1="0" x2="1"><stop offset="0" stop-color="#4a5468"/><stop offset=".45" stop-color="#6a7488"/><stop offset="1" stop-color="#394254"/></linearGradient>
<linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1122"/><stop offset="1" stop-color="#151d33"/></linearGradient>
<linearGradient id="bgDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1f45"/><stop offset=".6" stop-color="#6a3a5a"/><stop offset="1" stop-color="#e08a5a"/></linearGradient>
<pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke="#1d2842" stroke-width="2"/></pattern>
</defs>`;

// ---------------- characters ----------------
const CH = {
  jay: { skin: '#f1c09a', skinD: '#dba27b', top: '#2f7480', topD: '#225a63', hat: '#e3a62a', hatD: '#b98318' },
  rosa: { skin: '#c88d65', skinD: '#ad7350', top: '#8a3344', topD: '#64222f', hair: '#1c1513', bun: true },
  pax: { skin: '#9a8f86', skinD: '#7b726b', top: '#3a4562', topD: '#2b344c', hair: '#202634' },
};
function face(o, T) {
  const L = (o.look || 0) * 12, ex = o.expr || 'neutral';
  const blink = o.blink === false ? false : fr((T + (o.ph || 0)) / 3.4) < .04;
  let s = '';
  // brows
  const br = { worried: [[-70, -378, -26, -396], [26, -396, 70, -378]], neutral: [[-66, -388, -24, -390], [24, -390, 66, -388]], shock: [[-68, -410, -24, -418], [24, -418, 68, -410]], angry: [[-68, -398, -24, -382], [24, -382, 68, -398]], sad: [[-70, -376, -26, -394], [26, -394, 70, -376]] }[ex === 'scared' ? 'worried' : ex] || [[-66, -388, -24, -390], [24, -390, 66, -388]];
  for (const b of br) s += `<path d="M${b[0]} ${b[1]} L${b[2]} ${b[3]}" stroke="#2a1d18" stroke-width="10" stroke-linecap="round"/>`;
  // eyes
  for (const x of [-44, 44]) {
    if (blink) s += `<path d="M${x - 15} -334 q15 6 30 0" stroke="#1b1a22" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    else if (ex === 'shock' || ex === 'scared') s += `<circle cx="${x}" cy="-334" r="31" fill="#fff"/><circle cx="${x + L}" cy="-332" r="16" fill="#1b1a22"/><circle cx="${x + L + 5}" cy="-338" r="5" fill="#fff"/>`;
    else s += `<ellipse cx="${x + L}" cy="-334" rx="16" ry="20" fill="#1b1a22"/><circle cx="${x + L + 5}" cy="-341" r="5.5" fill="#fff"/>`;
  }
  s += `<ellipse cx="-74" cy="-296" rx="22" ry="12" fill="#ff7f86" opacity=".38"/><ellipse cx="74" cy="-296" rx="22" ry="12" fill="#ff7f86" opacity=".38"/>`;
  // mouth
  const m = o.mouth || { worried: 'wavy', scared: 'open', shock: 'open', sad: 'frown', angry: 'line', neutral: 'line', calm: 'smile' }[ex];
  if (m === 'wavy') s += `<path d="M-26 -278 q6.5 -9 13 0 t13 0 t13 0 t13 0" stroke="#3a1e1a" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  else if (m === 'open') s += `<ellipse cx="0" cy="-272" rx="17" ry="${o.talk ? 14 + 8 * Math.abs(Math.sin(T * 13)) : 22}" fill="#3a1414"/><ellipse cx="0" cy="-260" rx="9" ry="6" fill="#d9646c"/>`;
  else if (m === 'frown') s += `<path d="M-22 -268 q22 -18 44 0" stroke="#3a1e1a" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  else if (m === 'smile') s += `<path d="M-22 -282 q22 18 44 0" stroke="#3a1e1a" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  else s += `<path d="M-18 -276 L18 -276" stroke="#3a1e1a" stroke-width="7" stroke-linecap="round"/>`;
  if (o.sweat) { const k = fr(T * .5); s += `<path d="M96 ${-402 + k * 40} q-14 22 0 30 q14 -8 0 -30z" fill="#bfe6ff" opacity="${.9 - k * .5}"/>`; }
  return s;
}
// origin: bottom centre of the torso; head centre at (0,-345)
function char(o, T) {
  const c = CH[o.who || 'jay'], bob = Math.sin(T * 2 + (o.ph || 0)) * 3;
  let s = `<g transform="translate(${f1(o.x)},${f1(o.y + bob)}) scale(${o.s || 1}${o.flip ? ' ,1' : ''})" ${o.blur ? `filter="url(#${o.blur})"` : ''} ${o.op !== undefined ? `opacity="${o.op}"` : ''}>`;
  s += `<ellipse cx="0" cy="6" rx="190" ry="26" fill="#000" opacity=".35"/>`;
  // torso
  if (o.long) s += `<rect x="-160" y="-20" width="320" height="420" fill="${c.top}"/><rect x="70" y="-20" width="90" height="420" fill="${c.topD}" opacity=".7"/>`;
  s += `<path d="M-160 0 L-150 -170 Q-140 -238 -60 -246 L60 -246 Q140 -238 150 -170 L160 0 Z" fill="${c.top}"/>`;
  s += `<path d="M40 -246 Q140 -238 150 -170 L160 0 L70 0 Z" fill="${c.topD}" opacity=".7"/>`;
  if (!['rosa','lily'].includes(o.who)) s += `<path d="M-22 -232 L-26 -150 M22 -232 L26 -150" stroke="#e8edf3" stroke-width="7" stroke-linecap="round"/><path d="M-60 -246 Q0 -200 60 -246" fill="none" stroke="${c.topD}" stroke-width="10"/>`;
  else s += `<path d="M-40 -246 L0 -170 L40 -246" fill="#e9d7c8"/>`;
  // arms
  const armL = o.armL || 0, armR = o.armR || 0;
  if (!o.long || o.armR) s += `<g transform="rotate(${armL * -40} -142 -200)"><rect x="-188" y="-210" width="62" height="190" rx="30" fill="${c.top}"/><circle cx="-157" cy="-20" r="30" fill="${c.skin}"/></g>`;
  if (!o.long || o.armR) s += `<g transform="rotate(${armR * 40} 142 -200)"><rect x="126" y="-210" width="62" height="190" rx="30" fill="${c.topD}"/>${o.torn ? `<path d="M126 -110 l14 12 l12 -14 l12 12 l12 -10 l12 14 V-20 H126z" fill="${c.skin}"/><rect x="128" y="-80" width="58" height="26" fill="#efe9dc" opacity=".95"/><circle cx="160" cy="-66" r="6" fill="#a8323e"/>` : ''}<circle cx="157" cy="-20" r="30" fill="${c.skin}"/></g>`;
  // neck + head
  s += `<rect x="-30" y="-262" width="60" height="40" fill="${c.skinD}"/>`;
  s += `<circle cx="-118" cy="-340" r="24" fill="${c.skinD}"/><circle cx="118" cy="-340" r="24" fill="${c.skinD}"/>`;
  s += `<circle cx="0" cy="-345" r="120" fill="${c.skin}"/><path d="M60 -448 A120 120 0 0 1 60 -242 A140 140 0 0 0 60 -448z" fill="${c.skinD}" opacity=".35"/>`;
  if (c.hat) s += `<path d="M-128 -368 Q-120 -488 0 -492 Q120 -488 128 -368 Z" fill="${c.hat}"/><rect x="-134" y="-392" width="268" height="44" rx="20" fill="${c.hatD}"/><path d="M-90 -390 v-60 M-45 -390 v-80 M0 -390 v-90 M45 -390 v-80 M90 -390 v-60" stroke="${c.hatD}" stroke-width="5" opacity=".6"/>`;
  if (c.hair) s += `<path d="M-124 -330 Q-130 -470 0 -472 Q130 -470 124 -330 Q100 -420 0 -424 Q-100 -420 -124 -330z" fill="${c.hair}"/>${c.bun ? `<circle cx="0" cy="-488" r="46" fill="${c.hair}"/>` : ''}${c.pig ? `<circle cx="-150" cy="-410" r="52" fill="${c.hair}"/><circle cx="150" cy="-410" r="52" fill="${c.hair}"/><circle cx="-120" cy="-430" r="14" fill="#ff6f9c"/><circle cx="120" cy="-430" r="14" fill="#ff6f9c"/>` : ''}`;
  if (!o.back) s += face(o, T);
  else if (c.hat) s += `<path d="M-120 -360 Q0 -300 120 -360 L118 -330 Q0 -270 -118 -330z" fill="${c.hatD}" opacity=".5"/>`;
  return s + '</g>';
}
const silPerson = (x, y, s, fill, op = 1, f = '') => `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})" opacity="${op}" ${f}><path d="M-150 0 L-140 -170 Q-130 -236 -60 -242 L60 -242 Q130 -236 140 -170 L150 0Z" fill="${fill}"/><circle cx="0" cy="-340" r="112" fill="${fill}"/></g>`;
function zombie(x, y, s, T, hands = true) {
  const sw = Math.sin(T * 3.1) * 6;
  let g = `<g transform="translate(${x + sw},${y}) scale(${s})"><path d="M-170 40 L-150 -160 Q-130 -230 -50 -240 L50 -240 Q130 -230 150 -160 L170 40Z" fill="#06070b"/><circle cx="0" cy="-330" r="112" fill="#06070b"/>`;
  g += `<g filter="url(#glowS)"><ellipse cx="-38" cy="-340" rx="16" ry="11" fill="#ff2a44"/><ellipse cx="38" cy="-340" rx="16" ry="11" fill="#ff2a44"/></g>`;
  if (hands) for (const hx of [-140, 140]) g += `<g transform="translate(${hx},${-420 + Math.sin(T * 9 + hx) * 10})"><rect x="-34" y="-10" width="68" height="80" rx="30" fill="#0b0d13"/><rect x="-30" y="-62" width="14" height="60" rx="7" fill="#0b0d13"/><rect x="-12" y="-72" width="14" height="70" rx="7" fill="#0b0d13"/><rect x="6" y="-66" width="14" height="64" rx="7" fill="#0b0d13"/><rect x="22" y="-48" width="13" height="48" rx="6" fill="#0b0d13"/></g>`;
  return g + '</g>';
}
function hand(x, y, ang, s, sleeve, skin = '#f1c09a', press = 0) {
  return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${ang}) scale(${s})" filter="url(#shad)"><rect x="-70" y="40" width="140" height="900" rx="50" fill="${sleeve}"/><rect x="-74" y="30" width="148" height="40" rx="16" fill="#1d2436" opacity=".5"/>
<rect x="-62" y="-90" width="124" height="140" rx="48" fill="${skin}"/><rect x="-60" y="${-200 + press * 20}" width="34" height="130" rx="17" fill="${skin}"/><rect x="-22" y="-178" width="32" height="110" rx="16" fill="${skin}"/><rect x="14" y="-160" width="30" height="96" rx="15" fill="${skin}"/><rect x="44" y="-120" width="26" height="70" rx="13" fill="${skin}"/><rect x="-100" y="-40" width="40" height="80" rx="20" fill="${skin}" transform="rotate(-30 -80 0)"/></g>`;
}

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
    if (w === 'jay') s += char({ who: 'jay', x: x + 140, y: 1080, s: .62, expr: 'scared', ph: .2 }, T) + smoke(sm * .45, T, x, wd, 720, 360);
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
  s += `<path d="M540 360 L540 120" stroke="#2a2428" stroke-width="0"/>` + smoke(.16 + sm * .1, T, 260, 560, 120, 1200, '#2a262c', .3);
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
// ---------------- player ----------------
const $c = { cap: '' };
window.renderAt = T => {
  T = Math.min(T, TL.total - .001);
  let si = 0; for (let i = 0; i < TL.shots.length; i++) if (T >= TL.shots[i].start) si = i;
  const s = TL.shots[si], t = T - s.start; let k = 0; for (let j = 0; j < s.cuts.length; j++) if (t >= s.cuts[j]) k = j;
  const st = t - s.cuts[k], sdur = (k + 1 < s.cuts.length ? s.cuts[k + 1] : s.dur) - s.cuts[k], S = s.setups[k], u = clamp(st / sdur);
  const push = S.push === undefined ? .06 : S.push, sc = 1 + push * ease(u), cx = S.cx || 540, cy = S.cy || 900;
  let tx = (S.pan || 0) * eio(u), ty = (S.tilt || 0) * eio(u);
  if (S.shake) { tx += Math.sin(T * 61) * S.shake * 30; ty += Math.cos(T * 47) * S.shake * 30; }
  const body = SC[S.k](S, st, u, T);
  $('scene').innerHTML = `<svg viewBox="0 0 1080 1920" width="1080" height="1920">${DEFS}<g transform="translate(${f1(cx + tx)},${f1(cy + ty)}) scale(${sc.toFixed(4)}) translate(${-cx},${-cy})">${body}</g></svg>`;
  const fl = S.flash ? S.flash * (1 - ease(st / .35)) : 0, B = [];
  if (fl > .01) B.push(`linear-gradient(rgba(255,255,255,${fl}),rgba(255,255,255,${fl}))`);
  if (S.red) B.push(`linear-gradient(rgba(255,30,60,${S.red}),rgba(255,30,60,${S.red}))`);
  if (S.dark) B.push(`radial-gradient(ellipse at 50% 45%, rgba(0,0,0,${S.dark * .3}) 25%, rgba(0,0,0,${S.dark}) 85%)`);
  $('fx').style.background = B.join(',');
  $('chipv').textContent = s.chip; $('chip').style.display = s.chip ? 'block' : 'none';
  const sub = S.sub || s.sub; $('subv').textContent = sub || ''; $('sub').style.display = sub ? 'block' : 'none';
  let cur = null; for (const c of s.cards) if (t >= c[0] - .05) cur = c;
  if (cur && !S.nocap) { const key = si + ':' + cur[0]; if (key !== $c.cap) { $('cap').innerHTML = cur[1].map(([w, c]) => `<span style="color:${c}">${w}</span>`).join(' '); $c.cap = key; } const kk = ease((t - cur[0] + .05) / .1); $('cap').style.opacity = 1; $('cap').style.transform = `translateY(${(1 - kk) * 16}px) scale(${.94 + .06 * kk})`; $('cap').style.top = (S.capY || 1262) + 'px'; } else $('cap').style.opacity = 0;
};
await document.fonts.load('104px BB'); await document.fonts.load('40px AN'); await document.fonts.load('700 30px IB');
window.TOTAL = TL.total; window.ready = true;
