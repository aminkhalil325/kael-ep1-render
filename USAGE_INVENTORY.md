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
| The bought reference packs | **not recorded anywhere in this repo** | unknown | unknown | This is the one row that cannot be answered from the repo. Owner: main, to name what he bought so it can be listed and checked one by one |

## Accounts and access

| what | state |
|---|---|
| GitHub repo | `aminkhalil325/kael-ep1-render`, public, on branch `render/12851` |
| GitHub token for artifact download | not available to the agent; artifacts can only be fetched by the workflows or by hand from the run page |
| Paid services used by this film | none recorded in the repo |

## How this file is kept

Every gate-3 pass updates the "used" and "extent" columns with the evidence for the claim, and adds a row for anything
new that entered the project's reach. A row that says "unknown" is a to-do with an owner, not a pass.
