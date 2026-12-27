// Staging for 02_shopping_cart: Sylvan Goldman's folding shopping cart (Oklahoma City, 1937).
import {TOTAL, shotAt, sm01, type V3} from '../../engine/core/clock';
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
      // Opening hook: two strangers push EMPTY chrome carts inside the doorway while Goldman watches proudly
      const u = cl(lf / 112);
      const x1 = -0.95 + u * 0.18;
      const x2 = 0.95 - u * 0.18;
      C.push({p: [x1 + 0.42, 0, 0.9], ry: 0, fill: 0, spin: lf * 0.12});
      C.push({p: [x2 - 0.42, 0, 0.95], ry: Math.PI, fill: 0, spin: lf * 0.12});
      P.push({
        who: 'youngwoman', p: [x1, 0, 0.9], act: 'push', expr: 'happy',
        hold: {p: [x1 + 0.42, 0, 0.9], ry: 0, id: 0, k: 1},
        view: 'side', dir: 1, pace: 0.95,
      });
      P.push({
        who: 'youngman', p: [x2, 0, 0.95], act: 'push', expr: 'neutral',
        hold: {p: [x2 - 0.42, 0, 0.95], ry: Math.PI, id: 1, k: 1},
        view: 'side', dir: -1, pace: 0.9,
      });
      P.push({
        who: 'goldman', p: [0.0, 0, -0.55],
        ...seq(lf, [[0, 'cross', 'smug'], [45, 'present', 'grin']]),
        gaze: 'cam',
      });
      break;
    }

    case 'problem': {
      // Shoppers lugging heavy hand baskets, tired & sweating; Goldman notices cleanly behind center
      const u = cl(lf / 127);
      P.push({
        who: 'woman', p: [-1.15 + u * 0.2, 0, 1.05],
        ...seq(lf, [[0, 'tiredWalk', 'tired'], [55, 'slump', 'sad']]),
        basket: true, sweat: true, view: 'front',
      });
      P.push({
        who: 'shopper', p: [1.3 + u * 0.05, 0, 1.0],
        ...seq(lf, [[0, 'tiredWalk', 'worried'], [70, 'tired', 'tired']]),
        basket: true, sweat: true, view: 'front',
      });
      P.push({
        who: 'goldman', p: [-0.05, 0, -0.35],
        ...seq(lf, [[0, 'idle', 'neutral'], [30, 'think', 'surprised'], [85, 'eureka', 'smirk']]),
        gaze: [-0.8, 1.0, 1.1],
      });
      break;
    }

    case 'build': {
      // Workshop (x=12): wooden folding chair magically morphs into chrome cart with wheels + two baskets
      const wMorph = sm01(cl((lf - 18) / 20));     // wood -> chrome frame
      const wheels = sm01(cl((lf - 80) / 14));     // wheels pop on ("slapped wheels on the bottom")
      const b1 = sm01(cl((lf - 24) / 18));         // first basket drops in
      const b2 = sm01(cl((lf - 44) / 18));         // second basket drops in
      C.push({
        p: [12.15, 0, 0.9], ry: 0.35,
        wood: 1 - wMorph,
        wheels,
        b1, b2,
        fill: 0,
      });
      P.push({
        who: 'goldman', p: [11.35, 0, 0.95],
        ...seq(lf, [[0, 'think', 'neutral'], [20, 'present', 'happy'], [75, 'point', 'grin'], [105, 'proud', 'proud']]),
        gaze: [12.15, 0.8, 0.9],
      });
      if (lf > 105) X.push('bulb');
      break;
    }

    case 'genius': {
      // Back in the store: Goldman proudly unveils the shiny cart; skeptical crowd stares back
      C.push({p: [-0.05, 0, 0.9], ry: 0.25, fill: 0});
      P.push({
        who: 'goldman', p: [-0.95, 0, 0.85],
        ...seq(lf, [[0, 'present', 'grin'], [38, 'proud', 'proud'], [52, 'shrug', 'worried']]),
        gaze: [1.0, 1.0, 1.1],
      });
      P.push({
        who: 'woman', p: [0.95, 0, 1.05],
        ...seq(lf, [[0, 'idle', 'neutral'], [35, 'cross', 'angry']]),
        gaze: [-0.1, 0.9, 0.9],
      });
      P.push({
        who: 'man', p: [1.65, 0, 1.5],
        ...seq(lf, [[0, 'idle', 'neutral'], [40, 'cross', 'smug']]),
        gaze: [-0.1, 0.9, 0.9],
      });
      break;
    }

    case 'reject_women': {
      // Close on woman & grandma rejecting the "baby stroller"
      C.push({p: [-0.85, 0, 1.05], ry: 0.2, fill: 0});
      P.push({
        who: 'woman', p: [0.25, 0, 1.05],
        ...seq(lf, [[0, 'lookSide', 'angry'], [25, 'talk', 'angry'], [75, 'cross', 'smug']]),
        talk: lf >= 25 && lf <= 95,
        gaze: [-0.85, 0.9, 1.05],
      });
      P.push({
        who: 'grandma', p: [1.15, 0, 1.3],
        ...seq(lf, [[0, 'shrug', 'smug'], [45, 'cross', 'angry']]),
        gaze: [-0.85, 0.9, 1.05],
      });
      P.push({
        who: 'goldman', p: [-1.75, 0, 0.85],
        act: 'slump', expr: 'worried',
        gaze: [0.25, 1.0, 1.05],
      });
      break;
    }

    case 'reject_men': {
      // Man waves it off and flexes proudly right in center of the open doorway (clear of storefront windows)
      C.push({p: [-0.85, 0, 1.05], ry: 0.3, fill: 0});
      P.push({
        who: 'man', p: [-0.25, 0, 1.0],
        ...seq(lf, [[0, 'shrug', 'smug'], [26, 'flex', 'proud'], [55, 'talk', 'grin']]),
        talk: lf >= 32 && lf <= 80,
        gaze: 'cam',
      });
      P.push({
        who: 'shopper2', p: [0.55, 0, 1.05],
        act: 'cross', expr: 'smug',
        gaze: [-0.85, 0.9, 1.05],
      });
      break;
    }

    case 'dust': {
      // Row of untouched carts sitting by the door collecting dust + tumbleweed rolling past
      C.push(
        {p: [-1.15, 0, 1.5], ry: -Math.PI / 2, dust: 1},
        {p: [-0.25, 0, 1.5], ry: -Math.PI / 2, dust: 1},
        {p: [0.65, 0, 1.5], ry: -Math.PI / 2, dust: 1},
        {p: [1.55, 0, 1.5], ry: -Math.PI / 2, dust: 1},
      );
      P.push({
        who: 'goldman', p: [0.0, 0, 0.25],
        ...seq(lf, [[0, 'slump', 'sad'], [65, 'think', 'tired']]),
        gaze: [0.0, 0.8, 1.5],
      });
      X.push('weed', 'cal1');
      break;
    }

    case 'turn': {
      // Lightbulb realization: "You see, Goldman didn't have a bad product — he had a pride problem."
      C.push({p: [0.9, 0, 1.0], ry: -0.35, dust: 0, fill: 0});
      P.push({
        who: 'goldman', p: [-0.25, 0, 1.05],
        ...seq(lf, [[0, 'think', 'neutral'], [24, 'eureka', 'surprised'], [52, 'point', 'grin']]),
        pointUp: lf >= 24 && lf < 52,
        gaze: 'cam',
      });
      X.push('bulb');
      break;
    }

    case 'hire': {
      // Bustling store: hired actors of every age roll filled carts smoothly; Goldman greets a newcomer inside doorway
      const u = cl(lf / 380);
      const a1 = -1.65 + u * 0.55;
      const a2 = 0.85 - u * 0.55;
      const fillAmt = sm01(cl((lf - 140) / 140));
      C.push(
        {p: [a1 + 0.52, 0, 0.15], ry: 0, fill: fillAmt, spin: lf * 0.14},
        {p: [a2 - 0.52, 0, 0.65], ry: Math.PI, fill: Math.min(1, fillAmt + 0.25), spin: lf * 0.14},
        {p: [0.05, 0, 2.05], ry: 0.1, fill: 0},
      );
      P.push({
        who: 'youngwoman', p: [a1, 0, 0.15], act: 'push', expr: 'happy',
        hold: {p: [a1 + 0.52, 0, 0.15], ry: 0, id: 0, k: 1},
        view: 'side', dir: 1, pace: 1.0,
      });
      P.push({
        who: 'grandma', p: [a2, 0, 0.65], act: 'push', expr: 'happy',
        hold: {p: [a2 - 0.52, 0, 0.65], ry: Math.PI, id: 1, k: 1},
        view: 'side', dir: -1, pace: 0.9,
      });
      // Greeter + newcomer clearly visible inside the open doorway
      P.push({
        who: 'goldman', p: [-0.62, 0, 2.05],
        ...seq(lf, [[0, 'wave', 'happy'], [160, 'present', 'grin'], [260, 'talk', 'happy']]),
        talk: lf >= 270 && lf <= 370,
        gaze: [0.72, 1.0, 2.0],
      });
      P.push({
        who: 'woman', p: [0.78 - u * 0.08, 0, 2.0],
        ...seq(lf, [[0, 'idle', 'surprised'], [220, 'bounce', 'happy'], [300, 'present', 'grin']]),
        gaze: [-0.62, 1.0, 2.05],
      });
      break;
    }

    case 'rush': {
      // Payoff: shoppers rush for carts! Coins rain in the back, Goldman winks & grins at camera
      const zShift = Math.sin(lf * 0.08) * 0.12;
      C.push(
        {p: [-0.75, 0, 1.0 + zShift], ry: 0.3, fill: 1, spin: lf * 0.18},
        {p: [0.85, 0, 1.1 - zShift], ry: -0.35, fill: 1, spin: lf * 0.18},
      );
      P.push({
        who: 'woman', p: [-1.45, 0, 1.05],
        act: 'cheer', expr: 'grin',
        gaze: [-0.75, 0.9, 1.0],
      });
      P.push({
        who: 'man', p: [1.5, 0, 1.1],
        act: 'cheer', expr: 'happy',
        gaze: [0.85, 0.9, 1.1],
      });
      P.push({
        who: 'goldman', p: [0.05, 0, 0.35],
        ...seq(lf, [[0, 'proud', 'proud'], [70, 'wink', 'wink'], [130, 'present', 'grin']]),
        gaze: 'cam',
      });
      X.push('cal3', 'coins');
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
