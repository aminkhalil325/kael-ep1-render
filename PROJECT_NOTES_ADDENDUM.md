# Project notes addendum — two requirements, ready to append

Both agreed with the peer on 19 Dec 2026. Append as-is to the project notes; neither is built yet.

## 1. A provable audit run

Any claim that a check "ran" must carry all five of these, or it is not a run:

1. **Source version** — the commit, plus the hash of the output artifact.
2. **Composition and instrumentation** — which composition was selected, and which instrumentation settings were on.
3. **Frame range** — the range asked for, the expected frame count, and the count actually read.
4. **Evidence** — the number of evidence rows, the number of flags, and the exit status.
5. **The zero-evidence rule** — **if the expected coverage is nonzero and the evidence has zero rows, the run is invalid, not clean.**

Why the fifth is a requirement and not a nicety: `tools/audit.mjs` on today's tree with `COMP=Episode` renders 4850 frames, mounts no audit pass, collects zero `AUDIT` lines and exits 0. That is a pass by every one of the first four measures and proves nothing. A gate that accepts it is worse than no gate, because it converts "never checked" into "checked clean".

Acceptance for the gate: a run on the episode either produces evidence rows whose count matches the expected frame coverage, or it fails.

## 2. The export census, so the number stays reproducible

The census of unused exports is **469 exported symbols and 203 with no reference outside their own module**, at commit `e4c714c`, archive sha256 `4b524da62c9e8f3e426ef6a69a85d558567e3a33dc1f8b06ce7419eb983a13cf`, and it is closed: both sides reproduced it independently.

The definition, which travels with the number:

- **Scope:** every `*.ts` and `*.tsx` under `src/`, recursive, sorted by path — 55 files. Nothing else is read.
- **Unit:** one row per (declaring file, exported name); the same name in two files is two rows.
- **Counted:** `export const|let|var|function|class|type|interface|enum NAME` (optional `default`/`async`), and named lists `export { A, B as C }`, `export type { … }`, `export { A } from './x'`, counting the exported alias. Type-only exports count.
- **Not counted:** `export default <expression>`, `export * from`, `export * as ns from`, `export =`.
- **A reference:** the name appears in at least one other in-scope file as a whole identifier, anywhere in that file — code, comments, strings, imports, JSX. Generous on purpose: the unused count is a lower bound, and a stricter rule can only raise it.

The older manifest figures, 432 / 339 / 93, belong to a tree neither side has reproduced. Keep them labelled as such and do not quote them as the project's count.

## A number that came from a stale build is a guess, not a measurement

Three false findings in one night came from the same cause: trusting a derived copy of the code instead of the thing
the renderer actually ran. A compiled helper left over from before a patch produced a camera position that no longer
existed, and it was reported as a live measurement and acted on.

The rule: any claim about what the code does is read from the file the renderer actually compiled, in the same run,
with that file's hash printed beside the claim. For a rendered frame that means the frame's own sha256 plus the hash
of the source file it came from. For a number produced by a helper, the helper's compiled hash. If the hash cannot be
printed, the number is not evidence.
