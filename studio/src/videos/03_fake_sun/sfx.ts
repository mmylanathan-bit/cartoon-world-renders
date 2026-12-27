// Synced SFX cues for 03_fake_sun (wind howl, laughter sting, contest buzzer, motor whir, switch clack, warm chime, crowd cheer).
import {type Sfx, cue, cameraSfx, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';

export const SFX: Sfx[] = [
  ...cameraSfx(),
  cue(R.open_sq + 0.05, 'wind_howl', 'cold alpine wind howling over dark shadowed square', 0.26),
  cue(R.open_peak - WHOOSH_LEAD, 'whoosh', 'cut to sunlit peak mirror tease', 0.24),
  cue(R.winter_dark - WHOOSH_LEAD, 'wind_howl', 'wind sweeps across frozen mountain village', 0.22),
  cue(R.mayor_ask - WHOOSH_LEAD, 'whoosh_soft', 'cut to mayor asking architect to bring the sun down', 0.22),
  cue(R.laugh_wide + 0.08, 'boing', 'town bursts out laughing', 0.24),
  cue(R.laugh_cu - WHOOSH_LEAD, 'swish', 'cut to close-up mockers pointing and laughing', 0.22),
  cue(R.contest + 2.2, 'buzz_wrong', 'regional contest buzzer on loss', 0.28),
  cue(R.mockers2 + 0.15, 'boing', 'mockers laugh even harder', 0.22),
  cue(R.plan_smirk + 0.85, 'ding', 'lightbulb pops up on mayor smirk', 0.28),
  cue(R.analogy_hand - WHOOSH_LEAD, 'whoosh', 'cut to hand-mirror analogy', 0.24),
  cue(R.peak_mirror - WHOOSH_LEAD, 'whoosh', 'cut to giant motorized mountain mirror', 0.25),
  cue(R.motor_turn + 0.15, 'motor_whir', 'electric tracking motors rotate the giant steel mirror', 0.28),
  cue(R.flip_switch + 1.35, 'switch_clack', 'heavy switch flips on winter morning', 0.30),
  cue(R.sun_slam + 0.05, 'chime_up', 'bright warm chime as golden sunbeam slams onto cobblestones', 0.30),
  cue(R.party_light + 0.05, 'crowd_cheer', 'villagers cheer and celebrate in the sunlight', 0.28),
  cue(R.payoff_end + 0.05, 'ding', 'final victorious mayor wink in golden glow', 0.26),
];
