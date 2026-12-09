import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: ['hook', 'otto', 'sold', 'laugh', 'fire', 'again', 'bench', 'first', 'ad', 'customer', 'wonder', 'ban', 'furious', 'end'] as string[], centre: [0, -3] as [number, number], pool: [0, 0, -2] as [number, number, number],
  lamp: [0, 2.9, -2] as [number, number, number], lampPt: [0, 2.85, -2] as [number, number, number], cool: [0, 2.2, 2] as [number, number, number], warm: [0, 2.9, -6] as [number, number, number]};
// power cut at "rule three": warm store -> blue night
export const MOOD = (f: number) => (f / 30 > SHOT_REAL.fire && f / 30 < SHOT_REAL.again ? 0.55 : f / 30 > SHOT_REAL.ban && f / 30 < SHOT_REAL.end ? 0.3 : 0);
