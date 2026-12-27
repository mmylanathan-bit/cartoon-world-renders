// V2 Camera takes for 02_shopping_cart: every shot 2.0-3.1s max with continuous subtle push/pan/orbit.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'fast push-in on strangers actively rolling empty carts across the aisle',
    keys: [K(R.hook, ['youngwoman', 'youngman', 'goldman'], 'FS', 0, 7, 46, {push: 1.18, settle: [0.07, 0.28]})],
  },
  {
    name: 'problem_shop',
    why: 'clean center-aisle shot of shopper struggling with heavy overflowing basket (no doorway wall)',
    keys: [K(R.problem_shop, ['woman', 'shopper'], 'FS', 0, 5, 44, {push: 1.12, arc: 4})],
  },
  {
    name: 'problem_gold',
    why: 'Goldman watches and gets a spark',
    keys: [K(R.problem_gold, 'goldman', 'MCU', 6, 4, 38, {push: 1.12, arc: -4})],
  },
  {
    name: 'build_chair',
    why: 'workshop pulled back with folding-chair + two-wire-basket cart centered in front of Goldman',
    keys: [K(R.build_chair, 'goldman', 'FS', 0, 6, 44, {push: 1.04, sy: 0.04, occOK: true})],
  },
  {
    name: 'build_wheels',
    why: 'closer workshop angle as wheels pop onto the cart bottom',
    keys: [K(R.build_wheels, 'goldman', 'FS', -4, 6, 42, {push: 1.06, occOK: true})],
  },
  {
    name: 'genius',
    why: 'Goldman unveils the shiny cart to skeptical shopper',
    keys: [K(R.genius, ['goldman', 'woman'], 'FS', 0, 6, 46, {push: 1.08, arc: 4})],
  },
  {
    name: 'reject_women',
    why: 'two women with visible shopping cart between them',
    keys: [K(R.reject_women, ['woman', 'grandma'], 'FS', 0, 5, 48, {push: 1.08, arc: -3})],
  },
  {
    name: 'reject_women2',
    why: 'closer reaction angle on women rejecting the stroller-like cart',
    keys: [K(R.reject_women2, ['woman', 'grandma'], 'MS', -6, 4, 44, {push: 1.1})],
  },
  {
    name: 'reject_men',
    why: 'two flexing men with visible shopping cart right between them',
    keys: [K(R.reject_men, ['man', 'shopper2'], 'FS', 0, 5, 50, {push: 1.08, arc: 4})],
  },
  {
    name: 'dust',
    why: 'cutaway shot of 6 shiny unused carts sitting by the entrance collecting dust',
    keys: [K(R.dust, 'goldman', 'FS', 0, 5, 44, {push: 1.05, sy: 0.14, occOK: true})],
  },
  {
    name: 'turn_worry',
    why: 'tighter angle on Goldman worried',
    keys: [K(R.turn_worry, 'goldman', 'MCU', -10, 5, 40, {push: 1.09})],
  },
  {
    name: 'turn_grin',
    why: 'tight punch-in shifting into scheming grin ("pride problem")',
    keys: [K(R.turn_grin, 'goldman', 'MCU', 6, 3, 38, {push: 1.1, settle: [0.05, 0.22]})],
  },
  {
    name: 'hire_ext',
    why: 'pulled-back exterior showing FULL GROCERY sign completely uncropped',
    keys: [K(R.hire_ext, 'goldman', 'WS', -6, 10, 46, {push: 1.04, sy: -0.06})],
  },
  {
    name: 'hire_in1',
    why: 'cut inside at ~0:33: hired actors rolling carts down the aisle',
    keys: [K(R.hire_in1, ['youngwoman', 'grandma'], 'FS', 0, 7, 48, {push: 1.1, arc: -4})],
  },
  {
    name: 'hire_toss',
    why: 'angle cut showing visible groceries filling moving carts',
    keys: [K(R.hire_toss, ['youngman', 'grandma'], 'FS', -8, 6, 46, {push: 1.1, arc: 5})],
  },
  {
    name: 'hire_greet',
    why: 'Goldman greets newcomer handing her a cart inside the doorway',
    keys: [K(R.hire_greet, ['goldman', 'woman'], 'FS', 0, 6, 46, {push: 1.1})],
  },
  {
    name: 'rush_fight',
    why: 'crowded 6-shopper climax reaching and tugging over 3 shopping carts',
    keys: [K(R.rush_fight, ['woman', 'man', 'grandma', 'shopper2'], 'FS', 0, 8, 58, {push: 1.05, settle: [0.05, 0.2], occOK: true})],
  },
  {
    name: 'payoff_cart',
    why: 'victorious Goldman beside full cart with coins raining behind',
    keys: [K(R.payoff_cart, 'goldman', 'MS', -6, 4, 42, {push: 1.1})],
  },
  {
    name: 'payoff_wink',
    why: 'final punchline tight grin and wink directly at camera',
    keys: [K(R.payoff_wink, 'goldman', 'MCU', 0, 3, 36, {push: 1.14, settle: [0.05, 0.22]})],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
