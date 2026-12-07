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
  if (o.who !== 'rosa') s += `<path d="M-22 -232 L-26 -150 M22 -232 L26 -150" stroke="#e8edf3" stroke-width="7" stroke-linecap="round"/><path d="M-60 -246 Q0 -200 60 -246" fill="none" stroke="${c.topD}" stroke-width="10"/>`;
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

// ---------------- skyscraper scenes ----------------
const digits = (x, y, txt, size, col = '#ffb43c') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="BB" font-size="${size}" fill="${col}" filter="url(#glowS)" letter-spacing="4">${txt}</text>`;
const strobeOn = (S, T) => S.strobe && fr(T * 1.0) < .09;
function strobeBox(x, y, on) {
  return `<rect x="${x - 50}" y="${y - 70}" width="100" height="140" rx="10" fill="#e9e6df"/><text x="${x}" y="${y + 52}" text-anchor="middle" font-family="IB" font-weight="700" font-size="24" fill="#c3162b">FIRE</text><rect x="${x - 36}" y="${y - 56}" width="72" height="70" rx="8" fill="${on ? '#ffffff' : '#c9d2dc'}" ${on ? 'filter="url(#glow)"' : ''}/>`;
}
const cityWin = (T, warm = true) => {
  let s = `<rect width="1080" height="1920" fill="#1a1630"/><rect x="0" y="0" width="1080" height="900" fill="url(#bgDusk)"/>`;
  const R = rnd(31);
  for (let i = 0; i < 14; i++) { const w = 60 + 120 * R(), h = 300 + 600 * R(), x = R() * 1080, y = 1100 - h; s += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h + 900)}" fill="${i % 2 ? '#141a33' : '#19203d'}"/>`; for (let k = 0; k < 18; k++) if (R() > .5) s += `<rect x="${f1(x + 8 + R() * (w - 20))}" y="${f1(y + 10 + R() * h)}" width="10" height="14" fill="${warm ? '#ffcf7a' : '#9db8ff'}" opacity="${.4 + .5 * R()}"/>`; }
  return s;
};
SC.hall = (S, st, u, T) => {
  const dark = S.lightsOut ? .55 : 0, on = strobeOn(S, T);
  let s = `<rect width="1080" height="1920" fill="#2a2f3d"/><rect y="1460" width="1080" height="460" fill="#3a2f2f"/><rect y="1460" width="1080" height="14" fill="#1b1f2a"/>`;
  s += `<rect y="0" width="1080" height="250" fill="#1f2330"/><g filter="url(#glow)" opacity="${S.lightsOut ? .25 : .9}"><rect x="160" y="236" width="300" height="12" rx="6" fill="#f3f6ff"/><rect x="620" y="236" width="300" height="12" rx="6" fill="#f3f6ff"/></g>`;
  for (const [x, i] of [[110, 0], [610, 1]]) {
    s += `<rect x="${x - 20}" y="560" width="400" height="900" rx="8" fill="#1b1f2a"/><rect x="${x}" y="580" width="180" height="880" fill="url(#steel)"/><rect x="${x + 180}" y="580" width="180" height="880" fill="url(#steel)"/><rect x="${x + 178}" y="580" width="4" height="880" fill="#2a303e"/>`;
    s += `<rect x="${x + 90}" y="420" width="180" height="110" rx="12" fill="#0b0d14"/>`;
    const n = S.nums ? Math.round(lerp(S.nums[i][0], S.nums[i][1], clamp((st - (S.nAt || 0)) / (S.nD || 1.6)))) : 62;
    s += digits(x + 160, 505, n, 84) + `<path d="M${x + 238} 455 l16 0 l-8 14z" fill="#ff5a4a" opacity="${S.nums && fr(T * 2) < .6 ? 1 : .2}" transform="translate(0,12)"/>`;
  }
  s += `<rect x="500" y="900" width="80" height="180" rx="14" fill="#1b1f2a"/><circle cx="540" cy="950" r="22" fill="${S.called ? '#ffd27a' : '#555c6a'}" ${S.called ? 'filter="url(#glowS)"' : ''}/><circle cx="540" cy="1030" r="22" fill="#555c6a"/>`;
  s += `<text x="540" y="380" text-anchor="middle" font-family="BB" font-size="120" fill="#c9ced8" opacity=".85" letter-spacing="6">${S.floor || 62}</text>`;
  s += strobeBox(540, 1240, on);
  if (S.jay) s += char({ who: 'jay', x: S.jx || 820, y: 1820, s: 1.35, expr: S.expr || 'neutral', look: S.look || -.6, back: S.back }, T);
  s += `<rect width="1080" height="1920" fill="#000" opacity="${dark}"/>`;
  if (on) s += `<rect width="1080" height="1920" fill="#fff" opacity=".35"/>`;
  if (S.alarm) s += `<rect width="1080" height="1920" fill="#ff1e3c" opacity="${.06 + .06 * Math.sin(T * 6)}"/>`;
  return s;
};
SC.elev = (S, st, u, T) => {
  const k = clamp((st - (S.at || 0)) / (S.d || 2.2)), n = Math.round(lerp(S.n0 ?? 62, S.n1 ?? 1, eio(k)));
  let s = `<rect width="1080" height="1920" fill="#20242f"/><rect x="120" y="520" width="840" height="560" rx="40" fill="#0b0d14" stroke="#3a4052" stroke-width="14" filter="url(#shad)"/>`;
  s += digits(470, 960, n, 380, n <= 1 ? '#ff4a4a' : '#ffb43c');
  const blink = fr(T * 2.5) < .6;
  s += `<path d="M770 700 l90 0 l-45 80z M770 820 l90 0 l-45 80z" fill="${n > (S.n1 ?? 1) ? '#ff5a4a' : '#3a3f4c'}" opacity="${blink ? 1 : .25}" filter="url(#glowS)"/>`;
  s += `<rect x="120" y="1180" width="840" height="900" fill="url(#steel)"/><rect x="538" y="1180" width="4" height="900" fill="#2a303e"/>`;
  if (S.label) s += `<text x="540" y="470" text-anchor="middle" font-family="IB" font-weight="700" font-size="34" fill="#e9edf5" letter-spacing="6">${S.label}</text>`;
  if (strobeOn(S, T)) s += `<rect width="1080" height="1920" fill="#fff" opacity=".3"/>`;
  return s;
};
SC.pull = (S, st, u, T) => {
  const on = strobeOn(S, T), k = S.pullAt !== undefined ? eio((st - S.pullAt) / .5) : 0;
  let s = `<rect width="1080" height="1920" fill="#2b303c"/><rect width="1080" height="1920" fill="url(#coldglow)" opacity=".15"/>`;
  s += `<rect x="270" y="420" width="540" height="760" rx="36" fill="#c8192e" filter="url(#shad)"/><text x="540" y="580" text-anchor="middle" font-family="BB" font-size="170" fill="#fff" letter-spacing="10">FIRE</text>`;
  s += `<rect x="370" y="660" width="340" height="${f1(150 + 160 * k)}" rx="20" fill="#e9e6df"/><text x="540" y="${f1(760 + 160 * k)}" text-anchor="middle" font-family="BB" font-size="72" fill="#c8192e">PULL DOWN</text>`;
  if (S.hand !== false) s += hand(lerp(900, 640, ease(st / .7)), lerp(1900, 1020, ease(st / .7)) + 160 * k, -18, 1.25, '#525a6e', '#c99a7a');
  s += strobeBox(880, 300, on);
  if (on) s += `<rect width="1080" height="1920" fill="#fff" opacity=".35"/>`;
  return s;
};
SC.tower = (S, st, u, T) => {
  const F = 66, top = 300, bot = 1620, fh = (bot - top) / F, x0 = 300, x1 = 780;
  const yF = f => bot - f * fh;
  let s = `<rect width="1080" height="1920" fill="#0b1120"/><rect width="1080" height="1920" fill="url(#grid)" opacity=".6"/>`;
  s += `<rect x="${x0}" y="${top}" width="${x1 - x0}" height="${bot - top}" fill="#141c30" stroke="#3a4c78" stroke-width="5"/>`;
  for (let f = 1; f < F; f++) s += `<line x1="${x0}" y1="${f1(yF(f))}" x2="${x1}" y2="${f1(yF(f))}" stroke="#22304e" stroke-width="2"/>`;
  // red infected floors from the bottom
  const redN = S.inf ? lerp(S.inf[0], S.inf[1], eio(u)) : 0;
  if (redN > 0) s += `<rect x="${x0}" y="${f1(yF(redN))}" width="${x1 - x0}" height="${f1(redN * fh)}" fill="#7a0f1e" opacity="${.75 + .2 * Math.sin(T * 5)}" filter="url(#glowS)"/>`;
  // shafts
  for (const [sx, lab] of [[360, 'ELEV'], [440, 'ELEV']]) { s += `<rect x="${sx}" y="${top}" width="56" height="${bot - top}" fill="#0f1526" stroke="#2c3a5c" stroke-width="3"/>`; }
  const stairX = 680; s += `<rect x="${stairX}" y="${top}" width="70" height="${bot - top}" fill="#10182b" stroke="#46f08a" stroke-width="3" stroke-dasharray="12 10" opacity=".9"/><text x="${stairX + 35}" y="${top - 20}" text-anchor="middle" font-family="IB" font-weight="700" font-size="24" fill="#46f08a" letter-spacing="3">STAIRS</text>`;
  if (S.cars) { const k = eio(clamp((st - (S.cars.at || 0)) / (S.cars.d || 2))); for (const [i, sx] of [[0, 360], [1, 440]]) { const f = lerp(S.cars.f[i], 0, k); s += `<rect x="${sx + 6}" y="${f1(yF(f) - 34)}" width="44" height="34" rx="6" fill="#ffc43c" filter="url(#glowS)"/>`; } }
  if (S.redStair) { const R = rnd(9), k = clamp((st - (S.redStair.at || 0)) / 2.5); for (let i = 0; i < 14; i++) { const f = R() * S.redStair.max * k + 1; s += `<circle cx="${stairX + 18 + R() * 34}" cy="${f1(yF(f))}" r="9" fill="#ff4058" filter="url(#glowS)"/>`; } }
  if (S.jay !== undefined) { const f = Array.isArray(S.jay) ? lerp(S.jay[0], S.jay[1], eio(u)) : S.jay, y = yF(f), x = S.inStair ? stairX + 35 : 600; s += `<circle cx="${x}" cy="${f1(y)}" r="16" fill="#ffc43c" filter="url(#glowS)"/><circle cx="${x}" cy="${f1(y)}" r="${26 + 6 * Math.sin(T * 5)}" fill="none" stroke="#ffc43c" stroke-width="4"/><rect x="${x1 + 30}" y="${f1(y - 26)}" width="150" height="52" rx="26" fill="#0b1120" stroke="#ffc43c" stroke-width="3"/><text x="${x1 + 105}" y="${f1(y + 12)}" text-anchor="middle" font-family="IB" font-weight="700" font-size="28" fill="#ffc43c" letter-spacing="2">JAY · ${Math.round(f)}</text>`; }
  s += `<text x="${x0 - 24}" y="${f1(yF(1) + 8)}" text-anchor="end" font-family="IB" font-weight="700" font-size="26" fill="#7f8fb2">LOBBY</text>`;
  if (redN > 0) s += `<g filter="url(#glow)"><circle cx="${x0 - 60}" cy="${f1(yF(redN / 2))}" r="${30 + 4 * Math.sin(T * 6)}" fill="#c3162b"/></g><text x="${x0 - 60}" y="${f1(yF(redN / 2) + 16)}" text-anchor="middle" font-family="AN" font-size="44" fill="#fff">!</text>`;
  return s;
};
function stairPath(x, y, s, dir, col = '#4a5163') { // a flight of stairs as stepped polygon
  let p = `M${x} ${y}`; for (let i = 0; i < 9; i++) p += ` l${dir * 26 * s} 0 l0 ${-20 * s}`; p += ` L${x + dir * 26 * 9 * s} ${y + 40 * s} L${x} ${y + 40 * s}Z`;
  return `<path d="${p}" fill="${col}"/>`;
}
SC.well = (S, st, u, T) => {
  // looking straight down the stairwell: rings of landings + flights, nested into darkness
  let s = `<rect width="1080" height="1920" fill="#030409"/>`;
  const L = 12, sw = (S.sway || 0) * 8;
  for (let i = 0; i <= L; i++) {
    const k = 1 / (1 + i * .38), w = 1500 * k, h = 2200 * k, cx = 540 + Math.sin(i * .9 + T * .8) * sw * k, cy = 960;
    const sh = Math.pow(1 - i / (L + 1), 1.6), g = f1(18 + 92 * sh), c = `rgb(${g},${f1(+g + 4)},${f1(+g + 12)})`;
    const iw = w * .5, ih = h * .46;
    s += `<rect x="${f1(cx - w / 2)}" y="${f1(cy - h / 2)}" width="${f1(w)}" height="${f1(h)}" fill="${c}"/>`;
    // stair flights on the long sides (hatched treads)
    for (const side of [-1, 1]) { const x0 = cx + side * (iw / 2), x1 = cx + side * (w / 2); for (let j = 0; j < 10; j++) { const y = cy - ih / 2 + ih * j / 10; s += `<rect x="${f1(Math.min(x0, x1))}" y="${f1(y)}" width="${f1(Math.abs(x1 - x0))}" height="${f1(ih / 22)}" fill="#000" opacity="${.22 * sh + .05}"/>`; } }
    s += `<rect x="${f1(cx - iw / 2)}" y="${f1(cy - ih / 2)}" width="${f1(iw)}" height="${f1(ih)}" fill="#020306"/>`;
    s += `<rect x="${f1(cx - iw / 2)}" y="${f1(cy - ih / 2)}" width="${f1(iw)}" height="${f1(ih)}" fill="none" stroke="#c9a43c" stroke-opacity="${.25 + .75 * sh}" stroke-width="${f1(Math.max(2, 18 * k))}"/>`;
  }
  if (S.eyes) { const n = S.eyes; for (let i = 0; i < n; i++) { const k = 1 / (1 + (7 + (i % 4)) * .38), x = 540 + ((i * 37) % 200 - 100) * k * 2.2, y = 960 + ((i * 53) % 140 - 70) * k * 1.6; s += `<g filter="url(#glowS)" opacity="${.55 + .45 * Math.sin(T * 3 + i)}"><ellipse cx="${f1(x - 7)}" cy="${f1(y)}" rx="5" ry="3.5" fill="#ff2a44"/><ellipse cx="${f1(x + 7)}" cy="${f1(y)}" rx="5" ry="3.5" fill="#ff2a44"/></g>`; } s += `<circle cx="540" cy="960" r="230" fill="url(#redglow)" opacity=".3"/>`; }
  s += `<circle cx="540" cy="960" r="1000" fill="url(#coldglow)" opacity=".12"/>`;
  return s;
};
SC.landing = (S, st, u, T) => {
  const R = rnd(4);
  let s = `<rect width="1080" height="1920" fill="#8f978d"/><rect width="1080" height="1920" fill="#1c2230" opacity=".45"/>`;
  for (let i = 0; i < 26; i++) s += `<rect x="${f1(R() * 1080)}" y="${f1(R() * 1400)}" width="${f1(80 + R() * 200)}" height="${f1(40 + R() * 80)}" fill="#000" opacity=".05"/>`;
  s += `<rect y="1440" width="1080" height="480" fill="#5a5e63"/><rect y="1440" width="1080" height="18" fill="#d1b14a"/>`;
  s += `<text x="300" y="760" text-anchor="middle" font-family="BB" font-size="380" fill="#2b2f36" opacity=".88">${S.num || 58}</text><text x="300" y="840" text-anchor="middle" font-family="BB" font-size="64" fill="#2b2f36" opacity=".8" letter-spacing="8">STAIR B</text>`;
  // door right
  const glow = S.doorRed ? `<rect x="610" y="560" width="380" height="890" fill="url(#redglow)" opacity=".45"/>` : '';
  s += glow + `<rect x="640" y="580" width="320" height="860" rx="6" fill="#7a2230" filter="url(#shad)"/><rect x="740" y="660" width="120" height="180" fill="#121722" stroke="#c9ced8" stroke-width="6"/><path d="M740 690 h120 M740 720 h120 M740 750 h120 M740 780 h120 M740 810 h120 M770 660 v180 M800 660 v180 M830 660 v180" stroke="#c9ced8" stroke-width="2" opacity=".45"/>`;
  s += `<rect x="900" y="980" width="34" height="110" rx="12" fill="#c9ced8"/><rect x="664" y="1000" width="140" height="50" rx="6" fill="#e9e6df"/><text x="734" y="1036" text-anchor="middle" font-family="BB" font-size="34" fill="#c3162b">${S.sign || 'NO RE-ENTRY'}</text>`;
  if (S.sil) s += `<svg x="740" y="660" width="120" height="180" viewBox="-200 -520 400 560"><rect x="-200" y="-520" width="400" height="560" fill="#3c0812"/>${zombie(0, 60, 1, T, true)}</svg>`;
  // rail + stairs going down left
  s += stairPath(-40, 1640, 1.6, 1, '#4a4e55') + `<path d="M-20 1320 L560 1000" stroke="#d1b14a" stroke-width="16" stroke-linecap="round"/><path d="M120 1250 v240 M300 1150 v240 M460 1060 v240" stroke="#d1b14a" stroke-width="8"/>`;
  // emergency light
  const on = !S.dim || fr(T * 3) > .2; s += `<rect x="480" y="230" width="140" height="60" rx="10" fill="#e9e6df"/><g opacity="${on ? 1 : .3}" filter="url(#glow)"><circle cx="520" cy="300" r="20" fill="#fff6d8"/><circle cx="580" cy="300" r="20" fill="#fff6d8"/></g><ellipse cx="550" cy="420" rx="520" ry="380" fill="url(#amberglow)" opacity="${on ? .22 : .06}"/>`;
  if (S.jay) s += char({ who: 'jay', x: S.jx || 470, y: 1700, s: 1.25, expr: S.expr || 'worried', look: S.look ?? 1, back: S.back, sweat: S.sweat }, T);
  s += `<rect width="1080" height="1920" fill="#05070d" opacity="${S.dark0 ?? .25}"/>`;
  return s;
};
SC.sdoor = (S, st, u, T) => {
  const bang = S.bang && fr(T * 1.1) < .4 ? Math.sin(T * 60) * 10 : 0, rattle = S.rattle ? Math.sin(T * 40) * 6 * (fr(T * 1.5) < .6) : 0;
  let s = `<rect width="1080" height="1920" fill="#7d857c"/><rect width="1080" height="1920" fill="#141a26" opacity=".5"/>`;
  s += `<g transform="translate(${bang},0)"><rect x="170" y="200" width="740" height="1700" rx="10" fill="#7a2230" filter="url(#shad)"/><rect x="190" y="220" width="700" height="1660" rx="6" fill="none" stroke="#5c1824" stroke-width="8"/>`;
  s += `<rect x="380" y="330" width="320" height="420" fill="#121722" stroke="#c9ced8" stroke-width="10"/>`;
  if (S.sil) s += `<svg x="385" y="335" width="310" height="410" viewBox="-200 -520 400 540"><rect x="-200" y="-520" width="400" height="540" fill="#3c0812"/><ellipse cx="0" cy="-260" rx="400" ry="540" fill="url(#redglow)"/>${zombie(0, 60, 1, T, S.bang)}</svg>`;
  else s += `<rect x="385" y="335" width="310" height="410" fill="url(#coldglow)" opacity=".25"/>`;
  s += `<path d="M380 400 h320 M380 470 h320 M380 540 h320 M380 610 h320 M380 680 h320 M444 330 v420 M508 330 v420 M572 330 v420 M636 330 v420" stroke="#c9ced8" stroke-width="3" opacity=".5"/>`;
  s += `<rect x="300" y="860" width="480" height="210" rx="10" fill="#e9e6df"/><text x="540" y="940" text-anchor="middle" font-family="BB" font-size="64" fill="#1a1a1a" letter-spacing="3">${S.sign1 || 'FLOOR 58 · STAIR B'}</text><text x="540" y="1030" text-anchor="middle" font-family="BB" font-size="74" fill="#c3162b" letter-spacing="4">${S.sign2 || 'NO RE-ENTRY'}</text>`;
  s += `<g transform="translate(0,${rattle})"><rect x="760" y="1180" width="70" height="70" rx="35" fill="#c9ced8"/><rect x="610" y="1196" width="200" height="40" rx="20" fill="#dfe3ea"/></g>`;
  if (S.lock !== undefined) { const open = S.lock === 'open' || (S.lockAt !== undefined && st > S.lockAt); s += `<g transform="translate(795,1520)"><rect x="-60" y="-10" width="120" height="96" rx="16" fill="${open ? '#1f6b45' : '#7a0f1e'}" filter="url(#glowS)"/><path d="M-34 -10 v-36 a34 34 0 0 1 68 0 ${open ? 'v-8' : 'v36'}" fill="none" stroke="${open ? '#46f08a' : '#ff6b7c'}" stroke-width="14" ${open ? 'transform="translate(30,-14)"' : ''}/></g>`; }
  s += `</g>`;
  if (S.hand) s += hand(lerp(1000, 820, ease(st / .6)), lerp(1900, 1290, ease(st / .6)) + rattle, -30, 1.25, '#2f7480');
  if (S.redSpill) s += `<rect width="1080" height="1920" fill="url(#redglow)" opacity=".25"/>`;
  return s;
};
SC.phone = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#7d857c"/><rect width="1080" height="1920" fill="#141a26" opacity=".55"/>`;
  s += `<rect x="260" y="420" width="560" height="900" rx="30" fill="#c8192e" filter="url(#shad)"/><text x="540" y="540" text-anchor="middle" font-family="BB" font-size="100" fill="#fff" letter-spacing="6">EMERGENCY</text><text x="540" y="620" text-anchor="middle" font-family="BB" font-size="76" fill="#ffd9dd" letter-spacing="14">PHONE</text>`;
  const lift = S.lift ? eio((st - S.lift) / .5) : 0;
  s += `<rect x="350" y="680" width="380" height="560" rx="20" fill="#8e1222"/><g transform="translate(${-lift * 160},${-lift * 120}) rotate(${-lift * 20} 540 960)"><rect x="470" y="720" width="140" height="460" rx="60" fill="#1a1c22"/><rect x="450" y="720" width="180" height="110" rx="50" fill="#1a1c22"/><rect x="450" y="1070" width="180" height="110" rx="50" fill="#1a1c22"/></g>`;
  if (S.lift) s += hand(lerp(980, 700, ease(st / .5)), lerp(1900, 1250, ease(st / .5)) - lift * 120, -24, 1.2, '#2f7480');
  if (S.dead) s += `<text x="540" y="1440" text-anchor="middle" font-family="BB" font-size="72" fill="#ffd9dd" opacity="${clamp((st - S.dead) / .2)}" letter-spacing="6">...NO ANSWER</text>`;
  return s;
};
SC.face = (S, st, u, T) => {
  let bg = S.bg === 'hcorr' ? SC.hcorr({ glow: S.glowBg, flicker: S.flicker, alarm: S.alarm }, st, u, T) : S.bg === 'term' ? SC.term({ crowd: 8, alarm: S.alarm, glow: S.glowBg, fg: false }, st, u, T) : S.bg === 'tarmac' ? SC.tarmac({ alarm: true }, st, u, T) : S.bg === 'corr' ? SC.corr({ glow: S.glowBg, flicker: S.flicker }, st, u, T) : S.bg === 'muster' ? SC.muster({ eyes: 0 }, st, u, T) : S.bg === 'office' ? cityWin(T) + `<rect y="1180" width="1080" height="740" fill="#2a2f3d"/>` : S.bg === 'hall' ? SC.hall({ strobe: S.strobe, alarm: S.alarm }, st, u, T) : SC.landing({ num: S.num || 58 }, st, u, T);
  let s = `<g filter="url(#b16)">${bg}</g><rect width="1080" height="1920" fill="#05070d" opacity=".25"/>`;
  s += char({ who: S.who || 'jay', torn: S.torn, armR: S.armR, long: true, x: 540, y: 1560, s: 2.1, expr: S.expr || 'worried', look: S.look, sweat: S.sweat, mouth: S.mouth, talk: S.talk, ph: 1.3 }, T);
  if (strobeOn(S, T)) s += `<rect width="1080" height="1920" fill="#fff" opacity=".3"/>`;
  if (S.alarm) s += `<rect width="1080" height="1920" fill="#ff1e3c" opacity="${.07 + .06 * Math.sin(T * 6)}"/>`;
  if (S.glow === 'red') s += `<rect width="1080" height="1920" fill="url(#redglow)" opacity="${.2 + .08 * Math.sin(T * 5)}"/>`;
  return s;
};

