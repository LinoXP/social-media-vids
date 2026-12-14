// ENGINE kit "arctic" (Clarence Birdseye story): a frozen lake far from town (snowfield, mounds, ice hole), a fish that freezes,
// ice crystals (big = slow freezing, tiny = fast), the double-plate freezer pressing boxes, frozen-food boxes and a store freezer case.
// Flat toon materials, pure function of the frame.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
export type V3 = [number, number, number];

const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';
const toon = lookToon;
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 24), sph = new THREE.SphereGeometry(1, 20, 14), plane = new THREE.PlaneGeometry(1, 1);
const circ = new THREE.CircleGeometry(1, 40), torus = new THREE.TorusGeometry(1, 0.18, 10, 32), oct = new THREE.OctahedronGeometry(1, 0), cone = new THREE.ConeGeometry(1, 1, 4);

const labelTex = (t: string, bg: string, art: 'peas' | 'spinach' | 'fish') => { const c = cv(256, 320), g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, 256, 320); g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, 256, 70);
  g.fillStyle = INK; g.textAlign = 'center'; g.font = `900 30px ${FONT}`; g.fillText('FROSTED', 128, 48);
  g.fillStyle = '#fbf3e0'; let fs = 52; g.font = `900 ${fs}px ${FONT}`; while (g.measureText(t).width > 230) { fs -= 4; g.font = `900 ${fs}px ${FONT}`; } g.fillText(t, 128, 290);
  g.fillStyle = art === 'peas' ? '#7ac25a' : art === 'spinach' ? '#2f7a3a' : '#c8d4dc';
  if (art === 'fish') { g.beginPath(); g.ellipse(118, 170, 70, 32, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(180, 170); g.lineTo(225, 140); g.lineTo(225, 200); g.fill(); }
  else for (let i = 0; i < (art === 'peas' ? 14 : 6); i++) { g.beginPath(); art === 'peas' ? g.arc(70 + (i % 5) * 30, 120 + Math.floor(i / 5) * 32, 14, 0, 7) : g.ellipse(70 + (i % 3) * 58, 135 + Math.floor(i / 3) * 50, 26, 16, i, 0, 7); g.fill(); }
  g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(4, 4, 248, 312); return tex(c); };
