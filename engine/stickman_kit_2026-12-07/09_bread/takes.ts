import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
// front area (z 1..3): az ~180 from inside; aisle: az 0
export const TAKES: Take[] = [
  {name: 'hook', why: 'banned', keys: [
    K(R.hook, 'preacher', 'MS', 180, 5, 40, {settle: [0.06, 0.35], push: 1.05}),
    K(R.hook + 2.8, 'woman', 'MS', 175, 4, 40, {move: 'arc', dur: 0.5})]},
  {name: 'otto', why: 'meet Otto', keys: [
    K(R.otto, 'mechanic', 'FS', 180, 7, 44, {settle: [0.05, 0.4]}),
    K(R.otto + 2.8, 'mechanic', 'MS', 175, 4, 40, {move: 'dolly', dur: 0.6, push: 1.05})]},
  {name: 'sold', why: 'sold his stores', keys: [
    K(R.sold, 'mechanic', 'MS', 180, 4, 40, {settle: [0.06, 0.35]}),
    K(R.sold + 2.4, 'mechanic', 'MCU', 170, 3, 38, {move: 'arc', dur: 0.5})]},
  {name: 'laugh', why: 'bakers doubt it', keys: [
    K(R.laugh, 'youngman', 'MS', 180, 4, 40, {settle: [0.06, 0.35]}),
    K(R.laugh + 2.2, ['youngman', 'rancher'], 'MS', 185, 5, 42, {move: 'pan', dur: 0.5})]},
  {name: 'fire', why: 'the 1917 fire', keys: [
    K(R.fire, 'mechanic', 'MCU', 180, 3, 38, {push: 1.08}),
    K(R.fire + 2.6, 'mechanic', 'FS', 180, 8, 44, {move: 'pullpush', dur: 0.5})]},
  {name: 'again', why: 'starts over', keys: [
    K(R.again, 'mechanic', 'MS', 180, 4, 40, {settle: [0.06, 0.35]}),
    K(R.again + 2.6, 'mechanic', 'MCU', 175, 3, 38, {move: 'dolly', dur: 0.5, push: 1.05})]},
  {name: 'bench', why: 'friend Frank Bench', keys: [
    K(R.bench, ['mechanic', 'oldman'], 'MS', 180, 5, 42, {settle: [0.05, 0.4]}),
    K(R.bench + 2.8, 'oldman', 'MS', 170, 4, 40, {move: 'arc', dur: 0.5})]},
  {name: 'first', why: 'first loaf on sale', keys: [
    K(R.first, 'oldman', 'MS', 180, 4, 40, {settle: [0.06, 0.35]}),
    K(R.first + 2.8, ['oldman', 'woman'], 'FS', 185, 7, 44, {move: 'dolly', dur: 0.6})]},
  {name: 'ad', why: 'the ad', keys: [
    K(R.ad, 'paperboy', 'MS', 180, 4, 40, {settle: [0.06, 0.35]}),
    K(R.ad + 2.4, 'paperboy', 'MCU', 170, 3, 38, {move: 'arc', dur: 0.5})]},
  {name: 'customer', why: 'no more crooked slices', keys: [K(R.customer, 'woman', 'MCU', 180, 3, 38, {push: 1.06})]},
  {name: 'wonder', why: 'everyone sells sliced', keys: [
    K(R.wonder, ['grandma', 'shopper'], 'FS', 0, 7, 44, {settle: [0.05, 0.4]}),
    K(R.wonder + 2.2, 'grandma', 'MS', 0, 5, 40, {move: 'dolly', dur: 0.6})]},
  {name: 'ban', why: 'the 1943 ban', keys: [
    K(R.ban, 'preacher', 'MS', 180, 4, 40, {settle: [0.06, 0.35]}),
    K(R.ban + 2.8, 'preacher', 'MCU', 170, 3, 38, {move: 'dolly', dur: 0.5}),
    K(R.ban + 5.4, 'preacher', 'FS', 185, 8, 44, {move: 'pullpush', dur: 0.5})]},
  {name: 'furious', why: 'two months', keys: [
    K(R.furious, ['woman', 'man', 'grandma'], 'MS', 180, 5, 42, {settle: [0.05, 0.4], push: 1.04})]},
  {name: 'end', why: 'tell me', keys: [
    K(R.end, 'mechanic', 'MS', 180, 4, 40, {settle: [0.06, 0.35]}),
    K(R.end + 1.6, 'mechanic', 'MCU', 175, 3, 38, {move: 'dolly', dur: 0.5, push: 1.06})]},
];
export const KICKS: Kick[] = [{t: R.fire + 0.6, a: 14, z: 0.02}, {t: R.fire + 1.4, a: 9, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.fire + 0.6, a: 0.8}];
