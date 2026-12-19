# Two inventories, side by side

Ours (STUDY_INVENTORY.md) against theirs (00-KAEL_PRODUCTION_RULES_INVENTORY). Written after both were read in full.
The status vocabulary is theirs: **BINDING** (set by the owner or his document), **WITHDRAWN**, **MEASURED** (a number
from a named cut or from the code), **UNTESTED**, **OPEN**.

Their list is better structured than mine was: it carries a status on every row, and it separates observations from
rules. Mine carried an "applied" column, which answers a different question: not "is this a rule" but "have we ever
actually done it". Both columns are needed and mine now has both.

## What they hold that I did not

| # | Their rule | Status they give it | What it costs me |
|---|---|---|---|
| A2 | Length follows the story, not a pace figure | BINDING, owner's ruling | This is the one that matters tonight. Route A is a pace figure. See the disagreement section |
| A3 | A fixed words-per-minute target for the read | WITHDRAWN | My whole 120 s arithmetic is built on 2.375 w/s. If it is withdrawn, so is the arithmetic |
| A4 | Do not set a per-scene time budget | UNTESTED | I set eight of them tonight. My defence is below, and it is not that the rule is wrong |
| B1 | Pauses should not be uniform | MEASURED on a superseded cut: 87 pauses, 61.19 s of silence, 45 of them between 0.78 and 0.85 s | The single most useful number either of us holds. It is the same defect I measured tonight from the other side, and it names the owner's own words |
| B2 | Leave about 0.4 s of tone at head and tail | UNTESTED, carried from a prior failure | My pause trim starts at the first phoneme. That is how a word loses its first consonant |
| C3 | One light source doing several jobs | UNTESTED | Not in my list at all. It is a lighting rule and we have eight sets to light |
| C4 | Every shot needs a named motion carrier | UNTESTED as a predictor | Mine says "secondary motion is constant and cheap", which is not the same thing: theirs is a check on a shot before it is built, mine is a note about the world |
| D1 | Every line needs evidence on screen | UNTESTED, a flag list not a gate | Mine has nothing per line. This is the cheapest check in either document and it would have caught the drawing floating 1.8 m from her hands before the render |
| D2 | Five things on a shot card: subject, light, motion carrier, camera move in words, evidence | UNTESTED | My shot table has idea, line and rules. It is missing three of the five |
| D3 | A camera move written in words, not "dynamic" | UNTESTED | My KEYS are numbers. Numbers are exact for a machine and useless for a reader who has to judge whether the move is right |
| E2 | Captions bold, from the owner's own request | BINDING, and MEASURED from the code as not met | See the correction below: their measurement is stale |

## What I hold that they do not

| # | Mine | Status | Why it is worth having |
|---|---|---|---|
| 1 | The head is 0.73 m across and reads at 33 % of frame height; 54-84 % crops it | MEASURED from rendered frames, tonight | Their C5 measures whether the picture changes; nothing in their list measures whether a face is inside the frame. This found the defect four people had already watched past |
| 2 | Never change two faces on the same frame | BINDING, enforced in density_check | A staggering rule that fails a build, not advice |
| 3 | Something changes in the subject every 12-15 frames | MEASURED on scene 1, enforced | Stricter than their C5, which flags only near-zero frame difference over a stretch |
| 4 | Weight reads through the body, and the prop answers the body | MEASURED in the bucket beat | Their physics section has "nothing stops instantly" but nothing about a carried object |
| 5 | Beats are offsets from the line they sit on, never absolute frames | BINDING, in code | This is what makes tonight's re-record survivable: replace the audio and every beat moves with its line |
| 6 | The clock comes from the tools, never hand-edited | BINDING | measured.ts and timeline.generated.json |
| 7 | Verify the render, not the intent | BINDING, learned by failure | I reported a projection once and it was wrong |
| 8 | A check that can fail is worth more than a check that reports | BINDING | Three checkers, three real defects |
| 9 | A workflow that pushes must rebase first | MEASURED, after a render was thrown away | |
| 10 | Caption cadence about half a second, driven by the voice; 47 states in scene 1 | MEASURED | Their F2 observes word-by-word captions in the reference but does not turn it into a cadence |
| 11 | The whole overrun is pause, not articulation: 161.67 s becomes 120.95 s with gaps capped at 0.20 s | MEASURED tonight, per scene | Nobody else holds this and it is the fact the length decision turns on |
| 12 | The document's own per-scene rates vary from 0.86 to 3.31 words a second | MEASURED from the document and the line file | The 2.375 average hides a factor of four inside the episode |

