# Reference code: a working mini studio (Three.js + @react-three/fiber + Remotion, TypeScript)
Installs, type-checks, passes the checkers and renders the example video.

## Run it
1. `npm install`
2. `npm run gates` (checks), then `npm run still` (one frame, Lite light) or `npm run still:full` (Full light).
3. `npm run preview` / `npm run preview:full` renders a small 540x960 preview.
4. Live editing on a computer: `npm run studio`.
5. Final 1080x1920 render in the cloud sandbox: `src/engine/tools/render_frames.py` (see SKILL.md, Sandbox recipes).
Choose the story with the `VIDEO` env var (default `01_example`) and the light with `REMOTION_LOOK=lite|full` (default lite).

## Make your own video
Copy `src/videos/_template` (or `01_example`) to `src/videos/02_my_story`, then edit:
timeline.ts (words + shots; generated from the voiceover with `src/engine/tools/timeline.py`), stage.ts (who stands where),
takes.ts (camera), set.tsx (which sets/props), look.ts (story mood), sfx.ts (sound effects).
From a voiceover: see `../references/09_VOICEOVER_CAPTIONS_SFX.md` (transcribe → timeline → sfx) and `../references/10_STABILITY.md`.

| path | what |
|---|---|
| src/engine/chars/charparts.ts | the 1930s American cast (LOOKS, SHAPES), body parts, faces, 16 expressions |
| src/engine/chars/rig.tsx | character rig: poses, walk, grips (cart handle), carrying, gaze, mouth |
| src/engine/kits/grocery/store.tsx | grocery interior + shop front + shopping cart + extras |
| src/engine/kits/downtown/* | 1930s street block (28 shops), cars, parking meters, street clock |
| src/engine/look/draw.ts | procedural textures (brick, tiles, wallpaper, signs, labels, coins, clock…) |
| src/engine/look/look.ts, premium.ts, ink.ts | Premium light + colour (Lite): sun shadows over the whole frame, grade, sunsets, AO (off on faces), outlines |
| src/engine/chars_full/* | Full light: sun-following ball face shading, brush line weight, wedge brows, black glasses (swapped in when REMOTION_LOOK=full) |
| src/engine/render/Video.tsx | Render: lights, post chain (AO > bloom > ink > lens > tone > colour > grade > grain), captions |
| src/engine/core/* | clock (shots/words → frames), staging (paths, cars, seats, auto-gaze) |
| src/engine/camera/* | framing solver + continuous camera "takes" |
| src/engine/check/* | logic checker, framing checker, hard gates |
| src/engine/check/check_stability.ts, check_av.ts | stability gates (CAMJUMP POP SNAP) + caption/SFX gates, run by gates.ts |
| src/engine/tools/transcribe.py | voiceover → levelled voice.wav (gain only) + Whisper English word timings (words.json), optional script spelling fix |
| src/engine/tools/asr_sherpa.py, align_phrases.py | word timings when huggingface.co is blocked (Whisper via GitHub releases) |
| src/engine/tools/timeline.py | voice words → timeline.ts |
| src/engine/tools/render_frames.py, assemble.py | resumable two-worker JPEG render in the sandbox, then frames + audio → MP4 |
| src/engine/tools/sfx_synth.py, sfx_dump.ts, mix_sfx.py | SFX library (public/sfx/*.wav), export the story's cues, mix them at 30 % of the voice |
| src/engine/tools/final_check.py | rendered video: voice sync, length, flicker, shimmer, stutter, black frames, loudness (+ optional -14 LUFS master) |
| src/engine/tools/sheet.py, stills.sh, stills.mjs | contact sheets and stills for checking by eye |
| src/engine/audio/* | sfx_api.ts (cue type + helpers), SfxTrack.tsx (plays the story's sfx.ts) |
| src/videos/<id>/ | one story: timeline, stage, takes, set, look, sfx |

Light tiers: see `../references/08_PREMIUM_LIGHT.md`.

## Render notes
- `export const STORE_FX = false` in a story's `look.ts` turns off the grocery-store lamp glows and light shafts (use it for any story outside the store).
- A stage extra `'sepia'` tints the frame (flashbacks).
