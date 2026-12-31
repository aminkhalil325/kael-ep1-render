# QA checklist

The rules in `RULES.md` turned into the order you actually do them in. Tick a row only when you have the evidence in
front of you; a row ticked from memory is a false row, and a false row is worse than an open one.

## Before any work

- [ ] **Rule 0.** Every rules and notes file in the repo read end to end: `RULES.md`, `PRODUCTION_PROCESS.md`,
      `PUSH.md`, `PROJECT_STATE.md`, `PROJECT_NOTES_ADDENDUM.md`, `CHECK_COVERAGE.md`, `MARKET_SET.md`, and this file.
      Name the rule that governs the work you are about to do.

## Before a render

- [ ] The shot list is data (`shots.json`) and both Instincts have reviewed it.
- [ ] `tools/gates/check_cuts.py` passes: every camera key and every cut inside its own scene window.
- [ ] The clock is regenerated and unchanged (`node tools/gen_timeline.mjs --check`).
- [ ] The check suite has run and every failure it named is fixed or written into the open list.
- [ ] Nothing in the dispatch commits the film into the repo.

## Before anything goes to him

- [ ] **Gate 2, the four-way review.** Run in full on the finished file, by both Instincts, and passed. Not run is not
      passed. The four passes, in order, are written in `RULES.md` under Gate 2 and each one is ticked separately here:
- [ ] 2a. Production and directing: composition, camera movement in every shot, lighting, rhythm.
- [ ] 2b. Animation and detail: walk cycles, weight, anticipation and follow-through, secondary motion, set density.
- [ ] 2c. Logic, physical, story and appearance: character fixed to the ground on contact, shadow follows the light,
      who is in frame, nothing vanishes for no reason.
- [ ] 2d. Drawing logic: perspective, layers, lines, captions never over faces, consistent sizes between scenes.
- [ ] 2e. Frame by frame on the final film after the render, every scene and every movement, from every angle.
      Unperformed is not a pass, an unmeasured result is not a pass, and documenting the method does not pass the gate.
- [ ] 2f. Findings split three ways and never merged: verified, known weakness, unverified. No pass while either of
      the last two is non-empty. Any edit restarts all four passes on the new encode.
- [ ] Every failure the review named is listed with its frame, and the list is empty on a re-run.
- [ ] The numbers going to him are measured off the delivered file: length, frames, size, loudness.
- [ ] Nothing about the film is in the public repo, and no two live versions are in his hands.
- [ ] His episode text is unchanged, word for word, checked against his document rather than against an earlier cut.

## Evidence rules for every check

- [ ] What ran, on which build, over which range, with which output, and the evidence itself.
- [ ] Zero rows of evidence with nonzero expected coverage is an invalid run, not a clean one.

## After delivery

- [ ] Corrections he or main made during the round are written into `RULES.md` and applied from then on.
- [ ] The repo is deleted once the work is finished and the cut is where he wants it.