// ---------------- cruise ship scenes ----------------
function sea(T, y0 = 1250, col = '#0a1a33') {
  let s = `<rect x="0" y="${y0}" width="1080" height="${1920 - y0}" fill="${col}"/>`;
  for (let i = 0; i < 16; i++) { const y = y0 + 20 + i * i * 2.6, o = fr(T * .08 + i * .37) * 160; s += `<path d="M${-160 + o} ${y} q40 -10 80 0 t80 0 t80 0 M${380 + o} ${y + 6} q40 -10 80 0 t80 0 M${760 + o} ${y - 4} q40 -10 80 0 t80 0" stroke="#24406e" stroke-width="${2 + i * .3}" fill="none" opacity=".7"/>`; }
  return s;
}
SC.ship = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#060a18"/><rect width="1080" height="1300" fill="url(#bg1)"/>`;
  const R = rnd(8); for (let i = 0; i < 70; i++) s += `<circle cx="${f1(R() * 1080)}" cy="${f1(R() * 700)}" r="${f1(1 + R() * 2)}" fill="#fff" opacity="${.3 + .6 * R()}"/>`;
  s += `<circle cx="850" cy="300" r="70" fill="#f1ecd8" filter="url(#glowS)"/><ellipse cx="850" cy="1300" rx="40" ry="300" fill="#f1ecd8" opacity=".12" filter="url(#b16)"/>`;
  const bob = Math.sin(T * .9) * 6, dx = (S.drift || 0) * u * 80;
  s += `<g transform="translate(${f1(dx)},${f1(bob)})">`;
  s += `<path d="M-60 1060 L1020 1060 L1080 1150 Q1040 1300 980 1310 L40 1310 Q-20 1250 -60 1060Z" fill="#e9edf3"/><path d="M-40 1200 L1060 1200 L1040 1260 L20 1260Z" fill="#1c2c4e"/>`;
  s += `<rect x="40" y="720" width="900" height="340" rx="16" fill="#dfe4ec"/><rect x="140" y="560" width="680" height="170" rx="16" fill="#d3d9e3"/><rect x="560" y="430" width="160" height="140" rx="12" fill="#1c2c4e"/><rect x="580" y="390" width="120" height="60" rx="10" fill="#c3162b"/>`;
  for (let d = 0; d < 7; d++) { const y = 760 + d * 44, red = S.redDecks && d >= 7 - S.redDecks; for (let i = 0; i < 26; i++) { if (R() > .72) continue; const on = !S.flicker || Math.sin(T * 9 + i * d) > -.6; s += `<rect x="${60 + i * 34}" y="${y}" width="20" height="18" rx="3" fill="${red ? '#ff4058' : '#ffd27a'}" opacity="${on ? (red ? .95 : .8) : .15}" ${red ? 'filter="url(#glowS)"' : ''}/>`; } }
  for (let i = 0; i < 8; i++) s += `<rect x="${120 + i * 100}" y="1000" width="78" height="44" rx="20" fill="#f08a1c"/>`;
  s += `</g>` + sea(T, 1260);
  s += `<ellipse cx="500" cy="1300" rx="600" ry="40" fill="#ffd27a" opacity=".1" filter="url(#b16)"/>`;
  return s;
};
// cabin corridor (re-uses the aisle perspective helpers)
SC.corr = (S, st, u, T) => {
  const out = [], lit = S.flicker ? (Math.sin(T * 31) > .5 || Math.sin(T * 9) > .85 ? .3 : 1) : 1;
  out.push(`<rect width="1080" height="1920" fill="#14101a"/>`);
  out.push(quadZ(0, 1, 0, 0, 0, 1, '#2a2430'));
  out.push(quadZ(0, 1, 1, 1, 0, 1, '#3d1f2a'));
  for (let i = 0; i < 14; i++) { const a = i / 14, b = a + .035; out.push(quadZ(.2, .8, 1, 1, a, b, '#5a2c38')); }
  out.push(wallQ(0, 0, 1, 0, 1, '#d8cbb4')); out.push(wallQ(1, 0, 1, 0, 1, '#cfc2aa'));
  out.push(wallQ(0, .82, 1, 0, 1, '#8a6a4a')); out.push(wallQ(1, .82, 1, 0, 1, '#8a6a4a'));
  const fw = [P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)]; out.push(poly(fw, S.glow === 'red' ? '#4a0c16' : '#c9bca4'));
  if (S.glow === 'red') { const c = P(.5, .55, 1); out.push(`<ellipse cx="${c[0]}" cy="${c[1]}" rx="160" ry="220" fill="url(#redglow)" opacity="${.8 + .2 * Math.sin(T * 5)}"/>`); if (S.sil) { const p = P(.5, 1, .92), D = 1 + 6 * .92; out.push(zombie(p[0], p[1], 1.9 / D, T, true)); } }
  // cabin doors with numbers
  let n = 9100;
  for (const side of [0, 1]) for (const [a, b] of [[.06, .14], [.26, .32], [.44, .49], [.6, .64], [.74, .77], [.86, .885]]) {
    out.push(wallQ(side, .2, 1, a, b, '#3a5a8a')); const c = P(side, .3, (a + b) / 2), D = 1 + 6 * (a + b) / 2;
    out.push(`<text x="${f1(c[0] + (side ? -8 : 8) / D)}" y="${f1(c[1])}" text-anchor="middle" font-family="BB" font-size="${f1(60 / D)}" fill="#f1e6c8">${n += 2}</text>`);
  }
  out.push(`<g opacity="${lit}" filter="url(#glow)">` + [.1, .3, .5, .7].map(z => { const p = P(.5, 0, z), D = 1 + 6 * z; return `<ellipse cx="${f1(p[0])}" cy="${f1(p[1] + 30 / D)}" rx="${f1(70 / D)}" ry="${f1(18 / D)}" fill="#fff1d0"/>`; }).join('') + `</g>`);
  out.push(`<rect width="1080" height="1920" fill="url(#amberglow)" opacity="${.08 * lit}"/>`);
  if (S.jay) { const z = S.jayZ || .3, D = 1 + 6 * z, p = P(.5 + (S.jayU || 0), 1, z); out.push(char({ who: 'jay', x: p[0], y: p[1], s: 2.6 / D, back: S.jayBack, expr: S.expr || 'worried', look: S.look }, T)); }
  out.push(`<rect width="1080" height="1920" fill="#05080f" opacity="${.3 + (1 - lit) * .45}"/>`);
  if (S.alarm) out.push(`<rect width="1080" height="1920" fill="#ff1e3c" opacity="${.07 + .06 * Math.sin(T * 6)}"/>`);
  return out.join('');
};
SC.deck = (S, st, u, T) => {
  // top-down deck plan, bow at the top
  let s = `<rect width="1080" height="1920" fill="#0b1120"/><rect width="1080" height="1920" fill="url(#grid)" opacity=".6"/>`;
  s += `<path d="M540 330 C 760 420, 800 700, 800 900 L 800 1560 Q 800 1620 740 1620 L 340 1620 Q 280 1620 280 1560 L 280 900 C 280 700, 320 420, 540 330Z" fill="#141c30" stroke="#3a4c78" stroke-width="6"/>`;
  s += `<text x="540" y="300" text-anchor="middle" font-family="IB" font-weight="700" font-size="28" fill="#7f8fb2" letter-spacing="6">▲ BOW</text>`;
  const M = [[400, 820], [680, 820], [400, 1300], [680, 1300]];
  for (const [x, y] of M) s += `<rect x="${x - 50}" y="${y - 50}" width="100" height="100" rx="18" fill="#0f2a1e" stroke="#46f08a" stroke-width="5"/><text x="${x}" y="${y + 18}" text-anchor="middle" font-family="BB" font-size="56" fill="#46f08a">M</text>`;
  const R = rnd(13), N = 150, k = S.converge ? eio((st - (S.converge[0] || 0)) / (S.converge[1] || 2)) : 0, nred = S.reds || 0;
  for (let i = 0; i < N; i++) {
    let x = 310 + R() * 460, y = 520 + R() * 1060; const m = M[i % 4], tx = m[0] + (R() - .5) * 120, ty = m[1] + (R() - .5) * 120;
    if (x < 540 - (y - 330) * .6 && y < 800) x = 540 - (y - 330) * .4;
    x = lerp(x, tx, k); y = lerp(y, ty, k);
    const red = i < nred;
    s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${red ? 9 : 7}" fill="${red ? '#ff4058' : '#efe4cc'}" ${red ? 'filter="url(#glowS)"' : ''}/>`;
  }
  if (S.label) s += `<rect x="240" y="1680" width="600" height="80" rx="40" fill="#0b1120" stroke="${S.labelCol || '#ffc43c'}" stroke-width="4"/><text x="540" y="1735" text-anchor="middle" font-family="BB" font-size="54" fill="${S.labelCol || '#ffc43c'}" letter-spacing="3">${S.label}</text>`;
  return s;
};
SC.signal = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#0b1120"/><rect width="1080" height="1920" fill="url(#redglow)" opacity=".12"/>`;
  s += `<text x="540" y="620" text-anchor="middle" font-family="IB" font-weight="700" font-size="36" fill="#e9edf5" letter-spacing="7">GENERAL EMERGENCY SIGNAL</text>`;
  const step = .32, k = (st - (S.at || 0)) / step;
  for (let i = 0; i < 7; i++) { const on = k > i; s += `<rect x="${110 + i * 92}" y="760" width="60" height="60" rx="30" fill="${on ? '#ffc43c' : '#2a3350'}" ${on ? 'filter="url(#glowS)"' : ''}/>`; }
  const lon = k > 7.6; s += `<rect x="110" y="880" width="860" height="60" rx="30" fill="${lon ? '#ff4058' : '#2a3350'}" ${lon ? 'filter="url(#glowS)"' : ''}/>`;
  s += `<text x="540" y="1060" text-anchor="middle" font-family="BB" font-size="96" fill="#f5f5fa" letter-spacing="3">7 SHORT · 1 LONG</text>`;
  if (S.sub2) s += `<text x="540" y="1160" text-anchor="middle" font-family="IB" font-weight="700" font-size="34" fill="#ffc43c" letter-spacing="5">${S.sub2}</text>`;
  return s;
};
SC.wtd = (S, st, u, T) => {
  const k = S.close ? eio(clamp((st - S.close[0]) / (S.close[1] - S.close[0]))) : (S.closed ? 1 : 0);
  let s = `<rect width="1080" height="1920" fill="#2a2f38"/>`;
  // corridor beyond
  s += `<svg x="190" y="420" width="700" height="1180" viewBox="0 0 700 1180"><rect width="700" height="1180" fill="#1a1416"/><rect y="900" width="700" height="280" fill="#3d1f2a"/>`;
  if (S.sil) s += `<ellipse cx="350" cy="700" rx="420" ry="560" fill="url(#redglow)" opacity=".7"/>${zombie(350, 1150, 1.6, T, true)}${S.sil > 1 ? zombie(120, 1100, 1.1, T + 1, false) + zombie(590, 1110, 1.2, T + 2, false) : ''}`;
  s += `</svg>`;
  s += `<rect x="150" y="380" width="780" height="1260" rx="30" fill="none" stroke="#8a919e" stroke-width="40"/>`;
  for (let i = 0; i < 14; i++) s += `<path d="M${110 + i * 64} 1700 l40 0 l-60 80 l-40 0z" fill="${i % 2 ? '#e9c23a' : '#1a1a1a'}"/>`;
  const dx = lerp(-720, 0, k);
  s += `<g transform="translate(${f1(dx)},0)"><rect x="190" y="420" width="700" height="1180" fill="url(#steel)"/>`;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) s += `<circle cx="${260 + c * 186}" cy="${500 + r * 250}" r="10" fill="#2a303e"/>`;
  s += `<rect x="760" y="900" width="40" height="200" rx="16" fill="#2a303e"/><text x="540" y="760" text-anchor="middle" font-family="BB" font-size="78" fill="#1a1d24" opacity=".65" letter-spacing="4">WATERTIGHT DOOR</text></g>`;
  const rot = T * 6; s += `<g transform="translate(540,300)"><circle r="50" fill="#3a2a08"/><path d="M0 0 L${f1(Math.cos(rot) * 160)} ${f1(Math.sin(rot) * 50)} L${f1(Math.cos(rot + .5) * 160)} ${f1(Math.sin(rot + .5) * 50)}Z" fill="#ffb030" opacity=".35"/><circle r="34" fill="#ffb030" filter="url(#glow)" opacity="${S.close || S.closed ? .6 + .4 * Math.sin(T * 12) : .25}"/></g>`;
  if (S.hand) s += hand(lerp(1000, 860, ease(st / .5)), lerp(1900, 1180, ease(st / .5)), -24, 1.2, '#2f7480');
  return s;
};
SC.boat = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#0a0f1e"/><rect width="1080" height="1920" fill="url(#bg1)"/>`;
  s += `<rect x="0" y="380" width="1080" height="80" fill="#dfe4ec"/><rect x="0" y="460" width="1080" height="24" fill="#a9b2c2"/>`;
  for (const x of [200, 880]) s += `<path d="M${x} 480 L${x} 700 Q${x} 760 ${x + (x < 500 ? 80 : -80)} 760" stroke="#c9ced8" stroke-width="26" fill="none"/>`;
  const sw = Math.sin(T * 1.3) * 10;
  s += `<g transform="translate(0,${f1(sw)})"><path d="M240 780 h600 v40" stroke="#555" stroke-width="6"/><line x1="280" y1="760" x2="280" y2="900" stroke="#888" stroke-width="5"/><line x1="800" y1="760" x2="800" y2="900" stroke="#888" stroke-width="5"/>`;
  s += `<path d="M150 980 Q150 880 300 880 L780 880 Q930 880 930 980 L900 1120 Q880 1180 800 1180 L280 1180 Q200 1180 180 1120Z" fill="#f08a1c" filter="url(#shad)"/><rect x="230" y="900" width="620" height="90" rx="40" fill="#f5a24a"/>`;
  for (let i = 0; i < 6; i++) s += `<rect x="${270 + i * 95}" y="920" width="56" height="46" rx="12" fill="#1c2c4e"/>`;
  s += `<text x="540" y="1110" text-anchor="middle" font-family="BB" font-size="70" fill="#fff" letter-spacing="6">LIFEBOAT 7</text></g>`;
  s += sea(T, 1380, '#08152b');
  if (S.water) s += `<g transform="translate(540,1540)"><rect x="-260" y="-80" width="520" height="160" rx="24" fill="#0b1120" stroke="#9fd8ff" stroke-width="5"/><text x="0" y="28" text-anchor="middle" font-family="BB" font-size="88" fill="#9fd8ff" letter-spacing="3">3 L WATER / PERSON</text></g>`;
  return s;
};
SC.muster = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#241c22"/><rect y="0" width="1080" height="300" fill="#1a1418"/>`;
  s += `<rect x="290" y="340" width="500" height="150" rx="16" fill="#0f6b3e"/><text x="540" y="440" text-anchor="middle" font-family="BB" font-size="92" fill="#fff" letter-spacing="6">MUSTER B</text>`;
  s += `<g filter="url(#glow)" opacity=".7"><ellipse cx="300" cy="260" rx="90" ry="14" fill="#fff1d0"/><ellipse cx="780" cy="260" rx="90" ry="14" fill="#fff1d0"/></g>`;
  const R = rnd(17), rows = [[700, .55, 12], [880, .7, 10], [1100, .9, 8], [1400, 1.3, 6]];
  for (const [y, sc, n] of rows) for (let i = 0; i < n; i++) {
    const x = (i + .5 + (R() - .5) * .4) * 1080 / n, red = S.eyes && R() < (S.eyes || 0);
    const col = ['#3a3550', '#2f3a58', '#40405a'][i % 3];
    s += `<g ${y > 1300 ? 'filter="url(#b8)"' : ''}>${silPerson(x, y + 260 * sc, sc * .9, col)}<rect x="${f1(x - 110 * sc * .9)}" y="${f1(y + 260 * sc - 200 * sc * .9)}" width="${f1(220 * sc * .9)}" height="${f1(130 * sc * .9)}" rx="${f1(30 * sc)}" fill="#f08a1c" opacity=".9"/>`;
    if (red) s += `<g filter="url(#glowS)"><ellipse cx="${f1(x - 36 * sc * .9)}" cy="${f1(y + 260 * sc - 306 * sc * .9)}" rx="${f1(14 * sc)}" ry="${f1(9 * sc)}" fill="#ff2a44"/><ellipse cx="${f1(x + 36 * sc * .9)}" cy="${f1(y + 260 * sc - 306 * sc * .9)}" rx="${f1(14 * sc)}" ry="${f1(9 * sc)}" fill="#ff2a44"/></g>`;
    s += `</g>`;
  }
  s += `<rect width="1080" height="1920" fill="#05080f" opacity=".2"/>`;
  if (S.alarm) s += `<rect width="1080" height="1920" fill="#ff1e3c" opacity="${.07 + .06 * Math.sin(T * 6)}"/>`;
  return s;
};

