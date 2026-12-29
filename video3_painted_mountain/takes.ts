// Camera takes for video3_painted_mountain using the upgraded 592e585 gliding engine.
// GLOBAL 9:16 CLOSE-UP RULE: every shot pulls in close so characters fill ~25-45% of frame height (never tiny ants!).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  hookRock: [[0.55, 0.9, 0.1], [1.6, 1.5, 1.0]],
  panelTight: [[-24.15, 1.38, -0.55], [2.95, 1.95, 1.1]],
  easel: [[-24.78, 2.08, -1.55], [1.35, 1.35, 0.6]],
  shirtAnalogy: [[48.0, 1.12, 0.45], [3.1, 1.95, 1.1]],
  check: [[-48.0, 1.8, -0.15], [3.0, 1.65, 0.6]],
  thermoSign: [[97.42, 2.45, -1.35], [2.7, 1.9, 0.8]],
};

export const TAKES: Take[] = [
  {name: 'hook1', why: 'tight medium-close Frame-1 push-in on Eduardo painting rocky boulder white',
    keys: [K(R.hook1, ['rancher', 'prop:hookRock'], 'MS', -6, 4, 42, {arc: 10, crane: 2, push: 1.14, sy: 0.12, settle: [0.06, 0.25], ease: 'out', dof: 22})]},
  {name: 'hook2', why: 'tight medium arc around Eduardo with layered Andean peaks behind',
    keys: [K(R.hook2, ['rancher', 'prop:hookRock'], 'MS', 10, 4, 44, {arc: -12, crane: 2, push: 1.12, sy: 0.12, dof: 20})]},
  {name: 'valley', why: 'close medium shot on worried shepherd so character fills ~35% of 9:16 frame with peaks behind',
    keys: [K(R.valley, ['shopper'], 'MS', -8, 4, 42, {arc: 10, crane: 2, push: 1.1, sy: 0.1, dof: 18})]},
  {name: 'baking', why: 'tight upward tilt on shepherd reacting under harsh golden sun',
    keys: [K(R.baking, ['shopper'], 'MS', 8, 2, 40, {arc: -10, crane: 4, push: 1.12, sy: 0.1, dof: 20})]},
  {name: 'panel_pitch', why: 'tight ~40% closer conference hall framing on Eduardo, easel, and lab-coat scientists',
    keys: [K(R.panel_pitch, ['prop:panelTight'], 'MS', -4, 4, 38, {arc: 6, crane: 1, push: 1.08, sy: 0.06, dof: 22})]},
  {name: 'panel_plan', why: 'tight shot featuring PAINT WHITE easel clearly beside Eduardo and professors',
    keys: [K(R.panel_plan, ['rancher', 'prop:easel'], 'MS', 6, 4, 42, {arc: -6, crane: 1, push: 1.08, sy: 0.06, dof: 20})]},
  {name: 'panel_laugh', why: 'tight ~40% closer panel shot of Eduardo, PAINT WHITE easel, and two laughing professors',
    keys: [K(R.panel_laugh, ['prop:panelTight'], 'MS', 2, 3, 38, {arc: -6, crane: 1, push: 1.08, sy: 0.04, ease: 'out', dof: 22})]},
  {name: 'panel_cant', why: 'tight punch-in on laughing scientists behind trimmed desk',
    keys: [K(R.panel_cant, ['prop:panelTight'], 'MS', -6, 3, 36, {arc: 8, crane: 1, push: 1.1, sy: 0.04, dof: 24})]},
  {name: 'analogy_blk', why: 'tight grounded shot of black-shirt vs white-shirt analogy on sunlit park grass',
    keys: [K(R.analogy_blk, ['prop:shirtAnalogy'], 'MS', -4, 4, 42, {arc: 6, crane: 1, push: 1.06, sy: 0.08, dof: 18})]},
  {name: 'analogy_wht', why: 'tight crisp white-shirt grinning with golden reflection arrows on sunlit park grass',
    keys: [K(R.analogy_wht, ['prop:shirtAnalogy'], 'MS', 4, 4, 42, {arc: -6, crane: 1, push: 1.08, sy: 0.08, dof: 18})]},
  {name: 'analogy_bet', why: 'tight confident medium push-in on Eduardo by painted white slope',
    keys: [K(R.analogy_bet, ['rancher'], 'MS', -8, 4, 40, {arc: 10, crane: 2, push: 1.12, sy: 0.1, dof: 22})]},
  {name: 'bank_award', why: 'tight medium framing on Eduardo, banker, and $200,000 check on red carpet stage',
    keys: [K(R.bank_award, ['rancher', 'prop:check', 'preacher'], 'MS', -4, 4, 44, {arc: 6, crane: 1, push: 1.08, sy: 0.08, dof: 18})]},
  {name: 'crew_climb', why: 'tighter staggered crew shot across rocky slope with paint buckets',
    keys: [K(R.crew_climb, ['man', 'woman', 'rancher', 'youngman', 'youngwoman'], 'FS', -6, 4, 44, {arc: 10, crane: 2, push: 1.08, sy: 0.08, dof: 18})]},
  {name: 'crew_paint', why: 'tight dynamic glide as staggered crew paints organic white swath across jagged rock',
    keys: [K(R.crew_paint, ['man', 'woman', 'rancher', 'youngman', 'youngwoman'], 'FS', 6, 4, 42, {arc: -10, crane: 2, push: 1.1, sy: 0.08, dof: 18})]},
  {name: 'payoff_split', why: 'tight medium shot on proud Eduardo with half-black half-white jagged Andean range behind',
    keys: [K(R.payoff_split, ['rancher'], 'MS', -6, 4, 42, {arc: 8, crane: 2, push: 1.1, sy: 0.1, dof: 18})]},
  {name: 'payoff_30', why: 'tight proud Eduardo grinning & waving beside crisp -30°F cooler rock thermometer sign',
    keys: [K(R.payoff_30, ['rancher', 'prop:thermoSign'], 'FS', -4, 4, 44, {arc: 8, crane: 3, push: 1.08, sy: 0.12, dof: 18})]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
