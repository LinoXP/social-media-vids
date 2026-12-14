import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {car: [[1.0, 1.1, 9.45], 1.4]};
// inside the streetcar: camera at the back (+x) looking forward along the aisle (az 90); outside front: az -90; street: az ~0
export const TAKES: Take[] = [
  {name: 'hook', why: 'driver fights the snow', keys: [
    K(R.hook, 'magee', 'WS', -60, 10, 46, {settle: [0.05, 0.4], push: 1.03}),
    K(R.hook + 3.0, 'magee', 'MS', 90, 6, 40, {move: 'whip', dur: 0.35}),
    K(R.hook + 5.4, 'magee', 'MCU', 80, 4, 38, {move: 'arc', dur: 0.5})]},
  {name: 'mary', why: 'Mary rides along', keys: [
    K(R.mary, 'woman', 'MS', 90, 5, 40, {settle: [0.06, 0.35]}),
    K(R.mary + 3.0, ['woman', 'magee'], 'FS', 70, 7, 44, {move: 'dolly', dur: 0.6})]},
  {name: 'driver', why: 'wiping by hand', keys: [
    K(R.driver, 'magee', 'MS', 90, 5, 40, {settle: [0.06, 0.35]}),
    K(R.driver + 2.8, 'magee', 'MCU', 100, 3, 38, {move: 'dolly', dur: 0.4}),
    K(R.driver + 4.6, 'woman', 'MS', 85, 4, 40, {move: 'whip', dur: 0.35})]},
  {name: 'cant', why: "can't see", keys: [K(R.cant, 'magee', 'MCU', 90, 3, 38, {push: 1.08})]},
  {name: 'sketch', why: 'she sketches', keys: [K(R.sketch, 'woman', 'MCU', 90, 6, 38, {push: 1.06})]},
  {name: 'how', why: 'lever and blade', keys: [
    K(R.how, 'woman', 'MCU', 90, 8, 36, {settle: [0.06, 0.35]}),
    K(R.how + 2.6, 'woman', 'MS', 80, 5, 40, {move: 'arc', dur: 0.5}),
    K(R.how + 4.8, 'woman', 'CU', 95, 10, 34, {move: 'dolly', dur: 0.5})]},
  {name: 'seat', why: 'never leave the seat', keys: [K(R.seat, ['woman', 'magee'], 'FS', 70, 7, 44, {push: 1.04})]},
  {name: 'patent', why: 'patent granted', keys: [
    K(R.patent, 'woman', 'MS', 0, 4, 40, {settle: [0.06, 0.35]}),
    K(R.patent + 2.2, 'woman', 'MCU', 10, 4, 36, {move: 'dolly', dur: 0.5})]},
  {name: 'sell', why: 'turned down', keys: [
    K(R.sell, 'woman', 'MS', 0, 4, 40, {settle: [0.06, 0.35]}),
    K(R.sell + 1.8, 'woman', 'MCU', -10, 4, 36, {move: 'dolly', dur: 0.5})]},
  {name: 'laugh', why: 'they laughed', keys: [
    K(R.laugh, ['man', 'rancher'], 'MS', 0, 5, 42, {settle: [0.05, 0.4]}),
    K(R.laugh + 2.8, 'man', 'MCU', 15, 3, 38, {move: 'arc', dur: 0.5}),
    K(R.laugh + 4.6, 'rancher', 'MCU', -15, 3, 38, {move: 'pan', dur: 0.5})]},
  {name: 'nocent', why: 'never made a cent', keys: [
    K(R.nocent, 'woman', 'MS', 0, 4, 40, {settle: [0.06, 0.35]}),
    K(R.nocent + 2.0, 'woman', 'FS', 10, 8, 44, {move: 'pullpush', dur: 0.5})]},
  {name: 'cars', why: 'cars with wipers', keys: [
    K(R.cars, 'prop:car', 'MS', -8, 8, 42, {settle: [0.05, 0.4]}),
    K(R.cars + 3.0, 'prop:car', 'MCU', -60, 6, 38, {move: 'arc', dur: 0.6})]},
  {name: 'today', why: 'every car today', keys: [
    K(R.today, 'prop:car', 'MS', -25, 6, 40, {settle: [0.05, 0.4], push: 1.05})]},
  {name: 'end', why: 'would you have bought it', keys: [K(R.end, 'woman', 'MCU', 90, 6, 38, {push: 1.06})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
