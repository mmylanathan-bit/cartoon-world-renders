// Light story for 03_fake_sun (Viganella, Italy mountain sun mirror).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const STORE_FX = false;

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.open_peak, 'golden'],
  [R.winter_dark, 'day'],
  [R.peak_mirror, 'golden'],
  [R.flip_switch, 'day'],
  [R.sun_slam, 'golden'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number],
  lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};

/** Natural chilly winter slate-blue/indigo shadow mood (0.38-0.44, never neon cobalt blue) */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < R.open_peak) return 0.42;           // chilly shadowed opening square
  if (t < R.winter_dark) return 0.0;          // sunlit peak tease
  if (t < R.analogy_hand) return 0.39;        // trapped in winter shadow / laughing / contest
  if (t < R.peak_mirror) return 0.32;         // dark cozy room for hand-mirror analogy
  if (t < R.flip_switch) return 0.0;          // crisp sunlit winter peak
  if (t < R.sun_slam) return 0.40;            // tense switch flip in shadow
  return 0.0;                                 // GOLDEN sunbeam hits the village!
};
