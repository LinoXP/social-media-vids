// Data-driven 2.5D scene player. Each setup in timeline.json is a plain spec; every frame is a pure function of time.
import * as THREE from 'three';
import { makeChar2D, layer } from './char2d.js';
import { CSS } from './ui2d.js';
import { UI3, CSS3 } from './ui3.js';
document.head.appendChild(Object.assign(document.createElement('style'), { textContent: CSS + CSS3 }));
await document.fonts.load('40px AN'); await document.fonts.load('30px IB');
const TL = await (await fetch('timeline.json')).json();
const $ = id => document.getElementById(id);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = x => 1 - (1 - clamp(x)) ** 3, lerp = (a, b, k) => a + (b - a) * k;
const back = x => { x = clamp(x); const c = 1.7; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };
const renderer = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(1080, 1920, false); renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene(); const camera = new THREE.PerspectiveCamera(40, 1080 / 1920, .05, 700);
let sd = 5; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
const cvs = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const skyTex = stops => { const c = cvs(16, 512), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 512); stops.forEach(([p, col]) => gr.addColorStop(p, col)); g.fillStyle = gr; g.fillRect(0, 0, 16, 512); return tex(c); };
const LAY = (X, w, h, z, y, draw, o) => { const m = layer(scene, w, h, z, y, draw, o); m.position.x += X; return m; };
const OL = '#3a2218';

