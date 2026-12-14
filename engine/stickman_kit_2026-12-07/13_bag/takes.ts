import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
// camera in the aisle looking toward the windows: az ~180 (+-30)
export const PROPS: Props = {
  mach: [[-0.75, 1.0, 2.85], [0.75, 0.6, 0.45]], iron: [[1.15, 1.0, 2.95], [0.75, 0.6, 0.45]], counter: [[-2.4, 1.2, 1.6], [0.8, 0.25, 0.4]],
  draw: [[-0.12, 1.05, 2.2], 0.28], bench: [[2.3, 0.95, 2.6], [0.4, 0.4, 1.0]], wall: [[2.4, 1.55, 3.6], [0.85, 0.85, 0.1]], bag: [[-0.12, 1.1, 2.2], 0.25],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'her machine, then a thief', keys: [
    K(R.hook, ['mary', 'prop:mach'], 'FS', 180, 7, 44, {settle: [0.06, 0.4], push: 1.04}),
    K(R.hook + 2.4, 'prop:mach', 'MS', 200, 12, 40, {move: 'whip', dur: 0.35}),
    K(R.hook + 4.6, 'preacher', 'MCU', 165, 4, 36, {move: 'whip', dur: 0.35})]},
  {name: 'bags', why: 'envelope bags tip over', keys: [
    K(R.bags, 'prop:counter', 'MS', 180, 14, 40, {settle: [0.06, 0.35]}),
    K(R.bags + 3.2, 'shopper', 'MS', 170, 5, 40, {move: 'whip', dur: 0.35})]},
  {name: 'mattie', why: 'Margaret wants a flat bottom', keys: [
    K(R.mattie, 'mary', 'MS', 180, 5, 40, {settle: [0.06, 0.35]}),
    K(R.mattie + 2.8, 'mary', 'MCU', 165, 4, 36, {move: 'dolly', dur: 0.5})]},
  {name: 'machine', why: 'cut, fold, glue', keys: [
    K(R.machine, 'prop:draw', 'CU', 180, 6, 36, {settle: [0.06, 0.35]}),
    K(R.machine + 2.4, ['mary', 'prop:mach'], 'FS', 195, 8, 44, {move: 'whip', dur: 0.35})]},
  {name: 'wood', why: 'wood first, then iron', keys: [
    K(R.wood, 'prop:mach', 'MS', 170, 12, 40, {settle: [0.06, 0.35]}),
    K(R.wood + 2.3, ['mechanic', 'prop:iron'], 'FS', 195, 8, 44, {move: 'whip', dur: 0.35})]},
  {name: 'annan', why: 'Annan comes to look', keys: [
    K(R.annan, ['preacher', 'mechanic'], 'FS', 180, 7, 44, {settle: [0.06, 0.35]}),
    K(R.annan + 2.6, 'preacher', 'MCU', 165, 4, 36, {move: 'whip', dur: 0.35}),
    K(R.annan + 4.2, 'prop:iron', 'MS', 195, 10, 40, {move: 'pan', dur: 0.4})]},
  {name: 'filed', why: 'he claimed it first', keys: [
    K(R.filed, 'mary', 'MS', 180, 5, 40, {settle: [0.06, 0.35]}),
    K(R.filed + 2.2, 'preacher', 'MS', 190, 5, 40, {move: 'whip', dur: 0.35})]},
  {name: 'court', why: 'she takes him to court', keys: [K(R.court, ['mary', 'preacher', 'oldman'], 'FS', 180, 9, 46, {push: 1.05})]},
  {name: 'quote', why: 'a woman could not...', keys: [
    K(R.quote, 'preacher', 'MCU', 175, 4, 36, {settle: [0.05, 0.35], push: 1.06}),
    K(R.quote + 2.2, 'mary', 'MCU', 185, 4, 36, {move: 'whip', dur: 0.3})]},
  {name: 'proof', why: 'drawings, notes, witnesses', keys: [
    K(R.proof, 'mary', 'MS', 180, 5, 40, {settle: [0.06, 0.35]}),
    K(R.proof + 2.3, ['mary', 'mechanic', 'man'], 'FS', 170, 8, 44, {move: 'dolly', dur: 0.5})]},
  {name: 'won', why: 'she wins', keys: [
    K(R.won, 'oldman', 'MS', 250, 14, 40, {settle: [0.05, 0.3]}),
    K(R.won + 1.0, 'mary', 'MS', 180, 5, 40, {move: 'whip', dur: 0.3})]},
  {name: 'today', why: 'still the grocery bag', keys: [
    K(R.today, 'prop:counter', 'MS', 180, 14, 40, {settle: [0.06, 0.35]}),
    K(R.today + 1.8, 'youngwoman', 'MS', 170, 5, 40, {move: 'whip', dur: 0.35})]},
  {name: 'later', why: '27 patents, a woman Edison', keys: [
    K(R.later, 'prop:wall', 'MS', 180, 3, 42, {settle: [0.06, 0.35]}),
    K(R.later + 3.0, 'mary', 'MS', 170, 5, 40, {move: 'whip', dur: 0.35})]},
  {name: 'end', why: 'court or let it go?', keys: [K(R.end, 'mary', 'MCU', 180, 5, 36, {push: 1.06})]},
];
export const KICKS: Kick[] = [{t: R.won + 0.27, a: 10, z: 0.015}, {t: R.quote + 0.1, a: 4, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.won + 0.27, a: 0.3}];
