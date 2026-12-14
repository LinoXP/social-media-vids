// Survival rules: lightning on the downtown street. You (youngman) on the sidewalk in front of the grocery (door x 0, z ~4);
// a street tree at (3.6, 6.6); a car parked along the curb at (-6.5, 9.45); the street clock at (10.6, 7.75).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt, type Key} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {WeatherP} from '../../engine/kits/streetcar/streetcar';
import {SHOT_REAL} from './timeline';
export {TOTAL, shotAt};
export const TREE: V3 = [3.6, 0, 6.6], CAR: V3 = [-6.5, 0, 9.45];
export type BoltP = {to: V3; k: number; seed: number; w?: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  weather: WeatherP | null; bolts: BoltP[]; tree: {p: V3; burn: number; sway: number} | null; shell: number; clouds: number};
const cl = (x: number) => Math.min(1, Math.max(0, x));
const sm = (a: number, b: number, x: number) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const at = (lf: number, keys: Key[]): V3 => { const [x, z] = pathAt(keys, lf); return [x, 0, z]; };
const walker = (lf: number, keys: Key[], o: Partial<PersonP> & {who: PersonP['who']}): PersonP => {
  const moving = lf > keys[0][0] && lf < keys[keys.length - 1][0];
  return {view: 'auto', ...o, act: moving ? 'walk' : (o.act ?? 'idle'), p: at(lf, keys), pace: 1.6} as PersonP;
};
/** strike envelope at frame s: bright 2 frames, flicker, gone after ~10 */
export const strike = (lf: number, s: number) => { const d = lf - s; if (d < 0 || d > 11) return 0; return d < 2 ? 1 : d < 4 ? 0.3 : d < 6 ? 0.9 : 1 - (d - 6) / 6; };
/** the global strike list (seconds) -> used by look (flash) and cues */
export const STRIKES = [SHOT_REAL.reach + 1.3, SHOT_REAL.tree + 2.6, SHOT_REAL.tires + 3.5, SHOT_REAL.nowhere + 1.2, SHOT_REAL.clear + 1.9, SHOT_REAL.end + 1.2];
const pm = (who: PersonP['who'], p: V3, o: Partial<PersonP>): PersonP => ({who, p, view: 'auto', act: 'idle', expr: 'neutral', ...o} as PersonP);
const rain = (amt: number): WeatherP => ({kind: 'rain', amt, c: [0, 0, 8], skip: []});
const parkedCar = (): CarP => ({p: CAR, ry: 0, col: '#2f4f6a'});

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [], B: BoltP[] = [];
  let W: WeatherP | null = rain(0.6), K: CarP[] = [parkedCar()], tree: Stage['tree'] = {p: TREE, burn: 0, sway: Math.sin(t * 2)}, shell = 0, clouds = 1, clock = 15.2;
  const sl = (sec: number) => Math.round((sec - SHOT_REAL[s.name as keyof typeof SHOT_REAL]) * 30);
  switch (s.name) {
    case 'hook': W = null; clouds = 0.4;
      P.push(pm('youngman', [0.6, 0, 6.6], seq(lf, [[0, 'idle', 'neutral'], [30, 'lookSide', 'surprised'], [90, 'idle', 'worried']])));
      break;
    case 'reach': W = rain(0.3);
      B.push({to: [-24, 0, 15], k: strike(lf, sl(STRIKES[0])), seed: 3, w: 1.6});
      P.push(pm('youngman', [0.6, 0, 6.6], seq(lf, [[0, 'lookSide', 'worried'], [60, 'idle', 'surprised']])));
      break;
    case 'rule1':
      P.push(walker(lf, [[10, 0.6, 6.6], [70, 0.1, 4.6]], {who: 'youngman', expr: 'worried'}));
      break;
    case 'tree': {
      const s0 = sl(STRIKES[1]);
      B.push({to: [TREE[0], 3.2, TREE[2]], k: strike(lf, s0), seed: 7, w: 1.2});
      tree.burn = lf > s0 ? 1 : 0;
      P.push(pm('man', [TREE[0] - 0.5, 0, TREE[2] + 0.35], seq(lf, [[0, 'idle', 'neutral'], [s0, 'cheer', 'surprised'], [s0 + 30, 'slump', 'tired']])));
      break; }
    case 'car':
      K = [{...parkedCar(), driver: '#d8a040'}];
      break;
    case 'tires': {
      const s0 = sl(STRIKES[2]);
      K = [{...parkedCar(), driver: '#d8a040'}];
      B.push({to: [CAR[0] - 0.2, 1.55, CAR[2]], k: strike(lf, s0), seed: 11, w: 1.3});
      shell = lf >= s0 && lf < s0 + 14 ? 1 - (lf - s0) / 14 : 0;
      break; }
    case 'crouch':
      P.push(pm('youngman', [0.6, -0.42, 7.0], seq(lf, [[0, 'tired', 'worried'], [90, 'shrug', 'worried']])));
      break;
    case 'nowhere':
      B.push({to: [-8, 0, 14], k: strike(lf, sl(STRIKES[3])), seed: 5, w: 1.5});
      P.push(walker(lf, [[0, 0.8, 7.2], [80, 0.1, 4.6]], {who: 'youngman', expr: 'worried'}));
      break;
    case 'wait':
      clock = 15.2 + sm(10, 110, lf) * 0.5;
      P.push(pm('youngman', [0.2, 0, 3.0], seq(lf, [[0, 'cross', 'neutral'], [80, 'idle', 'happy']])));
      break;
    case 'clear': W = null; clouds = 0.3; clock = 15.7;
      B.push({to: [6.5, 0, 12.5], k: strike(lf, sl(STRIKES[4])), seed: 13, w: 1.4});
      P.push(pm('youngman', [0.2, 0, 4.9], seq(lf, [[0, 'idle', 'happy'], [60, 'cheer', 'surprised']])));
      break;
    case 'number':
      P.push(walker(lf, [[0, -6, 7.4], [140, -0.6, 4.7]], {who: 'shopper', expr: 'worried'}));
      P.push(walker(lf, [[20, 7, 7.0], [160, 0.6, 4.7]], {who: 'paperboy', expr: 'worried'}));
      P.push(pm('youngman', [0.1, 0, 3.6], {act: 'cross', expr: 'sad'}));
      break;
    case 'friend':
      P.push(pm('man', [1.6, 0, 7.4], {act: 'shrug', expr: 'grin', talk: true}));
      break;
    case 'end':
      B.push({to: [9, 0, 15], k: strike(lf, sl(STRIKES[5])), seed: 17, w: 1.5});
      P.push(pm('youngman', [0.0, 0, 4.7], seq(lf, [[0, 'lookSide', 'worried'], [60, 'point', 'worried']])));
      P.push(pm('man', [1.6, 0, 7.4], {act: 'cross', expr: 'smirk', bg: true} as Partial<PersonP>));
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: [], things: {}, clock, nStoryCars: K.length, weather: W, bolts: B, tree, shell, clouds};
}
