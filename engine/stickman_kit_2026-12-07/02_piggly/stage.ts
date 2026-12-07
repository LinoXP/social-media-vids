// Piggly Wiggly pilot: who stands where per shot. Store interior: x -4..4, z -14..4 (door at z=4), central aisle x=0.
// Street: sidewalk z ~7.4 in front of the store, cars at z ~9.45.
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
  return {act: moving ? 'walk' : 'idle', p: at(lf, keys), view: 'auto', ...o} as PersonP;
};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [];
  K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#a8443a'});
  switch (s.name) {
    case 'hook':
      P.push({who: 'goldman', p: [0.2, 0, 0.8], ...seq(lf, [[0, 'point', 'smug'], [70, 'present', 'proud']])});
      P.push(walker(lf, [[0, -0.9, 0.3], [220, -0.6, 2.6]], {who: 'youngman', expr: 'sad', dir: 1}));
      break;
    case 'counter':
      P.push({who: 'youngman', p: [-1.3, 0, 0.9], ...seq(lf, [[0, 'talk', 'neutral'], [60, 'walk', 'tired'], [120, 'present', 'fake']]), talk: true});
      P.push({who: 'woman', p: [-2.3, 0, 2.65], ...seq(lf, [[0, 'idle', 'neutral'], [80, 'tired', 'tired']])});
      P.push({who: 'grandma', p: [-0.1, 0, 3.3], ...seq(lf, [[0, 'tired', 'tired'], [100, 'cross', 'angry']])});
      P.push({who: 'shopper', p: [0.95, 0, 3.6], act: 'slump', expr: 'tired'});
      break;
    case 'idea':
      P.push({who: 'goldman', p: [0, 0, -0.4], ...seq(lf, [[0, 'think', 'worried'], [95, 'eureka', 'surprised'], [140, 'proud', 'grin']])});
      break;
    case 'path':
      P.push(walker(lf, [[0, -0.4, 2.6], [190, -0.4, -5.5]], {who: 'woman', expr: 'happy', basket: true}));
      P.push(walker(lf, [[25, 0.5, 3.4], [190, 0.5, -3.2]], {who: 'grandma', expr: 'happy', basket: true}));
      if (lf < 120) P.push(walker(lf, [[50, -0.3, 3.6], [190, -0.3, -1.0]], {who: 'kid', expr: 'grin', basket: true}));
      P.push({who: 'goldman', p: [-2.5, 0, 2.7], ...seq(lf, [[0, 'proud', 'proud'], [110, 'present', 'happy']])});
      break;
    case 'theft':
      P.push({who: 'grandma', p: [0.35, 0, -3.2], ...seq(lf, [[0, 'lookSide', 'smirk'], [60, 'wink', 'wink']]), basket: true});
      P.push({who: 'shopper', p: [-0.4, 0, -1.8], ...seq(lf, [[0, 'idle', 'surprised'], [70, 'bounce', 'grin']]), basket: true});
      P.push({who: 'goldman', p: [0, 0, -0.6], ...seq(lf, [[0, 'shrug', 'fake'], [90, 'cheer', 'grin']])});
      break;
    case 'grow':
      P.push({who: 'goldman', p: [0, 0, 7.3], ...seq(lf, [[0, 'present', 'proud'], [50, 'cheer', 'grin'], [110, 'proud', 'proud']]), gaze: 'cam'});
      P.push(walker(lf, [[0, -4.5, 5.6], [150, 4.5, 5.6]], {who: 'woman', expr: 'happy', basket: true, bg: true}));
      P.push(walker(lf, [[10, 4.8, 6.3], [150, -4.0, 6.3]], {who: 'shopper2', expr: 'happy', bg: true}));
      break;
    case 'copy':
      P.push({who: 'man', p: [-2.2, 0, 7.3], ...seq(lf, [[0, 'present', 'smug'], [80, 'point', 'smirk']])});
      P.push({who: 'baker', p: [-0.7, 0, 7.6], ...seq(lf, [[30, 'present', 'happy'], [120, 'wave', 'grin']])});
      P.push({who: 'oldman', p: [0.8, 0, 7.4], ...seq(lf, [[60, 'present', 'smug'], [150, 'proud', 'proud']])});
      P.push({who: 'goldman', p: [2.4, 0, 7.2], ...seq(lf, [[0, 'idle', 'surprised'], [40, 'cross', 'angry'], [140, 'point', 'rage']])});
      break;
    case 'wall':
      P.push({who: 'banker', p: [-0.6, 0, 7.4], ...seq(lf, [[0, 'cross', 'smug'], [60, 'talk', 'smirk']]), talk: true});
      P.push({who: 'shopper2', p: [0.7, 0, 7.5], ...seq(lf, [[0, 'idle', 'smirk'], [50, 'point', 'smug']])});
      break;
    case 'corner':
      P.push({who: 'goldman', p: [-0.7, 0, 7.3], ...seq(lf, [[0, 'flex', 'proud'], [120, 'cheer', 'grin']])});
      P.push({who: 'banker', p: [0.8, 0, 7.5], ...seq(lf, [[0, 'idle', 'smug'], [80, 'shrug', 'worried'], [160, 'slump', 'shock']])});
      break;
    case 'rules':
      P.push({who: 'preacher', p: [-0.9, 0, 7.4], ...seq(lf, [[0, 'talk', 'angry'], [80, 'point', 'smug']]), talk: true});
      P.push({who: 'banker', p: [0.5, 0, 7.6], ...seq(lf, [[0, 'idle', 'worried'], [60, 'cheer', 'smug']])});
      P.push({who: 'goldman', p: [1.9, 0, 7.3], ...seq(lf, [[0, 'idle', 'surprised'], [60, 'shrug', 'shock']])});
      break;
    case 'flood':
      P.push({who: 'goldman', p: [0, 0, 7.3], ...seq(lf, [[0, 'tired', 'worried'], [90, 'slump', 'sad']])});
      P.push({who: 'banker', p: [-1.3, 0, 7.6], ...seq(lf, [[20, 'point', 'smug']])});
      P.push({who: 'cop', p: [1.3, 0, 7.6], act: 'cross', expr: 'angry'});
      break;
    case 'end':
      P.push({who: 'goldman', p: [-0.7, 0, 1.6], ...seq(lf, [[0, 'tired', 'sad'], [90, 'lookSide', 'sad'], [130, 'idle', 'smirk']])});
      if (lf >= 60) P.push(walker(lf, [[60, 0.75, 1.0], [170, 0.75, -1.6]], {who: 'youngwoman', expr: 'happy', basket: true}));
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: [], things: {}, clock: 9 + f / 30 / 60, nStoryCars: K.length};
}
