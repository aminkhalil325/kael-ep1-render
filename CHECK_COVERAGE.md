# Check coverage: every rule in the study inventory, scripted or manual

The rule from Amin: a rule that is neither checked by a script nor listed for a human eye is a rule we do not have.
So every row of STUDY_INVENTORY.md appears here with exactly one verdict. No third outcome, no "later".

Order is by what a failure costs. A rule whose failure is invisible in a finished render comes first, because a rule
that fails loudly gets caught by watching anyway.

Status vocabulary: **built** (runs today), **to build** (measurable now, script not written), **needs pass** (needs
the per-part ID render pass described at the end), **manual** (a person looks, and the row says at what).

## Counts

| | count |
|---|---|
| rules in the inventory | 45 |
| scripted | 33 |
| of those, built today | 4 |
| of those, waiting on the ID pass | 9 |
| manual, with what a person looks at | 10 |
| undecided, with the reason | 2 |

## 1. Story and direction

| # | rule | verdict | check | how it is measured / what a person looks at |
|---|---|---|---|---|
| 1.1 | His document is master for story, lines and shots | scripted | `logic.master_match` | every line in `measured.ts` is compared word for word against the master document text; any difference fails with the line number |
| 1.2 | Lines are verbatim, never rewritten | scripted | `logic.lines_verbatim` | same comparison, run as its own check so a paraphrase is named as a paraphrase |
| 1.3 | One idea per shot | **manual** | - | the shot list is read by a person: a shot that carries two beats cannot be detected from pixels, only from intent. The check reports shots longer than 4 s with more than one declared beat as a flag to read |
| 1.4 | A named place gets built and established | scripted | `logic.places_built` | every place named in the script must appear in the plan's set list, and a frame must exist that shows it; a named place with no set fails |
| 1.5 | A shot with more than two named characters is flagged | scripted | `logic.cast_density` | plan rows declare cast; more than two named characters in one shot fails, which is the rule scene 1 broke |
| 1.6 | Framing changes inside a place before the place changes | scripted | `camera.coverage_variety` | two consecutive shots in the same set with an identical camera fail; the fix is a reframe, not a new build |
| 1.7 | Cut or reframe when what the viewer needs changes | **manual** | - | a person reads the cut list against the beat list. The measurement cannot know what the viewer needed at that moment |

## 2. Camera

| # | rule | verdict | check | how it is measured / what a person looks at |
|---|---|---|---|---|
| 2.1 | `f` is the vertical field of view, 1080x1920 | scripted | `camera.fov_units` | every camera key is asserted to be degrees in the vertical axis, and the frame is asserted 1080x1920 |
| 2.2 | Camera keys are data, cut keys do not interpolate | scripted | `camera.no_interpolation` | the transform data is walked frame by frame; a camera move that crosses a cut fails |
| 2.3 | Whole head in frame, face about a third of frame height | **needs pass** | `camera.head_in_frame` | head colour in the ID pass: top of the head must clear the frame edge by 2 % of height, and head height must land in 8-60 % |
| 2.4 | Camera locks when a face delivers, moves when a body acts | scripted | `camera.lock_vs_action` | per shot, camera displacement against the plan's `dialogue` flag: a dialogue shot with more than 0.05 m of camera travel fails |
| 2.5 | Cut inside the event, not between events | **undecided** | `camera.cut_energy` (advisory) | the measurement can report motion energy at the cut frame, but "inside the event" needs to know what the event is. I can report it, I cannot judge it. A person reads the report |
| 2.6 | Two-peaked motion: nothing in the 2-6 px/frame band | scripted | `camera.speed_bands` | camera speed per frame is histogrammed; any shot with more than 10 % of its frames in the band fails |
| 2.7 | The performing body is in frame at every beat that has one | **needs pass** | `camera.body_in_frame` | body colour in the ID pass: at every frame with a declared beat, the body's bounding box must be inside the frame |
| 2.8 | A face against the lens is not a shot | **needs pass** | `camera.head_in_frame` (same check) | head over 60 % of frame height fails, which is the crop defect from last night |

## 3. Acting and faces

| # | rule | verdict | check | how it is measured |
|---|---|---|---|---|
| 3.1 | A mood change is a single-frame swap, held | scripted | `animation.face_swap` | the face track's state changes on one frame and stays; a change spread over more than one frame fails |
| 3.2 | Moods change inside shots, not only on cuts | scripted | `animation.face_inside_shot` | the share of face changes that land on a cut is counted per scene; above 80 % fails |
| 3.3 | Never change two faces on the same frame | scripted, **built** | `animation.two_faces` | already enforced in `density_check.mjs`; folded into this suite so one command reports it |
| 3.4 | Something in the subject changes every 12-15 frames | scripted, **built** | `animation.frozen` | mean absolute frame difference; a run of 12 frames under 1.2 levels fails, naming the first frame |
| 3.5 | Clear contact when a character holds something | **needs pass** | `physics.contact` | hand colour must touch prop colour, within 2 px, for as long as the prop is held |
| 3.6 | Weight reads through the body | **manual** | - | a person watches the carry: shoulder drop, counterbalance, the low frequency of the step. A silhouette cannot tell a heavy walk from a light one |
| 3.7 | The prop answers the body: swings with the step, settles after contact | **needs pass** | `physics.prop_follows` | prop transform must track the hand's transform within a tolerance, and continue past it for at least 3 frames after the hand stops |
| 3.8 | The blink is a blink, not a mood change | scripted | `animation.blink` | a face state held 1-3 frames is a blink and is excluded from mood-change counting |

