import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {meter: [[0.0, 1.2, 8.0], 0.5]};
// street shots: camera on the street side (az ~0) looking at the storefronts
export const TAKES: Take[] = [
  {name: 'hook', why: 'the hated man and his meter', keys: [
    K(R.hook, 'magee', 'MS', 10, 5, 40, {settle: [0.06, 0.4], push: 1.06}),
    K(R.hook + 2.6, 'man', 'MS', -10, 5, 40, {move: 'arc', dur: 0.6})]},
  {name: 'jam', why: 'jammed downtown', keys: [
    K(R.jam, 'shopper2', 'WS', 20, 12, 46, {settle: [0.05, 0.4]}),
    K(R.jam + 2.6, 'shopper2', 'MS', -10, 5, 40, {move: 'pan', dur: 0.6}),
    K(R.jam + 4.6, 'baker', 'MS', 15, 4, 40, {move: 'arc', dur: 0.5, push: 1.05})]},
  {name: 'limits', why: 'police can not keep up', keys: [
    K(R.limits, 'cop', 'MS', 0, 4, 40, {settle: [0.06, 0.35]}),
    K(R.limits + 2.4, ['cop', 'rancher'], 'MS', 20, 5, 42, {move: 'arc', dur: 0.6})]},
  {name: 'idea', why: 'make the curb a clock', keys: [
    K(R.idea, 'magee', 'MCU', 0, 3, 38, {settle: [0.06, 0.35]}),
    K(R.idea + 2.6, 'magee', 'MS', 25, 5, 40, {move: 'arc', dur: 0.6, push: 1.06})]},
  {name: 'build', why: 'box on a pole', keys: [
    K(R.build, ['mechanic', 'teacher'], 'MS', 0, 5, 42, {push: 1.04}),
    K(R.build + 2.3, 'teacher', 'MCU', 10, 3, 38, {move: 'arc', dur: 0.6}),
    K(R.build + 3.9, 'magee', 'MS', -15, 4, 40, {move: 'arc', dur: 0.5})]},
  {name: 'install', why: '175 go up', keys: [
    K(R.install, 'magee', 'WS', 15, 10, 46, {settle: [0.05, 0.4], push: 1.03}),
    K(R.install + 2.8, 'mechanic', 'MS', -20, 5, 40, {move: 'arc', dur: 0.6}),
    K(R.install + 5.4, 'magee', 'FS', 30, 8, 44, {move: 'pullpush', dur: 0.6})]},
  {name: 'angry', why: 'two camps', keys: [
    K(R.angry, ['man', 'rancher'], 'MS', 0, 5, 42, {settle: [0.05, 0.4]}),
    K(R.angry + 2.6, ['shopper', 'woman'], 'FS', 10, 6, 44, {move: 'pan', dur: 0.6})]},
  {name: 'north', why: 'the preacher runs for change', keys: [
    K(R.north, 'preacher', 'FS', -20, 6, 44, {settle: [0.05, 0.4]}),
    K(R.north + 2.6, 'preacher', 'MS', -40, 5, 40, {move: 'arc', dur: 0.5})]},
  {name: 'change', why: 'ticket', keys: [K(R.change, 'preacher', 'MS', -10, 4, 40, {push: 1.06})]},
  {name: 'judge', why: 'let off', keys: [K(R.judge, 'preacher', 'MS', 10, 5, 40, {push: 1.05})]},
  {name: 'worked', why: 'spots open, shoppers back', keys: [
    K(R.worked, 'shopper', 'WS', 15, 10, 46, {settle: [0.05, 0.4]}),
    K(R.worked + 2.4, 'woman', 'MS', -10, 4, 40, {move: 'pan', dur: 0.6}),
    K(R.worked + 4.2, 'baker', 'MS', 10, 4, 40, {move: 'arc', dur: 0.5, push: 1.05})]},
  {name: 'fines', why: 'nickels and fines', keys: [
    K(R.fines, 'banker', 'MS', 10, 4, 40, {settle: [0.06, 0.35]}),
    K(R.fines + 2.0, 'cop', 'MCU', -15, 3, 38, {move: 'arc', dur: 0.5})]},
  {name: 'spread', why: '140,000 meters', keys: [
    K(R.spread, 'magee', 'MS', 0, 4, 40, {settle: [0.06, 0.35]}),
    K(R.spread + 2.4, 'magee', 'EWS', 25, 14, 46, {move: 'pullpush', dur: 0.8}),
    K(R.spread + 5.0, 'magee', 'FS', -20, 8, 44, {move: 'arc', dur: 0.6})]},
  {name: 'end', why: 'thank or blame', keys: [
    K(R.end, 'magee', 'MS', 10, 4, 40, {settle: [0.06, 0.35]}),
    K(R.end + 2.2, 'magee', 'MCU', -10, 3, 38, {move: 'dolly', dur: 0.5, push: 1.06})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
