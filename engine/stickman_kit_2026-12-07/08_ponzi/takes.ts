import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
// street shots: camera on the street side (az ~0) looking at the storefronts
export const TAKES: Take[] = [
  {name: 'hook', why: 'fighting to give him money', keys: [
    K(R.hook, ['man', 'woman', 'grandma', 'rancher'], 'FS', 0, 8, 44, {settle: [0.05, 0.4], push: 1.04}),
    K(R.hook + 2.4, 'woman', 'MS', 15, 4, 40, {move: 'arc', dur: 0.5})]},
  {name: 'promise', why: '50% in 45 days', keys: [
    K(R.promise, 'banker', 'MS', 0, 4, 40, {settle: [0.06, 0.35]}),
    K(R.promise + 2.2, ['banker', 'youngman'], 'MS', 15, 6, 42, {move: 'arc', dur: 0.5})]},
  {name: 'coupon', why: 'the coupon', keys: [
    K(R.coupon, 'banker', 'MCU', 0, 3, 38, {settle: [0.06, 0.35]}),
    K(R.coupon + 2.8, 'banker', 'MS', -20, 5, 40, {move: 'arc', dur: 0.6})]},
  {name: 'theory', why: 'free money on paper', keys: [
    K(R.theory, 'banker', 'MS', 10, 5, 40, {settle: [0.06, 0.35]}),
    K(R.theory + 2.8, 'banker', 'MCU', -10, 3, 38, {move: 'dolly', dur: 0.5, push: 1.06})]},
  {name: 'agents', why: 'agents in Europe', keys: [K(R.agents, 'banker', 'MS', 20, 4, 40, {push: 1.05})]},
  {name: 'paid', why: 'early investors paid', keys: [
    K(R.paid, 'man', 'MS', 0, 4, 40, {settle: [0.06, 0.35]}),
    K(R.paid + 2.2, ['man', 'woman'], 'MS', 15, 5, 42, {move: 'arc', dur: 0.5})]},
  {name: 'lines', why: 'lines on School Street', keys: [
    K(R.lines, 'man', 'WS', -40, 10, 46, {settle: [0.05, 0.4]}),
    K(R.lines + 2.6, 'man', 'MS', -25, 4, 40, {move: 'pan', dur: 0.6})]},
  {name: 'police', why: 'police handle the crowd', keys: [
    K(R.police, 'cop', 'MS', 20, 4, 40, {settle: [0.06, 0.35]}),
    K(R.police + 1.8, ['man', 'woman', 'grandma'], 'FS', 0, 8, 44, {move: 'pullpush', dur: 0.5})]},
  {name: 'take', why: 'take my money', keys: [K(R.take, 'woman', 'MCU', 0, 4, 38, {push: 1.08})]},
  {name: 'millions', why: '30,000 people, $10 million', keys: [
    K(R.millions, 'banker', 'MS', 0, 5, 40, {settle: [0.06, 0.35]}),
    K(R.millions + 2.6, 'banker', 'FS', 20, 8, 44, {move: 'pullpush', dur: 0.6})]},
  {name: 'post', why: 'the Boston Post asks', keys: [
    K(R.post, 'paperboy', 'MS', 0, 4, 40, {settle: [0.06, 0.35]}),
    K(R.post + 2.4, 'banker', 'MCU', 20, 3, 38, {move: 'arc', dur: 0.5})]},
  {name: 'math', why: 'not enough coupons', keys: [
    K(R.math, 'banker', 'MCU', 0, 3, 38, {settle: [0.06, 0.35]}),
    K(R.math + 2.0, 'banker', 'MS', -15, 5, 40, {move: 'arc', dur: 0.5})]},
  {name: 'audit', why: '$61 of coupons', keys: [
    K(R.audit, ['cop', 'banker'], 'MS', 0, 5, 42, {settle: [0.05, 0.4]}),
    K(R.audit + 2.2, 'banker', 'MCU', 15, 3, 38, {move: 'dolly', dur: 0.5})]},
  {name: 'name', why: 'a Ponzi scheme', keys: [
    K(R.name, 'banker', 'MS', 0, 4, 40, {settle: [0.06, 0.35]}),
    K(R.name + 2.6, 'banker', 'MCU', 10, 3, 38, {move: 'dolly', dur: 0.5}),
    K(R.name + 5.0, 'banker', 'CU', -5, 2, 36, {move: 'dolly', dur: 0.5, push: 1.06})]},
  {name: 'end', why: 'would you?', keys: [
    K(R.end, 'banker', 'FS', -20, 8, 44, {settle: [0.05, 0.4]}),
    K(R.end + 1.8, 'banker', 'MS', 10, 4, 40, {move: 'dolly', dur: 0.5, push: 1.05})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