// ---------------- airport scenes ----------------
function planeSil(x, y, s, col = '#0b0f1a', lights = true, T = 0) {
  let g = `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><path d="M-520 0 Q-540 -40 -480 -60 L420 -70 Q520 -60 560 -20 Q540 10 470 12 L-470 12 Q-520 10 -520 0Z" fill="${col}"/>`;
  g += `<path d="M-60 -20 L-260 180 L-180 180 L120 -10Z" fill="${col}"/><path d="M-440 -60 L-520 -260 L-450 -260 L-360 -64Z" fill="${col}"/>`;
  if (lights) { g += `<g filter="url(#glowS)"><circle cx="-505" cy="-255" r="10" fill="#ff3b4e" opacity="${fr(T * .9) < .15 ? 1 : .2}"/><circle cx="-240" cy="176" r="8" fill="#46f08a"/></g>`; for (let i = 0; i < 22; i++) g += `<rect x="${-380 + i * 34}" y="-46" width="14" height="12" rx="4" fill="#ffd27a" opacity=".55"/>`; }
  return g + '</g>';
}
SC.term = (S, st, u, T) => {
  const out = [], lit = S.flicker ? (Math.sin(T * 29) > .5 || Math.sin(T * 7) > .85 ? .35 : 1) : 1;
  out.push(`<rect width="1080" height="1920" fill="#0c1020"/>`);
  out.push(quadZ(0, 1, 0, 0, 0, 1, '#1d2234'));
  out.push(quadZ(0, 1, 1, 1, 0, 1, '#2d3446'));
  for (let i = 0; i < 12; i++) { const a = i / 12, b = a + .01; out.push(quadZ(0, 1, 1, 1, a, b, '#3a4256')); }
  // left wall = big windows to the apron at night
  out.push(wallQ(0, 0, 1, 0, 1, '#0a1226'));
  for (let i = 0; i < 9; i++) { const a = i / 9, b = a + .1; out.push(wallQ(0, .12, .82, a, b, '#071022', 'stroke="#3a4560" stroke-width="5"')); }
  { const p = P(0, .62, .45), D = 1 + 6 * .45; out.push(`<g opacity=".9">${planeSil(p[0] - 60 / D, p[1], .55 / D, '#141a2c', true, T)}</g>`); }
  // right wall = gates
  out.push(wallQ(1, 0, 1, 0, 1, '#262c3e'));
  const gates = S.gates || ['E14', 'E15', 'E16', 'E17', 'E18'];
  [[.05, .16], [.25, .33], [.42, .48], [.56, .6], [.68, .71]].forEach(([a, b], i) => {
    out.push(wallQ(1, .3, 1, a, b, '#1a1f2e'));
    const c = P(1, .18, (a + b) / 2), D = 1 + 6 * (a + b) / 2;
    out.push(`<rect x="${f1(c[0] - 150 / D)}" y="${f1(c[1] - 40 / D)}" width="${f1(130 / D)}" height="${f1(70 / D)}" rx="${f1(8 / D)}" fill="#f1c232"/><text x="${f1(c[0] - 85 / D)}" y="${f1(c[1] + 12 / D)}" text-anchor="middle" font-family="BB" font-size="${f1(56 / D)}" fill="#141414">${gates[i]}</text>`);
  });
  // far end
  const fw = [P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)]; out.push(poly(fw, S.glow === 'red' ? '#4a0c16' : '#1a2034'));
  if (S.glow === 'red') { const c = P(.5, .6, 1); out.push(`<ellipse cx="${c[0]}" cy="${c[1]}" rx="200" ry="200" fill="url(#redglow)" opacity="${.8 + .2 * Math.sin(T * 5)}"/>`); }
  if (S.zomb) { const R = rnd(3); for (let i = 0; i < S.zomb; i++) { const z = .7 + .25 * R(), D = 1 + 6 * z, p = P(.3 + .4 * R(), 1, z); out.push(zombie(p[0], p[1], 1.9 / D, T + i, i % 2 === 0)); } }
  // ceiling light bands
  out.push(`<g opacity="${.8 * lit}" filter="url(#glow)">${[.2, .5, .8].map(uu => poly([P(uu - .02, 0, .05), P(uu + .02, 0, .05), P(uu + .02, 0, .98), P(uu - .02, 0, .98)], '#e8eeff')).join('')}</g>`);
  // crowd
  const n = S.crowd ?? 10, R2 = rnd(19);
  const people = []; for (let i = 0; i < n; i++) people.push([.1 + .85 * R2(), .2 + .6 * R2(), R2()]);
  people.sort((a, b) => b[0] - a[0]);
  for (const [z, uu, c] of people) { const D = 1 + 6 * z, run = S.run ? Math.sin(T * 9 + c * 9) * 8 / D : 0, p = P(uu, 1, z); out.push(silPerson(p[0] + run, p[1], 2.2 / D, ['#30384f', '#3a3550', '#2a3448', '#40405a'][Math.floor(c * 4)], 1, D < 1.8 ? 'filter="url(#b8)"' : '')); }
  if (S.jay) { const z = S.jayZ || .25, D = 1 + 6 * z, p = P(.5 + (S.jayU || 0), 1, z); out.push(char({ who: 'jay', x: p[0], y: p[1], s: 2.6 / D, back: S.jayBack, expr: S.expr || 'worried', look: S.look }, T)); }
  out.push(`<rect width="1080" height="1920" fill="#05080f" opacity="${.22 + (1 - lit) * .45}"/>`);
  if (S.alarm) out.push(`<rect width="1080" height="1920" fill="#ff1e3c" opacity="${.07 + .06 * Math.sin(T * 6)}"/>`);
  if (S.fg !== false) out.push(silPerson(-60, 2060, 3.3, '#0b0f1a', 1, 'filter="url(#b30)"'));
  return out.join('');
};
SC.board = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#0d111c"/><rect x="60" y="360" width="960" height="1160" rx="20" fill="#05070c" stroke="#2a3040" stroke-width="10" filter="url(#shad)"/>`;
  s += `<text x="110" y="450" font-family="BB" font-size="66" fill="#ffc43c" letter-spacing="6">DEPARTURES</text><text x="970" y="450" text-anchor="end" font-family="BB" font-size="52" fill="#8a93a8">${S.clock || '21:47'}</text>`;
  const rows = [['DL 1123', 'NEW YORK', 'E14'], ['DL 455', 'CHICAGO', 'E16'], ['DL 2280', 'MIAMI', 'D9'], ['DL 917', 'LONDON', 'F3'], ['DL 38', 'TOKYO', 'F7'], ['DL 1610', 'DENVER', 'B22'], ['DL 702', 'SEATTLE', 'A11'], ['DL 1954', 'BOSTON', 'C40']];
  rows.forEach((r, i) => {
    const y = 540 + i * 116, flip = S.cancel !== undefined && st > S.cancel + i * .12, mid = S.cancel !== undefined && Math.abs(st - S.cancel - i * .12) < .08;
    s += `<rect x="90" y="${y - 50}" width="900" height="96" rx="8" fill="#111521"/>`;
    s += `<text x="110" y="${y + 18}" font-family="BB" font-size="54" fill="#e9edf5" letter-spacing="2">${r[0]}</text><text x="350" y="${y + 18}" font-family="BB" font-size="54" fill="#e9edf5" letter-spacing="2">${r[1]}</text><text x="680" y="${y + 18}" font-family="BB" font-size="54" fill="#e9edf5">${r[2]}</text>`;
    s += `<text x="970" y="${y + 18}" text-anchor="end" font-family="BB" font-size="54" fill="${flip ? '#ff4058' : '#46f08a'}" ${flip ? 'filter="url(#glowS)"' : ''} opacity="${mid ? .2 : 1}">${flip ? 'CANCELLED' : 'ON TIME'}</text>`;
  });
  return s;
};
SC.atl = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#0b1120"/><rect width="1080" height="1920" fill="url(#grid)" opacity=".6"/>`;
  const C = ['T', 'A', 'B', 'C', 'D', 'E', 'F'], y0 = 470, gap = 170, red = S.inf || [];
  s += `<rect x="180" y="${y0 - 160}" width="720" height="90" rx="20" fill="#1a2338" stroke="#3a4c78" stroke-width="4"/><text x="540" y="${y0 - 102}" text-anchor="middle" font-family="IB" font-weight="700" font-size="32" fill="#9fb0d8" letter-spacing="6">DOMESTIC TERMINAL</text>`;
  s += `<rect x="520" y="${y0 - 70}" width="40" height="${gap * 6 + 70}" fill="#0f1526" stroke="#ffc43c" stroke-width="3" stroke-dasharray="14 10"/>`;
  C.forEach((c, i) => {
    const y = y0 + i * gap, r = red.includes(c);
    s += `<rect x="120" y="${y - 32}" width="840" height="64" rx="32" fill="${r ? '#4a0d18' : '#17203a'}" stroke="${r ? '#ff4058' : '#3a4c78'}" stroke-width="4" ${r ? 'filter="url(#glowS)"' : ''}/>`;
    s += `<circle cx="540" cy="${y}" r="26" fill="#0b1120" stroke="#ffc43c" stroke-width="5"/><text x="80" y="${y + 18}" text-anchor="middle" font-family="BB" font-size="56" fill="${r ? '#ff6b7c' : '#e9edf5'}">${c}</text>`;
  });
  if (S.train !== undefined) { const k = Array.isArray(S.train) ? lerp(S.train[0], S.train[1], eio(u)) : S.train, y = y0 - 40 + k * gap; s += `<rect x="514" y="${f1(y - 50)}" width="52" height="100" rx="18" fill="#ffc43c" filter="url(#glowS)"/>`; }
  if (S.you !== undefined) { const k = Array.isArray(S.you) ? lerp(S.you[0], S.you[1], eio(u)) : S.you, y = y0 + k * gap, x = S.youX || 780; s += `<circle cx="${x}" cy="${f1(y)}" r="16" fill="#ffc43c" filter="url(#glowS)"/><circle cx="${x}" cy="${f1(y)}" r="${26 + 6 * Math.sin(T * 5)}" fill="none" stroke="#ffc43c" stroke-width="4"/><text x="${x}" y="${f1(y - 44)}" text-anchor="middle" font-family="IB" font-weight="700" font-size="28" fill="#ffc43c" letter-spacing="2">JAY</text>`; }
  if (S.label) s += `<rect x="190" y="1650" width="700" height="84" rx="42" fill="#0b1120" stroke="${S.labelCol || '#ffc43c'}" stroke-width="4"/><text x="540" y="1708" text-anchor="middle" font-family="BB" font-size="56" fill="${S.labelCol || '#ffc43c'}" letter-spacing="3">${S.label}</text>`;
  return s;
};
SC.walk = (S, st, u, T) => {
  const out = [];
  out.push(`<rect width="1080" height="1920" fill="#0d1018"/>`);
  out.push(quadZ(0, 1, 0, 0, 0, 1, '#1b2030'));
  out.push(quadZ(0, 1, 1, 1, 0, 1, '#2a2f3c'));
  for (const [u0, u1] of [[.08, .3], [.7, .92]]) { out.push(quadZ(u0, u1, 1, 1, 0, 1, '#3c4250')); for (let i = 0; i < 18; i++) { const a = fr(i / 18 + T * .08 * (u0 < .5 ? 1 : -1)); out.push(quadZ(u0, u1, 1, 1, a, Math.min(1, a + .006), '#555c6c')); } }
  out.push(wallQ(0, 0, 1, 0, 1, '#20283c')); out.push(wallQ(1, 0, 1, 0, 1, '#20283c'));
  const cols = ['#1f6b8a', '#8a3a5a', '#d08a2a', '#3a8a5a', '#6a4aa0'];
  for (const side of [0, 1]) for (let i = 0; i < 8; i++) { const a = i / 8, b = a + .07; out.push(wallQ(side, .2, .6, a, b, cols[(i + side * 2) % 5], 'opacity=".55"')); }
  const fw = [P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)]; out.push(poly(fw, S.glow === 'red' ? '#4a0c16' : '#141a28'));
  if (S.glow === 'red') { const c = P(.5, .6, 1); out.push(`<ellipse cx="${c[0]}" cy="${c[1]}" rx="160" ry="200" fill="url(#redglow)" opacity="${.8 + .2 * Math.sin(T * 5)}"/>`); }
  { const c = P(.5, .12, .55), D = 1 + 6 * .55; out.push(`<rect x="${f1(c[0] - 260 / D)}" y="${f1(c[1] - 50 / D)}" width="${f1(520 / D)}" height="${f1(100 / D)}" rx="${f1(10 / D)}" fill="#f1c232"/><text x="${f1(c[0])}" y="${f1(c[1] + 20 / D)}" text-anchor="middle" font-family="BB" font-size="${f1(64 / D)}" fill="#141414">${S.sign || '◀ CONCOURSE E  ·  F ▶'}</text>`); }
  out.push(`<g opacity=".8" filter="url(#glow)">${poly([P(.46, 0, .05), P(.54, 0, .05), P(.54, 0, .98), P(.46, 0, .98)], '#e8eeff')}</g>`);
  if (S.jay) { const z = S.jayZ || .22, D = 1 + 6 * z, p = P(.5, 1, z); out.push(char({ who: 'jay', x: p[0], y: p[1], s: 2.6 / D, back: true, expr: 'worried' }, T)); }
  out.push(`<rect width="1080" height="1920" fill="#05080f" opacity=".25"/>`);
  return out.join('');
};
SC.edoor = (S, st, u, T) => {
  const k = S.bar !== undefined ? eio(clamp((st - S.bar) / .35)) : 0, alarm = S.alarmOn !== undefined && st > S.alarmOn;
  let s = `<rect width="1080" height="1920" fill="#2a2f3c"/><rect width="1080" height="1920" fill="url(#coldglow)" opacity=".12"/>`;
  s += `<rect x="200" y="300" width="680" height="1500" rx="10" fill="#4a5262" filter="url(#shad)"/><rect x="240" y="340" width="600" height="1440" fill="url(#steel)"/>`;
  s += `<rect x="300" y="420" width="480" height="300" rx="14" fill="#c8192e"/><text x="540" y="520" text-anchor="middle" font-family="BB" font-size="84" fill="#fff" letter-spacing="4">EMERGENCY EXIT</text><text x="540" y="610" text-anchor="middle" font-family="BB" font-size="70" fill="#ffd9dd" letter-spacing="4">ALARM WILL SOUND</text><text x="540" y="680" text-anchor="middle" font-family="IB" font-weight="700" font-size="30" fill="#ffd9dd" letter-spacing="4">AIRFIELD · NO RE-ENTRY</text>`;
  s += `<g transform="translate(0,${f1(k * 18)})"><rect x="270" y="${1060}" width="540" height="70" rx="30" fill="#c9ced8" filter="url(#shad)"/><rect x="290" y="1074" width="500" height="20" rx="10" fill="#fff" opacity=".5"/></g>`;
  s += `<rect x="740" y="240" width="110" height="60" rx="10" fill="#3a3f4c"/><g filter="url(#glow)" opacity="${alarm && fr(T * 3) < .5 ? 1 : .15}"><circle cx="795" cy="270" r="22" fill="#ff2a44"/></g>`;
  if (S.bar !== undefined) s += hand(lerp(1000, 640, ease(st / .5)), lerp(1900, 1210, ease(st / .5)) + k * 30, -20, 1.3, '#2f7480');
  if (alarm) s += `<rect width="1080" height="1920" fill="#ff1e3c" opacity="${.08 + .07 * Math.sin(T * 7)}"/>`;
  return s;
};
SC.tarmac = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#05070f"/><rect width="1080" height="1100" fill="url(#bg1)"/>`;
  const R = rnd(4); for (let i = 0; i < 40; i++) s += `<circle cx="${f1(R() * 1080)}" cy="${f1(R() * 600)}" r="${f1(1 + R() * 1.6)}" fill="#fff" opacity="${.3 + .5 * R()}"/>`;
  s += `<rect x="0" y="1000" width="1080" height="920" fill="#151820"/><path d="M380 1000 L700 1000 L1300 1920 L-220 1920Z" fill="#1c2029"/>`;
  for (let i = 0; i < 12; i++) { const k = i / 12, y = 1000 + 920 * k ** 1.8; s += `<rect x="${f1(538 - 4 - 30 * k)}" y="${f1(y)}" width="${f1(8 + 60 * k)}" height="${f1(4 + 40 * k)}" fill="#e9edf5" opacity=".7"/>`; }
  for (let i = 0; i < 14; i++) { const k = i / 14, y = 1000 + 920 * k ** 1.8; for (const sd of [-1, 1]) s += `<circle cx="${f1(540 + sd * (160 + 900 * k))}" cy="${f1(y)}" r="${f1(3 + 10 * k)}" fill="${sd < 0 ? '#4aa3ff' : '#ffd27a'}" filter="url(#glowS)"/>`; }
  s += planeSil(700, 980, .55, '#0b0f1a', true, T);
  s += `<rect x="0" y="560" width="420" height="440" fill="#141a2c"/><rect x="0" y="620" width="420" height="60" fill="#ffd27a" opacity=".35"/>`;
  if (S.alarm) s += `<g filter="url(#glow)"><circle cx="380" cy="600" r="${16 + 4 * Math.sin(T * 8)}" fill="#ff2a44"/></g>`;
  if (S.people) { const R2 = rnd(9); for (let i = 0; i < S.people; i++) { const z = R2(), x = 300 + 500 * R2() + Math.sin(T * 6 + i) * 10, y = 1150 + 600 * z; s += silPerson(x, y, .35 + .5 * z, '#232a3e', 1, z > .7 ? 'filter="url(#b8)"' : ''); } }
  if (S.zomb) { for (let i = 0; i < S.zomb; i++) s += zombie(200 + i * 70, 1080 + (i % 2) * 30, .32, T + i, false); }
  return s;
};

