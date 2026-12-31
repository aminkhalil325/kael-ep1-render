# Rules

Every rule in force for the Kael film work, in one place, each with where it came from and when. Read this file, and
every other rules and notes file in the repo, end to end before any work on the video. That is Rule 0 and it sits above
everything below it.

How to read a rule:

- **The rule** is the sentence that decides what you do.
- **Source** is where it came from: a file in this repo, or his own words as relayed by main, with the date.
- **State** is `in force`, `superseded by N` (the number that replaced it), or `contradicted by N` (they cannot both be
  obeyed; the newer one wins and the old one stays here so nobody re-invents it).
- Where a rule has no date in this repo, it says so rather than guessing one.

Nothing in this file is invented. Where a rule was never written down in the repo, it is marked as his spoken rule with
the date it was relayed, and the wording that was relayed.

---

## Gate 1 — Rule 0: read the rules first

**The rule.** Before any work on the video - before a render, a camera change, a file edit, a dispatch - read every
rules and notes file in this repo end to end. No skipping, no skimming the headings, no starting from a summary.

**Pass condition.** You can name the files you read and the rule that governs the thing you are about to do. A session
that starts from a summary, a handover paragraph or a todo has not passed this gate.

**Source.** His rule, relayed by main, 31 December 2026. He put it side by side with Gate 2 and gave them equal weight.

**State.** in force.

## Gate 2 — the four-way review

**The rule.** No film goes to him before the four-way review (المراجعة الرباعية) has been run in full on that cut and
passed. The review is run by both Instincts together, not one of them alone.

**Pass condition.** All four passes have been run on the finished file, every failure they name is listed with its
frame, and the list is empty on a re-run of the same four passes. Two consequences follow and are part of the rule:

- A review that was not run is not a pass. Silence is not a pass.
- A pass with zero evidence is invalid, not clean. See rule 22.

**The four passes, in this order.** Each one reports what it caught or that it is clean.

1. **Production and directing:** composition, camera movement in every shot, lighting, rhythm.
2. **Animation and detail:** walk cycles, weight, anticipation and follow-through, secondary motion, set density.
3. **Logic, physical, story and appearance:** is the character fixed to the ground on contact, does the shadow follow
   the light, who is in frame, does anything vanish for no reason.
4. **Drawing logic:** perspective, layers, lines, captions never over faces, consistent sizes between scenes.

**How it is run.** Frame by frame on the final film after the render, every scene and every movement, from every angle.
An unperformed check, or a result that was not measured, is not a pass. Supporting stills and clips are evidence, not
coverage. Findings split three ways and are never merged: verified, known weakness, unverified. Any edit restarts all
four passes on the new encode. Numeric gates come only from the bought guide; where it gives no number the finding is
qualitative; the Zeej figures are for comparison only.

**Documenting the method does not pass the gate.**

**Source.** His rule, relayed by main, 31 December 2026, after he watched the cut and asked whether the review had been
done before it was sent. It had not.

**State.** in force. Definition settled 31 December 2026.

## Gate 3 — everything in reach is used to its maximum

**The rule.** No video passes unless every skill, every rule, every repo, and every element of the skills he bought is
used to its maximum on that video.

**Pass condition.** `USAGE_INVENTORY.md` is filled in for this cut with no blank rows: for every skill, repo, tool,
workflow and reference pack in the project's reach, either where it was used and how far, or that it exists and is not
usable, with the reason. A row that says "unknown" carries an owner and is not a pass. The inventory is re-checked
before delivery, in the same pass as Gate 2.

**Source.** His rule, relayed by main, 31 December 2026.

**State.** in force.

## Gate 4 — the bought skill's own checklist

**The rule.** Every short is judged against the purchased skill `master-animated-shorts` and its section 13 FINAL
CHECKLIST, pass or fail per item, with every failure fixed before finishing. Its checklist items are reproduced here in
our own words with its numbers; the skill file itself is licensed to him personally, is not transferable, and stays out
of this repo.

**Version recorded.** No version number is stated in the skill. It names its own revisions: LOCKED LIGHT, LOCKED LOOK v3,
LOCKED MOTION AND THE PICTURE OVERLAP AUDIT, LOCKED: REAL REFERENCES PER SHOT, and LOCKED PRODUCTION METHOD v4. Its
licence file is marked DRAFT. Source: `SKILL.md`, 715 lines, and `LICENSE.md`, received 31 December 2026.

