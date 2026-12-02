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
  if (o.who !== 'rosa') s += `<path d="M-22 -232 L-26 -150 M22 -232 L26 -150" stroke="#e8edf3" stroke-width="7" stroke-linecap="round"/><path d="M-60 -246 Q0 -200 60 -246" fill="none" stroke="${c.topD}" stroke-width="10"/>`;
  else s += `<path d="M-40 -246 L0 -170 L40 -246" fill="#e9d7c8"/>`;
  // arms
  const armL = o.armL || 0, armR = o.armR || 0;
  if (!o.long || o.armR) s += `<g transform="rotate(${armL * -40} -142 -200)"><rect x="-188" y="-210" width="62" height="190" rx="30" fill="${c.top}"/><circle cx="-157" cy="-20" r="30" fill="${c.skin}"/></g>`;
  s += `<g transform="rotate(${armR * 40} 142 -200)"><rect x="126" y="-210" width="62" height="190" rx="30" fill="${c.topD}"/>${o.torn ? `<path d="M126 -110 l14 12 l12 -14 l12 12 l12 -10 l12 14 V-20 H126z" fill="${c.skin}"/><rect x="128" y="-80" width="58" height="26" fill="#efe9dc" opacity=".95"/><circle cx="160" cy="-66" r="6" fill="#a8323e"/>` : ''}<circle cx="157" cy="-20" r="30" fill="${c.skin}"/></g>`;
  // neck + head
  s += `<rect x="-30" y="-262" width="60" height="40" fill="${c.skinD}"/>`;
  s += `<circle cx="-118" cy="-340" r="24" fill="${c.skinD}"/><circle cx="118" cy="-340" r="24" fill="${c.skinD}"/>`;
  s += `<circle cx="0" cy="-345" r="120" fill="${c.skin}"/><path d="M60 -448 A120 120 0 0 1 60 -242 A140 140 0 0 0 60 -448z" fill="${c.skinD}" opacity=".35"/>`;
  if (c.hat) s += `<path d="M-128 -368 Q-120 -488 0 -492 Q120 -488 128 -368 Z" fill="${c.hat}"/><rect x="-134" y="-392" width="268" height="44" rx="20" fill="${c.hatD}"/><path d="M-90 -390 v-60 M-45 -390 v-80 M0 -390 v-90 M45 -390 v-80 M90 -390 v-60" stroke="${c.hatD}" stroke-width="5" opacity=".6"/>`;
  if (c.hair) s += `<path d="M-124 -330 Q-130 -470 0 -472 Q130 -470 124 -330 Q100 -420 0 -424 Q-100 -420 -124 -330z" fill="${c.hair}"/>${c.bun ? `<circle cx="0" cy="-488" r="46" fill="${c.hair}"/>` : ''}`;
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

