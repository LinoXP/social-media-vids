import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
// inside the store: subjects near the front (z 1..3.5) are shot from inside (az ~180, camera looks out through the glass);
// subjects in the aisle (z < -2.25) are shot along the aisle (az 0 or 180) so the camera never sits inside a shelf.
export const TAKES: Take[] = [
  {name: 'hook', why: 'cold open: Jay shouts', keys: [K(R.hook, 'youngman', 'MCU', 180, 4, 38, {push: 1.08})]},
  {name: 'intro', why: 'stuck inside, them outside', keys: [
    K(R.intro, ['man', 'youngman'], 'FS', 180, 8, 44, {settle: [0.05, 0.4], push: 1.04}),
    K(R.intro + 2.4, 'man', 'MS', 190, 5, 40, {move: 'arc', dur: 0.6}),
    K(R.intro + 4.9, 'youngman', 'MS', 170, 4, 40, {move: 'arc', dur: 0.6, push: 1.05})]},
  {name: 'rule1', why: 'the door opens from inside', keys: [
    K(R.rule1, 'man', 'MCU', 180, 4, 38, {settle: [0.06, 0.35]}),
    K(R.rule1 + 2.6, 'man', 'FS', 185, 8, 44, {move: 'dolly', dur: 0.6}),
    K(R.rule1 + 5.2, 'man', 'MS', 175, 4, 40, {move: 'arc', dur: 0.5, push: 1.06})]},
  {name: 'bar', why: 'they push from outside', keys: [
    K(R.bar, ['man', 'cop'], 'FS', 180, 6, 44, {settle: [0.05, 0.4]}),
    K(R.bar + 2.6, 'cop', 'MCU', 180, 3, 38, {move: 'dolly', dur: 0.5, push: 1.08})]},
  {name: 'carts', why: 'Jay blocks the door anyway', keys: [K(R.carts, 'youngman', 'MS', 190, 5, 40, {push: 1.06})]},
  {name: 'rule2', why: 'no sprinkler trick', keys: [
    K(R.rule2, 'youngman', 'MS', 180, 4, 40, {settle: [0.06, 0.35]}),
    K(R.rule2 + 2.4, ['man', 'youngman'], 'MS', 180, 6, 42, {move: 'pullpush', dur: 0.6})]},
  {name: 'heat', why: 'one head at a time', keys: [
    K(R.heat, 'man', 'MCU', 185, 3, 38, {settle: [0.06, 0.35]}),
    K(R.heat + 2.2, 'youngman', 'MCU', 175, 3, 38, {move: 'arc', dur: 0.5}),
    K(R.heat + 4.4, ['man', 'youngman'], 'FS', 180, 10, 46, {move: 'dolly', dur: 0.7})]},
  {name: 'rule3', why: 'power out, aisle', keys: [
    K(R.rule3, 'man', 'MS', 0, 5, 40, {settle: [0.05, 0.4], push: 1.05})]},
  {name: 'fridge', why: 'four hours vs forty-eight', keys: [
    K(R.fridge, 'man', 'MCU', 0, 3, 38, {settle: [0.06, 0.35]}),
    K(R.fridge + 2.3, ['man', 'youngman'], 'MS', 0, 6, 42, {move: 'dolly', dur: 0.6})]},
  {name: 'order', why: 'milk first, cans later', keys: [
    K(R.order, 'man', 'MS', 0, 4, 40, {settle: [0.06, 0.35]}),
    K(R.order + 2.0, 'youngman', 'MS', 0, 5, 40, {move: 'dolly', dur: 0.5, push: 1.06})]},
  {name: 'rule4', why: 'the back door = walk-in', keys: [
    K(R.rule4, 'man', 'FS', 0, 8, 44, {settle: [0.05, 0.4]}),
    K(R.rule4 + 2.8, 'man', 'MS', 0, 4, 40, {move: 'dolly', dur: 0.8, push: 1.06})]},
  {name: 'cold', why: 'zero degrees', keys: [
    K(R.cold, 'man', 'MCU', 0, 3, 38, {settle: [0.06, 0.35], push: 1.08})]},
  {name: 'knock', why: 'mother and son at the glass', keys: [
    K(R.knock, ['youngwoman', 'kid'], 'FS', 180, 6, 44, {settle: [0.05, 0.4]}),
    K(R.knock + 2.0, ['youngwoman', 'kid'], 'MS', 180, 4, 40, {move: 'dolly', dur: 0.6, push: 1.06})]},
  {name: 'rosa', why: 'she begs', keys: [K(R.rosa, 'youngwoman', 'MCU', 180, 3, 38, {push: 1.06})]},
  {name: 'jay', why: 'Jay counts', keys: [K(R.jay, 'youngman', 'MCU', 175, 3, 38, {push: 1.06})]},
  {name: 'end', why: 'one push', keys: [
    K(R.end, ['man', 'youngwoman'], 'FS', 180, 6, 44, {settle: [0.05, 0.4]}),
    K(R.end + 1.6, 'man', 'MCU', 180, 3, 38, {move: 'dolly', dur: 0.6, push: 1.06})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
