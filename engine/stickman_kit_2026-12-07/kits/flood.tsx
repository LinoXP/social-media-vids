// ENGINE kit "flood" (Great Molasses Flood, Boston 1919): the riveted molasses tank (paint blue -> brown, leaks, bursting into flying
// wall panels and rivets), its yard behind the far-side buildings, the elevated railway along the street, the molasses wave, the
// flooded street, a pail, and story papers (bomb headline, auditor's report, sealed plans). Pure function of the frame.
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
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 40), cylO = new THREE.CylinderGeometry(1, 1, 1, 40, 1, true), sph = new THREE.SphereGeometry(1, 16, 12);
const plane = new THREE.PlaneGeometry(1, 1), torus = new THREE.TorusGeometry(1, 0.012, 6, 64), cone = new THREE.ConeGeometry(1, 1, 40);
const half = new THREE.CylinderGeometry(1, 1, 1, 24, 1, false, 0, Math.PI);

const docTex = (kind: 'bomb' | 'report' | 'plans') => { const c = cv(512, 640), g = c.getContext('2d')!; g.fillStyle = kind === 'plans' ? '#dfe8f0' : '#efe6d0'; g.fillRect(0, 0, 512, 640);
  g.fillStyle = INK; g.textAlign = 'center';
  if (kind === 'bomb') { g.font = `900 44px ${FONT}`; g.fillText('BOSTON EVENING NEWS', 256, 62); g.fillRect(24, 78, 464, 6); g.font = `900 96px ${FONT}`; g.fillText('BOMB', 256, 200); g.fillText('PLOT?', 256, 300); g.font = `900 34px ${FONT}`; g.fillText('COMPANY BLAMES ANARCHISTS', 256, 360);
    g.fillStyle = 'rgba(36,23,38,0.4)'; for (let i = 0; i < 8; i++) g.fillRect(40 + (i % 2) * 230, 400 + Math.floor(i / 2) * 50, 200, 14); }
  if (kind === 'report') { g.font = `900 36px ${FONT}`; g.fillText("AUDITOR'S REPORT", 256, 80); g.fillRect(40, 100, 432, 5); g.font = `900 30px ${FONT}`; g.fillText('TANK UNSAFE.', 256, 190); g.fillText('NOT A BOMB.', 256, 240);
    g.font = `900 64px ${FONT}`; g.fillStyle = '#b2391f'; g.fillText('LIABLE', 256, 360); g.fillStyle = 'rgba(36,23,38,0.4)'; for (let i = 0; i < 5; i++) g.fillRect(60, 420 + i * 36, 392 - (i % 2) * 60, 12);
    g.strokeStyle = '#b2391f'; g.lineWidth = 8; g.beginPath(); g.arc(400, 580, 40, 0, 7); g.stroke(); }
  if (kind === 'plans') { g.strokeStyle = '#2a4a7a'; g.lineWidth = 5; g.strokeRect(120, 150, 270, 330); g.beginPath(); g.ellipse(255, 150, 135, 30, 0, 0, 7); g.stroke();
    g.fillStyle = '#2a4a7a'; g.font = `900 40px ${FONT}`; g.fillText('TANK PLAN', 256, 70); g.font = `900 26px ${FONT}`; g.fillText('WALL 0.67 IN', 256, 320);
    g.strokeStyle = '#b2391f'; g.lineWidth = 8; g.beginPath(); g.arc(400, 560, 50, 0, 7); g.stroke(); g.fillStyle = '#b2391f'; g.font = `900 22px ${FONT}`; g.fillText('ENGINEER', 400, 556); g.fillText('SEAL', 400, 582); }
  g.strokeStyle = 'rgba(36,23,38,0.5)'; g.lineWidth = 6; g.strokeRect(3, 3, 506, 634); return tex(c); };
