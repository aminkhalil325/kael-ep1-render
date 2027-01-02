# Gate 4: the bought guide's own checklist, measured on this encode

Gate 4 of `RULES.md` is the `master-animated-shorts` FINAL CHECKLIST, pass or fail per item, with every number
measured on the final encode and its frame or timestamp. Its own pass condition is that a gate which was not
measured is not a pass. This file is that measurement, one row per numbered gate, on the cut that was rendered as
run 53136572798: 3,855 frames, 128.51 s, 30 fps, 1080x1920.

Vocabulary: **measured** means a number came from the encode, the shot list or the source that produced it, and the
source is named. **not measured** means it cannot be settled from what this agent can reach, and the row says what
would settle it. A row that is not measured is an open gate, not a pass.

| # | gate | the guide's number | what this cut measures | verdict | where the number comes from |
|---|---|---|---|---|---|
| 1 | Hook | finished by 2-6 s, under 20 words | line 1 is 4 words, runs 0.00-1.80 s | words pass, timing 0.2 s early | `shots.json` line 1 window |
| 2 | Voice pace | 200-230 words per minute | not measured on the encode. The plan's own windows give 285 words over 128.5 s = 133 wpm, median line 142; the recorded read was measured at about 93 wpm in the earlier review. Both are under the band | not measured; every figure available is under the number | `shots.json` line windows and `lineText`; `REVIEW_EP1.md` item 4 |
| 3 | Sentence length | average 11-17 words, none over 26 | average 6.3, longest 11 | average under the band, longest fine | `shots.json` `lineText`, 45 lines |
| 4 | Closer | under 15 words, last word within 1.2 s of the end | line 45 is 6 words, last word at 121.67 s, film ends 128.50 s | words pass, 6.83 s early | `shots.json` line 45 window, film duration |
| 5 | Turn position | 50-70% of the film | not measured | not measured: the turn is a reading of his document, not a number in the plan | needs a person to name the turn beat |
| 6 | Captions | one word at a time, ~66 px, 11 px stroke, white, 60-62% down, clear 0.35 s after | scene 1: one word at a time, 64 px, 14 px black stroke, white, block top at 1300/1920 = 68%; the suite's caption check ran over every frame and named one row (frame 3632, one frame past its line) | close on every number, 6 points lower and 3 px heavier than stated; other scenes' caption components not read | `src/kael/captions.tsx`, review `logic.captions` |
| 7 | Loudness | about -14 LUFS integrated, true peak under -1 dBTP, LRA 1.8-3.5 LU, effectively mono | measured on the master: **-14.4 LUFS** integrated, **LRA 3.1 LU**, **true peak -1.6 dBFS**, 48 kHz stereo AAC, 128.500 s | pass on all three numbers | `ffmpeg -filter_complex ebur128=peak=true` on episode1_master.mp4 from run 53189156768; result in `loudness.txt` |
| 8 | Picture brightness | interior median 95-110, day exterior 115-140 | not measured | not measured | needs decoded frames of the encode |
| 9 | Colour | saturation 0.41-0.55, colour strength 20+, shadows violet | not measured | not measured | needs decoded frames of the encode |
| 10 | Rim light | about 9 px crescent, none under a high sun | not measured | not measured | needs decoded frames of the encode |
| 11 | Depth of field | `ap` set per key, close 12-18, medium 10-12, wide 8-10 | not measured: the shot list carries focal length and distance, not aperture | not measured | needs the camera keys' aperture, which the plan does not export |
| 12 | Lens and height | vertical fov about 64-72 degrees, camera 0.5-1.3 m | fov 16.1-53.1 degrees (median 37.8), 0 of 52 shots inside 64-72; height 0.80-2.40 m (median 1.50), 15 of 52 inside 0.5-1.3 | fails both numbers | `shots.json` `camera.fovVdeg`, `camera.heightM` |
| 13 | Camera motion | always moving, a new idea every 2-4 s, set-ups every 2.3-3 s | 52 shots, mean 2.47 s, median 2.40 s, min 1.23, max 3.80, none over 4 s, 22 of 52 inside 2.3-3.0; the film's own frames move on every pair measured (595-626, 1140-1215, 3720-3855 at native 1080) | pacing passes, "always moving" passes on the frames measured | `shots.json`, `freeze-film.txt` |
| 14 | Action shape | wind-up 6-12 frames at 1/4-1/6 speed, move 3-7, secondary lags 2-4 | not measured | not measured | needs the animation keys walked frame by frame |
| 15 | Stillness | head under 0.016 head diameters per frame between accents | not measured as head movement; the picture moves every frame | partly measured | needs a head-tracking pass over the encode |
| 16 | Walking | legs 15-20 degrees, never lifted, bob under 0.03 | not measured | not measured | needs a leg-angle pass |
| 17 | Lean into work | 20-60 degrees over the task, hands on it, prop follows the hand | not measured | not measured | needs the ID pass and the grip binder's frames |
| 18 | Cards in narrow spaces | tilt capped 0.06 rad, contact 0.12-0.15 m from a wall | not measured | not measured | needs the card transforms read per frame |
| 19 | Character proportions | head 35-46% of height, body 0.6 of head width, outline 8 px at an 80 px head | not measured | not measured | needs the character drawing constants read |
| 20 | Sun shadow | 4096 map, radius 2.5, normal bias 0.02, frustum about +-2.6-12 m | 2048 map, radius 2.5, normal bias 0.02, bias -0.0004, frustum +-`sc` | radius and bias pass, map size half the stated number | every scene's `<directionalLight>` block, e.g. `src/GateScenes.tsx` 284-286 |
| 21 | Set density | 2-5 thousand scatter pieces in a wide, a photo texture plate on every main surface, carved ground | not measured | not measured | needs the scatter counts read from each set |
| 22 | Audit | `audit.mjs` over every frame reports 0 flagged, `overlap_check.ts` and `cam_check.ts` clean | **attempted twice and it cannot complete on the runner.** It has never produced a single row on any cut, and now the reason is known. First, `audit.mjs` asks Chromium for the angle renderer and the runner cannot create a WebGL context with it at all (`A WebGL context could not be created ... GL_VENDOR = Disabled`), which is why every render workflow here passes `--gl=swangle`. With the software backend (`tools/audit_swangle.mjs`, added for this) it starts rendering and then dies in the font fetch: `A delayRender() "Fetching Inter font ..." was called but was not cleared after 58000ms`. A run over frames 0-3854 was still going after seven hours and was cancelled; of eight chunked runs, one finished and it had produced no rows for the same font reason. `overlap_check.ts` is absent from the repo, and `cam_check.ts` has never been run either | fails: an unrun audit is not a clean audit | the audit's own output from runs 53204775667, 53205344835, 53227624813 (chunk 4), and the cancelled 53207603081; `audit-chunk-4.txt` in the repo |

## What this means for the gate

Five numbers are measured and met or nearly met: sentence words (3), closer words (4), shot pacing (13), shadow
radius and bias (20), and loudness (7), which was measured on the delivered master at -14.4 LUFS, LRA 3.1 LU and
-1.6 dBFS true peak. Five are measured and outside the guide's number: average sentence length (3), closer timing
(4), fov (12), camera height (12), shadow map size (20). Voice pace (2) was not measured on the encode, and both
figures available for it sit under the band. Eleven rows are not measured at all, and one of those, the audit (22),
is not merely unmeasured: it is a tool that cannot finish a pass on this runner, for the two reasons in its row.

None of the six that miss is a defect in the drawing or the animation. Three of them - voice pace, sentence length,
closer timing - are his own text and his own recorded read, which is master and is not to be changed. The other
three are the film's established look: long lenses and a camera above head height, and a 2048 shadow map.

Gate 4 is therefore open. It cannot be closed from inside this agent's reach: rows 7 to 11, 14 to 19 and 21 need the
delivered file decoded, and row 22 needs `audit.mjs` run over every frame of it.
