// Mary Anderson and the windshield wiper (1902). Streetcar along x at z = TZ, front (driver) at local -x, cutaway hides the +z wall.
// Inside: floor y 0.38, aisle local z -0.45..0.45. Street: sidewalk z 4.2..8.3 in front of the store.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt, type Key} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {TramP, WeatherP, WiperP, PaperP} from '../../engine/kits/streetcar/streetcar';
export {TOTAL, shotAt};
export const TZ = 9.6, FL = 0.38;
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  tram: TramP | null; weather: WeatherP | null; snowK: number; glass: WiperP[]; papers: PaperP[]; cal: {p: V3; ry: number; year: number; prev?: number; flip?: number; s?: number} | null};
const IN = (x: number, z = 0): V3 => [x, FL, TZ + z];
const inside = {inCar: true, view: 'auto'} as const;
const sm = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [];
  let tram: TramP | null = {p: [0, 0, TZ], ry: 0, cut: 1, snowL: 0.6, snowR: 0.6};
  let weather: WeatherP | null = {kind: 'snow', amt: 0.8, c: [0, 0, TZ], skip: [[-4.6, 4.6, TZ - 1.3, TZ + 1.3, 2.7]]};
  let snowK = 0.8, K: CarP[] = [], G: WiperP[] = [], Q: PaperP[] = [], cal: Stage['cal'] = null;
  const mary = (x: number, z: number, o: Partial<PersonP>) => P.push({who: 'woman', p: IN(x, z), act: 'idle', expr: 'neutral', ...inside, ...o} as PersonP);
  const drv = (o: Partial<PersonP>) => P.push({who: 'magee', p: IN(-3.2, 0.35), act: 'pull', expr: 'angry', ...inside, ...o} as PersonP);
  // in the car the camera looks along -x (paper faces +x, held beside her); on the street it looks along -z (paper faces +z)
const hold = (kind: PaperP['kind'], at: V3, k = 1, sweep?: number, street = false): PaperP => street
  ? {kind, p: [at[0] + 0.42, at[1] + 1.05, at[2] + 0.3], ry: 0, s: 0.34, k, sweep}
  : {kind, p: [at[0] + 0.3, at[1] + 1.0, at[2] + 0.42], ry: Math.PI / 2, s: 0.34, k, sweep};
  switch (s.name) {
    case 'hook': tram.cut = 0; drv({act: 'pull', expr: 'angry'}); break;
    case 'mary': mary(0.4, -0.4, {...seq(lf, [[0, 'lookSide', 'neutral'], [90, 'idle', 'worried']])}); drv({act: 'tired', expr: 'tired'}); break;
    case 'driver': drv({...seq(lf, [[0, 'pull', 'angry'], [70, 'wave', 'rage'], [130, 'pull', 'tired']])}); mary(2.6, -0.45, {act: 'think', expr: 'worried'}); break;
    case 'cant': drv({act: 'point', expr: 'rage', talk: true}); break;
    case 'sketch': mary(0.0, -0.4, {act: 'think', expr: 'neutral'}); Q.push(hold('sketch', IN(0.0, -0.4), sm(10, 40, lf), 0)); break;
    case 'how': mary(0.0, -0.4, {...seq(lf, [[0, 'present', 'happy'], [100, 'eureka', 'grin']])}); Q.push(hold('sketch', IN(0.0, -0.4), 1, (Math.sin(lf * 0.12) + 1) / 2)); break;
    case 'seat': drv({act: 'cheer', expr: 'grin'}); mary(0.0, -0.4, {act: 'proud', expr: 'proud'}); break;
    case 'patent': tram = null; weather = null; snowK = 0;
      P.push({who: 'woman', p: [0, 0, 7.0], ...seq(lf, [[0, 'present', 'proud'], [70, 'cheer', 'grin']]), view: 'auto'} as PersonP);
      Q.push(hold('patent', [0, 0, 7.0], sm(5, 30, lf), undefined, true)); break;
    case 'sell': tram = null; weather = null; snowK = 0;
      P.push({who: 'woman', p: [0, 0, 7.0], ...seq(lf, [[0, 'present', 'worried'], [60, 'slump', 'sad']]), view: 'auto'} as PersonP);
      Q.push(hold('letter', [0, 0, 7.0], sm(5, 30, lf), undefined, true)); break;
    case 'laugh': tram = null; weather = null; snowK = 0;
      P.push({who: 'man', p: [-0.8, 0, 7.0], ...seq(lf, [[0, 'point', 'grin'], [80, 'shrug', 'smug']]), view: 'auto'} as PersonP);
      P.push({who: 'rancher', p: [0.8, 0, 7.1], ...seq(lf, [[20, 'cross', 'smirk'], [100, 'point', 'grin']]), view: 'auto'} as PersonP);
      P.push({who: 'woman', p: [0, 0, 5.8], act: 'cross', expr: 'angry', view: 'auto', bg: true} as PersonP); break;
    case 'nocent': tram = null; weather = null; snowK = 0;
      P.push({who: 'woman', p: [0, 0, 7.0], ...seq(lf, [[0, 'tired', 'sad'], [70, 'slump', 'sad']]), view: 'auto'} as PersonP);
      cal = {p: [-1.2, 1.7, 4.1], ry: 0, year: 1920, prev: 1903, flip: sm(10, 70, lf), s: 0.7}; break;
    case 'cars': tram = null; snowK = 0; weather = {kind: 'rain', amt: 0.7, c: [0, 0, 9], skip: []};
      K = [{p: [1.0, 0, 9.45], ry: Math.PI / 2, col: '#2f4f6a'}, {p: [6.5, 0, 9.45], ry: Math.PI / 2, col: '#a8443a'}];
      G = [{c: K[0], a: (Math.sin(lf * 0.25) + 1) / 2, wiper: true, wet: 1}, {c: K[1], a: (Math.sin(lf * 0.25 + 1) + 1) / 2, wiper: true, wet: 1}];
      cal = {p: [-1.2, 1.7, 4.1], ry: 0, year: 1913, prev: 1903, flip: sm(0, 50, lf), s: 0.7};
      P.push({who: 'woman', p: [-2.0, 0, 7.6], act: 'lookSide', expr: 'surprised', view: 'auto'} as PersonP); break;
    case 'today': tram = null; snowK = 0; weather = {kind: 'rain', amt: 0.9, c: [0, 0, 9], skip: []};
      K = [{p: [1.0, 0, 9.45], ry: Math.PI / 2, col: '#3d6b47'}];
      G = [{c: K[0], a: (Math.sin(lf * 0.3) + 1) / 2, wiper: true, wet: 1}];
      P.push({who: 'woman', p: [-2.0, 0, 7.6], act: 'proud', expr: 'smirk', view: 'auto'} as PersonP); break;
    case 'end': mary(0.0, -0.4, {...seq(lf, [[0, 'present', 'smirk'], [40, 'idle', 'happy']])}); Q.push(hold('sketch', IN(0.0, -0.4), 1, (Math.sin(lf * 0.12) + 1) / 2)); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: [], things: {}, clock: 8 + t / 30, nStoryCars: K.length, tram, weather, snowK, glass: G, papers: Q, cal};
}
