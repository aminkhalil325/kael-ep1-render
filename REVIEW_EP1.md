# Review: episode 1 as delivered (165.10 s, 4953 frames)

Status: this is a review from the film's own data and code, not from watching the file. `/downloads/kael-episode1.mp4`
is not in this agent's filesystem, so the visual and audio judgements below stop where the data does. Everything marked
PROVEN is computed from the timeline and the shot keys that produced the file; everything marked TO JUDGE needs the
file itself.

## The film's own shape, measured

| scene | window | shots | average shot | longest shot |
|---|---|---|---|---|
| 1 village | 28.60 s | 8 | 3.58 s | 7.90 s |
| 2 market | 23.11 s | 7 | 3.30 s | 6.20 s |
| 3 square | 35.02 s | 9 | 3.89 s | 9.57 s |
| 4 price | 17.79 s | 5 | 3.56 s | 7.56 s |
| 5 stone | 19.18 s | 5 | 3.84 s | 7.68 s |
| 6 road | 12.96 s | 4 | 3.24 s | 4.17 s |
| 7 gate | 18.90 s | 5 | 3.78 s | 7.40 s |
| 8 test | 9.54 s | 4 | 2.38 s | 4.00 s (broken) |

## The list, best improvement per hour first

### 1. The ending never plays. PROVEN. 155.56-165.10 s
Scene 8's camera keys sit at 10.4 s and 10.6 s inside a scene that is only 9.54 s long. The tilt up to the gallery is
cut off mid-move at 9.54 s and the king's close-up, the last beat of the episode, is never rendered at all. The film
ends on a half-finished tilt.
Fix: re-time the shot to the window, tilt 6.6-8.2 s, king close-up 8.2-9.54 s.
Cost: 20 minutes of code, then re-render scene 8 only (286 frames; about 15 minutes on the CI runner, 3.5 hours here).
Re-render: yes, scene 8 only.

### 2. A seven-frame flash at the gate. PROVEN. 136.66-136.91 s
Scene 7's opening low-angle push-in on the towers is cut after 0.25 s because the first cut is keyed to line 39, which
starts a quarter second into the scene. A viewer sees a flash, not a shot.
Fix: let the tower shot run to its own 2.4 s key and start the profile shot there.
Cost: 10 minutes of code, then re-render scene 7 (567 frames; about 30 minutes on CI).
Re-render: yes, scene 7 only.

### 3. A third of the film is held shots. PROVEN, needs a look. 55.4 s in eight shots
Eight shots run 5.8-9.6 s each: scene 1 shot 8 (20.70-28.60), scene 2 shot 7 (45.51-51.71), scene 3 shot 5
(62.79-69.04) and shot 9 (77.16-86.73), scene 4 shot 5 (96.96-104.52), scene 5 shot 5 (116.02-123.70), scene 7 shot 2
(136.91-142.74) and shot 5 (148.16-155.56). They are the ends of scenes where the remaining lines have no cut of their
own, which is exactly the padding the episode was supposed to avoid.
Fix: one more angle at the next line boundary inside each hold, from actions already in his text (the mother's eyes
lifting, the guard's open palm, the queue's faces, the king's robe moving, the bag coming up off the ground).
Cost: 2-3 hours of code for eight shots, then re-render the six scenes they sit in.
Re-render: yes, scenes 1, 2, 3, 4, 5 and 7.

### 4. The captions and the beats are timed to arithmetic, not to the voice. PROVEN
Every caption and every line-keyed camera beat comes from the planned timings in `timeline.ts`, which distribute the
words at his document's 2.375 words per second. The recorded voice reads at about 1.55. The result: every scene's
captions finish 1.6-7.0 s before its window ends (4.95, 3.67, 7.04, 5.03, 5.58, 1.64, 4.46, 4.06), so 36.4 s of the
film has voice with no caption on it, and the shot boundaries drift against the speech.
Fix: forced alignment of the eight voice files, then replace the planned times with the measured ones; captions and keys
follow from the same source.
Cost: 2-4 hours (the alignment tooling), then a full re-render.
Re-render: yes, the whole episode.

### 5. There is no music and no sound design. PROVEN
The delivered file carries the voice only: the music beds and the 28 sound cues in `src/episode/sound.ts` are written,
timed and named, but no audio files exist for them, so the render ran with voice alone. A viewer hears a read, not a
film. This is the single biggest thing between the current cut and one that holds a stranger.
Fix: build the beds and cues to the plan, then render with `--props '{"withSound":true,"withVo":true}'`.
Cost: the largest item on this list, 1-2 days of sound work, but it is the one that changes how the film feels.
Re-render: yes, whole episode, but it is one render, not two.

### 6. Scene 4 shot 2 is 1.39 s. PROVEN, needs a look. 90.59-91.97 s
A shot shorter than a second and a half between the father's look and the tools. Either it reads as a deliberate snap or
as a mistake; the file will say which.
Fix: if it reads as a mistake, hold it to 2 s by moving the next cut.
Cost: 10 minutes; re-render scene 4.

### 7. What I cannot judge without the file
- whether each shot reads in its first half second (needs the frames)
- whether the camera moves feel purposeful or merely continuous
- whether motion has weight and anticipation, or linear easing
- whether the crowded scenes (market, square, gate) are readable
- whether the voice and the picture are in the same rhythm, and whether the ending earns its stop
These are the questions that decide whether a viewer stays, and they need the mp4.

## Order of work if the list is approved

1 and 2 first: 30 minutes of code and two short scene re-renders turn a broken ending into a working one. Then 3 and 4
together, since both touch every scene and should share one re-render. 5 whenever the sound is ready. 6 rides along with
whichever re-render is happening.
