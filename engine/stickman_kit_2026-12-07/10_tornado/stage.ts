// Tornado downtown. Street: sidewalk z 4.2..8.3, far side curb 18.15, far parked car at x 2.5 z 16.95. Store: door z=4, aisle x=0, back wall z -14.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt, type Key} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {WeatherP} from '../../engine/kits/streetcar/streetcar';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; weather: WeatherP};
const at = (lf: number, keys: Key[]): V3 => { const [x, z] = pathAt(keys, lf); return [x, 0, z]; };
const walker = (lf: number, keys: Key[], o: Partial<PersonP> & {who: PersonP['who']}): PersonP => {
  const moving = lf > keys[0][0] && lf < keys[keys.length - 1][0];
  return {view: 'auto', ...o, act: moving ? 'walk' : (o.act ?? 'idle'), p: at(lf, keys)} as PersonP;
};
const down = (who: PersonP['who'], x: number, z: number, o: Partial<PersonP> = {}): PersonP =>
  ({who, p: [x, -0.45, z], act: 'cross', expr: 'worried', inCar: true, view: 'auto', ...o} as PersonP);
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [];
  const K: CarP[] = [{p: [-6.75, 0, 9.45], ry: Math.PI / 2, col: '#2f4f6a'}, {p: [6.75, 0, 9.45], ry: Math.PI / 2, col: '#3d6b47'}];
  switch (s.name) {
    case 'hook': P.push({who: 'rancher', p: [0.7, 0, 6.9], act: 'point', expr: 'shock', talk: true}); P.push({who: 'man', p: [-0.6, 0, 7.1], act: 'lookSide', expr: 'surprised'}); break;
    case 'green': P.push({who: 'man', p: [-0.6, 0, 7.1], ...seq(lf, [[0, 'lookSide', 'worried'], [90, 'idle', 'shock']])}); P.push({who: 'rancher', p: [0.7, 0, 6.9], act: 'idle', expr: 'worried'}); break;
    case 'rule1': P.push({who: 'man', p: [-0.2, 0, 7.0], ...seq(lf, [[0, 'think', 'worried'], [100, 'lookSide', 'shock']])}); break;
    case 'siren': P.push({who: 'man', p: [-0.2, 0, 7.0], ...seq(lf, [[0, 'point', 'shock'], [80, 'idle', 'worried']])}); break;
    case 'rule2': P.push(walker(lf, [[0, -0.2, 7.0], [120, 0.0, 3.2]], {who: 'man', expr: 'worried'})); break;
    case 'basement': P.push({who: 'man', p: [0.0, 0, 2.2], act: 'lookSide', expr: 'worried'}); P.push({who: 'baker', p: [-1.3, 0, 0.9], act: 'idle', expr: 'shock'}); break;
    case 'glass': P.push({who: 'man', p: [0.0, 0, 2.6], ...seq(lf, [[0, 'idle', 'shock'], [60, 'point', 'worried']])}); break;
    case 'rule3': P.push(walker(lf, [[0, 0.0, 1.0], [200, 0.0, -11.5]], {who: 'man', expr: 'worried'}));
      P.push(walker(lf, [[20, -0.4, 1.4], [220, -0.4, -10.4]], {who: 'baker', expr: 'shock'})); break;
    case 'rule4': P.push({who: 'baker', p: [-0.4, 0, -11.0], ...seq(lf, [[0, 'point', 'worried'], [90, 'pull', 'worried']])});
      P.push({who: 'man', p: [0.4, 0, -11.8], ...seq(lf, [[40, 'cross', 'angry'], [140, 'shrug', 'smug']])}); break;
    case 'waste': P.push({who: 'man', p: [0.4, 0, -11.8], act: 'point', expr: 'angry'}); P.push({who: 'baker', p: [-0.4, 0, -11.0], act: 'idle', expr: 'worried'}); break;
    case 'rule5': P.push(down('man', 0.4, -11.8)); P.push(down('baker', -0.4, -11.2, {expr: 'shock'})); break;
    case 'him': P.push({who: 'rancher', p: [1.4, 0, 15.85], ...seq(lf, [[0, 'pull', 'worried'], [50, 'push', 'rage']])}); break;
    case 'car': P.push({who: 'rancher', p: [1.4, 0, 15.85], act: 'point', expr: 'rage', talk: true}); break;
    case 'roar': P.push({who: 'man', p: [0.0, 0, 3.2], ...seq(lf, [[0, 'lookSide', 'shock'], [50, 'idle', 'worried']])}); break;
    case 'end': P.push({who: 'man', p: [0.0, 0, 3.2], ...seq(lf, [[0, 'think', 'worried'], [50, 'lookSide', 'sad']])}); break;
  }
  autoGaze(P, []);
  const weather: WeatherP = {kind: 'rain', amt: Math.min(1, 0.25 + t / 30), c: [0, 0, 8], skip: [[-4.4, 4.4, -14.5, 4.0, 4.5]]};
  return {people: P, carts: [], extra: [], cars: K, meters: [], things: {}, clock: 17 + t / 30, nStoryCars: K.length, weather};
}
