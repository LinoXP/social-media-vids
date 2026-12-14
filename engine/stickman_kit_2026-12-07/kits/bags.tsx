// ENGINE kit "bags" (Margaret Knight story): envelope-style paper bag, flat-bottomed paper bag, the bag machine (wood or iron,
// rollers turning, paper feeding, bags coming out of the chute), story sheets (drawing, notes, patent, newspaper), a judge's
// bench with a gavel, and a wall of patent certificates. Flat toon materials, pure function of the frame.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
export type V3 = [number, number, number];

const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';
const HAND = '"Patrick Hand", "Comic Sans MS", cursive';
const toon = lookToon;
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 20), plane = new THREE.PlaneGeometry(1, 1);

// ---------- textures ----------
const kraftTex = (fold: boolean) => { const c = cv(256, 320), g = c.getContext('2d')!; g.fillStyle = '#c8955a'; g.fillRect(0, 0, 256, 320);
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(120,80,40,${0.05 + hash(i) * 0.08})`; g.fillRect(hash(i * 3) * 256, hash(i * 7) * 320, 2 + hash(i) * 30, 1.5); }
  g.strokeStyle = 'rgba(90,56,26,0.7)'; g.lineWidth = 4;
  if (fold) { g.beginPath(); g.moveTo(0, 250); g.lineTo(256, 250); g.stroke(); g.beginPath(); g.moveTo(40, 250); g.lineTo(0, 320); g.moveTo(216, 250); g.lineTo(256, 320); g.stroke(); }
  else { g.beginPath(); g.moveTo(0, 260); g.lineTo(128, 318); g.lineTo(256, 260); g.stroke(); }
  g.fillStyle = 'rgba(70,40,20,0.85)'; for (let x = 0; x < 256; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 8, 10); g.lineTo(x + 16, 0); g.fill(); }
  return tex(c); };
const sheet = (w: number, h: number, bg = '#f3ead6') => { const c = cv(w, h), g = c.getContext('2d')!; g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(36,23,38,0.5)'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); return {c, g}; };
const drawingTex = () => { const {c, g} = sheet(640, 512, '#dfe8f0'); g.strokeStyle = '#2a4a7a'; g.lineWidth = 4;
  g.strokeRect(80, 150, 300, 200); for (const x of [130, 230, 330]) { g.beginPath(); g.arc(x, 250, 38, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x - 38, 250); g.lineTo(x + 38, 250); g.stroke(); }
  g.beginPath(); g.moveTo(380, 220); g.lineTo(560, 260); g.lineTo(560, 330); g.lineTo(380, 330); g.stroke();
  g.strokeRect(470, 360, 80, 100); g.beginPath(); g.moveTo(470, 440); g.lineTo(550, 440); g.stroke();
  g.fillStyle = '#2a4a7a'; g.font = `900 40px ${FONT}`; g.textAlign = 'center'; g.fillText('BAG MACHINE', 320, 80); g.font = `30px ${HAND}`; g.fillText('M. E. Knight  1868', 320, 120);
  g.font = `26px ${HAND}`; g.fillText('cut', 130, 310); g.fillText('fold', 230, 310); g.fillText('glue', 330, 310); g.fillText('flat bottom!', 510, 490); return tex(c); };
const notesTex = () => { const {c, g} = sheet(512, 640); g.fillStyle = '#3a3448'; g.font = `34px ${HAND}`;
  ['Oct. 1867', 'folder arm too slow -', 'try 2 rollers', '', 'Feb. 1868', 'square bottom works!', 'paste box fixed'].forEach((t, i) => g.fillText(t, 40, 80 + i * 56));
  g.strokeStyle = '#3a3448'; g.lineWidth = 3; g.strokeRect(300, 470, 120, 110); g.beginPath(); g.moveTo(300, 550); g.lineTo(420, 550); g.stroke(); return tex(c); };
const patentTex = () => { const {c, g} = sheet(512, 680); g.textAlign = 'center'; g.fillStyle = INK;
  g.font = `900 30px ${FONT}`; g.fillText('UNITED STATES', 256, 70); g.fillText('PATENT OFFICE', 256, 106); g.fillRect(40, 124, 432, 5);
  g.font = `900 78px ${FONT}`; g.fillStyle = '#b2391f'; g.fillText('No. 116,842', 256, 220);
  g.font = `900 40px ${FONT}`; g.fillStyle = INK; g.fillText('BAG MACHINE', 256, 300);
  g.font = `900 28px ${FONT}`; g.fillText('MARGARET E. KNIGHT', 256, 366); g.fillText('JULY 11, 1871', 256, 404);
  g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(160, 440, 192, 130); g.beginPath(); g.arc(470, 620, 34, 0, 7); g.fillStyle = '#c8432a'; g.fill(); g.stroke(); return tex(c); };
const smallPatentTex = () => { const {c, g} = sheet(256, 340); g.textAlign = 'center'; g.fillStyle = INK; g.font = `900 22px ${FONT}`; g.fillText('PATENT', 128, 50);
  g.fillRect(30, 62, 196, 4); g.fillStyle = 'rgba(36,23,38,0.45)'; for (let i = 0; i < 6; i++) g.fillRect(40, 96 + i * 26, 176 - (i % 3) * 30, 9);
  g.beginPath(); g.arc(200, 290, 24, 0, 7); g.fillStyle = '#c8432a'; g.fill(); return tex(c); };
const newsTex = () => { const {c, g} = sheet(512, 640, '#efe6d0'); g.fillStyle = INK; g.textAlign = 'center';
  g.font = `900 44px ${FONT}`; g.fillText('THE DAILY NEWS', 256, 62); g.fillRect(24, 78, 464, 6);
  g.font = `900 88px ${FONT}`; g.fillText('A WOMAN', 256, 190); g.fillText('EDISON', 256, 290);
  g.fillStyle = 'rgba(36,23,38,0.4)'; for (let i = 0; i < 9; i++) g.fillRect(40 + (i % 2) * 230, 340 + Math.floor(i / 2) * 50, 200, 14); return tex(c); };

const MAT = (() => { if (typeof document === 'undefined') return null as any; return {
  kraft: toon({map: kraftTex(true)}), kraftEnv: toon({map: kraftTex(false)}), kraftS: toon({color: '#b98448'}), kraftD: toon({color: '#9a6a38'}),
  wood: toon({color: '#9a6236'}), woodD: toon({color: '#6a4226'}), iron: toon({color: '#3a3a46'}, 1.0), steel: toon({color: '#9aa0ac'}, 1.2), brass: toon({color: '#d8a040', emissive: '#3a2a10'}, 1.2),
  roll: toon({color: '#d8b07a'}), paper: toon({color: '#e8d2a8'}),
  drawing: new THREE.MeshToonMaterial({map: drawingTex(), color: '#d8dce0', side: THREE.DoubleSide}), notes: new THREE.MeshToonMaterial({map: notesTex(), color: '#d8d0c0', side: THREE.DoubleSide}),
  patent: new THREE.MeshToonMaterial({map: patentTex(), color: '#d8d0c0', side: THREE.DoubleSide}), news: new THREE.MeshToonMaterial({map: newsTex(), color: '#d8d0c0', side: THREE.DoubleSide}),
  small: new THREE.MeshToonMaterial({map: smallPatentTex(), color: '#d8d0c0', side: THREE.DoubleSide}),
  bench: toon({color: '#5a3420'}), benchP: toon({color: '#7a4a2a'}), frame: toon({color: '#3a2418'}),
}; })();
const M: React.FC<{m: THREE.Material; p: V3; s: V3; r?: V3; g?: THREE.BufferGeometry; sh?: boolean}> = ({m, p, s, r = [0, 0, 0], g = box, sh = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow />;

// ---------- bags ----------
/** flat = Knight's square-bottom bag standing up; env = old envelope bag (flat, narrow, tips over: tip 0..1) */
export type BagP = {p: V3; ry?: number; kind: 'flat' | 'env'; s?: number; k?: number; tip?: number; full?: boolean};
export const Bag: React.FC<{b: BagP}> = ({b}) => {
  const k = sm(b.k ?? 1), s = (b.s ?? 1) * k; if (s < 0.01) return null;
  if (b.kind === 'env') { const tp = sm(b.tip ?? 0) * 1.45;
    return <group position={b.p} rotation={[0, b.ry ?? 0, 0]} scale={s}><group rotation={[-tp, 0, 0]}>
      <M m={MAT.kraftEnv} p={[0, 0.17, 0]} s={[0.2, 0.34, 0.025]} /></group></group>; }
  return (
    <group position={b.p} rotation={[0, b.ry ?? 0, 0]} scale={s}>
      <M m={MAT.kraft} p={[0, 0.19, 0]} s={[0.26, 0.38, 0.16]} />
      <M m={MAT.kraftD} p={[0, 0.385, 0]} s={[0.262, 0.012, 0.162]} />
      {b.full && <><M m={MAT.roll} p={[-0.05, 0.42, 0]} s={[0.07, 0.09, 0.07]} g={cyl} /><M m={MAT.paper} p={[0.06, 0.44, 0.02]} s={[0.06, 0.12, 0.05]} /></>}
    </group>
  );
};

// ---------- the machine ----------
/** bag machine on a bench frame; front (chute) at +z. mat = wood prototype or iron model; run = frames running (rollers turn, bags come out); k = build 0..1 */
export type MachineP = {p: V3; ry?: number; mat: 'wood' | 'iron'; run?: number; k?: number; s?: number};
export const BagMachine: React.FC<{m: MachineP}> = ({m}) => {
  const k = sm(m.k ?? 1); if (k < 0.01) return null;
  const F = m.mat === 'wood' ? MAT.wood : MAT.iron, Fd = m.mat === 'wood' ? MAT.woodD : MAT.iron, R = m.mat === 'wood' ? MAT.woodD : MAT.steel;
  const run = m.run ?? 0, ang = run * 0.18, bags: number[] = [];
  if (run > 0) for (let i = 0; i < 4; i++) { const u = ((run / 45) + i / 4) % 1; if (run / 45 - (i / 4) >= 0 || i === 0) bags.push(u); }
  return (
    <group position={m.p} rotation={[0, m.ry ?? 0, 0]} scale={(m.s ?? 1) * (0.4 + 0.6 * k)}>
      {[-0.55, 0.55].map((x) => [-0.3, 0.3].map((z) => <M key={x + '_' + z} m={Fd} p={[x, 0.35, z]} s={[0.07, 0.7, 0.07]} />))}
      <M m={F} p={[0, 0.72, 0]} s={[1.25, 0.08, 0.72]} />
      <M m={F} p={[-0.62, 1.0, 0]} s={[0.06, 0.5, 0.66]} /><M m={F} p={[0.62, 1.0, 0]} s={[0.06, 0.5, 0.66]} />
      {[-0.3, 0.0, 0.3].map((x, i) => <group key={x} position={[x, 0.98, -0.05]} rotation={[0, 0, Math.PI / 2]}>
        <group rotation={[0, i % 2 ? -ang : ang, 0]}><M m={R} p={[0, 0, 0]} s={[0.11, 1.18, 0.11]} g={cyl} /><M m={MAT.brass} p={[0, 0.0, 0.11]} s={[0.03, 1.19, 0.03]} /></group></group>)}
      <group position={[0, 1.18, -0.42]} rotation={[0, 0, Math.PI / 2]}><group rotation={[0, ang * 0.5, 0]}><M m={MAT.roll} p={[0, 0, 0]} s={[0.17, 1.0, 0.17]} g={cyl} /></group></group>
      <M m={MAT.paper} p={[0, 1.08, -0.24]} s={[0.9, 0.012, 0.36]} r={[-0.5, 0, 0]} />
      <M m={Fd} p={[0, 0.82, 0.48]} s={[0.5, 0.04, 0.5]} r={[0.45, 0, 0]} />
      <group position={[0.68, 1.05, 0.0]} rotation={[ang, 0, 0]}><M m={MAT.brass} p={[0.02, 0, 0]} s={[0.04, 0.28, 0.04]} /><M m={MAT.brass} p={[0.02, 0.14, 0]} s={[0.05, 0.05, 0.05]} /></group>
      {bags.map((u, i) => <group key={i} position={[0, 0.98 - u * 0.25, 0.28 + u * 0.55]} rotation={[0.45 - u * 0.45, 0, 0]}><Bag b={{p: [0, 0, 0], kind: 'flat', s: 0.8 * sm(u * 4)}} /></group>)}
    </group>
  );
};

// ---------- sheets ----------
export type SheetP = {kind: 'drawing' | 'notes' | 'patent' | 'news'; p: V3; ry?: number; rx?: number; s?: number; k?: number};
export const Sheet: React.FC<{q: SheetP}> = ({q}) => {
  const h = (q.s ?? 0.32) * sm(q.k ?? 1); if (h < 0.005) return null;
  const w = q.kind === 'drawing' ? h * 1.25 : q.kind === 'patent' ? h * 0.753 : h * 0.8;
  return <mesh geometry={plane} material={MAT[q.kind]} position={q.p} rotation={[q.rx ?? 0, q.ry ?? 0, 0]} scale={[w, h, 1]} castShadow />;
};
/** a grid of n small patent certificates on a wall (facing +z), popping in one by one as n grows */
export const PatentWall: React.FC<{p: V3; n: number; cols?: number; ry?: number}> = ({p, n, cols = 9, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={MAT.benchP} p={[0, -0.38 * (Math.ceil(27 / cols) - 1) / 2, -0.05]} s={[cols * 0.3 + 0.2, 0.38 * Math.ceil(27 / cols) + 0.15, 0.05]} sh={false} />
    {Array.from({length: Math.ceil(cl(n, 0, 99))}, (_, i) => { const r = Math.floor(i / cols), c = i % cols, f = sm(n - i);
      return <group key={i} position={[(c - (cols - 1) / 2) * 0.3, -r * 0.38, 0]} scale={0.3 + 0.7 * f}>
        <M m={MAT.frame} p={[0, 0, -0.012]} s={[0.25, 0.32, 0.02]} sh={false} /><mesh geometry={plane} material={MAT.small} scale={[0.22, 0.29, 1]} position={[0, 0, 0.001]} /></group>; })}
  </group>
);

// ---------- court ----------
/** judge's bench facing +z, gavel strikes at hit (0..1 = one strike) */
export const Bench: React.FC<{p: V3; ry?: number; hit?: number}> = ({p, ry = 0, hit = 0}) => {
  const g = Math.sin(cl(hit) * Math.PI) * 1.1;
  return (
    <group position={p} rotation={[0, ry, 0]} scale={[1, 0.62, 1]}>
      <M m={MAT.bench} p={[0, 0.62, 0]} s={[1.9, 1.24, 0.6]} /><M m={MAT.benchP} p={[0, 1.27, 0.02]} s={[2.0, 0.07, 0.7]} />
      {[-0.6, 0, 0.6].map((x) => <M key={x} m={MAT.benchP} p={[x, 0.62, 0.305]} s={[0.46, 0.9, 0.02]} />)}
      <group position={[0.55, 1.31, 0.1]} rotation={[0, 0, -g]}><M m={MAT.woodD} p={[0.12, 0.02, 0]} s={[0.2, 0.03, 0.03]} /><M m={MAT.woodD} p={[0.24, 0.02, 0]} s={[0.07, 0.07, 0.12]} r={[Math.PI / 2, 0, 0]} g={cyl} /></group>
    </group>
  );
};
