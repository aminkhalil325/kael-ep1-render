# The first build task of episode 2

Written at the end of episode 1, from a failure that cost this film a gate row. It is here so the next build starts
with it rather than discovering it again at 5 in the morning.

## 1. Vendor the font, so no frame waits on the network

**What happened on episode 1.** The picture-overlap audit, `tools/audit.mjs`, has never produced a single row on any
cut. Two separate reasons, both found on 1-2 January 2027:

1. It asks Chromium for the `angle` renderer, and the CI runner cannot create a WebGL context with it at all:
   `A WebGL context could not be created ... GL_VENDOR = Disabled`. Every render workflow in this repo passes
   `--gl=swangle` for the same reason. `tools/audit_swangle.mjs` is the same audit on the software backend.
2. With the software backend it starts rendering and then dies fetching the typeface at frame time:
   `A delayRender() "Fetching Inter font {"style":"normal","weight":"700","subset":"latin"}" was called but was not
   cleared after 58000ms`.

Runs: 53204775667 and 53205344835 (the two early crashes), 53207603081 (the full film, cancelled after seven hours with
no rows), 53227624813 (eight chunks; the one that finished, chunk 4, wrote no rows for the font reason). The row and
both messages are recorded in `GATE4.md` row 22.

**What to do in the next build, before the first render.** Put the typeface in the repo and load it from there, so no
frame waits on a network fetch. The same font file renders the same glyphs, so this changes nothing in the picture; it
removes a dependency that silently kills any render path that is not the CLI's own.

**How to prove it.** Run `node tools/audit_swangle.mjs 0 1` and require it to print `2 frames audited`. A check that
cannot get through two frames cannot vouch for 3,855.

## 2. Run the audit on the first render, not the last

The audit is cheap to read and expensive to run late. Put it in the render workflow for the first full render of the
next film, so its findings arrive while there is still time to fix them, and so a film is never delivered with an
unrun audit again.

## 3. What this film's audit row says

Row 22 of `GATE4.md` is open, and it is honest: the audit has never run over this cut. It is the one gate this film
does not pass. Everything else that could be measured on it was measured.