## Where we disagree on whether something is a rule or a preference

1. **Camera always moving (their C1, OPEN) against dead still or violent (mine, two-peaked motion).** They call theirs a
   heuristic that has never been tested and want it reopened. I agree it is not a rule, and I would go further: on
   scene 1 the shots that read best are holds with a moving carrier in them, which satisfies neither formulation. The
   honest position is that both are untested and the test is the reference study, not an argument.
2. **Length (their A2/A3/A5 BINDING, against route A).** They record that the owner withdrew a fixed words-per-minute
   target and ruled that length follows the story. Route A re-records the voice to hit 120 s, which is a pace figure. If
   the withdrawal was Amin's, route A reverses him. This is not mine to settle and I have flagged it upward. What I can
   say from the measurement: the 120 s is reachable without changing a word, and it is reachable by removing pauses
   rather than by speaking faster, for five of the eight scenes.
3. **Per-scene time budgets (their A4, UNTESTED, "do not set one").** I set eight tonight, and my defence is not that
   A4 is wrong. The budgets are the owner's own scene durations from his document, quoted, not invented. A4 forbids us
   setting a budget; it does not forbid quoting his. If his document's durations are themselves a pace figure, then A2
   bites and the argument goes back to him, which is where it is.
4. **Caption density (their E3, one word at a time, UNTESTED, against my three-word ceiling with a 0.5 s cadence).**
   Their E1 three-word limit is BINDING from the document and is a ceiling. Neither of us has evidence for one word
   against three. Their F2 observation (fourteen words in 99 frames) is the only evidence either of us has and it is
   closer to their position than mine.
5. **Empty establishing frames (their F4, an observation, against my [EST] rule).** Settled upward: f187 is a visual
   example, not proof. The rule stands as practice taken from the reference, not as a measured claim, and the plan must
   not cite f187 as its evidence. I have removed any such citation.

## Their concessions I am taking as settled

- Winston colour clusters are exploratory. They are not a location count. I hold no location count from them and I am
  not making one.
- f187 is a visual example, not proof that a place opens with an empty frame. The empty establishing head stays in the
  plan as a rule from practice, and it will not be argued from f187.

## One correction to their inventory, offered as evidence not argument

Their E2 says the delivered build carries a naskh book face at normal weight with no font weight set at all, measured
from the code. That was true of an earlier build. The current `src/kael/captions.tsx` line 49-50 sets
`fontWeight: 700` and a family list headed by Noto Naskh Arabic. So the code now asks for bold. Whether the pixels are
bold is a separate question, because Noto Naskh Arabic ships a regular weight and the runner installs
`fonts-noto-core`, so the 700 may be synthesised or may fall back. That is a frame check, not a code check, and it
belongs in the verify phase. I am not claiming it is fixed.

## What changed in mine because of theirs

- Every row in STUDY_INVENTORY.md now carries a status as well as an applied column, so a proposal and a rule cannot sit
  in the same list looking alike.
- Their B1 (uniform pauses) and B2 (0.4 s of tone at head and tail) are added, with B1 as MEASURED.
- Their D1, D2 and D3 are added as UNTESTED, and my shot table is being extended to carry the five shot-card fields.
- The overrun finding and the per-scene rate spread are added as MEASURED, because they are mine and they are new.
- Nothing of mine is withdrawn. A3 is not a row of mine, and it must not become one: if the 120 s survives, it survives
  as his document's durations, not as a words-per-minute rule.