function ground(X, z, w, d, c0, c1, speck) {
  const c = cvs(1024, 1024), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, c0); gr.addColorStop(1, c1);
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${speck},${.05 + r() * .12})`; g.fillRect(r() * 1024, r() * 1024, 2 + r() * 7, 2); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: tex(c) })); m.rotation.x = -Math.PI / 2; m.position.set(X, 0, z); scene.add(m); return m;
}
const skyline = (col, hmin, hmax, wmin, wmax, win) => (g, w, h) => { g.fillStyle = col; let x = 0; while (x < w) { const bw = wmin + r() * (wmax - wmin), bh = h * (hmin + r() * (hmax - hmin)); g.fillStyle = col; g.fillRect(x, h - bh, bw, bh); if (win) { g.fillStyle = win; for (let yy = h - bh + 16; yy < h - 12; yy += 30) for (let xx = x + 12; xx < x + bw - 16; xx += 26) if (r() > .4) g.fillRect(xx, yy, 12, 16); } x += bw + r() * 14; } };

// ---------------- locations (each lives at its own x offset so a cut is just a camera move) ----------------
const LOC = {};
function mk(name, i, sky, fog, build) { const X = i * 500; LOC[name] = { X, sky: skyTex(sky), fog: new THREE.Fog(fog[0], fog[1], fog[2]), dyn: {} }; build(X, LOC[name]); }
mk('town', 0, [[0, '#4c9bf0'], [.55, '#a6d6ff'], [1, '#eaf5ff']], [0xcfe6ff, 40, 170], X => {
  LAY(X, 170, 20, -80, -1, skyline('#9fbbdc', .25, 1, 60, 140, '#c5d9ef'), {});
  LAY(X, 120, 15, -45, -.5, skyline('#7e99bd', .25, 1, 70, 160, '#a9c0dc'), {});
  ground(X, -30, 240, 100, '#b9b5a6', '#3b414e', '40,40,50');
  LAY(X, 40, 1.2, 4.5, -.3, (g, w, h) => { g.filter = 'blur(5px)'; for (let i = 0; i < 90; i++) { g.strokeStyle = r() > .5 ? '#2e5a34' : '#3d7040'; g.lineWidth = 12 + r() * 12; const x = r() * w; g.beginPath(); g.moveTo(x, h); g.quadraticCurveTo(x + (r() - .5) * 70, h * .5, x + (r() - .5) * 120, h * (.1 + r() * .4)); g.stroke(); } }, { fog: false });
});
mk('cave', 1, [[0, '#04070c'], [1, '#0e1d28']], [0x07121a, 8, 60], X => {
  const rock = (c1, c2, n) => (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${r() > .5 ? '255,255,255' : '0,0,0'},${.03 + r() * .06})`; g.beginPath(); g.ellipse(r() * w, r() * h, 30 + r() * 140, 20 + r() * 80, r() * 3, 0, 7); g.fill(); } };
  LAY(X, 120, 40, -30, -2, rock('#1b2a33', '#26343c', 140), {});
  LAY(X, 60, 22, -12, -1, rock('#2a2f33', '#3a3a3a', 120), {});
  LAY(X, 60, 7, -9, 4.6, (g, w, h) => { g.fillStyle = '#16212a'; g.fillRect(0, 0, w, h * .35); for (let i = 0; i < 40; i++) { const x = r() * w, bw = 40 + r() * 110, bh = h * (.3 + r() * .7); g.beginPath(); g.moveTo(x, 0); g.lineTo(x + bw, 0); g.lineTo(x + bw / 2, bh); g.closePath(); g.fill(); } }, {});
  ground(X, -12, 120, 50, '#2c2c30', '#4a4640', '255,255,255');
});
mk('space', 2, [[0, '#000004'], [1, '#02040c']], [0x000004, 400, 900], X => {
  LAY(X, 160, 90, -120, -45, (g, w, h) => { for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(255,255,255,${.3 + r() * .7})`; const s = r() > .96 ? 4 : 2; g.fillRect(r() * w, r() * h, s, s); } }, { fog: false });
});
mk('night', 3, [[0, '#040716'], [.6, '#101a42'], [1, '#2a3a74']], [0x0c1634, 40, 190], X => {
  LAY(X, 170, 20, -80, -1, skyline('#0c1226', .25, 1, 60, 140, null), {});
  const lit = LAY(X, 170, 20, -80, -1, skyline('#0c1226', .25, 1, 60, 140, '#ffd45a'), { fog: false }); LOC.night.dyn.lit1 = lit;
  LAY(X, 120, 15, -45, -.5, skyline('#080d1e', .25, 1, 70, 160, null), {});
  const lit2 = LAY(X, 120, 15, -45, -.5, skyline('#080d1e', .25, 1, 70, 160, '#ffcf50'), { fog: false }); LOC.night.dyn.lit2 = lit2;
  ground(X, -30, 240, 100, '#10142a', '#0a0c18', '120,140,200');
});
mk('old', 4, [[0, '#2a1a10'], [1, '#6a4a2a']], [0x3a2616, 14, 60], X => {
  LAY(X, 40, 20, -8, -.2, (g, w, h) => { g.fillStyle = '#6b4a2c'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 128) { g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x, 0, 6, h); } for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(0,0,0,${r() * .08})`; g.fillRect(r() * w, r() * h, 3 + r() * 80, 2); } g.fillStyle = '#0a1230'; g.fillRect(w * .62, h * .12, w * .24, h * .48); const gr = g.createLinearGradient(0, h * .12, 0, h * .6); gr.addColorStop(0, 'rgba(60,255,140,.6)'); gr.addColorStop(1, 'rgba(220,60,180,.5)'); g.fillStyle = gr; g.fillRect(w * .62, h * .12, w * .24, h * .48); g.strokeStyle = '#2a1a10'; g.lineWidth = 16; g.strokeRect(w * .62, h * .12, w * .24, h * .48); g.beginPath(); g.moveTo(w * .74, h * .12); g.lineTo(w * .74, h * .6); g.stroke(); }, { fog: false });
  ground(X, -6, 60, 30, '#4a3220', '#2a1a10', '255,220,160');
});