// ---------------- subway car interior in perspective ----------------
const VP = [540, 860], HW = 700, HH = 990;
const P = (u, v, z) => { const D = 1 + 6 * z; return [VP[0] + (u - .5) * 2 * HW / D, VP[1] + (v - .5) * 2 * HH / D]; };
const quadZ = (u0, u1, v0, v1, z0, z1, fill, x = '') => poly([P(u0, v0, z0), P(u1, v1, z0), P(u1, v1, z1), P(u0, v0, z1)], fill, x);
const wallQ = (u, v0, v1, z0, z1, fill, x = '') => poly([P(u, v0, z0), P(u, v0, z1), P(u, v1, z1), P(u, v1, z0)], fill, x);
const WIN = [[.04, .16], [.22, .34], [.40, .50], [.56, .64], [.70, .76], [.81, .86], [.9, .93]];
function aisle(S, st, u, T) {
  const R = rnd(7), out = [];
  const lit = S.lights === undefined ? 1 : S.lights, flick = S.flicker ? (Math.sin(T * 37) > .6 || Math.sin(T * 11) > .9 ? .35 : 1) : 1, L = lit * flick;
  out.push(`<rect width="1080" height="1920" fill="#0c1222"/>`);
  out.push(quadZ(0, 1, 0, 0, 0, 1, '#18203a'));
  out.push(quadZ(0, 1, 1, 1, 0, 1, '#252c3e'));
  out.push(quadZ(.4, .6, 1, 1, 0, 1, '#2d3549'));
  out.push(wallQ(0, 0, 1, 0, 1, '#1b2338')); out.push(wallQ(1, 0, 1, 0, 1, '#1b2338'));
  // far wall + end door
  const fw = [P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)]; out.push(poly(fw, '#161d31'));
  const bang = S.bang && Math.sin(T * 6.5) > .2 ? Math.sin(T * 55) * 4 : 0;
  const d0 = P(.33, .08, 1), d1 = P(.67, 1, 1); out.push(`<g transform="translate(${bang},0)"><rect x="${d0[0]}" y="${d0[1]}" width="${d1[0] - d0[0]}" height="${d1[1] - d0[1]}" fill="url(#steel)" opacity=".8"/>`);
  const w0 = P(.40, .15, 1), w1 = P(.60, .46, 1), ww = w1[0] - w0[0], wh = w1[1] - w0[1];
  if (S.glow === 'red') { out.push(`<rect x="${w0[0]}" y="${w0[1]}" width="${ww}" height="${wh}" fill="#5a0b16"/><ellipse cx="${w0[0] + ww / 2}" cy="${w0[1] + wh / 2}" rx="${ww}" ry="${wh}" fill="url(#redglow)" opacity="${.75 + .25 * Math.sin(T * 5)}"/>`); if (S.sil) out.push(`<svg x="${w0[0]}" y="${w0[1]}" width="${ww}" height="${wh}" viewBox="-200 -520 400 560">${zombie(0, 40, 1, T, S.bang)}</svg>`); }
  else out.push(`<rect x="${w0[0]}" y="${w0[1]}" width="${ww}" height="${wh}" fill="#0a1020"/><rect x="${w0[0]}" y="${w0[1]}" width="${ww}" height="${wh}" fill="url(#coldglow)" opacity=".4"/>`);
  out.push(`</g>`);
  if (S.glow === 'red') out.push(`<ellipse cx="540" cy="1050" rx="380" ry="200" fill="url(#redglow)" opacity=".35"/>`);
  // ad band + windows + streaks
  for (const side of [0, 1]) {
    for (let i = 0; i < WIN.length; i++) {
      const [a, b] = WIN[i];
      out.push(wallQ(side, .17, .23, a, b, ['#1f3b6e', '#6b2a3a', '#2c5a52', '#5a4a24'][(i + side) % 4], 'opacity=".8"'));
      out.push(wallQ(side, .27, .5, a, b, '#060a14', 'stroke="#33405c" stroke-width="3"'));
      for (let k = 0; k < 3; k++) {
        const v = .3 + .17 * R(), ph = fr(R() + T * (S.speed === undefined ? .9 : S.speed) * (1 + k * .3));
        const z0 = lerp(b, a, ph), z1 = clamp(z0 + .05, a, b);
        if (z1 > z0) out.push(poly([P(side, v, z0), P(side, v, z1), P(side, v + .008, z1), P(side, v + .008, z0)], S.bay ? '#9db8ff' : '#ffd890', 'opacity=".75"'));
      }
      // benches
      out.push(wallQ(side, .55, .7, a, b, '#2c4a80'));
      const uu = side ? .87 : .13;
      out.push(poly([P(side, .7, a), P(uu, .7, a), P(uu, .7, b), P(side, .7, b)], '#3c5e9c'));
      out.push(poly([P(uu, .7, a), P(uu, .79, a), P(uu, .79, b), P(uu, .7, b)], '#203560'));
    }
  }
  // seated passengers
  const crowd = S.crowd === undefined ? .7 : S.crowd, R2 = rnd(11);
  for (let i = WIN.length - 1; i >= 0; i--) for (const side of [0, 1]) for (let k = 0; k < 2; k++) {
    if (R2() > crowd) continue;
    const z = lerp(WIN[i][0], WIN[i][1], .25 + .5 * k), D = 1 + 6 * z, p = P(side ? .93 : .07, .73, z);
    const fill = ['#2f3a58', '#3a3550', '#283447', '#40405a'][Math.floor(R2() * 4)];
    out.push(silPerson(p[0], p[1], 1.2 / D, fill, 1, D < 1.6 ? 'filter="url(#b16)"' : D < 2.2 ? 'filter="url(#b3)"' : ''));
  }
  // light strips
  out.push(`<g opacity="${.75 * L}" filter="url(#glow)">${poly([P(.35, 0, .1), P(.39, 0, .1), P(.39, 0, .98), P(.35, 0, .98)], '#e6eeff')}${poly([P(.61, 0, .1), P(.65, 0, .1), P(.65, 0, .98), P(.61, 0, .98)], '#e6eeff')}</g>`);
  out.push(`<rect width="1080" height="1920" fill="url(#coldglow)" opacity="${.12 * L}"/>`);
  // poles
  for (const z of [.2, .45, .7]) for (const uu of [.24, .76]) { const a = P(uu, 0, z), b = P(uu, 1, z), D = 1 + 6 * z; out.push(`<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="#7d889e" stroke-width="${f1(22 / D)}" ${D < 1.9 ? 'filter="url(#b8)"' : ''}/>`); }
  if (S.jay) { const z = S.jayZ || .3, D = 1 + 6 * z, p = P(.5 + (S.jayU || 0), 1, z); out.push(char({ who: 'jay', x: p[0], y: p[1], s: 2.6 / D, back: S.jayBack, expr: S.expr || 'worried', look: S.look, sweat: S.sweat }, T)); }
  if (S.crowdStand) { const R3 = rnd(5); for (let i = 0; i < S.crowdStand; i++) { const z = .15 + .5 * R3(), D = 1 + 6 * z, p = P(.3 + .4 * R3(), 1, z); out.push(silPerson(p[0], p[1], 2.4 / D, '#232c44', 1, D < 2 ? 'filter="url(#b8)"' : '')); } }
  // dark depth fog
  out.push(`<rect width="1080" height="1920" fill="#05080f" opacity="${.18 + (1 - L) * .5}"/>`);
  // blurred foreground shoulders
  if (S.fg !== false) out.push(silPerson(-40, 2050, 3.4, '#0b0f1a', 1, 'filter="url(#b30)"') + silPerson(1140, 2080, 3.2, '#0d111c', 1, 'filter="url(#b30)"'));
  return out.join('');
}

