// Earthquake in a grocery store. Store interior x -4..4, z -14..4 (door z=4), aisle x=0 between shelves at x +-1.3 (z -11.85..-2.25).
// "Dropped" people: slump + sunk 0.45 m (framed MS/MCU so the floor line is never seen); marked inCar so the floor gate skips them.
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
const down = (who: PersonP['who'], x: number, z: number, k: number, o: Partial<PersonP> = {}): PersonP =>
  ({who, p: [x, -0.45 * k, z], act: k > 0.5 ? 'cross' : 'idle', expr: 'worried', inCar: k > 0.01, view: 'auto', ...o} as PersonP);
const sm = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const cart = (x: number, z: number, ry = Math.PI / 2, fill = 0.8): CartP => ({p: [x, 0, z], ry, fill});
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], C: CartP[] = [];
  const shake = (amp: number) => Math.sin(lf * 2.1) * 0.03 * amp;
  switch (s.name) {
    case 'hook':
      P.push({who: 'youngman', p: [0.3, 0, -2.0], act: 'point', expr: 'rage', talk: true}); break;
    case 'intro':
      C.push(cart(0.1 + shake(1), -3.05, -Math.PI / 2)); P.push({who: 'man', p: [0.1, 0, -3.8], ...seq(lf, [[0, 'push', 'happy'], [110, 'lookSide', 'surprised']])}); break;
    case 'rule1':
      P.push({who: 'man', p: [0.2, 0, -3.6], ...seq(lf, [[0, 'lookSide', 'shock'], [40, 'idle', 'worried']])});
      P.push(walker(lf, [[0, -0.3, -5.5], [80, -0.3, -2.8]], {who: 'shopper', expr: 'shock'})); break;
    case 'injury':
      P.push(walker(lf, [[0, -0.2, -2.2], [120, 0.2, 2.6]], {who: 'shopper', expr: 'shock'}));
      P.push({...down('man', 0.4, -3.6, sm(60, 90, lf)), expr: 'worried'}); C.push(cart(1.0, -4.2, -Math.PI / 2)); break;
    case 'outside':
      P.push({who: 'shopper', p: [0.3, 0, 3.2], act: 'idle', expr: 'shock'}); break;
    case 'jolt':
      P.push({who: 'man', p: [0.2, 0, -3.6], act: 'lookSide', expr: 'worried'}); break;
    case 'rule2':
      P.push({...down('man', 0.2, -3.6, sm(10, 40, lf)), expr: 'worried'}); C.push(cart(0.6, -2.85, -Math.PI / 2)); break;
    case 'rule3':
      P.push({...down('man', 0.0, -3.4 + sm(60, 160, lf) * 1.4, 1), expr: 'worried'}); break;
    case 'rule4':
      P.push({...down('man', -0.2, -1.8, 1), expr: 'worried'}); C.push(cart(0.5, -1.8, 0, 0.8)); break;
    case 'rule5':
      P.push({who: 'grandma', p: [0.4, 0, 3.3], act: 'idle', expr: 'shock'}); break;
    case 'crowd':
      P.push(walker(lf, [[0, -1.0, 0.4], [100, -0.6, 3.1]], {who: 'shopper', expr: 'shock'}));
      P.push(walker(lf, [[10, 1.0, 0.0], [110, 0.6, 3.0]], {who: 'shopper2', expr: 'rage'}));
      P.push(walker(lf, [[25, 0.0, -0.8], [130, 0.0, 2.6]], {who: 'baker', expr: 'shock'})); break;
    case 'after':
      P.push({...down('man', -0.2, -1.8, 1 - sm(70, 110, lf)), expr: lf < 90 ? 'worried' : 'tired'}); C.push(cart(0.5, -1.8, 0, 0.8)); break;
    case 'quiet':
      P.push({who: 'man', p: [-0.2, 0, -1.9], act: 'lookSide', expr: 'worried'}); C.push(cart(0.5, -1.8, 0.3, 0.3));
      P.push({who: 'youngman', p: [0.6, 0, -0.6], act: 'tired', expr: 'worried'}); break;
    case 'rosa':
      P.push({who: 'youngwoman', p: [0.2, 0, -5.4], act: 'point', expr: 'shock', talk: true}); break;
    case 'heavy':
      P.push({who: 'man', p: [0.1, 0, -4.0], ...seq(lf, [[0, 'pull', 'worried'], [60, 'push', 'angry']])});
      P.push({who: 'youngwoman', p: [-0.4, 0, -5.4], act: 'pull', expr: 'sad'}); break;
    case 'jay':
      P.push({who: 'youngman', p: [0.3, 0, -2.0], act: 'point', expr: 'angry', talk: true}); break;
    case 'end':
      P.push({who: 'man', p: [0.1, 0, -3.8], ...seq(lf, [[0, 'think', 'worried'], [50, 'lookSide', 'sad']])});
      P.push({who: 'youngwoman', p: [-0.4, 0, -5.4], act: 'slump', expr: 'sad'}); break;
  }
  autoGaze(P, []);
  return {people: P, carts: C, extra: [], cars: [], meters: [], things: {}, clock: 10 + f / 30 / 30, nStoryCars: 0};
}
