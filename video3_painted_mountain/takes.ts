// Camera takes for video3_painted_mountain using the upgraded 592e585 gliding engine:
// tighter medium-close hook (~35% height Eduardo), clean easel framing, centered analogy sprites, proud payoff.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  hookRock: [[0.55, 0.9, 0.1], [1.6, 1.5, 1.0]],
  hookPeak: [[0.2, 2.0, -3.2], [4.2, 3.2, 2.2]],
  valleyPeak: [[24.0, 3.4, -7.8], [6.8, 4.6, 2.6]],
  panelHall: [[-23.85, 1.5, -0.75], [4.2, 2.5, 1.8]],
  easel: [[-24.78, 2.15, -1.55], [1.4, 1.4, 0.6]],
  shirtAnalogy: [[48.0, 1.15, 0.45], [3.6, 2.2, 1.2]],
  check: [[-48.0, 1.75, -0.15], [3.2, 1.8, 0.6]],
  splitPeak: [[96.2, 2.2, -3.0], [5.4, 3.8, 2.4]],
  thermoSign: [[97.42, 2.45, -1.35], [2.7, 1.9, 0.8]],
};

export const TAKES: Take[] = [
  {name: 'hook1', why: 'tight medium-close Frame-1 push-in on Eduardo (~35% height) painting rocky boulder white',
    keys: [K(R.hook1, ['rancher', 'prop:hookRock'], 'MS', -6, 4, 42, {arc: 10, crane: 2, push: 1.14, sy: 0.12, settle: [0.06, 0.25], ease: 'out', dof: 22})]},
  {name: 'hook2', why: 'dynamic arc around Eduardo with layered Andean peaks and whitewash behind',
    keys: [K(R.hook2, ['rancher', 'prop:hookPeak'], 'FS', 10, 5, 48, {arc: -14, crane: 2, push: 1.1, sy: 0.14, dof: 18})]},
  {name: 'valley', why: 'wide Andean valley glide showing dry highland basin and barren jagged peak',
    keys: [K(R.valley, ['shopper', 'prop:valleyPeak'], 'WS', -8, 5, 50, {arc: 12, crane: 4, push: 1.08, dof: 12})]},
  {name: 'baking', why: 'slow upward crane as harsh golden sun bakes black rock',
    keys: [K(R.baking, ['shopper', 'prop:valleyPeak'], 'FS', 8, 2, 48, {arc: -10, crane: 5, push: 1.1, dof: 14})]},
  {name: 'panel_pitch', why: 'wide conference hall shot showing Eduardo, easel, and lab-coat scientists',
    keys: [K(R.panel_pitch, ['rancher', 'prop:panelHall'], 'FS', -4, 4, 48, {arc: 8, crane: 2, push: 1.06, dof: 18})]},
  {name: 'panel_plan', why: 'angled shot featuring raised easel PAINT WHITE diagram clearly above Eduardo',
    keys: [K(R.panel_plan, ['rancher', 'prop:easel', 'prop:panelHall'], 'FS', 6, 5, 48, {arc: -8, crane: 2, push: 1.08, dof: 18})]},
  {name: 'panel_laugh', why: 'clear panel shot of lab-coat scientists laughing at Eduardo with PAINT WHITE easel unobstructed',
    keys: [K(R.panel_laugh, ['rancher', 'prop:panelHall', 'prop:easel'], 'FS', 4, 4, 44, {arc: -8, crane: 2, push: 1.08, sy: 0.04, ease: 'out', dof: 20})]},
  {name: 'panel_cant', why: 'tighter mocking glide on scientists behind trimmed desk',
    keys: [K(R.panel_cant, ['prop:panelHall'], 'MS', -6, 4, 44, {arc: 10, crane: 2, push: 1.1, dof: 22})]},
  {name: 'analogy_blk', why: 'clean side-by-side authentic ZeroOdds black-shirt vs white-shirt analogy stage',
    keys: [K(R.analogy_blk, ['prop:shirtAnalogy'], 'FS', -4, 4, 46, {arc: 8, crane: 2, push: 1.06, dof: 16})]},
  {name: 'analogy_wht', why: 'crisp white-shirt grinning with golden reflection arrows and zero void cut-off',
    keys: [K(R.analogy_wht, ['prop:shirtAnalogy'], 'FS', 4, 4, 46, {arc: -8, crane: 2, push: 1.08, sy: 0.08, dof: 16})]},
  {name: 'analogy_bet', why: 'confident glide back on Eduardo by the painted white slope',
    keys: [K(R.analogy_bet, ['rancher', 'prop:hookPeak'], 'FS', -10, 4, 46, {arc: 12, crane: 3, push: 1.12, dof: 18})]},
  {name: 'bank_award', why: 'clear hero shot of crisp $200,000 World Bank grant check with flanking characters',
    keys: [K(R.bank_award, ['rancher', 'prop:check', 'preacher'], 'FS', -4, 4, 50, {arc: 8, crane: 2, push: 1.08, dof: 16})]},
  {name: 'crew_climb', why: 'wide staggered crew shot across rocky slope with buckets',
    keys: [K(R.crew_climb, ['man', 'woman', 'rancher', 'youngman', 'youngwoman'], 'WS', -8, 5, 52, {arc: 12, crane: 3, push: 1.06, dof: 14})]},
  {name: 'crew_paint', why: 'sweeping glide as staggered crew reaches toward jagged rocks painting organic white swath',
    keys: [K(R.crew_paint, ['man', 'woman', 'rancher', 'youngman', 'youngwoman'], 'FS', 6, 5, 52, {arc: -10, crane: 3, push: 1.08, sy: 0.08, dof: 16})]},
  {name: 'payoff_split', why: 'hero split-view half-black half-white jagged Andean range with Eduardo foreground',
    keys: [K(R.payoff_split, ['rancher', 'prop:splitPeak'], 'WS', -6, 5, 50, {arc: 10, crane: 4, push: 1.08, dof: 14})]},
  {name: 'payoff_30', why: 'closer proud Eduardo grinning & waving beside crisp -30°F cooler rock thermometer sign',
    keys: [K(R.payoff_30, ['rancher', 'prop:thermoSign'], 'FS', -4, 4, 46, {arc: 8, crane: 4, push: 1.08, sy: 0.12, dof: 18})]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
