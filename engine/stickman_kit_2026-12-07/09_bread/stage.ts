// Sliced bread, 1928, and the 1943 ban. Store interior; counter at x -3.2..-1.6, z 1.25..1.95; aisle x=0 (z < -2.25), door z=4.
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
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  let T: Things = {};
  switch (s.name) {
    case 'hook':
      P.push({who: 'preacher', p: [-0.5, 0, 1.5], ...seq(lf, [[0, 'point', 'angry'], [90, 'cross', 'smug']])});
      P.push({who: 'woman', p: [0.7, 0, 1.7], ...seq(lf, [[20, 'idle', 'shock'], [90, 'point', 'rage']]), basket: true}); break;
    case 'otto': P.push({who: 'mechanic', p: [0, 0, 1.4], ...seq(lf, [[0, 'present', 'happy'], [100, 'point', 'grin']])}); break;
    case 'sold':
      P.push({who: 'mechanic', p: [0, 0, 1.4], ...seq(lf, [[0, 'proud', 'proud'], [70, 'cheer', 'grin']])});
      T = {coins: [{p: [0, 2.0, 1.5], n: 6, t: lf / 30}]}; break;
    case 'laugh':
      P.push({who: 'youngman', p: [-0.7, 0, 1.5], ...seq(lf, [[0, 'shrug', 'smirk'], [60, 'point', 'grin']])});
      P.push({who: 'rancher', p: [0.7, 0, 1.6], ...seq(lf, [[20, 'cross', 'smug'], [90, 'shrug', 'grin']])}); break;
    case 'fire': P.push({who: 'mechanic', p: [0, 0, 1.4], ...seq(lf, [[0, 'idle', 'shock'], [50, 'slump', 'sad']])}); break;
    case 'again': P.push({who: 'mechanic', p: [0, 0, 1.4], ...seq(lf, [[0, 'tired', 'tired'], [60, 'think', 'neutral'], [110, 'eureka', 'grin']])}); break;
    case 'bench':
      P.push({who: 'mechanic', p: [-0.6, 0, 1.5], ...seq(lf, [[0, 'present', 'worried'], [100, 'cheer', 'happy']])});
      P.push({who: 'oldman', p: [0.7, 0, 1.5], ...seq(lf, [[40, 'wave', 'happy'], [120, 'proud', 'grin']])}); break;
    case 'first':
      P.push({who: 'oldman', p: [-1.3, 0, 0.9], ...seq(lf, [[0, 'present', 'proud'], [90, 'cheer', 'grin']])});
      P.push(walker(lf, [[0, 0.6, 3.4], [80, -0.3, 2.4]], {who: 'woman', expr: 'happy', basket: true})); break;
    case 'ad': P.push({who: 'paperboy', p: [0.2, 0, 1.6], ...seq(lf, [[0, 'present', 'grin'], [80, 'wave', 'smug']])}); break;
    case 'customer': P.push({who: 'woman', p: [0, 0, 1.6], act: 'cheer', expr: 'grin', talk: true, basket: true}); break;
    case 'wonder':
      P.push(walker(lf, [[0, -0.4, -7.0], [120, -0.4, -3.4]], {who: 'grandma', expr: 'happy', basket: true}));
      P.push(walker(lf, [[0, 0.45, -8.4], [120, 0.45, -5.0]], {who: 'shopper', expr: 'grin', basket: true})); break;
    case 'ban':
      P.push({who: 'preacher', p: [0, 0, 1.4], ...seq(lf, [[0, 'present', 'smug'], [90, 'point', 'angry'], [170, 'cross', 'smug']])}); break;
    case 'furious':
      P.push({who: 'woman', p: [-0.8, 0, 1.6], act: 'point', expr: 'rage', basket: true});
      P.push({who: 'man', p: [0.1, 0, 1.4], act: 'cross', expr: 'angry'});
      P.push({who: 'grandma', p: [0.9, 0, 1.7], act: 'point', expr: 'rage'}); break;
    case 'end': P.push({who: 'mechanic', p: [0, 0, 1.4], ...seq(lf, [[0, 'present', 'smirk'], [60, 'shrug', 'grin']])}); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: T, clock: 8 + f / 30 / 30, nStoryCars: 0};
}
