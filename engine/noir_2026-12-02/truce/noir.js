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
  if (o.cap === 'brit') s += `<g transform="translate(0,-30)"><path d="M-136 -404 Q-150 -500 0 -512 Q150 -500 136 -404z" fill="#8a7a4c"/><path d="M-124 -412 H124 V-376 H-124z" fill="#6e6038"/><path d="M-104 -378 Q0 -340 104 -378 L92 -352 Q0 -322 -92 -352z" fill="#4a3f26"/><circle cx="0" cy="-404" r="15" fill="#e0b64a"/></g>`;
  if (o.cap === 'ger') s += `<path d="M-128 -384 Q-128 -500 0 -506 Q128 -500 128 -384z" fill="#59605a"/><path d="M-140 -388 H140 V-362 Q0 -340 -140 -362z" fill="#3f4641"/><path d="M-14 -500 L0 -574 L14 -500z" fill="#c9a24a"/><circle cx="0" cy="-430" r="24" fill="#c9a24a"/>`;
  if (o.cap === 'gen') s += `<path d="M-150 -410 Q-160 -510 0 -520 Q160 -510 150 -410z" fill="#7a3a34"/><path d="M-126 -416 H126 V-376 H-126z" fill="#b5303c"/><path d="M-108 -378 Q0 -336 108 -378 L96 -348 Q0 -318 -96 -348z" fill="#1c1a18"/><circle cx="0" cy="-430" r="20" fill="#f0c75a"/>`;
  if (o.cap === 'chef') s += `<path d="M-108 -400 V-470 Q-170 -520 -110 -566 Q-60 -620 0 -580 Q60 -620 110 -566 Q170 -520 108 -470 V-400z" fill="#f4f1ea"/><path d="M-108 -400 V-448 H108 V-400z" fill="#d9d4c8"/>`;
  if (o.stache) s += `<path d="M-66 -276 Q-34 -308 0 -290 Q34 -308 66 -276 Q34 -272 0 -280 Q-34 -272 -66 -276z" fill="${o.stache}"/>`;
  if (o.scarf) s += `<rect x="-92" y="-252" width="184" height="44" rx="20" fill="${o.scarf}"/><rect x="34" y="-226" width="42" height="120" rx="14" fill="${o.scarf}"/>`;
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
  if (!['rosa','lily','dad','girl','mom','adult','m1','m2','m3','brit','ger','gen','cook','cookd','dv'].includes(o.who)) s += `<path d="M-22 -232 L-26 -150 M22 -232 L26 -150" stroke="#e8edf3" stroke-width="7" stroke-linecap="round"/><path d="M-60 -246 Q0 -200 60 -246" fill="none" stroke="${c.topD}" stroke-width="10"/>`;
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
// ---------------- Christmas Truce 1914 scenes ----------------
CH.brit = { skin: '#f1c09a', skinD: '#d9a27c', top: '#9a8a56', topD: '#7a6c40', hair: '#5a3a22' };
CH.ger = { skin: '#f3c9a8', skinD: '#dba985', top: '#6d7a78', topD: '#525e5c', hair: '#c9a25a' };
CH.gen = { skin: '#eab08c', skinD: '#cf9370', top: '#8a7a4c', topD: '#6a5c38', hair: '#cfcfcf' };
const brit = (o, T) => char({ who: 'brit', cap: 'brit', scarf: '#6a8a5a', long: true, ...o }, T), ger = (o, T) => char({ who: 'ger', cap: 'ger', scarf: '#8a5a4a', long: true, ...o }, T);
function nsky(T, m = 'night') {
  const c = { night: [['0', '#050a1c'], ['.5', '#12224a'], ['1', '#35528a']], day: [['0', '#8fb0cc'], ['.6', '#cfdde6'], ['1', '#f3e9dc']], dawn: [['0', '#2a2f58'], ['.45', '#8a5a78'], ['.7', '#f0a878']], war: [['0', '#12080c'], ['.6', '#5a1c1c'], ['1', '#d8602c']] }[m];
  let s = lg('nk' + m, c) + FULL(`url(#nk${m})`);
  if (m === 'night') { const R = rnd(21); for (let i = 0; i < 70; i++) s += `<circle cx="${f1(R() * 1080)}" cy="${f1(R() * 850)}" r="${f1(1.5 + R() * 2.5)}" fill="#eaf0ff" opacity="${f1(.35 + .5 * Math.abs(Math.sin(T * 1.5 + i)))}"/>`; s += `<circle cx="850" cy="600" r="240" fill="url(#coldglow)"/><circle cx="850" cy="600" r="74" fill="#f2f4ff"/><circle cx="826" cy="582" r="15" fill="#d3daf0"/><circle cx="872" cy="622" r="20" fill="#d3daf0"/>`; }
  return s;
}
function snow(T, n = 60, op = .8) { const R = rnd(77); let s = `<g fill="#fff" opacity="${op}">`; for (let i = 0; i < n; i++) { const z = .5 + R(), x = fr(R() + Math.sin(T * .5 + i) * .01 + T * .015) * 1160 - 40, y = fr(R() + T * .1 * z) * 2000 - 40; s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(3 + 4 * z)}"/>`; } return s + '</g>'; }
function wire(y, c, sc = 1) { let s = ''; for (let i = 0; i < 5; i++) { const x = -40 + i * 290; s += `<path d="M${x} ${y + 40 * sc} l${26 * sc} ${-190 * sc} M${x + 60 * sc} ${y + 40 * sc} l${-46 * sc} ${-190 * sc}" stroke="${c}" stroke-width="${15 * sc}" stroke-linecap="round"/>`; } for (let k = 0; k < 2; k++) { let p = `M-60 ${y - 110 * sc + k * 60 * sc}`; for (let i = 0; i < 14; i++) p += ` q45 ${(i % 2 ? -36 : 36) * sc} 90 0`; s += `<path d="${p}" stroke="${c}" stroke-width="${5 * sc}" fill="none"/>`; } return s; }
function xtree(x, y, s, T) {
  let g = `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><rect x="-16" y="-30" width="32" height="60" fill="#5a3d24"/>`;
  for (let i = 0; i < 4; i++) { const w = 170 - i * 36, yy = -20 - i * 82; g += `<path d="M${-w} ${yy} Q${-w * .4} ${yy - 16} 0 ${yy - 150} Q${w * .4} ${yy - 16} ${w} ${yy} Q${w * .5} ${yy + 26} 0 ${yy + 10} Q${-w * .5} ${yy + 26} ${-w} ${yy}z" fill="${i % 2 ? '#2c6a4a' : '#235a3e'}"/><path d="M${-w * .85} ${yy} Q0 ${yy + 22} ${w * .85} ${yy}" stroke="#eef4ff" stroke-width="9" fill="none" opacity=".8"/>`; }
  const P = [[-130, -40], [-50, -30], [50, -34], [130, -44], [-90, -122], [0, -112], [92, -126], [-54, -204], [56, -206], [0, -290]];
  P.forEach(([a, b], i) => { const f = .85 + .2 * Math.sin(T * 10 + i * 2.1); g += `<circle cx="${a}" cy="${b - 34}" r="${f1(54 * f)}" fill="url(#amberglow)"/><rect x="${a - 6}" y="${b - 24}" width="12" height="30" fill="#f6efdc"/><path d="M${a} ${f1(b - 24 - 28 * f)} q10 18 0 28 q-10 -10 0 -28z" fill="#ffe08a"/>`; });
  return g + '</g>';
}
const gline = (T, y, lights, c = '#0b1430') => { let s = `<path d="M-200 ${y} Q200 ${y - 34} 540 ${y - 12} T1280 ${y - 20} V2200 H-200z" fill="${c}"/>`; for (let i = 0; i < 22; i++) s += `<ellipse cx="${-30 + i * 54}" cy="${y - 22 + (i % 3) * 6}" rx="34" ry="17" fill="${c}"/>`; if (lights) for (let i = 0; i < 6; i++) s += xtree(100 + i * 178, y - 24, .3, T + i); return s; };
SC.nml = (S, st, u, T) => {
  const hz = 1010; let s = nsky(T) + gline(T, hz, S.lights || S.title);
  s += lg('sn', [[0, '#54709f'], [1, '#c3d3ec']]) + `<path d="M-200 ${hz + 24} Q300 ${hz - 6} 700 ${hz + 26} T1280 ${hz + 10} V2200 H-200z" fill="url(#sn)"/>`;
  for (const [x, y, r] of [[220, 1150, 90], [820, 1220, 130], [420, 1420, 170]]) s += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .24}" fill="#3a5080" opacity=".55"/><path d="M${x - r} ${y} Q${x} ${y - r * .34} ${x + r} ${y}" stroke="#eaf1ff" stroke-width="7" fill="none" opacity=".7"/>`;
  if (S.man) { const k = lerp(S.man[0], S.man[1], u), sc = S.close ? lerp(.8, 1, u) : .34 + .2 * k, y = S.close ? 1530 : hz + 120 - 90 * (1 - clamp(k * 2)) + k * 150;
    s += `<clipPath id="mc"><rect x="-200" y="-200" width="1480" height="${S.close ? 2400 : f1(200 + Math.max(hz + 20, y + 10))}"/></clipPath><ellipse cx="540" cy="${f1(y - 300 * sc)}" rx="${520 * sc}" ry="${560 * sc}" fill="url(#coldglow)"/><g clip-path="url(#mc)">${ger({ x: 540 + Math.sin(T * 4) * 6, y, s: sc, expr: 'worried', armL: 3.4 + .1 * Math.sin(T * 3), armR: 3.4 + .1 * Math.sin(T * 3 + 1), mouth: 'line' }, T)}</g>`;
    if (!S.close && y > hz + 60) s += `<ellipse cx="540" cy="${f1(y + 6)}" rx="${f1(230 * sc)}" ry="${f1(34 * sc)}" fill="#c3d3ec"/>`; }
  s += `<g filter="url(#b3)">${wire(1700, '#0a1022', 1.5)}</g>` + snow(T);
  if (S.title) s += `<g transform="rotate(-2 540 420)"><text x="540" y="420" text-anchor="middle" font-family="BB" font-size="112" fill="#fff" stroke="#0a0c14" stroke-width="16" paint-order="stroke" letter-spacing="2">WHY DID <tspan fill="#ffc43c">NOBODY SHOOT?</tspan></text></g>`;
  return s;
};
function trenchBg(T, day) {
  let s = nsky(T, day ? 'day' : 'night') + `<path d="M-200 780 Q540 730 1280 780 V2200 H-200z" fill="#33291f"/>`;
  for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) s += `<rect x="${-90 + i * 140 + (r ? 70 : 0)}" y="${700 + r * 66}" width="150" height="74" rx="34" fill="${r ? '#8a7a5c' : '#9c8b6a'}"/><path d="M${-70 + i * 140 + (r ? 70 : 0)} ${712 + r * 66} q55 -22 110 0" stroke="#f0f5ff" stroke-width="${r ? 5 : 13}" fill="none" stroke-linecap="round"/>`;
  for (let i = 0; i < 9; i++) s += R4(-140 + i * 160, 850, 146, 1100, i % 2 ? '#4a3a2a' : '#54422f', 'rx="6"') + R4(-140 + i * 160, 1180, 146, 16, '#2c2218');
  return s + `<path d="M-200 1720 Q540 1690 1280 1720 V2200 H-200z" fill="#c9d6ea"/>`;
}
const breath = (x, y, T, r = 1) => { let s = ''; for (let i = 0; i < 4; i++) { const p = fr(T * .5 + i / 4); s += `<circle cx="${f1(x + p * 130 * r)}" cy="${f1(y - p * 60 * r)}" r="${f1((14 + p * 46) * r)}" fill="#eaf2ff" opacity="${f1(.3 * (1 - p))}"/>`; } return s; };
SC.trench = (S, st, u, T) => {
  let s = trenchBg(T);
  if (S.lights) s += `<g>${xtree(180, 712, .42, T)}${xtree(540, 700, .42, T + 1)}${xtree(900, 712, .42, T + 2)}</g>`;
  s += brit({ x: 540, y: 1640, s: 1.6, expr: S.expr || 'neutral', back: S.back, look: .3 * Math.sin(T * 1.5), ph: 1 }, T);
  if (S.back) s += `<path d="M348 1100 Q330 860 540 850 Q750 860 732 1100 Q700 1230 540 1236 Q380 1230 348 1100z" fill="#5a3a22"/><path d="M322 840 Q300 700 540 678 Q780 700 758 840 Q740 900 540 912 Q340 900 322 840z" fill="#8a7a4c"/>`; else s += breath(600, 1190, T);
  return s + `<g transform="translate(880,1230) rotate(9)"><rect x="-16" y="-430" width="24" height="480" rx="10" fill="#3a3f4a"/><path d="M-28 -120 H24 L40 520 H-44z" fill="#6b4a2c"/></g>` + snow(T);
};
SC.blast = (S, st, u, T) => {
  let s = nsky(T, 'war'); const R = rnd(4);
  for (let i = 0; i < 5; i++) { const p = fr(T * .8 + i * .37), x = 120 + i * 210; s += `<circle cx="${x}" cy="1000" r="${f1(260 * ease(p))}" fill="url(#amberglow)" opacity="${f1(1 - p)}"/>`; }
  for (let i = 0; i < 9; i++) s += cloud(fr(R() + T * .02) * 1300 - 100, 380 + R() * 480, 130 + 80 * R(), ['#2a1418', '#3c1c1c', '#54261e'][i % 3], .75);
  const p = ease(st / .7); s += flames(330, 1090, 420, 560 * p, T, 5);
  for (let i = 0; i < 26; i++) { const a = -Math.PI * R(), r = 760 * p * (.4 + R()); s += `<circle cx="${f1(540 + Math.cos(a) * r)}" cy="${f1(1080 + Math.sin(a) * r + 300 * p * p * R())}" r="${f1(8 + 16 * R())}" fill="#1a0e0c"/>`; }
  s += `<path d="M-200 1080 Q300 1030 620 1090 T1280 1050 V2200 H-200z" fill="#140b0c"/><path d="M130 1080 L150 760 L120 690 M150 830 L210 760 M940 1080 L925 720 L960 650 M925 850 L860 780" stroke="#140b0c" stroke-width="26" fill="none" stroke-linecap="round"/>`;
  return s + `<g filter="url(#b3)">${wire(1640, '#050304', 1.5)}</g>`;
};
SC.crosses = (S, st, u, T) => {
  let s = nsky(T, 'dawn') + `<path d="M-200 700 H1280 V2200 H-200z" fill="#a9b4cc"/><rect x="-200" y="700" width="1480" height="260" fill="#f0b890" opacity=".35"/>`;
  for (let r = 0; r < 11; r++) { const k = r / 10, sc = .16 + .95 * k * k, y = 730 + 900 * k * k, n = Math.ceil(620 / (150 * sc)) + 1; for (let c = -n; c <= n; c++) { const x = 540 + (c + (r % 2) / 2) * 210 * sc; if (x < -120 || x > 1200) continue; s += `<g transform="translate(${f1(x)},${f1(y)}) scale(${sc.toFixed(2)})"><ellipse cx="30" cy="8" rx="80" ry="14" fill="#5d6a8a" opacity=".5"/><path d="M-13 0 V-190 H13 V0z M-62 -146 H62 V-120 H-62z" fill="#5a4430"/><path d="M-62 -148 H62 M-13 -192 H13" stroke="#fff" stroke-width="11" stroke-linecap="round"/></g>`; } }
  return s + snow(T, 50);
};
SC.cross = (S, st, u, T) => {
  let s = nsky(T); const L = 'M-200 1000 H150 V1300 H390 V1000 H690 V1300 H930 V1000 H1280 V2200 H-200z';
  s += `<path d="${L}" fill="#3a2d20"/><path d="M-200 1000 H150 M390 1000 H690 M930 1000 H1280" stroke="#dfe9fa" stroke-width="22"/>`;
  for (const x of [150, 390, 690, 930]) for (let i = 0; i < 2; i++) s += `<rect x="${x - 42}" y="${950 - i * 40}" width="84" height="46" rx="20" fill="#9c8b6a"/>`;
  s += brit({ x: 270, y: 1296, s: .68, long: false, look: .8, expr: 'worried' }, T) + ger({ x: 810, y: 1296, s: .68, long: false, look: -.8, expr: 'worried', ph: 2 }, T);
  const k = ease(st / .5); s += `<path d="M${540 - 150 * k} 780 H${540 + 150 * k}" stroke="#ffc43c" stroke-width="12"/><path d="M${540 - 150 * k} 745 v70 M${540 + 150 * k} 745 v70" stroke="#ffc43c" stroke-width="12"/><text x="540" y="715" text-anchor="middle" font-family="BB" font-size="170" fill="#ffc43c" stroke="#120c02" stroke-width="12" paint-order="stroke" opacity="${f1(k)}">30 YARDS</text>`;
  const lb = (x, t, c) => `<rect x="${x - 130}" y="1350" width="260" height="70" rx="35" fill="#0a0e18" stroke="${c}" stroke-width="4"/><text x="${x}" y="1402" text-anchor="middle" font-family="BB" font-size="54" fill="#fff" letter-spacing="3">${t}</text>`;
  return s + snow(T, 40);
};
SC.tree = (S, st, u, T) => nsky(T) + `<circle cx="540" cy="820" r="700" fill="url(#amberglow)" opacity=".55"/><path d="M-200 1160 Q540 1110 1280 1160 V2200 H-200z" fill="#33291f"/>` + Array.from({ length: 9 }, (_, i) => `<rect x="${-90 + i * 140}" y="${1090 + (i % 2) * 14}" width="152" height="84" rx="36" fill="#8a7a5c"/><path d="M${-66 + i * 140} ${1102 + (i % 2) * 14} q52 -22 104 0" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round"/>`).join('') + xtree(540, 1090, 1.75, T) + xtree(110, 1090, .8, T + 1) + xtree(970, 1090, .8, T + 2) + snow(T);
SC.sing = (S, st, u, T) => {
  const g = S.side !== 'brit', f = g ? ger : brit; let s = trenchBg(T);
  s += `<circle cx="540" cy="1000" r="800" fill="url(#amberglow)" opacity=".5"/>` + (g ? xtree(130, 712, .5, T) + xtree(950, 712, .5, T + 1) : '');
  const a = { expr: 'worried', mouth: 'open', talk: true };
  if (S.side === 'solo') s += f({ x: 540, y: 1620, s: 1.55, ...a, armR: 3 + .2 * Math.sin(T * 6), armL: .2 }, T);
  else { s += f({ x: 215, y: 1560, s: 1.02, ...a, ph: 2 }, T + .13) + f({ x: 865, y: 1560, s: 1.02, ...a, ph: 3 }, T + .21) + f({ x: 540, y: 1650, s: 1.25, ...a, ph: 1 }, T);
    for (let i = 0; i < 5; i++) { const p = fr(T * .35 + i / 5), x = 200 + i * 170 + 40 * Math.sin(T * 2 + i); s += `<g transform="translate(${f1(x)},${f1(860 - p * 480)}) rotate(${f1(12 * Math.sin(T * 2 + i))})" opacity="${f1(Math.sin(p * Math.PI))}" fill="#ffd98a"><ellipse cx="-14" cy="0" rx="24" ry="17"/><rect x="3" y="-92" width="9" height="92"/><path d="M3 -92 q40 10 38 52 q-12 -22 -38 -24z"/></g>`; } }
  return s + snow(T);
};
SC.peek = (S, st, u, T) => {
  const k = S.up ? 1 : lerp(.15, .8, eio(u)); let s = nsky(T);
  s += `<g transform="translate(0,${f1(lerp(330, S.up ? -30 : 60, k))})">${brit({ x: 540, y: 1290, s: 1.5, expr: S.up ? 'calm' : 'scared', look: .4 * Math.sin(T * 5), mouth: S.up ? 'smile' : 'wavy' }, T)}</g>`;
  s += `<path d="M-200 1130 V2200 H1280 V1130z" fill="#33291f"/>`; for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) s += `<rect x="${-120 + i * 230 - (r % 2) * 110}" y="${1070 + r * 118}" width="246" height="130" rx="56" fill="${['#a39270', '#8a7a5c', '#776849'][r]}"/>${r ? '' : `<path d="M${-80 + i * 230} 1086 q82 -34 166 0" stroke="#fff" stroke-width="22" fill="none" stroke-linecap="round"/>`}`;
  if (!S.up) { const x = 540 + 60 * Math.sin(T * 2.4), y = 780 + 34 * Math.cos(T * 1.9); s += `<g stroke="#ff4058" stroke-width="8" fill="none" filter="url(#glowS)" transform="translate(${f1(x)},${f1(y)})"><circle r="150"/><path d="M-200 0 h110 M90 0 h110 M0 -200 v110 M0 90 v110"/></g>`; }
  return s + snow(T);
};
function fieldBg(T, m = 'day') { return nsky(T, m) + `<path d="M-200 900 Q300 870 700 905 T1280 890 V2200 H-200z" fill="${m === 'dawn' ? '#b9a9c0' : '#dfe8f1'}"/><path d="M70 900 L84 640 L54 580 M84 710 L140 650 M1010 900 L996 610 L1030 550 M996 730 L940 660" stroke="#5a5a62" stroke-width="20" fill="none" stroke-linecap="round"/>`; }
SC.field = (S, st, u, T) => {
  let s = fieldBg(T, S.dawn ? 'dawn' : 'day');
  if (S.dawn) return s + gline(T, 1000, false, '#4a3f58') + wire(1500, '#2a2438', 1.2);
  if (S.many) { for (let r = 0; r < 12; r++) { const k = r / 11, sc = .09 + .34 * k * k, y = 930 + 850 * k * k, st2 = 400 * sc + 14; for (let x = -40 + (r % 2) * st2 / 2, c = 0; x < 1130; x += st2, c++) { const g = (c + r) % 2, col = g ? '#6d7a78' : '#9a8a56', b = Math.sin(T * 3 + c * 1.3 + r) * 8; s += `<g transform="translate(${f1(x)},${f1(y)}) scale(${sc.toFixed(2)}) translate(0,${f1(b)})"><path d="M-150 60 L-140 -170 Q-130 -236 -60 -242 L60 -242 Q130 -236 140 -170 L150 60Z" fill="${col}"/><circle cy="-340" r="112" fill="#f1c09a"/><path d="M-124 -360 Q-124 -480 0 -484 Q124 -480 124 -360z" fill="${g ? '#4a524d' : '#7a6c40'}"/></g>`; } } return s + snow(T, 40); }
  const d = lerp(420, 210, u), w = i => Math.abs(Math.sin(T * 5 + i)) * 12;
  [[-150, 1180, .52], [150, 1240, .6], [0, 1470, .82]].forEach(([dx, y, sc], i) => { s += brit({ x: 540 - d - 60 + dx * .7, y: y - w(i), s: sc, expr: 'worried', look: .8, armL: .3 * Math.sin(T * 5 + i), armR: 2.8, ph: i }, T) + ger({ x: 540 + d + 60 - dx * .7, y: y - w(i + 2), s: sc, expr: 'worried', look: -.8, armL: 2.8, armR: .3 * Math.sin(T * 5 + i), ph: i + 3 }, T); });
  return s + snow(T, 40);
};
SC.meet = (S, st, u, T) => {
  let s = fieldBg(T); for (let i = 0; i < 9; i++) s += silPerson(60 + i * 122, 1010 + (i % 3) * 18, .24, i % 2 ? '#8a9690' : '#a89c74', .8);
  const g = S.gap ? lerp(330, 262, eio(u)) : 262, sh = S.shake2 ? Math.sin(T * 13) * 12 : 0;
  s += brit({ x: 540 - g, y: 1600, s: 1.25, expr: S.gap ? 'worried' : 'calm', look: .9, ph: 1 }, T) + ger({ x: 540 + g, y: 1600, s: 1.25, expr: S.gap ? 'worried' : 'calm', look: -.9, ph: 2.4 }, T);
  if (S.shake2) s += `<path d="M430 1400 Q470 1440 540 ${f1(1432 + sh)}" stroke="#7a6c40" stroke-width="74" fill="none" stroke-linecap="round"/><path d="M650 1400 Q610 1440 545 ${f1(1432 + sh)}" stroke="#525e5c" stroke-width="74" fill="none" stroke-linecap="round"/><ellipse cx="524" cy="${f1(1432 + sh)}" rx="50" ry="40" fill="#f1c09a"/><ellipse cx="560" cy="${f1(1430 + sh)}" rx="44" ry="37" fill="#f3c9a8"/><path d="M536 ${f1(1408 + sh)} v46 M552 ${f1(1406 + sh)} v48" stroke="#d9a27c" stroke-width="5"/>`;
  return s + breath(420, 1180, T, .8) + snow(T, 50);
};
SC.swap = (S, st, u, T) => {
  let s = lg('sw', [[0, '#5a4630'], [1, '#2a2016']]) + FULL('url(#sw)'); const it = [
    ['BUTTONS', `<circle r="78" fill="#d9ad4a"/><circle r="58" fill="none" stroke="#a87c28" stroke-width="8"/><path d="M0 -40 L12 -12 L42 -12 L18 8 L28 38 L0 20 L-28 38 L-18 8 L-42 -12 L-12 -12z" fill="#a87c28"/>`],
    ['HATS', `<g transform="translate(0,440)"><path d="M-128 -384 Q-128 -500 0 -506 Q128 -500 128 -384z" fill="#59605a"/><path d="M-140 -388 H140 V-362 Q0 -340 -140 -362z" fill="#3f4641"/><path d="M-14 -500 L0 -574 L14 -500z" fill="#c9a24a"/><circle cx="0" cy="-430" r="24" fill="#c9a24a"/></g>`],
    ['TOBACCO', `<rect x="-120" y="-70" width="240" height="140" rx="18" fill="#c9a24a"/><rect x="-100" y="-52" width="200" height="104" rx="10" fill="none" stroke="#8a6a24" stroke-width="7"/><circle r="36" fill="#8a6a24"/>`],
    ['FOOD', `<path d="M-130 40 Q-140 -70 0 -76 Q140 -70 130 40 Q0 70 -130 40z" fill="#b9793c"/><path d="M-70 -46 l30 70 M-10 -60 l24 80 M50 -52 l20 66" stroke="#8a5426" stroke-width="11" stroke-linecap="round"/>`]];
  it.forEach(([t, g], i) => { const k = back((st - i * .16) / .3), x = 290 + (i % 2) * 500, y = 600 + Math.floor(i / 2) * 450; if (st > i * .16) s += `<g transform="translate(${x},${y}) scale(${f1(Math.max(.01, k))}) rotate(${f1((i % 2 ? 4 : -4) + 2 * Math.sin(T * 2 + i))})" filter="url(#shad)"><rect x="-215" y="-195" width="430" height="390" rx="20" fill="#f1e7cf"/><g transform="translate(0,-38)">${g}</g><text y="160" text-anchor="middle" font-family="BB" font-size="70" fill="#2a2016" letter-spacing="3">${t}</text></g>`; });
  return s;
};
SC.bury = (S, st, u, T) => {
  let s = fieldBg(T, 'dawn'); for (const [x, y, sc] of [[190, 1010, .5], [400, 990, .45], [680, 990, .45], [890, 1010, .5], [540, 1130, .9]]) s += `<g transform="translate(${x},${y}) scale(${sc})"><path d="M-13 0 V-230 H13 V0z M-72 -176 H72 V-148 H-72z" fill="#5a4430"/><path d="M-72 -178 H72" stroke="#fff" stroke-width="11"/><ellipse cy="10" rx="130" ry="30" fill="#8a7a78"/></g>`;
  for (const [x, w, y, sc] of [[150, 'brit', 1500, .85], [400, 'ger', 1560, .95], [680, 'brit', 1560, .95], [930, 'ger', 1500, .85]]) s += char({ who: w, x, y, s: sc, long: true, back: true, ph: x }, T * .5) + `<path d="M${x - 122 * sc} ${y - 330 * sc} Q${x - 128 * sc} ${y - 470 * sc} ${x} ${y - 474 * sc} Q${x + 128 * sc} ${y - 470 * sc} ${x + 122 * sc} ${y - 330 * sc} Q${x} ${y - 236 * sc} ${x - 122 * sc} ${y - 330 * sc}z" fill="${w === 'brit' ? '#5a3a22' : '#c9a25a'}"/>`;
  return s + snow(T, 60);
};
SC.ball = (S, st, u, T) => {
  let s = fieldBg(T); const k = fr(st / 1.1), dir = Math.floor(st / 1.1) % 2, x = dir ? lerp(820, 260, k) : lerp(260, 820, k), y = 1480 - Math.sin(k * Math.PI) * 620;
  s += `<path d="M820 930 V1010 M1010 930 V1010" stroke="#6a5a40" stroke-width="16"/>`;
  s += brit({ x: 190, y: 1500 - 30 * Math.abs(Math.sin(T * 6)), s: 1, expr: 'calm', mouth: 'open', look: .8, armL: 1.8 + .5 * Math.sin(T * 7), armR: 1.6 }, T) + ger({ x: 890, y: 1500 - 30 * Math.abs(Math.sin(T * 6 + 1.5)), s: 1, expr: 'calm', mouth: 'open', look: -.8, armL: 1.6, armR: 1.8 + .5 * Math.sin(T * 7) }, T) + ger({ x: 440, y: 1190, s: .5, expr: 'calm', armL: 3, armR: 3 }, T) + brit({ x: 680, y: 1180, s: .48, expr: 'calm', armL: 2.6, armR: 2.6 }, T);
  s += `<ellipse cx="${f1(x)}" cy="1610" rx="70" ry="14" fill="#8a9ab0" opacity=".6"/><g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(T * 400)})"><circle r="70" fill="#9a5c30"/><path d="M-70 0 H70 M-58 -38 Q0 -14 58 -38 M-58 38 Q0 14 58 38 M0 -70 V70" stroke="#5a3218" stroke-width="7" fill="none"/></g>`;
  return s + snow(T, 40);
};
SC.desk = (S, st, u, T) => {
  let s = lg('dk', [[0, '#3a2418'], [1, '#1a100a']]) + FULL('url(#dk)') + `<circle cx="820" cy="420" r="700" fill="url(#amberglow)" opacity=".5"/>`;
  s += `<g transform="translate(520,860) rotate(${f1(-5 + 3 * u)})" filter="url(#shad)"><rect x="-400" y="-420" width="800" height="840" fill="#efe3c4"/><rect x="-400" y="-420" width="800" height="120" fill="#2a2a2e"/><text y="-336" text-anchor="middle" font-family="BB" font-size="84" fill="#efe3c4" letter-spacing="8">REPORT</text>`;
  ['OUR MEN LEFT THE TRENCHES', 'SHOOK HANDS WITH THE ENEMY', 'EXCHANGED GIFTS'].forEach((t, i) => { s += `<text x="-350" y="${-190 + i * 92}" font-family="BB" font-size="64" fill="#2a2016">${t}</text>`; });
  const k = back((st - .4) / .25); if (st > .4) s += `<g transform="rotate(-10) translate(0,230) scale(${f1(Math.max(.01, 1.8 - .8 * k))})"><rect x="-300" y="-85" width="600" height="160" rx="16" fill="none" stroke="#d8283a" stroke-width="14"/><text y="36" text-anchor="middle" font-family="BB" font-size="120" fill="#d8283a" letter-spacing="5">FORBIDDEN</text></g>`;
  return s + '</g>';
};
SC.general = (S, st, u, T) => {
  let s = lg('gn', [[0, '#4a2a22'], [1, '#1c100c']]) + FULL('url(#gn)') + `<rect x="130" y="400" width="820" height="420" fill="#d8c79a"/><path d="M130 640 Q400 520 560 640 T950 560" stroke="#b5303c" stroke-width="14" fill="none"/><path d="M130 690 Q400 570 560 690 T950 610" stroke="#3a5a8a" stroke-width="14" fill="none"/><rect x="130" y="400" width="820" height="420" fill="none" stroke="#5a3a20" stroke-width="22"/>`;
  s += char({ who: 'gen', cap: 'gen', stache: '#cfcfcf', x: 540 + Math.sin(T * 40) * 3, y: 1620, s: 1.65, expr: 'angry', mouth: 'none', armR: 1.9 + .8 * Math.abs(Math.sin(T * 9)), armL: 1.2, sweat: true, blink: false }, T);
  for (const x of [300, 780]) for (let i = 0; i < 3; i++) { const p = fr(T * 1.3 + i / 3); s += `<circle cx="${f1(x + (x < 540 ? -1 : 1) * p * 130)}" cy="${f1(1030 - p * 110)}" r="${f1(16 + 40 * p)}" fill="#fff" opacity="${f1(.55 * (1 - p))}"/>`; }
  return s + `<rect x="-200" y="1560" width="1480" height="700" fill="#5a3a20"/><rect x="-200" y="1560" width="1480" height="26" fill="#7a5230"/>`;
};
SC.pistol = (S, st, u, T) => {
  let s = fieldBg(T, 'dawn') + gline(T, 1050, false, '#4a3f58'); const n = Math.min(3, Math.floor(st / .55) + 1), p = fr(st / .55) * .55, on = st < 1.65 && p < .14;
  s += brit({ x: 420, y: 1640, s: 1.4, expr: 'sad', look: .4 }, T);
  s += `<g transform="translate(700,${f1(1130 + (on ? 16 : 0))})"><path d="M-130 260 Q-40 240 26 40" stroke="#7a6c40" stroke-width="92" fill="none" stroke-linecap="round"/><circle cx="26" cy="10" r="52" fill="#f1c09a"/><rect x="6" y="-190" width="36" height="180" rx="8" fill="#3a3f4a"/><rect x="-8" y="-60" width="64" height="70" rx="16" fill="#2a2e38"/>${on ? `<circle cx="24" cy="-230" r="170" fill="url(#amberglow)"/><path d="M24 -390 L50 -260 L120 -300 L66 -210 L24 -190 L-18 -210 L-72 -300 L-2 -260z" fill="#ffe9a0" filter="url(#glow)"/>` : `<circle cx="24" cy="${f1(-230 - p * 300)}" r="${f1(30 + p * 90)}" fill="#e8e4ee" opacity="${f1(Math.max(0, .6 - p))}"/>`}</g>`;
  for (let i = 0; i < n; i++) s += `<text x="${300 + i * 240}" y="480" text-anchor="middle" font-family="BB" font-size="190" fill="#ffc43c" stroke="#120c02" stroke-width="12" paint-order="stroke">${i + 1}</text>`;
  return s;
};
SC.flag = (S, st, u, T) => {
  const b = S.side === 'brit', w = i => Math.sin(T * 4 + i) * 16; let s = fieldBg(T, 'dawn') + `<rect x="${b ? 100 : 118}" y="440" width="22" height="900" fill="#5a4430"/>${b ? '' : '<rect x="940" y="440" width="22" height="900" fill="#5a4430"/>'}`;
  s += `<g transform="translate(0,${f1(60 * (1 - ease(st / .4)))})"><path d="M122 460 Q330 ${f1(430 + w(0))} 540 ${f1(462 + w(1))} T950 ${f1(460 + w(2) * (b ? 1 : .3))} V${f1(770 + w(2) * (b ? 1 : .3))} Q740 ${f1(800 + w(1))} 540 ${f1(772 + w(1))} T122 770z" fill="#f4efe2"/><text x="536" y="${f1(660 + w(1) * .6)}" text-anchor="middle" font-family="BB" font-size="${b ? 124 : 190}" fill="${b ? '#b5303c' : '#2a3a5a'}" letter-spacing="3">${b ? 'MERRY CHRISTMAS' : 'THANK YOU'}</text></g>`;
  return s + (b ? brit : ger)({ x: 540, y: 1560, s: 1.2, expr: 'sad', armL: b ? 2.4 : 2.9, armR: b ? 0 : 2.9 }, T) + `<path d="M-200 1520 Q540 1470 1280 1520 V2200 H-200z" fill="#4a3f58"/>` + snow(T, 40);
};
SC.salute = (S, st, u, T) => {
  let s = fieldBg(T, 'dawn'); const arm = (x, d, c, sk) => `<path d="M${x + d * 165} 1370 Q${x + d * 290} 1280 ${x + d * 130} 1110" stroke="${c}" stroke-width="66" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="${x + d * 128}" cy="1098" rx="42" ry="30" fill="${sk}"/>`;
  s += brit({ x: 270, y: 1600, s: 1.15, expr: 'sad', look: .8 }, T) + ger({ x: 810, y: 1600, s: 1.15, expr: 'sad', look: -.8, ph: 2 }, T) + arm(270, -1, '#7a6c40', '#f1c09a') + arm(810, 1, '#525e5c', '#f3c9a8');
  return s + wire(1700, '#2a2438', 1.3) + snow(T, 50);
};
SC.years = (S, st, u, T) => {
  let s = nsky(T, 'war') + `<rect x="-200" y="-200" width="1480" height="2320" fill="#0a0608" opacity=".55"/>`; const n = Math.min(4, Math.floor(st / .42));
  for (let i = 0; i <= n; i++) { const k = back((st - i * .42 + .1) / .3); s += `<g transform="translate(540,${500 + i * 165}) scale(${f1(Math.max(.01, Math.min(1.2, k)))})"><text text-anchor="middle" font-family="BB" font-size="${i ? 170 : 170}" fill="${i ? '#ff5a4a' : '#ffc43c'}" stroke="#120602" stroke-width="12" paint-order="stroke" letter-spacing="8">${1914 + i}</text></g>`; }
  return s;
};
SC.aim = (S, st, u, T) => {
  let s = fieldBg(T, 'dawn') + ger({ x: 540 + Math.sin(T * 1.7) * 26, y: 1190, s: .8, expr: 'sad' }, T) + `<path d="M-200 1150 Q540 1110 1280 1150 V2200 H-200z" fill="#4a3f58"/>`;
  const x = Math.sin(T * 2.2) * 18, y = Math.cos(T * 2.8) * 14;
  return s + `<g transform="translate(${f1(x)},${f1(y)})"><path d="M480 2200 L516 1180 H564 L600 2200z" fill="#1c1a20"/><rect x="532" y="1040" width="16" height="150" fill="#1c1a20"/><path d="M420 1400 H505 V1330 M660 1400 H575 V1330 M420 1400 V1460 H660 V1400" stroke="#1c1a20" stroke-width="26" fill="none"/></g>` + snow(T, 40);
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
