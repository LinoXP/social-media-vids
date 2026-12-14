// ENGINE kit "storm" (lightning survival rules): street tree, a lightning bolt (jagged glowing channel with branches, seeded),
// a glow shell that wraps a car when it is struck, and a dark storm-cloud deck. Pure function of the frame.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
export type V3 = [number, number, number];

const toon = lookToon;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), sph = new THREE.SphereGeometry(1, 16, 12);

const MAT = (() => { if (typeof document === 'undefined') return null as any; return {
  bark: toon({color: '#6a4426'}), leaf: toon({color: '#3f7a46'}), leafD: toon({color: '#2f5e38'}), burnt: toon({color: '#2a2224'}),
  core: new THREE.MeshBasicMaterial({color: new THREE.Color(2.2, 2.2, 2.6), toneMapped: false, fog: false}),
  halo: new THREE.MeshBasicMaterial({color: '#9cc4ff', transparent: true, opacity: 0.35, depthWrite: false, toneMapped: false, fog: false}),
  shell: new THREE.MeshBasicMaterial({color: '#b8d8ff', transparent: true, opacity: 0.45, depthWrite: false, toneMapped: false, wireframe: true}),
  cloud: toon({color: '#5a5a6e'}), cloudD: toon({color: '#40404f'}),
}; })();

/** street tree; burn 0..1 darkens the trunk after a strike; sway = wind */
export const Tree: React.FC<{p: V3; s?: number; burn?: number; sway?: number}> = ({p, s = 1, burn = 0, sway = 0}) => (
  <group position={p} scale={s}>
    <mesh geometry={cyl} material={burn > 0.5 ? MAT.burnt : MAT.bark} position={[0, 1.1, 0]} scale={[0.16, 2.2, 0.16]} castShadow />
    <group position={[0, 2.2, 0]} rotation={[0, 0, sway * 0.05]}>
      {[[0, 0.9, 0, 1.0], [-0.6, 0.55, 0.15, 0.72], [0.62, 0.6, -0.1, 0.75], [0.1, 1.45, 0.1, 0.7], [0.0, 0.5, 0.55, 0.62]].map(([x, y, z, r], i) =>
        <mesh key={i} geometry={sph} material={i % 2 ? MAT.leafD : MAT.leaf} position={[x, y, z]} scale={r} castShadow />)}
    </group>
  </group>
);

/** lightning channel from the sky (top) down to `to`; k 0..1 visibility (use flicker), seed picks the shape */
export const Bolt: React.FC<{to: V3; top?: number; k: number; seed?: number; w?: number}> = ({to, top = 16, k, seed = 1, w = 1}) => {
  const segs = useMemo(() => {
    const out: [V3, V3][] = []; const N = 14; let x = to[0] + (hash(seed) - 0.5) * 3, z = to[2] + (hash(seed + 1) - 0.5) * 2;
    const pts: V3[] = [];
    for (let i = 0; i <= N; i++) { const y = top - (top - to[1]) * (i / N); const j = i === N ? 0 : 1;
      x = i === N ? to[0] : x + (hash(seed * 7 + i) - 0.5) * 1.4 * j + (to[0] - x) * 0.18; z = i === N ? to[2] : z + (hash(seed * 11 + i) - 0.5) * 0.8 * j + (to[2] - z) * 0.18; pts.push([x, y, z]); }
    for (let i = 0; i < N; i++) out.push([pts[i], pts[i + 1]]);
    for (const b of [3, 6, 9]) { let q = pts[b]; for (let j = 0; j < 3; j++) { const n: V3 = [q[0] + (hash(seed + b * 3 + j) - 0.3) * 1.6, q[1] - 0.9 - hash(b + j) * 0.6, q[2] + (hash(seed * 5 + b + j) - 0.5) * 0.8]; out.push([q, n]); q = n; } }
    return out; }, [to[0], to[1], to[2], top, seed]);
  if (k < 0.05) return null;
  return <group>{segs.map(([a, b], i) => { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), m: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    const br = i >= 14 ? 0.5 : 1;
    return <group key={i} position={m} quaternion={q}>
      <mesh geometry={cyl} material={MAT.core} scale={[0.045 * w * br, L, 0.045 * w * br]} />
      <mesh geometry={cyl} material={MAT.halo} scale={[0.2 * w * br * k, L, 0.2 * w * br * k]} renderOrder={6} />
    </group>; })}</group>;
};

/** glowing wire shell around a downtown Car (ry 0 = along x) while the strike runs over the body */
export const CarShell: React.FC<{p: V3; ry?: number; k: number}> = ({p, ry = 0, k}) => k < 0.05 ? null : (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh geometry={box} material={MAT.shell} position={[0, 0.95, 0]} scale={[4.5 + k * 0.1, 1.25, 1.95]} />
    <mesh geometry={box} material={MAT.shell} position={[-0.2, 1.55, 0]} scale={[2.3, 0.6, 1.7]} />
  </group>
);

/** low storm-cloud deck over the street; dark 0..1 */
export const Clouds: React.FC<{dark: number; y?: number}> = ({dark, y = 15}) => dark < 0.05 ? null : (
  <group position={[0, y, 11]}>{Array.from({length: 22}, (_, i) => <mesh key={i} geometry={sph} material={i % 3 ? MAT.cloud : MAT.cloudD}
    position={[-40 + i * 3.8, (hash(i) - 0.5) * 1.2, (hash(i + 4) - 0.5) * 10]} scale={[4 + hash(i + 9) * 3, 1.6 + hash(i + 2), 4] .map((v) => v * sm(dark)) as V3} />)}</group>
);
