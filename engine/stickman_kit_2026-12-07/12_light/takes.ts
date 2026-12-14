import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const SX = -1.8, SZ = 8.3, LZ = 11.7, BX = -3.8, BZ = 6.4, STOPX = -4.4;
export const PROPS: Props = {
  sig: [[SX, 1.9, SZ], [0.45, 1.1, 0.45]], head: [[SX, 2.92, SZ], 0.38], thead: [[SX, 3.41, SZ], 0.45], tower: [[SX, 2.2, SZ], [0.5, 1.4, 0.5]],
  stopcar: [[STOPX, 0.9, LZ], [2.3, 0.9, 1.0]], cross: [[-1.6, 1.0, 10.4], [4.5, 1.2, 3.0]], street: [[0, 1.2, 11.0], [7.5, 1.4, 4.0]],
  booth: [[BX, 0.85, BZ], [0.55, 0.85, 0.45]], lever: [[BX + 0.17, 0.85, BZ + 0.35], 0.16], mhead: [[SX, 2.6, SZ], [1.0, 0.45, 1.0]], mpole: [[SX, 1.7, SZ], [1.0, 1.2, 1.0]],
  hsig: [[0.75, 2.0, 6.9], [0.4, 1.1, 0.4]], copst: [[0.6, 1.0, 12.95], [0.6, 1.0, 0.6]],
};
// street: camera on the +z side looks back at the storefronts (az 0); |az| ~60-80 looks along the street
export const TAKES: Take[] = [
  {name: 'hook', why: 'the first light on one corner', keys: [
    K(R.hook, 'prop:cross', 'FS', -72, 12, 46, {settle: [0.05, 0.4], push: 1.03}),
    K(R.hook + 2.6, 'prop:head', 'MCU', 15, 4, 38, {move: 'whip', dur: 0.35}),
    K(R.hook + 4.9, ['prop:sig', 'prop:stopcar'], 'FS', -20, 24, 46, {move: 'arc', dur: 0.6})]},
  {name: 'chaos', why: 'everyone fights for the crossing', keys: [
    K(R.chaos, 'prop:street', 'WS', 75, 14, 48, {settle: [0.05, 0.4]}),
    K(R.chaos + 2.4, 'cop', 'FS', -40, 24, 48, {move: 'whip', dur: 0.35}),
    K(R.chaos + 4.8, 'cop', 'MS', -20, 6, 40, {move: 'arc', dur: 0.6})]},
  {name: 'cop', why: 'stop!', keys: [K(R.cop, 'cop', 'MCU', -15, 4, 36, {push: 1.08})]},
  {name: 'ignore', why: 'nobody listens', keys: [K(R.ignore, 'cop', 'FS', -35, 22, 44, {settle: [0.05, 0.4], push: 1.03})]},
  {name: 'hoge', why: 'James Hoge borrows railroad lights', keys: [
    K(R.hoge, 'hoge', 'MS', 5, 5, 40, {settle: [0.06, 0.35]}),
    K(R.hoge + 2.85, ['hoge', 'prop:hsig'], 'MS', -10, 5, 40, {move: 'dolly', dur: 0.5}),
    K(R.hoge + 4.4, 'hoge', 'FS', 20, 8, 44, {move: 'arc', dur: 0.6})]},
  {name: 'corner', why: 'Euclid and 105th, August 1914', keys: [
    K(R.corner, 'prop:sig', 'FS', -70, 14, 46, {settle: [0.05, 0.4]}),
    K(R.corner + 3.2, 'prop:head', 'MCU', 20, 2, 38, {move: 'whip', dur: 0.35}),
    K(R.corner + 4.9, 'prop:stopcar', 'MS', -55, 8, 42, {move: 'whip', dur: 0.35})]},
  {name: 'booth', why: 'a cop flips the switch by hand', keys: [
    K(R.booth, 'prop:booth', 'FS', 10, 6, 42, {settle: [0.06, 0.35]}),
    K(R.booth + 1.9, 'prop:lever', 'CU', 20, 18, 36, {move: 'dolly', dur: 0.4}),
    K(R.booth + 3.7, 'prop:head', 'MCU', 25, 2, 38, {move: 'whip', dur: 0.35})]},
  {name: 'safe', why: 'never green both ways', keys: [
    K(R.safe, 'prop:head', 'MCU', 15, 2, 38, {settle: [0.05, 0.4]}),
    K(R.safe + 2.0, 'prop:head', 'MCU', 60, 2, 38, {move: 'arc', dur: 0.8})]},
  {name: 'problem', why: 'no warning between green and red', keys: [
    K(R.problem, 'prop:head', 'MCU', 20, 2, 38, {settle: [0.05, 0.4]}),
    K(R.problem + 1.5, ['prop:sig', 'prop:stopcar'], 'FS', -40, 18, 46, {move: 'whip', dur: 0.3}),
    K(R.problem + 3.4, 'woman', 'MS', 10, 4, 40, {move: 'whip', dur: 0.35})]},
  {name: 'potts', why: 'Detroit adds yellow', keys: [
    K(R.potts, ['cop', 'prop:tower'], 'FS', 10, 8, 44, {settle: [0.05, 0.4]}),
    K(R.potts + 2.6, 'prop:thead', 'MCU', 20, 2, 38, {move: 'dolly', dur: 0.5})]},
  {name: 'morgan', why: "Garrett Morgan's T signal", keys: [
    K(R.morgan, 'garrett', 'MS', 5, 5, 40, {settle: [0.06, 0.35]}),
    K(R.morgan + 2.6, 'prop:mhead', 'MS', 20, 4, 40, {move: 'whip', dur: 0.35}),
    K(R.morgan + 5.0, 'prop:mhead', 'MS', 40, 6, 40, {move: 'arc', dur: 0.6}),
    K(R.morgan + 7.0, 'prop:mpole', 'FS', -65, 20, 46, {move: 'whip', dur: 0.35}),
    K(R.morgan + 9.0, 'garrett', 'MS', 10, 4, 40, {move: 'whip', dur: 0.35})]},
  {name: 'ge', why: 'GE buys it', keys: [
    K(R.ge, ['garrett', 'banker'], 'MS', 0, 5, 40, {settle: [0.05, 0.4]}),
    K(R.ge + 1.7, 'garrett', 'MCU', -15, 4, 36, {move: 'dolly', dur: 0.4})]},
  {name: 'today', why: 'every city by 1930', keys: [
    K(R.today, 'prop:tower', 'FS', -78, 10, 48, {settle: [0.05, 0.4]}),
    K(R.today + 2.7, 'prop:thead', 'MCU', 25, 2, 38, {move: 'whip', dur: 0.35})]},
  {name: 'end', why: 'yellow: speed up or stop?', keys: [
    K(R.end, 'prop:thead', 'MCU', 15, 2, 38, {settle: [0.05, 0.4], push: 1.06}),
    K(R.end + 2.0, 'youngman', 'MCU', -10, 4, 36, {move: 'whip', dur: 0.35})]},
];
export const KICKS: Kick[] = [{t: R.problem + 74 / 30, a: 10, z: 0.015}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.potts + 141 / 30, a: 0.35}];
