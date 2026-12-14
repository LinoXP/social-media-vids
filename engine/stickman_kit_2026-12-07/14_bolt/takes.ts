import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const ST = [R.reach + 1.3, R.tree + 2.6, R.tires + 3.5, R.nowhere + 1.2, R.clear + 1.9, R.end + 1.2];   // = stage STRIKES
export const PROPS: Props = {
  tree: [[3.6, 2.2, 6.6], [1.0, 2.0, 1.0]], car: [[-6.5, 1.0, 9.45], 1.1], wheel: [[-5.18, 0.4, 10.28], 0.34], clock: [[10.6, 3.42, 7.75], 0.42],
  door: [[0, 1.2, 4.4], [0.8, 1.2, 0.3]], far: [[-24, 4.0, 15], [2.0, 4.0, 2.0]], sky: [[0.6, 4.5, 7.0], [1.5, 2.5, 1.0]], street: [[0, 1.5, 10.5], [3, 1.5, 3.0]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'thunder under a blue sky', keys: [
    K(R.hook, 'youngman', 'MS', 10, 4, 40, {settle: [0.05, 0.4]}),
    K(R.hook + 1.9, 'youngman', 'MCU', -10, -6, 38, {move: 'dolly', dur: 0.4})]},
  {name: 'reach', why: 'strikes miles from the storm', keys: [
    K(R.reach, 'prop:far', 'WS', -70, 8, 46, {settle: [0.05, 0.4]}),
    K(R.reach + 2.8, 'youngman', 'MS', 15, 5, 40, {move: 'whip', dur: 0.35})]},
  {name: 'rule1', why: 'when thunder roars, go indoors', keys: [
    K(R.rule1, ['youngman', 'prop:door'], 'FS', 20, 8, 44, {settle: [0.05, 0.4]}),
    K(R.rule1 + 2.6, 'prop:door', 'MS', -15, 6, 42, {move: 'arc', dur: 0.6})]},
  {name: 'tree', why: 'never under a tree', keys: [
    K(R.tree, ['man', 'prop:tree'], 'FS', 10, 6, 46, {settle: [0.05, 0.4]}),
    K(R.tree + 2.2, 'prop:tree', 'FS', 25, 10, 48, {move: 'whip', dur: 0.3}),
    K(R.tree + 4.6, 'man', 'MS', -10, 5, 40, {move: 'whip', dur: 0.35})]},
  {name: 'car', why: 'a hard-topped car', keys: [
    K(R.car, 'prop:car', 'MS', 15, 8, 42, {settle: [0.05, 0.4], push: 1.04})]},
  {name: 'tires', why: 'not the tires: the metal body', keys: [
    K(R.tires, 'prop:wheel', 'CU', 10, 4, 36, {settle: [0.05, 0.4]}),
    K(R.tires + 2.6, 'prop:car', 'FS', 25, 14, 46, {move: 'whip', dur: 0.3}),
    K(R.tires + 5.0, 'prop:car', 'MS', -10, 8, 42, {move: 'arc', dur: 0.6})]},
  {name: 'crouch', why: 'the crouch is out', keys: [
    K(R.crouch, 'youngman', 'MS', 10, 10, 40, {settle: [0.05, 0.4]}),
    K(R.crouch + 2.9, 'youngman', 'MCU', -15, 6, 36, {move: 'dolly', dur: 0.5})]},
  {name: 'nowhere', why: 'no safe place outside', keys: [
    K(R.nowhere, 'prop:street', 'WS', 70, 10, 48, {settle: [0.05, 0.4]}),
    K(R.nowhere + 2.2, ['youngman', 'prop:door'], 'FS', 10, 8, 44, {move: 'whip', dur: 0.35})]},
  {name: 'wait', why: 'wait 30 minutes', keys: [
    K(R.wait, 'youngman', 'MS', 180, 5, 40, {settle: [0.05, 0.4]}),
    K(R.wait + 2.0, 'prop:clock', 'CU', 10, 4, 36, {move: 'whip', dur: 0.35})]},
  {name: 'clear', why: 'bolt from the blue', keys: [
    K(R.clear, 'youngman', 'MS', 15, 5, 40, {settle: [0.05, 0.4]}),
    K(R.clear + 1.6, 'prop:street', 'WS', -82, 8, 46, {move: 'whip', dur: 0.3})]},
  {name: 'number', why: 'about 20 a year', keys: [
    K(R.number, 'prop:street', 'WS', 82, 12, 48, {settle: [0.05, 0.4]}),
    K(R.number + 3.0, 'youngman', 'MS', 180, 5, 40, {move: 'whip', dur: 0.35})]},
  {name: 'friend', why: "relax, it's miles away", keys: [K(R.friend, 'man', 'MCU', 10, 4, 36, {push: 1.06})]},
  {name: 'end', why: 'go in alone or drag him?', keys: [
    K(R.end, ['youngman', 'man'], 'FS', -65, 8, 46, {settle: [0.05, 0.4]}),
    K(R.end + 2.3, 'youngman', 'MCU', -45, 4, 36, {move: 'whip', dur: 0.35})]},
];
export const KICKS: Kick[] = ST.map((t) => ({t, a: 8, z: 0.012}));
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = ST.map((t) => ({t, a: 0.55}));