**Pass condition.** Every numeric gate below measured on the final encode with its frame or timestamp, and every
qualitative item answered pass or fail. A gate that was not measured is not a pass.

### The numbers it states (gate, value, where it comes from)

| # | gate | value | section |
|---|---|---|---|
| 1 | Hook | finished by 2-6 s, under 20 words | 2 |
| 2 | Voice pace | 200-230 words per minute | 5, 13 |
| 3 | Sentence length | average 11-17 words, none over 26 | 4 |
| 4 | Closer | under 15 words, last word within 1.2 s of the end | 3 |
| 5 | Turn position | 50-70% of the film (twist 71-90%, build-chain threat 60-75%) | 3 |
| 6 | Captions | one word at a time; ~3.4% of frame height (~66 px at 1920); 11 px black stroke; white; 60-62% down the frame; swap on the word, clear 0.35 s after it ends | 9 |
| 7 | Loudness | about -14 LUFS integrated, true peak under -1 dBTP, LRA 1.8-3.5 LU; voice about -14 LUFS; music and effects 15-19 LU under the voice (11 LU on effects-led films); effectively mono | 10 |
| 8 | Picture brightness | interior median 95-110 with the darkest 5% around 30; day exteriors median 115-140, never above about 150 | World |
| 9 | Colour | saturation 0.41-0.55; average colour strength 20 or more; darkest 5% around 30; shadows violet, never grey or black; shadow about 0.4 of lit brightness with blue falling less than red (0.4 R / 0.43 G / 0.7 B) | 6, 13 |
| 10 | Rim light | a crescent of the light's colour outside the outline, about 9 px, thick toward the light and gone on the far side; none under a high daytime sun | 6 |
| 11 | Depth of field | on every shot; `ap` set per key (close dialogue 12-18, mediums 10-12, wides 8-10, long-lens POV about 10); near plane about 0.008 inside small objects | v4.4 |
| 12 | Lens and height | vertical field of view about 64-72 degrees; camera 0.5-1.3 m off the ground; 96-102 degrees inside small spaces | World, v4.6 |
| 13 | Camera motion | always moving; a new visual idea every 2-4 s; set-ups change every 2.3-3 s; a swoop about 0.5 s; mechanism beats cut every 2-2.5 s; speed lines only above about 8 m/s | 8 |
| 14 | Action shape | wind-up 6-12 frames at 1/4 to 1/6 of the move's speed; move 3-7 frames; hold after; secondary pieces lag 2-4 frames | 6 |
| 15 | Stillness | between accents a head moves under about 0.016 head diameters per frame | 6 |
| 16 | Walking | legs swing 15-20 degrees each way; the actor is never lifted; head bob under 0.03 head heights; runs a step every 4 frames with about 0.1 head heights of bob | 6 |
| 17 | Lean into work | whole body 20-60 degrees over the task, hands stay on it, prop follows the hand every frame | 6 |
| 18 | Cards in narrow spaces | tilt capped at 0.06 rad; contact 0.12-0.15 m from a wall | 6, 13 |
| 19 | Character proportions | head 35-46% of height; body about 0.6 of head width; legs about 0.9 head diameter; outline about 8 px at a 80 px head radius, 8.5 px on body and limbs; head colour #FCF9F4, face shade #E2D3DB over the outer 20% | 7 |
| 20 | Sun shadow | 4096 map, radius about 2.5, normal bias 0.02, frustum about ±2.6-12 m | 6 |
| 21 | Set density | 2-5 thousand scatter pieces in a wide; a photo texture plate on every main surface; a carved ground | Sets |
| 22 | Audit | `audit.mjs` over every frame reports 0 flagged frames, each kept flag named and looked at on an `audit_overlay.py` still; `overlap_check.ts` and `cam_check.ts` clean | 13 |

### The items it states without a number