// ---------------- other scenes ----------------
function windowBG(T, speed = .9, bay = false) {
  let s = `<rect width="1080" height="1920" fill="#0c1222"/><rect x="-40" y="380" width="1160" height="720" rx="60" fill="#05080f" stroke="#33405c" stroke-width="10"/>`;
  const R = rnd(3);
  for (let i = 0; i < 9; i++) { const y = 430 + 600 * R(), ph = fr(R() + T * speed * (.7 + .6 * R())); s += `<rect x="${f1(1200 - ph * 1500)}" y="${f1(y)}" width="${f1(180 + 220 * R())}" height="7" rx="3" fill="${bay ? '#9db8ff' : '#ffd890'}" opacity=".7" filter="url(#b3)"/>`; }
  return s;
}
const SC = {};
SC.aisle = aisle;
SC.seat = (S, st, u, T) => {
  let s = `<g filter="url(#b8)">${windowBG(T, S.speed, S.bay)}<rect x="0" y="1100" width="1080" height="820" fill="#1a2238"/><rect x="0" y="1100" width="1080" height="70" fill="#2c4a80"/></g>`;
  s += `<rect width="1080" height="1920" fill="url(#coldglow)" opacity=".18"/>`;
  if (S.neigh !== false) s += silPerson(-80, 1900, 2.2, '#252e46', 1, 'filter="url(#b16)"') + silPerson(1170, 1920, 2.1, '#2a2f48', 1, 'filter="url(#b16)"');
  s += `<rect x="250" y="1180" width="580" height="740" rx="40" fill="#2c4a80"/>`;
  s += char({ who: S.who || 'jay', long: true, x: 540 + (S.dx || 0) * eio(u), y: 1560, s: S.s || 2.1, expr: S.expr || 'neutral', look: S.look, sweat: S.sweat, mouth: S.mouth, talk: S.talk, torn: S.torn, armR: S.armR, armL: S.armL, ph: 1.3 }, T);
  if (S.glow === 'red') s += `<rect width="1080" height="1920" fill="url(#redglow)" opacity="${.18 + .08 * Math.sin(T * 5)}"/>`;
  return s;
};
SC.door = (S, st, u, T) => {
  const bang = S.bang && fr(T * 1.2) < .45 ? Math.sin(T * 60) * 9 : 0;
  let s = `<rect width="1080" height="1920" fill="#121a2c"/><rect x="0" y="0" width="200" height="1920" fill="#1b2338"/><rect x="880" y="0" width="200" height="1920" fill="#1b2338"/>`;
  s += `<rect x="150" y="1700" width="780" height="300" fill="#252c3e"/>`;
  s += `<g transform="translate(${bang},0)"><rect x="210" y="300" width="660" height="1460" rx="18" fill="url(#steel)" filter="url(#shad)"/><rect x="230" y="320" width="620" height="1420" rx="12" fill="none" stroke="#2c3344" stroke-width="6"/>`;
  s += `<rect x="330" y="420" width="420" height="500" rx="26" fill="#2c3344"/><svg x="345" y="435" width="390" height="470" viewBox="0 0 390 470"><rect width="390" height="470" fill="${S.who === 'rosa' || S.sil === false ? '#18223a' : '#3c0812'}"/>`;
  if (S.who === 'rosa' || S.sil === false) s += `<rect width="390" height="470" fill="url(#coldglow)" opacity=".5"/>` + (S.who === 'rosa' ? char({ who: 'rosa', x: 195, y: 740, s: 1.3, expr: S.expr || 'worried', look: S.look || 0, mouth: S.mouth, talk: S.talk, torn: true, armR: 2.2 }, T) : silPerson(140, 620, .8, '#2a3350', 1, 'filter="url(#b8)"') + silPerson(290, 650, .7, '#232b44', 1, 'filter="url(#b8)"'));
  else if (S.sil !== false) s += `<ellipse cx="195" cy="230" rx="390" ry="470" fill="url(#redglow)" opacity="${.8 + .2 * Math.sin(T * 6)}"/>${zombie(195, 560, .9, T, S.bang)}`;
  s += `<rect width="390" height="470" fill="#bcd3ff" opacity=".06"/><path d="M40 0 L120 0 L20 470 L-60 470Z" fill="#fff" opacity=".07"/></svg>`;
  s += `<rect x="345" y="1020" width="390" height="70" rx="10" fill="#e9c23a"/><text x="540" y="1072" text-anchor="middle" font-family="BB" font-size="56" fill="#1a1a1a" letter-spacing="2">EMERGENCY USE ONLY</text>`;
  s += `<rect x="740" y="1180" width="56" height="190" rx="22" fill="#2a303e"/><rect x="752" y="1196" width="32" height="158" rx="14" fill="#8e97a8"/>`;
  s += `<rect x="300" y="1600" width="480" height="70" rx="8" fill="#2c3344"/>`;
  s += `</g>`;
  if (S.who !== 'rosa' && S.sil !== false) s += `<ellipse cx="540" cy="1750" rx="520" ry="180" fill="url(#redglow)" opacity=".28"/>`;
  if (S.hand) { const k = ease((st - (S.hand.at || 0)) / (S.hand.d || 1)); s += hand(lerp(900, 790, k), lerp(2000, 1330, k), -14, 1.25, '#2f7480'); }
  return s;
};
SC.brake = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#1a2236"/><rect x="0" y="0" width="1080" height="1920" fill="url(#coldglow)" opacity=".2"/>`;
  s += `<g filter="url(#b8)">${windowBG(T, .9).replace('<rect width="1080" height="1920" fill="#0c1222"/>', '')}</g><rect x="0" y="1150" width="1080" height="800" fill="#141b2d"/>`;
  s += `<rect x="250" y="420" width="580" height="230" rx="20" fill="#b4192d" filter="url(#shad)"/><rect x="266" y="436" width="548" height="198" rx="14" fill="none" stroke="#ffd0d4" stroke-width="4" opacity=".6"/>`;
  s += `<text x="540" y="535" text-anchor="middle" font-family="BB" font-size="96" fill="#fff" letter-spacing="3">EMERGENCY</text><text x="540" y="610" text-anchor="middle" font-family="BB" font-size="64" fill="#ffd9dd" letter-spacing="6">BRAKE</text>`;
  const sw = Math.sin(T * 2.3) * 4;
  s += `<path d="M540 650 Q${540 + sw} 760 ${540 + sw * 2} 860" stroke="#c8222f" stroke-width="12" fill="none"/><g transform="translate(${540 + sw * 2},880)" filter="url(#glowS)"><rect x="-130" y="-26" width="260" height="62" rx="30" fill="#e0283a"/><rect x="-110" y="-16" width="220" height="16" rx="8" fill="#ff7a86" opacity=".6"/></g>`;
  if (S.reach !== undefined) { const k = S.reach.length ? eio((st - S.reach[0]) / (S.reach[1] - S.reach[0])) * (S.reach[2] || 1) : S.reach; s += hand(lerp(980, 640, k), lerp(1950, 1010, k), -24, 1.35, '#2f7480'); }
  if (S.no) { const k = back((st - S.no) / .35); if (st > S.no) s += `<text x="540" y="1060" text-anchor="middle" font-family="BB" font-size="${f1(300 * k)}" fill="#ff2a44" stroke="#2a0008" stroke-width="10" paint-order="stroke" filter="url(#glowS)" transform="rotate(-6 540 1000)">DON'T.</text>`; }
  return s;
};
SC.rail = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#080b14"/>`;
  s += `<path d="M-200 1920 L470 760 L610 760 L1280 1920Z" fill="#1a1d26"/>`;
  const R = rnd(4); for (let i = 0; i < 40; i++) { const y = 800 + 1100 * R() ** 1.5, w = 6 + y / 160; s += `<rect x="${f1(lerp(470, -200, (y - 760) / 1160) + R() * lerp(140, 1480, (y - 760) / 1160))}" y="${f1(y)}" width="${f1(w)}" height="${f1(w * .6)}" fill="#2a2e38"/>`; }
  for (let i = 0; i < 14; i++) { const k = (i + fr(T * (S.speed || 0))) / 14, y = 760 + 1160 * k ** 2.2; s += `<rect x="${f1(lerp(480, -100, (y - 760) / 1160))}" y="${f1(y)}" width="${f1(lerp(120, 1280, (y - 760) / 1160))}" height="${f1(4 + 30 * k)}" fill="#3a2f26"/>`; }
  s += `<path d="M300 1920 L510 760 L522 760 L360 1920Z" fill="#8c95a6"/><path d="M780 1920 L570 760 L558 760 L720 1920Z" fill="#8c95a6"/>`;
  // third rail + cover board (left)
  s += `<path d="M-60 1700 L455 840 L470 840 L40 1760Z" fill="#6d7584"/><path d="M-120 1620 L440 800 L475 806 L-20 1680Z" fill="#a4874a"/>`;
  const on = S.sparks && Math.sin(T * 23) > -.2;
  if (on) { let sp = ''; const R2 = rnd(Math.floor(T * 20)); for (let i = 0; i < 14; i++) { const a = R2() * Math.PI * 2, l = 40 + 120 * R2(); sp += `<line x1="180" y1="1430" x2="${f1(180 + Math.cos(a) * l)}" y2="${f1(1430 + Math.sin(a) * l)}" stroke="${R2() > .5 ? '#fff6c8' : '#9fd8ff'}" stroke-width="5"/>`; } s += `<g filter="url(#glow)">${sp}<circle cx="180" cy="1430" r="30" fill="#e8f6ff"/></g>`; }
  s += `<g transform="translate(760,520)"><path d="M0 -110 L120 100 L-120 100Z" fill="#f1c232" stroke="#1a1a1a" stroke-width="10" stroke-linejoin="round"/><path d="M12 -50 L-30 30 L4 30 L-12 85 L36 0 L4 0 L20 -50Z" fill="#1a1a1a"/></g>`;
  s += `<rect width="1080" height="1920" fill="url(#coldglow)" opacity=".12"/>`;
  return s;
};
SC.icom = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#1a2236"/><rect x="200" y="380" width="680" height="1060" rx="40" fill="url(#steel)" filter="url(#shad)"/>`;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) s += `<circle cx="${330 + c * 52}" cy="${560 + r * 44}" r="11" fill="#262b36"/>`;
  s += `<text x="540" y="850" text-anchor="middle" font-family="BB" font-size="64" fill="#e9edf5" letter-spacing="5">INTERCOM</text>`;
  const pressed = S.press && st > S.press[1];
  s += `<g filter="url(#glow)"><circle cx="540" cy="1080" r="${pressed ? 108 : 118}" fill="${pressed ? '#ff4a5c' : '#d81f33'}"/></g><circle cx="540" cy="1080" r="132" fill="none" stroke="#2a303e" stroke-width="14"/>`;
  if (S.ok && st > S.ok) s += `<g filter="url(#glowS)"><circle cx="380" cy="470" r="16" fill="#46f08a"/></g><text x="410" y="486" font-family="IB" font-weight="700" font-size="40" fill="#bff5d4" letter-spacing="3">CONNECTED</text>`;
  if (S.press) { const k = eio((st - S.press[0]) / (S.press[1] - S.press[0])); s += hand(lerp(900, 600, k), lerp(1950, 1240, k), -20, 1.3, '#2f7480', '#f1c09a', 0); }
  return s;
};
SC.map = (S, st, u, T) => {
  const N = 8, x0 = 395, w = 290, y0 = 372, ch = 96, gap = 10, red = S.inf || [], R = rnd(21);
  let s = `<rect width="1080" height="1920" fill="#0b1120"/><rect width="1080" height="1920" fill="url(#grid)" opacity=".7"/>`;
  s += `<text x="540" y="${y0 - 30}" text-anchor="middle" font-family="IB" font-weight="700" font-size="30" fill="#7f8fb2" letter-spacing="6">▲ FRONT</text>`;
  if (S.safe) { const a = y0 - 12, b = y0 + S.safe * (ch + gap) - gap + 12; s += `<rect x="${x0 - 22}" y="${a}" width="${w + 44}" height="${b - a}" rx="40" fill="none" stroke="#46f08a" stroke-width="5" stroke-dasharray="18 12" opacity=".85"/>`; }
  for (let i = 0; i < N; i++) {
    const y = y0 + i * (ch + gap), isR = red.includes(i);
    s += `<rect x="${x0}" y="${y}" width="${w}" height="${ch}" rx="${i === 0 ? 60 : 18}" fill="${isR ? '#4a0d18' : '#17203a'}" stroke="${isR ? '#ff4058' : '#3a4c78'}" stroke-width="4" ${isR ? 'filter="url(#glowS)"' : ''}/>`;
    for (const dy of [.25, .75]) for (const sx of [x0 - 6, x0 + w - 6]) s += `<rect x="${sx}" y="${y + ch * dy - 14}" width="12" height="28" rx="4" fill="#3fc77a"/>`;
  }
  if (S.wall !== undefined) { const y = y0 + (S.wall + 1) * (ch + gap) - gap / 2; s += `<g filter="url(#glowS)"><rect x="${x0 - 30}" y="${y - 6}" width="${w + 60}" height="12" rx="6" fill="#ffc43c"/></g><text x="${x0 + w + 46}" y="${y + 12}" font-family="IB" font-weight="700" font-size="28" fill="#ffc43c" letter-spacing="3">LOCKED</text>`; }
  // dots
  const mv = S.move, mk = mv ? eio((st - mv[0]) / (mv[1] - mv[0])) : 0, tgt = mv ? mv[2] : 0, cnt = {};
  for (let i = 0; i < N; i++) {
    const y = y0 + i * (ch + gap);
    for (let j = 0; j < 12; j++) {
      const px = x0 + 30 + (j % 4) * (w - 60) / 3 + (R() - .5) * 10, py = y + 22 + Math.floor(j / 4) * (ch - 44) / 2 + (R() - .5) * 6;
      const isR = red.includes(i);
      let X = px, Y = py;
      if (mv && !isR && i > tgt && (mv[3] === undefined || i <= mv[3])) { const n = cnt[0] = (cnt[0] || 0) + 1, ty = y0 + tgt * (ch + gap) + 12 + (n % 8) * 10, tx = x0 + 22 + ((n * 37) % (w - 44)); X = lerp(px, tx, mk); Y = lerp(py, ty, clamp(mk * 1.2)); }
      s += `<circle cx="${f1(X)}" cy="${f1(Y)}" r="10" fill="${isR ? '#ff4058' : '#efe4cc'}" ${isR ? 'filter="url(#glowS)"' : ''}/>`;
    }
  }
  if (S.you !== undefined) { const yy = Array.isArray(S.you) ? lerp(S.you[0], S.you[1], mk) : S.you, y = y0 + yy * (ch + gap) + ch / 2; s += `<circle cx="${x0 + w / 2}" cy="${y}" r="20" fill="#ffc43c" filter="url(#glowS)"/><circle cx="${x0 + w / 2}" cy="${y}" r="${30 + 8 * Math.sin(T * 5)}" fill="none" stroke="#ffc43c" stroke-width="4"/><rect x="${x0 + w + 26}" y="${y - 26}" width="140" height="52" rx="26" fill="#0b1120" stroke="#ffc43c" stroke-width="3"/><text x="${x0 + w + 96}" y="${y + 12}" text-anchor="middle" font-family="IB" font-weight="700" font-size="30" fill="#ffc43c" letter-spacing="3">JAY</text>`; }
  for (const i of red) { const y = y0 + i * (ch + gap) + ch / 2; s += `<g filter="url(#glow)"><circle cx="${x0 - 70}" cy="${y}" r="${34 + 4 * Math.sin(T * 6)}" fill="#c3162b"/></g><text x="${x0 - 70}" y="${y + 18}" text-anchor="middle" font-family="AN" font-size="48" fill="#fff">!</text>`; }
  if (S.stopped && st > (S.stopped || 0)) s += `<rect x="290" y="1450" width="500" height="80" rx="40" fill="#2a0810" stroke="#ff4058" stroke-width="4"/><text x="540" y="1504" text-anchor="middle" font-family="BB" font-size="56" fill="#ff6b7c" letter-spacing="4">TRAIN STOPPED</text>`;
  return s;
};
SC.route = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#0a1222"/><rect width="1080" height="1920" fill="url(#grid)" opacity=".5"/>`;
  s += `<path d="M0 0 H1080 V430 Q760 520 540 470 Q300 420 0 500Z" fill="#141c2c"/><path d="M0 1920 H1080 V1560 Q800 1480 560 1530 Q300 1580 0 1500Z" fill="#141c2c"/>`;
  s += `<path d="M0 500 Q300 420 540 470 Q760 520 1080 430 V1560 Q800 1480 560 1530 Q300 1580 0 1500Z" fill="#0d2240"/>`;
  for (let i = 0; i < 12; i++) { const y = 600 + i * 75, o = fr(T * .15 + i * .37) * 200; s += `<path d="M${-200 + o} ${y} q40 -12 80 0 t80 0 M${300 + o} ${y + 20} q40 -12 80 0 t80 0 M${760 + o} ${y - 10} q40 -12 80 0" stroke="#1e3e6a" stroke-width="4" fill="none"/>`; }
  s += `<text x="540" y="1000" text-anchor="middle" font-family="IB" font-weight="700" font-size="34" fill="#3d6aa8" letter-spacing="14">JAMAICA BAY</text>`;
  const path = 'M520 420 C 560 700, 480 1000, 540 1220 S 560 1450, 560 1560';
  s += `<path d="${path}" stroke="#2b3a5c" stroke-width="22" fill="none"/><path d="${path}" stroke="#cfd8ea" stroke-width="6" fill="none" stroke-dasharray="20 14"/>`;
  for (const [x, y, t, al] of [[520, 420, 'HOWARD BEACH–JFK', 'end'], [560, 1560, 'BROAD CHANNEL', 'start']]) s += `<circle cx="${x}" cy="${y}" r="22" fill="#0a1222" stroke="#fff" stroke-width="8"/><text x="${al === 'end' ? x - 40 : x + 40}" y="${y + 12}" text-anchor="${al}" font-family="BB" font-size="54" fill="#e9edf5" letter-spacing="2">${t}</text>`;
  const k = S.p ? lerp(S.p[0], S.p[1], eio(u)) : 0;
  s += `<path id="rp" d="${path}" fill="none"/>`;
  const pe = document.createElementNS('http://www.w3.org/2000/svg', 'path'); pe.setAttribute('d', path); const L = pe.getTotalLength(), q = pe.getPointAtLength(L * k), q2 = pe.getPointAtLength(Math.min(L, L * k + 2)), ang = Math.atan2(q2.y - q.y, q2.x - q.x) * 180 / Math.PI;
  s += `<g transform="translate(${f1(q.x)},${f1(q.y)}) rotate(${f1(ang)})" filter="url(#glowS)"><rect x="-70" y="-24" width="140" height="48" rx="20" fill="#ffc43c"/><rect x="-50" y="-12" width="22" height="16" rx="3" fill="#3a2a08"/><rect x="-14" y="-12" width="22" height="16" rx="3" fill="#3a2a08"/><rect x="22" y="-12" width="22" height="16" rx="3" fill="#3a2a08"/></g>`;
  if (S.label) s += `<g transform="translate(${S.lx || 790},990)"><rect x="-170" y="-50" width="340" height="100" rx="24" fill="#0a1222" stroke="#ffc43c" stroke-width="4"/><text x="0" y="22" text-anchor="middle" font-family="BB" font-size="64" fill="#ffc43c" letter-spacing="2">${S.label}</text></g>`;
  return s;
};
const under = (S, st, u, T) => S.under ? SC[S.under.k](S.under, st, u, T) : aisle({}, st, u, T);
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
${S.label ? `<text x="540" y="${S.y ? S.y - 190 : 560}" text-anchor="middle" font-family="IB" font-weight="700" font-size="34" fill="#e9edf5" letter-spacing="6" opacity="${clamp(st / .2)}">${S.label}</text>` : ''}
<g transform="translate(540,${S.y || 760}) scale(${f1(Math.max(.01, k))})"><text x="0" y="0" text-anchor="middle" font-family="BB" font-size="${S.fs || 300}" fill="${S.col || '#ffc43c'}" stroke="#120c02" stroke-width="10" paint-order="stroke" filter="url(#glowS)" letter-spacing="2">${S.text}</text></g>`;
};
SC.end = (S, st, u, T) => SC.door(S, st, u, T) + `<rect width="1080" height="1920" fill="#05070d" opacity="${.25 * ease(st / .5)}"/>`;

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
