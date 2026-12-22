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
