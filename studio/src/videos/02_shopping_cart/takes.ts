// Camera takes for 02_shopping_cart: one continuous take per shot, smooth push-ins and arcs.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  cartW: [[12.35, 0.65, 1.05], [0.45, 0.65, 0.45]],
  cartRow: [[0.2, 0.6, 1.5], [1.9, 0.65, 0.55]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'establishing wide inside grocery lobby: hired shoppers push empty carts while Goldman grins',
    keys: [
      K(R.hook, ['youngwoman', 'youngman', 'goldman'], 'FS', 0, 7, 46, {push: 1.06, settle: [0.04, 0.3]}),
    ],
  },
  {
    name: 'problem',
    why: 'tired shoppers lugging heavy baskets, push in toward Goldman thinking',
    keys: [
      K(R.problem, ['woman', 'shopper', 'goldman'], 'FS', -12, 8, 42, {push: 1.06}),
      K(R.problem + 2.2, 'goldman', 'MCU', 8, 5, 38, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'build',
    why: 'workshop magic: folding chair transforms into chrome wheeled cart with two baskets',
    keys: [
      K(R.build, ['goldman'], 'FS', 0, 6, 74, {push: 1.04, sx: -0.14}),
    ],
  },
  {
    name: 'genius',
    why: 'Goldman unveils the cart; arc to skeptical customers',
    keys: [
      K(R.genius, ['goldman', 'woman', 'man'], 'FS', 10, 7, 44, {push: 1.06}),
    ],
  },
  {
    name: 'reject_women',
    why: 'woman and grandma dismiss the stroller-like cart',
    keys: [
      K(R.reject_women, ['woman', 'grandma'], 'MS', -16, 6, 40, {push: 1.07}),
    ],
  },
  {
    name: 'reject_men',
    why: 'strong worker flexes proudly inside the doorway (clear of storefront windows)',
    keys: [
      K(R.reject_men, ['man', 'shopper2'], 'FS', 0, 5, 44, {push: 1.06}),
    ],
  },
  {
    name: 'dust',
    why: 'row of untouched carts collecting dust while Goldman slumps',
    keys: [
      K(R.dust, ['goldman'], 'FS', 0, 5, 54, {push: 1.06, occOK: true}),
    ],
  },
  {
    name: 'turn',
    why: 'eureka close-up on Goldman with lightbulb',
    keys: [
      K(R.turn, 'goldman', 'MCU', -10, 4, 38, {push: 1.12, settle: [0.06, 0.3]}),
    ],
  },
  {
    name: 'hire',
    why: 'bustling store: hired actors roll filled carts, then push in to greeter scene inside doorway',
    keys: [
      K(R.hire, ['youngwoman', 'grandma', 'goldman'], 'WS', -10, 12, 46, {push: 1.05}),
      K(R.hire + 6.5, ['goldman', 'woman'], 'FS', 0, 7, 44, {move: 'dolly', lead: 0.3, dur: 1.1, push: 1.06}),
    ],
  },
  {
    name: 'rush',
    why: 'payoff celebration in golden light, ending on Goldman grinning at camera',
    keys: [
      K(R.rush, ['woman', 'goldman', 'man'], 'FS', 0, 8, 44, {push: 1.05}),
      K(R.rush + 2.4, 'goldman', 'MCU', 0, 4, 38, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.1}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
