import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
// near the front (z 1..3.5): shoot from inside (az ~180). In the aisle (z < -2.25): along the aisle (az 0 / 180).
export const TAKES: Take[] = [
  {name: 'hook', why: 'the cart nobody wanted', keys: [
    K(R.hook, 'goldman', 'FS', 180, 7, 44, {settle: [0.06, 0.4], push: 1.05}),
    K(R.hook + 2.8, ['goldman', 'woman'], 'FS', 185, 7, 44, {move: 'dolly', dur: 0.6})]},
  {name: 'goldman', why: 'meet Goldman', keys: [
    K(R.goldman, 'goldman', 'FS', 180, 7, 44, {settle: [0.06, 0.35]}),
    K(R.goldman + 3.0, 'goldman', 'MCU', 175, 3, 38, {move: 'dolly', dur: 0.6, push: 1.05})]},
  {name: 'heavy', why: 'heavy basket', keys: [
    K(R.heavy, 'woman', 'MS', 0, 5, 40, {settle: [0.06, 0.35]}),
    K(R.heavy + 2.6, 'woman', 'MCU', 0, 3, 38, {move: 'dolly', dur: 0.6}),
    K(R.heavy + 4.6, 'woman', 'FS', 0, 7, 44, {move: 'pullpush', dur: 0.5})]},
  {name: 'clerks', why: 'clerks swap baskets', keys: [
    K(R.clerks, ['youngman', 'woman'], 'FS', 0, 7, 44, {settle: [0.05, 0.4]}),
    K(R.clerks + 2.8, 'woman', 'MS', 0, 4, 40, {move: 'dolly', dur: 0.6, push: 1.05})]},
  {name: 'chair', why: 'folding chair becomes a cart', keys: [
    K(R.chair, 'goldman', 'MCU', 180, 3, 38, {settle: [0.06, 0.35]}),
    K(R.chair + 2.0, ['goldman'], 'FS', 180, 9, 44, {move: 'dolly', dur: 0.6})]},
  {name: 'build', why: 'Fred Young builds it', keys: [
    K(R.build, 'mechanic', 'MS', 180, 5, 40, {settle: [0.06, 0.35]}),
    K(R.build + 2.6, ['mechanic', 'goldman'], 'FS', 180, 8, 44, {move: 'dolly', dur: 0.6}),
    K(R.build + 5.4, 'goldman', 'MS', 175, 4, 40, {move: 'arc', dur: 0.5, push: 1.05})]},
  {name: 'past', why: 'walked right past', keys: [K(R.past, ['grandma', 'shopper'], 'FS', 180, 7, 44, {push: 1.04})]},
  {name: 'why', why: 'strollers and pride', keys: [
    K(R.why, 'woman', 'MS', 180, 4, 40, {settle: [0.06, 0.35]}),
    K(R.why + 2.6, 'man', 'MS', 180, 4, 40, {move: 'pan', dur: 0.5})]},
  {name: 'refuse', why: 'I can carry my own', keys: [K(R.refuse, 'man', 'MCU', 180, 3, 38, {push: 1.06})]},
  {name: 'models', why: 'hired models push carts', keys: [
    K(R.models, ['youngwoman', 'youngman'], 'FS', 0, 7, 44, {settle: [0.05, 0.4]}),
    K(R.models + 2.6, 'youngwoman', 'MS', 0, 5, 40, {move: 'dolly', dur: 0.6})]},
  {name: 'greeter', why: 'greeter at the door', keys: [
    K(R.greeter, 'teacher', 'MS', 180, 4, 40, {settle: [0.06, 0.35]}),
    K(R.greeter + 2.0, ['teacher', 'grandma'], 'FS', 185, 7, 44, {move: 'dolly', dur: 0.6})]},
  {name: 'worked', why: 'everyone pushes', keys: [
    K(R.worked, ['grandma', 'shopper'], 'FS', 0, 7, 44, {settle: [0.05, 0.4]}),
    K(R.worked + 2.0, 'grandma', 'MS', 0, 5, 40, {move: 'dolly', dur: 0.6})]},
  {name: 'rich', why: 'royalty, multimillionaire', keys: [
    K(R.rich, 'goldman', 'FS', 180, 7, 44, {settle: [0.06, 0.35]}),
    K(R.rich + 2.6, 'goldman', 'MCU', 175, 3, 38, {move: 'dolly', dur: 0.5, push: 1.06})]},
  {name: 'end', why: 'would you have pushed it', keys: [
    K(R.end, ['goldman'], 'FS', 180, 7, 44, {settle: [0.05, 0.4]}),
    K(R.end + 2.0, 'goldman', 'MCU', 180, 3, 38, {move: 'dolly', dur: 0.6, push: 1.06})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
