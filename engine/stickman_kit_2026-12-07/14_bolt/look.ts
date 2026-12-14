import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
// blue sky at the hook, storm (dusk-dark) for the middle, clearing again for "the sky can look clear"
export const TOD: [number, Tod][] = [[0, 'day'], [R.reach, 'golden'], [R.clear, 'day'], [R.number, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, -3] as [number, number], pool: [0, 0, -2] as [number, number, number],
  lamp: [0, 2.9, -2] as [number, number, number], lampPt: [0, 2.85, -2] as [number, number, number], cool: [0, 2.2, 2] as [number, number, number], warm: [0, 2.9, -6] as [number, number, number]};
export const MOOD = (f: number) => { const t = f / 30; return t < R.reach || (t >= R.clear && t < R.number) ? 0.2 : 0.75; };
