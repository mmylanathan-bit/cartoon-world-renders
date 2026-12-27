// Sound effects for 02_shopping_cart: sparse (~1 every 2.5s), volume 0.20-0.30, synced to visible events & cuts.
import {type Sfx, cue, cameraSfx, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';

export const SFX: Sfx[] = [
  ...cameraSfx(),
  cue(R.hook + 0.05, 'shop_bell', 'opening inside the grocery store as carts roll', 0.25),
  cue(R.hook + 1.5, 'pop_soft', 'Goldman shifts from cross arms to presenting the carts', 0.22),
  cue(R.problem - WHOOSH_LEAD, 'whoosh_soft', 'cut to tired shoppers carrying heavy baskets', 0.22),
  cue(R.problem + 2.83, 'pop_soft', 'Goldman gets the spark of an idea watching shoppers slump', 0.22),
  cue(R.build - WHOOSH_LEAD, 'whoosh', 'cut to the workshop for the chair transformation', 0.25),
  cue(R.build + 1.47, 'pop', 'second wire basket drops onto the frame', 0.24),
  cue(R.build + 2.67, 'thud', 'rubber wheels pop onto the cart bottom', 0.28),
  cue(R.build + 3.5, 'ding', 'lightbulb pops up above the finished cart', 0.26),
  cue(R.genius - WHOOSH_LEAD, 'whoosh_soft', 'cut back inside the store unveiling the cart', 0.22),
  cue(R.reject_women - WHOOSH_LEAD, 'swish', 'cut to woman rejecting the cart like a baby stroller', 0.22),
  cue(R.reject_men - WHOOSH_LEAD, 'swish', 'cut to strong worker shrugging off the cart', 0.22),
  cue(R.reject_men + 0.87, 'boing', 'worker flexes proudly', 0.25),
  cue(R.dust - WHOOSH_LEAD, 'whoosh_soft', 'cut to untouched carts collecting dust', 0.22),
  cue(R.dust + 1.0, 'chime_down', 'mood drops as tumbleweed rolls past dusty carts', 0.24),
  cue(R.turn - WHOOSH_LEAD, 'whoosh', 'cut to Goldman realization close-up', 0.25),
  cue(R.turn + 0.8, 'ding', 'eureka lightbulb pops on over Goldman', 0.30),
  cue(R.hire - WHOOSH_LEAD, 'whoosh_soft', 'cut to bustling store with hired shoppers', 0.22),
  cue(R.hire + 5.33, 'pop_soft', 'Goldman presents cart to arriving shopper', 0.22),
  cue(R.rush - WHOOSH_LEAD, 'whoosh', 'cut to shoppers rushing for carts in golden light', 0.25),
  cue(R.rush + 0.5, 'cash', 'cash register payoff as coins fall in background', 0.28),
  cue(R.rush + 2.33, 'chime_up', 'Goldman winks directly at the viewer', 0.28),
];
