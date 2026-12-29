// Staging for video3_painted_mountain (Eduardo Gold — Peru's painted mountain, 16 shots).
// Note: Scientists (Set 3) and Analogy guys (Set 4) are rendered as authentic ZeroOdds Canvas2D sprites in set.tsx
// so they have proper lab coats/no fedoras and exact heat-squiggle/sweat-drop staging.
import {TOTAL, shotAt, sm01} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  paintK: number;
};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [];
  const C: CartP[] = [];
  const X: string[] = [];
  let paintK = 0.55;

  switch (s.name) {
    case 'hook1': {
      // Set 1 (x=0): Eduardo right beside whitewashed boulder face & tipped paint bucket
      P.push({
        who: 'rancher',
        p: [-0.05, 0, 0.52],
        ...seq(lf, [[0, 'point', 'grin'], [22, 'proud', 'smirk']]),
        gaze: [0.58, 0.85, 0.14],
      });
      break;
    }

    case 'hook2': {
      // Set 1 (x=0): "And the World Bank paid him $200,000 to do it."
      P.push({
        who: 'rancher',
        p: [-0.05, 0, 0.52],
        ...seq(lf, [[0, 'wave', 'grin'], [34, 'proud', 'proud']]),
        talk: true,
        gaze: 'cam',
      });
      break;
    }

    case 'valley': {
      // Set 2 (x=24): Wide Andean valley — worried shepherd gazing up at melted glacier peak
      P.push({
        who: 'shopper',
        p: [23.35, 0, -0.6],
        act: 'think',
        expr: 'worried',
        gaze: [24.0, 4.4, -9.2],
      });
      break;
    }

    case 'baking': {
      // Set 2 (x=24): Bare black rock baking under harsh golden sun
      P.push({
        who: 'shopper',
        p: [23.35, 0, -0.6],
        ...seq(lf, [[0, 'slump', 'sad'], [30, 'lookSide', 'worried']]),
        gaze: [24.0, 5.2, -9.5],
      });
      break;
    }

    case 'panel_pitch': {
      // Set 3 (x=-24): Eduardo pitching to lab-coat scientists (rendered in set.tsx)
      P.push({
        who: 'rancher',
        p: [-25.55, 0, 0.1],
        ...seq(lf, [[0, 'talk', 'grin'], [28, 'point', 'proud']]),
        talk: true,
        gaze: [-23.25, 1.2, -0.68],
      });
      break;
    }

    case 'panel_plan': {
      // Set 3 (x=-24): "Grab paintbrushes and whitewash the whole peak."
      P.push({
        who: 'rancher',
        p: [-25.55, 0, 0.1],
        act: 'point',
        expr: 'proud',
        pointUp: true,
        talk: true,
        gaze: [-24.78, 2.15, -1.55],
      });
      break;
    }

    case 'panel_laugh': {
      // Set 3 (x=-24): Lab-coat scientists laugh at Eduardo; full body visible beside paint bucket
      P.push({
        who: 'rancher',
        p: [-25.55, 0, 0.1],
        act: 'think',
        expr: 'worried',
        gaze: [-23.25, 1.2, -0.68],
      });
      break;
    }

    case 'panel_cant': {
      // Set 3 (x=-24): "You can't paint a glacier back to life."
      P.push({
        who: 'rancher',
        p: [-25.55, 0, 0.1],
        act: 'slump',
        expr: 'sad',
        gaze: 'cam',
      });
      break;
    }

    case 'analogy_blk':
    case 'analogy_wht': {
      // Set 4 (x=48): Pure authentic ZeroOdds ShirtGuy sprites in set.tsx (rancher far off-frame)
      P.push({who: 'rancher', p: [36.0, 0, -2.5], act: 'idle', expr: 'neutral', gaze: 'cam'});
      break;
    }

    case 'analogy_bet': {
      // Set 1 (x=0): "Eduardo bet a white mountain would do the exact same thing."
      P.push({
        who: 'rancher',
        p: [-0.05, 0, 0.52],
        ...seq(lf, [[0, 'think', 'smirk'], [26, 'point', 'proud']]),
        pointUp: true,
        gaze: [0.58, 1.8, -3.6],
      });
      break;
    }

    case 'bank_award': {
      // Set 5a (x=-48): World Bank "$200,000" grant check podium (characters flanking clearly)
      P.push(
        {who: 'rancher', p: [-49.85, 0, 0.35], ...seq(lf, [[0, 'wave', 'grin'], [38, 'proud', 'proud']]), gaze: 'cam'},
        {who: 'preacher', p: [-46.15, 0, 0.35], act: 'point', expr: 'grin', gaze: [-48.0, 1.75, -0.15]},
      );
      break;
    }

    case 'crew_climb': {
      // Set 5b (x=72): Staggered Eduardo + 4 workers preparing buckets across the rocky slope
      paintK = 0.25 + sm01(lf / 90) * 0.2;
      P.push(
        {who: 'man', p: [70.25, 0, 0.45], act: 'point', expr: 'grin', gaze: [70.25, 1.2, -0.5]},
        {who: 'woman', p: [71.15, 0, -0.18], act: 'wave', expr: 'grin', gaze: [71.15, 1.5, -2.5]},
        {who: 'rancher', p: [72.05, 0, -0.52], act: 'point', expr: 'proud', pointUp: true, gaze: [72.05, 2.2, -3.5]},
        {who: 'youngman', p: [73.0, 0, -0.12], act: 'point', expr: 'grin', gaze: [73.0, 1.5, -2.5]},
        {who: 'youngwoman', p: [73.9, 0, 0.48], act: 'wave', expr: 'proud', gaze: [73.9, 1.2, -0.5]},
      );
      break;
    }

    case 'crew_paint': {
      // Set 5b (x=72): Staggered crew actively reaching toward the rocks with brushes
      paintK = 0.45 + sm01(lf / 85) * 0.6;
      P.push(
        {who: 'man', p: [70.25, 0, 0.45], act: 'point', expr: 'grin', pointUp: true, gaze: [70.8, 1.8, -3.5]},
        {who: 'woman', p: [71.15, 0, -0.18], act: 'point', expr: 'proud', pointUp: true, gaze: [71.5, 2.1, -3.5]},
        {who: 'rancher', p: [72.05, 0, -0.52], ...seq(lf, [[0, 'point', 'grin'], [30, 'wave', 'proud']]), pointUp: true, gaze: [72.0, 2.4, -3.5]},
        {who: 'youngman', p: [73.0, 0, -0.12], act: 'point', expr: 'grin', pointUp: true, gaze: [72.8, 2.1, -3.5]},
        {who: 'youngwoman', p: [73.9, 0, 0.48], act: 'point', expr: 'proud', pointUp: true, gaze: [73.3, 1.8, -3.5]},
      );
      break;
    }

    case 'payoff_split': {
      // Set 6 (x=96): Split half-black / half-white Andean peak payoff
      P.push({
        who: 'rancher',
        p: [95.75, 0, 0.95],
        act: 'proud',
        expr: 'grin',
        gaze: 'cam',
      });
      break;
    }

    case 'payoff_30': {
      // Set 6 (x=96): Proud Eduardo brought closer with big grin + raised wave beside "-30°F" sign
      P.push({
        who: 'rancher',
        p: [95.78, 0, 0.98],
        ...seq(lf, [[0, 'wave', 'grin'], [34, 'proud', 'grin']]),
        gaze: 'cam',
      });
      break;
    }

    default:
      break;
  }

  autoGaze(P, s.name);

  return {
    people: P,
    carts: C,
    extra: X,
    cars: [],
    meters: [],
    things: {} as Things,
    clock: 0,
    nStoryCars: 0,
    paintK,
  };
}
