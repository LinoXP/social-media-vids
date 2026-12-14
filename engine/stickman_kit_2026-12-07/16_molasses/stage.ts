// The Great Molasses Flood, Boston 1919. Street = Commercial Street (near sidewalk z 4.2..8.3, far facades z 22..28),
// the elevated railway runs along x at z 15.2, the tank stands in a yard behind the far-side buildings at (-3, 42).
// The wave comes from the far side toward the camera (front z decreasing).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt, type Key} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {DocP} from '../../engine/kits/flood/flood';
import {SHOT_REAL} from './timeline';
export {TOTAL, shotAt};
export const TK: V3 = [-3, 0, 42], ELZ = 15.2;
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  tank: {paint: number; leak: boolean; burst: number; groan: number}; rivetT: number; elBend: number; wave: {z: number; h: number} | null; flood: number;
  pails: {p: V3; fill: number}[]; docs: DocP[]};
const cl = (x: number) => Math.min(1, Math.max(0, x));
const sm = (a: number, b: number, x: number) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const at = (lf: number, keys: Key[]): V3 => { const [x, z] = pathAt(keys, lf); return [x, 0, z]; };
const walker = (lf: number, keys: Key[], o: Partial<PersonP> & {who: PersonP['who']}): PersonP => {
  const moving = lf > keys[0][0] && lf < keys[keys.length - 1][0];
  return {view: 'auto', ...o, act: moving ? 'walk' : (o.act ?? 'idle'), p: at(lf, keys)} as PersonP;
};
const pm = (who: PersonP['who'], p: V3, o: Partial<PersonP>): PersonP => ({who, p, view: 'auto', act: 'idle', expr: 'neutral', ...o} as PersonP);
/** a sheet held up beside someone on the near sidewalk, facing the street (+z) */
const hold = (kind: DocP['kind'], who: V3, k = 1): DocP => ({kind, p: [who[0] + 0.42, 1.05, who[2] + 0.3], ry: 0, s: 0.38, k});

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], T: Things = {}, D: DocP[] = [];
  const tank = {paint: 1, leak: true, burst: 0, groan: 0};
  let rivetT = -1, elBend = 0, wave: Stage['wave'] = null, flood = 0, pails: Stage['pails'] = [], clock = 12.4;
  switch (s.name) {
    case 'hook':
      wave = {z: 21 - sm(10, 250, lf) * 10, h: 7.6 * sm(0, 30, lf)};
      P.push(pm('man', [0.4, 0, 7.4], seq(lf, [[0, 'idle', 'neutral'], [60, 'lookSide', 'surprised'], [150, 'cheer', 'rage']])));
      P.push(walker(lf, [[40, -3.5, 6.8], [250, 2.0, 5.6]], {who: 'youngwoman', expr: 'surprised'}));
      tank.burst = 1;
      break;
    case 'tank': tank.paint = 0; tank.leak = false; break;
    case 'leak': tank.paint = 0;
      P.push(pm('kid', [-4.0, 0, 49.0], seq(lf, [[0, 'present', 'happy'], [70, 'cheer', 'grin']])));
      P.push(pm('paperboy', [-1.9, 0, 48.9], {act: 'push', expr: 'happy'}));
      pails = [{p: [-3.55, 0, 48.75], fill: 0.2 + sm(0, 120, lf) * 0.6}, {p: [-2.35, 0, 48.7], fill: 0.5}];
      break;
    case 'paint': tank.paint = lf > 50 ? 1 : 0;
      P.push(pm('banker', [-1.6, 0, 49.2], seq(lf, [[0, 'point', 'smug'], [60, 'proud', 'smug']])));
      P.push(pm('mechanic', [-4.2, 0, 49.0], seq(lf, [[0, 'push', 'neutral'], [50, 'shrug', 'neutral']])));
      break;
    case 'day':
      clock = 12.0 + sm(0, 200, lf) * 0.5;
      T.horse = {p: [-6 + lf * 0.02, 0, 11.7], dir: 1, bob: lf * 0.3};
      P.push(walker(lf, [[0, -2.5, 6.9], [218, 2.8, 6.9]], {who: 'grandma', expr: 'happy'}));
      P.push(pm('cop', [1.6, 0, 7.5], seq(lf, [[0, 'idle', 'happy'], [170, 'lookSide', 'surprised']])));
      tank.groan = lf * 0.4;
      break;
    case 'what':
      P.push(pm('cop', [1.6, 0, 7.5], {act: 'point', expr: 'surprised', talk: true}));
      break;
    case 'burst':
      tank.burst = sm(4, 40, lf); rivetT = (lf - 4) / 30;
      break;
    case 'wave':
      tank.burst = 1;
      wave = {z: 23 - sm(0, 150, lf) * 15.5, h: 7.0 - sm(90, 183, lf) * 4.5};
      elBend = sm(50, 75, lf); flood = sm(70, 183, lf) * 0.7;
      T.horse = {p: [3.5, -0.35 * sm(80, 150, lf), 11.0], dir: 1, bob: lf * 0.8};
      P.push(walker(lf, [[0, 1.0, 7.6], [120, -3.5, 5.2]], {who: 'cop', expr: 'rage'}));
      P.push(walker(lf, [[10, 2.6, 7.2], [120, 5.5, 5.0]], {who: 'grandma', expr: 'surprised'}));
      break;
    case 'run':
      tank.burst = 1; elBend = 1;
      wave = {z: 9.6 - sm(0, 136, lf) * 0.8, h: 2.6};
      P.push(walker(lf, [[0, 6, 7.2], [136, -6, 7.0]], {who: 'youngman', expr: 'rage', pace: 2.2} as any));
      break;
    case 'toll':
      tank.burst = 1; elBend = 1; flood = 0.55;
      P.push(pm('cop', [0.4, 0, 6.6], {act: 'slump', expr: 'sad'}));
      P.push(pm('grandma', [-1.0, 0, 6.2], {act: 'tired', expr: 'sad'}));
      break;
    case 'blame':
      tank.burst = 1; elBend = 1;
      P.push(pm('banker', [0.2, 0, 6.8], seq(lf, [[0, 'present', 'smug'], [30, 'point', 'smug']])));
      D.push(hold('bomb', [0.2, 0, 6.8], sm(0, 12, lf)));
      break;
    case 'court':
      tank.burst = 1; elBend = 1;
      P.push(pm('hoge', [-0.8, 0, 6.8], seq(lf, [[0, 'present', 'neutral'], [100, 'point', 'angry']])));
      D.push(hold('report', [-0.8, 0, 6.8], sm(10, 30, lf)));
      P.push(pm('banker', [0.9, 0, 6.9], seq(lf, [[0, 'cross', 'smug'], [80, 'slump', 'sad']])));
      break;
    case 'law':
      tank.burst = 1; elBend = 1;
      P.push(pm('mechanic', [0.0, 0, 6.8], seq(lf, [[0, 'present', 'proud'], [60, 'point', 'happy']])));
      D.push(hold('plans', [0.0, 0, 6.8], sm(0, 15, lf)));
      break;
    case 'end':
      tank.burst = 1; elBend = 1; flood = 0.25;
      P.push(pm('man', [0.4, 0, 7.0], seq(lf, [[0, 'lookSide', 'worried'], [30, 'cross', 'neutral']])));
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: T, clock, nStoryCars: 0, tank, rivetT, elBend, wave, flood, pails, docs: D};
}
void SHOT_REAL;
