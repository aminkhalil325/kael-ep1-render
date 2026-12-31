# Usage inventory: what exists in reach, and how much of it this film used

Gate 3 of `RULES.md` says no video passes unless every skill, rule, repo and bought reference in reach is used to its
maximum. A rule nobody can check gets skipped, so this file is the check: one row per thing that exists, what it is,
whether this film used it, how far, and - where it was not used - why, and who owns closing it.

Rules for this table:

- A blank row is a failed gate. "Used" or "not used, because" - never silence.
- "Exists, not usable here, here is why" is a correct answer and must not be dropped.
- The counts come from `MANIFEST.md` (generated 19 Dec 2026) and `KIT_INVENTORY.md`, both read from the tree, not from
  memory. Where a number is not recorded anywhere in the repo, the row says so instead of inventing one.

## The code kit

| what | where | used in episode 1 | extent | if not, why / owner |
|---|---|---|---|---|
| Exported components and helpers | `src/**` | 339 of 432 | full | 93 available and unused; `MANIFEST.md` lists them and names the ten worth wiring |
| Ground, vegetation, sky, lighting, camera, character and prop kits | `KIT_INVENTORY.md` section 1 | yes | used as they stand rather than rebuilt | - |
| The grip binder | `src/grip.ts` | yes | props bound to named hands | - |
| The shot list as data | `shots.json` | yes | every check reads it | - |
| The camera probe and framing report | `src/probe.tsx`, `tools/probe.yml` | yes | used to solve framing | - |
| The ID pass, colour channel | `src/audit.tsx` | partly | colour pass renders flat | - |
| The ID pass, depth channel | not built | no | 0 | `MANIFEST.md`: about an hour of work. Without it the physics, contact and occlusion checks cannot run. Owner: main to schedule |
| A physics engine | deliberately absent | no | 0 | Recorded decision in `MANIFEST.md`, not an omission |

## The tools we wrote

| what | where | used | extent | if not, why |
|---|---|---|---|---|
| The check suite | `tools/checks/` (lib, frozen, captions, head, review) | yes | run on rendered video | - |
| The gates | `tools/gates/check_cuts.py` | yes | every render dispatch | - |
| The audit | `tools/audit.mjs`, `tools/audit_overlay.py` | partly | picture-overlap audit exists; the five-part audit-run rule (`PROJECT_NOTES_ADDENDUM.md`) is not enforced by it | owner: main |
| Camera and acting checks | `tools/camcheck.mjs`, `tools/facecheck.mjs`, `tools/density_check.mjs` | partly | written, not run on the delivered cut | this review run is where they get run |
| Still sampling | `tools/stills8.mjs` | yes | used for every framing round | - |
| The clock and the plan export | `tools/gen_timeline.mjs`, `tools/cue_sheet.mjs` | yes | gates every dispatch | - |
| 46 tools in total | `tools/**` | not all | `MANIFEST.md` counts 46; the table above names the ones that matter to verification | the rest are one-off diagnostics |

## The workflows

| what | used | extent |
|---|---|---|
| `render.yml` (twenty shards + join) | yes | the only way the film has ever been rendered |
| `repair-shard.yml` (re-render named shards, rejoin) | yes | built 31 Dec, used for the scene-7 pass |
| `publish.yml` (artifact to repo) | yes | every review round |
| `stills.yml` (single frames) | yes | every framing round |
| `frames-from-run.yml` (frames out of a finished film) | yes | built 31 Dec |
| `review.yml` (dense frames + the check suite) | built 31 Dec for this review | first run on the existing cut |
| `probe.yml`, `sample.yml`, `scene1.yml`, `diag.yml`, `clip.yml`, `preview_one.yml` | partly | diagnostic, used earlier in the build |

## Skills and reference packs

| what | where | used | extent | if not, why |
|---|---|---|---|---|
| Platform skills held | 28, per `MANIFEST.md` | a handful | the film design skill, the browser skill for repo operations, the files and messaging skills | the rest are not video skills; naming which of the 28 applied is an open row for main |
| The series skill the film is built from | `/downloads/projects/dozly-clps/skill` (per `HANDOVER.md`) | yes, in the build environment | it is the source of the look and the rules | **not present in the render environment**; it is not needed to render, but nothing can be checked against it from there |
| The reference craft study | cited throughout `PRODUCTION_PROCESS.md` as the pacing measurement | yes | shot rate, accent shapes, hold before the cut | - |
| The bought reference packs (see the table below) | not in this repo | no | 0 | none of them is present or mentioned anywhere in this repo: searched every `.md`, `.json`, `.ts` and `.tsx` in the tree for each name and found zero references |

## The tools and repos he sent on 29 November 2026

His list, relayed by main from his own record of what he sent (not a receipt list), with his instruction at the time:
install, run, study, and keep every one of them, because they will be needed on every video after that one.

Searched this repo for every name: none of the fourteen appears anywhere in it, so every row below is **absent from this
project**. That is a fact about this repo, not a judgment that they are worthless - the earlier project used some of
them, and this project has not.

| # | what he sent | state here | used on this film | what it would take |
|---|---|---|---|---|
| 1 | Understand-Anything | absent | no | install into the build environment; needs a home in this repo before it can be checked |
| 2 | graphify | absent | no | same |
| 3 | obra/superpowers | absent | no | same |
| 4 | karpathy-skills | absent | no | same |
| 5 | blader/humanizer | absent | no | same |
| 6 | anthropics/skills | absent | no | same |
| 7 | impeccable | absent | no | same |
| 8 | archify | absent | no | same |
| 9 | affaan-m/ECC | absent | no | same |
| 10 | the Ootto viral-reels blog scripts | absent | no | same; the frame extractor from this set was reported as actually run on the earlier project |
| 11 | openmontage | absent | no | same |
| 12 | tasteskill | absent | no | same |
| 13 | charles-ux-animation | absent | no | same |
| 14 | JARVIS_COMPLETE.zip, his own earlier animation project, sent to study for camera movement and motion | absent | no | the archive is not in this repo; studying it needs it uploaded into the build environment |

Which of these need an account or payment: on the earlier project, the ones skipped for that reason were skipped, and the
ones reported as actually run there were graphify, Understand-Anything, impeccable, the ECC CLI and Ootto's frame
extractor. This repo cannot confirm either way - the row is marked absent, not unusable.

**This is an open gate-3 row and it is a real one.** By his rule, this film cannot pass while fourteen tools he told us to
keep are absent from it. The fix is not to pretend they were used; it is to install them into the environment this
project works in and record, one by one, what each one did to this film. Owner: main to decide which of the fourteen
should be wired into the render/check pipeline, and this table to be filled with the result.

## Accounts and access

| what | state |
|---|---|
| GitHub repo | `aminkhalil325/kael-ep1-render`, public, on branch `render/12851` |
| GitHub token for artifact download | not available to the agent; artifacts can only be fetched by the workflows or by hand from the run page |
| Paid services used by this film | none recorded in the repo |

## How this file is kept

Every gate-3 pass updates the "used" and "extent" columns with the evidence for the claim, and adds a row for anything
new that entered the project's reach. A row that says "unknown" is a to-do with an owner, not a pass.
