// Light story for 02_shopping_cart (Sylvan Goldman's folding shopping cart, Oklahoma City 1937).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const STORE_FX = true;

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.build, 'workshop'],
  [R.genius, 'day'],
  [R.rush, 'golden'],
];

export const INTERIOR = {
  shots: ['hook', 'problem', 'genius', 'reject_women', 'reject_men', 'dust', 'turn', 'hire', 'rush'],
  centre: [0, -2.5] as [number, number],
  pool: [0, 0.02, 0.5] as [number, number, number],
  lamp: [0, 2.7, 0.5] as [number, number, number],
  lampPt: [0, 2.55, 0.5] as [number, number, number],
  cool: [0, 2.4, 3.0] as [number, number, number],
  warm: [0, 2.6, -2.0] as [number, number, number],
};

/** Subtle dusk/blue mood during the dusty rejection beat */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t >= R.dust && t < R.turn) {
    const u = Math.min(1, Math.min((t - R.dust) / 0.5, (R.turn - t) / 0.4));
    return 0.35 * Math.max(0, u);
  }
  return 0;
};
