// Synced crisp SFX cues for video3_painted_mountain (NO crowd_cheer).
import {type Sfx, cue, cameraSfx, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';

export const SFX: Sfx[] = [
  ...cameraSfx(),
  cue(R.hook1 + 0.08, 'swish', 'paintbrush slashing white paint onto black Andean rock', 0.28),
  cue(R.hook2 + 1.05, 'cash', 'hook mention of $200,000 World Bank grant', 0.26),
  cue(R.valley - WHOOSH_LEAD, 'wind_howl', 'high altitude Andes wind across dry valley', 0.22),
  cue(R.baking - WHOOSH_LEAD, 'wind_howl', 'dry wind over baking black peak', 0.21),
  cue(R.panel_pitch - WHOOSH_LEAD, 'whoosh_soft', 'cut to science panel conference table', 0.20),
  cue(R.panel_plan + 0.35, 'swish', 'brush gesture toward easel white-mountain plan', 0.22),
  cue(R.panel_laugh + 0.12, 'boing', 'scientists laugh at painting a glacier', 0.24),
  cue(R.panel_cant + 0.15, 'pop_soft', 'skeptical reaction accent', 0.20),
  cue(R.analogy_blk - WHOOSH_LEAD, 'whoosh', 'cut to black-vs-white shirt analogy stage', 0.22),
  cue(R.analogy_wht + 0.15, 'ding', 'clean reflection bounce chime on white shirt', 0.24),
  cue(R.analogy_bet - WHOOSH_LEAD, 'whoosh_soft', 'cut back to Eduardo betting on white mountain', 0.20),
  cue(R.bank_award + 1.65, 'cash', 'World Bank awards $200,000 grant check', 0.30),
  cue(R.bank_award + 2.05, 'ding', 'grant check sparkle ding', 0.26),
  cue(R.crew_climb + 0.3, 'thud', 'crew setting lime and egg-white buckets on slope', 0.22),
  cue(R.crew_climb + 2.9, 'tick', 'climbing beat accent', 0.20),
  cue(R.crew_paint + 0.1, 'swish', 'four workers painting huge white swath', 0.26),
  cue(R.crew_paint + 1.1, 'swish', 'second wide paint stroke across black rock', 0.24),
  cue(R.payoff_split - WHOOSH_LEAD, 'whoosh', 'hero reveal of half-black half-white peak', 0.24),
  cue(R.payoff_30 + 0.9, 'chime_up', 'bright crisp chime on -30F cooler rock payoff', 0.28),
];
