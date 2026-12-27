// Staging for 03_fake_sun (Viganella, Italy mountain sun mirror — 22 shots).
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
  beam: number;
  mirrorTilt: number;
  showSwitch: boolean;
};

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [];
  const C: CartP[] = [];
  const X: string[] = [];
  let beam = 0;
  let mirrorTilt = 0;
  let showSwitch = false;

  switch (s.name) {
    case 'open_sq': {
      // Dark shadowed Italian mountain square opening with tall cliffs behind
      P.push(
        {who: 'preacher', p: [0.0, 0, -0.35], ...seq(lf, [[0, 'think', 'worried'], [32, 'point', 'proud']]), pointUp: lf >= 32, gaze: 'cam'},
        {who: 'woman', p: [-1.35, 0, -1.6], act: 'slump', expr: 'tired', gaze: [0, 1, -0.35]},
        {who: 'rancher', p: [1.35, 0, -1.8], act: 'slump', expr: 'sad', gaze: [0, 1, -0.35]},
      );
      break;
    }

    case 'open_peak': {
      // Tease giant mirror on snowy opposite peak
      mirrorTilt = Math.sin(lf * 0.05) * 0.15;
      P.push({who: 'preacher', p: [-1.45 + 20, 0, 2.25], act: 'proud', expr: 'smirk', gaze: [20, 2.6, -0.4]});
      break;
    }

    case 'winter_dark': {
      // Village of 200 trapped in darkness
      P.push(
        {who: 'woman', p: [-0.95, 0, -0.4], act: 'slump', expr: 'sad'},
        {who: 'grandma', p: [0.0, 0, -0.9], act: 'tired', expr: 'tired'},
        {who: 'man', p: [1.0, 0, -0.35], act: 'cross', expr: 'worried'},
        {who: 'rancher', p: [-2.05, 0, -1.9], act: 'slump', expr: 'sad'},
      );
      break;
    }

    case 'eighty_three': {
      // Shivering villagers waiting for sun
      P.push(
        {who: 'grandma', p: [-0.55, 0, 0.0], act: 'slump', expr: 'sad', gaze: 'cam'},
        {who: 'shopper', p: [0.6, 0, -0.2], act: 'tired', expr: 'worried', gaze: 'cam'},
      );
      break;
    }

    case 'cliffs_block': {
      // Looking up at towering jagged cliffs blocking sunlight
      P.push(
        {who: 'preacher', p: [0.0, 0, 0.45], act: 'lookSide', expr: 'worried', gaze: [0, 8, -14]},
        {who: 'magee', p: [1.1, 0, 0.15], act: 'think', expr: 'neutral', gaze: [0, 8, -14]},
      );
      break;
    }

    case 'square_froze': {
      // Cold square & frozen fountain behind
      P.push(
        {who: 'man', p: [-0.65, 0, -0.6], act: 'cross', expr: 'angry', gaze: [0, 0.8, -4.6]},
        {who: 'woman', p: [0.7, 0, -0.5], act: 'slump', expr: 'sad', gaze: [0, 0.8, -4.6]},
      );
      break;
    }

    case 'mayor_ask': {
      // Mayor tells architect: "Bring the sun down here."
      P.push(
        {who: 'preacher', p: [-0.65, 0, 0.0], ...seq(lf, [[0, 'point', 'proud'], [35, 'talk', 'grin']]), talk: lf >= 20, pointUp: true, gaze: [0.7, 1.0, 0.0]},
        {who: 'magee', p: [0.72, 0, 0.05], ...seq(lf, [[0, 'idle', 'surprised'], [36, 'think', 'smirk']]), gaze: [-0.65, 1.0, 0.0]},
      );
      break;
    }

    case 'laugh_wide': {
      // Whole town bursts out laughing
      P.push(
        {who: 'man', p: [-1.05, 0, 0.0], act: 'point', expr: 'grin', gaze: [0, 1, 0]},
        {who: 'woman', p: [-0.1, 0, -0.35], act: 'cheer', expr: 'smug', gaze: [0, 1, 0]},
        {who: 'shopper2', p: [0.95, 0, 0.05], act: 'flex', expr: 'grin', gaze: [0, 1, 0]},
      );
      break;
    }

    case 'laugh_cu': {
      // Close-up laughing mockers: "What are you gonna do, move the mountain?"
      P.push(
        {who: 'man', p: [-0.55, 0, 0.2], act: 'point', expr: 'smug', talk: true, gaze: 'cam'},
        {who: 'shopper2', p: [0.55, 0, 0.25], act: 'shrug', expr: 'grin', gaze: 'cam'},
      );
      break;
    }

    case 'contest': {
      // Design entered a regional contest and lost
      P.push(
        {who: 'preacher', p: [-0.5, 0, 0.0], ...seq(lf, [[0, 'present', 'proud'], [52, 'slump', 'sad']]), gaze: 'cam'},
        {who: 'magee', p: [0.65, 0, 0.15], ...seq(lf, [[0, 'idle', 'neutral'], [52, 'slump', 'worried']]), gaze: 'cam'},
      );
      break;
    }

    case 'mockers2': {
      // "Nice try, sun guy."
      P.push(
        {who: 'woman', p: [-0.55, 0, 0.25], act: 'point', expr: 'smug', talk: lf >= 30, gaze: 'cam'},
        {who: 'man', p: [0.55, 0, 0.25], act: 'cross', expr: 'grin', gaze: 'cam'},
      );
      break;
    }

    case 'plan_smirk': {
      // Mayor already had a plan!
      P.push(
        {who: 'preacher', p: [0.0, 0, 0.1], ...seq(lf, [[0, 'think', 'smirk'], [26, 'eureka', 'grin']]), pointUp: lf >= 26, gaze: 'cam'},
      );
      X.push('bulb');
      break;
    }

    case 'analogy_hand': {
      // Hand-mirror analogy stage (x = -18): cozy stone room, tilting brass mirror
      mirrorTilt = Math.sin(lf * 0.09) * 0.4;
      P.push(
        {who: 'magee', p: [-18 - 1.32, 0, 0.55], ...seq(lf, [[0, 'present', 'happy'], [35, 'point', 'grin']]), gaze: [-17.9, 1.28, 0.35]},
      );
      break;
    }

    case 'analogy_beam': {
      // Flashlight bouncing bright beam onto single crisp wall spotlight
      mirrorTilt = 0.2 + Math.sin(lf * 0.1) * 0.38;
      P.push(
        {who: 'magee', p: [-18 - 1.35, 0, 0.55], act: 'point', expr: 'grin', gaze: [-16.85, 1.85, -1.95]},
      );
      break;
    }

    case 'peak_mirror': {
      // Giant motorized steel mirror on snowy peak: characters forward & separated so caption sits cleanly below waists/feet
      mirrorTilt = Math.sin(lf * 0.06) * 0.18;
      P.push(
        {who: 'preacher', p: [20 - 1.8, 0, 2.75], act: 'proud', expr: 'grin', gaze: [20, 3.0, -0.6]},
        {who: 'magee', p: [20 + 1.8, 0, 2.75], act: 'present', expr: 'happy', gaze: [20, 3.0, -0.6]},
      );
      break;
    }

    case 'motor_turn': {
      // Motors rotating it against the spin of the Earth
      mirrorTilt = -0.35 + cl(lf / 75) * 0.85;
      P.push(
        {who: 'magee', p: [20 - 1.3, 0, 2.0], act: 'point', expr: 'proud', gaze: [20, 1.4, -0.4]},
      );
      break;
    }

    case 'beam_lock': {
      // Giant golden beam locked onto the square all day
      mirrorTilt = 0.32;
      P.push(
        {who: 'preacher', p: [20 - 1.35, 0, 2.3], act: 'present', expr: 'grin', gaze: [20, 2.8, 0.0]},
      );
      break;
    }

    case 'flip_switch': {
      // One winter morning they flipped the switch!
      showSwitch = true;
      beam = lf >= 45 ? sm01(cl((lf - 45) / 14)) : 0;
      P.push(
        {who: 'preacher', p: [0.0, 0, 0.85], ...seq(lf, [[0, 'present', 'surprised'], [42, 'eureka', 'grin']]), gaze: [0.78, 1.2, 0.85]},
      );
      break;
    }

    case 'sun_slam': {
      // Glowing patch of sunlight slams straight down onto the frozen cobblestones!
      beam = Math.min(1, 0.5 + sm01(cl(lf / 16)) * 0.5);
      P.push(
        {who: 'preacher', p: [0.0, 0, 0.35], act: 'cheer', expr: 'grin', gaze: 'cam'},
        {who: 'woman', p: [-1.15, 0, 0.55], act: 'cheer', expr: 'surprised', gaze: [0, 1.5, 0.35]},
        {who: 'man', p: [1.18, 0, 0.5], act: 'cheer', expr: 'happy', gaze: [0, 1.5, 0.35]},
      );
      break;
    }

    case 'party_light': {
      // The village threw a party in the light!
      beam = 1;
      P.push(
        {who: 'preacher', p: [0.0, 0, 0.1], act: 'cheer', expr: 'grin', gaze: 'cam'},
        {who: 'woman', p: [-0.75, 0, 0.45], act: 'bounce', expr: 'happy', gaze: [0, 1, 0.1]},
        {who: 'man', p: [0.75, 0, 0.4], act: 'cheer', expr: 'grin', gaze: [0, 1, 0.1]},
        {who: 'grandma', p: [-1.95, 0, -0.55], act: 'wave', expr: 'happy', gaze: [0, 1, 0.1]},
        {who: 'youngman', p: [1.95, 0, -0.5], act: 'bounce', expr: 'happy', gaze: [0, 1, 0.1]},
      );
      break;
    }

    case 'bounce_sky': {
      // Wide shot showing golden beam illuminating the whole village square
      beam = 1;
      P.push(
        {who: 'preacher', p: [0.0, 0, 0.3], act: 'present', expr: 'proud', gaze: 'cam'},
        {who: 'woman', p: [-1.2, 0, 0.6], act: 'wave', expr: 'happy'},
        {who: 'man', p: [1.2, 0, 0.6], act: 'cheer', expr: 'grin'},
      );
      break;
    }

    case 'payoff_end': {
      // Final victorious mayor wink in the golden glow
      beam = 1;
      P.push(
        {who: 'preacher', p: [0.0, 0, 0.45], ...seq(lf, [[0, 'wink', 'wink'], [26, 'proud', 'grin']]), gaze: 'cam'},
      );
      break;
    }
  }

  autoGaze(P, []);
  return {
    people: P,
    carts: C,
    extra: X,
    cars: [],
    meters: [],
    things: {},
    clock: 9 + f / 30 / 120,
    nStoryCars: 0,
    beam,
    mirrorTilt,
    showSwitch,
  };
}