const gloss = () => { const c = cv(256, 256), g = c.getContext('2d')!; const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#6a3412'); gr.addColorStop(0.15, '#4a2208'); gr.addColorStop(1, '#2a1204'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,200,140,${0.05 + hash(i) * 0.12})`; g.beginPath(); g.ellipse(hash(i * 3) * 256, hash(i * 7) * 256, 20 + hash(i) * 40, 3, 0, 0, 7); g.fill(); } return tex(c); };

const MAT = (() => { if (typeof document === 'undefined') return null as any; const gl = gloss(); return {
  blue: toon({color: '#5a7a9a'}, 1.0), brown: toon({color: '#6a3a22'}, 0.8), rivet: toon({color: '#2a2a32'}), roof: toon({color: '#4a4a56'}),
  drip: toon({color: '#3a1a08'}, 1.2), molasses: toon({map: gl, color: '#ffffff'}, 1.5), molD: toon({color: '#2a1206'}, 1.2),
  yard: toon({color: '#8a8478'}), iron: toon({color: '#3a3a46'}, 1.0), ironG: toon({color: '#2f4a3a'}, 0.8), wood: toon({color: '#7a5a3a'}),
  pail: toon({color: '#a8b0bc'}, 1.2), handle: new THREE.MeshBasicMaterial({color: '#3a3448'}),
  bomb: new THREE.MeshToonMaterial({map: docTex('bomb'), color: '#d8d0c0', side: THREE.DoubleSide}), report: new THREE.MeshToonMaterial({map: docTex('report'), color: '#d8d0c0', side: THREE.DoubleSide}),
  plans: new THREE.MeshToonMaterial({map: docTex('plans'), color: '#d8dce0', side: THREE.DoubleSide}),
}; })();
const M: React.FC<{m: THREE.Material; p: V3; s: V3; r?: V3; g?: THREE.BufferGeometry; sh?: boolean}> = ({m, p, s, r = [0, 0, 0], g = box, sh = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow />;

/** the molasses tank: paint 0 = steel blue, 1 = brown; leak shows drips; burst 0..1 = walls split into panels flying outward, the column of
 *  molasses slumps; groan = small shudder */
export const Tank: React.FC<{p: V3; r?: number; h?: number; paint?: number; leak?: boolean; burst?: number; groan?: number}> = ({p, r = 6.5, h = 16, paint = 1, leak = false, burst = 0, groan = 0}) => {
  const m = paint > 0.5 ? MAT.brown : MAT.blue, b = cl(burst), sh = Math.sin(groan * 2.3) * 0.04 * (b > 0 ? 0 : 1);
  return (
    <group position={[p[0] + sh, p[1], p[2]]}>
      <mesh geometry={plane} material={MAT.yard} position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[40, 40, 1]} receiveShadow />
      {b < 0.01 ? <>
        <mesh geometry={cyl} material={m} position={[0, h / 2, 0]} scale={[r, h, r]} castShadow receiveShadow />
        {[0.12, 0.3, 0.5, 0.7, 0.88].map((y) => <mesh key={y} geometry={torus} material={MAT.rivet} position={[0, h * y, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[r * 1.004, r * 1.004, r * 4]} />)}
        <mesh geometry={cone} material={MAT.roof} position={[0, h + 0.9, 0]} scale={[r * 1.02, 1.8, r * 1.02]} castShadow />
        {leak && Array.from({length: 26}, (_, i) => { const a = (i % 2 ? Math.PI / 2 : -Math.PI / 2) + (hash(i) - 0.5) * 2.6, y0 = h * (0.12 + Math.floor(hash(i + 3) * 4) * 0.19), L = 0.8 + hash(i + 7) * 3;
          return <M key={i} m={MAT.drip} p={[Math.cos(a) * (r + 0.02), y0 - L / 2, Math.sin(a) * (r + 0.02)]} s={[0.07 + hash(i + 1) * 0.08, L, 0.03]} r={[0, -a + Math.PI / 2, 0]} sh={false} />; })}
      </> : <>
        {Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI * 2, d = r + sm(b) * (6 + hash(i) * 10), lift = Math.sin(b * Math.PI) * (2 + hash(i + 3) * 4);
          return <group key={i} position={[Math.cos(a) * d, h * 0.45 + lift - b * h * 0.3, Math.sin(a) * d]} rotation={[0, -a + Math.PI / 2, (hash(i + 5) - 0.5) * b * 2.4]}>
            <M m={m} p={[0, 0, 0]} s={[r * 0.62, h * (0.6 + hash(i + 9) * 0.3), 0.12]} /></group>; })}
        <mesh geometry={cyl} material={MAT.molasses} position={[0, h * (1 - sm(b)) * 0.5 + 0.2, 0]} scale={[r * (1 + sm(b) * 1.5), h * (1 - sm(b)) + 0.4, r * (1 + sm(b) * 1.5)]} />
      </>}
    </group>
  );
};

/** rivets shooting out from the tank wall: t seconds since the burst */
export const Rivets: React.FC<{o: V3; t: number; r?: number; dir?: number}> = ({o, t, r = 6.5, dir = -Math.PI / 2}) => t < 0 || t > 1.6 ? null : (
  <group>{Array.from({length: 40}, (_, i) => { const a = dir + (hash(i) - 0.5) * 2.2, v = 18 + hash(i + 2) * 20, y0 = 2 + hash(i + 4) * 12, vy = (hash(i + 6) - 0.3) * 6;
    return <mesh key={i} geometry={sph} material={MAT.rivet} position={[o[0] + Math.cos(a) * (r + v * t), y0 + vy * t - 4.9 * t * t, o[2] + Math.sin(a) * (r + v * t)]} scale={0.09} />; })}</group>
);

/** elevated railway along x at depth z (deck height y); bend 0..1 knocks the girders near x0 over */
export const El: React.FC<{z: number; y?: number; x0?: number; bend?: number}> = ({z, y = 5.2, x0 = 0, bend = 0}) => (
  <group>
    {Array.from({length: 13}, (_, i) => { const x = -36 + i * 6, nb = Math.abs(x - x0) < 9 ? sm(bend) * (1 - Math.abs(x - x0) / 9) : 0;
      return <group key={i} position={[x, 0, z]} rotation={[-nb * 0.5, 0, 0]}>
        {[-1.1, 1.1].map((dz) => <M key={dz} m={MAT.ironG} p={[0, y / 2, dz]} s={[0.3, y, 0.3]} />)}
        <M m={MAT.ironG} p={[0, y - 0.3, 0]} s={[0.3, 0.3, 2.6]} /></group>; })}
    <M m={MAT.ironG} p={[0, y, z]} s={[80, 0.35, 2.8]} />
    {[-0.75, 0.75].map((dz) => <M key={dz} m={MAT.iron} p={[0, y + 0.26, z + dz]} s={[80, 0.12, 0.1]} />)}
    {[-1.4, 1.4].map((dz) => <M key={'r' + dz} m={MAT.ironG} p={[0, y + 0.55, z + dz]} s={[80, 0.08, 0.08]} />)}
  </group>
);

/** the wave: a brown wall from x0 to x1 whose front is at z (moving toward -z), height h; glossy rolling crest */
export const Wave: React.FC<{x0: number; x1: number; z: number; h: number; back?: number}> = ({x0, x1, z, h, back = 8}) => h < 0.05 ? null : (
  <group>
    <M m={MAT.molasses} p={[(x0 + x1) / 2, h / 2, z + back / 2 + 0.6]} s={[x1 - x0, h, back]} />
    <mesh geometry={half} material={MAT.molasses} position={[(x0 + x1) / 2, h * 0.75, z + 0.6]} rotation={[0, 0, Math.PI / 2]} scale={[h * 0.25, x1 - x0, 0.6]} castShadow />
    <M m={MAT.molasses} p={[(x0 + x1) / 2, h * 0.38, z + 0.45]} s={[x1 - x0, h * 0.76, 0.9]} r={[0.35, 0, 0]} />
    {Array.from({length: 10}, (_, i) => <mesh key={i} geometry={sph} material={MAT.molD} position={[x0 + (i + 0.5) * (x1 - x0) / 10, h * (0.9 + hash(i) * 0.15), z + 0.4 + hash(i + 3) * 0.6]} scale={[1.2, 0.5 + hash(i + 1) * 0.4, 0.8]} />)}
  </group>
);

/** flooded street: a glossy brown sheet at `level` between z0 and z1 */
export const Flood: React.FC<{level: number; z0?: number; z1?: number}> = ({level, z0 = 3.8, z1 = 22}) => level < 0.01 ? null : (
  <mesh geometry={box} material={MAT.molasses} position={[0, level / 2, (z0 + z1) / 2]} scale={[90, level, z1 - z0]} receiveShadow />
);

/** tin pail; fill 0..1 of molasses */
export const Pail: React.FC<{p: V3; fill?: number}> = ({p, fill = 0}) => (
  <group position={p}>
    <mesh geometry={cylO} material={MAT.pail} position={[0, 0.13, 0]} scale={[0.13, 0.26, 0.13]} castShadow />
    <mesh geometry={cyl} material={MAT.pail} position={[0, 0.005, 0]} scale={[0.115, 0.01, 0.115]} />
    {fill > 0.02 && <mesh geometry={cyl} material={MAT.molasses} position={[0, 0.02 + fill * 0.11, 0]} scale={[0.125, fill * 0.22, 0.125]} />}
    <mesh geometry={torus} material={MAT.handle} position={[0, 0.26, 0]} scale={[0.13, 0.13, 3]} />
  </group>
);

export type DocP = {kind: 'bomb' | 'report' | 'plans'; p: V3; ry?: number; s?: number; k?: number};
export const Doc: React.FC<{q: DocP}> = ({q}) => { const h = (q.s ?? 0.36) * sm(q.k ?? 1); if (h < 0.005) return null;
  return <mesh geometry={plane} material={MAT[q.kind]} position={q.p} rotation={[0, q.ry ?? 0, 0]} scale={[h * 0.8, h, 1]} castShadow />; };
