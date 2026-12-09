// Sylvan Goldman's shopping cart, 1937. Store interior x -4..4, z -14..4 (door z=4), aisle x=0 between shelves at x +-1.3 (z -11.85..-2.25).
// Cart: local -x is the handle. ry = PI/2 -> handle towards +z (pushed towards -z); ry = -PI/2 -> pushed towards +z.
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
  return {view: 'auto', ...o, act: moving ? (o.act === 'push' ? 'push' : 'walk') : (o.act === 'push' ? 'idle' : (o.act ?? 'idle')), p: at(lf, keys)} as PersonP;
};
// a shopper pushing a cart along the aisle (towards -z); the cart rolls 0.75 m ahead
const pusher = (lf: number, keys: Key[], who: PersonP['who'], expr: PersonP['expr'], P: PersonP[], C: CartP[], fill = 0.5) => {
  const p = at(lf, keys), d = Math.sign(keys[keys.length - 1][2] - keys[0][2]) || 1; P.push(walker(lf, keys, {who, expr, act: 'push'}));
  C.push({p: [p[0], 0, p[2] + 0.75 * d], ry: d > 0 ? -Math.PI / 2 : Math.PI / 2, fill, spin: -lf * 0.25});
};
// the cart parked right in front of someone (camera side when the camera looks from -z)
const front = (x: number, z: number, o: Partial<CartP> = {}): CartP => ({p: [x, 0, z - 0.8], ry: Math.PI / 2, wood: 1, fill: 0, ...o});
const sm = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], C: CartP[] = [];
  let T: Things = {};
  switch (s.name) {
    case 'hook':
      P.push({who: 'goldman', p: [-0.4, 0, 1.6], ...seq(lf, [[0, 'present', 'proud'], [90, 'shrug', 'sad']])});
      C.push(front(-0.4, 1.6));
      P.push(walker(lf, [[30, 1.6, 3.4], [170, 1.0, 0.4]], {who: 'woman', expr: 'smirk', basket: true}));
      break;
    case 'goldman':
      P.push({who: 'goldman', p: [0, 0, 1.4], ...seq(lf, [[0, 'proud', 'proud'], [110, 'think', 'neutral']])});
      C.push(front(0, 1.4, {fill: 0.4}));
      break;
    case 'heavy':
      P.push({who: 'woman', p: [0.0, 0, -3.4], ...seq(lf, [[0, 'tired', 'tired'], [80, 'slump', 'sad'], [150, 'tiredWalk', 'tired']]), basket: true});
      break;
    case 'clerks':
      P.push(walker(lf, [[0, -0.3, -1.2], [70, -0.3, -2.9]], {who: 'youngman', expr: 'happy', act: 'present'}));
      P.push({who: 'woman', p: [0.35, 0, -3.8], ...seq(lf, [[0, 'tired', 'tired'], [80, 'present', 'happy']]), basket: lf < 90});
      break;
    case 'chair':
      P.push({who: 'goldman', p: [-0.6, 0, 1.4], ...seq(lf, [[0, 'think', 'worried'], [60, 'eureka', 'surprised'], [110, 'point', 'grin']])});
      C.push({...front(-0.6, 1.4), wood: 1, wheels: sm(70, 100, lf), b1: sm(30, 55, lf) > 0 ? sm(100, 125, lf) : 0, b2: sm(115, 140, lf), fill: 0});
      break;
    case 'build':
      P.push({who: 'mechanic', p: [-0.9, 0, 1.6], ...seq(lf, [[0, 'push', 'happy'], [90, 'proud', 'proud']])});
      P.push({who: 'goldman', p: [0.9, 0, 1.5], ...seq(lf, [[60, 'present', 'grin'], [160, 'cheer', 'grin']])});
      C.push(front(0, 1.6, {fill: 0.2}));
      break;
    case 'past':
      C.push({p: [0.0, 0, 2.2], ry: -0.2, wood: 1, fill: 0});
      P.push(walker(lf, [[0, -1.2, 3.5], [60, -0.8, 0.3]], {who: 'grandma', expr: 'smug', basket: true}));
      P.push(walker(lf, [[0, 1.4, 3.6], [60, 1.0, 0.2]], {who: 'shopper', expr: 'neutral', basket: true}));
      break;
    case 'why':
      P.push({who: 'woman', p: [-0.6, 0, 1.6], ...seq(lf, [[0, 'cross', 'angry'], [70, 'point', 'smug']]), basket: true});
      P.push({who: 'man', p: [0.7, 0, 1.6], ...seq(lf, [[60, 'flex', 'smug'], [120, 'cross', 'smirk']]), basket: true});
      C.push({p: [0.0, 0, 2.6], ry: -0.2, wood: 1, fill: 0});
      break;
    case 'refuse':
      P.push({who: 'man', p: [0.4, 0, 1.6], act: 'cross', expr: 'smug', talk: true, basket: true});
      break;
    case 'models':
      pusher(lf, [[0, -0.45, -7.5], [170, -0.45, -3.6]], 'youngwoman', 'happy', P, C, 0.6);
      pusher(lf, [[0, 0.45, -9.0], [170, 0.45, -5.2]], 'youngman', 'grin', P, C, 0.4);
      break;
    case 'greeter':
      P.push({who: 'teacher', p: [0.6, 0, 2.6], ...seq(lf, [[0, 'wave', 'happy'], [50, 'present', 'happy']])});
      C.push({p: [-0.2, 0, 2.7], ry: 0.3, wood: 1, fill: 0});
      P.push(walker(lf, [[0, -0.9, 3.6], [50, -0.7, 2.9]], {who: 'grandma', expr: 'surprised'}));
      break;
    case 'worked':
      pusher(lf, [[0, -0.4, -7.0], [110, -0.4, -4.2]], 'grandma', 'happy', P, C, 0.7);
      pusher(lf, [[0, 0.5, -8.6], [110, 0.5, -5.8]], 'shopper', 'grin', P, C, 0.9);
      break;
    case 'rich':
      P.push({who: 'goldman', p: [0, 0, 1.4], ...seq(lf, [[0, 'cheer', 'grin'], [80, 'proud', 'smug']])});
      T = {coins: [{p: [0, 2.1, 1.4], n: 7, t: lf / 30}]};
      C.push(front(0, 1.4, {fill: 0.9}));
      break;
    case 'end':
      P.push({who: 'goldman', p: [-0.4, 0, 1.6], ...seq(lf, [[0, 'present', 'smirk'], [80, 'shrug', 'grin']])});
      C.push(front(-0.4, 1.6, {fill: 0.3}));
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: C, extra: [], cars: [], meters: [], things: T, clock: 10 + f / 30 / 30, nStoryCars: 0};
}
