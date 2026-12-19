# Archive

Nothing is deleted for being unused. Superseded code stays on the shelf with a pointer to what replaced it, so the
working tree stays clean and nobody wires the old thing by accident.

| what | where it lived | where it is now | replaced by | why |
|---|---|---|---|---|
| `builtScenes` | `src/episode/Episode.tsx` | `src/archive/builtScenes.ts` | the `BUILT` table itself | the accessor had no caller and the table is the thing that matters |
| `SquareSet` | `src/square.tsx` | `src/archive/squareSet.tsx` | `SquareScene`, which composes `SquareFloor` and `SquareWall` per shot | one fixed assembly could not serve ten shots in one place |
| `RimCard` | `src/rimcard.tsx` | archived **in place** with a header comment | `setRimLights` | extracting it would mean exporting `getMats` and `rimFor`; archived in place rather than duplicated |
| `LINES_IN`, `LINE_BY_N` | `src/episode/lines.ts` | archived **in place** with a header comment | `src/episode/measured.ts` | the module is still imported for its other exports, so the module stays and the two superseded exports are marked |

Two of the four could not be moved without either duplicating code or exporting module internals. Marking them in
place with the same pointer achieves what the archive is for: someone reading them is told what replaced them and that
they are not to be wired.

The 93 exports the manifest lists as available and unused stay where they are, each with its reason in MANIFEST.md.
That file is the index; a tidy tree is worth less than a findable one.
