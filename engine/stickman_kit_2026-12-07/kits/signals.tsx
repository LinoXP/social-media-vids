// ENGINE kit "signals" (traffic light story): Hoge's 1914 corner-post red/green signal, Potts' 1920 three-colour tower,
// Garrett Morgan's 1923 T-shaped STOP/GO signal, the police control booth, a crossing box. Flat toon materials, pure
// function of the frame like the other kits.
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

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 20), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);

const signTex = (t: string, bg: string, fg: string) => { const c = cv(512, 160), g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, 512, 160); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  let fs = 120; g.font = `900 ${fs}px ${FONT}`; while (g.measureText(t).width > 450) { fs -= 4; g.font = `900 ${fs}px ${FONT}`; } g.fillText(t, 256, 86);
  g.lineWidth = 14; g.strokeStyle = INK; g.strokeRect(7, 7, 498, 146); return tex(c); };
const glowTex = () => { const c = cv(128, 128), g = c.getContext('2d')!; const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return tex(c); };

const LAMP = {red: ['#ff3b2e', '#5a1c18'], yel: ['#ffc53a', '#5a4416'], grn: ['#3dff8a', '#163d26']} as const;
type LK = keyof typeof LAMP;
const MAT = (() => { if (typeof document === 'undefined') return null as any; const gt = glowTex(); return {
  green: toon({color: '#2f5a3a'}, 0.6), iron: toon({color: '#2b2a33'}, 0.8), yellowBox: toon({color: '#33483c'}, 0.6), hood: toon({color: '#1f1d26'}),
  wood: toon({color: '#8a5a32'}), woodD: toon({color: '#6a4226'}), roof: toon({color: '#3d4a66'}), cream: toon({color: '#f2e3c0'}), brass: toon({color: '#d8a040', emissive: '#3a2a10'}, 1.2),
  glass: new THREE.MeshBasicMaterial({color: '#bcd6ea', transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide}),
  on: Object.fromEntries(Object.entries(LAMP).map(([k, v]) => [k, new THREE.MeshBasicMaterial({color: new THREE.Color(v[0]).multiplyScalar(1.4), toneMapped: false})])) as Record<LK, THREE.Material>,
  off: Object.fromEntries(Object.entries(LAMP).map(([k]) => [k, new THREE.MeshBasicMaterial({color: '#2a2430'})])) as Record<LK, THREE.Material>,
  glow: Object.fromEntries(Object.entries(LAMP).map(([k, v]) => [k, new THREE.MeshBasicMaterial({map: gt, color: v[0], transparent: true, opacity: 0.75, depthWrite: false, toneMapped: false, fog: false})])) as Record<LK, THREE.Material>,
  stop: toon({map: signTex('STOP', '#c8382a', '#fbf3e0')}), go: toon({map: signTex('GO', '#2f7a46', '#fbf3e0')}),
  police: toon({map: signTex('POLICE', '#2c3449', '#f2c23a')}),
}; })();

