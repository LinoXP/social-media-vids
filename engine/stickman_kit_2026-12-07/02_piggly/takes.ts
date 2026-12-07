import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'boss points, clerk leaves', keys: [
    K(R.hook, 'goldman', 'MS', 180, 4, 40, {push: 1.08, settle: [0.06, 0.4]}),
    K(R.hook + 1.6, ['youngman', 'goldman'], 'FS', 180, 8, 44, {move: 'dolly', dur: 0.5}),
    K(R.hook + 3.0, 'goldman', 'CU', 180, 3, 36, {move: 'dolly', dur: 0.5})]},
  {name: 'counter', why: 'old way: queue at the counter', keys: [
    K(R.counter, ['youngman', 'woman'], 'MS', 125, 10, 40, {settle: [0.05, 0.4], push: 1.05}),
    K(R.counter + 2.2, 'youngman', 'MCU', 35, 6, 38, {push: 1.06}),
    K(R.counter + 4.0, ['grandma', 'shopper'], 'MS', 200, 6, 40, {move: 'pan', dur: 0.7, push: 1.06})]},
  {name: 'idea', why: 'the idea, push in', keys: [
    K(R.idea, 'goldman', 'MS', 0, 4, 40, {settle: [0.06, 0.4]}),
    K(R.idea + 2.5, 'goldman', 'MCU', 15, 3, 38, {move: 'dolly', dur: 1.0, push: 1.08}),
    K(R.idea + 4.6, 'goldman', 'CU', -10, 2, 36, {move: 'arc', dur: 0.6})]},
  {name: 'path', why: 'self service: walk the aisle with a basket', keys: [
    K(R.path, ['woman', 'grandma'], 'FS', 180, 10, 42, {settle: [0.05, 0.4]}),
    K(R.path + 2.0, 'woman', 'MS', 0, 6, 40, {move: 'dolly', dur: 0.8})]},
  {name: 'theft', why: 'impulse buying', keys: [
    K(R.theft, 'grandma', 'MCU', 20, 3, 38, {settle: [0.06, 0.35]}),
    K(R.theft + 2.0, 'shopper', 'MS', 0, 5, 40, {move: 'whip', dur: 0.35}),
    K(R.theft + 3.8, 'goldman', 'MS', 10, 4, 40, {move: 'pullpush', dur: 0.6, push: 1.08})]},
  {name: 'grow', why: 'outside: the chain grows', keys: [
    K(R.grow, 'goldman', 'WS', 0, 12, 46, {settle: [0.05, 0.4], push: 1.04}),
    K(R.grow + 2.0, 'goldman', 'MS', 15, 5, 40, {move: 'dolly', dur: 0.9, push: 1.08})]},
  {name: 'copy', why: 'copycats line up', keys: [
    K(R.copy, 'man', 'MS', -20, 4, 40, {settle: [0.05, 0.35]}),
    K(R.copy + 2.4, 'baker', 'MS', 0, 4, 40, {move: 'pan', dur: 0.6}),
    K(R.copy + 4.2, 'oldman', 'MS', 15, 4, 40, {move: 'pan', dur: 0.6}),
    K(R.copy + 5.8, 'goldman', 'MCU', 25, 3, 38, {move: 'whip', dur: 0.4})]},
  {name: 'wall', why: 'speculators', keys: [
    K(R.wall, ['banker', 'shopper2'], 'MS', 0, 3, 40, {settle: [0.06, 0.4]}),
    K(R.wall + 2.2, 'banker', 'MCU', -20, 2, 38, {move: 'arc', dur: 0.8, push: 1.08})]},
  {name: 'corner', why: 'he buys every share', keys: [
    K(R.corner, 'goldman', 'MS', -15, 4, 40, {settle: [0.06, 0.4]}),
    K(R.corner + 2.6, ['goldman', 'banker'], 'MS', 10, 5, 42, {move: 'pullpush', dur: 0.7}),
    K(R.corner + 5.0, 'banker', 'MCU', 20, 2, 38, {move: 'whip', dur: 0.4, push: 1.08})]},
  {name: 'rules', why: 'the exchange changes the rules', keys: [
    K(R.rules, 'preacher', 'MCU', -10, 3, 38, {settle: [0.06, 0.4]}),
    K(R.rules + 2.4, ['banker', 'goldman'], 'MS', 15, 4, 40, {move: 'arc', dur: 0.8}),
    K(R.rules + 4.4, 'goldman', 'CU', 20, 2, 36, {move: 'dolly', dur: 0.6})]},
  {name: 'flood', why: 'he hands everything over', keys: [
    K(R.flood, ['banker', 'goldman', 'cop'], 'FS', 0, 10, 44, {settle: [0.05, 0.4]}),
    K(R.flood + 2.6, 'goldman', 'MCU', 10, 3, 38, {move: 'dolly', dur: 1.2, push: 1.06})]},
  {name: 'end', why: 'callback: someone with a basket', keys: [
    K(R.end, 'goldman', 'MS', 180, 4, 40, {settle: [0.06, 0.4]}),
    K(R.end + 2.4, ['goldman', 'youngwoman'], 'FS', 185, 8, 42, {move: 'dolly', dur: 0.5}),
    K(R.end + 4.2, 'goldman', 'MCU', 175, 3, 38, {move: 'arc', dur: 0.6, push: 1.06})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
