// V3 Cinematic gliding camera takes for 02_shopping_cart:
// non-stop low-angle sweeps, orbital arcs, crane dips/rises, foreground doorway parallax, and dynamic subject-locked DOF.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'low-angle doorway fly-in parallax gliding past the open doorframe into active cart pushers',
    keys: [K(R.hook, ['youngwoman', 'youngman', 'goldman'], 'FS', -8, 3, 46, {arc: 14, crane: 4, push: 1.18, settle: [0.08, 0.35], ease: 'out', dof: 18})],
  },
  {
    name: 'problem_shop',
    why: 'sweeping low glide past shelf corner toward struggling shopper',
    keys: [K(R.problem_shop, ['woman', 'shopper'], 'FS', -6, 3, 44, {arc: 10, crane: 3, push: 1.12, dof: 18})],
  },
  {
    name: 'problem_gold',
    why: 'ease-out push-in on Goldman noticing the problem',
    keys: [K(R.problem_gold, 'goldman', 'MCU', 8, 2, 38, {arc: -10, crane: 3, push: 1.14, settle: [0.06, 0.25], ease: 'out', dof: 26})],
  },
  {
    name: 'build_chair',
    why: 'workshop crane glide showing Goldman and folding-chair cart build',
    keys: [K(R.build_chair, 'goldman', 'FS', -4, 7, 44, {arc: 8, crane: -2, push: 1.06, sy: 0.04, occOK: true, dof: 18})],
  },
  {
    name: 'build_wheels',
    why: 'low orbital arc as wheels pop onto the cart bottom',
    keys: [K(R.build_wheels, 'goldman', 'FS', 6, 4, 42, {arc: -10, crane: 2, push: 1.08, occOK: true, dof: 20})],
  },
  {
    name: 'genius',
    why: 'smooth orbital glide unveiling the cart to skeptical shopper',
    keys: [K(R.genius, ['goldman', 'woman'], 'FS', -7, 4, 46, {arc: 12, crane: 3, push: 1.1, dof: 18})],
  },
  {
    name: 'reject_women',
    why: 'gliding mid two-shot with creamy lens blur locked on the two women and visible cart',
    keys: [K(R.reject_women, ['woman', 'grandma'], 'FS', -9, 4, 46, {arc: 12, crane: 2, push: 1.1, dof: 24})],
  },
  {
    name: 'reject_women2',
    why: 'tighter orbital reaction push on women rejecting the stroller-like cart',
    keys: [K(R.reject_women2, ['woman', 'grandma'], 'MS', 6, 3, 42, {arc: -10, crane: 2, push: 1.12, ease: 'out', dof: 26})],
  },
  {
    name: 'reject_men',
    why: 'low sweeping arc across the two flexing men with visible cart between them',
    keys: [K(R.reject_men, ['man', 'shopper2'], 'FS', -8, 3, 48, {arc: 14, crane: 3, push: 1.1, dof: 20})],
  },
  {
    name: 'dust',
    why: 'crane dip across unused carts collecting dust',
    keys: [K(R.dust, 'goldman', 'FS', -6, 7, 44, {arc: 10, crane: -3, push: 1.05, sy: 0.06, occOK: true, dof: 18})],
  },
  {
    name: 'turn_worry',
    why: 'gentle orbital drift on Goldman worried',
    keys: [K(R.turn_worry, 'goldman', 'MCU', -10, 5, 40, {arc: 8, crane: -2, push: 1.1, dof: 26})],
  },
  {
    name: 'turn_grin',
    why: 'fast ease-out punch-in on Goldman scheming grin ("pride problem")',
    keys: [K(R.turn_grin, 'goldman', 'MCU', 8, 2, 38, {arc: -10, crane: 2, push: 1.14, settle: [0.07, 0.22], ease: 'out', dof: 28})],
  },
  {
    name: 'hire_ext',
    why: 'smooth doorway glide revealing Goldman waving beside filled cart',
    keys: [K(R.hire_ext, 'goldman', 'WS', -8, 7, 46, {arc: 10, crane: 3, push: 1.06, sy: -0.06, dof: 14})],
  },
  {
    name: 'hire_in1',
    why: 'gliding aisle sweep with hired actors rolling carts',
    keys: [K(R.hire_in1, ['youngwoman', 'grandma'], 'FS', -8, 5, 46, {arc: 14, crane: 3, push: 1.12, dof: 18})],
  },
  {
    name: 'hire_toss',
    why: 'orbital angle cut showing visible groceries filling moving carts',
    keys: [K(R.hire_toss, ['youngman', 'grandma'], 'FS', 8, 4, 46, {arc: -12, crane: 3, push: 1.12, dof: 20})],
  },
  {
    name: 'hire_greet',
    why: 'gentle dolly arc as Goldman greets newcomer inside doorway',
    keys: [K(R.hire_greet, ['goldman', 'woman'], 'FS', -6, 5, 46, {arc: 10, crane: 2, push: 1.12, dof: 20})],
  },
  {
    name: 'rush_fight',
    why: 'dynamic low-angle sweeping climax glide across crowded 6-shopper cart fight',
    keys: [K(R.rush_fight, ['woman', 'man', 'grandma', 'shopper2'], 'FS', -10, 3, 58, {arc: 16, crane: 5, push: 1.05, settle: [0.07, 0.24], ease: 'out', occOK: true, dof: 18})],
  },
  {
    name: 'payoff_cart',
    why: 'victorious low orbital rise beside full cart with coins raining behind',
    keys: [K(R.payoff_cart, 'goldman', 'MS', -8, 3, 42, {arc: 12, crane: 3, push: 1.12, dof: 24})],
  },
  {
    name: 'payoff_wink',
    why: 'final punchline fast ease-out punch-in on Goldman wink and grin',
    keys: [K(R.payoff_wink, 'goldman', 'MCU', -4, 2, 36, {arc: 8, crane: 2, push: 1.16, settle: [0.06, 0.2], ease: 'out', dof: 30})],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
