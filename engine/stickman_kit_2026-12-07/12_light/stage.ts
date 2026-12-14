// The first electric traffic light (Cleveland 1914). Street set: storefronts z~4, sidewalk z 4.2..8.3, lane +x at z 11.7, lane -x at z 14.0.
// The crossing is at x ~0: stop line for +x traffic at x -2.2 (car centre -4.4). Signal on the curb corner (-1.8, 8.3); police booth on the sidewalk.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt, type Key} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {TramP} from '../../engine/kits/streetcar/streetcar';
import type {SignalP, MorganP, BoothP} from '../../engine/kits/signals/signals';
export {TOTAL, shotAt};
export const LZ = 11.7, LZ2 = 14.4, TZ2 = 17.2, SX = -1.8, SZ = 8.3, BX = -3.8, BZ = 6.4, STOPX = -4.4;
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  signals: SignalP[]; morgan: MorganP | null; booth: BoothP | null; tram: TramP | null; kicks: number};
const cl = (x: number) => Math.min(1, Math.max(0, x));
const sm = (a: number, b: number, x: number) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const at = (lf: number, keys: Key[]): V3 => { const [x, z] = pathAt(keys, lf); return [x, 0, z]; };
const walker = (lf: number, keys: Key[], o: Partial<PersonP> & {who: PersonP['who']}): PersonP => {
  const moving = lf > keys[0][0] && lf < keys[keys.length - 1][0];
  return {view: 'auto', ...o, act: moving ? 'walk' : (o.act ?? 'idle'), p: at(lf, keys)} as PersonP;
};
/** car driving along x between x0 (frame f0) and x1 (frame f1); ease-out when it stops (brake = sharper stop) */
const drive = (lf: number, x0: number, x1: number, f0: number, f1: number, z: number, col: string, o: {ease?: 'in' | 'out' | 'lin'; driver?: string} = {}): CarP => {
  const u = cl((lf - f0) / (f1 - f0)), e = o.ease === 'out' ? 1 - (1 - u) * (1 - u) : o.ease === 'in' ? u * u : u;
  const x = x0 + (x1 - x0) * e, dir = x1 >= x0 ? 1 : -1;
  return {p: [x, 0, z], ry: dir > 0 ? 0 : Math.PI, col, spin: -(x - x0) * dir / 0.36, driver: o.driver ?? '#3a3448'};
};
const COLS = ['#2f4f6a', '#a8443a', '#3d6b47', '#6b4f2f', '#44446a', '#8a7a3a'];
const parked = (xs: number[] = []): CarP[] => xs.map((x, i) => ({p: [x, 0, 9.45] as V3, ry: Math.PI / 2, col: COLS[(i + 3) % COLS.length]}));
const post = (o: Partial<SignalP> = {}): SignalP => ({p: [SX, 0, SZ], kind: 'post', ry: 0, ...o});
const tower = (o: Partial<SignalP> = {}): SignalP => ({p: [SX, 0, SZ], kind: 'tower', ry: 0, ...o});
/** red/green flips: phase 0 = red front */
const rg = (red: boolean): Partial<SignalP> => red ? {red: 1, grn: 0, red2: 0, grn2: 1} : {red: 0, grn: 1, red2: 1, grn2: 0};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = f / 30, P: PersonP[] = [];
  let K: CarP[] = parked(), S: SignalP[] = [], mg: MorganP | null = null, booth: BoothP | null = null, tram: TramP | null = null, kicks = 0;
  const T: Things = {};
  switch (s.name) {
    case 'hook':
      S = [post({...rg(lf > 40), k: 1})];
      K.push(drive(lf, -18, STOPX, 0, 170, LZ, COLS[0], {ease: 'out'}));
      K.push(drive(lf, 16, -16, 0, 212, LZ2, COLS[1]));
      P.push(walker(lf, [[0, 2.5, 6.9], [200, -1.0, 6.9]], {who: 'youngwoman', expr: 'happy', dir: -1}));
      P.push({who: 'man', p: [-0.6, 0, 7.6], ...seq(lf, [[0, 'idle', 'neutral'], [60, 'point', 'surprised']]), view: 'auto'} as PersonP);
      break;
    case 'chaos':
      K.push(drive(lf, -16, 14, 0, 200, 11.5, COLS[0]));
      tram = {p: [16 - lf * 0.12, 0, 14.7], ry: 0, cut: 0, spin: lf * 0.4};
      T.horse = {p: [-5 + lf * 0.025, 0, 10.4], dir: 1, bob: lf * 0.3};
      P.push({who: 'cop', p: [0.6, 0, 12.95], ...seq(lf, [[0, 'wave', 'angry'], [120, 'point', 'rage']]), view: 'auto'} as PersonP);
      P.push(walker(lf, [[0, -2.0, 7.2], [220, 3.5, 7.0]], {who: 'shopper2', expr: 'worried'}));
      break;
    case 'cop':
      P.push({who: 'cop', p: [0.6, 0, 12.95], act: 'wave', expr: 'rage', talk: true, view: 'auto'} as PersonP);
      K.push(drive(lf, -8, 4, 0, 41, 11.5, COLS[2]));
      break;
    case 'ignore':
      P.push({who: 'cop', p: [0.6, 0, 12.95], ...seq(lf, [[0, 'shrug', 'angry'], [30, 'slump', 'tired']]), view: 'auto'} as PersonP);
      K.push(drive(lf, -10, 10, 0, 63, 11.5, COLS[3]));
      break;
    case 'hoge':
      P.push({who: 'hoge', p: [-0.5, 0, 6.8], ...seq(lf, [[0, 'think', 'neutral'], [60, 'eureka', 'surprised'], [110, 'present', 'happy'], [165, 'point', 'grin']]), view: 'auto'} as PersonP);
      S = [post({p: [0.75, 0, 6.9], k: sm(80, 100, lf), ...rg(Math.floor(lf / 22) % 2 === 0)})];
      break;
    case 'corner':
      S = [post(rg(lf < 105))];
      K.push(lf < 105 ? {...drive(lf, -14, STOPX, 0, 60, LZ, COLS[0], {ease: 'out'})} : drive(lf, STOPX, 14, 105, 198, LZ, COLS[0], {ease: 'in'}));
      K.push(drive(lf, -22, STOPX - 5.2, 20, 95, LZ, COLS[5], {ease: 'out'}));
      if (lf > 110) K[K.length - 1] = drive(lf, STOPX - 5.2, 5, 115, 198, LZ, COLS[5], {ease: 'in'});
      P.push({who: 'hoge', p: [-0.2, 0, 7.0], ...seq(lf, [[0, 'proud', 'proud'], [110, 'cheer', 'grin']]), view: 'auto'} as PersonP);
      P.push(walker(lf, [[0, 3.0, 6.6], [190, 0.5, 6.6]], {who: 'grandma', expr: 'happy', dir: -1}));
      break;
    case 'booth': {
      const lv = lf < 55 ? 0 : lf < 120 ? sm(55, 65, lf) : 1 - sm(120, 130, lf);
      booth = {p: [BX, 0, BZ], ry: 0, lever: lv};
      S = [post(rg(lv < 0.5))];
      P.push({who: 'cop', p: [BX - 0.12, 0, BZ - 0.05], act: 'pull', expr: 'neutral', view: 'front'} as PersonP);
      K.push(lv > 0.5 ? drive(lf, STOPX, 10, 62, 160, LZ, COLS[2], {ease: 'in'}) : drive(lf, -12, STOPX, 0, 50, LZ, COLS[2], {ease: 'out'}));
      break; }
    case 'safe':
      S = [post({...rg(true)})];
      booth = {p: [BX, 0, BZ], ry: 0, lever: 0};
      K.push({...drive(0, STOPX, STOPX, 0, 1, LZ, COLS[0])});
      break;
    case 'problem': {
      const red = lf > 48;
      S = [post(rg(red))];
      booth = {p: [BX, 0, BZ], ry: 0, lever: red ? 0 : 1};
      // car comes in fast on green, the light flips, it slams the brakes and stops past the line
      const xs = -20, xb = -6.5, fb = 52, xe = -2.6, fe = 74;
      const x = lf < fb ? xs + (xb - xs) * (lf / fb) : xb + (xe - xb) * (1 - Math.pow(1 - cl((lf - fb) / (fe - fb)), 2));
      K.push({p: [x, 0, LZ], ry: 0, col: COLS[1], spin: -(x - xs) / 0.36, driver: '#3a3448'});
      kicks = lf > fe - 3 && lf < fe + 10 ? 1 : 0;
      P.push({who: 'woman', p: [0.4, 0, 7.8], ...seq(lf, [[0, 'idle', 'neutral'], [66, 'lookSide', 'surprised'], [100, 'cross', 'angry']]), view: 'auto'} as PersonP);
      P.push({who: 'cop', p: [BX - 0.12, 0, BZ - 0.05], ...seq(lf, [[0, 'pull', 'neutral'], [80, 'shrug', 'worried']]), view: 'front'} as PersonP);
      break; }
    case 'potts': {
      const yel = lf > 140, grn = lf <= 140;
      S = [tower({red: 0, yel: yel ? 1 : 0, grn: grn ? 1 : 0, red2: 1})];
      P.push({who: 'cop', p: [-0.4, 0, 7.1], ...seq(lf, [[0, 'present', 'proud'], [140, 'point', 'grin']]), view: 'auto'} as PersonP);
      K.push(yel ? drive(lf, -8.5, STOPX - 0.4, 140, 154, LZ, COLS[4], {ease: 'out'}) : drive(lf, -16, -8.5, 60, 140, LZ, COLS[4]));
      break; }
    case 'morgan': {
      const turn = sm(55, 85, lf), half = sm(175, 200, lf);
      mg = {p: [SX, 0, SZ], ry: 0, turn: half > 0 ? 1 : turn, half};
      P.push({who: 'garrett', p: [0.2, 0, 7.0], ...seq(lf, [[0, 'present', 'proud'], [100, 'point', 'happy'], [180, 'present', 'grin'], [250, 'proud', 'proud']]), view: 'auto'} as PersonP);
      // traffic: before the third position cars move; after it both lanes stop and people cross
      if (lf < 180) { K.push(drive(lf, -16, 12, 60, 180, LZ, COLS[0])); K.push(drive(lf, 16, -12, 80, 180, LZ2, COLS[1])); }
      else { K.push(drive(lf, -14, STOPX, 180, 235, LZ, COLS[2], {ease: 'out'})); K.push(drive(lf, 16, 4.4, 185, 240, LZ2, COLS[3], {ease: 'out'})); }
      if (lf > 215) { P.push(walker(lf, [[215, 0.6, 8.0], [317, 0.6, 15.6]], {who: 'kid', expr: 'happy'})); P.push(walker(lf, [[225, -0.4, 8.1], [317, -0.4, 14.4]], {who: 'shopper', expr: 'happy'})); }
      break; }
    case 'ge':
      mg = {p: [SX, 0, SZ], ry: 0, turn: 1, half: 0};
      P.push({who: 'garrett', p: [0.2, 0, 7.0], ...seq(lf, [[0, 'cheer', 'grin'], [55, 'proud', 'proud']]), view: 'auto'} as PersonP);
      P.push({who: 'banker', p: [1.4, 0, 7.1], ...seq(lf, [[0, 'present', 'smug'], [50, 'cheer', 'happy']]), view: 'auto'} as PersonP);
      break;
    case 'today': {
      const ph = (o: number) => { const c = ((lf + o) % 120) / 120; return c < 0.45 ? {grn: 1, red2: 1} : c < 0.6 ? {yel: 1, red2: 1} : {red: 1, grn2: 1}; };
      S = [tower({p: [-10.5, 0, SZ], ...ph(0)}), tower({p: [SX, 0, SZ], ...ph(40)}), tower({p: [8.5, 0, SZ], ...ph(80)})];
      K.push(drive(lf, -20, 16, 0, 158, LZ, COLS[0])); K.push(drive(lf, -30, 6, 0, 158, LZ, COLS[3]));
      K.push(drive(lf, 18, -18, 0, 158, LZ2, COLS[1])); K.push(drive(lf, 30, -4, 0, 158, LZ2, COLS[5]));
      P.push(walker(lf, [[0, -3.5, 6.8], [158, 1.5, 6.8]], {who: 'youngman', expr: 'happy'}));
      P.push({who: 'garrett', p: [2.6, 0, 7.2], act: 'proud', expr: 'proud', view: 'auto'} as PersonP);
      break; }
    case 'end': {
      const yel = lf > 46 && lf < 100;
      S = [tower(yel ? {yel: 1, red2: 1} : lf >= 100 ? {red: 1, grn2: 1} : {grn: 1, red2: 1})];
      K.push(drive(lf, -18, STOPX - 1.2, 0, 112, LZ, COLS[1], {ease: 'out'}));
      P.push({who: 'youngman', p: [-0.4, 0, 7.4], ...seq(lf, [[0, 'idle', 'neutral'], [46, 'shrug', 'smirk']]), view: 'auto'} as PersonP);
      break; }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: [], things: T, clock: 8 + t / 30, nStoryCars: K.length, signals: S, morgan: mg, booth, tram, kicks};
}
