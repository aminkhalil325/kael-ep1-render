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
      passed. The four passes and their thresholds are recorded in `RULES.md` under Gate 2; until they are written down
      there, this box cannot be ticked.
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
