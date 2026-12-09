import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const INTERIOR = {shots: ['basement', 'glass', 'rule3', 'rule4', 'waste', 'rule5', 'roar', 'end'] as string[], centre: [0, -3] as [number, number], pool: [0, 0, -2] as [number, number, number],
  lamp: [0, 2.9, -2] as [number, number, number], lampPt: [0, 2.85, -2] as [number, number, number], cool: [0, 2.2, 2] as [number, number, number], warm: [0, 2.9, -6] as [number, number, number]};
// storm light inside: the power flickers out at the back of the store
export const MOOD = (f: number) => { const t = f / 30; return t < SHOT_REAL.rule3 ? 0.35 : 0.8; };
