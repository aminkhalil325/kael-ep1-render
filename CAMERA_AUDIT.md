# Camera audit: his scene descriptions against the built camera keys

Source: `Kael_Episode_1_Master_and_Script_v2.docx`, the "الكاميرا" line of each of the eight scenes (his document is
master). Built camera: the `KEYS` table in each scene file. Read the other way round: his document asks for a cut
every 1.5-3 s, and the six scenes built today are each one continuous move of 12-21 s. That is the structural gap
underneath every row below.

| scene | his camera, in his words | built camera | verdict |
|---|---|---|---|
| 1 village | push-in 10% on the gate drawing the mother holds, cut to the village, side tracking with Kael from the well to the workshop, cut to a close-up of the mother and the paper, rack focus to Kael's face | one low push-in down the lane that becomes a tracking move beside him; no drawing, no mother close-up, no rack focus | FIXED as a second composition (VillageB): drawing push-in, cut to the village, mother close-up, rack focus. The one-move version stays as the fallback cut |
| 2 market | low tracking with the caravan wheels, 18° pan to the guard stepping down, cut close on the coin touching the dirt, near-frontal close-up of the father and Kael | FIXED: four shots as he lists them, cut on lines 10, 11 and 12, camera low at wheel height, an 18° pan to the guard, a cut to the coin in the dirt, then the near-frontal two-shot | MATCH (as code, unseen) |
| 3 square | macro push-in on the wax seal, tilt across the three marks, short tracking on the ice child's finger over the map, 12° orbit round the lit lantern, push-in on the test line and the king's portrait | seal, poster, board, ice student, lantern, plaque, hold: one continuous move that visits all five subjects | FIXED: five shots, cut on lines 16, 18, 19, 20: macro push-in on the seal, tilt across the marks, tracking on the finger, twelve degree orbit round the lantern, push-in to the test line and the portrait | MATCH (as code, unseen) |
| 4 price | push-in 8% on the father's look at the tools, match cut to the tools on the market table, short tracking with the mother handing the bag | over Kael's shoulder, down to the tools on the bench, across to the bag, wide on the three | FIXED as shots: over-shoulder push-in 8% on his look, match cut to the tools, tracking with the bag, wide. Still open: his text sets this in the market with a time cut to morning, and the set is the home yard | PARTIAL (set differs) |
| 5 first stone | side close-up on Kael's hand and the stone at ground level, dolly 0.8 m following the stone, cut to a near-frontal face of the father | pile, down to the grit, the stone, his face, the father at the wall, hold | FIXED: side close-up on hand and stone, a dolly that follows the stone, a cut to the father's face, then the two of them | MATCH (as code, unseen) |
| 6 road | side tracking parallel to Kael's steps, whip-pan from the ice box to the lantern, zoom-out revealing the city and the academy on the hill | walks with him, ice crates, lantern, tilt up to the city, back to him | FIXED: side tracking, whip-pan from the ice box to the lantern, zoom-out revealing the city, cut on line 37 | MATCH (as code, unseen) |
| 7 gate | low-angle push-in on the three towers, cut to a medium profile of Kael walking, close-up of the guard stopping him | arrival wide, the student, his hand, the guard, his answer, down to the stone | FIXED: low-angle push-in on the towers, cut to the profile medium of him walking, guard close-up on line 41, his answer on 42, the stone on 43 | MATCH (as code, unseen) |
| 8 test | macro push-in 10% on the stone, rack focus to the guard's eye, long tilt-up from the gate to the gallery, calm frontal close-up of the king | his palm, the stone, the wide of the queue, tilt up the tower, the king | FIXED: macro push-in on the stone, cut up to the guard's eye, long tilt-up from the gate to the gallery, frontal close-up of the king | MATCH (as code, unseen) |

## What this means for render time

The six scenes built today would render as six long moves, and every one of them would have to be re-keyed and
re-rendered to match his document. Re-keying them now, before any frame exists, costs nothing but code. Re-keying
them after they render costs the render.

## Both open items, resolved (his document wins)

**Scene 1.** Built as a second composition, `VillageB`, with his four shots: push-in 10% on the gate drawing in his
mother's hands, cut to the village and a tracking move beside Kael, cut to the close-up of his mother and the paper,
then a rack focus to Kael's face. A drawing prop was built for it (ink gate and three towers on old paper). The older
one-move composition stays on disk untouched as `Village`, the fallback cut: its 200 rendered frames are still valid
for it and nothing was deleted. `Episode` now uses `VillageB`.

**Scene 4.** Built with the time cut. Shots 1-2 are at home (he comes back with the announcement, his father reads it
and looks at the tools); the scene then cuts to the morning at a market table, tools laid out on a cloth with the
market behind, his mother tying the food bag beside them, and holds on the three of them. The market table is a new
set (`marketTable.tsx`) placed apart from the yard so one scene can hold both places and cut between them.

## What was done today

Scenes 2, 3, 4, 5, 6, 7 and 8 now run his shot lists: each is cut into separate shots, and each shot is one of the moves he
names (macro push-in on the seal, tilt across the marks, tracking on the finger, orbit round the lantern, match cut to
the tools, dolly following the stone, whip-pan from the ice box to the lantern, zoom-out on the city, low-angle on the
towers, rack focus to the guard's eye, tilt-up to the gallery). Camera keys carry a `cut` flag, so a cut is a real cut
and not an interpolation. Scene 1 is untouched: it is locked and rendered, and it is the one row above that needs your decision.
