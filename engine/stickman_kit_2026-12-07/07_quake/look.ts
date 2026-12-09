import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: ['hook', 'intro', 'rule1', 'injury', 'outside', 'jolt', 'rule2', 'rule3', 'rule4', 'rule5', 'crowd', 'after', 'quiet', 'rosa', 'heavy', 'jay', 'end'] as string[], centre: [0, -3] as [number, number], pool: [0, 0, -2] as [number, number, number],
  lamp: [0, 2.9, -2] as [number, number, number], lampPt: [0, 2.85, -2] as [number, number, number], cool: [0, 2.2, 2] as [number, number, number], warm: [0, 2.9, -6] as [number, number, number]};
// power cut at "rule three": warm store -> blue night
export const MOOD = (f: number) => (f / 30 > SHOT_REAL.quiet ? 0.45 : 0.1);
