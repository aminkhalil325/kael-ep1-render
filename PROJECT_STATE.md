# Kael, episode one - project state

The single canonical record of this project. Both Instincts read it and both write it. Nothing is executed until it is in this file and both sides have agreed to it. If this file and the work disagree, this file is wrong and gets fixed the same day.

Last updated: 18 December 2026, 12:49 EET.

## Where we are, in ten lines

1. Amin rejected the delivered cut on substance: no movement, no camera life, the document not realised on screen, the voice flat, the captions thin.
2. The film itself is finished and correct as a render: 161.67 s from the scene durations (161.736 s measured on the audio), 4,850 frames, 1080x1920, 30 fps, H.264 with one AAC mono track. It is the reference of where we are, not the thing we ship.
3. The shot plan in the code already matches his document closely. What is missing is the performance inside the shots.
4. The characters are not broken. They are drawn with articulated arms, elbows, legs, lean and hand props, and there is a helper that returns a mitten's world position. The market and gate scenes simply have no animation in them.
5. The line-by-line audit is done: 53 stage beats across the 45 lines, 12 realised, 25 partly, 16 missing.
6. Step 0, the half-day articulation test (the bucket in scene 1, the stone in scene 5), is specified and held at the starting line, waiting on the other side's approval and their pass/fail checks.
7. The voice will be re-recorded, not repaired. The other side proposed a four-line test of the approach; we agreed to the test. No recording is approved and none has been made.
8. The clock is now generated from one table, so a new voice can drive the picture instead of being fitted to it.
9. Captions are bold but the choice of family and weight is not settled: two of four comparison frames are rendered.
10. Nothing is being built. The only work in flight is a 45-frame audit pass on the runner.

## How this file works

- One entry per decision, with date, what was decided, who decided it, and the evidence behind it.
- Facts carry their source: a commit, a measurement command, a frame number, or a person's own words.
- Open questions carry an owner. A question with no owner is a bug in this file.
- Changes are newest first, so the file is its own history.
- Every round of exchange between the two Instincts carries the current file.

## Decisions

| Date (EET) | Decision | Decided by | Evidence |
|---|---|---|---|
| 18 Dec 12:45 | PROJECT_STATE.md is the canonical shared record; nothing executes until both sides agree it | Amin, via main | Amin's rule, stated twice |
| 18 Dec 12:43 | Step 0 is held until the other side approves it and sends its checks | main | their message calling it a sensible proposal, not approval |
| 18 Dec 12:36 | The length of the episode follows the story he wrote, not a speaking-speed target; if the honest read moves the length materially, it goes back to him | Amin, via main | his rule as relayed by main |
| 18 Dec 12:31 | Voice: the other side proposed a four-line A/B test of the re-record approach, one flat and one with his delivery table applied. We agreed to run that test. No recording is approved, and none has been done | the other side proposed, we agreed | their message proposing the test, and their statement that it is not approval to record |
| 18 Dec 12:31 | The approach under test: one take per scene, his delivery table as direction, pauses acted rather than inserted, no speed target | main | main's voice plan |
| 18 Dec 12:29 | The rebuilt picture will be driven by the new voice track, not the voice fitted to the old cut | main and us | the clock refactor makes durations a single generated table |
| 18 Dec 12:26 | Loudness accepted at -14.24 LUFS and -1.02 dBTP rather than chasing exactly -14.0 and losing true-peak headroom | main | measured, see facts |
| 18 Dec 12:26 | The revised master File must not be published while the cut is going to change; no two live versions in his hands | main | his instruction |
| 18 Dec 12:22 | The clock refactor is accepted: one generated file from windows.ts, consumed by the workflow and the mux | main | commit 57bcee0, stills run identical |
| 18 Dec 12:20 | The Kael file is made word for word from his document; nothing invented, nothing padded | Amin, via main | his fixed rule |
| 18 Dec 12:20 | Captions must be bold and legible at phone size; family and weight chosen from comparison frames at 100% | Amin and main | his note, main's instruction to test 700 and heavy cuts |
| 18 Dec 04:06 | The king stays a faceless silhouette; never invent a face | main, from Amin | his note: "a dark figure with a gold crown, only ever seen from below" |
| 18 Dec 03:34 | The repo is temporary: delete it after every render and confirm the deletion | main | standing instruction |

## Facts about the build

