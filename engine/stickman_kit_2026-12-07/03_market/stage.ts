// Supermarket survival rules. Store interior x -4..4, z -14..4 (front door z=4, propped open), aisle x=0 between shelves at x +-1.3 (z -11.85..-2.25).
// Street outside: sidewalk z ~5..7.5. "Them" stay outside (z >= 4.8).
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
  return {act: moving ? (o.act ?? 'walk') : 'idle', p: at(lf, keys), view: 'auto', ...o, ...(moving ? {} : {act: o.hold ?? 'idle'})} as PersonP;
};
// the infected: shuffle along the sidewalk, angry
const horde = (lf: number, n: number, near = false): PersonP[] => {
  const W: PersonP['who'][] = ['mechanic', 'cop', 'paperboy', 'oldman', 'baker', 'rancher'];
  const out: PersonP[] = [];
  for (let i = 0; i < n; i++) {
    const x0 = -5.5 + i * 2.1, dir = i % 2 ? -1 : 1, x = near ? -0.9 + i * 0.9 : x0 + dir * ((lf * 0.012 + i * 0.7) % 3), z = near ? 4.9 + (i % 2) * 0.35 : 5.8 + (i % 3) * 0.6;
    out.push({who: W[i % W.length], p: [x, 0, z], act: near ? 'push' : 'tiredWalk', expr: i % 2 ? 'rage' : 'angry', view: 'auto', bg: !near} as PersonP);
  }
  return out;
};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  switch (s.name) {
    case 'hook':
      P.push({who: 'youngman', p: [0.6, 0, 2.2], act: 'point', expr: 'rage', talk: true});
      P.push({who: 'man', p: [-0.3, 0, 3.4], act: 'push', expr: 'surprised'});
      P.push(...horde(lf, 3));
      break;
    case 'intro':
      P.push({who: 'man', p: [-0.6, 0, 2.3], ...seq(lf, [[0, 'idle', 'worried'], [90, 'lookSide', 'worried']])});
      P.push({who: 'youngman', p: [0.7, 0, 2.0], ...seq(lf, [[0, 'cross', 'angry'], [140, 'wave', 'fake']])});
      P.push(...horde(lf, 5));
      break;
    case 'rule1':
      P.push({who: 'man', p: [-0.2, 0, 3.3], ...seq(lf, [[0, 'think', 'worried'], [90, 'push', 'surprised'], [170, 'present', 'happy']])});
      P.push({who: 'youngman', p: [1.9, 0, 2.6], act: 'cross', expr: 'worried'});
      P.push(...horde(lf, 4));
      break;
    case 'bar':
      P.push({who: 'man', p: [-1.5, 0, 2.6], ...seq(lf, [[0, 'cross', 'smug'], [80, 'point', 'smirk']])});
      P.push(...horde(lf, 3, true));
      break;
    case 'carts':
      P.push({who: 'youngman', p: [0.5, 0, 3.4], act: 'push', expr: 'angry', talk: true});
      P.push({who: 'man', p: [-0.8, 0, 2.4], act: 'shrug', expr: 'fake'});
      P.push(...horde(lf, 3, true));
      break;
    case 'rule2':
      P.push({who: 'youngman', p: [0.6, 0, 1.2], ...seq(lf, [[0, 'eureka', 'grin'], [70, 'point', 'smug']])});
      P.push({who: 'man', p: [-0.6, 0, 1.4], ...seq(lf, [[40, 'cross', 'angry'], [100, 'shrug', 'smirk']])});
      break;
    case 'heat':
      P.push({who: 'youngman', p: [0.6, 0, 1.2], ...seq(lf, [[0, 'think', 'surprised'], [110, 'shrug', 'neutral']])});
      P.push({who: 'man', p: [-0.6, 0, 1.4], ...seq(lf, [[0, 'present', 'neutral'], [120, 'point', 'smirk']])});
      break;
    case 'rule3':
      P.push({who: 'man', p: [0.2, 0, -3.6], ...seq(lf, [[0, 'lookSide', 'surprised'], [50, 'present', 'neutral']]), basket: true});
      P.push({who: 'youngman', p: [-0.4, 0, -5.2], act: 'tired', expr: 'worried'});
      break;
    case 'fridge':
      P.push({who: 'man', p: [0.2, 0, -3.6], ...seq(lf, [[0, 'think', 'worried'], [80, 'present', 'neutral']]), basket: true});
      P.push({who: 'youngman', p: [-0.4, 0, -5.2], ...seq(lf, [[0, 'idle', 'worried'], [60, 'slump', 'shock']])});
      break;
    case 'order':
      P.push({who: 'man', p: [0.2, 0, -3.6], ...seq(lf, [[0, 'proud', 'proud'], [70, 'bounce', 'grin']]), basket: true});
      P.push({who: 'youngman', p: [-0.4, 0, -5.2], ...seq(lf, [[0, 'cheer', 'grin']])});
      break;
    case 'rule4':
      P.push(walker(lf, [[0, 0, -9.5], [80, 0, -12.6]], {who: 'man', expr: 'worried'}));
      break;
    case 'cold':
      P.push({who: 'man', p: [0, 0, -12.6], ...seq(lf, [[0, 'tired', 'worried'], [50, 'cross', 'tired']]), sweat: false});
      break;
    case 'knock':
      P.push({who: 'youngwoman', p: [-0.3, 0, 4.85], ...seq(lf, [[0, 'push', 'worried'], [70, 'wave', 'sad']])});
      P.push({who: 'kid', p: [0.35, 0, 4.95], act: 'idle', expr: 'sad'});
      break;
    case 'rosa':
      P.push({who: 'youngwoman', p: [-0.3, 0, 4.85], act: 'talk', expr: 'sad', talk: true});
      P.push({who: 'kid', p: [0.35, 0, 4.95], act: 'idle', expr: 'worried'});
      break;
    case 'jay':
      P.push({who: 'youngman', p: [1.2, 0, 1.8], act: 'cross', expr: 'angry', talk: true});
      P.push({who: 'man', p: [-1.2, 0, 2.0], act: 'idle', expr: 'worried'});
      break;
    case 'end':
      P.push({who: 'man', p: [-0.5, 0, 2.3], ...seq(lf, [[0, 'think', 'worried'], [60, 'lookSide', 'sad']])});
      P.push({who: 'youngwoman', p: [0.5, 0, 4.95], act: 'idle', expr: 'sad'});
      P.push({who: 'kid', p: [1.1, 0, 5.05], act: 'idle', expr: 'worried'});
      P.push({who: 'youngman', p: [1.9, 0, 2.4], act: 'cross', expr: 'angry'});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 21 + f / 30 / 60, nStoryCars: 0};
}
