// Margaret Knight and the paper bag machine (1868-1871). Everything plays in the grocery's front area (z 1..3.5); the camera stands
// in the aisle and looks toward the windows (az ~180), so things that face the camera are turned to -z.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt, type Key} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {BagP, MachineP, SheetP} from '../../engine/kits/bags/bags';
export {TOTAL, shotAt};
export const MG: V3 = [0.3, 0, 2.5], MX: V3 = [-0.75, 0, 2.85], IX: V3 = [1.15, 0, 2.95], CT: V3 = [-2.4, 1.05, 1.6];
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  bags: BagP[]; machines: MachineP[]; sheets: SheetP[]; bench: {p: V3; ry: number; hit: number} | null; wall: number};
const cl = (x: number) => Math.min(1, Math.max(0, x));
const sm = (a: number, b: number, x: number) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const at = (lf: number, keys: Key[]): V3 => { const [x, z] = pathAt(keys, lf); return [x, 0, z]; };
const walker = (lf: number, keys: Key[], o: Partial<PersonP> & {who: PersonP['who']}): PersonP => {
  const moving = lf > keys[0][0] && lf < keys[keys.length - 1][0];
  return {view: 'auto', ...o, act: moving ? 'walk' : (o.act ?? 'idle'), p: at(lf, keys)} as PersonP;
};
/** a sheet held up beside someone, facing the camera in the aisle (-z) */
const hold = (kind: SheetP['kind'], who: V3, k = 1, side = 1): SheetP => ({kind, p: [who[0] - 0.42 * side, 1.05, who[2] - 0.3], ry: Math.PI, s: kind === 'news' ? 0.4 : 0.34, k});
const pm = (who: PersonP['who'], p: V3, o: Partial<PersonP>): PersonP => ({who, p, view: 'auto', act: 'idle', expr: 'neutral', ...o} as PersonP);
const envRow = (tip: (i: number) => number, k = 1): BagP[] => [-0.6, -0.2, 0.2, 0.6].map((x, i) => ({p: [CT[0] + x, CT[1], CT[2] - 0.25] as V3, ry: Math.PI, kind: 'env', tip: tip(i), k, s: 1.4}));

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [];
  let B: BagP[] = [], Mc: MachineP[] = [], S: SheetP[] = [], bench: Stage['bench'] = null, wall = 0;
  switch (s.name) {
    case 'hook':
      Mc = [{p: MX, ry: Math.PI, mat: 'iron', run: lf}];
      P.push(pm('mary', MG, seq(lf, [[0, 'present', 'proud'], [90, 'proud', 'happy'], [140, 'lookSide', 'worried']])));
      P.push(walker(lf, [[125, 3.2, 3.1], [200, 1.6, 2.9]], {who: 'preacher', expr: 'smirk', act: 'cross'}));
      break;
    case 'bags':
      B = envRow((i) => sm(60 + i * 18, 80 + i * 18, lf));
      P.push(pm('shopper', [-1.2, 0, 2.3], seq(lf, [[0, 'idle', 'neutral'], [70, 'shrug', 'surprised'], [130, 'cross', 'angry']])));
      break;
    case 'mattie':
      B = envRow(() => 1);
      P.push(pm('mary', MG, seq(lf, [[0, 'think', 'worried'], [95, 'eureka', 'surprised'], [125, 'present', 'happy']])));
      B.push({p: [MG[0] - 0.42, 0.95, MG[2] - 0.3], ry: Math.PI, kind: 'flat', k: sm(110, 130, lf)});
      break;
    case 'machine':
      P.push(pm('mary', MG, seq(lf, [[0, 'present', 'happy'], [80, 'point', 'grin']])));
      S = [hold('drawing', MG, sm(0, 15, lf))];
      Mc = [{p: MX, ry: Math.PI, mat: 'wood', k: sm(75, 100, lf), run: Math.max(0, lf - 100)}];
      break;
    case 'wood':
      Mc = [{p: MX, ry: Math.PI, mat: 'wood', run: lf * 0.5}, {p: IX, ry: Math.PI, mat: 'iron', k: sm(70, 100, lf)}];
      P.push(pm('mary', [-0.1, 0, 2.3], seq(lf, [[0, 'present', 'proud'], [80, 'point', 'happy']])));
      P.push(pm('mechanic', [2.2, 0, 2.6], seq(lf, [[0, 'idle', 'neutral'], [70, 'push', 'happy']])));
      break;
    case 'annan':
      Mc = [{p: IX, ry: Math.PI, mat: 'iron', run: 0}];
      P.push(pm('mechanic', [2.2, 0, 2.6], seq(lf, [[0, 'push', 'happy'], [60, 'present', 'happy']])));
      P.push(walker(lf, [[0, -1.6, 2.2], [70, 0.0, 2.2]], {who: 'preacher', expr: 'smirk', act: 'lookSide'}));
      if (lf > 70) P[P.length - 1] = {...P[P.length - 1], ...seq(lf, [[70, 'lookSide', 'smirk'], [120, 'think', 'smug']])};
      break;
    case 'filed':
      P.push(pm('mary', [-0.9, 0, 2.3], seq(lf, [[0, 'lookSide', 'surprised'], [50, 'cross', 'angry']])));
      P.push(pm('preacher', [0.9, 0, 2.4], seq(lf, [[0, 'proud', 'smug'], [60, 'present', 'smirk']])));
      S = [hold('drawing', [0.9, 0, 2.4], sm(45, 65, lf), -1)];
      break;
    case 'court': case 'quote': case 'proof': case 'won': {
      bench = {p: [2.3, 0, 2.6], ry: -Math.PI / 2, hit: 0};
      P.push(pm('oldman', [2.85, 0, 2.6], {act: 'idle', expr: 'neutral'}));
      const mary = [-0.9, 0, 2.4] as V3, ann = [0.55, 0, 2.7] as V3;
      if (s.name === 'court') { P.push(pm('mary', mary, seq(lf, [[0, 'cross', 'angry'], [40, 'point', 'angry']]))); P.push(pm('preacher', ann, {act: 'cross', expr: 'smug'})); }
      if (s.name === 'quote') { P.push(pm('mary', mary, {act: 'cross', expr: 'angry'})); P.push(pm('preacher', ann, {act: 'point', expr: 'smug', talk: true})); }
      if (s.name === 'proof') {
        P.push(pm('mary', mary, seq(lf, [[0, 'present', 'proud'], [70, 'point', 'happy']])));
        S = [hold('drawing', mary, sm(0, 12, lf)), hold('notes', mary, sm(30, 45, lf), -1)];
        P.push(walker(lf, [[60, -3.0, 2.9], [120, -1.9, 2.9]], {who: 'mechanic', expr: 'happy', act: 'present'}));
        P.push(walker(lf, [[75, -3.2, 2.2], [130, -2.2, 2.2]], {who: 'man', expr: 'happy', act: 'present'}));
        P.push(pm('preacher', ann, seq(lf, [[0, 'cross', 'smug'], [90, 'lookSide', 'worried']])));
      }
      if (s.name === 'won') {
        bench.hit = sm(0, 8, lf) - sm(8, 14, lf) > 0 ? sm(0, 8, lf) * (1 - sm(8, 14, lf)) : 0;
        P.push(pm('mary', mary, seq(lf, [[0, 'cheer', 'grin'], [55, 'proud', 'proud']])));
        S = [hold('patent', mary, sm(20, 40, lf))];
        P.push(pm('preacher', ann, {act: 'slump', expr: 'sad'}));
      }
      break; }
    case 'today':
      B = [-0.55, 0.0, 0.55].map((x, i) => ({p: [CT[0] + x, CT[1], CT[2] - 0.2] as V3, ry: Math.PI, kind: 'flat', full: true, s: 1.3, k: sm(i * 10, i * 10 + 15, lf)}));
      P.push(pm('youngwoman', [-0.8, 0, 2.3], seq(lf, [[0, 'present', 'happy'], [60, 'cheer', 'grin']])));
      break;
    case 'later':
      wall = 1 + lf * 0.32;
      P.push(pm('mary', [1.0, 0, 2.6], seq(lf, [[0, 'proud', 'proud'], [95, 'present', 'grin']])));
      S = [hold('news', [1.0, 0, 2.6], sm(95, 112, lf))];
      break;
    case 'end':
      B = [{p: [MG[0] - 0.42, 0.95, MG[2] - 0.3], ry: Math.PI, kind: 'flat', full: true}];
      P.push(pm('mary', MG, seq(lf, [[0, 'present', 'smirk'], [40, 'idle', 'happy']])));
      P.push(pm('preacher', [2.0, 0, 3.1], {act: 'cross', expr: 'angry', bg: true} as Partial<PersonP>));
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 8 + t / 30, nStoryCars: 0, bags: B, machines: Mc, sheets: S, bench, wall};
}