## 4. Physics and motion

| # | rule | verdict | check | how it is measured |
|---|---|---|---|---|
| 4.1 | Nothing stops instantly; every impact has a settle | scripted | `physics.settle` | after a contact event, the prop's motion must decay over at least 4 frames; a stop in one frame fails |
| 4.2 | Secondary motion is constant and cheap: dust, cloth, debris | **manual** | - | a person looks for it. There is no measurement for "the world is alive" |
| 4.3 | Sell impacts with the camera and one blown-out frame | **manual** | - | a person watches the impact. The blown frame can be measured, the selling cannot |
| 4.4 | Heavy = low frequency, small amplitude | scripted | `animation.weight` | per character, the dominant frequency of vertical motion; a heavy character above 2 Hz fails |
| 4.5 | No prop floating with nothing under it | **needs pass** | `physics.floating` | every prop colour must be in contact with a hand, a surface or a rope colour, or be declared airborne in the plan |
| 4.6 | No two solids interpenetrating | **needs pass** | `physics.overlap` | per-part depth in the pass: two parts occupying the same pixels with neither in front fails |
| 4.7 | Falling and sliding follow an arc, not a straight line | scripted | `physics.arc` | a prop in free fall is fitted to a parabola; a straight-line path with constant speed fails |
| 4.8 | No prop popping into or out of existence between frames | **needs pass** | `animation.prop_pop` | a prop colour that appears or vanishes without an entering or leaving move fails |

## 5. Captions and type

| # | rule | verdict | check | how it is measured |
|---|---|---|---|---|
| 5.1 | Three words a line at most | scripted | `logic.caption_words` | word count per caption state, from the same data the renderer reads |
| 5.2 | Never over a face | **needs pass** | `camera.caption_over_face` | caption band intersected with the head's bounding box: any overlap fails |
| 5.3 | Low in frame, above the platform UI band | scripted, **built** | `logic.caption_band` | the caption's ink must sit between 68 % and 92 % of frame height |
| 5.4 | Hard swaps, one state per change, no fade or typewriter | scripted, **built** | `logic.caption_swap` | caption ink changes in one frame; a change spread over more than one frame fails |
| 5.5 | Cadence about half a second, driven by the voice | scripted, **built** | `logic.captions` | a caption is on screen for every line window and absent outside one; a change inside a line fails |
| 5.6 | Typeface is part of his style | scripted | `logic.caption_font` | the loaded family is asserted to be the Cairo file in the repo at weight 700, and a rendered frame is checked for the fallback |

## 6. Sound

| # | rule | verdict | check | how it is measured |
|---|---|---|---|---|
| 6.1 | Cut picture and captions on audio onsets | scripted | `sound.cut_on_onset` | every cut frame is compared with the nearest line start and the nearest sound cue; more than 6 frames away fails |
| 6.2 | Continuous bed, no silent gaps | scripted | `sound.no_gap` | the mixed track is scanned for any window below -50 dBFS longer than 0.3 s |
| 6.3 | Sound plan exists as data before the mix | scripted | `sound.files_present` | every slot in `REQUIRED_FILES` must exist on disk with a licence row in SOUND_LICENCES.md |

## 7. Technical and verification

| # | rule | verdict | check | how it is measured |
|---|---|---|---|---|
| 7.1 | The clock comes from the tools, never hand-edited | scripted | `tech.clock_regenerated` | `gen_timeline.mjs` is re-run and its output diffed against the committed file; a difference fails |
| 7.2 | Beats are offsets from the line they sit on | scripted | `tech.beats_offsets` | acting keys are asserted to be offsets, not absolute seconds |
| 7.3 | tsc clean before any dispatch | scripted | `tech.tsc` | the CI job runs `tsc --noEmit` before any render job starts |
| 7.4 | A check that fails is worth more than a check that reports | **manual** | - | this is a rule about how checks are written. A person reads the check list and asks of each one: can this fail? |
| 7.5 | Verify the render, not the intent | **manual** | - | a person confirms that every number quoted in a report came from a decoded frame, not from a projection. Tonight's transform dump is the example |
| 7.6 | A workflow that pushes must rebase first | scripted | `tech.rebase` | the workflow file is asserted to contain a rebase before push |

## Rules I could not decide

Two, and both for the same reason: the measurement exists but the verdict is a judgment about intent.

- **2.5 Cut inside the event.** I can report the motion energy at the cut frame and whether the cut lands on a peak.
  I cannot decide whether that peak was the event the beat was about. Reporting it is honest; calling it a pass is not.
- **1.3 One idea per shot.** I can flag shots that declare more than one beat and are longer than 4 s. Whether two
  declared beats are one idea is a reading of the scene, not a property of the frames.

## The ID pass

Nine of the scripted checks need to know which pixels are the head, the body, a hand, a prop or the ground. Colour
heuristics on the finished frames are not good enough: tonight they failed three different ways on three shots, because
the face is lit cool in one shot and warm in the next, and a beam crosses it in a third.

The fix is a second render pass at low resolution (270x480, about a sixteenth of the pixels) where each part is drawn
in a flat unique colour on black, with a depth buffer. Then every one of those nine checks has an exact answer instead
of an estimate, and the pass costs minutes rather than the hour and a quarter a beauty render takes.

Until that pass exists, those nine checks are listed as **needs pass** and no shot is signed off on them.
