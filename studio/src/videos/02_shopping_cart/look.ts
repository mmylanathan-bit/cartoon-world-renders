// Light story for 02_shopping_cart V2 (Sylvan Goldman's folding shopping cart, Oklahoma City 1937).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const STORE_FX = true;

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.build_chair, 'workshop'],
  [R.genius, 'day'],
  [R.rush_fight, 'golden'],
];

export const INTERIOR = {
  shots: [
    'hook', 'problem_shop', 'problem_gold',
    'genius', 'reject_women', 'reject_women2', 'reject_men',
    'dust', 'turn_worry', 'turn_grin',
    'hire_ext', 'hire_in1', 'hire_toss', 'hire_greet',
    'rush_fight', 'payoff_cart', 'payoff_wink',
  ],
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
  if (t >= R.dust && t < R.turn_grin) {
    const u = Math.min(1, Math.min((t - R.dust) / 0.4, (R.turn_grin - t) / 0.4));
    return 0.35 * Math.max(0, u);
  }
  return 0;
};
