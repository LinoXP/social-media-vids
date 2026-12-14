import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const AX = 160;
// Labrador: cameras on the west side looking east (az ~ -90, i.e. camera at -x); store: camera in the aisle (az ~180)
export const PROPS: Props = {
  hole: [[AX + 0.5, 0.45, 9.6], 0.6], fishice: [[AX + 0.5, 0.15, 9.25], 0.4], lake: [[AX + 1.2, 1.0, 10.0], [1.2, 1.0, 1.6]],
  counter: [[-2.4, 1.25, 1.45], [0.75, 0.25, 0.35]], bigfish: [[-2.8, 1.25, 1.45], 0.32], tinyfish: [[-1.95, 1.25, 1.45], 0.32],
  cal: [[-1.2, 1.75, 3.86], 0.42], plates: [[1.0, 1.2, 2.7], [0.6, 0.6, 0.35]], press: [[1.0, 1.2, 2.7], 0.45], freezer: [[0.4, 0.8, 2.6], [0.85, 0.5, 0.45]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'a fish freezes on the Arctic ice', keys: [
    K(R.hook, ['inuk', 'clarence'], 'FS', -90, 10, 44, {settle: [0.05, 0.4]}),
    K(R.hook + 1.9, 'prop:hole', 'MS', -70, 20, 40, {move: 'whip', dur: 0.35}),
    K(R.hook + 4.3, 'prop:fishice', 'MCU', -100, 24, 38, {move: 'dolly', dur: 0.5}),
    K(R.hook + 6.1, 'clarence', 'MCU', -100, 4, 36, {move: 'whip', dur: 0.35})]},
  {name: 'lab', why: 'Labrador, ice fishing', keys: [
    K(R.lab, 'prop:lake', 'WS', -75, 14, 46, {settle: [0.05, 0.4]}),
    K(R.lab + 3.4, 'inuk', 'MS', -110, 5, 40, {move: 'whip', dur: 0.35})]},
  {name: 'cold', why: 'froze stiff instantly', keys: [
    K(R.cold, 'prop:fishice', 'MCU', -90, 24, 38, {settle: [0.05, 0.4], push: 1.05}),
    K(R.cold + 2.5, 'clarence', 'MCU', -80, 4, 36, {move: 'whip', dur: 0.35})]},
  {name: 'thaw', why: 'thawed, it tasted fresh', keys: [
    K(R.thaw, 'prop:counter', 'MS', 180, 12, 40, {settle: [0.05, 0.4]}),
    K(R.thaw + 1.6, 'clarence', 'MS', 170, 5, 40, {move: 'whip', dur: 0.35})]},
  {name: 'mush', why: 'store frozen food was mush', keys: [
    K(R.mush, 'prop:counter', 'MS', 185, 14, 40, {settle: [0.05, 0.4]}),
    K(R.mush + 3.0, 'shopper', 'MCU', 170, 4, 36, {move: 'whip', dur: 0.35})]},
  {name: 'why', why: 'big crystals vs tiny', keys: [
    K(R.why, 'clarence', 'MS', 175, 5, 40, {settle: [0.05, 0.4]}),
    K(R.why + 2.2, 'prop:bigfish', 'CU', 180, 14, 36, {move: 'whip', dur: 0.35}),
    K(R.why + 4.6, 'prop:tinyfish', 'CU', 180, 14, 36, {move: 'pan', dur: 0.4})]},
  {name: 'fail', why: 'bankrupt by 1924', keys: [
    K(R.fail, 'clarence', 'MS', 180, 5, 40, {settle: [0.05, 0.4]}),
    K(R.fail + 2.7, 'prop:cal', 'CU', 180, 4, 36, {move: 'whip', dur: 0.35})]},
  {name: 'again', why: 'boxes pressed between cold plates', keys: [
    K(R.again, ['clarence', 'prop:plates'], 'FS', 180, 8, 44, {settle: [0.05, 0.4]}),
    K(R.again + 2.6, 'prop:press', 'MCU', 190, 10, 38, {move: 'dolly', dur: 0.5})]},
  {name: 'sold', why: '$22 million', keys: [
    K(R.sold, ['clarence', 'banker'], 'MS', 180, 5, 40, {settle: [0.05, 0.4]}),
    K(R.sold + 2.6, 'clarence', 'MCU', 170, 4, 36, {move: 'whip', dur: 0.35})]},
  {name: 'store', why: 'Springfield, March 6, 1930', keys: [
    K(R.store, 'prop:freezer', 'MS', 180, 10, 42, {settle: [0.05, 0.4]}),
    K(R.store + 3.2, 'youngwoman', 'MCU', 170, 4, 36, {move: 'whip', dur: 0.35}),
    K(R.store + 6.0, ['youngwoman', 'grandma', 'shopper'], 'FS', 185, 9, 46, {move: 'whip', dur: 0.35})]},
  {name: 'today', why: 'one fish on the ice', keys: [K(R.today, 'prop:fishice', 'MCU', -90, 24, 38, {settle: [0.05, 0.3], move: 'pullpush', dur: 3.5})]},
  {name: 'end', why: 'would you trust it?', keys: [K(R.end, 'clarence', 'MCU', 175, 5, 36, {push: 1.06})]},
];
export const KICKS: Kick[] = [{t: R.fail + 1.5, a: 4, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.hook + 2.7, a: 0.25}, {t: R.store + 0.1, a: 0.3}];
