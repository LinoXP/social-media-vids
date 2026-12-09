import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
// street: az ~0 (camera on the street side); store front area: az 180; aisle/back: az 0 or 180
export const TAKES: Take[] = [
  {name: 'hook', why: 'is that a train', keys: [K(R.hook, 'rancher', 'MS', 10, 4, 40, {push: 1.06})]},
  {name: 'green', why: 'green sky', keys: [
    K(R.green, ['man', 'rancher'], 'FS', 0, 6, 44, {settle: [0.05, 0.4]}),
    K(R.green + 2.6, 'man', 'MS', -15, 4, 40, {move: 'arc', dur: 0.6})]},
  {name: 'rule1', why: 'know the signs', keys: [
    K(R.rule1, 'man', 'MCU', 0, 3, 38, {settle: [0.06, 0.35]}),
    K(R.rule1 + 2.4, 'man', 'WS', 20, -8, 46, {move: 'pullpush', dur: 0.6}),
    K(R.rule1 + 4.6, 'man', 'MS', -10, 4, 40, {move: 'arc', dur: 0.5})]},
  {name: 'siren', why: 'no warning', keys: [
    K(R.siren, 'man', 'MS', 0, 4, 40, {settle: [0.06, 0.35]}),
    K(R.siren + 2.4, 'man', 'FS', 25, 6, 44, {move: 'arc', dur: 0.6})]},
  {name: 'rule2', why: 'get inside', keys: [
    K(R.rule2, 'man', 'FS', 0, 6, 44, {settle: [0.05, 0.4]}),
    K(R.rule2 + 2.6, 'man', 'MS', 0, 5, 40, {move: 'dolly', dur: 0.6})]},
  {name: 'basement', why: 'basement best', keys: [K(R.basement, 'man', 'MS', 180, 4, 40, {push: 1.05})]},
  {name: 'glass', why: 'all glass front', keys: [
    K(R.glass, 'man', 'FS', 180, 7, 44, {settle: [0.05, 0.4]}),
    K(R.glass + 2.0, 'man', 'MS', 175, 4, 40, {move: 'dolly', dur: 0.5})]},
  {name: 'rule3', why: 'to the back', keys: [
    K(R.rule3, 'man', 'FS', 180, 7, 44, {settle: [0.05, 0.4]}),
    K(R.rule3 + 2.6, 'man', 'MS', 0, 6, 40, {move: 'whip', dur: 0.35}),
    K(R.rule3 + 5.2, ['man', 'baker'], 'FS', 0, 8, 44, {move: 'dolly', dur: 0.6})]},
  {name: 'rule4', why: 'window myth', keys: [
    K(R.rule4, 'baker', 'MS', 0, 4, 40, {settle: [0.06, 0.35]}),
    K(R.rule4 + 2.4, 'man', 'MS', 0, 4, 40, {move: 'pan', dur: 0.5}),
    K(R.rule4 + 4.6, ['man', 'baker'], 'MS', 0, 5, 42, {move: 'dolly', dur: 0.5})]},
  {name: 'waste', why: 'wasted time', keys: [K(R.waste, 'man', 'MCU', 0, 3, 38, {push: 1.06})]},
  {name: 'rule5', why: 'cover head and neck', keys: [
    K(R.rule5, ['man', 'baker'], 'MS', 0, 10, 42, {settle: [0.06, 0.35]}),
    K(R.rule5 + 2.6, 'man', 'MCU', 0, 12, 38, {move: 'dolly', dur: 0.5})]},
  {name: 'him', why: 'a man at his car', keys: [
    K(R.him, 'rancher', 'FS', 180, 6, 44, {settle: [0.05, 0.4]}),
    K(R.him + 1.8, 'rancher', 'MS', 170, 4, 40, {move: 'dolly', dur: 0.5})]},
  {name: 'car', why: 'I have to get home', keys: [K(R.car, 'rancher', 'MCU', 180, 3, 38, {push: 1.06})]},
  {name: 'roar', why: 'door still open', keys: [
    K(R.roar, 'man', 'FS', 180, 7, 44, {settle: [0.05, 0.4]}),
    K(R.roar + 1.6, 'man', 'MS', 180, 4, 40, {move: 'dolly', dur: 0.5})]},
  {name: 'end', why: 'run or close', keys: [
    K(R.end, 'man', 'MS', 180, 4, 40, {settle: [0.06, 0.35]}),
    K(R.end + 1.4, 'man', 'MCU', 180, 3, 38, {move: 'dolly', dur: 0.5, push: 1.06})]},
];
// rumble grows near the end
const kicks: Kick[] = [];
for (let t = R.roar; t < R.end + 2.8; t += 0.45) kicks.push({t, a: 4 + (t - R.roar) * 1.2, z: 0.003});
export const KICKS: Kick[] = kicks;
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.siren + 0.2, a: 0.5}, {t: R.rule3 + 0.1, a: 0.4}];
