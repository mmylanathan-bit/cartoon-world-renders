// Camera takes for 03_fake_sun using the upgraded 592e585 gliding engine:
// non-stop low-angle glides, fly-through pine/balcony parallax, crane rises, orbital arcs, subject-locked DOF.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  peakMirror: [[20, 2.75, -0.4], [2.6, 2.1, 1.0]],
  handMirror: [[-18, 1.35, 0.0], [1.6, 1.0, 1.2]],
};

export const TAKES: Take[] = [
  {name: 'open_sq', why: 'low gliding fly-in past foreground pines into dark shadowed Italian square',
    keys: [K(R.open_sq, ['preacher', 'woman', 'rancher'], 'WS', -8, 4, 48, {arc: 14, crane: 4, push: 1.14, settle: [0.06, 0.3], dof: 16})]},
  {name: 'open_peak', why: 'dramatic crane tease of giant mirror on snowy peak',
    keys: [K(R.open_peak, ['prop:peakMirror', 'preacher'], 'WS', -14, 2, 48, {arc: 16, crane: 5, push: 1.1, dof: 12})]},
  {name: 'winter_dark', why: 'sweeping low glide across cold darkened villagers',
    keys: [K(R.winter_dark, ['rancher', 'woman', 'grandma', 'man'], 'FS', -8, 5, 52, {arc: 12, crane: 2, push: 1.06, dof: 18})]},
  {name: 'eighty_three', why: 'gentle orbital drift on shivering villagers',
    keys: [K(R.eighty_three, ['grandma', 'shopper'], 'MS', 8, 4, 44, {arc: -10, crane: 2, push: 1.12, dof: 22})]},
  {name: 'cliffs_block', why: 'low-angle tilt looking past mayor and architect up the towering cliffs',
    keys: [K(R.cliffs_block, ['preacher', 'magee'], 'FS', -10, -2, 50, {arc: 10, crane: 6, push: 1.08, dof: 14})]},
  {name: 'square_froze', why: 'gliding orbit toward frozen square and ice fountain',
    keys: [K(R.square_froze, ['man', 'woman'], 'FS', 10, 6, 48, {arc: -12, crane: 2, push: 1.1, dof: 18})]},
  {name: 'mayor_ask', why: 'two-shot push-in as mayor commands architect to bring the sun down',
    keys: [K(R.mayor_ask, ['preacher', 'magee'], 'FS', -6, 4, 44, {arc: 10, crane: 2, push: 1.12, dof: 22})]},
  {name: 'laugh_wide', why: 'dynamic wide sweep across laughing mocking crowd',
    keys: [K(R.laugh_wide, ['man', 'woman', 'shopper2'], 'FS', -10, 5, 48, {arc: 16, crane: 3, push: 1.12, dof: 20})]},
  {name: 'laugh_cu', why: 'punchy close-up on laughing mockers pointing directly at viewer',
    keys: [K(R.laugh_cu, ['man', 'shopper2'], 'MS', 6, 3, 42, {arc: -10, crane: 2, push: 1.14, settle: [0.06, 0.22], ease: 'out', dof: 26})]},
  {name: 'contest', why: 'slow crane rise as contest design loses',
    keys: [K(R.contest, ['preacher', 'magee'], 'FS', -8, 6, 44, {arc: 10, crane: -3, push: 1.08, dof: 20})]},
  {name: 'mockers2', why: 'tight mocking reaction "Nice try, sun guy."',
    keys: [K(R.mockers2, ['woman', 'man'], 'MS', -6, 3, 42, {arc: 10, crane: 2, push: 1.14, dof: 26})]},
  {name: 'plan_smirk', why: 'fast ease-out punch-in on mayor scheming grin + lightbulb',
    keys: [K(R.plan_smirk, 'preacher', 'MCU', 6, 2, 38, {arc: -10, crane: 2, push: 1.15, settle: [0.07, 0.2], ease: 'out', dof: 28})]},
  {name: 'analogy_hand', why: 'clear angled shot of hand-mirror analogy bouncing flashlight beam onto dark wall',
    keys: [K(R.analogy_hand, ['magee', 'prop:handMirror'], 'FS', 14, 7, 46, {arc: -12, crane: 2, push: 1.08, dof: 18})]},
  {name: 'analogy_beam', why: 'orbital glide along bounced beam across dark wall',
    keys: [K(R.analogy_beam, ['magee', 'prop:handMirror'], 'FS', 24, 6, 44, {arc: -10, crane: 2, push: 1.1, dof: 20})]},
  {name: 'peak_mirror', why: 'dramatic crane shot revealing giant motorized 8m x 5m steel mirror with characters clear of caption',
    keys: [K(R.peak_mirror, ['prop:peakMirror', 'preacher', 'magee'], 'WS', -10, 4, 48, {arc: 12, crane: 4, push: 1.06, sy: 0.16, dof: 14})]},
  {name: 'motor_turn', why: 'sweeping low glide past steel truss & motor box as mirror tilts',
    keys: [K(R.motor_turn, ['prop:peakMirror', 'magee'], 'FS', 16, 3, 48, {arc: -14, crane: 4, push: 1.1, dof: 16})]},
  {name: 'beam_lock', why: 'epic glide riding beside the locked golden reflection beam',
    keys: [K(R.beam_lock, ['prop:peakMirror', 'preacher'], 'WS', -22, 6, 50, {arc: 14, crane: -3, push: 1.12, dof: 14})]},
  {name: 'flip_switch', why: 'tense punch-in on mayor flipping the switch',
    keys: [K(R.flip_switch, 'preacher', 'MS', -10, 4, 42, {arc: 10, crane: 2, push: 1.12, dof: 24})]},
  {name: 'sun_slam', why: 'dramatic low-angle rise as golden sunbeam slams onto the frozen cobblestones',
    keys: [K(R.sun_slam, ['preacher', 'woman', 'man'], 'FS', -8, 3, 48, {arc: 14, crane: 6, push: 1.14, settle: [0.07, 0.24], ease: 'out', dof: 18})]},
  {name: 'party_light', why: 'sweeping celebration glide through cheering villagers in bright sunlight patch',
    keys: [K(R.party_light, ['grandma', 'preacher', 'woman', 'man', 'youngman'], 'FS', 10, 5, 54, {arc: -16, crane: 4, push: 1.06, dof: 18})]},
  {name: 'bounce_sky', why: 'pull-back gliding wide showing golden beam hitting the square',
    keys: [K(R.bounce_sky, ['preacher', 'woman', 'man'], 'WS', -8, 6, 50, {arc: 12, crane: 4, push: 1.08, dof: 14})]},
  {name: 'payoff_end', why: 'final triumphant ease-out punch-in on mayor winking in the golden glow',
    keys: [K(R.payoff_end, 'preacher', 'MCU', -4, 2, 36, {arc: 8, crane: 2, push: 1.16, settle: [0.06, 0.2], ease: 'out', dof: 30})]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
