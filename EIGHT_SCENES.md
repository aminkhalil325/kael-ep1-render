# The eight scenes, shot by shot, with the frame each check renders

The mapping below is read out of the source, not off a comment: `tools/shot_map.mjs` evaluates every key's `t`
expression with the episode clock (lines.ts + windows.ts + measured.ts) and prints the shot ranges in frames. The
sound cue sheet assumes the same mapping, so if this is wrong both are wrong together.

Frame 120 (5.0 s into each scene composition) is the frame the look check renders.

| Composition | Scene frames | Shot covering frame 120 | That shot | What the shot is for |
|---|---|---|---|---|
| VillageB | 0-631 | shot 3, frames 54-182 | village tracking with Kael from the well toward the workshop | he is still far from the city; the village is the world he is leaving |
| Market | 0-520 | shot 1, frames 0-164 | low tracking with the caravan wheels | the Fire caravan arriving; the thing that brings the announcement |
| Square | 0-811 | shot 3, frames 109-237 | pull back to the board with the seal | the announcement is public property, not his |
| Home | 0-376 | shot 3, frames 111-165 | the bench with the tools on it | what the family has to sell, in his mother's hands |
| Stone | 0-386 | shot 2, frames 100-168 | side close-up on the hand and the stone at ground level | the stone moving by itself, seen where it happens |
| Road | 0-322 | shot 4, frames 92-162 | whip-pan to the lantern post | the road out, lit; the fire that marks the way |
| Gate | 0-382 | shot 5, frames 90-151 | the three figures at the gate | Kael, the guard and the student: the queue he is in |
| Test | - | - | - | a harness composition, not a shot |

Shot ranges per composition, as printed by `node tools/shot_map.mjs`:

- VillageB: s1 0-53 | s2 54-53 | s3 54-182 (cut) | s4 183-273 (cut) | s5 274-273 | s6 274-322 (cut) | s7 323-386 | s8 387-386 | s9 387-388 (cut) | s10 389-563 | s11 564-665 (cut) | s12 666-631 | s13 632-631
- Market: s1 0-164 | s2 165-91 | s3 92-164 (cut) | s4 165-219 (cut) | s5 220-219 | s6 220-283 (cut) | s7 284-283 | s8 284-372 (cut) | s9 373-449 (cut) | s10 450-521 (cut) | s11 522-520 | s12 521-520
- Square: s1 0-108 | s2 109-108 | s3 109-237 (cut) | s4 238-173 | s5 174-237 (cut) | s6 238-310 (cut) | s7 311-310 | s8 311-365 (cut) | s9 366-420 | s10 421-456 | s11 457-499 | s12 500-575 (cut) | s13 576-648 (cut) | s14 649-716 (cut) | s15 717-794 (cut) | s16 795-811 (cut) | s17 812-811
- Home: s1 0-83 | s2 84-110 | s3 111-165 (cut) | s4 166-210 (cut) | s5 211-232 | s6 233-277 (cut) | s7 278-301 | s8 302-397 (cut) | s9 398-376 (cut) | s10 377-376
- Stone: s1 0-99 | s2 100-168 (cut) | s3 169-186 | s4 187-264 (cut) | s5 265-332 (cut) | s6 333-422 (cut) | s7 423-386 (cut) | s8 387-386
- Road: s1 0-74 | s2 75-74 | s3 75-91 (cut) | s4 92-162 | s5 163-165 | s6 166-238 (cut) | s7 239-322 (cut) | s8 323-322
- Gate: scene 7 s1 0-71 | s2 72-71 | s3 72-80 (cut) | s4 81-89 | s5 90-151 | s6 152-212 (cut) | s7 213-212 | s8 213-294 (cut) | s9 295-384 (cut) | s10 385-382 (cut). The tool also prints scene 8's keys in the same file; the zero-width ranges are two keys sharing a `t` (a push-in whose second key starts on the same frame), and `s13 632-631` is a key past the scene's end. Neither is a shot; both are real: the second key of a push-in and the last key of a move that finishes after the cut.

Known limits of this mapping: it reads the KEYS arrays by pattern, so a key written in a form the pattern does not
match is skipped silently; it cannot see a cut that comes from a mount rather than a key (the market half of Home,
gated on line 27, is a mount cut and does not appear above); and it says nothing about whether the shot is any good.