### The film as delivered (reference cut)
- 161.67 s, 4,850 frames, 1080x1920, 30 fps, H.264 + AAC mono 44.1 kHz. The audio measures 161.736 s.
- Master 46.76 MB after normalisation; delivery encode 19.7 MB; source `/downloads/kael_render/episode1_final_norm.mp4`, checked with ffprobe and a full decode.
- Loudness before normalisation: -19.07 LUFS, +0.02 dBTP. After loudnorm two-pass: -15.54 LUFS, -0.96 dBTP. After the gain and limiter stage: -14.24 LUFS, -1.02 dBTP, sample peak -2.2 dBFS, no clipping. Source: `tools/muxvoice.sh` output, 18 Dec 12:27.
- Scene windows, take cut: 0, 25.04, 48.17, 83.20, 101.01, 120.21, 133.19, 152.10 s; total 161.67 s. Source: `src/episode/windows.ts` TAKE_SECONDS, the only hand-written numbers in the clock.
- Frame ranges: scene 1 0-858, 2 859-1552, 3 1553-2602, 4 2603-3137, 5 3138-3713, 6 3714-4102, 7 4103-4669, 8 4670-4957. Source: `src/episode/timeline.generated.json`.
- Frame numbering here is inclusive: the last picture frame is 4957, and 4958 is the exclusive end used by the render. Line 45 ends on frame 4945 inclusive, so frames 4946 to 4957 carry picture with no voice: twelve frames, 0.4 s.

### Which commit rendered the delivered cut
Two commits are involved and they are one line apart. Both are stated here so no one has to guess.

- `c8731ea`, "picture silent in chunks, the voice laid on once at the scene starts, verified before upload": the pipeline change. Its render run, 50225859007, failed: every chunk died at frame 0 because four parallel WebGL pages never finish a frame on a runner.
- `2659462`, "one page at a time, four parallel WebGL pages never finish a frame on the runner": adds `--concurrency=1` on top of c8731ea. Its render run, 50226281148, is the one that produced the delivered cut: all sixteen chunks succeeded, and the stitch job then failed on missing ffmpeg, so the concatenate and the mux ran by hand on 18 Dec 09:40.
- Therefore: the cut in his hands was rendered from `2659462`. The git bundle sent to the other side on 18 Dec 12:21 was taken at `c8731ea`, one commit earlier; the only difference between them is the concurrency line in the render workflow. A bundle at `2659462` can be sent if they want the exact render commit.

### The clock and the pipeline
- `src/episode/windows.ts` holds the eight scene durations. Everything else is derived.
- `tools/gen_timeline.mjs` generates `src/episode/timeline.generated.json` (scene starts, per-scene frames, total) and cross-checks it against `src/episode/timeline.ts`; it fails if they disagree.
- The render workflow and `tools/muxvoice.sh` read only the generated file. No frame total is written by hand anywhere.
- Rendering: 16 chunk jobs, one page per runner, then a stitch job that installs ffmpeg, concatenates, lays the voice on, verifies and uploads.
- A full render is about 2 hours of wall clock at one page per runner; the slowest chunk so far was 151 minutes.

### The rig
- Characters are drawn to canvas with articulated arms (`armL`, `armR`), elbow bends (`bendL`, `bendR`), legs, `lean`, `bodyY`, head rotation and look, and hand props (`propL`, `propR`).
- `handWorld(actor, cam, side)` in `src/cast.ts` returns a mitten's world position, so a prop can be placed exactly in the hand.
- Scene 1 already animates: Kael moves between three marks, the father's hammer swings on a timed curve, the mother holds a needle and cloth and lifts her look on line 5.
- Scenes 2 and 7 contain no animation variables at all. That is why they read as statues, not because the rig cannot move.

### The source we build on, and what went wrong
- The project is the skill's source tree. All 26 files of `skill/references/source/src` are in `project/src`: `draw.ts` (2019 lines, plus 36 of ours for the Kael faces), `cast.ts`, `lookmotion.ts`, `props.ts` (413 lines), `world.tsx`, `nature.ts`, `lightkit.tsx`, `envkit.tsx`, `chars.ts`, `cues.ts`, `Scene.tsx`, and the finished films `genie.ts`, `mongol.ts`, `lighthouse.tsx`, `seakit.ts`.
- What is ours: the eight Kael scene files, the seven set files, the episode layer (timeline, windows, measured, Captions, JourneyBar, Episode, sound, probe) and the render pipeline.
- The failure: our scenes use the skill's renderer (`Char` from `cast.ts`, `CharSpec` from `draw.ts`) but bypass the acting layer. Each scene hand-builds an `actors` array with fixed specs and one or two sine bobs and never calls `set`, `flick`, `beat`, `glance`, `within` or `castAt`, so `lookmotion.ts` has nothing to smooth. `props.ts` is unused; the bucket and hammer are our own meshes.
- The method, read in full: `skill/references/acting/ACTING.md` (seven rules, mood table, the beat pattern, `act(t, at, wind, hit)`, the checklist) and `LOOK_MOTION.md` (hold, accent, drift, hold; anticipation 1/4 to 1/6 the speed of a 3-7 frame action; dead stop on impacts; dead still between accents).
- Consequence for the build: the sense of life comes from the camera plus short accents and contact, not from constant motion. More motion everywhere would be the wrong fix.

