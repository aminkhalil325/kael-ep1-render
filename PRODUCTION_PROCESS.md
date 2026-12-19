# The production process

Read this before starting episode 2. It is the order of work, and each step says what makes it true rather than
remembered. Every part of it is meant to be used on every video, not just this one.

## 1. Study the document first

Read the master document in full before planning anything. Extract its plan table: shots, durations, lines, rules per
shot. Where the document is thin, say exactly what is missing rather than inventing it.

The pacing source is the reference craft study, not taste: the shot-rate, the accent shapes, the hold-before-the-cut.
Where a rule and the reference disagree, the reference is the measurement and the document is the intent.

## 2. Inventory and manifest before new work

Before a single new component, run the inventory: `KIT_INVENTORY.md` and `MANIFEST.md`. Search the kit for something
that already does the job. Six passes went into a seated pose that `src/mongol.ts` already solved for the rider.

Then the manifest: every component, helper, library, skill and tool gets one verdict - used (where), available (why
not), missing (what it takes). No row blank. Anything available that would improve the film gets wired; anything
superseded gets archived with a pointer.

When a kit item is reused for a different purpose, test it against that purpose before wiring it. A rider's leg is a
seated leg until you look at it.

## 3. Plan, then get it reviewed, then build

The plan is the shot list as data: frame range, duration, what happens, which line, which rules. `EPISODE_PLAN.md` is
the document; the JSON export is what the checks read. Nothing renders from the plan onward until the plan has been
reviewed by both Instincts.

## 4. Build

Sets and props come from the kit. Characters are drawn into their cards. Anything held is declared, not hand-animated:
`src/grip.ts` binds a prop to a named hand from frame A to frame B and settles it after the release.

Contact is a declaration, not a pose. If a prop needs six passes to sit in a hand, the binder is missing, not the pose.

## 5. Verify before anything is called done

`python3 tools/checks/review.py --video <scene>.mp4 --shots <shots>.json` runs the suite and prints a pass or a fail
per domain with the shot, the frame and what is wrong. `CHECK_COVERAGE.md` lists every rule as scripted or manual, with
the two judgments that stay judgments.

Contact, framing, floating props, interpenetration and prop pops are verified from the ID and depth pass, not from
heuristics on the beauty render. The pass is the same scene graph, the same camera keys and the same frames, rendered
flat at 270x480 with the grade bypassed.

Verify the render, not the intent. A number quoted in a report came from a decoded frame.

## 6. Render

One dispatch renders the beauty pass and the ID pass together, sixteen chunks on the matrix, boundaries snapped to
scene edges. Setup is 28 seconds a job and the render step is everything else, so the wall clock is the slowest chunk.

`publish.yml` clears `render-out` before fetching; a publish never fails on a file that already exists.

## 7. Sound

Licence before mounting: `SOUND_LICENCES.md` records source URL, licence name, download date and attribution for every
file. Cast by measurement, not by ear - `tools/audio_measure.py` gives duration, clipping, silent head and tail, and the
three spectral numbers that say what a sound is. Say which slots are empty rather than filling them with near-misses.

## 8. Deliver

Both Instincts review the finished cut against the same rules, libraries and process. Our thresholds are ours and are
not handed over to be copied; agreement on a scene is what makes it passed.

Nothing is deleted for being unused. Superseded code is archived with a pointer to its replacement.

## Checklist for episode 2, in order

1. Read the document, extract the plan table, note what is missing.
2. Run the manifest; wire what exists; list what is missing.
3. Write the shot list as data; get it reviewed by both Instincts.
4. Build with the kit, the binder and the cards.
5. Run the check suite; fix every failure it names.
6. Render beauty and ID pass in one dispatch; publish.
7. Licence the sound, cast it by measurement, mix it.
8. Review both sides, then deliver.
