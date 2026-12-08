import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
// interior shots look through the cut-away +z wall (az ~0, camera on the street side)
export const TAKES: Take[] = [
  {name: 'hook', why: 'cold open: the driver blocks the door', keys: [K(R.hook, 'magee', 'MS', 90, 6, 42, {push: 1.06})]},
  {name: 'intro', why: 'the stalled car in the storm, then the four inside', keys: [
    K(R.intro, 'oldman', 'EWS', 35, 14, 46, {settle: [0.05, 0.4], push: 1.03}),
    K(R.intro + 2.6, 'oldman', 'WS', -25, 10, 44, {move: 'arc', dur: 1.0}),
    K(R.intro + 5.1, ['youngwoman', 'man'], 'FS', 90, 6, 44, {move: 'dolly', dur: 0.6})]},
  {name: 'rule1', why: 'stay with the vehicle', keys: [K(R.rule1, 'man', 'MS', 90, 5, 42, {push: 1.06})]},
  {name: 'lost', why: 'a walker vanishes in the snow', keys: [
    K(R.lost, 'man', 'FS', -80, 8, 44, {settle: [0.05, 0.4]}),
    K(R.lost + 3.0, 'man', 'WS', -90, 12, 46, {move: 'pullpush', dur: 0.8})]},
  {name: 'rule2', why: 'huddle', keys: [
    K(R.rule2, ['man', 'youngwoman'], 'MS', 90, 5, 42, {settle: [0.05, 0.4]}),
    K(R.rule2 + 3.2, 'youngwoman', 'MCU', 100, 3, 38, {move: 'arc', dur: 0.6})]},
  {name: 'mats', why: 'anything as insulation', keys: [K(R.mats, 'man', 'MS', 85, 5, 40, {push: 1.06})]},
  {name: 'rule3', why: 'keep moving', keys: [
    K(R.rule3, 'man', 'MS', 90, 5, 40, {settle: [0.05, 0.4]}),
    K(R.rule3 + 2.0, 'man', 'MCU', 75, 3, 38, {move: 'arc', dur: 0.5})]},
  {name: 'sleep', why: 'take turns sleeping', keys: [
    K(R.sleep, ['oldman', 'youngwoman'], 'MS', 90, 6, 42, {settle: [0.05, 0.4]}),
    K(R.sleep + 1.8, 'oldman', 'MCU', 75, 3, 38, {move: 'arc', dur: 0.5})]},
  {name: 'rule4', why: "don't eat the snow", keys: [
    K(R.rule4, 'man', 'MCU', 90, 3, 38, {settle: [0.06, 0.35]}),
    K(R.rule4 + 2.6, ['man', 'youngwoman'], 'MS', 75, 5, 42, {move: 'arc', dur: 0.6})]},
  {name: 'rule5', why: 'something red outside', keys: [
    K(R.rule5, 'man', 'FS', 60, 6, 44, {settle: [0.05, 0.4]}),
    K(R.rule5 + 2.2, 'man', 'MS', 90, 5, 40, {move: 'arc', dur: 0.7})]},
  {name: 'hour6', why: 'he stops shivering', keys: [K(R.hour6, 'oldman', 'MCU', 100, 3, 38, {push: 1.08})]},
  {name: 'fight', why: 'shivering is good', keys: [K(R.fight, 'man', 'MCU', 80, 3, 38, {push: 1.06})]},
  {name: 'signs', why: 'hypothermia signs', keys: [
    K(R.signs, 'oldman', 'CU', 100, 2, 36, {settle: [0.06, 0.35]}),
    K(R.signs + 2.4, ['man', 'oldman'], 'MS', 90, 5, 42, {move: 'dolly', dur: 0.6})]},
  {name: 'old', why: 'he slurs', keys: [K(R.old, 'oldman', 'MCU', 95, 3, 38, {push: 1.06})]},
  {name: 'lights', why: 'the depot lights', keys: [
    K(R.lights, 'man', 'MS', 0, 4, 40, {settle: [0.05, 0.4]}),
    K(R.lights + 2.0, 'man', 'MS', 90, 6, 42, {move: 'dolly', dur: 0.7})]},
  {name: 'driver', why: 'nobody leaves', keys: [K(R.driver, 'magee', 'MCU', 90, 3, 38, {push: 1.08})]},
  {name: 'end', why: 'the choice', keys: [
    K(R.end, ['man', 'oldman'], 'MS', 90, 5, 42, {settle: [0.05, 0.4]}),
    K(R.end + 1.4, 'man', 'MCU', 85, 3, 38, {move: 'dolly', dur: 0.5, push: 1.06})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
