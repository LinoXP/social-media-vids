import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
// warm winter noon; after the flood the light turns golden (the evening the city counted its dead)
export const TOD: [number, Tod][] = [[0, 'day'], [R.toll, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, -3] as [number, number], pool: [0, 0, -2] as [number, number, number],
  lamp: [0, 2.9, -2] as [number, number, number], lampPt: [0, 2.85, -2] as [number, number, number], cool: [0, 2.2, 2] as [number, number, number], warm: [0, 2.9, -6] as [number, number, number]};
export const MOOD = (_f: number) => 0.3;