// ---------------- hospital scenes ----------------
CH.nurse = { skin: '#c88d65', skinD: '#ad7350', top: '#4f78b8', topD: '#3a5a90', hair: '#1c1513', bun: true };
function lightsFn(S, T, st) {
  if (S.out !== undefined) return st < S.out ? 1 : (S.back !== undefined && st > S.back ? 1 : 0);
  return S.flicker ? (Math.sin(T * 31) > .5 || Math.sin(T * 9) > .85 ? .3 : 1) : 1;
}
SC.hcorr = (S, st, u, T) => {
  const out = [], lit = lightsFn(S, T, st);
  out.push(`<rect width="1080" height="1920" fill="#101418"/>`);
  out.push(quadZ(0, 1, 0, 0, 0, 1, '#c9d2d6'));
  out.push(quadZ(0, 1, 1, 1, 0, 1, '#8fa3a8'));
  for (let i = 0; i < 16; i++) { const a = i / 16; out.push(quadZ(0, 1, 1, 1, a, a + .004, '#7a8c91')); }
  out.push(wallQ(0, 0, 1, 0, 1, '#dde3e5')); out.push(wallQ(1, 0, 1, 0, 1, '#d3dadd'));
  out.push(wallQ(0, .62, .66, 0, 1, '#4f8a8a')); out.push(wallQ(1, .62, .66, 0, 1, '#4f8a8a'));
  let n = 401;
  for (const side of [0, 1]) for (const [a, b] of [[.06, .15], [.27, .34], [.46, .51], [.62, .66], [.76, .79]]) {
    out.push(wallQ(side, .25, 1, a, b, '#6d9fb0')); const c = P(side, .2, (a + b) / 2), D = 1 + 6 * (a + b) / 2;
    out.push(`<text x="${f1(c[0])}" y="${f1(c[1])}" text-anchor="middle" font-family="BB" font-size="${f1(56 / D)}" fill="#33464c">${n++}</text>`);
  }
  // smoke barrier doors halfway
  if (S.barrier !== false) { const z = .55, a = P(.06, .05, z), b = P(.94, 1, z); out.push(`<rect x="${f1(a[0])}" y="${f1(a[1])}" width="${f1(b[0] - a[0])}" height="${f1(b[1] - a[1])}" fill="none" stroke="#9aa6ad" stroke-width="${f1(40 / (1 + 6 * z))}"/>`); }
  const fw = [P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)]; out.push(poly(fw, S.glow === 'red' ? '#4a0c16' : '#b8c4c8'));
  if (S.glow === 'red') { const c = P(.5, .6, 1); out.push(`<ellipse cx="${c[0]}" cy="${c[1]}" rx="180" ry="220" fill="url(#redglow)" opacity="${.8 + .2 * Math.sin(T * 5)}"/>`); }
  if (S.zomb) { const R = rnd(5); for (let i = 0; i < S.zomb; i++) { const z = .75 + .2 * R(), D = 1 + 6 * z, p = P(.3 + .4 * R(), 1, z); out.push(zombie(p[0], p[1], 1.9 / D, T + i, i === 0)); } }
  // gurney
  { const z = .3, D = 1 + 6 * z, p = P(.16, .78, z); out.push(`<rect x="${f1(p[0] - 10 / D)}" y="${f1(p[1] - 60 / D)}" width="${f1(420 / D)}" height="${f1(60 / D)}" rx="${f1(14 / D)}" fill="#eef2f4"/><rect x="${f1(p[0] + 20 / D)}" y="${f1(p[1])}" width="${f1(12 / D)}" height="${f1(150 / D)}" fill="#8a949a"/><rect x="${f1(p[0] + 360 / D)}" y="${f1(p[1])}" width="${f1(12 / D)}" height="${f1(150 / D)}" fill="#8a949a"/>`); }
  out.push(`<g opacity="${.85 * lit}" filter="url(#glow)">${[.1, .3, .5, .7, .9].map(z => poly([P(.42, 0, z), P(.58, 0, z), P(.58, 0, z + .04), P(.42, 0, z + .04)], '#f4fbff')).join('')}</g>`);
  if (S.jay) { const z = S.jayZ || .25, D = 1 + 6 * z, p = P(.5 + (S.jayU || 0), 1, z); out.push(char({ who: S.who || 'jay', x: p[0], y: p[1], s: 2.6 / D, back: S.jayBack, expr: S.expr || 'worried', look: S.look }, T)); }
  out.push(`<rect width="1080" height="1920" fill="#05080f" opacity="${.18 + (1 - lit) * .72}"/>`);
  if (lit < .5) { out.push(`<g filter="url(#glow)"><rect x="470" y="300" width="140" height="44" rx="8" fill="#2fd07a" opacity=".85"/></g><text x="540" y="333" text-anchor="middle" font-family="BB" font-size="34" fill="#05200f">EXIT</text>`); }
  if (S.alarm) out.push(`<rect width="1080" height="1920" fill="#ff1e3c" opacity="${.06 + .06 * Math.sin(T * 6)}"/>`);
  return out.join('');
};
SC.hplan = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#0b1120"/><rect width="1080" height="1920" fill="url(#grid)" opacity=".6"/>`;
  const zones = [[140, 420, 800, 400, 'ZONE A'], [140, 860, 800, 400, 'ZONE B'], [140, 1300, 800, 400, 'ZONE C']], red = S.inf || [];
  zones.forEach(([x, y, w, h, lab], i) => {
    const r = red.includes(i);
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${r ? '#4a0d18' : '#141c30'}" stroke="${r ? '#ff4058' : '#3a4c78'}" stroke-width="6" ${r ? 'filter="url(#glowS)"' : ''}/>`;
    s += `<text x="${x + 30}" y="${y + 56}" font-family="IB" font-weight="700" font-size="30" fill="${r ? '#ff6b7c' : '#7f8fb2'}" letter-spacing="4">${lab}</text>`;
    for (let k = 0; k < 6; k++) s += `<rect x="${x + 40 + k * 125}" y="${y + 90}" width="100" height="90" rx="8" fill="none" stroke="${r ? '#7a2030' : '#2a3a5c'}" stroke-width="3"/>`;
  });
  for (const y of [840, 1280]) { const closed = S.shut && S.shut.includes(y) && st > (S.shutAt || 0); s += `<rect x="460" y="${y - 12}" width="160" height="24" rx="6" fill="${closed ? '#ffc43c' : '#46f08a'}" filter="url(#glowS)"/><text x="660" y="${y + 12}" font-family="IB" font-weight="700" font-size="26" fill="${closed ? '#ffc43c' : '#46f08a'}" letter-spacing="3">${closed ? 'CLOSED' : 'SMOKE DOOR'}</text>`; }
  if (S.ruler) s += `<path d="M900 860 V1240" stroke="#ffc43c" stroke-width="5" stroke-dasharray="14 10"/><text x="920" y="1060" font-family="BB" font-size="52" fill="#ffc43c" transform="rotate(90 920 1060)">≤ 200 FT</text>`;
  if (S.you !== undefined) { const k = Array.isArray(S.you) ? lerp(S.you[0], S.you[1], eio(u)) : S.you, y = 420 + k * 440 + 300; s += `<circle cx="540" cy="${f1(y)}" r="18" fill="#ffc43c" filter="url(#glowS)"/><circle cx="540" cy="${f1(y)}" r="${28 + 6 * Math.sin(T * 5)}" fill="none" stroke="#ffc43c" stroke-width="4"/><text x="540" y="${f1(y - 46)}" text-anchor="middle" font-family="IB" font-weight="700" font-size="28" fill="#ffc43c" letter-spacing="2">JAY</text>`; }
  if (S.label) s += `<rect x="190" y="1750" width="700" height="84" rx="42" fill="#0b1120" stroke="${S.labelCol || '#ffc43c'}" stroke-width="4"/><text x="540" y="1808" text-anchor="middle" font-family="BB" font-size="56" fill="${S.labelCol || '#ffc43c'}" letter-spacing="3">${S.label}</text>`;
  return s;
};
SC.sbar = (S, st, u, T) => {
  const k = S.close !== undefined ? eio(clamp((st - S.close) / .9)) : (S.closed ? 1 : 0);
  let s = `<rect width="1080" height="1920" fill="#c9d2d6"/><rect y="1500" width="1080" height="420" fill="#8fa3a8"/><rect width="1080" height="1920" fill="#0b1018" opacity=".35"/>`;
  s += `<rect x="90" y="300" width="900" height="1220" fill="#2a3038"/>`;
  s += `<svg x="130" y="340" width="820" height="1180" viewBox="0 0 820 1180"><rect width="820" height="1180" fill="#b8c4c8"/><rect y="900" width="820" height="280" fill="#7a8c91"/>`;
  if (S.zomb) s += `<rect width="820" height="1180" fill="#4a0c16" opacity=".6"/><ellipse cx="410" cy="700" rx="500" ry="600" fill="url(#redglow)" opacity=".7"/>${zombie(410, 1150, 1.5, T, true)}${zombie(180, 1100, 1.0, T + 1, false)}`;
  s += `</svg>`;
  const w = 410 * k;
  for (const side of [-1, 1]) {
    const x = side < 0 ? 130 : 950 - w;
    s += `<rect x="${f1(x)}" y="340" width="${f1(w)}" height="1180" fill="#dfe4e8" stroke="#8a949a" stroke-width="6"/>`;
    if (w > 120) s += `<rect x="${f1(x + w / 2 - 70)}" y="520" width="140" height="300" fill="#121722" stroke="#8a949a" stroke-width="6"/><rect x="${f1(side < 0 ? x + w - 50 : x + 20)}" y="900" width="30" height="120" rx="10" fill="#8a949a"/>`;
  }
  s += `<rect x="300" y="210" width="480" height="76" rx="10" fill="#e9c23a"/><text x="540" y="266" text-anchor="middle" font-family="BB" font-size="56" fill="#1a1a1a" letter-spacing="4">SMOKE BARRIER</text>`;
  for (const x of [110, 960]) s += `<rect x="${x - 20}" y="1100" width="40" height="60" rx="8" fill="#6a737c"/>`;
  if (S.hand) s += hand(lerp(1000, 760, ease(st / .5)), lerp(1900, 1100, ease(st / .5)), -20, 1.25, '#2f7480');
  return s;
};
SC.iso = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#c9d2d6"/><rect width="1080" height="1920" fill="#0b1018" opacity="${S.dim ? .55 : .3}"/>`;
  s += `<rect x="180" y="260" width="720" height="1560" fill="#6d9fb0" filter="url(#shad)"/><rect x="290" y="420" width="500" height="620" fill="#121722" stroke="#dfe4e8" stroke-width="14"/>`;
  s += `<svg x="297" y="427" width="486" height="606" viewBox="0 0 486 606"><rect width="486" height="606" fill="${S.inside === 'zomb' ? '#3c0812' : '#202a36'}"/>`;
  if (S.inside === 'zomb') s += `<ellipse cx="243" cy="300" rx="400" ry="500" fill="url(#redglow)"/>${zombie(243, 700, 1.15, T, S.bang)}`;
  else if (S.inside === 'nurse') s += `<rect width="486" height="606" fill="url(#coldglow)" opacity=".5"/>${char({ who: 'nurse', x: 243, y: 940, s: 1.45, expr: S.expr || 'worried', mouth: S.mouth, talk: S.talk, torn: true, armR: 2.2, look: S.look || 0 }, T)}`;
  else if (S.inside === 'jay') s += `<rect width="486" height="606" fill="url(#coldglow)" opacity=".4"/>${char({ who: 'jay', x: 243, y: 940, s: 1.45, expr: S.expr || 'worried', look: S.look || 0 }, T)}`;
  s += `<path d="M40 0 L120 0 L20 606 L-60 606Z" fill="#fff" opacity=".08"/></svg>`;
  if (S.inside !== 'nurse') s += `<rect x="290" y="1100" width="500" height="120" rx="10" fill="#f4f1ea"/><text x="540" y="1150" text-anchor="middle" font-family="BB" font-size="48" fill="#c3162b" letter-spacing="3">AIRBORNE ISOLATION</text><text x="540" y="1200" text-anchor="middle" font-family="IB" font-weight="700" font-size="26" fill="#333" letter-spacing="3">KEEP DOOR CLOSED</text>`;
  s += `<rect x="780" y="1300" width="40" height="150" rx="14" fill="#c9ced8"/>`;
  // pressure monitor
  s += `<rect x="60" y="560" width="100" height="220" rx="14" fill="#1a1f26"/><text x="110" y="620" text-anchor="middle" font-family="IB" font-weight="700" font-size="18" fill="#8fa3a8">ROOM</text><g filter="url(#glowS)"><circle cx="110" cy="680" r="18" fill="#46f08a"/></g><text x="110" y="740" text-anchor="middle" font-family="IB" font-weight="700" font-size="16" fill="#46f08a">NEG</text>`;
  if (S.flow) { for (let i = 0; i < 9; i++) { const k = fr(T * .6 + i / 9), x = lerp(-40, 360, k) + i * 8, y = 1780 - Math.sin(k * 3) * 20; s += `<path d="M${f1(x + 300)} ${f1(y)} l40 0 m-14 -12 l14 12 l-14 12" stroke="#9fd8ff" stroke-width="5" fill="none" opacity="${Math.sin(k * Math.PI)}"/>`; } }
  if (S.knock) { const kk = fr(T * 1.3) < .2; s += kk ? `<rect x="290" y="420" width="500" height="620" fill="#fff" opacity=".06"/>` : ''; }
  if (S.hand) s += hand(lerp(1000, 820, ease(st / .5)), lerp(1900, 1380, ease(st / .5)), -28, 1.2, '#2f7480');
  return s;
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
  if (cur && !S.nocap) { const key = si + ':' + cur[0]; if (key !== $c.cap) { $('cap').innerHTML = cur[1].map(([w, c]) => `<span style="color:${c}">${w}</span>`).join(' '); $c.cap = key; } const kk = ease((t - cur[0] + .05) / .1); $('cap').style.opacity = 1; $('cap').style.transform = `translateY(${(1 - kk) * 16}px) scale(${.94 + .06 * kk})`; $('cap').style.top = (S.capY || (S.k === 'atl' || (S.k === 'big' && S.under && S.under.k === 'atl') ? 1560 : 1262)) + 'px'; } else $('cap').style.opacity = 0;
};
await document.fonts.load('104px BB'); await document.fonts.load('40px AN'); await document.fonts.load('700 30px IB');
window.TOTAL = TL.total; window.ready = true;