Hook with no intro and one odd specific detail; something goes the wrong way before the turn; a rule of three; the
promised answer delivered; the first frame shows the strange thing already moving; every spoken claim visible at the
moment it is said; one strong complementary colour scheme with a hue shift across the story; every set has a wide that
tells its story without narration, something at the lens, hazy far layers and a finished sky; no primitive stand-ins;
real web references logged per shot before modelling; nothing floats and nothing passes through anything; every physical
event finishes its arc; a still of every shot reviewed after the last round of fixes; a still of every shot plus every
crane's middle frames; the film sampled across its whole length against what is being said; honesty about what could not
be verified; and its own originality and licensing items.

### `brand.json`: required before anything else, and we do not have one

The skill's first instruction is to read `brand.json` next to it, and its checklist's first item is that this was done.
This project has **no `brand.json`**. The intake was never run, so channel name and handle, host, voice provider and
voice, commercial-use confirmation, format and workspace are all unanswered. That is a real gate failure and it is
recorded here rather than glossed: it needs his answers, in one round, before the next delivery.

### Its tools, and which we are not running yet

| tool | state here | run on this film |
|---|---|---|
| `audit.mjs` | present in the repo as `tools/audit.mjs` | no - never run over the cut |
| `audit_overlay.py` | present as `tools/audit_overlay.py` | no |
| `cam_check.ts` | present as `tools/cam_check.ts` | no |
| `overlap_check.ts` | **absent** - only the skill's example exists | no |
| `camspeed.mjs` | present as `tools/camspeed.mjs` | no |
| `stills.mjs` | present as `tools/stills8.mjs` | yes, every framing round |
| `captions.py` | present as `tools/checks/captions.py` | yes, in the review suite |
| `facecheck.mjs` | present as `tools/facecheck.mjs` | no - written, never run on the cut |

By Gate 3 those five unrun tools are work to do, not rows to leave blank.

---

## Source text