// ---------------- props (cached canvas sprites) ----------------
const O = (g, f) => { g.fillStyle = f; g.fill(); g.stroke(); };
const PR = {
  house: { w: 3, h: 2.6, draw: (g, W, H, o) => { g.strokeStyle = OL; g.lineWidth = 8; g.beginPath(); g.rect(W * .08, H * .38, W * .84, H * .6); O(g, o.c || '#e8c37a'); g.beginPath(); g.moveTo(0, H * .4); g.lineTo(W / 2, H * .04); g.lineTo(W, H * .4); g.closePath(); O(g, '#a94438'); g.beginPath(); g.rect(W * .42, H * .62, W * .16, H * .36); O(g, '#6a4a2c'); for (const x of [.16, .68]) { g.beginPath(); g.rect(W * x, H * .52, W * .16, H * .2); O(g, '#bfe6ff'); } } },
  tower: { w: 2.4, h: 7, draw: (g, W, H, o) => { g.strokeStyle = OL; g.lineWidth = 8; g.beginPath(); g.rect(W * .06, H * .03, W * .88, H * .96); O(g, o.c || '#7f93ad'); g.fillStyle = '#d9ecff'; for (let y = .08; y < .94; y += .075) for (let x = .16; x < .8; x += .2) g.fillRect(W * x, H * y, W * .12, H * .04); g.strokeRect(W * .06, H * .03, W * .88, H * .96); } },
  lamp: { w: .8, h: 4.6, draw: (g, W, H) => { g.strokeStyle = OL; g.lineWidth = 8; g.beginPath(); g.rect(W * .44, H * .1, W * .12, H * .9); O(g, '#4a4f5c'); g.beginPath(); g.ellipse(W * .5, H * .07, W * .3, H * .04, 0, 0, 7); O(g, '#ffe9a0'); } },
  tree: { w: 2.2, h: 3.4, draw: (g, W, H) => { g.strokeStyle = OL; g.lineWidth = 8; g.beginPath(); g.rect(W * .44, H * .55, W * .12, H * .45); O(g, '#6a4a2c'); g.beginPath(); g.arc(W * .5, H * .36, W * .42, 0, 7); O(g, '#3d8a46'); } },
  dust: { w: 16, h: 8, add: false, draw: (g, W, H) => { const gr = g.createRadialGradient(W / 2, H * .6, 0, W / 2, H * .6, W * .5); gr.addColorStop(0, 'rgba(170,130,90,.95)'); gr.addColorStop(1, 'rgba(170,130,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); } },
  rock: { w: 3, h: 2, draw: (g, W, H) => { g.strokeStyle = '#10161a'; g.lineWidth = 8; g.beginPath(); g.moveTo(W * .04, H); g.lineTo(W * .12, H * .4); g.lineTo(W * .4, H * .08); g.lineTo(W * .72, H * .2); g.lineTo(W * .96, H * .6); g.lineTo(W, H); g.closePath(); O(g, '#58585e'); } },
  ledge: { w: 7, h: 2.2, draw: (g, W, H) => { g.strokeStyle = '#10161a'; g.lineWidth = 8; g.beginPath(); g.moveTo(0, H); g.lineTo(0, H * .22); g.lineTo(W * .12, H * .08); g.lineTo(W * .86, H * .1); g.lineTo(W, H * .3); g.lineTo(W, H); g.closePath(); O(g, '#6a665e'); g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(W * .1, H * .08, W * .76, H * .05); } },
  water: { w: 60, h: 16, top: true, draw: (g, W, H, o) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(60,170,210,.82)'); gr.addColorStop(1, 'rgba(8,40,70,.95)'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, H * .08); for (let x = 0; x <= W; x += 20) g.lineTo(x, H * .05 + Math.sin(x * .03) * H * .012); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, H * .05, W, 5); } },
  cone: { w: 8, h: 4, add: true, draw: (g, W, H) => { const gr = g.createLinearGradient(0, H / 2, W, H / 2); gr.addColorStop(0, 'rgba(255,240,170,.75)'); gr.addColorStop(1, 'rgba(255,240,170,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, H * .46); g.lineTo(W, 0); g.lineTo(W, H); g.lineTo(0, H * .54); g.closePath(); g.fill(); } },
  sun: { w: 30, h: 30, add: true, draw: (g, W, H) => { const gr = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W / 2); gr.addColorStop(0, '#fffbe0'); gr.addColorStop(.28, '#ffd24a'); gr.addColorStop(.42, '#ff8a1a'); gr.addColorStop(.43, 'rgba(255,120,20,.45)'); gr.addColorStop(1, 'rgba(255,90,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); } },
  earth: { w: 8, h: 8, draw: (g, W, H) => { const gr = g.createRadialGradient(W * .38, H * .35, 0, W / 2, H / 2, W / 2); gr.addColorStop(0, '#6ab4ff'); gr.addColorStop(1, '#0b2c66'); g.fillStyle = gr; g.beginPath(); g.arc(W / 2, H / 2, W / 2 - 4, 0, 7); g.fill(); g.save(); g.clip(); g.fillStyle = '#3f7a3a'; for (const [x, y, s] of [[.35, .4, .18], [.55, .62, .13], [.62, .3, .1], [.25, .66, .09]]) { g.beginPath(); g.ellipse(W * x, H * y, W * s, W * s * .7, .6, 0, 7); g.fill(); } g.restore(); g.strokeStyle = 'rgba(120,200,255,.6)'; g.lineWidth = 10; g.beginPath(); g.arc(W / 2, H / 2, W / 2 - 6, 0, 7); g.stroke(); } },
  cme: { w: 16, h: 16, add: true, draw: (g, W, H) => { for (let i = 0; i < 4; i++) { g.strokeStyle = `rgba(255,${150 - i * 20},60,${.7 - i * .14})`; g.lineWidth = 26 - i * 4; g.beginPath(); g.arc(W * .18, H / 2, W * (.28 + i * .1), -1.1, 1.1); g.stroke(); } const gr = g.createRadialGradient(W * .3, H / 2, 0, W * .3, H / 2, W * .4); gr.addColorStop(0, 'rgba(255,200,90,.5)'); gr.addColorStop(1, 'rgba(255,80,20,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); } },
  aurora: { w: 120, h: 34, add: true, draw: (g, W, H, o) => { for (let k = 0; k < 14; k++) { const x = (k + .3 + r() * .4) / 14 * W, w2 = 60 + r() * 160; const gr = g.createLinearGradient(0, 0, 0, H); const c = o.c === 'red' ? '255,60,90' : r() > .35 ? '60,255,150' : '170,80,255'; gr.addColorStop(0, `rgba(${c},0)`); gr.addColorStop(.35, `rgba(${c},.55)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 60, H * .3, x - 60, H * .6, x + 20, H); g.lineTo(x + w2, H); g.bezierCurveTo(x + w2 - 60, H * .6, x + w2 + 60, H * .3, x + w2, 0); g.closePath(); g.fill(); } } },
  pole: { w: 2.4, h: 7, draw: (g, W, H) => { g.strokeStyle = OL; g.lineWidth = 8; g.beginPath(); g.rect(W * .46, H * .02, W * .08, H * .98); O(g, '#6a5a48'); g.beginPath(); g.rect(W * .1, H * .1, W * .8, H * .035); O(g, '#6a5a48'); g.beginPath(); g.rect(W * .22, H * .2, W * .56, H * .03); O(g, '#6a5a48'); g.lineWidth = 4; g.strokeStyle = '#222'; for (const x of [.14, .5, .86]) { g.beginPath(); g.moveTo(W * x, H * .1); g.lineTo(W * x, H * .06); g.stroke(); } } },
  trafo: { w: 2.6, h: 2.6, draw: (g, W, H, o) => { g.strokeStyle = OL; g.lineWidth = 8; g.beginPath(); g.rect(W * .1, H * .38, W * .8, H * .6); O(g, o.c || '#8a929e'); g.fillStyle = '#c9d0da'; for (const x of [.2, .42, .64]) { g.beginPath(); g.rect(W * x, H * .06, W * .14, H * .34); O(g, '#d8d0c0'); } g.fillStyle = '#4a525e'; for (let x = .16; x < .86; x += .1) g.fillRect(W * x, H * .5, W * .04, H * .4); } },
  sat: { w: 3, h: 1.6, draw: (g, W, H) => { g.strokeStyle = OL; g.lineWidth = 6; g.beginPath(); g.rect(W * .38, H * .3, W * .24, H * .4); O(g, '#d8dce6'); for (const x of [.04, .66]) { g.beginPath(); g.rect(W * x, H * .2, W * .3, H * .6); O(g, '#2a5ac8'); g.strokeStyle = '#9fc0ff'; g.lineWidth = 3; g.beginPath(); g.moveTo(W * (x + .1), H * .2); g.lineTo(W * (x + .1), H * .8); g.moveTo(W * (x + .2), H * .2); g.lineTo(W * (x + .2), H * .8); g.stroke(); g.strokeStyle = OL; g.lineWidth = 6; } } },
  desk: { w: 3.4, h: 1.7, draw: (g, W, H) => { g.strokeStyle = OL; g.lineWidth = 8; g.beginPath(); g.rect(0, H * .5, W, H * .12); O(g, '#8a5a30'); g.beginPath(); g.rect(W * .06, H * .62, W * .08, H * .38); O(g, '#6a4220'); g.beginPath(); g.rect(W * .86, H * .62, W * .08, H * .38); O(g, '#6a4220'); g.beginPath(); g.rect(W * .22, H * .36, W * .3, H * .14); O(g, '#2a2420'); g.beginPath(); g.rect(W * .28, H * .26, W * .18, H * .06); O(g, '#c9a24a'); const gr = g.createRadialGradient(W * .8, H * .3, 0, W * .8, H * .3, W * .22); gr.addColorStop(0, 'rgba(255,220,130,.9)'); gr.addColorStop(1, 'rgba(255,200,90,0)'); g.fillStyle = gr; g.fillRect(W * .55, 0, W * .45, H * .6); g.beginPath(); g.rect(W * .78, H * .3, W * .04, H * .2); g.fillStyle = '#c9a24a'; g.fill(); } },
  crowd: { w: 14, h: 2.6, draw: (g, W, H) => { g.fillStyle = '#10141c'; for (let i = 0; i < 40; i++) { const x = (i + r() * .6) / 40 * W, s = .8 + r() * .35; g.beginPath(); g.arc(x, H * (1 - .72 * s), H * .1 * s, 0, 7); g.fill(); g.fillRect(x - H * .08 * s, H * (1 - .62 * s), H * .16 * s, H * .62 * s); } } },
  wave: { w: 16, h: 7, draw: (g, W, H) => { g.strokeStyle = '#0d2f6a'; g.lineWidth = 8; g.beginPath(); g.moveTo(0, H); g.lineTo(0, H * .8); g.bezierCurveTo(W * .3, H * .78, W * .5, H * .1, W * .72, H * .08); g.bezierCurveTo(W * .9, H * .06, W * .96, H * .4, W * .86, H * .5); g.bezierCurveTo(W * .94, H * .5, W, H * .7, W, H * .8); g.lineTo(W, H); g.closePath(); O(g, '#2f86c8'); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(W * .8, H * .22, 22, 0, 7); g.fill(); } },
  spark: { w: 2.4, h: 2.4, add: true, draw: (g, W, H) => { g.strokeStyle = '#bff0ff'; g.lineWidth = 8; g.lineCap = 'round'; for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283 + r(); g.beginPath(); g.moveTo(W / 2, H / 2); let x = W / 2, y = H / 2; for (let j = 0; j < 4; j++) { x += Math.cos(a + (r() - .5)) * W * .12; y += Math.sin(a + (r() - .5)) * H * .12; g.lineTo(x, y); } g.stroke(); } const gr = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W * .3); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(120,200,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); } },
  bolt: { w: 3, h: 9, add: true, draw: (g, W, H) => { g.strokeStyle = '#dff6ff'; g.lineWidth = 12; g.lineJoin = 'round'; g.shadowColor = '#7fd0ff'; g.shadowBlur = 30; g.beginPath(); let x = W * .5; g.moveTo(x, 0); for (let y = 0; y < H; y += H / 9) { x += (r() - .5) * W * .5; x = Math.min(W * .85, Math.max(W * .15, x)); g.lineTo(x, y + H / 9); } g.stroke(); } },
  flame: { w: 2, h: 2.6, add: true, draw: (g, W, H) => { const gr = g.createRadialGradient(W / 2, H * .7, 0, W / 2, H * .7, W * .5); gr.addColorStop(0, 'rgba(255,240,150,1)'); gr.addColorStop(.4, 'rgba(255,140,30,.9)'); gr.addColorStop(1, 'rgba(255,60,0,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(W * .2, H); g.quadraticCurveTo(W * .1, H * .4, W * .5, 0); g.quadraticCurveTo(W * .9, H * .4, W * .8, H); g.closePath(); g.fill(); } },
  glow: { w: 6, h: 6, add: true, draw: (g, W, H, o) => { const gr = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W / 2); gr.addColorStop(0, o.c || 'rgba(255,230,160,.9)'); gr.addColorStop(1, 'rgba(255,200,100,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); } },
};
const TCACHE = {}, MESH = {};
function propTex(k, o) {
  const key = k + (o.c || '') + (o.v || ''); if (TCACHE[key]) return TCACHE[key];
  const P = PR[k], W = 512, H = Math.round(512 * P.h / P.w) > 1400 ? 1400 : Math.round(512 * P.h / P.w), c = cvs(W, H);
  sd = 77 + k.length * 13; P.draw(c.getContext('2d'), W, H, o); return TCACHE[key] = tex(c);
}
function getProp(k, i) {
  const id = k + i; if (MESH[id]) return MESH[id];
  const P = PR[k], g = new THREE.PlaneGeometry(1, 1); g.translate(0, P.top ? -.5 : .5, 0);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: P.add ? THREE.AdditiveBlending : THREE.NormalBlending, fog: !P.add }));
  scene.add(m); return MESH[id] = m;
}

// ---------------- cast ----------------
const SIL = '#11151e';
const CAST = {
  M: { top: '#2fbf9f', top2: '#27a488', hair: '#4a2f1e', style: 'bun', skin: '#f0c9a4' },
  S: { top: '#6a7a3a', top2: '#5a6a30', hair: '#2a1a10', hat: '#f08a1a', skin: '#e8b48c', pants: '#2a2d3a' },
  T: { top: '#6a4a2a', top2: '#503820', hair: '#2a1a10', hat: '#2a2a2a', skin: '#e8b48c', pants: '#3a3028', shoe: '#2a2018' },
  W: { top: '#e6e6ee', top2: '#c8c8d4', hair: '#6a6a70', glasses: true, style: 'short', skin: '#f0c9a4', pants: '#3b4a6b' },
  Z: { top: SIL, top2: SIL, hair: SIL, skin: SIL, pants: SIL, shoe: SIL },
};
const CPOOL = {};
const getChar = (key, i) => CPOOL[key + i] || (CPOOL[key + i] = makeChar2D(scene, CAST[key]));

// ---------------- cameras ----------------
const CAMS = {
  wide: f => ({ p: [f, 2.0, 13], l: [f, 1.6, 0] }), mid: f => ({ p: [f, 1.2, 7.6], l: [f, .9, 0] }), close: f => ({ p: [f, 1.7, 4.4], l: [f, 1.75, 0] }),
  low: f => ({ p: [f, .3, 7.5], l: [f, 2.5, 0] }), high: f => ({ p: [f, 6.5, 9], l: [f, .6, 0] }), far: f => ({ p: [f, 4, 26], l: [f, 3.2, 0] }),
  vfar: f => ({ p: [f, 8, 48], l: [f, 6, 0] }), face: f => ({ p: [f, 1.8, 2.8], l: [f, 1.8, 0] }), pov: f => ({ p: [f, 1.4, 3], l: [f, 1.4, -10] }),
};
const $c = { cap: '', src: '', q: '' };

window.renderAt = T => {
  T = Math.min(T, TL.total - .001);
  let si = 0; for (let i = 0; i < TL.shots.length; i++) if (T >= TL.shots[i].start) si = i;
  const s = TL.shots[si], t = T - s.start; let k = 0; for (let j = 0; j < s.cuts.length; j++) if (t >= s.cuts[j]) k = j;
  const st = t - s.cuts[k], sdur = (k + 1 < s.cuts.length ? s.cuts[k + 1] : s.dur) - s.cuts[k], S = s.setups[k], u = clamp(st / sdur);
  const L = LOC[S.bg]; scene.background = L.sky; scene.fog = L.fog; $('gl').style.filter = S.filter || '';
  if (L.dyn.lit1) { const lit = S.lit === undefined ? 1 : S.lit; L.dyn.lit1.material.opacity = lit; L.dyn.lit2.material.opacity = lit; }
  // camera
  const f = (S.fx || 0), cm = typeof S.cam === 'string' ? CAMS[S.cam](f) : S.cam, push = S.push === undefined ? .07 : S.push, dx = (S.dx || 0) * ease(u), dy = (S.rise || 0) * ease(u);
  const X = L.X; let p = cm.p.slice(), l = cm.l.slice();
  p = p.map((v, i) => v + (l[i] - v) * push * ease(u)); p[0] += dx; l[0] += dx; p[1] += dy; l[1] += dy;
  if (S.shake) { p[0] += Math.sin(T * 61) * S.shake; p[1] += Math.cos(T * 47) * S.shake; l[0] += Math.sin(T * 53) * S.shake * .6; }
  camera.position.set(X + p[0], p[1], p[2]); camera.lookAt(X + l[0], l[1], l[2]);
  // characters
  for (const key in CPOOL) { CPOOL[key].m.visible = false; CPOOL[key].sh.visible = false; }
  const cnt = {};
  for (const c of S.chars || []) {
    const i = cnt[c.c] = (cnt[c.c] === undefined ? 0 : cnt[c.c] + 1), ch = getChar(c.c, i), ph = c.x * 3.1 + i;
    const blink = ((T + ph) % 3.3) < .12 ? 0 : (c.e.eye === undefined ? 1 : c.e.eye);
    ch.set({ ...c.e, eye: blink }, c.p); ch.m.visible = true; ch.sh.visible = true;
    ch.at(X + c.x, c.y || 0, c.z || 0, camera); ch.m.position.y += Math.sin(T * 2.2 + ph) * .025; ch.m.rotation.z = Math.sin(T * 1.3 + ph) * .012 + (c.tilt || 0);
    if (c.s) ch.m.scale.setScalar(c.s);
  }
  // props
  for (const id in MESH) MESH[id].visible = false;
  const pc = {};
  for (const o of S.props || []) {
    const n = pc[o.k] = (pc[o.k] === undefined ? 0 : pc[o.k] + 1), m = getProp(o.k, n), P = PR[o.k];
    m.material.map = propTex(o.k, o); m.material.needsUpdate = true; m.visible = true;
    const wob = o.sway ? Math.sin(T * 9 + n) * o.sway : 0;
    const fall = o.fall ? ease((st - (o.at || 0)) / (o.dur || 1)) * o.fall : 0;
    m.scale.set(P.w * (o.s || 1) * (o.flip ? -1 : 1), P.h * (o.s || 1) * (1 - Math.min(.7, fall * .7)), 1);
    const yy = (o.y || 0) + (o.vy ? o.vy * ease(u) : 0);
    m.position.set(X + (o.x || 0) + (o.vx ? o.vx * ease(u) : 0) + wob, yy, o.z === undefined ? -8 : o.z);
    m.rotation.z = (o.rot || 0) + fall * .55 * (o.dir || 1);
    m.material.opacity = (o.op === undefined ? 1 : o.op) * (o.fl ? (Math.sin(T * o.fl + n) > 0 ? 1 : .2) : 1) * (o.fadein ? ease(st / o.fadein) : 1);
  }
  // insert
  const ui = $('ui');
  if (S.ui) { ui.style.display = 'block'; ui.innerHTML = UI3[S.ui.k](S.ui, st, sdur); } else ui.style.display = 'none';
  // fx
  const fl = S.flash ? S.flash * (1 - ease(st / .35)) : 0, B = [];
  if (fl > .01) B.push(`linear-gradient(rgba(255,255,255,${fl}),rgba(255,255,255,${fl}))`);
  if (S.red) B.push(`linear-gradient(rgba(255,30,60,${S.red}),rgba(255,30,60,${S.red}))`);
  if (S.tint) B.push(`linear-gradient(${S.tint},${S.tint})`);
  if (S.dark) B.push(`radial-gradient(ellipse at 50% 45%, rgba(0,0,0,${S.dark * .3}) 20%, rgba(0,0,0,${S.dark}) 80%)`);
  $('fx').style.background = B.join(',');
  // hud
  const h = s.hud; $('pll').textContent = h.l[0]; $('plv').textContent = h.l[1]; $('prl').textContent = h.r[0]; $('prv').textContent = h.r[1];
  $('pl').style.display = h.l[0] ? 'block' : 'none'; $('pr').style.display = h.r[0] ? 'block' : 'none';
  const pop = s.chg ? 1 + .22 * (1 - ease(t / .3)) : 1; $('pl').style.transform = $('pr').style.transform = `scale(${pop})`;
  const ttl = TL.title; $('title').style.display = T < 2.3 ? 'block' : 'none'; $('title').style.opacity = 1 - clamp((T - 2) / .3);
  if ($c.q !== ttl.t) { $('tt').textContent = ttl.t; $('ts').textContent = ttl.s; $('hq').textContent = TL.hookq; $c.q = ttl.t; }
  $('hookq').style.display = T >= 3.4 ? 'block' : 'none';
  let cur = null; for (const c of s.cards) if (t >= c[0] - .05) cur = c;
  if (cur) { const key = si + ':' + cur[0]; if (key !== $c.cap) { $('cap').innerHTML = cur[1].map(([w, c]) => `<span style="color:${c}">${w}</span>`).join(' '); $c.cap = key; } const kk = ease((t - cur[0] + .05) / .1); $('cap').style.opacity = 1; $('cap').style.transform = `translateY(${(1 - kk) * 14}px) scale(${.92 + .08 * kk})`; } else $('cap').style.opacity = 0;
  $('who').textContent = s.who === 'M' ? 'MAYA' : s.who === 'S' ? 'SAM' : ''; $('who').style.color = s.who === 'M' ? '#40dcc8' : '#ff9a3c';
  if (S.src) { $('src').style.display = 'block'; $('srcv').textContent = 'SOURCE: ' + S.src; } else $('src').style.display = 'none';
  renderer.render(scene, camera);
};
window.TOTAL = TL.total; window.ready = true;
