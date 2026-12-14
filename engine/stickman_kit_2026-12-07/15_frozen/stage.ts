// Clarence Birdseye and frozen food. Two places: a frozen lake in Labrador far east of town (x ~160; cameras look east, az ~-90,
// so the town stays behind the camera) and the grocery's front area (camera in the aisle looking at the windows, az ~180).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt, type Key} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {WeatherP} from '../../engine/kits/streetcar/streetcar';
import type {FishP, BoxP} from '../../engine/kits/arctic/arctic';
export {TOTAL, shotAt};
export const AX = 160, HOLE: V3 = [AX + 0.6, 0, 10.0], CB: V3 = [AX + 1.5, 0, 9.3], IN: V3 = [AX + 1.5, 0, 10.75], CT: V3 = [-2.4, 1.05, 1.6];
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  arctic: boolean; weather: WeatherP | null; fish: FishP[]; boxes: BoxP[]; rod: {p: V3; to: V3} | null; plates: number | null; freezer: number;
  cal: {p: V3; ry: number; year: number; prev?: number; flip?: number; s?: number} | null};
const cl = (x: number) => Math.min(1, Math.max(0, x));
const sm = (a: number, b: number, x: number) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const at = (lf: number, keys: Key[]): V3 => { const [x, z] = pathAt(keys, lf); return [x, 0, z]; };
const walker = (lf: number, keys: Key[], o: Partial<PersonP> & {who: PersonP['who']}): PersonP => {
  const moving = lf > keys[0][0] && lf < keys[keys.length - 1][0];
  return {view: 'auto', ...o, act: moving ? 'walk' : (o.act ?? 'idle'), p: at(lf, keys)} as PersonP;
};
const pm = (who: PersonP['who'], p: V3, o: Partial<PersonP>): PersonP => ({who, p, view: 'auto', act: 'idle', expr: 'neutral', ...o} as PersonP);
const snow = (amt = 0.5): WeatherP => ({kind: 'snow', amt, c: [AX, 0, 10], skip: []});
/** fish pulled out of the hole: rises (0..1) then lands on the ice beside it */
const caught = (lf: number, f0: number, frozen: number): FishP => {
  const u = sm(f0, f0 + 25, lf), land = sm(f0 + 25, f0 + 40, lf);
  return {p: [HOLE[0] - 0.1 * land, 0.12 + u * 0.9 * (1 - land), HOLE[2] - 0.75 * land], ry: Math.PI / 2, rz: (1 - land) * 1.3, frozen, flop: lf, s: 1.4};
};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [];
  let arctic = false, W: WeatherP | null = null, F: FishP[] = [], B: BoxP[] = [], rod: Stage['rod'] = null, plates: number | null = null, freezer = 0, cal: Stage['cal'] = null;
  const rodFrom = (o: V3): Stage['rod'] => ({p: [o[0] - 0.25, 0.95, o[2] - 0.15], to: [HOLE[0], 0.05, HOLE[2]]});
  switch (s.name) {
    case 'hook': arctic = true; W = snow(0.5);
      F = [caught(lf, 25, sm(80, 150, lf))];
      P.push(pm('inuk', IN, seq(lf, [[0, 'pull', 'neutral'], [60, 'present', 'happy']])));
      P.push(pm('clarence', CB, seq(lf, [[0, 'idle', 'neutral'], [70, 'lookSide', 'surprised'], [190, 'cheer', 'grin']])));
      if (lf < 50) rod = rodFrom(IN);
      break;
    case 'lab': arctic = true; W = snow(0.6);
      rod = rodFrom(IN);
      P.push(pm('inuk', IN, seq(lf, [[0, 'pull', 'happy'], [100, 'point', 'happy']])));
      P.push(pm('clarence', CB, seq(lf, [[0, 'think', 'neutral'], [110, 'present', 'happy']])));
      break;
    case 'cold': arctic = true; W = snow(0.7);
      F = [{...caught(100, 0, 0), frozen: sm(10, 70, lf), flop: lf}];
      P.push(pm('clarence', CB, seq(lf, [[0, 'lookSide', 'surprised'], [70, 'eureka', 'surprised']])));
      break;
    case 'thaw':
      F = [{p: [CT[0], CT[1] + 0.14, CT[2] - 0.15], ry: Math.PI, frozen: 1 - sm(0, 40, lf), s: 1.6}];
      P.push(pm('clarence', [-1.3, 0, 2.2], seq(lf, [[0, 'present', 'happy'], [55, 'cheer', 'grin']])));
      break;
    case 'mush':
      F = [{p: [CT[0], CT[1] + 0.14, CT[2] - 0.15], ry: Math.PI, xtal: 'mush', s: 1.6}];
      P.push(pm('shopper', [-1.2, 0, 2.3], seq(lf, [[0, 'idle', 'neutral'], [60, 'slump', 'sad'], [130, 'cross', 'angry']])));
      break;
    case 'why':
      F = [{p: [CT[0] - 0.4, CT[1] + 0.14, CT[2] - 0.15], ry: Math.PI, xtal: 'big', frozen: 0.6, s: 1.4 * sm(0, 15, lf) + 0.01},
           {p: [CT[0] + 0.45, CT[1] + 0.14, CT[2] - 0.15], ry: Math.PI, xtal: 'tiny', frozen: 0.6, s: 1.4 * sm(110, 125, lf) + 0.01}];
      P.push(pm('clarence', [-1.0, 0, 2.3], seq(lf, [[0, 'present', 'neutral'], [60, 'point', 'worried'], [130, 'point', 'happy']])));
      break;
    case 'fail':
      cal = {p: [-1.2, 1.75, 3.86], ry: Math.PI, year: 1924, prev: 1922, flip: sm(45, 90, lf), s: 0.6};
      B = [0, 1, 2, 3, 4].map((i) => ({p: [0.8 + (i % 3) * 0.2, (i > 2 ? 0.22 : 0), 2.9], ry: Math.PI, kind: 'plain', s: 1.4} as BoxP));
      P.push(pm('clarence', [0.0, 0, 2.4], seq(lf, [[0, 'present', 'happy'], [80, 'slump', 'sad']])));
      break;
    case 'again':
      plates = sm(55, 85, lf) - sm(130, 150, lf) * 0;
      P.push(pm('clarence', [-0.3, 0, 2.3], seq(lf, [[0, 'pull', 'neutral'], [90, 'eureka', 'happy']])));
      break;
    case 'sold':
      B = [0, 1, 2, 3, 4, 5].map((i) => ({p: [1.2 + (i % 3) * 0.22, (i > 2 ? 0.25 : 0), 2.9], ry: Math.PI, kind: (['peas', 'spinach', 'fish'] as const)[i % 3], s: 1.4} as BoxP));
      P.push(pm('clarence', [-0.4, 0, 2.4], seq(lf, [[0, 'present', 'happy'], [70, 'cheer', 'grin']])));
      P.push(pm('banker', [0.6, 0, 2.5], seq(lf, [[0, 'present', 'smug'], [60, 'proud', 'happy']])));
      break;
    case 'store':
      freezer = sm(0, 25, lf);
      P.push(walker(lf, [[30, -2.6, 1.6], [110, -0.6, 2.0]], {who: 'youngwoman', expr: 'surprised'}));
      P.push(walker(lf, [[60, 2.8, 1.6], [150, 1.6, 1.9]], {who: 'grandma', expr: 'happy'}));
      P.push(pm('shopper', [-1.7, 0, 2.9], seq(lf, [[0, 'idle', 'neutral'], [120, 'point', 'surprised'], [200, 'cheer', 'happy']])));
      if (lf > 150) P[0] = {...P[0], ...seq(lf, [[150, 'present', 'happy']])};
      break;
    case 'today': arctic = true; W = snow(0.4);
      F = [{...caught(100, 0, 1), flop: 0}];
      break;
    case 'end':
      freezer = 1;
      P.push(pm('clarence', [-0.9, 0, 2.2], seq(lf, [[0, 'present', 'smirk'], [40, 'idle', 'happy']])));
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 8 + t / 30, nStoryCars: 0, arctic, weather: W, fish: F, boxes: B, rod, plates, freezer, cal};
}
