import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
// near-sidewalk people: camera in the street looking back (az ~0). Far side / tank / wave: camera on the near side looking out (az ~180).
export const PROPS: Props = {
  mid: [[0, 3.2, 13], [3.0, 3.2, 1.0]], tank: [[-3, 9, 42], [6.5, 9, 6.5]], tankbase: [[-3, 2.6, 48.6], [2.6, 2.6, 0.6]], pail: [[-3.0, 0.4, 48.7], 0.45],
  el: [[0, 4.8, 15.2], [2.5, 1.0, 1.5]], clock: [[10.6, 3.42, 7.75], 0.42], street: [[0, 2.0, 12], [5, 2.0, 3.0]], doc: [[0.62, 1.05, 7.1], 0.26],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'a wave that is not water', keys: [
    K(R.hook, 'prop:mid', 'FS', 180, 6, 48, {settle: [0.05, 0.4]}),
    K(R.hook + 3.0, 'man', 'MCU', 10, 4, 36, {move: 'whip', dur: 0.35}),
    K(R.hook + 5.6, 'prop:mid', 'MS', 188, 14, 48, {move: 'whip', dur: 0.35})]},
  {name: 'tank', why: '50 ft, 2.3 million gallons', keys: [K(R.tank, 'prop:tank', 'WS', 10, 8, 46, {settle: [0.05, 0.4], push: 1.06})]},
  {name: 'leak', why: 'kids filled pails', keys: [
    K(R.leak, ['kid', 'paperboy'], 'FS', 10, 8, 46, {settle: [0.05, 0.4]}),
    K(R.leak + 2.4, 'prop:pail', 'CU', 0, 30, 36, {move: 'whip', dur: 0.35})]},
  {name: 'paint', why: 'painted brown to hide it', keys: [K(R.paint, 'prop:tankbase', 'FS', 15, 10, 46, {settle: [0.05, 0.4], push: 1.04})]},
  {name: 'day', why: 'warm day, a rumble', keys: [
    K(R.day, 'prop:mid', 'FS', 190, 6, 48, {settle: [0.05, 0.4]}),
    K(R.day + 2.8, 'prop:clock', 'CU', 0, 4, 36, {move: 'whip', dur: 0.35}),
    K(R.day + 4.8, 'cop', 'MS', 15, 5, 40, {move: 'whip', dur: 0.35})]},
  {name: 'what', why: 'what was that', keys: [K(R.what, 'cop', 'MCU', 10, 4, 36, {push: 1.08})]},
  {name: 'burst', why: 'the tank rips open', keys: [K(R.burst, 'prop:tank', 'WS', -10, 8, 46, {settle: [0.03, 0.2]})]},
  {name: 'wave', why: 'the El, buildings, horses', keys: [
    K(R.wave, 'prop:mid', 'FS', 174, 12, 48, {settle: [0.05, 0.4]}),
    K(R.wave + 2.0, 'prop:el', 'MS', 190, 8, 44, {move: 'whip', dur: 0.3}),
    K(R.wave + 4.0, 'cop', 'MS', 30, 8, 42, {move: 'whip', dur: 0.3})]},
  {name: 'run', why: "you couldn't outrun it", keys: [
    K(R.run, 'youngman', 'MS', 40, 6, 40, {settle: [0.05, 0.4]}),
    K(R.run + 2.4, 'youngman', 'FS', -30, 8, 46, {move: 'whip', dur: 0.35})]},
  {name: 'toll', why: '21 dead, 150 hurt', keys: [K(R.toll, ['cop', 'grandma'], 'FS', 10, 14, 46, {settle: [0.05, 0.4], push: 1.03})]},
  {name: 'blame', why: 'blamed anarchists', keys: [K(R.blame, 'banker', 'MS', 5, 5, 40, {settle: [0.05, 0.4], push: 1.04})]},
  {name: 'court', why: 'the auditor disagreed', keys: [
    K(R.court, 'hoge', 'MS', 0, 5, 40, {settle: [0.05, 0.4]}),
    K(R.court + 2.6, 'banker', 'MCU', 10, 4, 36, {move: 'whip', dur: 0.35}),
    K(R.court + 4.6, 'hoge', 'MS', -10, 5, 40, {move: 'whip', dur: 0.35})]},
  {name: 'law', why: 'engineers sign off', keys: [
    K(R.law, 'mechanic', 'MS', 0, 5, 40, {settle: [0.05, 0.4]}),
    K(R.law + 2.0, 'prop:doc', 'CU', 0, 4, 36, {move: 'dolly', dur: 0.4})]},
  {name: 'end', why: 'would you have lived next to it', keys: [K(R.end, 'man', 'MCU', 5, 4, 36, {push: 1.06})]},
];
export const KICKS: Kick[] = [{t: R.burst + 0.15, a: 16, z: 0.03}, {t: R.burst + 0.9, a: 8, z: 0.01}, {t: R.wave + 1.8, a: 10, z: 0.015}, {t: R.day + 6.2, a: 3, z: 0.005}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.burst + 0.15, a: 0.5}];
