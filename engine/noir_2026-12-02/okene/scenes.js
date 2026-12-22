// ---------------- Okene / tug scenes ----------------
CH.cook = { skin: '#8a5a3c', skinD: '#6e4530', top: '#f2efe8', topD: '#cfcabf', hair: '#17110e' };
CH.cookd = { skin: '#8a5a3c', skinD: '#6e4530', top: '#2a3444', topD: '#1c2432', hair: '#17110e' };
CH.dv = { skin: '#eab893', skinD: '#cf9a76', top: '#28323f', topD: '#1a222d' };
function bubbles(T, x, y, n = 8, sp = 1) { let s = ''; for (let i = 0; i < n; i++) { const p = fr(T * .55 * sp + i / n), r = 7 + (i * 7) % 16; s += `<circle cx="${f1(x + Math.sin(T * 4 + i * 2) * 22 + (i % 3 - 1) * 26)}" cy="${f1(y - p * 620)}" r="${f1(r * (.6 + p))}" fill="#dff6ff22" stroke="#dff6ff" stroke-width="4" opacity="${f1(.8 * (1 - p))}"/>`; } return s; }
function motes(T, n = 40) { const R = rnd(13); let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${f1(fr(R() + T * .02) * 1080)}" cy="${f1(fr(R() + Math.sin(T * .4 + i) * .01) * 1920)}" r="${f1(2 + 4 * R())}" fill="#cfe8e0" opacity="${f1(.15 + .3 * R())}"/>`; return s; }
function wavy(y, a, T, f = 1, x0 = -200, x1 = 1280) { let p = `M${x0} ${f1(y)}`; const n = 14, d = (x1 - x0) / n; for (let i = 0; i < n; i++) p += ` Q${f1(x0 + (i + .5) * d)} ${f1(y + a * Math.sin(T * 2.4 * f + i * 1.3))} ${f1(x0 + (i + 1) * d)} ${f1(y + a * .3 * Math.sin(T * 2 * f + i))}`; return p; }
function diverHead(T, x, y, s, shock, sk = '#eab893') {
  let g = `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><path d="M-250 480 Q-240 200 -110 170 H110 Q240 200 250 480 V1200 H-250z" fill="#28323f"/><path d="M-120 176 L-150 900 M120 176 L150 900" stroke="#ffc43c" stroke-width="26"/>`;
  g += `<circle r="215" fill="#f0b429"/><path d="M90 -196 A215 215 0 0 1 90 196 A260 260 0 0 0 90 -196z" fill="#c78d18"/><rect x="-160" y="-110" width="320" height="230" rx="96" fill="#1c2a38"/><clipPath id="vz"><rect x="-142" y="-94" width="284" height="198" rx="82"/></clipPath><g clip-path="url(#vz)"><rect x="-160" y="-110" width="320" height="230" fill="${sk}"/><g transform="translate(0,334)">${face({ expr: shock ? 'shock' : 'neutral', mouth: shock ? 'open' : 'line', talk: shock, blink: false }, T)}</g></g><path d="M-110 -70 q60 -30 120 -20" stroke="#fff" stroke-width="12" opacity=".7" fill="none" stroke-linecap="round"/>`;
  return g + `<rect x="-60" y="-262" width="120" height="76" rx="20" fill="#3a4454"/><ellipse cx="0" cy="-224" rx="38" ry="26" fill="#fffbe0" filter="url(#glow)"/><rect x="-46" y="150" width="92" height="60" rx="18" fill="#8a93a5"/></g>`;
}
function hand2(x, y, a, s, sk, sl) { return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(a)}) scale(${s})"><rect x="-66" y="70" width="132" height="1100" rx="60" fill="${sl}"/><rect x="-70" y="-70" width="140" height="190" rx="56" fill="${sk}"/>${[-51, -17, 17, 51].map((d, i) => `<rect x="${d - 17}" y="${[-170, -200, -192, -158][i]}" width="33" height="150" rx="16" fill="${sk}"/>`).join('')}<rect x="60" y="-60" width="38" height="120" rx="19" fill="${sk}" transform="rotate(34 70 40)"/></g>`; }
SC.corr = (S, st, u, T) => {
  let s = lg('cr', [[0, '#0f3a3e'], [1, '#05161c']]) + FULL('url(#cr)'); const lx = 540 + 70 * Math.sin(T * 1.3), ly = 830 + 40 * Math.cos(T * 1.1);
  for (let i = 6; i >= 0; i--) { const k = Math.pow(.72, i) * (1 + .1 * u), w = 640 * k, h = 980 * k; s += `<rect x="${f1(540 - w)}" y="${f1(860 - h)}" width="${f1(2 * w)}" height="${f1(2 * h)}" fill="${['#0d3034', '#0f373b', '#123f43', '#15484c', '#195256', '#1d5c60', '#226a6c'][i]}" stroke="#3a8f8e" stroke-opacity=".55" stroke-width="${f1(12 * k)}"/>`; }
  s += `<path d="M0 -90 L460 737 M1080 -90 L620 737 M0 1810 L460 983 M1080 1810 L620 983" stroke="#3a8f8e" stroke-opacity=".55" stroke-width="8"/><path d="M60 40 L330 560 M1020 40 L750 560" stroke="#c96a3a" stroke-width="28"/><g transform="translate(880,1250) rotate(172)"><rect x="-100" y="-130" width="200" height="260" rx="12" fill="#8a4a30"/><circle cx="60" r="14" fill="#ffc43c"/></g><g transform="translate(0,190) rotate(180 230 480)"><rect x="130" y="440" width="200" height="74" rx="8" fill="#2a8a5a"/><text x="230" y="496" text-anchor="middle" font-family="BB" font-size="60" fill="#eafff0">EXIT</text></g>`;
  s += `<circle cx="${f1(lx)}" cy="${f1(ly)}" r="430" fill="#eafff4" opacity=".16" filter="url(#b30)"/>`;
  if (S.hand !== undefined) { const k = iv(S.hand, u); s += hand2(980 - 260 * k, 1010 - 90 * k + 10 * Math.sin(T * 3), -52 + 6 * Math.sin(T * 2), .95, '#8a5a3c', '#6e4530'); }
  s += motes(T) + bubbles(T, 180, 1500, 6);
  if (S.title) s += `<g transform="rotate(-2 540 420)"><text x="540" y="420" text-anchor="middle" font-family="BB" font-size="112" fill="#fff" stroke="#0a0c14" stroke-width="16" paint-order="stroke" letter-spacing="2">3 DAYS <tspan fill="#ffc43c">UNDERWATER</tspan></text></g>`;
  return s;
};
SC.grab = (S, st, u, T) => {
  const k = ease(st / .22), j = Math.sin(T * 34) * 9 * (1 - u); let s = lg('gb', [[0, '#1d5c60'], [1, '#05161c']]) + FULL('url(#gb)') + `<circle cx="540" cy="860" r="560" fill="#eafff4" opacity=".2" filter="url(#b30)"/>` + motes(T);
  s += hand2(490 + j, 960, 38, 1.35, '#3a4454', '#28323f') + hand2(lerp(1000, 640, k) + j, lerp(600, 850, k), 218, 1.35, '#8a5a3c', '#6e4530');
  for (let i = 0; i < 4; i++) s += `<rect x="${f1(520 + i * 40 + j)}" y="${f1(845 + i * 26)}" width="42" height="${f1(130 * k)}" rx="21" fill="#7c5034" transform="rotate(38 ${520 + i * 40} ${845 + i * 26})"/>`;
  return s + bubbles(T, 300, 1300, 10, 2) + bubbles(T, 800, 1400, 10, 2);
};
function tugBoat(T) {
  return `<path d="M-400 -70 L-350 110 Q-60 150 300 110 L430 -120 L250 -80z" fill="#c23a2e"/><path d="M-372 40 L-350 110 Q-60 150 300 110 L340 40z" fill="#7a1f1a"/><path d="M-400 -70 L250 -80 L430 -120 L426 -96 L250 -52 L-394 -44z" fill="#f4f1ea"/><rect x="-120" y="-230" width="300" height="160" fill="#f4f1ea"/><rect x="-40" y="-350" width="200" height="125" fill="#e2dccd"/><rect x="-56" y="-372" width="232" height="26" rx="8" fill="#c23a2e"/>${[-20, 45, 110].map(x => `<rect x="${x}" y="-325" width="46" height="52" rx="6" fill="#ffd98a"/>`).join('')}${[-90, -20, 50, 120].map(x => `<circle cx="${x + 10}" cy="-150" r="22" fill="#ffd98a" stroke="#8a93a5" stroke-width="7"/>`).join('')}<rect x="-230" y="-250" width="76" height="180" fill="#2a3444"/><rect x="-230" y="-215" width="76" height="34" fill="#ffc43c"/><path d="M60 -372 V-500 M20 -450 H100" stroke="#8a93a5" stroke-width="12"/>${[-330, -180, -30, 120, 250].map(x => `<circle cx="${x}" cy="20" r="34" fill="none" stroke="#1a1a20" stroke-width="17"/>`).join('')}`;
}
SC.tug = (S, st, u, T) => {
  const c = S.calm; let s = c ? lg('tgs', [[0, '#3a4a8a'], [.6, '#e08a6a'], [1, '#ffd09a']]) + FULL('url(#tgs)') : storm(T, 0); const rot = S.flip ? lerp(20, 180, ease(st / 1.2)) : S.wave ? lerp(-6, 26, u) : 4 * Math.sin(T * 1.7), y = S.flip ? lerp(1000, 1190, u) : 1010 + (c ? 8 : 26) * Math.sin(T * 1.9), W = c ? ['#5a5a8a', '#3a4478', '#2a3462'] : ['#274a6e', '#1a3856', '#102840'];
  s += `<path d="${wavy(1010, c ? 20 : 60, T)} V2200 H-200z" fill="${W[0]}"/>`;
  if (S.wave && !S.flip) { const x = lerp(-700, -120, eio(u)); s += `<path d="M${f1(x - 500)} 2200 L${f1(x - 500)} 900 Q${f1(x + 100)} 380 ${f1(x + 520)} 560 Q${f1(x + 640)} 640 ${f1(x + 560)} 740 Q${f1(x + 440)} 640 ${f1(x + 380)} 860 Q${f1(x + 380)} 1100 ${f1(x + 640)} 1300 V2200z" fill="#2f6a8e"/><path d="M${f1(x + 60)} 480 Q${f1(x + 300)} 470 ${f1(x + 520)} 560 Q${f1(x + 640)} 640 ${f1(x + 560)} 740" stroke="#eafaff" stroke-width="34" fill="none" stroke-linecap="round"/>`; }
  s += `<g transform="translate(560,${f1(y)}) rotate(${f1(rot)}) scale(1.02)">${tugBoat(T)}</g>`;
  s += `<path d="${wavy(1110, c ? 18 : 54, T + 1)} V2200 H-200z" fill="${W[1]}" opacity=".95"/><path d="${wavy(1110, c ? 18 : 54, T + 1)}" stroke="#dff2ff" stroke-width="9" fill="none" opacity=".7"/><path d="${wavy(1330, c ? 18 : 50, T + 2)} V2200 H-200z" fill="${W[2]}"/>`;
  if (S.wave) { const R = rnd(9); for (let i = 0; i < 40; i++) { const p = fr(R() + T * 1.1), a = Math.PI * (1 + R()); s += `<circle cx="${f1(540 + Math.cos(a) * 620 * p)}" cy="${f1(1100 + Math.sin(a) * 640 * p + 260 * p * p)}" r="${f1(7 + 13 * R())}" fill="#eafaff" opacity="${f1(1 - p)}"/>`; } }
  return s;
};
SC.galley = (S, st, u, T) => {
  const a = S.sad ? 0 : 2.5 * Math.sin(T * 1.6); let s = `<g transform="rotate(${f1(a)} 540 900)">` + FULL(S.sad ? '#2a3444' : '#d9c9a4') + (S.sad ? '' : Array.from({ length: 60 }, (_, i) => R4(-140 + (i % 10) * 140, 300 + Math.floor(i / 10) * 140, 134, 134, i % 2 ? '#e6d8b8' : '#dfcfa9', 'rx="6"')).join(''));
  s += `<circle cx="820" cy="640" r="120" fill="#8a93a5"/><circle cx="820" cy="640" r="92" fill="${S.sad ? '#3a5a8a' : '#1a2a4c'}"/><path d="${wavy(670, 14, T, 1, 735, 905)}" stroke="#8fc8e8" stroke-width="8" fill="none"/>`;
  if (!S.sad) for (let i = 0; i < 4; i++) s += `<g transform="translate(${170 + i * 130},470) rotate(${f1(-a * 4 + 5 * Math.sin(T * 3 + i))})"><path d="M0 -60 V40" stroke="#5a5a62" stroke-width="10"/><circle cy="86" r="${40 + (i % 2) * 14}" fill="#5a5a62"/></g>`;
  s += char({ who: 'cook', cap: S.sad ? undefined : 'chef', long: true, x: 500, y: 1600, s: 1.55, expr: S.sad ? 'sad' : 'calm', look: .3 * Math.sin(T), armR: S.sad ? 0 : 1 + .3 * Math.sin(T * 7) }, T);
  if (!S.sad) s += `<rect x="-200" y="1470" width="1480" height="800" fill="#6a7484"/><rect x="-200" y="1470" width="1480" height="26" fill="#a8b2c2"/><path d="M640 1330 H960 L930 1480 H670z" fill="#3a4454"/>` + [0, 1, 2].map(i => { const p = fr(T * .6 + i / 3); return `<circle cx="${f1(800 + 30 * Math.sin(T * 2 + i * 2))}" cy="${f1(1320 - p * 230)}" r="${f1(26 + 40 * p)}" fill="#fff" opacity="${f1(.4 * (1 - p))}"/>`; }).join('');
  return s + '</g>';
};
SC.toilet = (S, st, u, T) => {
  const r = S.flip ? lerp(0, 180, ease(st / 1.1)) : 5 * Math.sin(T * 2.4) * (.4 + u), out = S.flip && st > .8 && Math.sin(T * 40) > 0;
  let s = FULL('#0a1218') + `<g transform="rotate(${f1(r)} 540 860)"><rect x="60" y="180" width="960" height="1360" fill="#7fa6a8"/>` + Array.from({ length: 48 }, (_, i) => R4(70 + (i % 6) * 158, 190 + Math.floor(i / 6) * 168, 150, 160, i % 2 ? '#8fb6b6' : '#88aeb0', 'rx="6"')).join('');
  s += `<rect x="60" y="1400" width="960" height="150" fill="#4a6468"/><rect x="120" y="260" width="230" height="230" rx="115" fill="#8a93a5"/><circle cx="235" cy="375" r="86" fill="#14243e"/><rect x="440" y="820" width="330" height="240" rx="24" fill="#f4f6fa"/><circle cx="730" cy="860" r="15" fill="#8a93a5"/>`;
  s += `<path d="M400 1130 H790 Q780 1330 660 1350 V1420 H530 V1350 Q410 1330 400 1130z" fill="#f4f6fa"/><path d="M400 1130 H790 V1166 H400z" fill="#cdd4de"/>`;
  s += `<g transform="translate(${S.flip ? f1(60 * Math.sin(T * 14)) : 0},0)">${char({ who: 'cook', x: 595, y: 1150, s: 1.1, expr: S.flip ? 'shock' : u > .55 ? 'shock' : 'neutral', armL: S.flip ? 2.6 : 0, armR: S.flip ? 2.4 : 0, look: S.flip ? 0 : -.8 * u, blink: S.flip ? false : undefined }, T)}<rect x="500" y="1140" width="74" height="250" rx="34" fill="#8a5a3c"/><rect x="620" y="1140" width="74" height="250" rx="34" fill="#6e4530"/><rect x="484" y="1330" width="226" height="52" rx="20" fill="#3a5a9a"/></g>`;
  s += `<g transform="translate(900,${f1(840)}) rotate(${f1(-r * .3)})"><circle r="60" fill="#fff"/><circle r="20" fill="#c9b48e"/><rect x="-60" y="0" width="52" height="110" fill="#fff"/></g></g>`;
  if (S.flip) s += `<path d="${wavy(lerp(1900, 1080, u), 40, T, 2)} V2200 H-200z" fill="#2f7f96" opacity=".85"/>`;
  return s + (out || (S.flip && st > 1.15) ? FULL('#02060a" opacity=".72') : '');
};
SC.flood = (S, st, u, T) => {
  let s = FULL('#081c24'); for (let i = 7; i >= 0; i--) { const z = Math.pow(.7, i - fr(T * 2)), w = 620 * z, h = 1050 * z; s += `<rect x="${f1(540 - w)}" y="${f1(840 - h)}" width="${f1(2 * w)}" height="${f1(2 * h)}" fill="${i % 2 ? '#14424e' : '#1a5260'}" stroke="#56a8b4" stroke-opacity=".6" stroke-width="${f1(16 * z)}"/>`; }
  for (let i = 0; i < 34; i++) { const a = i * 2.4, p = fr(T * 1.5 + i * .17), r0 = 100 + p * 900; s += `<path d="M${f1(540 + Math.cos(a) * r0)} ${f1(840 + Math.sin(a) * r0)} L${f1(540 + Math.cos(a) * (r0 + 120 * p + 30))} ${f1(840 + Math.sin(a) * (r0 + 120 * p + 30))}" stroke="#dff6ff" stroke-width="${f1(3 + 9 * p)}" opacity="${f1(.7 * p)}" stroke-linecap="round"/>`; }
  s += `<g transform="translate(540,${S.close ? 1000 : 900}) rotate(${f1(S.close ? 14 * Math.sin(T * 5) : T * 120)}) scale(${S.close ? 1.5 : .7})"><g transform="translate(0,250)">${char({ who: 'cook', x: 0, y: 0, s: 1, expr: 'scared', mouth: 'open', armL: 2.6 + .5 * Math.sin(T * 12), armR: 2.6 + .5 * Math.sin(T * 13 + 1), blink: false }, T)}</g></g>`;
  return s + bubbles(T, 240, 1400, 9, 2.4) + bubbles(T, 840, 1400, 9, 2.6) + FULL('#1a6a86" opacity=".2');
};
SC.sink = (S, st, u, T) => {
  const k = lerp(S.a[0], S.a[1], eio(u)); let s = lg('sk', [[0, '#5ab8d8'], [.25, '#1f6f9a'], [1, '#04121e']]) + FULL('url(#sk)') + `<path d="${wavy(250, 26, T)} V-200 H-200z" fill="#cfeaf6"/>`;
  for (let i = 0; i < 5; i++) s += `<path d="M${120 + i * 210} 250 L${210 + i * 210} 250 L${60 + i * 230 + 30 * Math.sin(T + i)} 1100 L${-80 + i * 230} 1100z" fill="#dff6ff" opacity=".08"/>`;
  s += `<path d="M-200 1500 Q200 1450 560 1505 T1280 1480 V2200 H-200z" fill="#3a3a34"/><path d="M-200 1500 Q200 1450 560 1505 T1280 1480" stroke="#5a5a4c" stroke-width="16" fill="none"/>`;
  s += `<g transform="translate(600,${f1(lerp(330, 1330, k))}) rotate(${f1(180 + 14 * Math.sin(k * 7) * (1 - k))}) scale(.62)">${tugBoat(T)}</g>` + bubbles(T, 560, lerp(300, 1240, k), 12, 1.4);
  s += `<path d="M130 250 V1470 M100 250 H160 M100 1470 H160" stroke="#fff" stroke-width="8"/>`; for (let i = 1; i < 10; i++) s += `<path d="M130 ${250 + i * 122} h26" stroke="#fff" stroke-width="6"/>`;
  s += `<g transform="translate(180,${f1(lerp(330, 1420, k))})"><rect x="0" y="-46" width="190" height="80" rx="12" fill="#0a1420" stroke="#ffc43c" stroke-width="5"/><text x="95" y="18" text-anchor="middle" font-family="BB" font-size="62" fill="#ffc43c">${Math.round(100 * k)} FT</text></g>`;
  if (S.line) s += `<path d="M600 1180 V${f1(lerp(1180, 330, ease(st / .8)))}" stroke="#ff4058" stroke-width="16" stroke-dasharray="30 20" filter="url(#glowS)"/><g transform="translate(600,620) scale(${f1(Math.max(.01, back((st - .5) / .3)))})"><circle r="110" fill="#1a070a" stroke="#ff4058" stroke-width="14"/><path d="M-46 -46 L46 46 M46 -46 L-46 46" stroke="#ff4058" stroke-width="22" stroke-linecap="round"/></g>`;
  return s + motes(T, 24);
};
SC.pocket = (S, st, u, T) => {
  const wl = S.rise ? lerp(1700, 1230, ease(st / 1.3)) : 1230 + 8 * Math.sin(T * 1.4), dk = S.dark ? .46 : S.torch ? .3 : .12, off = S.torch && (st > 1.05 || (st > .5 && Math.sin(T * 37) > 0));
  let s = lg('pk', [[0, '#2c4a54'], [1, '#12262e']]) + FULL('url(#pk)');
  for (let i = 0; i < 5; i++) s += R4(-60 + i * 260, 200, 18, 1700, '#1c343c') + Array.from({ length: 8 }, (_, j) => `<circle cx="${-51 + i * 260}" cy="${320 + j * 180}" r="8" fill="#4a6a74"/>`).join('');
  s += `<rect x="-200" y="-200" width="1480" height="560" fill="#1a2e36"/><path d="M-200 360 H1280" stroke="#0c1a20" stroke-width="20"/><g transform="rotate(180 200 420)"><rect x="90" y="250" width="240" height="172" fill="#7a5230"/><rect x="110" y="270" width="200" height="60" fill="#5f3d22"/></g><path d="M880 360 V520 H980 V360" stroke="#6a5a40" stroke-width="22" fill="none"/>`;
  if (S.beam) { const b = lerp(S.beam[0], S.beam[1], u), op = clamp(1.6 - b); s += `<circle cx="${f1(1000 - 200 * Math.sin(b * 3))}" cy="1500" r="${f1(520 * op)}" fill="#dffcf0" opacity="${f1(.55 * op)}" filter="url(#b30)"/>`; }
  s += char({ who: 'cook', x: 540, y: 1500, s: 1.55, long: true, expr: S.expr, look: S.beam ? .8 : .25 * Math.sin(T * 1.3), sweat: false, ph: 1, blink: S.expr === 'shock' ? false : undefined }, T);
  if (S.helm) s += diverHead(T, 540, 950, 1, false, '#8a5a3c');
  s += `<path d="${wavy(wl, 12, T)} V2200 H-200z" fill="#1c6478" opacity=".78"/><path d="${wavy(wl, 12, T)}" stroke="#bfeaf4" stroke-width="8" fill="none" opacity=".8"/>`;
  if (S.beam) { const b = lerp(S.beam[0], S.beam[1], u), op = clamp(1.6 - b); s += `<ellipse cx="${f1(1000 - 200 * Math.sin(b * 3) + (b > 1 ? (b - 1) * 500 : 0))}" cy="1560" rx="${f1(60 * op + 12)}" ry="${f1(44 * op + 8)}" fill="#fffbe0" filter="url(#glow)" opacity="${f1(op)}"/>`; }
  if (S.fog) s += breath(620, 1130, T);
  if (S.torch && !off) s += `<path d="M300 1190 L-60 420 L460 330z" fill="#fff6c8" opacity=".3"/><path d="M780 1190 L640 330 L1160 420z" fill="#fff6c8" opacity=".3"/>`;
  if (S.torch) for (const x of [300, 780]) s += `<g transform="translate(${x},1210)"><rect x="-26" y="-70" width="52" height="150" rx="12" fill="#e0453a"/><rect x="-38" y="-104" width="76" height="46" rx="10" fill="#3a3f4a"/><ellipse cy="-104" rx="32" ry="12" fill="${off ? '#4a4a4a' : '#fffbe0'}" ${off ? '' : 'filter="url(#glow)"'}/></g>`;
  s += FULL(`#01060c" opacity="${off ? .5 : S.beam ? .32 : dk}`);
  if (S.dark || off) s += `<ellipse cx="540" cy="985" rx="330" ry="330" fill="url(#coldglow)" opacity=".42"/>`;
  if (S.day) s += bigT(S.day, st);
  return s;
};
const breath = (x, y, T, r = 1) => { let s = ''; for (let i = 0; i < 4; i++) { const p = fr(T * .5 + i / 4); s += `<circle cx="${f1(x + p * 130 * r)}" cy="${f1(y - p * 60 * r)}" r="${f1((14 + p * 46) * r)}" fill="#eaf2ff" opacity="${f1(.3 * (1 - p))}"/>`; } return s; };
const bigT = (t, st) => `<g transform="translate(540,620) scale(${f1(Math.max(.01, back(st / .25)))})"><text text-anchor="middle" font-family="BB" font-size="230" fill="#ffc43c" stroke="#120c02" stroke-width="12" paint-order="stroke" letter-spacing="4">${t}</text></g>`;
SC.sect = (S, st, u, T) => { // cutaway of the upside-down hull
  let s = lg('sc', [[0, '#134a66'], [1, '#04121e']]) + FULL('url(#sc)') + motes(T, 30) + `<path d="M-200 1440 Q300 1400 1280 1450 V2200 H-200z" fill="#3a3a34"/>`;
  s += `<path d="M70 760 Q540 480 1010 760 L950 1200 H130z" fill="#c23a2e"/><path d="M120 780 Q540 540 960 780 L910 1150 H170z" fill="#1c5a70"/><rect x="330" y="1150" width="420" height="230" fill="#e2dccd"/><rect x="360" y="1150" width="360" height="200" fill="#1c5a70"/>`;
  s += `<path d="M400 640 V1150 M680 640 V1150 M170 960 H400 M680 960 H910" stroke="#e8d8b8" stroke-width="14"/>`;
  s += `<path d="M407 668 Q540 600 673 668 V840 H407z" fill="#ffe9a8"/><path d="${wavy(840, 8, T, 1, 407, 673)}" stroke="#dff6ff" stroke-width="8" fill="none"/>`;
  s += char({ who: 'cook', x: 540, y: 915, s: .5, expr: 'scared' }, T) + `<path d="M407 842 H673 V960 H407z" fill="#1c5a70" opacity=".8"/>`;
  if (S.day) return s + FULL('#01060c" opacity=".35') + `<circle cx="540" cy="790" r="260" fill="url(#amberglow)" opacity=".5"/>` + bigT(S.day, st).replace('540,620', '540,520');
  const k = back((st - .2) / .3); return s + (st > .2 ? `<g transform="translate(540,500) scale(${f1(k)})"><text text-anchor="middle" font-family="BB" font-size="150" fill="#ffc43c" stroke="#120c02" stroke-width="12" paint-order="stroke" letter-spacing="3">AIR POCKET</text><path d="M0 30 V120 M-34 86 L0 124 L34 86" stroke="#ffc43c" stroke-width="14" fill="none"/></g>` : '');
};
SC.glass = (S, st, u, T) => {
  const k = lerp(S.a[0], S.a[1], eio(clamp(u * 1.3))), y = lerp(330, 760, k), wl = 900; let s = lg('gl', [[0, '#d8c8ac'], [1, '#a8926a']]) + FULL('url(#gl)');
  s += `<rect x="60" y="780" width="960" height="720" rx="50" fill="#e8edf3"/><rect x="100" y="820" width="880" height="640" rx="36" fill="#c9d4de"/><path d="${wavy(wl, 8, T, 1, 100, 980)} V1424 Q980 1460 940 1460 H140 Q100 1460 100 1424z" fill="#4fa8cc"/>`;
  const yb = y + 470, inW = Math.max(yb - 40 * k, y + 60);
  s += `<path d="M380 ${f1(y)} H700 L740 ${f1(yb)} H340z" fill="#eaf8ff" opacity=".55"/>`; if (yb > wl) s += `<path d="M380 ${f1(y + 14)} H700 L${f1(738)} ${f1(yb - 46 * k)} H342z" fill="#fff3c4" opacity=".92"/><path d="M342 ${f1(yb - 46 * k)} H738" stroke="#dff6ff" stroke-width="9"/>`;
  s += `<path d="M340 ${f1(yb)} L380 ${f1(y)} H700 L740 ${f1(yb)}" stroke="#fff" stroke-width="14" fill="none" stroke-linejoin="round"/>`;
  if (S.lab) s += char({ who: 'cook', x: 540, y: yb - 40, s: .62, expr: 'worried' }, T) + `<text x="540" y="${f1(y - 40)}" text-anchor="middle" font-family="BB" font-size="140" fill="#1b1a22" letter-spacing="4">TRAPPED AIR</text>`;
  else s += hand2(560, y - 60, 180, 1, '#f1c09a', '#e0566a');
  return s;
};
SC.cola = (S, st, u, T) => {
  let s = lg('co', [[0, '#1c3a44'], [1, '#081418']]) + FULL('url(#co)') + `<circle cx="540" cy="820" r="620" fill="url(#amberglow)" opacity=".4"/>`; const it = (x, a, g) => { const k = back((st - a) / .3); return st < a ? '' : `<g transform="translate(${x},${f1(860 + 10 * Math.sin(T * 2 + x))}) scale(${f1(Math.max(.01, k))})" filter="url(#shad)">${g}</g>`; };
  s += it(330, .02, `<path d="M-50 -400 H50 V-250 Q110 -180 110 -80 V270 Q110 320 60 320 H-60 Q-110 320 -110 270 V-80 Q-110 -180 -50 -250z" fill="#3a1810"/><path d="M-50 -400 H50 V-340 H-50z" fill="#c23a2e"/><rect x="-110" y="-60" width="220" height="190" fill="#c23a2e"/><text y="70" text-anchor="middle" font-family="BB" font-size="112" fill="#fff" letter-spacing="4">COLA</text><path d="M-78 -120 V230" stroke="#fff" stroke-width="14" opacity=".25" stroke-linecap="round"/>`);
  for (const [x, a] of [[660, .5], [880, .7]]) s += it(x, a, `<path d="M-80 -300 L-170 -640 H170 L80 -300z" fill="#fff6c8" opacity=".45"/><rect x="-44" y="-190" width="88" height="450" rx="22" fill="#e0453a"/><path d="M-80 -300 H80 L48 -180 H-48z" fill="#3a3f4a"/><rect x="-14" y="-90" width="28" height="70" rx="12" fill="#f4f1ea"/><ellipse cy="-300" rx="80" ry="20" fill="#fffbe0" filter="url(#glow)"/>`);
  return s;
};
SC.air = (S, st, u, T) => {
  const k = lerp(.95, .12, eio(clamp(st / 1.9))), h = Math.round(60 * (1 - k)); let s = lg('ai', [[0, '#0f1c2c'], [1, '#060c14']]) + FULL('url(#ai)') + `<rect width="1080" height="1920" fill="url(#grid)" opacity=".6"/>`;
  const c = k > .5 ? '#40dcc8' : k > .25 ? '#ffc43c' : '#ff4058'; s += `<text x="540" y="430" text-anchor="middle" font-family="BB" font-size="120" fill="#f1f3f8" letter-spacing="5">AIR LEFT</text><rect x="340" y="480" width="400" height="700" rx="60" fill="#0a1420" stroke="#8a93a5" stroke-width="14"/><clipPath id="tk1"><rect x="362" y="502" width="356" height="656" rx="44"/></clipPath><g clip-path="url(#tk1)"><path d="${wavy(1160 - 650 * k, 12, T, 1, 340, 740)} V1200 H340z" fill="${c}" opacity=".85"/>${bubbles(T, 540, 1160, 8)}</g>`;
  return s + `<text x="540" y="870" text-anchor="middle" font-family="BB" font-size="190" fill="#fff" stroke="#0a1420" stroke-width="14" paint-order="stroke">${60 - h} H</text>`;
};
SC.hull = (S, st, u, T) => {
  const p = fr(st / .5), hit = p < .2, a = hit ? 0 : lerp(0, -46, Math.sin((p - .2) / .8 * Math.PI)); let s = lg('hu', [[0, '#1d5c70'], [1, '#04121e']]) + FULL('url(#hu)') + `<path d="M-200 1000 Q540 860 1280 1000 V2200 H-200z" fill="#c23a2e"/><path d="M-200 1160 Q540 1020 1280 1160 V2200 H-200z" fill="#7a1f1a"/>`;
  for (let i = 0; i < 9; i++) s += `<circle cx="${60 + i * 120}" cy="${f1(1075 - Math.sin((i + .5) / 9 * Math.PI) * 78)}" r="11" fill="#7a1f1a"/>`;
  for (let i = 0; i < 3; i++) { const q = fr(st / .5 + i / 3); s += `<circle cx="440" cy="930" r="${f1(50 + q * 480)}" fill="none" stroke="#ffc43c" stroke-width="${f1(14 * (1 - q))}" opacity="${f1(1 - q)}"/>`; }
  s += `<g transform="translate(900,820) rotate(${f1(a)})"><rect x="-430" y="-26" width="470" height="46" rx="20" fill="#8a5a30"/><rect x="-500" y="-110" width="110" height="220" rx="18" fill="#6a7484"/></g>` + hand2(900, 830, -80 + a, .9, '#3a4454', '#28323f');
  return s + motes(T) + bubbles(T, 940, 760, 8, 1.5) + (hit ? `<text x="330" y="620" text-anchor="middle" font-family="BB" font-size="220" fill="#ffc43c" stroke="#120c02" stroke-width="14" paint-order="stroke" transform="rotate(-8 330 620)">BOOM</text>` : '');
};
SC.swim = (S, st, u, T) => {
  let s = lg('sm', [[0, '#0c3440'], [1, '#020a10']]) + FULL('url(#sm)') + `<circle cx="960" cy="600" r="${f1(420 - 120 * u)}" fill="#dffcf0" opacity=".45" filter="url(#b30)"/>` + motes(T, 50);
  s += `<g transform="translate(${f1(lerp(400, 500, u))},${f1(1040 + 16 * Math.sin(T * 3))}) rotate(24)">${char({ who: 'cook', x: 0, y: 240, s: 1.25, expr: 'scared', mouth: 'line', armR: 3.7 + .2 * Math.sin(T * 5), armL: .8 + .5 * Math.sin(T * 6), look: .8, blink: false }, T)}</g>`;
  return s + bubbles(T, 520, 760, 9, 1.6) + FULL('#0a4a5c" opacity=".22');
};
SC.diver = (S, st, u, T) => {
  let s = lg('di', [[0, '#1d5c60'], [1, '#05161c']]) + FULL('url(#di)') + `<circle cx="540" cy="500" r="620" fill="#eafff4" opacity=".16" filter="url(#b30)"/>` + motes(T);
  return s + diverHead(T, 540 + (S.shock ? Math.sin(T * 30) * 5 : 0), 880, 1.5, S.shock) + bubbles(T, 300, 1100, 10, S.shock ? 2.4 : 1) + bubbles(T, 800, 1100, 10, S.shock ? 2.6 : 1);
};
SC.chamber = (S, st, u, T) => {
  let s = lg('ch', [[0, '#3a4454'], [1, '#1a2230']]) + FULL('url(#ch)') + `<rect x="-200" y="1400" width="1480" height="800" fill="#141a24"/>`;
  if (!S.close) {
    s += `<rect x="70" y="620" width="940" height="600" rx="300" fill="#e8edf3"/><path d="M70 920 Q70 1220 370 1220 H710 Q1010 1220 1010 920z" fill="#b9c2d1"/><path d="M330 620 V1220 M750 620 V1220" stroke="#8a93a5" stroke-width="16"/><rect x="180" y="1210" width="90" height="190" fill="#5a6474"/><rect x="810" y="1210" width="90" height="190" fill="#5a6474"/>`;
    s += `<clipPath id="pw"><circle cx="540" cy="900" r="160"/></clipPath><circle cx="540" cy="900" r="196" fill="#5a6474"/><g clip-path="url(#pw)"><rect x="340" y="700" width="400" height="400" fill="#ffe2a8"/>${char({ who: 'cook', x: 540, y: 1140, s: .72, expr: 'worried' }, T)}</g>`;
    const hr = Math.min(60, Math.round(60 * clamp(st / 1.3))); return s + `<rect x="330" y="400" width="420" height="160" rx="24" fill="#0a1420" stroke="#40dcc8" stroke-width="6"/><text x="540" y="525" text-anchor="middle" font-family="BB" font-size="140" fill="#40dcc8" letter-spacing="4">${hr} H</text>`;
  }
  return s + `<circle cx="540" cy="900" r="520" fill="#8a93a5"/><clipPath id="pw2"><circle cx="540" cy="900" r="430"/></clipPath><g clip-path="url(#pw2)"><rect x="60" y="400" width="960" height="1000" fill="#ffe2a8"/>${char({ who: 'cook', x: 540, y: 1520, s: 1.6, long: true, expr: 'sad' }, T)}</g>${Array.from({ length: 12 }, (_, i) => `<circle cx="${f1(540 + 475 * Math.cos(i * .5236))}" cy="${f1(900 + 475 * Math.sin(i * .5236))}" r="22" fill="#5a6474"/>`).join('')}<path d="M260 640 Q360 520 500 500" stroke="#fff" stroke-width="22" fill="none" opacity=".5" stroke-linecap="round"/>`;
};
SC.candles12 = (S, st, u, T) => {
  let s = lg('cw', [[0, '#081424'], [1, '#0f2a3a']]) + FULL('url(#cw)'); for (let i = 0; i < 12; i++) { const x = 180 + (i % 4) * 240, y = 600 + Math.floor(i / 4) * 230, on = i === 6; s += `<g transform="translate(${x},${y})" opacity="${on ? 1 : f1(lerp(1, .42, ease(st / .9)))}">${on ? `<circle r="170" fill="url(#amberglow)" opacity=".8"/>` : ''}<circle r="80" fill="none" stroke="${on ? '#ff7a3a' : '#5a6a7a'}" stroke-width="44"/><path d="M-80 0 h-24 M80 0 h24 M0 -80 v-24 M0 80 v24" stroke="#f4f1ea" stroke-width="40"/></g>`; }
  return s;
};
SC.cert = (S, st, u, T) => {
  let s = lg('ce', [[0, '#4fa6e0'], [1, '#cfeeff']]) + FULL('url(#ce)') + cloud(250, 460, 130, '#fff', .9) + cloud(860, 640, 110, '#fff', .8) + `<path d="${wavy(1080, 14, T)} V2200 H-200z" fill="#2a8ab8"/>`;
  s += char({ who: 'cookd', x: 400, y: 1640, s: 1.5, long: true, expr: 'calm', look: .2 }, T) + `<g transform="translate(820,1420) scale(.62)">${`<circle r="215" fill="#f0b429"/><rect x="-160" y="-110" width="320" height="230" rx="96" fill="#1c2a38"/><path d="M-110 -70 q60 -30 120 -20" stroke="#fff" stroke-width="12" fill="none"/>`}</g>`;
  const k = back((st - .15) / .3); return s + (st > .15 ? `<g transform="translate(780,900) rotate(6) scale(${f1(Math.max(.01, k))})" filter="url(#shad)"><rect x="-230" y="-160" width="460" height="320" rx="10" fill="#f6efdc"/><rect x="-206" y="-136" width="412" height="272" fill="none" stroke="#c9a24a" stroke-width="8"/><text y="-30" text-anchor="middle" font-family="BB" font-size="74" fill="#1b1a22" letter-spacing="3">COMMERCIAL</text><text y="50" text-anchor="middle" font-family="BB" font-size="104" fill="#b5303c" letter-spacing="6">DIVER</text><circle cy="94" r="24" fill="#c9a24a"/></g>` : '');
};
SC.reef = (S, st, u, T) => {
  let s = lg('rf', [[0, '#7fdcec'], [.4, '#2a8ab8'], [1, '#0e3a5c']]) + FULL('url(#rf)'); for (let i = 0; i < 5; i++) s += `<path d="M${60 + i * 240} -200 L${170 + i * 240} -200 L${20 + i * 250 + 30 * Math.sin(T + i)} 1500 L${-160 + i * 250} 1500z" fill="#fff" opacity=".1"/>`;
  s += `<path d="M-200 1480 Q540 1380 1280 1480 V2200 H-200z" fill="#c9b07a"/>`; for (const [x, c, sc] of [[120, '#e0566a', 1], [960, '#ff9a4a', 1.2], [800, '#b06ad0', .7]]) s += `<g transform="translate(${x},1490) scale(${sc})" stroke="${c}" stroke-width="34" stroke-linecap="round" fill="none"><path d="M0 0 V-190 M0 -70 L-80 -160 M0 -100 L80 -200 M-80 -160 V-230 M80 -200 V-280"/></g>`;
  for (let i = 0; i < 9; i++) { const x = 1200 - fr(i * .17 + T * .08) * 1500, y = 500 + (i * 173) % 700; s += `<g transform="translate(${f1(x)},${f1(y + 10 * Math.sin(T * 3 + i))})" fill="${i % 2 ? '#ffc43c' : '#ff7a5a'}"><ellipse rx="42" ry="24"/><path d="M34 0 L72 -26 V26z"/><circle cx="-22" cy="-5" r="5" fill="#111"/></g>`; }
  return s + `<g transform="rotate(${f1(-8 + 4 * Math.sin(T * 1.5))} 540 900)">${diverHead(T, 540, 880, .95, false, '#8a5a3c')}</g>` + bubbles(T, 700, 760, 9);
};
