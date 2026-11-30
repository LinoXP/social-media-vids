// Designed screen inserts for the content band y 440..1260 (pills sit above, captions below).
// Every insert is a pure function of (args, t = seconds since the setup began) -> HTML string.
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = x => 1 - (1 - clamp(x)) ** 3;
const hash = n => { const s = Math.sin(n * 12.9898) * 43758.5453; return s - Math.floor(s); };
export const CSS3 = `
.p3{position:absolute;left:60px;right:60px;border-radius:26px;border:3px solid rgba(110,230,210,.55);background:rgba(6,18,26,.9);box-sizing:border-box;padding:26px 34px;color:#dff;font-family:AN;letter-spacing:2px}
.p3.r{border-color:rgba(255,90,100,.8);background:rgba(38,6,10,.92)}
.p3.a{border-color:rgba(255,196,60,.85)}
.p3 small{display:block;font-family:IB,sans-serif;font-weight:700;font-size:27px;color:#6fd8c8;letter-spacing:5px}
.p3.r small{color:#ff8a94}.p3.a small{color:#ffc43c}
.big{font-size:210px;line-height:1.02;color:#fff}
.row{display:flex;align-items:center;height:88px;font-size:50px;color:#9fb}
.row b{font-weight:normal;color:#fff;width:150px}
.row i{display:block;height:46px;border-radius:10px;background:#40dcc8}
.row span{margin-left:16px;font-size:44px}
.sc{position:absolute;inset:0;transform-origin:50% 45%}
`;
const wrap = (inner, t) => `<div class="sc" style="transform:scale(${.95 + .05 * ease(t / .2)});opacity:${clamp(t / .1 + .4)}">${inner}</div>`;
export const UI3 = {
  // seismograph card: m, title, sub, amp 0..1
  seismo: ({ m = '7.0', title = '', sub = '', amp = .5, red = false }, t) => {
    let p = ''; const fr = Math.floor(t * 24);
    for (let i = 0; i <= 100; i++) { const e = Math.sin(Math.PI * i / 100) ** .6; const y = 50 + amp * 46 * (hash(i * 7.3 + fr * 13.1) * 2 - 1) * e; p += (i ? 'L' : 'M') + i + ' ' + y.toFixed(1); }
    return wrap(`<div class="p3 ${red ? 'r' : ''}" style="top:470px;height:770px"><small>${title}</small><div class="big">${m}</div><svg viewBox="0 0 100 100" preserveAspectRatio="none" style="width:100%;height:270px;color:${red ? '#ff6a78' : '#40dcc8'}"><path d="${p}" fill="none" stroke="currentColor" stroke-width="5" vector-effect="non-scaling-stroke"/></svg><div style="font-size:52px;color:#ffc43c;margin-top:14px;line-height:1.1">${sub}</div></div>`, t);
  },
  // energy ladder: rows [[label, right text, k]], cur index highlighted
  ladder: ({ title = '', rows = [], cur = 0, red = false }, t) => wrap(`<div class="p3 ${red ? 'r' : ''}" style="top:460px;height:790px;padding-top:22px"><small>${title}</small>${rows.map((r, i) => { const on = i === cur; const k = i <= cur ? r[2] * (i === cur ? ease(t / .5) : 1) : 0; return `<div class="row" style="${on ? 'color:#ffc43c' : i > cur ? 'opacity:.25' : ''}"><b style="${on ? 'color:#ffc43c' : ''}">${r[0]}</b><div style="flex:1"><i style="width:${Math.round(k * 100)}%;background:${on ? '#ffc43c' : '#40dcc8'}"></i></div><span>${r[1]}</span></div>`; }).join('')}</div>`, t),
  // one big number
  stat: ({ label = '', value = '', sub = '', red = false, size = 190, amber = false }, t) => wrap(`<div class="p3 ${red ? 'r' : amber ? 'a' : ''}" style="top:520px;min-height:560px;padding-top:34px"><small>${label}</small><div class="big" style="font-size:${size}px;margin-top:20px">${value}</div><div style="font-size:54px;color:#ffc43c;margin-top:20px;line-height:1.12">${sub}</div></div>`, t),
  // vertical route: nodes [{n, s}], progress over 1.2 s
  route: ({ title = '', nodes = [], red = false }, t) => {
    const k = clamp(t / 1.2), per = 1 / (nodes.length - 1 || 1);
    return wrap(`<div class="p3 ${red ? 'r' : ''}" style="top:470px;height:780px"><small>${title}</small><div style="position:relative;margin-top:30px;height:640px"><div style="position:absolute;left:62px;top:40px;bottom:40px;width:10px;background:rgba(255,255,255,.12);border-radius:6px"></div><div style="position:absolute;left:62px;top:40px;width:10px;height:${Math.round(k * 560)}px;background:#ffc43c;border-radius:6px"></div>${nodes.map((n, i) => { const on = k >= i * per - .001; return `<div style="position:absolute;left:0;top:${i * (560 / (nodes.length - 1 || 1))}px;display:flex;align-items:center;opacity:${on ? 1 : .3}"><div style="width:82px;height:82px;border-radius:50%;background:${on ? '#ffc43c' : '#345'};border:6px solid #fff"></div><div style="margin-left:30px"><div style="font-size:74px;color:#fff;line-height:1">${n.n}</div><div style="font-size:42px;color:#ffc43c">${n.s}</div></div></div>`; }).join('')}</div></div>`, t);
  },
  // Earth with a fault arc: frac of circumference
  earthfault: ({ title = '', frac = .03, label = '', red = false }, t) => {
    const R = 250, C = 2 * Math.PI * R, k = ease(t / .9) * frac;
    return wrap(`<div class="p3 ${red ? 'r' : ''}" style="top:470px;height:790px"><small>${title}</small><svg viewBox="-300 -300 600 600" style="width:600px;height:600px;display:block;margin:10px auto 0"><defs><radialGradient id="eg" cx="35%" cy="35%"><stop offset="0" stop-color="#5aa8ff"/><stop offset="1" stop-color="#0d2f6a"/></radialGradient></defs><circle r="${R}" fill="url(#eg)" stroke="#fff" stroke-width="4"/><circle r="${R}" fill="none" stroke="#ff4058" stroke-width="34" stroke-linecap="round" stroke-dasharray="${(C * k).toFixed(1)} ${C}" transform="rotate(-100)"/></svg><div style="text-align:center;font-size:62px;color:#ffc43c;margin-top:8px">${label}</div></div>`, t);
  },
  // narrow tunnel cross-section: w x h label
  tunnel: ({ title = '', w = 38, h = 72, label = '' }, t) => {
    const k = ease(t / .6), sw = 38 * 5 * (1.1 - .1 * k), sh = h / w * sw * .62;
    return wrap(`<div class="p3 r" style="top:470px;height:780px"><small>${title}</small><div style="position:relative;height:520px;margin-top:26px"><div style="position:absolute;inset:0;background:repeating-linear-gradient(35deg,#2a2622 0 18px,#35302a 18px 36px);border-radius:18px"></div><div style="position:absolute;left:50%;top:50%;width:${sw * 1.7}px;height:${sh * 1.7}px;transform:translate(-50%,-50%);background:#06202c;border:6px solid #2c7fa8;border-radius:34px;box-shadow:0 0 60px #2c7fa8"></div><div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:60px;color:#9fe;white-space:nowrap">${w} X ${h} CM</div></div><div style="font-size:50px;color:#ffc43c;margin-top:18px;text-align:center">${label}</div></div>`, t);
  },
  // half-circle gauge from v0 to v1 (percent)
  gauge: ({ title = '', v0 = 21, v1 = 15, label = '', unit = '%' }, t) => {
    const v = v0 + (v1 - v0) * ease(t / 1.4), a = Math.PI * (1 - (v - 10) / 15), nx = 300 + Math.cos(a) * 210, ny = 300 - Math.sin(a) * 210, bad = v < 19.5;
    return wrap(`<div class="p3 ${bad ? 'r' : ''}" style="top:470px;height:780px"><small>${title}</small><svg viewBox="0 0 600 380" style="width:100%;height:440px;margin-top:20px"><path d="M50 300 A250 250 0 0 1 550 300" fill="none" stroke="#2a3a44" stroke-width="40"/><path d="M50 300 A250 250 0 0 1 ${300 + Math.cos(Math.PI * (1 - (19.5 - 10) / 15)) * 250} ${300 - Math.sin(Math.PI * (1 - (19.5 - 10) / 15)) * 250}" fill="none" stroke="#ff4058" stroke-width="40"/><line x1="300" y1="300" x2="${nx}" y2="${ny}" stroke="#fff" stroke-width="12" stroke-linecap="round"/><circle cx="300" cy="300" r="18" fill="#fff"/></svg><div style="text-align:center;font-size:150px;color:${bad ? '#ff6a78' : '#fff'};line-height:1">${v.toFixed(0)}${unit}</div><div style="text-align:center;font-size:44px;color:#ffc43c;margin-top:12px">${label}</div></div>`, t);
  },
  news: ({ head = '', sub = '', tag = 'BREAKING' }, t) => wrap(`<div style="position:absolute;left:0;right:0;top:560px;background:#0a0e18;border-top:8px solid #ff4058;border-bottom:8px solid #ff4058;padding:36px 60px 40px"><div style="display:inline-block;background:#ff4058;color:#fff;font-size:44px;padding:4px 24px;border-radius:8px">${tag}</div><div style="font-size:116px;line-height:1.04;color:#fff;margin-top:20px">${head}</div><div style="font-size:46px;color:#9fb0c8;margin-top:16px">${sub}</div></div>`, t),
  // A/B choice cards
  ab: ({ a = '', b = '', ca = '', cb = '' }, t) => wrap(`<div class="p3 a" style="top:460px;height:370px;display:flex"><div style="font-size:190px;color:#ffc43c;width:170px;line-height:1">A</div><div><div style="font-size:70px;color:#fff;line-height:1.05">${a}</div><div style="font-size:42px;color:#ffc43c;margin-top:14px;line-height:1.1">${ca}</div></div></div><div class="p3 r" style="top:860px;height:370px;display:flex;opacity:${clamp((t - .35) / .2)}"><div style="font-size:190px;color:#ff4058;width:170px;line-height:1">B</div><div><div style="font-size:70px;color:#fff;line-height:1.05">${b}</div><div style="font-size:42px;color:#ff8a94;margin-top:14px;line-height:1.1">${cb}</div></div></div>`, t),
  // Sun -> Earth travel: k 0..1 (start) to k1 over the setup
  cme: ({ title = '', k0 = 0, k1 = 1, label = '', sub = '' }, t, d) => {
    const k = k0 + (k1 - k0) * clamp(t / Math.max(d, .1));
    return wrap(`<div class="p3 a" style="top:480px;height:760px"><small>${title}</small><div style="position:relative;height:300px;margin-top:40px"><div style="position:absolute;left:0;top:70px;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle,#fff6c0,#ffb020 55%,#ff6a00);box-shadow:0 0 70px #ff9a20"></div><div style="position:absolute;right:0;top:100px;width:90px;height:90px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#5aa8ff,#0d2f6a)"></div><div style="position:absolute;left:150px;right:90px;top:144px;height:6px;background:rgba(255,255,255,.15)"></div><div style="position:absolute;left:${150 + k * 640}px;top:${144 - 50}px;width:100px;height:100px;border-radius:50%;background:radial-gradient(circle,rgba(255,170,40,.95),rgba(255,80,40,.0) 70%)"></div></div><div style="text-align:center;font-size:140px;color:#fff;line-height:1;margin-top:10px">${label}</div><div style="text-align:center;font-size:46px;color:#ffc43c;margin-top:14px">${sub}</div></div>`, t);
  },
  // dot grid of lit buildings: lit0 -> lit1 fraction
  grid: ({ title = '', lit0 = 1, lit1 = 0, label = '', sub = '' }, t, d) => {
    const lit = lit0 + (lit1 - lit0) * ease(t / Math.max(d * .8, .1)); let cells = '';
    for (let i = 0; i < 112; i++) { const on = hash(i * 3.7) < lit; cells += `<div style="width:62px;height:62px;border-radius:12px;background:${on ? '#ffd45a' : '#171c28'};box-shadow:${on ? '0 0 18px #ffb020' : 'none'}"></div>`; }
    return wrap(`<div class="p3 ${lit < .5 ? 'r' : ''}" style="top:470px;height:790px"><small>${title}</small><div style="display:grid;grid-template-columns:repeat(8,62px);gap:14px;justify-content:center;margin-top:24px">${cells}</div><div style="text-align:center;font-size:84px;color:#fff;margin-top:20px;line-height:1">${label}</div><div style="text-align:center;font-size:42px;color:#ffc43c;margin-top:8px">${sub}</div></div>`, t);
  },
  bars: ({ title = '', rows = [], red = false }, t) => wrap(`<div class="p3 ${red ? 'r' : ''}" style="top:480px"><small>${title}</small>${rows.map((r, i) => `<div style="margin-top:40px;font-size:50px;color:#fff;line-height:1.1">${r.label} <span style="float:right;color:${r.color || '#40dcc8'}">${r.value}</span><div style="height:46px;border-radius:10px;margin-top:10px;width:${Math.round(r.k * 100 * ease((t - i * .15) / .5))}%;background:${r.color || '#40dcc8'}"></div></div>`).join('')}<div style="height:30px"></div></div>`, t),
  // plain big text card (quote / rule)
  text: ({ label = '', text = '', red = false }, t) => wrap(`<div class="p3 ${red ? 'r' : 'a'}" style="top:560px;padding-top:34px"><small>${label}</small><div style="font-size:112px;line-height:1.06;color:#fff;margin-top:22px">${text}</div></div>`, t),
};
