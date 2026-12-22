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
function extras(o) {
  let s = '';
  if (o.glasses) s += `<g fill="#cfe6ff" fill-opacity=".18" stroke="#3a2a22" stroke-width="7"><circle cx="-44" cy="-334" r="36"/><circle cx="44" cy="-334" r="36"/><path d="M-8 -338 h16"/></g>`;
  if (o.hurt) s += `<ellipse cx="44" cy="-334" rx="35" ry="29" fill="#b9687a"/><path d="M18 -330 q26 14 52 0" stroke="#5c2a3c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-92 -300 l26 12 M-88 -286 l20 9 M52 -426 l26 14" stroke="#a8323e" stroke-width="5" stroke-linecap="round"/>`;
  if (o.beard) s += `<path d="M-100 -290 Q-80 -214 0 -212 Q80 -214 100 -290 Q50 -262 0 -300 Q-50 -262 -100 -290z" fill="#7a5a3c"/><path d="M-16 -262 h32" stroke="#3a1e1a" stroke-width="7" stroke-linecap="round"/>`;
  return s;
}
function char(o, T) {
  const c = CH[o.who || 'jay'], bob = Math.sin(T * 2 + (o.ph || 0)) * 3;
  let s = `<g transform="translate(${f1(o.x)},${f1(o.y + bob)}) scale(${o.s || 1}${o.flip ? ' ,1' : ''})" ${o.blur ? `filter="url(#${o.blur})"` : ''} ${o.op !== undefined ? `opacity="${o.op}"` : ''}>`;
  s += `<ellipse cx="0" cy="6" rx="190" ry="26" fill="#000" opacity=".35"/>`;
  // torso
  if (o.long) s += `<rect x="-160" y="-20" width="320" height="420" fill="${c.top}"/><rect x="70" y="-20" width="90" height="420" fill="${c.topD}" opacity=".7"/>`;
  s += `<path d="M-160 0 L-150 -170 Q-140 -238 -60 -246 L60 -246 Q140 -238 150 -170 L160 0 Z" fill="${c.top}"/>`;
  s += `<path d="M40 -246 Q140 -238 150 -170 L160 0 L70 0 Z" fill="${c.topD}" opacity=".7"/>`;
  if (!['rosa','lily','dad','girl','mom','adult','m1','m2','m3'].includes(o.who)) s += `<path d="M-22 -232 L-26 -150 M22 -232 L26 -150" stroke="#e8edf3" stroke-width="7" stroke-linecap="round"/><path d="M-60 -246 Q0 -200 60 -246" fill="none" stroke="${c.topD}" stroke-width="10"/>`;
  else s += `<path d="M-40 -246 L0 -170 L40 -246" fill="#e9d7c8"/>`;
  // arms
  const armL = o.armL || 0, armR = o.armR || 0;
  if (!o.long || o.armR) s += `<g transform="rotate(${armL * 40} -142 -200)"><rect x="-188" y="-210" width="62" height="190" rx="30" fill="${c.top}"/><circle cx="-157" cy="-20" r="30" fill="${c.skin}"/></g>`;
  if (!o.long || o.armR) s += `<g transform="rotate(${armR * -40} 142 -200)"><rect x="126" y="-210" width="62" height="190" rx="30" fill="${c.topD}"/>${o.torn ? `<path d="M126 -110 l14 12 l12 -14 l12 12 l12 -10 l12 14 V-20 H126z" fill="${c.skin}"/><rect x="128" y="-80" width="58" height="26" fill="#efe9dc" opacity=".95"/><circle cx="160" cy="-66" r="6" fill="#a8323e"/>` : ''}<circle cx="157" cy="-20" r="30" fill="${c.skin}"/></g>`;
  if (c.bob) s += `<path d="M-128 -360 Q-150 -262 -112 -250 L112 -250 Q150 -262 128 -360z" fill="${c.bob}"/>`;
  // neck + head
  s += `<rect x="-30" y="-262" width="60" height="40" fill="${c.skinD}"/>`;
  s += `<circle cx="-118" cy="-340" r="24" fill="${c.skinD}"/><circle cx="118" cy="-340" r="24" fill="${c.skinD}"/>`;
  s += `<circle cx="0" cy="-345" r="120" fill="${c.skin}"/><path d="M60 -448 A120 120 0 0 1 60 -242 A140 140 0 0 0 60 -448z" fill="${c.skinD}" opacity=".35"/>`;
  if (c.hat) s += `<path d="M-128 -368 Q-120 -488 0 -492 Q120 -488 128 -368 Z" fill="${c.hat}"/><rect x="-134" y="-392" width="268" height="44" rx="20" fill="${c.hatD}"/><path d="M-90 -390 v-60 M-45 -390 v-80 M0 -390 v-90 M45 -390 v-80 M90 -390 v-60" stroke="${c.hatD}" stroke-width="5" opacity=".6"/>`;
  if (c.hair) s += `<path d="M-124 -330 Q-130 -470 0 -472 Q130 -470 124 -330 Q100 -420 0 -424 Q-100 -420 -124 -330z" fill="${c.hair}"/>${c.bun ? `<circle cx="0" cy="-488" r="46" fill="${c.hair}"/>` : ''}${c.pig ? `<circle cx="-150" cy="-410" r="52" fill="${c.hair}"/><circle cx="150" cy="-410" r="52" fill="${c.hair}"/><circle cx="-120" cy="-430" r="14" fill="#ff6f9c"/><circle cx="120" cy="-430" r="14" fill="#ff6f9c"/>` : ''}`;
  if (!o.back) { s += face(o, T); s += extras(o); }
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
// ---------------- Amazon / LANSA 508 scenes ----------------
CH.girl = { skin: '#f3c7a5', skinD: '#dca886', top: '#e0566a', topD: '#b03a50', hair: '#d9a650', bob: '#c08d3a' };
CH.adult = { skin: '#f0c2a0', skinD: '#d8a482', top: '#6f8f5a', topD: '#54703f', hair: '#c9a066', bob: '#b08a50' };
CH.mom = { skin: '#efc0a0', skinD: '#d5a080', top: '#4f6fa0', topD: '#3a557f', hair: '#6a4630', bun: true };
CH.dad = { skin: '#eab893', skinD: '#cf9a76', top: '#5b6b4a', topD: '#445237', hair: '#5a4028' };
CH.m1 = { skin: '#a8714c', skinD: '#8a5a3a', top: '#7a3a30', topD: '#5c2a22', hat: '#cbb27a', hatD: '#a08a55' };
CH.m2 = { skin: '#b67c54', skinD: '#956240', top: '#3f6a72', topD: '#2f525a', hair: '#1c1513' };
CH.m3 = { skin: '#9c6844', skinD: '#7f5234', top: '#8a7a3a', topD: '#6b5e2a', hat: '#6a5a40', hatD: '#4c402c' };
const iv = (v, u) => Array.isArray(v) ? lerp(v[0], v[1], eio(u)) : (v === undefined ? 0 : v);
const lg = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const R4 = (x, y, w, h, f, x2 = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${f}" ${x2}/>`;
const FULL = f => `<rect x="-200" y="-200" width="1480" height="2320" fill="${f}"/>`;

function cloud(x, y, r, fill, op) { return `<g transform="translate(${f1(x)},${f1(y)}) scale(${(r / 100).toFixed(2)})" opacity="${op}" fill="${fill}"><ellipse rx="150" ry="52"/><circle cx="-60" cy="-34" r="62"/><circle cx="22" cy="-56" r="78"/><circle cx="92" cy="-22" r="54"/></g>`; }
function boltP(x, y, h, seed, w = 12) {
  const R = rnd(seed); let p = `M${x} ${y}`, cx = x, br = '';
  for (let i = 1; i <= 9; i++) { cx += (R() - .5) * 150; const cy = y + h * i / 9; p += ` L${f1(cx)} ${f1(cy)}`; if (i % 3 === 0) br += `<path d="M${f1(cx)} ${f1(cy)} l${f1((R() - .5) * 260)} ${f1(80 + 60 * R())} l${f1((R() - .5) * 120)} 90" stroke-width="${w * .45}"/>`; }
  return `<g fill="none" stroke="#f4f8ff" stroke-linejoin="round" stroke-linecap="round" filter="url(#glow)"><path d="${p}" stroke-width="${w}"/>${br}</g>`;
}
// storm sky; rise = clouds rush upward (falling)
function storm(T, rise = 0, o = {}) {
  const fl = Math.max(0, Math.sin(T * 2.3) * Math.sin(T * 7.1) - .55) * 1.6;
  let s = lg('stsky', [[0, '#0a1024'], [.55, '#26355c'], [1, '#55688c']]) + FULL('url(#stsky)');
  const R = rnd(31);
  for (let i = 0; i < 13; i++) {
    const z = .4 + R(), sp = rise ? rise * z : 0, yy = rise ? 2200 - fr(R() + T * sp) * 2700 : 200 + R() * 1600, xx = rise ? R() * 1200 - 60 : fr(R() + T * .035 * z) * 1500 - 210;
    s += cloud(xx, yy, 90 + 130 * z, ['#1a2442', '#33446e', '#445682'][i % 3], .75);
  }
  if (fl > 0) s += FULL('#cfe0ff" opacity="' + f1(Math.min(.5, fl)));
  // rain
  let p = ''; for (let i = 0; i < 60; i++) { const x = R() * 1200 - 60, k = fr(R() + T * (rise ? 1.1 : 1.9)), y = rise ? 2000 - k * 2100 : k * 2100 - 100, l = 50 + 60 * R(); p += `M${f1(x)} ${f1(y)} l${rise ? 0 : -14} ${f1(l)} `; }
  s += `<path d="${p}" stroke="#c4d6f6" stroke-width="3.5" opacity=".42" stroke-linecap="round"/>`;
  return s;
}
// row of three airline seats, origin = middle of the cushion line. girl sits on seat 1 (middle by default)
function seatRow(T, o = {}) {
  let s = '';
  for (const i of [-1, 0, 1]) {
    const x = i * 340;
    s += `<rect x="${x - 158}" y="-520" width="316" height="560" rx="60" fill="#34508a"/><rect x="${x - 128}" y="-488" width="256" height="470" rx="46" fill="#4568ac"/><rect x="${x - 110}" y="-505" width="220" height="120" rx="34" fill="#e4e8f0"/>`;
  }
  for (const i of [-1, 0, 1]) { const x = i * 340; s += `<rect x="${x - 160}" y="-40" width="320" height="110" rx="40" fill="#2b4478"/>`; if (o.girl === undefined || i !== o.girl) s += `<path d="M${x - 150} -30 q80 60 130 26 M${x + 150} -30 q-80 60 -130 26" stroke="#c7ccd6" stroke-width="14" fill="none"/><rect x="${x - 24}" y="-16" width="48" height="32" rx="6" fill="#e9edf5"/>`; }
  if (o.girl !== undefined) {
    const x = o.girl * 340, k = o.kick || 0;
    s += char({ who: 'girl', x, y: 0, s: 1, expr: o.expr || 'shock', mouth: o.mouth, glasses: o.glasses, armL: o.arms ? 2.7 + .35 * Math.sin(T * 11) : 0, armR: o.arms ? 2.7 + .35 * Math.sin(T * 12 + 1) : 0, blink: false }, T);
    s += `<rect x="${x - 150}" y="-46" width="300" height="34" fill="#c7ccd6"/><rect x="${x - 34}" y="-54" width="68" height="50" rx="8" fill="#f4f6fa" stroke="#8a93a5" stroke-width="5"/>`;
    for (const d of [-1, 1]) s += `<g transform="rotate(${f1(k * 24 * Math.sin(T * 9 + d * 1.4))} ${x + d * 62} 40)"><rect x="${x + d * 62 - 34}" y="10" width="68" height="210" rx="32" fill="#f3c7a5"/><rect x="${x + d * 62 - 46}" y="196" width="92" height="50" rx="22" fill="#f4f1ea"/></g>`;
    s += `<path d="M${x - 150} 10 Q${x} -34 ${x + 150} 10 L${x + 130} 84 Q${x} 60 ${x - 130} 84z" fill="#e0566a"/>`;
  }
  for (const x of [-510, -170, 170, 510]) s += `<rect x="${x - 17}" y="-190" width="34" height="230" rx="15" fill="#1e3158"/>`;
  return s + `<path d="M-430 70 L-460 190 M430 70 L460 190" stroke="#8a93a5" stroke-width="22" stroke-linecap="round"/>`;
}
SC.fall = (S, st, u, T) => {
  const sp = S.spin || [0, 0], a = lerp(sp[0], sp[1], u), sc = S.s;
  let s = storm(T, S.far ? .5 : .85);
  if (S.far) s += lg('fj', [[0, '#1c4a3a'], [1, '#0d2a22']]) + `<g opacity=".75"><path d="M-200 1620 Q540 1520 1280 1620 V2200 H-200z" fill="url(#fj)"/></g>`;
  const wob = Math.sin(T * 5) * 14;
  s += `<g transform="translate(${f1(540 + wob)},${f1((S.face ? 1130 : S.title ? 950 : 860) + Math.cos(T * 4) * 12)}) rotate(${f1(a)}) scale(${sc})">${seatRow(T, { girl: 0, glasses: true, arms: true, kick: 1, expr: S.face ? 'scared' : 'shock', mouth: 'open' })}</g>`;
  // speed lines + near cloud wisps
  const R = rnd(8); for (let i = 0; i < 9; i++) { const x = R() * 1080, y = 2100 - fr(R() + T * 2.2) * 2500; s += R4(x, y, 5, 260, '#e8f0ff', 'opacity=".3" rx="2"'); }
  for (let i = 0; i < 2; i++) s += `<g filter="url(#b8)">${cloud(i ? 1000 : 60, 2400 - fr(i * .5 + T * 1.3) * 3200, 190, '#7486ac', .5)}</g>`;
  if (S.title) s += `<g transform="rotate(-2 540 420)"><text x="540" y="420" text-anchor="middle" font-family="BB" font-size="112" fill="#fff" stroke="#0a0c14" stroke-width="16" paint-order="stroke" letter-spacing="2">HOW DID SHE <tspan fill="#ffc43c">SURVIVE?</tspan></text></g>`;
  return s;
};
function electra(T, part) {
  const prop = (x, y) => `<rect x="${x - 70}" y="${y - 24}" width="130" height="48" rx="22" fill="#c9d0dc"/><ellipse cx="${x + 66}" cy="${y}" rx="9" ry="${f1(92 + 8 * Math.sin(T * 60))}" fill="#e9f0ff" opacity=".45"/><rect x="${x + 62}" y="${f1(y - 88 * Math.cos(T * 40))}" width="7" height="${f1(Math.abs(176 * Math.cos(T * 40)))}" fill="#f4f7fc" opacity=".6"/>`;
  let s = `<path d="M-440 -40 L-560 -250 L-470 -250 L-330 -60z" fill="#b5303c"/><path d="M-450 -10 L-590 -50 L-600 -30 L-450 24z" fill="#9aa4b6"/>`;
  s += `<path d="M-500 -20 Q-440 -78 -300 -80 L340 -80 Q470 -74 510 0 Q470 62 340 70 L-280 70 Q-430 50 -500 -20z" fill="#e6eaf1"/><path d="M-500 -20 Q-430 50 -280 70 L340 70 Q470 62 510 0 L-470 0z" fill="#b9c2d1"/><path d="M-496 -14 L508 -6 L508 12 L-476 8z" fill="#b5303c"/>`;
  for (let i = 0; i < 13; i++) s += `<rect x="${-300 + i * 48}" y="-48" width="24" height="30" rx="10" fill="#ffd98a" filter="url(#glowS)"/>`;
  s += `<path d="M400 -66 L452 -46 L470 -26 L404 -26z" fill="#2b3a5a"/>`;
  s += `<path d="M110 20 L-70 20 L-250 230 L-170 236z" fill="#8f9ab0"/>` + prop(10, 110) + prop(-80, 190);
  return s;
}
SC.plane = (S, st, u, T) => {
  let s = storm(T, 0);
  const y = 800 + Math.sin(T * 3) * 18, x = lerp(480, 580, u);
  if (S.bolt && st < .75) s += boltP(560, -60, 780, 3 + Math.floor(st * 12), 16);
  if (!S.brk) {
    s += `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(-4 + Math.sin(T * 2.2) * 3)}) scale(.8)">${electra(T)}</g>`;
    if (S.bolt) s += flames(x - 60, y + 90, 210, 150 * ease(st / .4), T, 3) + `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(260 * ease(st / .4))}" fill="url(#amberglow)"/>`;
  } else {
    const k = ease(st / 1.1), d = 190 * k;
    s += `<clipPath id="cf"><path d="M20 -400 L-30 -60 L40 -10 L-10 90 L30 400 L900 400 L900 -400z"/></clipPath><clipPath id="cb"><path d="M20 -400 L-30 -60 L40 -10 L-10 90 L30 400 L-900 400 L-900 -400z"/></clipPath>`;
    s += `<g transform="translate(${f1(540 - d)},${f1(780 - d * .5)}) rotate(${f1(-22 * k)}) scale(.9)"><g clip-path="url(#cb)">${electra(T)}</g></g><g transform="translate(${f1(560 + d)},${f1(800 + d * 1.3)}) rotate(${f1(38 * k)}) scale(.9)"><g clip-path="url(#cf)">${electra(T)}</g></g>`;
    s += `<circle cx="550" cy="800" r="${f1(420 * ease(st / .3) * (1 - .5 * k))}" fill="url(#amberglow)" opacity="${f1(1 - .6 * k)}"/>`;
    const R = rnd(12); for (let i = 0; i < 26; i++) { const an = R() * 6.28, r = (120 + 620 * R()) * k; s += `<rect x="${f1(550 + Math.cos(an) * r)}" y="${f1(800 + Math.sin(an) * r + 200 * k * k)}" width="${f1(14 + 28 * R())}" height="${f1(10 + 18 * R())}" fill="${['#e6eaf1', '#b5303c', '#8f9ab0', '#4568ac'][i % 4]}" transform="rotate(${f1(T * 300 * (R() - .5))} ${f1(550 + Math.cos(an) * r)} ${f1(800 + Math.sin(an) * r)})"/>`; }
  }
  return s;
};
function flames(x, y, w, h, T, seed) {
  const R = rnd(seed); let s = `<g filter="url(#glowS)">`;
  for (const [c, k] of [['#e0311a', 1], ['#ff8a24', .7], ['#ffd65a', .4]]) for (let i = 0; i < 4; i++) { const cx = x + (i + .5) * w / 4, ww = w / 3 * k + 14, hh = h * k * (.7 + .4 * R()) * (1 + .2 * Math.sin(T * 14 + i * 2)); s += `<path d="M${f1(cx - ww / 2)} ${f1(y)} Q${f1(cx - ww)} ${f1(y - hh * .5)} ${f1(cx - ww * 1.2)} ${f1(y - hh)} Q${f1(cx + ww * .5)} ${f1(y - hh * .6)} ${f1(cx + ww / 2)} ${f1(y)}Z" fill="${c}"/>`; }
  return s + '</g>';
}
SC.cabin = (S, st, u, T) => {
  const dk = S.dark, fl = dk && fr(T * 1.7) < .12;
  let s = FULL(dk ? '#1c2438' : '#c9b48e') + `<path d="M-200 -200 H1280 V330 Q540 420 -200 330z" fill="${dk ? '#121829' : '#a8946e'}"/>`;
  for (const x of [250, 830]) {
    s += `<rect x="${x - 150}" y="430" width="300" height="400" rx="120" fill="${dk ? '#2c3650' : '#e6d6b4'}"/><clipPath id="w${x}"><rect x="${x - 115}" y="465" width="230" height="330" rx="95"/></clipPath><g clip-path="url(#w${x})">`;
    s += dk ? R4(x - 115, 465, 230, 330, fl ? '#eaf2ff' : '#26355c') + cloud(x - 40 + 40 * Math.sin(T), 700, 120, '#121a33', .9) + cloud(x + 60, 560, 90, '#1a2442', .9) + (fl ? boltP(x, 440, 330, 5, 9) : '') : lg('ws', [[0, '#5aaee6'], [1, '#d8f0ff']]) + R4(x - 115, 465, 230, 330, 'url(#ws)') + cloud(x - 100 + fr(T * .12) * 260, 720, 90, '#ffffff', .95);
    s += '</g>';
  }
  s += `<rect x="60" y="780" width="460" height="1300" rx="70" fill="#34508a"/><rect x="560" y="780" width="460" height="1300" rx="70" fill="#34508a"/>`;
  const e = dk ? 'scared' : 'calm';
  s += char({ who: 'mom', x: 790, y: 1590, s: 1.4, long: true, expr: dk ? 'worried' : 'calm', look: -.6, ph: 2 }, T) + char({ who: 'girl', x: 290, y: 1610, s: 1.4, long: true, glasses: true, expr: e, look: dk ? .6 : -.4, ph: .7, sweat: dk }, T);
  if (!dk) { s += `<g transform="translate(540,1580) rotate(${f1(-6 + 2 * Math.sin(T * 2))})"><rect x="-95" y="-80" width="190" height="160" rx="10" fill="#c23a46"/><rect x="-18" y="-80" width="36" height="160" fill="#ffd98a"/><path d="M0 -80 q-70 -70 -80 -10 q20 26 80 10 q70 -70 80 -10 q-20 26 -80 10" fill="#ffd98a"/></g>`; }
  if (fl) s += FULL('#dfe9ff" opacity=".28');
  return s;
};
SC.ticket = (S, st, u, T) => {
  let s = lg('tk', [[0, '#1a2238'], [1, '#0c1120']]) + FULL('url(#tk)') + `<circle cx="540" cy="840" r="620" fill="url(#amberglow)" opacity=".25"/>`;
  s += `<g transform="translate(540,830) rotate(${f1(-5 + 2 * u)})" filter="url(#shad)"><rect x="-440" y="-280" width="880" height="560" rx="26" fill="#f1e7cf"/><rect x="-440" y="-280" width="880" height="110" rx="26" fill="#b5303c"/><rect x="-440" y="-200" width="880" height="30" fill="#b5303c"/><text x="-395" y="-198" font-family="BB" font-size="72" fill="#fff" letter-spacing="4">FLIGHT 508</text><text x="395" y="-200" text-anchor="end" font-family="IB" font-size="34" fill="#fff" letter-spacing="3">24 DEC 1971</text>`;
  s += `<text x="-395" y="-90" font-family="IB" font-size="28" fill="#8a7a5a" letter-spacing="4">FROM</text><text x="-395" y="20" font-family="BB" font-size="130" fill="#1b1a22">LIMA</text><text x="395" y="-90" text-anchor="end" font-family="IB" font-size="28" fill="#8a7a5a" letter-spacing="4">TO</text><text x="395" y="20" text-anchor="end" font-family="BB" font-size="130" fill="#1b1a22">PUCALLPA</text><path d="M-190 -24 H-60" stroke="#b5303c" stroke-width="10" stroke-dasharray="18 12"/>`;
  s += `<path d="M-440 80 H440" stroke="#b8a987" stroke-width="5" stroke-dasharray="14 12"/><text x="-395" y="160" font-family="IB" font-size="28" fill="#8a7a5a" letter-spacing="4">PASSENGER</text><text x="-395" y="232" font-family="BB" font-size="76" fill="#1b1a22">JULIANE K., 17</text>`;
  const k = back((st - .25) / .3); if (st > .25) s += `<g transform="translate(250,175) rotate(-12) scale(${f1(Math.max(.01, 2 - k))})"><rect x="-170" y="-52" width="340" height="104" rx="12" fill="none" stroke="#d8283a" stroke-width="9"/><text x="0" y="24" text-anchor="middle" font-family="BB" font-size="68" fill="#d8283a" letter-spacing="2">7 H DELAY</text></g>`;
  return s + '</g>';
};
SC.dad = (S, st, u, T) => {
  let s = lg('dd', [[0, '#2a3a2c'], [1, '#121b16']]) + FULL('url(#dd)');
  s += `<rect x="90" y="420" width="380" height="430" rx="10" fill="#e2d6b6"/><path d="M150 760 q60 -240 130 -130 t130 -110" stroke="#5b7a4a" stroke-width="12" fill="none"/><path d="M280 560 v210 M340 620 v150" stroke="#b5303c" stroke-width="5"/><rect x="90" y="420" width="380" height="430" rx="10" fill="none" stroke="#6a4f30" stroke-width="18"/>`;
  s += `<circle cx="860" cy="430" r="380" fill="url(#amberglow)" opacity=".6"/><path d="M860 200 V360 M760 440 L800 350 H920 L960 440z" stroke="#1a130c" stroke-width="10" fill="#d99a3a"/>`;
  s += char({ who: 'dad', x: 400, y: 1690, s: 1.75, long: true, expr: 'worried', mouth: 'none', beard: true, look: .5, ph: .3 }, T);
  const k = back((st - .15) / .35);
  s += `<g transform="translate(800,960) rotate(6) scale(${f1(Math.max(.01, k))})" filter="url(#shad)"><rect x="-215" y="-170" width="430" height="340" rx="22" fill="#f1e7cf"/><g transform="scale(.33) translate(30,-90)">${electra(T)}</g><text x="0" y="135" text-anchor="middle" font-family="BB" font-size="80" fill="#1b1a22" letter-spacing="4">LANSA</text><g opacity="${f1(clamp((st - .6) / .15))}" stroke="#d8283a" stroke-width="26" stroke-linecap="round" filter="url(#glowS)"><path d="M-170 -130 L170 130 M170 -130 L-170 130"/></g></g>`;
  return s;
};
// ---- jungle kit ----
function leaf(x, y, len, w, ang, c, c2) { return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(ang)})"><path d="M0 0 Q${f1(len * .4)} ${f1(-w)} ${f1(len)} 0 Q${f1(len * .4)} ${f1(w)} 0 0z" fill="${c}"/><path d="M0 0 L${f1(len * .94)} 0" stroke="${c2}" stroke-width="5"/></g>`; }
function fern(x, y, sc, T, c, c2, seed) { const R = rnd(seed); let s = ''; for (let i = 0; i < 7; i++) { const a = -165 + i * 25 + (R() - .5) * 12 + Math.sin(T * 1.4 + i + seed) * 3; s += leaf(x, y, (250 + 90 * R()) * sc, 46 * sc, a, i % 2 ? c : c2, '#00000033'); } return s; }
function jungleBg(T, o = {}) {
  const P = o.day ? ['#d9f2b0', '#5f9c56', '#3d7a45', '#27593a', '#17402b'] : o.night ? ['#26406a', '#16304e', '#102540', '#0b1b30', '#071322'] : ['#9cc7a0', '#3e7a62', '#28594c', '#1a4038', '#0f2a26'];
  let s = lg('jg', [[0, P[1]], [.45, P[0]], [1, P[2]]]) + FULL('url(#jg)');
  const R = rnd(o.seed || 17), px = o.px || 0;
  for (let l = 0; l < 3; l++) { for (let i = 0; i < 6 - l; i++) { const w = 26 + l * 26 + 20 * R(), x = R() * 1300 - 110 + px * (l + 1) * .3; s += `<path d="M${f1(x)} -100 L${f1(x + w)} -100 L${f1(x + w * 1.15)} 1420 L${f1(x + w * 1.8)} 1520 L${f1(x - w * .8)} 1520 L${f1(x - w * .15)} 1420z" fill="${P[1 + l]}"/>`; if (l > 0) s += `<path d="M${f1(x + w / 2)} 0 q${f1(60 + 30 * Math.sin(T + i))} 420 -20 760" stroke="${P[2 + (l > 1 ? 1 : 0)]}" stroke-width="7" fill="none"/>`; } }
  for (let i = 0; i < 4; i++) { const x = 160 + i * 250; s += `<path d="M${x} -100 L${x + 110} -100 L${x - 110 + 20 * Math.sin(T * .6 + i)} 1500 L${x - 330} 1500z" fill="${o.night ? '#8fb4ff' : '#fff6c8'}" opacity="${f1((o.night ? .05 : .1) + .04 * Math.sin(T * .9 + i * 2))}"/>`; }
  for (let i = 0; i < 12; i++) s += leaf(R() * 1200 - 60 + px * .5, -40 + R() * 260, 330 + 120 * R(), 80, 40 + R() * 100 + 3 * Math.sin(T + i), i % 2 ? P[3] : P[4], '#00000030');
  s += `<path d="M-200 1430 Q300 1370 700 1430 T1280 1410 V2200 H-200z" fill="${P[3]}"/>`;
  for (let i = 0; i < 16; i++) s += `<circle cx="${f1(fr(R() + T * .015) * 1080)}" cy="${f1(500 + 800 * fr(R() - T * .02))}" r="${f1(2 + 3 * R())}" fill="${o.night ? '#d9ff8a' : '#fffbe0'}" opacity="${f1(.35 + .4 * Math.sin(T * 2 + i))}"/>`;
  return s;
}
function jungleFg(T, o = {}) {
  const c = o.night ? ['#081626', '#0c2036'] : o.day ? ['#1c4a2c', '#2a6238'] : ['#0c2420', '#14342c'];
  let s = fern(130, 1800, 1.25, T, c[0], c[1], 2) + fern(980, 1810, 1.3, T + 2, c[0], c[1], 5) + fern(560, 1930, 1.2, T + 1, c[1], c[0], 7);
  s += `<g filter="url(#b8)">${leaf(-80, 260, 420, 100, 30 + 3 * Math.sin(T), c[0], '#0000')}${leaf(1160, 420, 430, 110, 160 + 3 * Math.sin(T * 1.2), c[0], '#0000')}</g>`;
  return s;
}
SC.jungle = (S, st, u, T) => {
  let s = S.hutbg ? hutBg(T, S.warm) : jungleBg(T, { day: S.day, night: S.night, px: lerp(0, S.pan || 60, u) });
  if (S.seats) {
    s += `<g transform="translate(540,1240) rotate(-7) scale(.86)">${seatRow(T)}</g>` + leaf(140, 1000, 330, 70, 20, '#1f4d3c', '#0003') + leaf(880, 700, 300, 60, 140, '#1f4d3c', '#0003');
    s += `<circle cx="830" cy="1010" r="${f1(210 + 8 * Math.sin(T * 5))}" fill="none" stroke="#ff4058" stroke-width="9" stroke-dasharray="26 16" filter="url(#glowS)"/>`;
  }
  if (S.who) { const sc = S.s, y = sc > 1.2 ? 1000 + sc * 370 : 1500; s += char({ who: S.who === 1 ? 'girl' : S.who, x: 540, y, s: sc, long: true, expr: S.expr, hurt: S.hurt, glasses: S.who === 'adult', mouth: S.mouth, look: S.look === undefined ? -.3 * Math.cos(T) : S.look, armR: S.wave ? 2.6 + .3 * Math.sin(T * 9) : 0, armL: S.wave ? 2.6 + .3 * Math.sin(T * 9 + 1) : 0, ph: 1, blink: S.expr === 'shock' ? false : undefined }, T); }
  return s + (S.hutbg ? '' : jungleFg(T, S));
};
SC.wake = (S, st, u, T) => { // POV: eyelids open on the canopy
  let s = lg('wk', [[0, '#d9efc4'], [1, '#8fc1a0']]) + FULL('url(#wk)');
  const R = rnd(6); for (let i = 0; i < 34; i++) { const a = R() * 360, rr = 1050 - 380 * R(), x = 540 + Math.cos(a / 57.3) * rr * .8, y = 850 + Math.sin(a / 57.3) * rr; s += leaf(x, y, 520 + 200 * R(), 100, a + 180 + (R() - .5) * 50 + 3 * Math.sin(T * 1.3 + i), ['#0f2a26', '#1a4038', '#28594c', '#17402b'][i % 4], '#0003'); }
  s += `<circle cx="540" cy="840" r="380" fill="#fffbe0" opacity=".5" filter="url(#b30)"/>`;
  const o = clamp(ease(st / 1.1) - .35 * Math.max(0, Math.sin(st * 6)) * (st < 1 ? 1 : 0)), h = lerp(0, 1050, o);
  s += `<path d="M-200 -200 H1280 V${f1(850 - h * .6)} Q540 ${f1(850 - h * 1.15)} -200 ${f1(850 - h * .6)}z" fill="#04060a"/><path d="M-200 2200 H1280 V${f1(850 + h * .7)} Q540 ${f1(850 + h * 1.3)} -200 ${f1(850 + h * .7)}z" fill="#04060a"/>`;
  return s;
};
SC.candy = (S, st, u, T) => {
  let s = `<g filter="url(#b8)">${jungleBg(T, {})}</g><rect x="-200" y="-200" width="1480" height="2320" fill="#05100c" opacity=".35"/><circle cx="540" cy="820" r="520" fill="url(#amberglow)" opacity=".4"/>`;
  s += `<g transform="translate(540,${f1(1000 + 10 * Math.sin(T * 2))})">`;
  s += `<rect x="-120" y="160" width="240" height="1100" rx="90" fill="#dca886"/><rect x="-190" y="60" width="380" height="230" rx="100" fill="#f3c7a5"/>`;
  s += `<path d="M-230 -330 L-200 130 Q0 190 200 130 L230 -330 L190 -300 L150 -335 L100 -300 L50 -335 L0 -300 L-50 -335 L-100 -300 L-150 -335 L-190 -300z" fill="#e8eef8" opacity=".55" stroke="#ffffff" stroke-width="6"/>`;
  const cs = ['#ff5a6e', '#ffc43c', '#40dcc8', '#ff8a24', '#8f7cff'], R = rnd(3);
  for (let i = 0; i < 9; i++) { const x = -130 + (i % 4) * 88 + R() * 16, y = 100 - Math.floor(i / 4) * 86 + R() * 14, c = cs[i % 5]; s += `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(R() * 90 - 45)})"><path d="M-30 0 L-62 -24 L-62 24z M30 0 L62 -24 L62 24z" fill="${c}" opacity=".75"/><circle r="35" fill="${c}"/><path d="M-16 -16 q14 -12 28 -2" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/></g>`; }
  s += `<rect x="-120" y="-190" width="240" height="84" rx="12" fill="#c23a46"/><text x="0" y="-128" text-anchor="middle" font-family="BB" font-size="62" fill="#fff" letter-spacing="4">CANDY</text>`;
  for (let i = 0; i < 4; i++) s += `<rect x="${-176 + i * 92}" y="150" width="76" height="130" rx="38" fill="#f3c7a5" stroke="#dca886" stroke-width="5"/>`;
  return s + '</g>';
};
SC.canopy = (S, st, u, T) => {
  let s = FULL(S.day ? '#2c6b3e' : '#14382f'); const R = rnd(44), z = S.dive ? 1 : 1;
  const C = S.day ? ['#2f7a45', '#3f9154', '#58a862', '#7cc070'] : ['#184638', '#1f5846', '#2a6b54', '#357c5f'];
  s += `<g transform="translate(540,900) rotate(${f1(S.dive ? T * 25 : 0)}) translate(-540,-900)">`;
  for (let i = 0; i < 120; i++) { const x = (i % 10) * 160 - 260 + R() * 90, y = Math.floor(i / 10) * 200 - 260 + R() * 90, r = 95 + 60 * R(), c = i % 4; s += `<circle cx="${f1(x)}" cy="${f1(y + 16)}" r="${f1(r)}" fill="#071a15" opacity=".4"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${C[c === 3 ? 2 : c]}"/><circle cx="${f1(x - r * .25)}" cy="${f1(y - r * .28)}" r="${f1(r * .55)}" fill="${C[Math.min(3, c + 1)]}" opacity=".75"/>`; }
  s += '</g>';
  if (S.day) s += `<path d="M-200 1300 Q240 1000 520 1080 T1280 560" stroke="#7a6038" stroke-width="150" fill="none"/><path d="M-200 1300 Q240 1000 520 1080 T1280 560" stroke="#4fa3b8" stroke-width="118" fill="none"/>`;
  if (S.plane) {
    const x = lerp(-250, 1150, u), y = lerp(1150, 520, u), sh = (dx, dy, f, op) => `<g transform="translate(${f1(x + dx)},${f1(y + dy)}) rotate(66)" opacity="${op}" fill="${f}"><rect x="-24" y="-170" width="48" height="330" rx="24"/><rect x="-230" y="-60" width="460" height="62" rx="24"/><rect x="-90" y="120" width="180" height="38" rx="16"/></g>`;
    s += sh(60, 130, '#04120e', .45) + sh(0, 0, '#eef1f6', 1);
    s += `<g transform="translate(700,1100)"><circle r="${f1(40 + 40 * fr(T * 1.2))}" fill="none" stroke="#ff4058" stroke-width="8" opacity="${f1(1 - fr(T * 1.2))}"/><circle r="15" fill="#ff4058" filter="url(#glowS)"/><rect x="-105" y="50" width="210" height="58" rx="29" fill="#1a070a" stroke="#ff4058" stroke-width="4"/><text x="0" y="92" text-anchor="middle" font-family="BB" font-size="42" fill="#fff" letter-spacing="2">JULIANE</text></g>`;
  }
  if (S.dark) s += FULL(`#020806" opacity="${f1(S.dark * u + .15)}`);
  if (S.dive) s += storm(T, .9).replace(/<rect x="-200"[^>]*url\(#stsky\)[^>]*>/, '').replace(/<g transform/g, '<g opacity=".25" transform');
  return s;
};
SC.photo = (S, st, u, T) => {
  let s = lg('ph', [[0, '#4a3826'], [1, '#241a12']]) + FULL('url(#ph)'); for (let i = 0; i < 8; i++) s += R4(-200, i * 260, 1480, 6, '#1a120c', 'opacity=".6"');
  s += `<g transform="translate(540,740) rotate(${f1(-4 + 3 * u)}) scale(.92)" filter="url(#shad)"><rect x="-430" y="-480" width="860" height="960" rx="8" fill="#f3efe4"/><clipPath id="pc"><rect x="-385" y="-435" width="770" height="740"/></clipPath><g clip-path="url(#pc)"><g transform="translate(-385,-435) scale(.72) translate(0,-420)">${jungleBg(T, { day: true })}</g>`;
  s += char({ who: 'dad', x: -205, y: 330, s: 1, long: true, beard: true, mouth: 'none', ph: 1 }, T) + char({ who: 'mom', x: 215, y: 330, s: 1, long: true, expr: 'calm', ph: 2 }, T) + char({ who: 'girl', x: 5, y: 380, s: .85, long: true, expr: 'calm', glasses: true }, T);
  s += `<g transform="translate(300,-270) scale(.9)"><path d="M0 0 q-30 -50 -90 -40 q30 40 70 56z M0 0 q50 -30 90 0 l60 20 l-60 10 q-50 30 -90 -10z" fill="#e0453a"/><path d="M-10 0 q-20 -70 30 -100 q20 60 20 96z" fill="#3a7fd0"/></g></g><text x="0" y="410" text-anchor="middle" font-family="BB" font-size="72" fill="#2a2320" letter-spacing="4">JUNGLE RESEARCH STATION</text></g>`;
  return s;
};
SC.creek = (S, st, u, T) => {
  const w = S.w, o = { night: S.night, seed: 17 + Math.round(w * 10) }; let s = jungleBg(T, o);
  const hz = 960, tw = 30 + 260 * w, bw = 170 + 900 * w, W = S.night ? ['#1c3a66', '#3f6aa8'] : ['#2f7f86', '#8fdcd0'];
  s += `<path d="M-200 ${hz + 60} Q540 ${hz} 1280 ${hz + 60} V2200 H-200z" fill="${S.night ? '#0b1b30' : '#1a4038'}"/>`;
  s += `<path d="M${540 - tw} ${hz + 30} L${540 + tw} ${hz + 30} Q${540 + bw * .7} 1300 ${540 + bw} 2100 L${540 - bw} 2100 Q${540 - bw * .5} 1350 ${540 - tw} ${hz + 30}z" fill="#6a5636"/>` + lg('wt', [[0, W[1]], [1, W[0]]]) + `<path d="M${540 - tw * .85} ${hz + 34} L${540 + tw * .85} ${hz + 34} Q${540 + bw * .63} 1300 ${540 + bw * .92} 2100 L${540 - bw * .92} 2100 Q${540 - bw * .44} 1350 ${540 - tw * .85} ${hz + 34}z" fill="url(#wt)"/>`;
  for (let i = 0; i < 12; i++) { const k = fr(i / 12 + T * .16), kk = k * k, y = hz + 40 + kk * 950, hw = lerp(tw, bw, kk) * .6, x = 540 + (fr(i * .37) - .5) * hw; s += `<path d="M${f1(x - 60 * (kk + .2))} ${f1(y)} q${f1(60 * (kk + .2))} ${f1(14 * kk + 3)} ${f1(120 * (kk + .2))} 0" stroke="#eafff8" stroke-width="${f1(2 + 7 * kk)}" fill="none" opacity=".65" stroke-linecap="round"/>`; }
  if (S.girl) { const y = 1440, sc = .95; s += `<clipPath id="wl"><path d="M0 0 H1080 V1345 H705 Q540 1375 375 1345 H0z"/></clipPath><g clip-path="url(#wl)">` + char({ who: 'girl', x: 540 + 14 * Math.sin(T * 3), y, s: sc, long: true, expr: 'worried', hurt: true, armL: .5 + .3 * Math.sin(T * 5), armR: .5 + .3 * Math.sin(T * 5 + 3), ph: 1 }, T) + '</g>'; for (let q = 0; q < 2; q++) { const p = fr(T * .8 + q / 2); s += `<ellipse cx="540" cy="1345" rx="${f1(165 + 110 * p)}" ry="${f1(20 + 22 * p)}" fill="none" stroke="#eafff8" stroke-width="${f1(8 * (1 - p) + 1)}" opacity="${f1(1 - p)}"/>`; } }
  s += jungleFg(T, o);
  if (S.day) { const k = back(st / .25); s += `<g transform="translate(540,620) scale(${f1(Math.max(.01, k))})"><text text-anchor="middle" font-family="BB" font-size="240" fill="#ffc43c" stroke="#120c02" stroke-width="12" paint-order="stroke" letter-spacing="4">${S.day}</text></g>`; }
  return s;
};
SC.flow = (S, st, u, T) => {
  let s = SC.canopy({}, st, u, T) + FULL('#0a2019" opacity=".35');
  const P = 'M170 330 C420 420 260 620 470 700 S760 820 620 1010 S520 1300 1180 1380', k = lerp(S.a[0], S.a[1], eio(u));
  // widening river: three stacked strokes revealed along the path
  const seg = (w, a, b, c) => { const v = clamp((k - a) / (b - a)); return v <= 0 ? '' : `<path d="${P}" pathLength="1000" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-dasharray="${f1(v * (b - a) * 1000)} 3000" stroke-dashoffset="${-a * 1000}"/>`; };
  s += seg(44, 0, 1, '#6a5636') + seg(90, .33, 1, '#6a5636') + seg(170, .66, 1, '#6a5636') + seg(26, 0, 1, '#5cc6c8') + seg(66, .33, 1, '#5cc6c8') + seg(138, .66, 1, '#5cc6c8');
  const lb = (x, y, t, a, fs) => { const q = back((k - a) / .08); return k < a ? '' : `<g transform="translate(${x},${y}) scale(${f1(Math.max(.01, q))})"><text text-anchor="middle" font-family="BB" font-size="${fs}" fill="#fff" stroke="#06201c" stroke-width="14" paint-order="stroke" letter-spacing="3">${t}</text></g>`; };
  return s + lb(560, 440, 'CREEK', .06, 100) + lb(270, 830, 'STREAM', .42, 130) + lb(800, 1180, 'RIVER', .74, 180);
};
SC.caiman = (S, st, u, T) => {
  let s = jungleBg(T, { night: true, seed: 9 }) + lg('cw', [[0, '#2f5a86'], [1, '#0a1a30']]) + `<rect x="-200" y="900" width="1480" height="1300" fill="url(#cw)"/>`;
  const rip = (n, y0) => { let q = ''; for (let i = 0; i < n; i++) { const x = fr(i * .37 + T * .04) * 1200 - 60, y = y0 + (i * 97) % 600; q += `<path d="M${f1(x)} ${y} q50 12 100 0" stroke="#9cc4ee" stroke-width="5" fill="none" opacity=".4"/>`; } return q; };
  s += rip(16, 940);
  const cai = (x, y, sc, f) => `<g transform="translate(${f1(x)},${f1(y + 6 * Math.sin(T * 2 + x))}) scale(${f ? -sc : sc},${sc})"><path d="M-560 0 L-520 -26 L-470 -8 L-420 -40 L-360 -14 L-300 -52 L-240 -20 L-170 -60 L-110 -26 L-40 -60 Q20 -110 70 -70 Q130 -62 330 -40 Q372 -30 366 0z" fill="#16261c"/><path d="M80 -34 Q220 -26 360 -12" stroke="#0a130e" stroke-width="6" fill="none"/><path d="M130 -26 l12 20 l12 -18 l12 18 l12 -16 l12 16 l12 -14 l12 14" fill="#e9e4cf"/><circle cx="32" cy="-72" r="26" fill="#16261c"/><g filter="url(#glow)"><ellipse cx="34" cy="-74" rx="15" ry="14" fill="#ffb52e"/></g><rect x="31" y="-86" width="6" height="24" rx="3" fill="#120c02"/><path d="M-580 4 H390" stroke="#9cc4ee" stroke-width="7" opacity=".6"/></g>`;
  if (!S.swim) s += cai(lerp(330, 500, u), 1090, 1.15) + cai(850, 985, .5, true);
  else {
    s += cai(lerp(950, 860, u), 990, .5, true);
    s += char({ who: 'girl', x: 480, y: 1400, s: 1.35, expr: 'scared', hurt: true, look: .9, armL: 1.3 + .5 * Math.sin(T * 6), armR: 1.3 + .5 * Math.sin(T * 6 + 2.5), ph: 1 }, T);
    s += `<path d="M-200 ${f1(1210 + 8 * Math.sin(T * 3))} Q170 1190 540 1212 T1280 1206 V2200 H-200z" fill="#15304f"/><path d="M-200 ${f1(1210 + 8 * Math.sin(T * 3))} Q170 1190 540 1212 T1280 1206" stroke="#bcdcff" stroke-width="7" fill="none"/>` + rip(9, 1280) + cai(lerp(-60, 90, u), 1420, .75);
  }
  return s;
};
SC.boat = (S, st, u, T) => {
  let s = jungleBg(T, { day: true, seed: 23 }) + lg('bw', [[0, '#8fdcd0'], [1, '#2f7f86']]) + `<path d="M-200 1060 Q540 1010 1280 1080 V2200 H-200z" fill="#8a6f45"/><path d="M-200 1130 Q540 1080 1280 1150 V2200 H-200z" fill="url(#bw)"/>`;
  s += `<circle cx="540" cy="960" r="560" fill="url(#amberglow)" opacity=".55"/>`;
  s += `<g transform="translate(540,${f1(1080 + 9 * Math.sin(T * 2))}) rotate(${f1(1.5 * Math.sin(T * 1.6))})"><path d="M-430 -110 Q0 -40 430 -130 Q370 90 240 110 L-250 110 Q-380 80 -430 -110z" fill="#8a4f2c"/><path d="M-430 -110 Q0 -40 430 -130 L400 -84 Q0 6 -408 -66z" fill="#b8743f"/><path d="M-370 10 Q0 70 380 0 M-330 60 Q0 104 330 56" stroke="#5f341c" stroke-width="8" fill="none"/><path d="M-200 -72 V-40 H220 V-84z" fill="#5f341c"/></g>`;
  s += `<path d="M130 1010 Q60 940 40 830" stroke="#d8c79a" stroke-width="9" fill="none"/>`;
  for (let i = 0; i < 9; i++) { const x = fr(i * .37 + T * .05) * 1200 - 60; s += `<path d="M${f1(x)} ${1230 + i * 60} q60 14 120 0" stroke="#eafff8" stroke-width="6" fill="none" opacity=".6"/>`; }
  return s + jungleFg(T, { day: true });
};
function hutBg(T, warm) {
  let s = lg('hb', [[0, '#3a2818'], [1, '#1a120c']]) + FULL('url(#hb)'); for (let i = 0; i < 10; i++) s += R4(-60 + i * 125, 420, 108, 1100, i % 2 ? '#5c4228' : '#6b4d30', 'rx="20"');
  s += `<path d="M-200 -200 H1280 V430 Q540 300 -200 430z" fill="#2a1d12"/>`; for (let i = 0; i < 16; i++) s += leaf(-40 + i * 78, 250, 260, 38, 78 + 24 * Math.sin(i * 2) + 2 * Math.sin(T + i), i % 2 ? '#8a7440' : '#a08a50', '#0003');
  return s + `<circle cx="${warm ? 860 : 220}" cy="700" r="640" fill="url(#amberglow)" opacity="${f1((warm ? .6 : .3) + .05 * Math.sin(T * 9))}"/>`;
}
SC.hut = (S, st, u, T) => {
  let s = jungleBg(T, { day: true, seed: 29 });
  s += `<path d="M430 1500 Q500 1400 540 1300 L640 1300 Q680 1420 760 1500 L820 2100 H280z" fill="#a08a5a"/>`;
  for (const x of [230, 850]) s += R4(x - 18, 760, 36, 620, '#5c4228');
  s += `<rect x="250" y="1120" width="600" height="40" fill="#6b4d30"/><rect x="250" y="1160" width="600" height="180" fill="#2a1d12" opacity=".65"/><rect x="250" y="800" width="600" height="320" fill="#1a120c" opacity=".7"/>`;
  s += `<path d="M90 830 L540 470 L990 830 L900 880 Q540 760 180 880z" fill="#8a7440"/>`; for (let i = 0; i < 18; i++) s += leaf(130 + i * 48, 640 + Math.abs(i - 8.5) * 22, 250, 34, 90 + (i - 8.5) * 5, i % 2 ? '#a08a50' : '#776234', '#0003');
  return s + `<rect x="640" y="1010" width="90" height="112" rx="10" fill="#c23a2e" filter="url(#glowS)"/>` + jungleFg(T, { day: true });
};
SC.can = (S, st, u, T) => {
  let s = hutBg(T) + `<rect x="-200" y="1180" width="1480" height="900" fill="#4a3420"/><rect x="-200" y="1180" width="1480" height="16" fill="#7a5a38"/>`;
  s += `<g transform="translate(540,900)" filter="url(#shad)"><rect x="-200" y="-230" width="400" height="510" rx="34" fill="#c23a2e"/><rect x="60" y="-230" width="140" height="510" rx="34" fill="#96281e"/><path d="M-150 -170 L150 220 M150 -170 L-150 220" stroke="#96281e" stroke-width="14"/><rect x="-120" y="-330" width="180" height="110" rx="26" fill="none" stroke="#c23a2e" stroke-width="32"/><rect x="100" y="-290" width="74" height="74" rx="14" fill="#e9c14a"/><rect x="-170" y="-50" width="340" height="130" rx="12" fill="#f4f1ea"/><text x="0" y="46" text-anchor="middle" font-family="BB" font-size="104" fill="#96281e" letter-spacing="4">GASOLINE</text></g>`;
  return s;
};
SC.men = (S, st, u, T) => {
  let s = `<g>${hutBg(T, true)}</g>` + lg('dr', [[0, '#1a2a4c'], [1, '#0c1a30']]) + `<rect x="80" y="440" width="920" height="1500" fill="url(#dr)"/>`;
  const k = ease(st / .8);
  s += `<circle cx="540" cy="1080" r="640" fill="url(#amberglow)" opacity="${f1(.75 + .06 * Math.sin(T * 11))}"/>`;
  s += char({ who: 'm2', x: lerp(120, 250, k), y: 1490, s: 1.08, long: true, expr: 'shock', look: 0, ph: 2 }, T) + char({ who: 'm3', x: lerp(980, 840, k), y: 1490, s: 1.08, long: true, expr: 'shock', look: 0, ph: 3 }, T);
  s += char({ who: 'm1', x: 540, y: lerp(1500, 1560, k), s: lerp(1.15, 1.3, k), long: true, expr: 'shock', armR: 0, ph: 1 }, T);
  s += `<g transform="translate(${f1(760)},${f1(1330 + 6 * Math.sin(T * 3))}) rotate(${f1(5 * Math.sin(T * 3))})"><path d="M-40 -60 Q0 -130 40 -60" stroke="#c7ccd6" stroke-width="9" fill="none"/><rect x="-48" y="-60" width="96" height="130" rx="18" fill="#ffe2a0" filter="url(#glow)"/><rect x="-56" y="62" width="112" height="26" rx="8" fill="#3a2a1c"/><rect x="-56" y="-72" width="112" height="22" rx="8" fill="#3a2a1c"/></g>`;
  for (const x of [40, 1040]) s += R4(x - 44, 380, 88, 1700, '#4a3420');
  return s;
};
SC.candles = (S, st, u, T) => {
  let s = lg('cd', [[0, '#0a1020'], [1, '#1c1a2c']]) + FULL('url(#cd)');
  let n = 0; for (let r = 0; r < 7; r++) for (let c = 0; c < 13; c++) { const sc = .5 + r * .1, x = 540 + (c - 6) * (68 + r * 13), y = 560 + r * 104 + (c % 2) * 14, f = .85 + .15 * Math.sin(T * 9 + n * 1.7); n++; s += `<g transform="translate(${f1(x)},${y}) scale(${sc.toFixed(2)})"><circle cy="-34" r="${f1(64 * f)}" fill="url(#amberglow)" opacity=".6"/><rect x="-15" y="0" width="30" height="78" rx="6" fill="#f3ead2"/><path d="M0 ${f1(-46 * f)} Q16 -14 0 0 Q-16 -14 0 ${f1(-46 * f)}z" fill="#ffd27a"/></g>`; }
  return s; // 7 x 13 = 91 candles
};
SC.split = (S, st, u, T) => {
  const k = ease(st / .4), d = (1 - k) * 600;
  let s = FULL('#05070d');
  s += `<clipPath id="sa"><path d="M-200 -200 H1280 V780 L-200 940z"/></clipPath><clipPath id="sb"><path d="M-200 960 L1280 800 V2200 H-200z"/></clipPath>`;
  s += `<g transform="translate(${f1(-d)},0)"><g clip-path="url(#sa)"><g transform="translate(0,-420)">${jungleBg(T, { seed: 17 })}</g><g transform="translate(540,775) rotate(-6) scale(.5)">${seatRow(T)}</g></g></g>`;
  s += `<g transform="translate(${f1(d)},0)"><g clip-path="url(#sb)"><g transform="translate(0,40)">${SC.creek({ w: .5 }, st, u, T)}</g></g></g><path d="M-200 950 L1280 790" stroke="#f4f1ea" stroke-width="14"/>`;
  const lb = (y, t, c, a) => { const q = back((st - a) / .3); return st < a ? '' : `<g transform="translate(540,${y}) scale(${f1(Math.max(.01, q))})"><text text-anchor="middle" font-family="BB" font-size="150" fill="${c}" stroke="#0a0c14" stroke-width="16" paint-order="stroke" letter-spacing="4">${t}</text></g>`; };
  return s + lb(420, 'WAIT', '#ff4058', .3) + lb(1140, 'FOLLOW THE WATER', '#40dcc8', .5);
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
