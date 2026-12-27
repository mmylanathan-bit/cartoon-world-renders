// V2 Sound effects for 02_shopping_cart: sparse (~1 every 2.4s), volume 0.20-0.30, synced to V2 shot cuts.
import {type Sfx, cue, cameraSfx, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';

export const SFX: Sfx[] = [
  ...cameraSfx(),
  cue(R.hook + 0.05, 'shop_bell', 'opening inside grocery store as carts roll', 0.25),
  cue(R.problem_shop - WHOOSH_LEAD, 'whoosh_soft', 'cut to tired shopper struggling with heavy basket', 0.22),
  cue(R.problem_gold - WHOOSH_LEAD, 'swish', 'cut to Goldman noticing the heavy baskets', 0.22),
  cue(R.build_chair - WHOOSH_LEAD, 'whoosh', 'cut to workshop for chair-to-cart build', 0.25),
  cue(R.build_chair + 1.27, 'pop', 'second wire basket drops onto the frame', 0.24),
  cue(R.build_wheels + 0.47, 'thud', 'rubber wheels pop onto the cart bottom', 0.28),
  cue(R.build_wheels + 1.07, 'ding', 'lightbulb pops up above the finished cart', 0.26),
  cue(R.genius - WHOOSH_LEAD, 'whoosh_soft', 'cut back inside store unveiling the cart', 0.22),
  cue(R.reject_women - WHOOSH_LEAD, 'swish', 'cut to two women rejecting the cart', 0.22),
  cue(R.reject_men - WHOOSH_LEAD, 'swish', 'cut to two flexing men rejecting the cart', 0.22),
  cue(R.reject_men + 0.87, 'boing', 'worker flexes proudly beside the cart', 0.25),
  cue(R.dust - WHOOSH_LEAD, 'whoosh_soft', 'cut to 6 dusty unused carts', 0.22),
  cue(R.dust + 0.8, 'chime_down', 'mood drops over dusty carts and tumbleweed', 0.24),
  cue(R.turn_worry - WHOOSH_LEAD, 'whoosh_soft', 'cut to Goldman looking worried', 0.22),
  cue(R.turn_grin + 0.1, 'ding', 'scheming grin and lightbulb moment on pride problem', 0.30),
  cue(R.hire_ext - WHOOSH_LEAD, 'whoosh', 'cut outside showing full GROCERY storefront', 0.24),
  cue(R.hire_in1 - WHOOSH_LEAD, 'whoosh_soft', 'cut inside to hired actors rolling carts', 0.22),
  cue(R.hire_toss + 0.4, 'pop_soft', 'groceries fill up inside moving carts', 0.22),
  cue(R.hire_greet + 0.1, 'pop_soft', 'Goldman hands cart to arriving newcomer', 0.22),
  cue(R.rush_fight - WHOOSH_LEAD, 'whoosh', 'cut to crowded 6-shopper fight for carts', 0.26),
  cue(R.payoff_cart + 0.1, 'cash', 'cash register payoff with raining coins', 0.28),
  cue(R.payoff_wink + 0.05, 'chime_up', 'Goldman winks directly at the viewer', 0.28),
];
