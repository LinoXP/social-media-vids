import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
// aisle (z < -2.25): az 0 (camera towards the front, looking down the aisle) or 180; front area: az 180.
export const TAKES: Take[] = [
  {name: 'hook', why: 'cold open: Jay shouts', keys: [K(R.hook, 'youngman', 'MCU', 0, 4, 38, {push: 1.08})]},
  {name: 'intro', why: 'aisle five, full cart', keys: [
    K(R.intro, 'man', 'MS', 0, 5, 40, {settle: [0.06, 0.35]}),
    K(R.intro + 2.6, 'man', 'MCU', 10, 3, 38, {move: 'dolly', dur: 0.5})]},
  {name: 'rule1', why: "don't run", keys: [K(R.rule1, ['man', 'shopper'], 'MS', 0, 5, 42, {push: 1.05})]},
  {name: 'injury', why: 'running and falling objects', keys: [
    K(R.injury, 'shopper', 'MS', 180, 4, 40, {settle: [0.05, 0.4]}),
    K(R.injury + 2.6, 'man', 'MS', 0, 8, 40, {move: 'arc', dur: 0.6})]},
  {name: 'outside', why: 'danger zone outside', keys: [
    K(R.outside, 'shopper', 'MS', 180, 4, 40, {settle: [0.06, 0.35]}),
    K(R.outside + 2.4, 'shopper', 'FS', 180, 6, 44, {move: 'pullpush', dur: 0.6})]},
  {name: 'jolt', why: 'small jolt, big one', keys: [K(R.jolt, 'man', 'MCU', 0, 3, 38, {push: 1.08})]},
  {name: 'rule2', why: 'drop cover hold on', keys: [
    K(R.rule2, 'man', 'MS', 0, 6, 40, {settle: [0.06, 0.35]}),
    K(R.rule2 + 2.2, 'man', 'MCU', 0, 12, 38, {move: 'dolly', dur: 0.5})]},
  {name: 'rule3', why: 'crawl away from shelves', keys: [
    K(R.rule3, 'man', 'MS', 0, 14, 40, {settle: [0.05, 0.4]}),
    K(R.rule3 + 3.0, 'man', 'MS', 180, 14, 40, {move: 'whip', dur: 0.35})]},
  {name: 'rule4', why: 'next to the cart', keys: [
    K(R.rule4, 'man', 'MS', 180, 12, 42, {settle: [0.06, 0.35]}),
    K(R.rule4 + 2.8, 'man', 'MCU', 170, 10, 38, {move: 'arc', dur: 0.5})]},
  {name: 'rule5', why: 'doorway myth', keys: [K(R.rule5, 'grandma', 'MS', 180, 4, 40, {push: 1.06})]},
  {name: 'crowd', why: 'everyone rushes the door', keys: [
    K(R.crowd, ['shopper', 'shopper2'], 'FS', 180, 7, 44, {settle: [0.05, 0.4]}),
    K(R.crowd + 2.6, 'baker', 'MS', 180, 5, 40, {move: 'arc', dur: 0.5})]},
  {name: 'after', why: 'shaking stops', keys: [
    K(R.after, 'man', 'MS', 180, 10, 42, {settle: [0.06, 0.35]}),
    K(R.after + 3.0, 'man', 'MS', 180, 5, 40, {move: 'dolly', dur: 0.8})]},
  {name: 'quiet', why: 'quiet', keys: [K(R.quiet, ['man', 'youngman'], 'FS', 180, 8, 44, {push: 1.04})]},
  {name: 'rosa', why: 'husband under the shelf', keys: [K(R.rosa, 'youngwoman', 'MCU', 0, 4, 38, {push: 1.06})]},
  {name: 'heavy', why: 'heavy shelf, aftershock', keys: [
    K(R.heavy, ['man', 'youngwoman'], 'MS', 0, 6, 42, {settle: [0.05, 0.4]}),
    K(R.heavy + 1.8, 'man', 'MCU', 10, 4, 38, {move: 'arc', dur: 0.5})]},
  {name: 'jay', why: 'get out', keys: [K(R.jay, 'youngman', 'MCU', 0, 4, 38, {push: 1.06})]},
  {name: 'end', why: 'stay or run', keys: [
    K(R.end, ['man', 'youngwoman'], 'MS', 0, 6, 42, {settle: [0.05, 0.4]}),
    K(R.end + 1.4, 'man', 'MCU', 0, 3, 38, {move: 'dolly', dur: 0.5, push: 1.06})]},
];
// the quake: continuous shaking from "the floor starts to move" until "the shaking stops", one aftershock
const kicks: Kick[] = [];
for (let t = R.intro + 3.4; t < R.after + 2.0; t += 0.33) kicks.push({t, a: 7 + 5 * Math.sin(t * 1.7), z: 0.004});
for (let t = R.heavy + 0.4; t < R.heavy + 1.6; t += 0.3) kicks.push({t, a: 9, z: 0.005});
export const KICKS: Kick[] = kicks;
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
