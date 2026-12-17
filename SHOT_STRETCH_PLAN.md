# If the episode stretches to the recorded take (184 s): what it does to the shot list

Nothing has been changed on the timeline: the active cut is still his 120 s.

Done since this was written: the windows moved into `src/episode/windows.ts` (his 120 s and the take), `WINDOW_SET` is
now `'take'`, and the take was trimmed to 165.10 s by removing only pause that ran past 0.8 s. Twelve of the shots below
are built and keyed to their lines. The table at the top of this file is the pre-trim estimate; the live numbers are in
the report and in `VO_TIMING.md`.

## Measured take

Eight files, one per scene, 285 words, 183.64 s total. That is 1.55 words/second, against his document's arithmetic
rate of 2.375. Every scene but two comes in longer than his window.

| scene | his window | take | stretch | shots built | avg shot at his window | avg shot at the take | shots needed at 2.4 s | new shots |
|---|---|---|---|---|---|---|---|---|
| 1 village | 16 s | 30.84 s | 1.93x | 4 | 4.0 s | 7.7 s | 13 | +9 |
| 2 market | 14 s | 25.08 s | 1.79x | 4 | 3.5 s | 6.3 s | 11 | +7 |
| 3 square | 21 s | 37.60 s | 1.79x | 5 | 4.2 s | 7.5 s | 16 | +11 |
| 4 price | 14 s | 21.72 s | 1.55x | 5 | 2.8 s | 4.3 s | 10 | +5 |
| 5 stone | 12 s | 21.76 s | 1.81x | 5 | 2.4 s | 4.4 s | 10 | +5 |
| 6 road | 14 s | 12.96 s | 0.93x | 3 | 4.7 s | 4.3 s | 6 | +3 |
| 7 gate | 15 s | 22.28 s | 1.49x | 5 | 3.0 s | 4.5 s | 10 | +5 |
| 8 test | 14 s | 11.40 s | 0.81x | 4 | 3.5 s | 2.9 s | 5 | +1 |
| **total** | 120 s | 183.64 s | 1.53x | 35 | | | 81 | +46 |

"Shots needed at 2.4 s" uses the middle of the two cadence rules in play: his document asks for a new visual or angle
every 1.5-3 s, the skill asks for a new visual idea every 2-4 s. 2.4 s satisfies both.

## The two things this changes

**The stretch is not uniform.** Scene 1 nearly doubles (1.93x), scene 8 comes in at 0.81x of its window. One global
scale factor is therefore wrong: the scene windows have to be set per scene from the take, not multiplied.

**At 184 s the shot list is short by about 46 shots.** Left as they are, the six longer scenes would hold single shots
of 4.3-7.7 s, well past what his document asks for. The shots themselves do not need new sets: his own scene
descriptions already contain the actions the current list skips, so most of the new shots are actions he wrote and we
have not built yet.

## The new shots, scene by scene (all from his own text)

**1 village (+9, to 13).** The bucket coming up on the rope; his hands setting it down with contact; his father's hammer
striking, shoulder and wrist; Kael pushing the piece of rock beside him; his mother's needle and cloth, hands only; her
eyes lifting to him while she talks; his face on the paper before the rack focus; a wide of the lane with the smoke; the
paper back in his hands at the end.

**2 market (+7, to 11).** The crowd pulling sacks aside to open the way; the guard's hand out of his pouch with the
coin; the vendor bending from the knees; the red banners low against the sky; Kael turning his head; his father's hand
landing on his shoulder; an insert of the cart wheel pressing the dirt.

**3 square (+11, to 16).** The clerk's hands breaking the wax; the roll opening under its own weight; the ice child's
pointing finger (a shot of its own, after the map tracking); the fire girl's finger at the wick; the spark; the flame
settling inside the glass; the crowd's faces; Kael stepping forward past his mother's shoulder; the clerk's finger on
the test line; the badge under the portrait.

**4 price (+5, to 10).** The folded announcement in his hand; his father's fingers on one chisel; the hammer set down on
the cloth with contact; his mother's hands putting bread and dried fruit in the bag; Kael looking from the tools to his
parents.

**5 stone (+5, to 10).** The second stone trembling before it slides; Kael's half step back; his fingers tightening;
his father's stillness, held; the travel bag coming up off the ground.

**6 road (+3, to 6).** The ice traveller's hand on the crate lid; the fire traveller's lantern held steady; the caravan
line stretching behind him.

**7 gate (+5, to 10).** The gate swinging inward on its hinges; students crossing the threshold; the two students
laughing together; Kael's eyes and then away; the guard's open palm stopping him.

**8 test (+1, to 5).** The king's face held, not smiling, before the final hold.

## What it costs elsewhere

- Episode length 183.64 s = 5,509 frames at 30 fps, against 3,600 now: **+53% render time**. At 74.5 s/frame on this
  box that is about 114 hours at 30 fps, about 57 on twos.
- Per-line timing: the take is one file per scene, so the line edges inside each file still have to be found before
  shots can be keyed to lines. Silence detection is not enough on its own (scene 1 has 16 speech segments for 7
  lines, because the read pauses inside sentences); this needs forced alignment once the cut is locked.
- `VO_TIMING.md` and the caption timings are generated from the planned windows and would be regenerated from the
  alignment.

## What I need to know before touching anything

Whether the windows move to the take, and if so whether scene 6 and scene 8 keep their recorded lengths (12.96 s and
11.40 s) rather than his 14 s each. Once that is settled the windows change in one place, `timeline.ts`, and the shot
work above follows.
