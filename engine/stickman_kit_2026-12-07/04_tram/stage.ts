// Streetcar stuck in a blizzard. Tram along x at z = TZ, cutaway (cut 1 hides the +z wall) so cameras at +z look inside.
// Inside floor y = 0.38, people stand in the aisle (local z -0.45..0.45), x -3..3. Platforms at x = +-4.1.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {TramP, WeatherP} from '../../engine/kits/streetcar/streetcar';
export {TOTAL, shotAt};
export const TZ = 9.6, FL = 0.38;
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  tram: TramP; weather: WeatherP; snowK: number};
const IN = (x: number, z = 0): V3 => [x, FL, TZ + z];
const inside = {inCar: true, view: 'auto'} as const;
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [];
  let cut: 0 | 1 = 1;
  const man = (x: number, z: number, o: Partial<PersonP>) => P.push({who: 'man', p: IN(x, z), act: 'idle', expr: 'worried', ...inside, ...o} as PersonP);
  const drv = (x: number, z: number, o: Partial<PersonP>) => P.push({who: 'magee', p: IN(x, z), act: 'cross', expr: 'angry', ...inside, ...o} as PersonP);
  const old = (x: number, z: number, o: Partial<PersonP>) => P.push({who: 'oldman', p: IN(x, z), act: 'tired', expr: 'tired', ...inside, ...o} as PersonP);
  const wom = (x: number, z: number, o: Partial<PersonP>) => P.push({who: 'youngwoman', p: IN(x, z), act: 'idle', expr: 'worried', ...inside, ...o} as PersonP);
  switch (s.name) {
    case 'hook': drv(-1.6, 0.2, {act: 'point', expr: 'rage', talk: true}); man(-2.9, -0.3, {act: 'push', expr: 'surprised'}); break;
    case 'intro': cut = lf < 150 ? 0 : 1;
      wom(-0.4, 0.3, {...seq(lf, [[0, 'idle', 'surprised'], [110, 'cross', 'worried']])}); man(-1.2, -0.3, {...seq(lf, [[0, 'lookSide', 'surprised'], [120, 'idle', 'worried']])});
      old(-2.0, 0.3, {}); drv(-2.9, -0.2, {...seq(lf, [[0, 'idle', 'worried'], [100, 'cross', 'angry']])}); break;
    case 'rule1': man(-0.4, 0.0, {...seq(lf, [[0, 'think', 'worried'], [40, 'point', 'neutral']])}); drv(-1.8, -0.3, {act: 'cross', expr: 'smug'}); old(-2.6, 0.3, {}); wom(-3.0, -0.2, {}); break;
    case 'lost': cut = 0;
      P.push({who: 'man', p: [2.0 + Math.min(lf, 150) * 0.035, 0, TZ - 2.3], act: lf < 150 ? 'tiredWalk' : 'lookSide', expr: 'worried', view: 'auto'} as PersonP); break;
    case 'rule2': wom(-0.9, 0.35, {act: 'cross', expr: 'worried'}); man(-1.0, -0.35, {act: 'cross', expr: 'worried'}); old(-1.6, 0.0, {act: 'cross', expr: 'tired'}); drv(-2.7, 0, {act: 'cross', expr: 'neutral'}); break;
    case 'mats': man(-0.6, 0.0, {...seq(lf, [[0, 'present', 'neutral'], [60, 'pull', 'neutral']])}); wom(-1.7, 0.3, {act: 'cross', expr: 'happy'}); old(-2.3, -0.3, {act: 'cross', expr: 'tired'}); break;
    case 'rule3': man(-0.4, -0.3, {...seq(lf, [[0, 'flex', 'grin'], [50, 'cheer', 'happy']])}); wom(-1.4, 0.3, {...seq(lf, [[20, 'bounce', 'happy']])}); old(-2.3, -0.2, {...seq(lf, [[40, 'wave', 'tired']])}); break;
    case 'sleep': old(-1.0, -0.3, {act: 'slump', expr: 'closed'}); wom(-1.0, 0.35, {act: 'slump', expr: 'closed'}); man(-2.3, 0, {act: 'cross', expr: 'tired'}); drv(-3.0, 0.2, {act: 'cross', expr: 'tired'}); break;
    case 'rule4': man(-0.5, -0.2, {...seq(lf, [[0, 'tired', 'tired'], [40, 'think', 'surprised'], [100, 'cross', 'smug']])}); wom(-1.5, 0.3, {act: 'shrug', expr: 'fake'}); break;
    case 'rule5': cut = 0;
      P.push({who: 'man', p: [4.85, 0, TZ + 0.9], act: lf < 60 ? 'pull' : 'wave', expr: 'worried', view: 'auto'} as PersonP); break;
    case 'hour6': old(-1.5, 0.25, {act: 'slump', expr: 'tired'}); man(-0.6, -0.3, {...seq(lf, [[0, 'idle', 'tired'], [40, 'lookSide', 'worried']])}); break;
    case 'fight': old(-1.5, 0.25, {act: 'slump', expr: 'closed'}); man(-0.6, -0.3, {act: 'think', expr: 'worried'}); break;
    case 'signs': old(-1.5, 0.25, {...seq(lf, [[0, 'slump', 'tired'], [90, 'tired', 'closed']])}); man(-0.6, -0.3, {...seq(lf, [[0, 'idle', 'worried'], [80, 'present', 'shock']])}); wom(-2.5, -0.2, {act: 'cross', expr: 'sad'}); break;
    case 'old': old(-1.5, 0.25, {act: 'tired', expr: 'tired', talk: true}); break;
    case 'lights': man(-0.5, -0.2, {...seq(lf, [[0, 'lookSide', 'surprised'], [70, 'point', 'worried']])}); old(-1.6, 0.3, {act: 'slump', expr: 'closed'}); break;
    case 'driver': drv(-1.0, 0, {act: 'cross', expr: 'angry', talk: true}); break;
    case 'end': man(-0.7, -0.3, {...seq(lf, [[0, 'think', 'worried'], [50, 'lookSide', 'sad']])}); old(-1.4, 0.25, {act: 'slump', expr: 'closed'}); drv(-2.6, 0, {act: 'cross', expr: 'angry'}); break;
  }
  autoGaze(P, []);
  const tram: TramP = {p: [0, 0, TZ], ry: 0, cut, snowL: Math.min(1, 0.3 + t / 40), snowR: Math.min(1, 0.2 + t / 40)};
  const weather: WeatherP = {kind: 'snow', amt: Math.min(1, 0.55 + t / 60), c: [0, 0, TZ], skip: [[-4.6, 4.6, TZ - 1.3, TZ + 1.3, 2.7]]};
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 17 + t / 10, nStoryCars: 0, tram, weather, snowK: Math.min(1, 0.6 + t / 50)};
}