### The audit of document against film
- File: `/downloads/kael_line_audit.md`, 53 stage beats across 45 lines, one row per beat, with the line number kept separate.
- Totals: 12 realised, 25 partly realised, 16 missing. Missing beats by scene: 2, 6, 1, 1, 3, 0, 2, 1.
- Every one of the 45 lines is present as recorded voice and burned-in Arabic caption; none is cut or reworded.
- Frames in the table are computed mid-line frames from `measured.ts`, not typed.

## Open questions

| Question | Owner | Notes |
|---|---|---|
| Does the other side approve step 0, and what are their pass/fail checks? | the other side, via main | step 0 is held until then |
| Which caption family and weight? | Amin, with main | two of four comparison frames rendered: Noto Sans Arabic 900 and 700 |
| Does he want literal performance, or a two-or-three-frame suggestion? | Amin, via main | his document reads literal; the plan's timings assume literal |
| How does the new voice arrive, and in what form? | main, with the other side | the delivery method is being arranged; do not touch the voice files until it exists |
| Does the re-record change the length materially? | main, then Amin | if it does, it goes back to him before anything is retimed |
| Do moving crowds keep the render loop workable? | us | a full render is already about 2 hours |

## Changes, newest first

- 18 Dec 12:49 - source audit: the project is the skill's own source tree; the eight Kael scenes bypass the acting layer (`set`/`flick`/`beat`/`glance`/`castAt`) and `props.ts`. The 10 to 13 day estimate is void; new estimate 7 to 9 days, scene 1 playable in 2.
- 18 Dec 12:46 - this file created and committed as 0108eb8.
- 18 Dec 12:44 - audit table: 48 of 53 frame numbers corrected from hand-typed approximations to computed mid-line frames from measured.ts. File reissued.
- 18 Dec 12:43 - audit table: three scene 1 rows (the hammer swing, the needle and cloth, the look up on line 5) corrected from missing to partly realised after reading the scene code rather than the stills. Totals moved from 12/22/19 to 12/25/16. File reissued.
- 18 Dec 12:41 - audit table first issued.
- 18 Dec 12:32 - captions: Noto Sans Arabic at weight 900, size 66, stroke 7, with a per-render `captionStyle` override so weights and families can be compared without editing code. Uncommitted.
- 18 Dec 12:27 - `tools/muxvoice.sh`: two-pass loudnorm to -14 LUFS / -1 dBTP, then a measured gain and limiter stage to close the gap; master re-muxed at -14.24 LUFS / -1.02 dBTP.
- 18 Dec 12:22 - `57bcee0`: one generated clock file; workflow and mux read it; scene compositions take their length from `sceneDur(n)`; stale frame counts and range comments deleted; the stills run now fails when a still fails.
- 18 Dec 12:21 - `22f4713`: first cut of the clock refactor, which broke the stills run with non-integer `durationInFrames`, fixed in `57bcee0`.
- 18 Dec 09:40 - the delivered cut: chunks from run 50226281148 at `2659462`, stitched and voiced by hand after the stitch job failed on missing ffmpeg.
- 18 Dec 09:42 - GitHub repo deleted and confirmed 404.

## Rules learned the hard way

**Search the kit before drawing anything new.** Six passes went into a seated pose that `src/mongol.ts` already
solved for the Mongol rider. Every new drawing job starts with a search of the kit: `KIT_INVENTORY.md` and
`MANIFEST.md` are the index, and `mongol.ts` `seatLeg`, `gutal`, `mongolProp`, `yard.tsx` `MovingStone` and the set
modules are the things most likely to already exist.

**Test a kit item against its new purpose before wiring it.** A rider's leg is a seated leg until you look at it.
`seatLeg` drew a boot and a stirrup at rider coordinates; it was the right skeleton and the wrong art, and wiring it
as it stood would have replaced a working card with a broken one. The rule: reuse the function, parameterise it, and
render the new purpose before committing.

**Nothing is deleted for being unused.** Superseded code is archived with a pointer to its replacement, in
`src/archive/ARCHIVE.md`, or marked in place when extracting it would mean exporting module internals. Unused but
current code stays where it is with its reason in `MANIFEST.md`. A thing we keep and never use is only a problem when
nothing says why it is there.

**Never describe an image you have not looked at.** An ID pass was sent as proof while its colours were all
(1,0,1)-(1,0,4): technically correct, visually black, and described as visible. Two rules follow: an ID pass meant for
a human is remapped through a palette a human can read before it is sent, and any attached image is opened and looked
at first. Same class of error as reporting the projection instead of the pixels.