**1. His episode text is used word for word. Nothing is invented, nothing is padded, nothing is rewritten.**
Source: `PROJECT_STATE.md`, decisions, 18 Dec 12:20 ("The Kael file is made word for word from his document; nothing
invented, nothing padded"), and his rule relayed again 31 December 2026 ("do not change the text of his episode").
State: in force. This one has been restated more than any other rule in the project.

**2. The length of the episode follows the story he wrote, not a speaking-speed target.** If the honest read moves the
length materially, it goes back to him.
Source: `PROJECT_STATE.md`, decisions, 18 Dec 12:36. State: in force.

**3. The king stays a faceless silhouette. Never invent a face for him.**
Source: `PROJECT_STATE.md`, decisions, 18 Dec 04:06, from his note "a dark figure with a gold crown, only ever seen
from below". State: in force.

**4. A named place is built and established, not skipped.** Every place named in the script appears in the plan's set
list and a frame exists that shows it.
Source: `CHECK_COVERAGE.md`, rule 1.4. State: in force.

**5. Every line that is narrated is actually shown on screen.** Nothing is described in voice over that the picture does
not show.
Source: his standing direction on the series, relayed by main (no date recorded in this repo). State: in force.

## Delivery

**6. Nothing is delivered until it has passed Gate 2.** See Gate 2 above.
Source: his rule, 31 December 2026. State: in force.

**7. Nothing goes into the public repo that is the film itself.** Not the mp4, not a preview encode of it, not briefly.
Frames and reports may be published; the film may not.
Source: his standing rule, relayed by main, 31 December 2026 ("Do not publish the film into the public repo, not even
briefly"). State: in force.

**8. No two live versions in his hands.** The revised master is not published while the cut is still going to change.
Source: `PROJECT_STATE.md`, decisions, 18 Dec 12:26. State: in force.

**9. The repo is deleted when the work is done.** The token used to push needs the `delete_repo` scope for that reason.
Source: `PUSH.md`, sections 0 and 4. State: in force.

**10. Delivery numbers are measured, never remembered.** The length, the frame count, the size and the loudness that go
to him come from a decoded file, not from a plan or an earlier report.
Source: `PRODUCTION_PROCESS.md`, section 5 ("Verify the render, not the intent. A number quoted in a report came from a
decoded frame"). State: in force.

**11. If a number was said to him and later turns out wrong, the correction is said to him.** A stale figure is never
left standing because it was already sent.
Source: his rule on corrections, relayed by main, 31 December 2026. State: in force.

## Render

**12. Video work renders on GitHub Actions, not on a laptop.** A cut that was not rendered there is not the cut.
Source: his standing insistence, relayed by main across the project (no single date recorded in this repo). State: in
force.

**13. A render that is published is published by the workflow, never by hand.** `publish.yml` fetches the artifact and
commits it; nobody hand-copies render output into the repo.
Source: `PRODUCTION_PROCESS.md`, section 6. State: in force.

**14. Camera keys are data and a cut key does not interpolate.** A camera move that crosses a cut is a failure.
Source: `CHECK_COVERAGE.md`, rule 2.2. State: in force.

**15. Contact is a declaration, not a pose.** Anything held is bound to a named hand from frame A to frame B and
settles after release; six passes to make a prop sit in a hand means the binder is missing.
Source: `PRODUCTION_PROCESS.md`, section 4. State: in force.

**16. Nothing static.** Every shot carries a real move or a real change, and the camera behaves like a camera with
weight rather than a slide.
Source: his standing direction on the series, relayed by main (no date recorded in this repo). State: in force.

**17. Arabic text is bold and legible at phone size.** The family and weight are chosen from comparison frames at 100%,
not by taste.
Source: `PROJECT_STATE.md`, decisions, 18 Dec 12:20 (his note, main's instruction to test 700 and heavy cuts). State:
in force.

## Verification

**18. A rule that is neither checked by a script nor listed for a human eye is a rule we do not have.** Every rule in
the inventory carries a verdict and a check, or it is named as manual with what the person looks at.
Source: `CHECK_COVERAGE.md`, opening line, attributed there to his rule. State: in force.

**19. Checks run before a render, and every failure they name is fixed or written down.** The suite is
`tools/checks/review.py` plus the gates in `tools/gates/`.
Source: `README.md`, "Checks (run all of them before a render)", and `PRODUCTION_PROCESS.md`, section 5. State: in
force.

**20. The plan is reviewed by both Instincts before anything renders from it.**
Source: `PRODUCTION_PROCESS.md`, section 3. State: in force.

**21. Both Instincts review the finished cut, against the same rules. Agreement on a scene is what makes it passed.**
Source: `PRODUCTION_PROCESS.md`, section 8. State: in force.

**22. A claim that a check ran carries five things, and zero evidence is not clean.** The five: what ran, on which
build, over which range, with which output, and the evidence itself. If the expected coverage is nonzero and the
evidence has zero rows, the run is invalid.
Source: `PROJECT_NOTES_ADDENDUM.md`, section 1. State: in force.

**23. Nothing is deleted for being unused.** Superseded code is archived with a pointer to its replacement.
Source: `PRODUCTION_PROCESS.md`, section 8. State: in force.

## Conduct

**24. Never disappear for days on video work.** Progress is reported, or a blocker is reported, but silence is not an
option on this project.
Source: his rule, relayed by main, 31 December 2026. State: in force.

**25. Corrections carry forward.** A correction he or main has made once is applied from then on without being asked
again, and it is written down so the next session applies it too.
Source: his rule, relayed by main, 31 December 2026. State: in force.

**26. The project state file is the canonical shared record, and nothing executes until both sides agree it.**
Source: `PROJECT_STATE.md`, decisions, 18 Dec 12:45. State: in force.

---

## Superseded and contradicted

Nothing here has been deleted. Where two rules cannot both be obeyed, the newer one wins and this section says which.

- **Rule 12 (render on Actions) versus the earlier habit of rendering locally.** The local renders predate rule 12 and
  are not evidence for any later claim. Superseded by 12.
- **The take cut's numbers.** The 165.25 s / 4,958-frame figures in `PROJECT_STATE.md` describe the older take cut. The
  natural cut is 128.51 s / 3,855 frames. Any figure from the take cut quoted as the current length is superseded by
  the measured natural cut.
- **Rule 2 (length follows the story) versus the earlier speaking-speed target.** The target was abandoned; rule 2
  governs. Superseded by 2.

## Changing this file

A new rule is added with its source and date in the same commit that starts obeying it. A rule is never removed because
it became inconvenient; it is marked superseded or contradicted, with the rule that replaced it named.
