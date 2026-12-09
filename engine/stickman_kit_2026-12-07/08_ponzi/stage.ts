// Charles Ponzi, Boston 1920. Street set: storefront door x~0 z~4, sidewalk z 4.2..8.3, street beyond.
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
const CROWD: PersonP['who'][] = ['man', 'woman', 'grandma', 'rancher', 'shopper', 'baker', 'mechanic', 'oldman', 'shopper2', 'youngman', 'teacher', 'youngwoman'];
// a pushing crowd at the door
const mob = (lf: number, n: number, P: PersonP[], skip: string[] = []) => {
  let k = 0;
  for (let i = 0; k < n && i < CROWD.length; i++) { if (skip.includes(CROWD[i])) continue;
    const rows = Math.ceil(n / 4), row = Math.floor(k / 4), col = k % 4, x = -1.65 + col * 1.1 + (row % 2) * 0.5, z = 4.75 + (rows - 1 - row) * 0.8;
    P.push({who: CROWD[i], p: [x + Math.sin(lf * 0.3 + k) * 0.03, 0, z], act: k % 3 === 0 ? 'push' : k % 3 === 1 ? 'wave' : 'point', expr: k % 2 ? 'rage' : 'grin', view: 'auto', bg: row > 0} as PersonP); k++; }
};
// a long line along the sidewalk towards the door
const queue = (n: number, P: PersonP[], lf: number) => { for (let i = 0; i < n; i++)
  P.push({who: CROWD[i % CROWD.length], p: [1.0 + i * 0.85, 0, 6.4 + (i % 2) * 0.15], act: i % 4 === 0 ? 'lookSide' : i % 4 === 2 ? 'cross' : 'idle', expr: i % 3 ? 'neutral' : 'happy', view: 'auto', bg: i > 3} as PersonP); };
const sm = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  let T: Things = {};
  const K: CarP[] = [{p: [-11.25, 0, 9.45], ry: Math.PI / 2, col: '#2f4f6a'}, {p: [11.25, 0, 9.45], ry: Math.PI / 2, col: '#6b4f2f'}];
  const pz = 6.9;
  switch (s.name) {
    case 'hook': mob(lf, 8, P); break;
    case 'promise':
      P.push({who: 'banker', p: [-0.3, 0, pz], ...seq(lf, [[0, 'present', 'grin'], [70, 'proud', 'smug']])});
      T = {placards: [{p: [0.3, 2.05, pz + 0.35], text: '50% IN 45 DAYS', tilt: 0.04}]};
      P.push({who: 'youngman', p: [0.85, 0, pz - 0.15], act: 'cheer', expr: 'grin'}); break;
    case 'coupon':
      P.push({who: 'banker', p: [0, 0, pz], ...seq(lf, [[0, 'present', 'smug'], [90, 'point', 'grin']])});
      T = {coins: [{p: [0.45, 1.45, pz + 0.3], n: 1, t: lf / 30}]}; break;
    case 'theory':
      P.push({who: 'banker', p: [0, 0, pz], ...seq(lf, [[0, 'think', 'neutral'], [70, 'eureka', 'grin'], [140, 'present', 'smug']])});
      T = {coins: [{p: [0.0, 2.0, pz + 0.2], n: 3 + Math.floor(sm(70, 140, lf) * 5), t: lf / 30}]}; break;
    case 'agents':
      P.push({who: 'banker', p: [0, 0, pz], ...seq(lf, [[0, 'wave', 'smug'], [60, 'wink', 'wink']])}); break;
    case 'paid':
      P.push({who: 'man', p: [-0.6, 0, pz], ...seq(lf, [[0, 'present', 'surprised'], [40, 'cheer', 'grin']])});
      P.push({who: 'woman', p: [0.6, 0, pz + 0.1], ...seq(lf, [[50, 'point', 'happy'], [100, 'wave', 'grin']])});
      T = {coins: [{p: [-0.6, 1.55, pz + 0.3], n: 6, t: lf / 30}]}; break;
    case 'lines': queue(12, P, lf); break;
    case 'police':
      mob(lf, 6, P); P.push({who: 'cop', p: [2.3, 0, 6.9], act: 'point', expr: 'angry'}); break;
    case 'take': P.push({who: 'woman', p: [0, 0, 6.4], act: 'push', expr: 'rage', talk: true}); mob(lf, 6, P, ['woman']); break;
    case 'millions':
      P.push({who: 'banker', p: [0, 0, pz], ...seq(lf, [[0, 'cheer', 'grin'], [90, 'proud', 'smug']])});
      T = {coins: [{p: [-0.5, 2.1, pz + 0.2], n: 9, t: lf / 30}, {p: [0.5, 1.8, pz + 0.2], n: 7, t: lf / 30 + 1}]}; break;
    case 'post':
      P.push({who: 'paperboy', p: [-0.5, 0, pz], ...seq(lf, [[0, 'present', 'smirk'], [70, 'point', 'smug']])});
      P.push({who: 'banker', p: [1.0, 0, pz - 0.4], ...seq(lf, [[40, 'lookSide', 'worried']])}); break;
    case 'math':
      P.push({who: 'banker', p: [0, 0, pz], ...seq(lf, [[0, 'shrug', 'fake'], [60, 'think', 'worried']])}); break;
    case 'audit':
      P.push({who: 'cop', p: [-0.7, 0, pz], ...seq(lf, [[0, 'present', 'smug']])});
      P.push({who: 'banker', p: [0.7, 0, pz], ...seq(lf, [[20, 'slump', 'shock']])});
      T = {coins: [{p: [-0.7, 1.6, pz + 0.3], n: 2, t: lf / 30}]}; break;
    case 'name':
      P.push({who: 'banker', p: [0, 0, pz], ...seq(lf, [[0, 'idle', 'sad'], [100, 'shrug', 'smirk']])}); break;
    case 'end':
      queue(8, P, lf); P.push({who: 'banker', p: [-0.4, 0, 5.4], act: 'present', expr: 'grin'}); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: [], things: T, clock: 6 + f / 30 / 20, nStoryCars: K.length};
}
