# Study inventory: every rule and skill held, and what each one is for

Written 19 December 2025 for Amin's "apply every rule before you build" instruction. Phase one of four: study, plan,
build, verify. This file is the inventory only. It states, for each rule or skill, what it constrains, what goes wrong
without it, and whether it has actually been applied in a build here. The last column is the honest one and it is the
point of the exercise: the rules never applied are the ones that will bite.

Legend for **Applied**: **yes** = used in a shipped render; **partly** = used in code or in one scene but not carried
across the episode; **no** = held as knowledge, never exercised in a build.

## 1. Story and direction

| rule | what it constrains | what goes wrong without it | applied |
|---|---|---|---|
| His document is master for story, lines and shots | every scene's words, order, camera and beats | we invent, and the episode stops being his | yes |
| Lines are verbatim, never rewritten | the 45 VO lines | paraphrase drifts the meaning and the feeling tag | yes |
| One idea per shot | the shot list | a shot with two ideas reads as neither, and the cut has nothing to land on | partly: true in scene 1's bucket beat, false in scenes 2-8 which are single long moves |
| A named place gets built and established | sets | the academy, the city and the king are talked about and never seen | no |
| A shot with more than two named characters is flagged | staging | three characters in one lane becomes a group photo with dialogue over it | no: scene 1 does exactly this |
| Framing changes inside a place before the place changes | coverage | a location change costs a build when a reframe would have carried the beat | partly |
| Cut or reframe when what the viewer needs to change | shot length | the scene holds a wide for 158 frames because nothing decided to cut | partly |
| Anticipation is supplied by the hold before, or by the cut into it | accent shape | our accents ramp in and out over 20-30 frames where the reference does it in 1-13 | no |

## 2. Camera

| rule | what it constrains | what goes wrong without it | applied |
|---|---|---|---|
| `f` is the vertical field of view in degrees, 1080x1920 | every lens in every scene | focal lengths stop meaning anything and shots cannot be compared | yes |
| Camera keys are data, cut keys do not interpolate | the KEYS tables | the camera flies 60 m across the desert between shots (it did, once) | yes |
| Whole head in frame, face about a third of frame height | every character shot | the crop defect: heads at 54-84 % with the top cut off | yes, since the framing report |
| The camera locks when a face delivers, moves when a body acts | camera vs subject | a moving camera under dialogue reads as noise; a locked camera under action reads as dead | partly |
| Cut inside the event, not between events | cut placement | cuts are visible seams instead of being hidden in motion | no |
| Two-peaked motion: dead still or violent, nothing in the 2-6 px/frame band | camera speed | constant drift reads as neither a hold nor an accent | no |
| The performing body is in frame at every beat that has one | framing | the action happens off camera and the shot is of an empty lane | yes, since the framing check |
| A face against the lens is not a shot | framing | extreme close-ups that crop the head and read as a mistake | yes, after tonight |

## 3. Acting and faces

| rule | what it constrains | what goes wrong without it | applied |
|---|---|---|---|
| A mood change is a single-frame swap, held | face tracks | eased faces read as melting | yes |
| Moods change inside shots, not only on cuts | face tracks | every expression arrives on a cut and the scene reads as statues | yes, since the face tracks |
| Never change two faces on the same frame | staggering | the frame twitches | yes, enforced in `density_check.mjs` |
| Something in the subject changes every 12-15 frames | density | a stretch with nothing changing is dead | yes in scene 1, measured; not enforced for scenes 2-8 |
| Clear contact when a character holds something | props | the drawing floats 1.8 m from her hands; the bucket hangs off a rope with no hand on it | partly: bucket yes, drawing no |
| Weight reads through the body: shoulder drop, counterbalance, low frequency | poses | a carried object looks like it is floating beside the actor | yes, in the bucket beat |
| The prop answers the body: swings with the step, settles after contact | props | objects teleport to their marks | yes, in the bucket beat |
| The blink is a blink, not a mood change | face tracks | a misread blink becomes a reported defect | yes |

## 4. Physics and motion

| rule | what it constrains | what goes wrong without it | applied |
|---|---|---|---|
| Nothing stops instantly; every impact has a settle | motion | impacts read as cuts | partly: bucket settle only |
| Secondary motion is constant and cheap: dust, cloth, debris | world | rigid everything reads as statues | no |
| Sell impacts with the camera and one blown-out frame | impact staging | impacts are felt as subject displacement, which the reference never does | no |
| Heavy = low frequency, small amplitude | character motion | all characters move at the same rate and weight stops reading | no |

## 5. Captions and type

| rule | what it constrains | what goes wrong without it | applied |
|---|---|---|---|
| Three words a line at most | caption states | text walls | yes |
| Never over a face | caption placement | the caption lands on a chin | yes, verified per frame |
| Low in frame, above the platform UI band | caption placement | the UI covers the words | yes |
| Hard swaps, one state per change, no fade or typewriter | caption timing | the text draws attention to itself | yes |
| Cadence about half a second, driven by the voice | caption timing | captions lag the voice | yes in scene 1: 47 states on the measured times |
| Typeface is part of his style and not ours to change | typography | a substituted look | yes: escalated rather than substituted |

## 6. Sound

| rule | what it constrains | what goes wrong without it | applied |
|---|---|---|---|
| Cut picture and captions on audio onsets | timing | nothing lands on the beat, because there is no beat | no |
| Continuous bed, no silent gaps | the mix | dead air under held shots | no |
| Sound plan exists as data before the mix | `src/episode/sound.ts` | sound gets improvised at the end | no: the plan exists, no file has ever been mixed |

## 7. Technical and verification

| rule | what it constrains | what goes wrong without it | applied |
|---|---|---|---|
| The clock comes from the tools, never hand-edited | `measured.ts`, `timeline.generated.json` | a scene length drifts from the take | yes |
| Beats are offsets from the line they sit on | acting keys | every VO re-read breaks every beat | yes |
| tsc clean before any dispatch | the codebase | a render dies 20 minutes in | yes |
| A check that fails is worth more than a check that reports | verification tooling | a pass that was not earned | yes: `density_check`, `framing_check`, `framing_report` |
| Verify the render, not the intent | delivery | reporting the projection instead of the pixels | yes, from tonight |
| A workflow that pushes must rebase first | CI | a finished render is thrown away because main moved | yes, after it happened |

## 8. Skills held but not exercised on this production

Named so they are not mistaken for applied:

- **deep-research** and **web_search/web_fetch** for source-backed facts. Used for the reference studies, not yet for
  the episode's own period/geography details.
- **scheduling**, **flights**, **hotels**, **restaurant-booking**, **food-ordering**, **rideshare**, **shopping**,
  **movie-tickets**, **payments**: no bearing on this production, listed so the inventory is complete.
- **google-docs** and **presentations**: not used; the deliverables here have been markdown and video.
- **speaking**: not used for the VO. The lines are recorded by Amin, which is the right call; the skill exists if we
  ever need a scratch track to cut against.
- **document-signing**, **care-booking**, **authenticator-codes**, **agent-mail**: no bearing.
- **i2i-execution**: in use by the peer channel, not by this task.

## What this inventory says about tonight

Three of the biggest rules on the list were never applied and each one produced a visible defect: one idea per shot
(three characters in one lane), a named place gets built (the academy and the city never seen), and cut inside the
event (every cut is a seam). The framing rule was applied and immediately found a crop that four people had already
watched and not measured. That is the argument for applying all of them before building: the rules we skipped are the
ones that cost a re-render.