const snowTex = () => { const c = cv(512, 512), g = c.getContext('2d')!; g.fillStyle = '#eef3f8'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(170,190,215,${0.05 + hash(i) * 0.1})`; g.beginPath(); g.ellipse(hash(i * 3) * 512, hash(i * 7) * 512, 6 + hash(i + 1) * 30, 3 + hash(i + 2) * 8, hash(i) * 3, 0, 7); g.fill(); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(10, 10); return t; };

const MAT = (() => { if (typeof document === 'undefined') return null as any; return {
  snow: toon({map: snowTex()}), mound: toon({color: '#e6edf5'}), ice: toon({color: '#bcdcef'}, 1.0), water: toon({color: '#1e3a5a'}, 1.2), rim: toon({color: '#f4f8fc'}),
  fish: toon({color: '#8fa8b8'}, 1.2), fishB: toon({color: '#d8e2e8'}, 1.0), fishF: toon({color: '#dfeef8'}, 1.4), eye: new THREE.MeshBasicMaterial({color: INK}),
  crystal: new THREE.MeshToonMaterial({color: '#cfeaff', transparent: true, opacity: 0.85}), mush: toon({color: '#8a8a6a'}),
  steel: toon({color: '#a8b0bc'}, 1.4), steelD: toon({color: '#5a606c'}, 1.0), frost: new THREE.MeshBasicMaterial({color: '#e8f4ff', transparent: true, opacity: 0.55, depthWrite: false}),
  caseW: toon({color: '#f2efe6'}), caseIn: toon({color: '#cfe0ea'}), glass: new THREE.MeshBasicMaterial({color: '#bcd6ea', transparent: true, opacity: 0.25, depthWrite: false, side: THREE.DoubleSide}),
  rod: toon({color: '#6a4a2a'}), line: new THREE.MeshBasicMaterial({color: '#3a3448'}),
  peas: toon({map: labelTex('PEAS', '#3f7a46', 'peas')}), spinach: toon({map: labelTex('SPINACH', '#2a5a3a', 'spinach')}), fishBox: toon({map: labelTex('FISH', '#2a5f9a', 'fish')}),
  plain: toon({color: '#d8c8a8'}),
}; })();
const M: React.FC<{m: THREE.Material; p: V3; s: V3; r?: V3; g?: THREE.BufferGeometry; sh?: boolean}> = ({m, p, s, r = [0, 0, 0], g = box, sh = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow />;

/** frozen lake centred at c (radius r): snow ground, a few mounds, an ice patch and a fishing hole at hole */
export const Snowfield: React.FC<{c: V3; r?: number; hole: V3}> = ({c, r = 70, hole}) => (
  <group>
    <mesh geometry={circ} material={MAT.snow} position={[c[0], 0.005, c[2]]} rotation={[-Math.PI / 2, 0, 0]} scale={r} receiveShadow />
    {Array.from({length: 14}, (_, i) => { const a = hash(i) * 6.28, d = 12 + hash(i + 3) * 40;
      return <mesh key={i} geometry={sph} material={MAT.mound} position={[c[0] + Math.cos(a) * d, -0.4, c[2] + Math.sin(a) * d]} scale={[3 + hash(i + 5) * 6, 1.2 + hash(i + 7) * 2.5, 3 + hash(i + 9) * 5]} />; })}
    <mesh geometry={circ} material={MAT.ice} position={[hole[0], 0.012, hole[2]]} rotation={[-Math.PI / 2, 0, 0]} scale={3.2} receiveShadow />
    <mesh geometry={circ} material={MAT.water} position={[hole[0], 0.02, hole[2]]} rotation={[-Math.PI / 2, 0, 0]} scale={0.42} />
    <mesh geometry={torus} material={MAT.rim} position={[hole[0], 0.04, hole[2]]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.48, 0.48, 0.5]} />
  </group>
);

/** fish (head at +x). frozen 0..1 frosts it white and stiff; flop = wiggle while alive; xtal: 'big' spiky crystals / 'tiny' sparkles / 'mush' */
export type FishP = {p: V3; ry?: number; rz?: number; s?: number; frozen?: number; flop?: number; xtal?: 'big' | 'tiny' | 'mush'};
export const Fish: React.FC<{f: FishP}> = ({f}) => {
  const fr = sm(f.frozen ?? 0), wig = (1 - fr) * Math.sin((f.flop ?? 0) * 0.6) * 0.35, s = f.s ?? 1;
  return (
    <group position={f.p} rotation={[0, f.ry ?? 0, f.rz ?? 0]} scale={s}>
      <group rotation={[0, wig, 0]}>
        <mesh geometry={sph} material={f.xtal === 'mush' ? MAT.mush : MAT.fish} scale={[0.32, 0.12, 0.07]} castShadow />
        <mesh geometry={sph} material={MAT.fishB} position={[0, -0.04, 0]} scale={[0.27, 0.07, 0.068]} />
        <mesh geometry={plane} material={MAT.eye} position={[0.22, 0.03, 0.071]} scale={0.035} /><mesh geometry={plane} material={MAT.eye} position={[0.22, 0.03, -0.071]} rotation={[0, Math.PI, 0]} scale={0.035} />
        <group position={[-0.3, 0, 0]} rotation={[0, -wig * 1.6, 0]}><mesh geometry={cone} material={f.xtal === 'mush' ? MAT.mush : MAT.fish} position={[-0.08, 0, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.12, 0.16, 0.03]} /></group>
        {fr > 0.02 && <mesh geometry={sph} material={MAT.frost} scale={[0.335 * fr + 0.01, 0.13, 0.08]} />}
        {f.xtal === 'big' && Array.from({length: 7}, (_, i) => <mesh key={i} geometry={oct} material={MAT.crystal} position={[-0.22 + i * 0.075, 0.06 + hash(i) * 0.05, (hash(i + 2) - 0.5) * 0.1]} rotation={[hash(i) * 3, hash(i + 1) * 3, 0]} scale={[0.04, 0.09 + hash(i + 4) * 0.06, 0.04]} />)}
        {f.xtal === 'tiny' && Array.from({length: 18}, (_, i) => <mesh key={i} geometry={oct} material={MAT.crystal} position={[-0.25 + hash(i) * 0.5, (hash(i + 5) - 0.3) * 0.18, (hash(i + 9) > 0.5 ? 1 : -1) * 0.07]} scale={0.012} />)}
      </group>
    </group>
  );
};

/** fishing rod held at p (tip toward the hole); line drops to `to` */
export const Rod: React.FC<{p: V3; to: V3}> = ({p, to}) => {
  const d = new THREE.Vector3(to[0] - p[0], 0, to[2] - p[2]); const L = d.length(), a = Math.atan2(d.z, d.x);
  const tip: V3 = [p[0] + Math.cos(a) * Math.min(L, 1.2), p[1] + 0.35, p[2] + Math.sin(a) * Math.min(L, 1.2)];
  const md: V3 = [(p[0] + tip[0]) / 2, (p[1] + tip[1]) / 2, (p[2] + tip[2]) / 2], rl = Math.hypot(tip[0] - p[0], tip[1] - p[1], tip[2] - p[2]);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(tip[0] - p[0], tip[1] - p[1], tip[2] - p[2]).normalize());
  const ll = tip[1] - to[1];
  return <group>
    <mesh geometry={cyl} material={MAT.rod} position={md} quaternion={q} scale={[0.015, rl, 0.015]} castShadow />
    <mesh geometry={cyl} material={MAT.line} position={[tip[0], tip[1] - ll / 2, tip[2]]} scale={[0.004, ll, 0.004]} />
  </group>;
};

/** frozen-food box */
export type BoxP = {p: V3; ry?: number; kind: 'peas' | 'spinach' | 'fish' | 'plain'; s?: number; k?: number; frost?: number};
export const FoodBox: React.FC<{b: BoxP}> = ({b}) => {
  const k = sm(b.k ?? 1), s = (b.s ?? 1) * k; if (s < 0.01) return null;
  const m = b.kind === 'peas' ? MAT.peas : b.kind === 'spinach' ? MAT.spinach : b.kind === 'fish' ? MAT.fishBox : MAT.plain;
  return <group position={b.p} rotation={[0, b.ry ?? 0, 0]} scale={s}>
    <M m={m} p={[0, 0.11, 0]} s={[0.17, 0.22, 0.07]} />
    {(b.frost ?? 0) > 0.05 && <mesh geometry={box} material={MAT.frost} position={[0, 0.11, 0]} scale={[0.175, 0.225, 0.075]} />}
  </group>;
};

/** Birdseye's double-plate freezer: press 0..1 brings the top plate down onto the boxes; frost grows when pressed */
export const Plates: React.FC<{p: V3; ry?: number; press: number}> = ({p, ry = 0, press}) => {
  const pr = sm(press), top = 1.55 - pr * 0.33;
  return <group position={p} rotation={[0, ry, 0]}>
    {[-0.55, 0.55].map((x) => <M key={x} m={MAT.steelD} p={[x, 0.95, 0]} s={[0.08, 1.9, 0.08]} />)}
    <M m={MAT.steelD} p={[0, 1.9, 0]} s={[1.2, 0.08, 0.14]} />
    <M m={MAT.steel} p={[0, 0.5, 0]} s={[0.95, 1.0, 0.6]} />
    <M m={MAT.steel} p={[0, 1.04, 0]} s={[1.0, 0.08, 0.62]} />
    <M m={MAT.steel} p={[0, top, 0]} s={[1.0, 0.08, 0.62]} />
    <M m={MAT.steelD} p={[0, (top + 1.9) / 2, 0]} s={[0.06, 1.9 - top, 0.06]} g={cyl} />
    {[-0.3, 0, 0.3].map((x, i) => <FoodBox key={i} b={{p: [x, 1.08, 0.05], kind: (['peas', 'spinach', 'fish'] as const)[i], frost: pr}} />)}
  </group>;
};

/** grocery freezer chest (front at +z) holding frozen boxes; k = pop in */
export const FreezerCase: React.FC<{p: V3; ry?: number; k?: number}> = ({p, ry = 0, k = 1}) => {
  const s = sm(k); if (s < 0.01) return null;
  return <group position={p} rotation={[0, ry, 0]} scale={[1, s, 1]}>
    <M m={MAT.caseW} p={[0, 0.42, 0]} s={[1.6, 0.84, 0.8]} />
    <M m={MAT.caseIn} p={[0, 0.845, 0]} s={[1.5, 0.01, 0.7]} sh={false} />
    {Array.from({length: 12}, (_, i) => <FoodBox key={i} b={{p: [-0.6 + (i % 6) * 0.24, 0.85, -0.15 + Math.floor(i / 6) * 0.28], ry: 0.3 * (hash(i) - 0.5), kind: (['peas', 'spinach', 'fish'] as const)[i % 3], frost: 0.3}} />)}
    <mesh geometry={plane} material={MAT.glass} position={[0, 1.15, 0.0]} rotation={[-Math.PI / 2 + 0.5, 0, 0]} scale={[1.5, 0.82, 1]} />
  </group>;
};
