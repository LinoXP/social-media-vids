import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const INTERIOR = {shots: ['hook', 'intro', 'rule1', 'bar', 'carts', 'rule2', 'heat', 'rule3', 'fridge', 'order', 'rule4', 'cold', 'knock', 'rosa', 'jay', 'end'] as string[], centre: [0, -3] as [number, number], pool: [0, 0, -2] as [number, number, number],
  lamp: [0, 2.9, -2] as [number, number, number], lampPt: [0, 2.85, -2] as [number, number, number], cool: [0, 2.2, 2] as [number, number, number], warm: [0, 2.9, -6] as [number, number, number]};
// power cut at "rule three": warm store -> blue night
export const MOOD = (f: number) => { const t = f / 30, a = SHOT_REAL.rule3 + 0.3; return t < a ? 0.15 : Math.min(1, 0.15 + (t - a) * 2.5); };