const M: React.FC<{m: THREE.Material; p: V3; s: V3; r?: V3; g?: THREE.BufferGeometry; sh?: boolean}> = ({m, p, s, r = [0, 0, 0], g = box, sh = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow />;

/** one lamp facing +z: lit 0..1 (lit above .5; glow grows with it) */
const Lamp: React.FC<{k: LK; lit: number; p: V3; r?: number}> = ({k, lit, p, r = 0.075}) => (
  <group position={p}>
    <mesh geometry={circ} material={lit > 0.5 ? MAT.on[k] : MAT.off[k]} scale={r} position={[0, 0, 0.002]} />
    <M m={MAT.hood} p={[0, r * 0.95, r * 0.45]} s={[r * 2.3, r * 0.18, r * 0.9]} />
    {lit > 0.5 && <mesh geometry={plane} material={MAT.glow[k]} scale={r * 5 * sm((lit - 0.5) * 2)} position={[0, 0, 0.03]} renderOrder={5} />}
  </group>
);

export type SignalP = {p: V3; ry?: number; kind: 'post' | 'tower'; red?: number; yel?: number; grn?: number; k?: number; red2?: number; grn2?: number; yel2?: number};
/** post = Hoge 1914: green iron corner post with a red-over-green head (front +z and back -z: red2/grn2 = cross direction shown on the sides)
 *  tower = Potts 1920: taller post, square head with red/yellow/green on all four sides (front/back use red/yel/grn, sides use *2). */
export const Signal: React.FC<{s: SignalP}> = ({s}) => {
  const k = sm(s.k ?? 1); if (k < 0.01) return null;
  const tw = s.kind === 'tower', H = tw ? 3.1 : 2.7, hh = tw ? 0.62 : 0.44, hw = 0.26;
  const L = (tw ? (['red', 'yel', 'grn'] as LK[]) : (['red', 'grn'] as LK[]));
  const v1 = (q: LK) => (q === 'red' ? s.red : q === 'yel' ? s.yel : s.grn) ?? 0, v2 = (q: LK) => (q === 'red' ? s.red2 : q === 'yel' ? s.yel2 : s.grn2) ?? 0;
  const ys = L.map((_, i) => hh / 2 - (i + 0.5) * (hh / L.length));
  return (
    <group position={s.p} rotation={[0, s.ry ?? 0, 0]} scale={[1, k, 1]}>
      <M m={MAT.green} p={[0, 0.08, 0]} s={[0.12, 0.16, 0.12]} g={cyl} />
      <M m={MAT.green} p={[0, H / 2, 0]} s={[0.055, H, 0.055]} g={cyl} />
      <M m={tw ? MAT.yellowBox : MAT.green} p={[0, H + hh / 2, 0]} s={[hw, hh, hw]} />
      <M m={MAT.iron} p={[0, H + hh + 0.03, 0]} s={[hw * 1.2, 0.06, hw * 1.2]} />
      {[0, Math.PI / 2, Math.PI, -Math.PI / 2].map((a, j) => <group key={j} rotation={[0, a, 0]} position={[0, H + hh / 2, 0]}>
        <group position={[0, 0, hw / 2 + 0.003]}>{L.map((q, i) => <Lamp key={q} k={q} lit={j % 2 === 0 ? v1(q) : v2(q)} p={[0, ys[i], 0]} />)}</group></group>)}
    </group>
  );
};

export type MorganP = {p: V3; ry?: number; turn?: number; half?: number; k?: number};
/** Morgan 1923 T-signal: crank head with STOP and GO arms. turn 0 = STOP faces +z, 1 = GO faces +z (head turns 90°);
 *  half 0..1 = both arms lowered to half-mast -> all-directions stop / caution */
export const Morgan: React.FC<{m: MorganP}> = ({m}) => {
  const k = sm(m.k ?? 1); if (k < 0.01) return null;
  const a = sm(m.turn ?? 0) * Math.PI / 2, hf = sm(m.half ?? 0), H = 2.6;
  const arm = (mt: THREE.Material, side: 1 | -1, drop = 0) => <group position={[side * 0.06, 0, 0]} rotation={[0, 0, -side * drop * 1.45]}>
    <M m={MAT.iron} p={[side * 0.42, 0, 0]} s={[0.84, 0.05, 0.05]} />
    <mesh geometry={plane} material={mt} position={[side * 0.5, 0.0, 0.03]} scale={[0.66, 0.21, 1]} />
    <mesh geometry={plane} material={mt} position={[side * 0.5, 0.0, -0.03]} rotation={[0, Math.PI, 0]} scale={[0.66, 0.21, 1]} /></group>;
  return (
    <group position={m.p} rotation={[0, m.ry ?? 0, 0]} scale={[1, k, 1]}>
      <M m={MAT.iron} p={[0, 0.1, 0]} s={[0.16, 0.2, 0.16]} g={cyl} />
      <M m={MAT.iron} p={[0, H / 2, 0]} s={[0.06, H, 0.06]} g={cyl} />
      <M m={MAT.brass} p={[0, 1.1, 0.07]} s={[0.05, 0.05, 0.1]} g={cyl} r={[Math.PI / 2, 0, 0]} />
      <M m={MAT.brass} p={[0.07, 1.1 - 0.06 * Math.cos(a * 4), 0.13]} s={[0.14, 0.03, 0.03]} r={[0, 0, a * 4]} />
      <group position={[0, H, 0]} rotation={[0, a - hf * Math.PI / 4, 0]}>
        <M m={MAT.green} p={[0, 0, 0]} s={[0.16, 0.24, 0.16]} />
        {arm(MAT.stop, -1)}{arm(MAT.stop, 1)}
        <group rotation={[0, Math.PI / 2, 0]}>{arm(MAT.go, -1, hf)}{arm(MAT.go, 1, hf)}</group>
      </group>
    </group>
  );
};

export type BoothP = {p: V3; ry?: number; lever?: number; buzz?: number};
/** police control booth (front window at +z) with a switch lever on the sill: lever 0..1 throws it */
export const Booth: React.FC<{b: BoothP}> = ({b}) => {
  const W = 1.1, D = 1.0, H = 2.15, lv = sm(b.lever ?? 0);
  return (
    <group position={b.p} rotation={[0, b.ry ?? 0, 0]} scale={0.72}>
      <M m={MAT.wood} p={[0, 0.5, 0]} s={[W, 1.0, D]} />
      <M m={MAT.wood} p={[-W / 2 + 0.06, 1.55, 0]} s={[0.12, 1.1, D]} /><M m={MAT.wood} p={[W / 2 - 0.06, 1.55, 0]} s={[0.12, 1.1, D]} />
      <M m={MAT.wood} p={[0, 1.55, -D / 2 + 0.05]} s={[W, 1.1, 0.1]} />
      <M m={MAT.woodD} p={[0, 1.02, D / 2 - 0.02]} s={[W + 0.04, 0.06, 0.16]} />
      <mesh geometry={plane} material={MAT.glass} position={[0, 1.55, D / 2 - 0.05]} scale={[W - 0.14, 1.06, 1]} />
      <M m={MAT.roof} p={[0, H + 0.05, 0.05]} s={[W + 0.25, 0.12, D + 0.3]} />
      <mesh geometry={plane} material={MAT.police} position={[0, H - 0.12, D / 2 + 0.002]} scale={[W * 0.86, 0.2, 1]} />
      <group position={[0.24, 1.07, D / 2 - 0.02]}>
        <M m={MAT.iron} p={[0, 0, 0]} s={[0.2, 0.06, 0.12]} />
        <group rotation={[-0.7 + lv * 1.4, 0, 0]}><M m={MAT.iron} p={[0, 0.13, 0]} s={[0.025, 0.26, 0.025]} /><M m={MAT.on.red} p={[0, 0.27, 0]} s={[0.05, 0.05, 0.05]} /></group>
      </group>
    </group>
  );
};
