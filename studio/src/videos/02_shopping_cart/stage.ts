// V2 Staging for 02_shopping_cart: RicksClips-level visual storytelling & rapid pacing (19 shots, 2.0-3.1s each).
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
};

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [];
  const C: CartP[] = [];
  const X: string[] = [];
  const K: CarP[] = [
    {p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#a8443a'},
  ];
  const Mt: MeterP[] = [];

  switch (s.name) {
    case 'hook': {
      // 0:00-0:03.7: Strangers actively roll empty carts across the aisle with brisk motion!
      const u = cl(lf / 112);
      const x1 = -1.15 + u * 0.58;
      const x2 = 1.15 - u * 0.58;
      C.push({p: [x1 + 0.42, 0, 0.85], ry: 0, fill: 0, spin: lf * 0.28});
      C.push({p: [x2 - 0.42, 0, 1.35], ry: Math.PI, fill: 0, spin: lf * 0.28});
      P.push({
        who: 'youngwoman', p: [x1, 0, 0.85], act: 'push', expr: 'happy',
        hold: {p: [x1 + 0.42, 0, 0.85], ry: 0, id: 0, k: 1},
        view: 'side', dir: 1, pace: 1.35,
      });
      P.push({
        who: 'youngman', p: [x2, 0, 1.35], act: 'push', expr: 'grin',
        hold: {p: [x2 - 0.42, 0, 1.35], ry: Math.PI, id: 1, k: 1},
        view: 'side', dir: -1, pace: 1.35,
      });
      P.push({
        who: 'goldman', p: [0.0, 0, -0.55],
        ...seq(lf, [[0, 'present', 'smug'], [50, 'proud', 'grin']]),
        gaze: 'cam',
      });
      break;
    }

    case 'problem_shop': {
      // 0:03.7-0:06.0: Clear center-aisle shot of shopper visibly struggling with a heavy overflowing hand basket
      const u = cl(lf / 69);
      P.push({
        who: 'woman', p: [-0.28 + u * 0.16, 0, 1.05],
        ...seq(lf, [[0, 'tiredWalk', 'tired'], [38, 'slump', 'sad']]),
        basket: true, sweat: true, view: 'front',
      });
      P.push({
        who: 'shopper', p: [0.68 - u * 0.08, 0, 1.25],
        act: 'tired', expr: 'worried',
        basket: true, sweat: true, view: 'front',
      });
      break;
    }

    case 'problem_gold': {
      // 0:06.0-0:08.0: Goldman watches and spots the problem
      P.push({
        who: 'goldman', p: [0.0, 0, 0.2],
        ...seq(lf, [[0, 'think', 'surprised'], [32, 'eureka', 'smirk']]),
        pointUp: lf >= 32,
        gaze: 'cam',
      });
      break;
    }

    case 'build_chair': {
      // 0:08.0-0:10.4: Workshop wide, folding-chair + two-wire-basket cart centered right beside/in front of Goldman
      const wMorph = sm01(cl((lf - 14) / 22));
      const b1 = sm01(cl((lf - 18) / 18));
      const b2 = sm01(cl((lf - 38) / 18));
      C.push({
        p: [11.95, 0, 1.15], ry: 0.45,
        wood: 1 - wMorph,
        wheels: 0,
        b1, b2,
        fill: 0,
      });
      P.push({
        who: 'goldman', p: [11.88, 0, 0.32],
        ...seq(lf, [[0, 'present', 'happy'], [30, 'point', 'grin']]),
        gaze: [11.95, 0.75, 1.15],
      });
      break;
    }

    case 'build_wheels': {
      // 0:10.4-0:12.6: Rubber wheels pop onto the cart bottom + lightbulb moment
      const wheels = sm01(cl((lf - 14) / 16));
      C.push({
        p: [11.95, 0, 1.15], ry: 0.35,
        wood: 0,
        wheels,
        b1: 1, b2: 1,
        fill: 0,
      });
      P.push({
        who: 'goldman', p: [11.88, 0, 0.32],
        ...seq(lf, [[0, 'point', 'grin'], [34, 'proud', 'proud']]),
        gaze: [11.95, 0.65, 1.15],
      });
      if (lf > 32) X.push('bulb');
      break;
    }

    case 'genius': {
      // 0:12.6-0:15.2: Goldman unveils shiny cart inside store; skeptical customers stare back
      C.push({p: [0.0, 0, 0.95], ry: 0.28, fill: 0});
      P.push({
        who: 'goldman', p: [-0.72, 0, 0.85],
        ...seq(lf, [[0, 'present', 'grin'], [36, 'proud', 'proud'], [52, 'shrug', 'worried']]),
        gaze: [0.85, 1.0, 1.0],
      });
      P.push({
        who: 'woman', p: [0.72, 0, 0.98],
        ...seq(lf, [[0, 'idle', 'neutral'], [32, 'cross', 'angry']]),
        gaze: [0.0, 0.85, 0.95],
      });
      break;
    }

    case 'reject_women': {
      // 0:15.2-0:17.3: Visible shopping cart right inside the frame between the two women
      C.push({p: [0.0, 0, 1.05], ry: 0.22, fill: 0});
      P.push({
        who: 'woman', p: [-0.62, 0, 0.98],
        ...seq(lf, [[0, 'lookSide', 'angry'], [22, 'talk', 'angry']]),
        talk: lf >= 22,
        gaze: [0.0, 0.85, 1.05],
      });
      P.push({
        who: 'grandma', p: [0.64, 0, 1.08],
        ...seq(lf, [[0, 'shrug', 'smug'], [30, 'cross', 'angry']]),
        gaze: [0.0, 0.85, 1.05],
      });
      break;
    }

    case 'reject_women2': {
      // 0:17.3-0:19.5: Tighter reaction cut with cart still clearly visible beside them
      C.push({p: [0.0, 0, 1.05], ry: 0.22, fill: 0});
      P.push({
        who: 'woman', p: [-0.58, 0, 0.98],
        act: 'cross', expr: 'angry', talk: lf <= 36,
        gaze: [0.0, 0.85, 1.05],
      });
      P.push({
        who: 'grandma', p: [0.6, 0, 1.08],
        act: 'cross', expr: 'smug',
        gaze: [0.0, 0.85, 1.05],
      });
      break;
    }

    case 'reject_men': {
      // 0:19.5-0:22.4: Visible shopping cart right between the two flexing men (clear of walls!)
      C.push({p: [0.0, 0, 1.05], ry: -0.25, fill: 0});
      P.push({
        who: 'man', p: [-0.68, 0, 1.0],
        ...seq(lf, [[0, 'shrug', 'smug'], [26, 'flex', 'proud'], [58, 'talk', 'grin']]),
        talk: lf >= 32 && lf <= 75,
        gaze: 'cam',
      });
      P.push({
        who: 'shopper2', p: [0.68, 0, 1.05],
        ...seq(lf, [[0, 'cross', 'smug'], [38, 'flex', 'smug']]),
        gaze: [0.0, 0.85, 1.05],
      });
      break;
    }

    case 'dust': {
      // 0:22.4-0:25.5: Cutaway shot of 6 shiny unused carts sitting by the entrance collecting dust/motes!
      C.push(
        {p: [-0.92, 0, 0.72], ry: -Math.PI / 2, dust: 1},
        {p: [0.0, 0, 0.72], ry: -Math.PI / 2, dust: 1},
        {p: [0.92, 0, 0.72], ry: -Math.PI / 2, dust: 1},
        {p: [-0.92, 0, 1.48], ry: -Math.PI / 2, dust: 1},
        {p: [0.0, 0, 1.48], ry: -Math.PI / 2, dust: 1},
        {p: [0.92, 0, 1.48], ry: -Math.PI / 2, dust: 1},
      );
      P.push({
        who: 'goldman', p: [0.0, 0, -0.45],
        act: 'slump', expr: 'sad',
        gaze: [0.0, 0.7, 1.2],
      });
      X.push('weed', 'cal1');
      break;
    }

    case 'turn_worry': {
      // 0:25.5-0:27.5: Tighter angle on Goldman looking worried ("didn't have a bad product")
      C.push({p: [0.75, 0, 1.05], ry: -0.35, dust: 0, fill: 0});
      P.push({
        who: 'goldman', p: [-0.15, 0, 0.95],
        ...seq(lf, [[0, 'slump', 'worried'], [28, 'think', 'neutral']]),
        gaze: 'cam',
      });
      break;
    }

    case 'turn_grin': {
      // 0:27.5-0:29.6: Tight punch-in shifting to scheming grin ("pride problem"!)
      C.push({p: [0.82, 0, 1.05], ry: -0.35, fill: 0});
      P.push({
        who: 'goldman', p: [-0.15, 0, 0.95],
        ...seq(lf, [[0, 'eureka', 'smirk'], [24, 'point', 'grin']]),
        pointUp: lf < 24,
        gaze: 'cam',
      });
      X.push('bulb');
      break;
    }

    case 'hire_ext': {
      // 0:29.6-0:32.7: Pulled-back exterior showing FULL "GROCERY" sign completely uncropped!
      const u = cl(lf / 92);
      const a1 = -0.85 + u * 0.5;
      C.push({p: [a1 + 0.45, 0, 1.2], ry: 0, fill: 0.35, spin: lf * 0.2});
      P.push({
        who: 'youngwoman', p: [a1, 0, 1.2], act: 'push', expr: 'happy',
        hold: {p: [a1 + 0.45, 0, 1.2], ry: 0, id: 0, k: 1},
        view: 'side', dir: 1, pace: 1.15,
      });
      P.push({
        who: 'goldman', p: [0.55, 0, 1.9], act: 'wave', expr: 'happy',
        gaze: 'cam',
      });
      break;
    }

    case 'hire_in1': {
      // 0:32.7-0:35.7: Cut INSIDE — hired actors of every age rolling carts down the aisle
      const u = cl(lf / 91);
      const a1 = -1.05 + u * 0.55;
      const a2 = 1.0 - u * 0.55;
      C.push(
        {p: [a1 + 0.42, 0, 0.35], ry: 0, fill: 0.35, spin: lf * 0.25},
        {p: [a2 - 0.42, 0, 1.15], ry: Math.PI, fill: 0.55, spin: lf * 0.25},
      );
      P.push({
        who: 'youngwoman', p: [a1, 0, 0.35], act: 'push', expr: 'happy',
        hold: {p: [a1 + 0.42, 0, 0.35], ry: 0, id: 0, k: 1},
        view: 'side', dir: 1, pace: 1.2,
      });
      P.push({
        who: 'grandma', p: [a2, 0, 1.15], act: 'push', expr: 'happy',
        hold: {p: [a2 - 0.42, 0, 1.15], ry: Math.PI, id: 1, k: 1},
        view: 'side', dir: -1, pace: 1.05,
      });
      break;
    }

    case 'hire_toss': {
      // 0:35.7-0:38.5: Angle cut showing visible grocery items filling up inside the moving carts!
      const u = cl(lf / 83);
      const fillAmt = 0.25 + u * 0.75;
      C.push(
        {p: [-0.25 + u * 0.35, 0, 0.9], ry: 0.2, fill: fillAmt, spin: lf * 0.22},
        {p: [0.65 - u * 0.2, 0, 0.35], ry: -0.3, fill: 1, spin: lf * 0.18},
      );
      P.push({
        who: 'youngman', p: [-0.72 + u * 0.35, 0, 0.9], act: 'push', expr: 'grin',
        hold: {p: [-0.25 + u * 0.35, 0, 0.9], ry: 0.2, id: 0, k: 1},
        view: 'side', dir: 1, pace: 1.15,
      });
      P.push({
        who: 'grandma', p: [1.05 - u * 0.2, 0, 0.35], act: 'push', expr: 'happy',
        hold: {p: [0.65 - u * 0.2, 0, 0.35], ry: -0.3, id: 1, k: 1},
        view: 'side', dir: -1, pace: 1.0,
      });
      break;
    }

    case 'hire_greet': {
      // 0:38.5-0:42.3: Greeter hands a cart to delighted newcomer while filled carts roll past behind
      const u = cl(lf / 113);
      C.push(
        {p: [0.05, 0, 1.55], ry: 0.1, fill: 0},
        {p: [-0.15 + u * 0.3, 0, 0.25], ry: 0, fill: 1, spin: lf * 0.18},
      );
      P.push({
        who: 'goldman', p: [-0.58, 0, 1.55],
        ...seq(lf, [[0, 'present', 'grin'], [38, 'talk', 'happy']]),
        talk: lf >= 38,
        gaze: [0.65, 1.0, 1.5],
      });
      P.push({
        who: 'woman', p: [0.68 - u * 0.08, 0, 1.5],
        ...seq(lf, [[0, 'bounce', 'surprised'], [42, 'present', 'grin']]),
        gaze: [-0.58, 1.0, 1.55],
      });
      P.push({
        who: 'grandma', p: [-0.58 + u * 0.3, 0, 0.25], act: 'push', expr: 'happy',
        hold: {p: [-0.15 + u * 0.3, 0, 0.25], ry: 0, id: 1, k: 1},
        view: 'side', dir: 1, pace: 1.0,
      });
      break;
    }

    case 'rush_fight': {
      // 0:42.3-0:45.2: CROWDED climax — 6 shoppers actively reaching/tugging over 3 shiny shopping carts!
      const j = Math.sin(lf * 0.38) * 0.05;
      const j2 = Math.cos(lf * 0.42) * 0.05;
      C.push(
        {p: [-0.62 + j, 0, 1.1], ry: 0.25, fill: 1, spin: lf * 0.35},
        {p: [0.12 - j2, 0, 1.35], ry: -0.15, fill: 1, spin: lf * 0.35},
        {p: [0.78 + j, 0, 1.0], ry: -0.4, fill: 1, spin: lf * 0.35},
      );
      P.push(
        {who: 'woman', p: [-1.05 + j, 0, 0.95], act: 'cheer', expr: 'surprised', gaze: [-0.62, 0.9, 1.1]},
        {who: 'man', p: [-0.28 - j2, 0, 0.62], act: 'point', expr: 'angry', gaze: [-0.62, 0.9, 1.1]},
        {who: 'grandma', p: [0.42 + j, 0, 0.65], act: 'cheer', expr: 'grin', gaze: [0.12, 0.9, 1.35]},
        {who: 'shopper', p: [-0.65 + j2, 0, 0.15], act: 'bounce', expr: 'happy', gaze: [0.12, 0.9, 1.35]},
        {who: 'shopper2', p: [1.18 - j, 0, 0.55], act: 'flex', expr: 'rage', gaze: [0.78, 0.9, 1.0]},
        {who: 'youngman', p: [0.22 - j, 0, 0.05], act: 'present', expr: 'surprised', gaze: [0.78, 0.9, 1.0]},
      );
      X.push('cal3', 'coins');
      break;
    }

    case 'payoff_cart': {
      // 0:45.2-0:46.8: Victorious Goldman beside a full cart with coins raining behind
      C.push({p: [0.68, 0, 1.0], ry: -0.3, fill: 1});
      P.push({
        who: 'goldman', p: [-0.15, 0, 0.9],
        act: 'proud', expr: 'proud',
        gaze: 'cam',
      });
      X.push('coins', 'cal3');
      break;
    }

    case 'payoff_wink': {
      // 0:46.8-0:48.8: Final punchline — tight victorious grin/wink at the viewer!
      C.push({p: [0.78, 0, 1.05], ry: -0.35, fill: 1});
      P.push({
        who: 'goldman', p: [0.0, 0, 0.85],
        ...seq(lf, [[0, 'wink', 'wink'], [28, 'present', 'grin']]),
        gaze: 'cam',
      });
      X.push('coins');
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: C,
    extra: X,
    cars: K,
    meters: Mt,
    things: {},
    clock: 9 + f / 30 / 120,
    nStoryCars: K.length,
  };
}
