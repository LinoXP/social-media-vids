// TEMPLATE solids for the checkers + gate waivers (every waiver needs a reason the user accepted).
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...townSolids()];
export const LOGIC_SOLIDS: Box[] = townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car'));
const crouch = 'no crouch act in the kit: the figure is lowered 0.42 m so the legs sink into the pavement (reads as crouching)';
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = ['crouch0', 'crouch1', 'crouch1~'].map((key) => ({key, kind: 'FLOOR', why: crouch}));
