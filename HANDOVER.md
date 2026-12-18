# Kael, episode 1: project handover

Written 17 December 2026, after rendering stopped working on this machine. Everything here is verifiable from the files
and the commands below; nothing depends on an agent's memory.

## What this is

Episode 1 of Amin's animated series, built with the master-animated-shorts skill. Amin wrote the episode; we build and
direct. His document is master for story, lines and shots:

`/downloads/Kael_Episode_1_Master_and_Script_v2-21e0a40a-b27c97fd.docx`

120 s, 8 scenes, 45 Egyptian-Arabic VO lines with feeling tags. His visual constants for Kael: yellow hair, red shirt,
round head (built as the skill's wide bean), friendly, never smug. The skill's locked look is the look; his document's
"Zeej-style 3D" line is void by his own later word.

## Where things are

- project: `/downloads/projects/dozly-clps/project` (Remotion 4, 1080x1920, 30 fps, node_modules installed)
- skill: `/downloads/projects/dozly-clps/skill`
- source of every number: `src/episode/timeline.ts` (scene windows, line timings, captions)
- the 45 lines verbatim: `src/episode/lines.ts`
- the sound plan: `src/episode/sound.ts` (16 beds, 28 cues, mix spec; no audio files exist yet)
- camera audit against his document: `CAMERA_AUDIT.md`
- scene 1 polish items still open: `POLISH_SCENE1.md`
- VO timing table: `VO_TIMING.md` (generated, do not hand-edit)

## Which set each scene-1 composition uses

`VillageSet` in `village.tsx` is the locked village layout and it has not been touched, so the 200 rendered frames of
`Village` still match their set exactly. `VillageB` does not use it: it composes `VillageSetB`, its own copy of the same
village built from the same exported pieces (`VSky`, `VLand`, `VGrass`, `Dust`, `LensProps`, `FarHills`, `FarRoofs`,
`Smoke`, the six `MudHouse`s, `Well`, `Barrels`, `Awning`, `Pots`, `ClothLine`), with one change: `Workshop` stands at
z -5.7 beside the well at z -4.2 instead of twelve metres down the lane, which is what his text describes ("two steps
from the well to the workshop"). It also adds the rock block he works on.

Scene 1 in VillageB is six shots: the drawing push-in, the village tracking move, the bucket lifted off the well, the
workshop with his father striking and Kael pushing the rock, his mother with the paper, then the rack focus to Kael.

Character props added to `draw.ts` for scene 1: `needle` and `cloth`, so his mother can be mending with a needle in one
hand and the cloth in the other. Her eyes lift to Kael on line 5, which is a spec change in the scene, not a shot.

## Switching cuts

The eight scene windows live in exactly one file: `src/episode/windows.ts`. Two tables are in it, `HIS_WINDOWS`
(his document, 120 s) and `TAKE_WINDOWS` (the recorded voiceover, trimmed to 165.10 s: the raw files run 183.64 s and
the trim only removes pause that ran past 0.8 s, plus 0.3 s at each file edge, so no word is cut). `WINDOW_SET` is
currently `'take'`. The switch is one word in that file; nothing else in the code names a cut.

Verified by flipping it both ways: `his` gives 3600 frames, scenes 0-16 ... 106-120; `take` gives 4953 frames, scenes
0-28.60 ... 155.56-165.10, with all 45 lines and 106 caption chunks re-derived. Episode length, line timings, captions
and `VO_TIMING.md` all follow the switch. Every camera key is now line-relative or scene-length-relative, so no camera
freezes at an old end when the window changes.

It is a literal rather than an environment variable on purpose: webpack does not inline `process.env` into the render
bundle, so an env switch would read as undefined at render time and silently leave the build on `his`.

What does not follow the switch: the per-scene camera keys. They are authored per cut (the take cut needs about 46 more
shots, see `SHOT_STRETCH_PLAN.md`), so a cut change means the shot work, not just the data.

## What is built

Eight scene compositions plus the episode, all compiling (`npx tsc --noEmit`) and bundling (`npx remotion bundle`):

| composition | frames | file | set |
|---|---|---|---|
| Village | 480 | VillageScene.tsx | village lane on `VillageSet`, the original locked layout, **the fallback cut** of scene 1 |
| VillageB | 480 | VillageSceneB.tsx | scene 1 as his six shots, on `VillageSetB`: the workshop moved beside the well |
| Market | 420 | MarketScene.tsx | market street, caravan, coin |
| Square | 630 | SquareScene.tsx | square, sealed board, king's plaque, lantern |
| Home | 420 | HomeScene.tsx | yard at home, then a time cut to the market table |
| Stone | 360 | StoneScene.tsx | yard, stone pile, the stone that moves |
| Road | 420 | RoadScene.tsx | road, ice crates, lantern, the city on its hill |
| Gate | 450 | GateScenes.tsx | gate, steps, queue, tower |
| Test | 420 | GateScenes.tsx | same set, the first test and the king |
| Episode | 3600 | episode/Episode.tsx | all eight on his scene windows, captions, journey bar, sound |

Camera keys are shot lists that follow his document, with cuts landing on the line numbers that carry them (a key
marked `cut: true` is a real cut, not a fast move).

## What is unseen

Every set except the village lane and the market street was written without ever seeing a frame: square, home yard,
yard, road, city hill, gate, tower, the drawing prop, the market table, the king figure. They compile; they have never
been looked at. Nothing here should be called locked until `tools/stills8.mjs` has produced eight stills and someone has
looked at them.

Seen and passed earlier: `kael_v4.jpg` (Kael, locked), `village_v8_locked.jpg` (scene 1 set, locked),
`out/stills/mk2_300.jpg` (market, first pass only).

## Render state on disk

- scene 1, old composition `Village`: frames **270-469 are final and contiguous** (200 frames, as chunk files
  `out/measure_Village_<a>-<b>.mp4`). 230-269 exist but are pre-lock and must be re-rendered. 0-229 were never rendered.
- previews: `scene1_PREVIEW_270-453.mp4` (6.1 s, 184 frames, labelled PREVIEW) and an older 4 s one.
- scene 1, new composition `VillageB`: nothing rendered. If the master cut is the new shots, scene 1 renders again
  from zero, and the 200 frames above only serve the fallback cut.
- scenes 2-8: nothing rendered.

## Why rendering stopped

At 10:53 the sandbox restarted and, from then on, every render dies about 2 s in with
`The browser crashed while rendering frame X` / `target-closed`, including frames that had rendered fine at 10:09.

Ruled out, with evidence: memory (1.5 GB free), disk (494 GB free), OOM in dmesg (none), a stale bundle (rebuilt), a
corrupt browser binary (force-reinstalled, 102 MB), the GL backend (`swiftshader` and `angle` give "Error creating
WebGL context", `swangle` is the only one that makes a context and it is what crashes), backgrounded processes (a
strictly foreground run fails the same way), child-process reaping (a single-process Chrome with `--no-zygote` fails
the same way). The one remaining difference from the working hours is the restarted sandbox itself.

What would fix it: a machine where Chrome's GPU/renderer path works, i.e. a normal VM rather than this restarted
sandbox. Nothing in the project needs to change to render there.

## Exact commands

    cd /downloads/projects/dozly-clps/project

    # does rendering work at all? one frame, foreground, ~80 s
    timeout 100 node tools/chain.mjs 471 471 1

    # eight stills, one per scene, in one run (fails fast on the first failure)
    node tools/stills8.mjs
    node tools/stills8.mjs --only 3          # a single scene
    node tools/stills8.mjs --keep-going      # do not stop at the first failure

    # a scene chain, 8-frame chunks; it skips chunks already on disk
    node tools/chain.mjs 0 480 8              # any range: node tools/chain.mjs <from> <to> <chunk>
    COMP=VillageB node tools/chain.mjs 0 480 8   # the scene 1 master cut; output measure_VillageB_<a>-<b>.mp4
    COMP=Market node tools/chain.mjs 0 420 8     # another composition, same chunker

    # rebuild the VO timing table after touching timeline.ts
    node tools/vo_timing.mjs

    # type check and bundle without a browser (both work with rendering down)
    npx tsc --noEmit
    npx remotion bundle --out-dir /tmp/bundle --concurrency=1

    # a labelled preview from existing chunks (concat + burnt-in label, cheap)
    # pv_list.txt lives one level up, beside the previews: one 'file ...' line per chunk, in order
    ffmpeg -f concat -safe 0 -i ../pv_list.txt \
      -vf "drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf:text='PREVIEW':fontsize=38:x=(w-tw)/2:y=h-140:box=1:boxcolor=black@0.55" \
      -c:v libx264 -crf 21 -preset veryfast out.mp4

Rate to plan with: 74-76 s per frame at 1080x1920 on this box's one vCPU. Scene 1 at 480 frames is about 10 hours of
wall time; the whole episode at 30 fps is about 74 hours. Twos halves it; Amin has not answered the twos question.

## What remains, in order

1. Look at eight stills (`tools/stills8.mjs`), then a look pass on every set that fails. Expect the unseen sets to need
   one aimed round each, the same way the village did.
2. Render scene 1 to completion (VillageB if his shots win, Village if the fallback is kept), then scenes 2-8.
3. Record the 45 lines from `VO_TIMING.md` in Egyptian Arabic with the feeling tags, then replace the planned timings
   with the alignment times in `timeline.ts`; captions and frames follow automatically.
4. Build the mix from `src/episode/sound.ts`: the beds and cues are named and timed, the files do not exist yet.
5. Episode assembly is already wired: render `Episode` with `--props '{"withSound":true}'` once the stems exist.

## Open questions for Amin

1. Twos or ones for the final render (asked 07:37, unanswered).
2. Whether the village look is right for the series (asked 07:37, unanswered).
3. His document's scene 1 asks for the mother's drawing and her close-up. Built as VillageB; the fallback cut exists in
   case the renderer never returns. No answer needed unless he wants the old cut kept.

## What scene 1 now does, and the next real gap (18 December, late)

Scene 1 is built on the chosen VO reading: `public/audio/vo/s01.m4a`, 25.04 s, 751 frames at 30 fps. The clock comes
from `tools/align_vo.mjs` (line times from the take) then `tools/gen_timeline.mjs` (the episode clock); never hand-edit
`measured.ts` or `timeline.generated.json`. The bucket beat is written as offsets from line 4 in `src/kael/s1.ts`, so it
rides the clock instead of breaking when the reading changes.

The scene now has two layers it did not have this morning:

- captions (`src/kael/captions.tsx`): the seven scene-1 lines, at most three words on screen, advanced word by word on
  the measured times, 47 states, hard swaps at 68 % of frame height, white with a 14 px outline and a tight shadow.
- face tracks (`KAEL_TRACK`, `FATHER_TRACK`, `MOTHER_TRACK` in `src/kael/s1.ts`): 63 real face changes, staggered so no
  two characters change on the same frame, never a caption-only stretch, a character changing inside every 20 frames.

Both rules are enforced by code, not by eye: `node tools/density_check.mjs` fails if two characters change on one frame,
if any 20-frame window has no character change, or if a key sets a field to the value it already had. `node
tools/framing_check.mjs` projects every character through the camera and fails if a frame has nobody on screen; it
found the last three seconds of the scene rendering as bare desert, because shot 8's camera keys still aimed at Kael's
starting mark rather than the rock where he actually stands. `node tools/transform_dump.mjs` writes the exact per-frame
transform of every drawn part plus the camera (CSV and JSON); the render workflows upload it next to the clip.

### The next real gap: faces are too small to read

The face keys work, and they do not read. Measured on two check frames 70 apart, the mean difference across the frame
is 1.39 grey levels and 1.8 % of pixels change by more than 10. The reference films sit at a median frame difference of
2.1 to 2.6 with 17 to 39 % of pixels changing by more than 5. The changes are happening; in a wide shot a face is a few
hundred pixels, so almost none of that change lands on screen.

More keys will not fix it. The fix is staging: scene 1 holds too many wide frames with three small characters in them,
and the density the references earn comes from tighter framing where a face change is legible. Next pass should re-block
scene 1's shot sizes so the character who is changing is big enough to see changing, then re-run `density_check.mjs` and
measure the rendered frames, not the code.

### Known, not fixed

- The mother's drawing is a free-standing prop placed for the opening insert, not held in her hand. Parenting it to her
  hand was attempted and broke shot 1 (the frame rendered empty), so it is reverted and needs shot 1 re-blocked against
  the hand position.
- Shot 1 is a pure insert of the drawing: no character is on screen in frames 0-58, by design.
