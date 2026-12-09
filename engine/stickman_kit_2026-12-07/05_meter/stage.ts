// First parking meter, Oklahoma City 1935. Street set: storefronts at z~4, sidewalk z 4.2..8.3 (curb), parked cars z 9.45, lane z 11.7.
// Meters on the curb edge (z 8.0) every 4.5 m; parking slots between them.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt, type Key} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const at = (lf: number, keys: Key[]): V3 => { const [x, z] = pathAt(keys, lf); return [x, 0, z]; };
const walker = (lf: number, keys: Key[], o: Partial<PersonP> & {who: PersonP['who']}): PersonP => {
  const moving = lf > keys[0][0] && lf < keys[keys.length - 1][0];
  return {view: 'auto', ...o, act: moving ? 'walk' : (o.act ?? 'idle'), p: at(lf, keys)} as PersonP;
};
const COLS = ['#2f4f6a', '#a8443a', '#3d6b47', '#6b4f2f', '#44446a', '#8a7a3a'];
const MX = [-9, -4.5, 0, 4.5, 9], MZ = 8.0, CZ = 9.45;
const parked = (xs: number[] = [-11.25, -6.75, 6.75, 11.25]): CarP[] => xs.map((x, i) => ({p: [x, 0, CZ] as V3, ry: Math.PI / 2, col: COLS[i % COLS.length]}));
const meters = (rise = 1, flag: number[] = [], coin?: [number, number]): MeterP[] => MX.map((x, i) => ({p: [x, 0, MZ] as V3, rise, flag: flag[i] ?? 0, ...(coin && coin[0] === i ? {coin: coin[1]} : {})}));
const sm = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  let K: CarP[] = parked(), M: MeterP[] = [], T: Things = {};
  switch (s.name) {
    case 'hook':
      M = meters(); P.push({who: 'magee', p: [-0.55, 0, 7.7], ...seq(lf, [[0, 'present', 'smug'], [80, 'proud', 'proud']])});
      P.push({who: 'man', p: [-1.0, 0, 7.0], ...seq(lf, [[30, 'point', 'angry'], [100, 'cross', 'rage']])});
      P.push({who: 'woman', p: [2.1, 0, 6.8], ...seq(lf, [[50, 'cross', 'angry']])});
      break;
    case 'jam':
      P.push(walker(lf, [[0, -4.5, 6.6], [130, 3.5, 6.6]], {who: 'shopper2', expr: 'worried', basket: true}));
      P.push({who: 'baker', p: [1.5, 0, 5.0], ...seq(lf, [[0, 'cross', 'angry'], [120, 'shrug', 'sad']])});
      break;
    case 'limits':
      P.push({who: 'cop', p: [0.2, 0, 7.4], ...seq(lf, [[0, 'tired', 'tired'], [70, 'shrug', 'fake']])});
      P.push({who: 'rancher', p: [-1.4, 0, 7.0], act: 'cross', expr: 'smug'});
      break;
    case 'idea':
      P.push({who: 'magee', p: [0.0, 0, 7.0], ...seq(lf, [[0, 'think', 'worried'], [80, 'eureka', 'surprised'], [125, 'point', 'grin']])});
      M = [{p: [0.9, 0, MZ], rise: sm(85, 115, lf)}];
      break;
    case 'build':
      M = [{p: [0.0, 0, MZ], rise: 1, coin: (lf % 70) / 70}];
      P.push({who: 'mechanic', p: [-1.0, 0, 7.4], ...seq(lf, [[0, 'present', 'proud'], [90, 'point', 'happy']])});
      P.push({who: 'teacher', p: [1.0, 0, 7.4], ...seq(lf, [[20, 'present', 'happy'], [110, 'proud', 'proud']])});
      P.push({who: 'magee', p: [0.2, 0, 6.2], act: 'cheer', expr: 'grin'});
      break;
    case 'install':
      M = MX.map((x, i) => ({p: [x, 0, MZ] as V3, rise: sm(15 + i * 22, 40 + i * 22, lf)}));
      P.push({who: 'magee', p: [0.8, 0, 6.9], ...seq(lf, [[0, 'present', 'proud'], [120, 'cheer', 'grin']])});
      P.push({who: 'mechanic', p: [-3.6, 0, 7.6], act: 'push', expr: 'happy'});
      break;
    case 'angry':
      M = meters();
      P.push({who: 'man', p: [-0.6, 0, 7.2], ...seq(lf, [[0, 'point', 'rage'], [90, 'cross', 'angry']])});
      P.push({who: 'rancher', p: [0.8, 0, 7.0], ...seq(lf, [[20, 'cross', 'angry'], [110, 'point', 'rage']])});
      P.push({who: 'shopper', p: [2.2, 0, 7.0], ...seq(lf, [[40, 'cheer', 'happy']])});
      P.push({who: 'woman', p: [-2.0, 0, 6.9], ...seq(lf, [[60, 'present', 'happy']])});
      break;
    case 'north':
      M = meters(1, [0, 0, 0, 0, 0]);
      P.push(walker(lf, [[0, 3.9, 8.9], [40, 3.6, 7.4], [150, 2.4, 4.8]], {who: 'preacher', expr: 'worried', act: 'idle'}));
      break;
    case 'change':
      M = meters(1, [0, 0, 0, 1, 0]); T = {ticket: {p: [6.0, 1.3, 8.65], s: 1.5}};
      P.push({who: 'preacher', p: [5.0, 0, 7.5], act: 'point', expr: 'rage', talk: true});
      P.push({who: 'cop', p: [3.4, 0, 7.2], act: 'cross', expr: 'smug'});
      break;
    case 'judge':
      M = meters(1, [0, 0, 1, 0, 0]);
      P.push({who: 'preacher', p: [-1.4, 0, 7.2], ...seq(lf, [[0, 'cheer', 'happy'], [60, 'proud', 'smug']])});
      P.push({who: 'cop', p: [1.3, 0, 7.2], act: 'shrug', expr: 'fake'});
      break;
    case 'worked':
      M = meters(); K = parked([-11.25, 11.25]);
      P.push(walker(lf, [[0, -5, 6.5], [170, 2, 5.4]], {who: 'shopper', expr: 'happy', basket: true}));
      P.push(walker(lf, [[20, 5, 6.9], [170, -2, 6.0]], {who: 'woman', expr: 'happy', basket: true}));
      P.push({who: 'baker', p: [0.4, 0, 5.0], ...seq(lf, [[60, 'cheer', 'grin']])});
      break;
    case 'fines':
      M = meters(1, [0, 1, 0, 0, 0], [2, (lf % 50) / 50]); T = {coins: [{p: [0.0, 1.7, 7.6], n: 5, t: lf / 30}]};
      P.push({who: 'cop', p: [-0.8, 0, 7.3], act: 'point', expr: 'smug'});
      P.push({who: 'banker', p: [0.8, 0, 7.1], ...seq(lf, [[0, 'present', 'happy'], [60, 'cheer', 'grin']])});
      break;
    case 'spread':
      M = meters(); P.push({who: 'magee', p: [1.9, 0, 7.0], ...seq(lf, [[0, 'proud', 'proud'], [100, 'present', 'smug']])});
      P.push(walker(lf, [[0, -6, 6.2], [220, 4, 6.2]], {who: 'youngman', expr: 'neutral'}));
      break;
    case 'end':
      M = meters(1, [0, 0, 1, 0, 0]); P.push({who: 'magee', p: [0.55, 0, 7.7], ...seq(lf, [[0, 'present', 'smirk'], [70, 'shrug', 'grin']])});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: M, things: T, clock: 9 + f / 30 / 30, nStoryCars: K.length};
}
