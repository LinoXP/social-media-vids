const SC = {};
// ---------------- rip-current scenes (daylight beach) ----------------
CH.lily = { skin: '#f3c7a5', skinD: '#dca886', top: '#d9577e', topD: '#a83c5e', hair: '#5a3420', pig: true };
CH.boy = { skin: '#c98e65', skinD: '#a8714c', top: '#e74c3c', topD: '#b5362a', hair: '#2a1a10' };
const iv = (v, u) => Array.isArray(v) ? lerp(v[0], v[1], eio(u)) : (v === undefined ? 0 : v);
const pt = (p, u) => Array.isArray(p[0]) ? [lerp(p[0][0], p[1][0], eio(u)), lerp(p[0][1], p[1][1], eio(u))] : p;
const RIPX0 = 430, RIPX1 = 650;

function daySky(T, hy) {
  let s = `<linearGradient id="dsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fa6e0"/><stop offset="1" stop-color="#cfeeff"/></linearGradient><rect width="1080" height="${hy}" fill="url(#dsky)"/>`;
  s += `<circle cx="860" cy="260" r="160" fill="#fff6c8" opacity=".35" filter="url(#b16)"/><circle cx="860" cy="260" r="70" fill="#fff6d0"/>`;
  for (const [x, y, w] of [[150, 300, 220], [520, 200, 160], [760, 470, 200]]) { const dx = (T * 6) % 1300; s += `<g transform="translate(${f1(((x + dx) % 1300) - 110)},${y})" opacity=".9"><ellipse cx="0" cy="0" rx="${w / 2}" ry="${w / 5}" fill="#fff"/><ellipse cx="${-w / 5}" cy="${-w / 8}" rx="${w / 4}" ry="${w / 5}" fill="#fff"/><ellipse cx="${w / 6}" cy="${-w / 7}" rx="${w / 4.5}" ry="${w / 5}" fill="#fff"/></g>`; }
  return s;
}
function swimmerTop(x, y, T, cap = '#e3a62a', skin = '#f1c09a', big = 1) {
  const r = 22 * big;
  let s = '';
  for (let k = 0; k < 2; k++) { const ph = fr(T * 1.4 + k / 2); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r + ph * 50 * big)}" fill="none" stroke="#fff" stroke-width="${f1(4 * (1 - ph) * big)}" opacity="${f1(.8 * (1 - ph))}"/>`; }
  s += `<ellipse cx="${f1(x - 30 * big + 8 * Math.sin(T * 8))}" cy="${f1(y + 4)}" rx="${f1(12 * big)}" ry="${f1(6 * big)}" fill="${skin}"/><ellipse cx="${f1(x + 30 * big - 8 * Math.sin(T * 8))}" cy="${f1(y + 4)}" rx="${f1(12 * big)}" ry="${f1(6 * big)}" fill="${skin}"/>`;
  return s + `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${skin}"/><path d="M${f1(x - r)} ${f1(y)} A${f1(r)} ${f1(r)} 0 0 1 ${f1(x + r)} ${f1(y)}Z" fill="${cap}"/>`;
}
SC.aerial = (S, st, u, T) => {
  let s = `<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d4f86"/><stop offset=".7" stop-color="#1c8fc0"/><stop offset="1" stop-color="#57d0d8"/></linearGradient><rect width="1080" height="1920" fill="url(#sea)"/>`;
  // rip channel: darker, no foam, sediment plume
  if (S.rip) {
    s += `<path d="M${RIPX0 - 40} 1520 Q${RIPX0} 1100 ${RIPX0 + 10} 700 Q${RIPX0 - 60} 420 ${RIPX0 - 120} 200 L${RIPX1 + 120} 200 Q${RIPX1 + 60} 420 ${RIPX1 - 10} 700 Q${RIPX1} 1100 ${RIPX1 + 40} 1520Z" fill="#0b3f6a" opacity=".55"/>`;
    const R = rnd(4); for (let i = 0; i < 16; i++) { const ph = fr(R() + T * .12), x = RIPX0 + 30 + R() * (RIPX1 - RIPX0 - 60), y = 1500 - ph * 1200; s += `<ellipse cx="${f1(x + Math.sin(T + i) * 20)}" cy="${f1(y)}" rx="${f1(30 + 40 * R())}" ry="${f1(10 + 10 * R())}" fill="#b8a27a" opacity="${f1(.35 * (1 - ph))}"/>`; }
  }
  // breaking waves: foam bands moving to shore, gap in the rip
  for (let i = 0; i < 6; i++) {
    const y = 820 + fr(i / 6 + T * .09) * 700, op = clamp((y - 820) / 120) * .9;
    const seg = (a, b) => `<path d="M${a} ${f1(y)} ${Array.from({ length: 8 }, (_, k) => `Q${f1(a + (k + .5) * (b - a) / 8)} ${f1(y - 10 + 8 * Math.sin(T * 3 + k + i))} ${f1(a + (k + 1) * (b - a) / 8)} ${f1(y)}`).join(' ')}" stroke="#ffffff" stroke-width="14" fill="none" stroke-linecap="round" opacity="${f1(op)}"/>`;
    s += S.rip ? seg(-20, RIPX0 - 10) + seg(RIPX1 + 10, 1100) : seg(-20, 1100);
  }
  if (S.arrows) for (let i = 0; i < 3; i++) { const ph = fr(T * .6 + i / 3), y = 1450 - ph * 1000; s += `<g transform="translate(540,${f1(y)})" opacity="${f1(.9 * Math.sin(ph * Math.PI))}"><path d="M-40 30 L0 -30 L40 30 L16 30 L16 80 L-16 80 L-16 30Z" fill="#ff4058" stroke="#2a0a10" stroke-width="5"/></g>`; }
  // beach
  s += `<path d="M0 1540 Q270 1500 540 1530 T1080 1520 L1080 1920 L0 1920Z" fill="#7fd6cf" opacity=".7"/><path d="M0 1580 Q270 1545 540 1575 T1080 1565 L1080 1920 L0 1920Z" fill="#ecd29a"/>`;
  for (const [x, y, c] of [[160, 1720, '#ff5a5a'], [880, 1760, '#2f9ad8'], [700, 1840, '#ffc43c']]) s += `<circle cx="${x}" cy="${y}" r="70" fill="${c}"/><path d="M${x - 70} ${y} L${x + 70} ${y} M${x} ${y - 70} L${x} ${y + 70}" stroke="#fff" stroke-width="10" opacity=".6"/>`;
  s += `<rect x="300" y="1700" width="90" height="140" rx="10" fill="#f4f1ea" opacity=".9" transform="rotate(-12 345 1770)"/>`;
  s += `<rect x="960" y="1620" width="80" height="80" fill="#c94b3a"/><path d="M1000 1630 v60 M970 1660 h60" stroke="#fff" stroke-width="10"/>`;
  if (S.glow) s += `<ellipse cx="540" cy="1250" rx="160" ry="260" fill="none" stroke="#ffc43c" stroke-width="10" stroke-dasharray="26 16" filter="url(#glowS)"/>`;
  if (S.jay) { const [jx, jy] = pt(S.jay, u); s += swimmerTop(jx * 1080, jy * 1920, T); if (S.side) s += `<path d="M${f1(jx * 1080 + 60)} ${f1(jy * 1920)} l170 0" stroke="#ffc43c" stroke-width="16" stroke-linecap="round" filter="url(#glowS)"/><path d="M${f1(jx * 1080 + 230)} ${f1(jy * 1920 - 34)} l46 34 l-46 34z" fill="#ffc43c"/>`; }
  if (S.boy) { const [bx, by] = pt(S.boy, u); s += swimmerTop(bx * 1080, by * 1920, T, '#2a1a10', '#c98e65'); }
  return s;
};
SC.surf = (S, st, u, T) => {
  const d = iv(S.shore, u), hy = 900;
  let s = daySky(T, hy);
  s += `<rect x="0" y="${hy}" width="1080" height="${1920 - hy}" fill="#1f86ba"/>`;
  // shore strip at the horizon: near = big, far = thin
  const sh = lerp(170, 26, d), sy = hy - sh * .35;
  s += `<rect x="0" y="${f1(sy)}" width="1080" height="${f1(sh)}" fill="#ecd29a"/>`;
  for (let i = 0; i < 9; i++) { const x = 60 + i * 120, c = ['#ff5a5a', '#2f9ad8', '#ffc43c'][i % 3]; s += `<path d="M${f1(x - sh * .3)} ${f1(sy + sh * .3)} Q${x} ${f1(sy - sh * .25)} ${f1(x + sh * .3)} ${f1(sy + sh * .3)}Z" fill="${c}"/><rect x="${x - 2}" y="${f1(sy + sh * .25)}" width="4" height="${f1(sh * .5)}" fill="#6a5a40"/>`; }
  s += `<rect x="0" y="${f1(sy + sh)}" width="1080" height="${f1(1920)}" fill="#2a95c6"/>`;
  for (let i = 0; i < 14; i++) { const y = sy + sh + 20 + Math.pow(i / 14, 1.6) * 1000, x = fr(i * .37 + T * .05) * 1200 - 100; s += `<path d="M${f1(x)} ${f1(y)} q60 -16 120 0 t120 0" stroke="#d8f4ff" stroke-width="${f1(3 + i * .5)}" fill="none" opacity=".6"/>`; }
  const who = S.who || 'jay', bob = Math.sin(T * 2) * 10;
  s += char({ who, x: 540, y: 1840 + bob, s: 1.5, expr: S.expr || 'worried', look: .2, mouth: S.mouth, talk: S.talk, armR: S.wave ? 2.6 + .3 * Math.sin(T * 8) : (S.splash ? 1.2 + .5 * Math.sin(T * 9) : 0), armL: S.splash ? 1.2 + .5 * Math.sin(T * 9 + 2) : 0, sweat: S.tired, ph: 1 }, T);
  s += `<rect x="0" y="${f1(1600 + bob * .5)}" width="1080" height="400" fill="#1f86ba" opacity=".88"/><path d="M0 ${f1(1460 + bob * .5)} ${Array.from({ length: 12 }, (_, i) => `Q${i * 90 + 45} ${f1(1448 + bob * .5 + 8 * Math.sin(T * 3 + i))} ${i * 90 + 90} ${f1(1460 + bob * .5)}`).join(' ')}" stroke="#e8fbff" stroke-width="7" fill="none"/>`;
  if (S.splash) { const R = rnd(5); for (let i = 0; i < 22; i++) { const ph = fr(R() + T * 1.8), a = Math.PI * (1 + R()), r = 200 + 150 * ph; s += `<circle cx="${f1(540 + Math.cos(a) * r * 1.3)}" cy="${f1(1600 + Math.sin(a) * r * .8)}" r="${f1(6 + 10 * R())}" fill="#fff" opacity="${f1(.9 * (1 - ph))}"/>`; } }
  return s;
};
SC.shore = (S, st, u, T) => {
  const hy = 760;
  let s = daySky(T, hy) + `<rect x="0" y="${hy}" width="1080" height="420" fill="#2a95c6"/>`;
  for (let i = 0; i < 5; i++) { const y = hy + 60 + fr(i / 5 + T * .1) * 340; s += `<path d="M-20 ${f1(y)} ${Array.from({ length: 10 }, (_, k) => `Q${k * 112 + 56} ${f1(y - 8 + 6 * Math.sin(T * 3 + k + i))} ${k * 112 + 112} ${f1(y)}`).join(' ')}" stroke="#fff" stroke-width="10" fill="none" opacity="${f1(.4 + .4 * (y - hy) / 400)}"/>`; }
  s += `<rect x="460" y="${hy}" width="160" height="420" fill="#0f5d8f" opacity=".35"/>`;
  s += `<path d="M0 1180 Q540 1140 1080 1180 L1080 1920 L0 1920Z" fill="#ecd29a"/>`;
  if (S.jay === 'swim') s += swimmerTop(540, 960, T, '#e3a62a', '#f1c09a', .8);
  if (S.tower) {
    s += `<g transform="translate(850,1180)"><rect x="-90" y="-420" width="18" height="420" fill="#8a6a46"/><rect x="72" y="-420" width="18" height="420" fill="#8a6a46"/><rect x="-130" y="-560" width="260" height="160" rx="8" fill="#c94b3a"/><rect x="-150" y="-580" width="300" height="34" rx="8" fill="#e2e2e2"/><path d="M0 -530 v80 M-40 -490 h80" stroke="#fff" stroke-width="18"/>`;
    s += S.empty ? `<rect x="-210" y="-700" width="420" height="80" rx="40" fill="#1a070a" stroke="#ff4058" stroke-width="5"/><text x="0" y="-644" text-anchor="middle" font-family="BB" font-size="54" fill="#ff4058" letter-spacing="2">NO LIFEGUARD</text>` : '';
    s += `</g>`;
  }
  if (S.jay === 'out') s += char({ who: 'jay', x: 560, y: lerp(1500, 1700, ease(u)), s: 1.3, expr: 'happy', ph: .5 }, T) + `<rect x="0" y="1180" width="1080" height="${f1(lerp(260, 80, u))}" fill="#2a95c6" opacity=".7"/>`;
  if (S.jay === 'stand') s += char({ who: 'jay', x: 700, y: 1780, s: 1.4, expr: 'worried', look: .3, ph: .5 }, T);
  if (S.lily) s += char({ who: 'lily', x: S.jay === 'stand' ? 330 : 420, y: 1800, s: 1.3, expr: 'scared', look: .6, mouth: S.talk ? 'open' : undefined, talk: S.talk, armR: 2.3, ph: 2 }, T);
  if (S.cooler) s += `<g transform="translate(${S.lily ? 860 : 540},1700) scale(${S.lily ? 1 : 1.5})"><circle r="${f1(190 + 10 * Math.sin(T * 5))}" fill="none" stroke="#ffc43c" stroke-width="8" stroke-dasharray="24 14" filter="url(#glowS)"/><rect x="-140" y="-100" width="280" height="190" rx="22" fill="#2f9ad8"/><rect x="-150" y="-130" width="300" height="56" rx="18" fill="#f4f1ea"/><rect x="-50" y="-160" width="100" height="40" rx="14" fill="none" stroke="#e2e2e2" stroke-width="12"/></g>`;
  return s;
};
SC.cut = (S, st, u, T) => {
  let s = daySky(T, 640) + `<rect x="0" y="640" width="1080" height="1280" fill="#1a78ad"/>`;
  s += `<path d="M0 640 L0 1500 Q200 1440 330 1250 Q420 1130 520 1180 Q700 1300 1080 1700 L1080 1920 L0 1920Z" fill="#ecd29a"/><path d="M0 560 L0 660 L180 700 L0 700Z" fill="#ecd29a"/>`;
  s += `<path d="M0 620 Q120 630 220 700 L0 760Z" fill="#ecd29a"/>`;
  if (S.flow) for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) { const ph = fr(T * .5 + i / 4 + r * .13), x = 180 + ph * 900, y = 760 + r * 140; s += `<g transform="translate(${f1(x)},${y})" opacity="${f1(.85 * Math.sin(ph * Math.PI))}"><path d="M-50 -14 L20 -14 L20 -34 L60 0 L20 34 L20 14 L-50 14Z" fill="#ff4058"/></g>`; }
  const jx = 200 + iv(S.jay, u) * 1000;
  s += swimmerSide(jx, 650, T, '#e3a62a');
  if (S.boy) s += swimmerSide(jx - 140, 650, T, '#2a1a10', '#c98e65');
  if (S.labels) {
    s += `<g opacity="${f1(clamp(st / .3))}"><rect x="420" y="1100" width="440" height="80" rx="40" fill="#071a18" stroke="#40dcc8" stroke-width="4"/><text x="640" y="1156" text-anchor="middle" font-family="BB" font-size="56" fill="#40dcc8">PULLS YOU OUT →</text>`;
    s += `<rect x="140" y="1300" width="340" height="80" rx="40" fill="#1a070a" stroke="#ff4058" stroke-width="4"/><text x="310" y="1356" text-anchor="middle" font-family="BB" font-size="56" fill="#ff4058">NOT UNDER ✗</text></g>`;
  }
  return s;
};
function swimmerSide(x, y, T, cap, skin = '#f1c09a') {
  const b = Math.sin(T * 2) * 6;
  return `<circle cx="${f1(x)}" cy="${f1(y - 14 + b)}" r="30" fill="${skin}"/><path d="M${f1(x - 30)} ${f1(y - 14 + b)} A30 30 0 0 1 ${f1(x + 30)} ${f1(y - 14 + b)}Z" fill="${cap}"/><rect x="${f1(x - 40)}" y="${f1(y + 8 + b)}" width="80" height="12" rx="6" fill="#e8fbff" opacity=".8"/>`;
}
SC.float = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#1f86ba"/>`;
  for (let i = 0; i < 18; i++) { const y = fr(i / 18 + T * .03) * 1920, x = fr(i * .61) * 1080; s += `<path d="M${f1(x - 100)} ${f1(y)} q50 -14 100 0 t100 0" stroke="#d8f4ff" stroke-width="5" fill="none" opacity=".5"/>`; }
  const sc = S.close ? 1.9 : 1.2, by = Math.sin(T * 1.6) * 12;
  s += `<g transform="translate(${S.close ? 1180 : 920},${f1((S.close ? 1250 : 1150) + by)}) rotate(-78)">${char({ who: 'jay', x: 0, y: 0, s: sc, expr: 'worried', look: 0, armL: 1.6, armR: 1.6, ph: .4 }, T)}</g>`;
  s += `<rect width="1080" height="1920" fill="#2a95c6" opacity=".12"/>`;
  for (let k = 0; k < 2; k++) { const ph = fr(T * .7 + k / 2); s += `<ellipse cx="560" cy="${f1(1000 + by)}" rx="${f1(300 + ph * 300)}" ry="${f1(140 + ph * 140)}" fill="none" stroke="#fff" stroke-width="${f1(6 * (1 - ph))}" opacity="${f1(.7 * (1 - ph))}"/>`; }
  return s;
};
SC.race = (S, st, u, T) => {
  let s = `<rect width="1080" height="1920" fill="#0e2a44"/>`;
  const k = ease(clamp(st / 1.6));
  const lane = (y, label, sub, frac, col) => `<rect x="80" y="${y}" width="920" height="170" rx="20" fill="#123a5e"/><path d="M80 ${y + 85} h920" stroke="#e8fbff" stroke-width="4" stroke-dasharray="20 20" opacity=".4"/><rect x="80" y="${y}" width="${f1(920 * frac * k)}" height="170" rx="20" fill="${col}" opacity=".85"/><text x="110" y="${y - 24}" font-family="BB" font-size="62" fill="#f1f3f8" letter-spacing="2">${label}</text><text x="${f1(80 + 920 * frac * k - 20)}" y="${y + 112}" text-anchor="end" font-family="BB" font-size="72" fill="#0b0d12">${sub}</text>`;
  s += lane(760, 'RIP CURRENT (TOP MEASURED)', '8 FT/S', 1, '#ff4058') + lane(1120, 'OLYMPIC 100 M RECORD PACE', '~7 FT/S', .885, '#ffc43c');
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
