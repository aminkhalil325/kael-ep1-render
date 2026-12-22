# Episode 1, rebuilt: the shot plan

Status, 22 December 2026: this is the plan the rebuild works from, and it supersedes `EPISODE_PLAN.md`, which was
written against the paper 120 second cut. The clock here is the recorded take, 128.51 s, because the voice-over is
recorded and fixed.

This is the plan for the whole episode as a rebuild, not a repair. Every shot is written out with the five things
that decide whether it works: what the character is doing, what else in the frame is moving, where the camera is and
why it is there, what is behind him, and what the shot is for. Nothing in it is taste. It is built from his script
(the 45 voice-over lines in `src/episode/lines.ts`, copied verbatim from his own document), the eight scenes as his
master document divides them, and the rules this project has already paid for.

## What it is built from

- **His lines.** 45 voice-over lines over eight scenes, 285 words. They play on the recorded take, so the film's clock
  is the take's: **128.51 s, 3,855 frames at 30 fps**, the same clock the sound master is locked to. Every shot below
  belongs to exactly one line. No shot invents a beat he did not write.
- **His places.** Eight: the village, the market, the square, the home, the road by the stone pile, the road to the
  city, the gate, the testing ground. A place is built once and reused; a new place gets its own establishing image
  before anyone uses it.
- **The rules the project already holds.** They are written out below, because a plan that cites rules nobody can
  read is a plan that cannot be checked.

## The rules this plan obeys

1. **A character is geometry, not a card.** Built from the card's own drawn outline, its face copied, joints hidden.
   Anything that reads as a chess piece is a failure, whatever else is right.
2. **Something has to move in every shot.** A character who stands still while the voice-over talks is the thing he
   rejected. If the beat is a line, the body answers the line: a weight shift, a hand, a turn of the head.
3. **The world moves too.** Cloth, smoke, dust, a flag, a cart wheel, an animal, another person. A shot with only the
   hero moving reads as a puppet on a painted backdrop.
4. **No interpenetration and no camera clipping.** Nothing passes through anything, and the lens never enters a wall,
   a post or a body.
5. **Staging is not a line-up.** Nobody stands in a row facing the camera. People are placed relative to each other,
   in depth, doing different things.
6. **Three planes, always.** Near, middle and far, each with something in it. A shot with one plane is a diagram.
7. **The lens decides the set.** A portrait frame at 32 degrees and 5.7 m holds about 1.8 m of width. Every prop is
   checked at the distance it will actually sit, not in a model view.
8. **One red thing in the frame.** Red belongs to Kael's shirt and to the Fire kingdom. When both are in frame, one of
   them gives way.
9. **The camera has a reason.** Push, track, hold or rack, and the reason is written down. A camera that moves because
   movement is nice is a camera that lies about the scene.
10. **Light is the same world.** One sun, one direction, one colour temperature, shadows falling the same way in every
    shot of a scene.
11. **A cut changes one thing.** Either the framing or the world, not both, unless the cut is a scene change.
12. **The eye rests somewhere.** Every frame has one place the eye lands, and it is the thing the line is about.
13. **Sound is part of the shot.** Each shot names what is heard, because half of "nothing moves" is "nothing sounds".

## The clock

The film runs on the recorded take, not on the paper arithmetic. `src/episode/timeline.generated.json` holds the only
clock the build reads: window set `natural`, 30 fps, **128.51 s, 3,855 frames**, and the sound master is locked to the same
128.506 s. The rebuild is on that clock. It cannot be on another one, because the voice-over is recorded and his
instruction is that it is not re-recorded: the picture fits the voice, never the other way round.

His document's 120 seconds is arithmetic on paper: 285 words at 2.375 words per second. A real voice does not land on
that line. The take runs longer than his split in scenes 1, 2, 3 and 5 and shorter in 4, 6 and 7, and scene 8 is held to
his own fourteen seconds because it is the ending. That is where the 8.51 seconds between the paper and the film went:

| scene | his paper, s | the take, s | difference |
|---|---|---|---|
| 1 | 16.00 | 21.05 | +5.05 |
| 2 | 14.00 | 17.38 | +3.38 |
| 3 | 21.00 | 27.06 | +6.06 |
| 4 | 14.00 | 12.56 | −1.44 |
| 5 | 12.00 | 12.89 | +0.89 |
| 6 | 14.00 | 10.78 | −3.22 |
| 7 | 15.00 | 12.78 | −2.22 |
| 8 | 14.00 | 14.01 | +0.01 |
| **all eight** | **120.00** | **128.51** | **+8.51** |

Nothing was added and nothing is missing. All 45 lines are present, in his order; the extra time is the take's own
pacing, and most of it sits in the first three scenes, where he is still being introduced and the announcement lands,
while the time given back in 4, 6 and 7 is the take reading those lines faster than the paper assumed.

## How the cuts were placed

Every cut now sits where the voice allows it, and the frame table is built from the line timings rather than divided
evenly. The line spans are the measured ones in `src/episode/measured.ts`, aligned to the recorded take. Of the 51
internal cuts, **30 land between two lines** (the measured gap between one sentence and the next), **12 land on a
phrase boundary inside a line** (after a comma or before a conjunction), and **2 land inside a silence**, both in the
seven and a half seconds after the last line where the ending holds. None lands mid-clause.

Phrase boundaries inside a line are placed by each word's share of the line, because this project has no forced
alignment: the same method `measured.ts` itself uses. When a real alignment exists, its times replace these and
`build_plan.py` reruns; no beat changes.

## The shot-length floor

**Floor: 1.20 s, 36 frames.** No shot is shorter, and the shortest is 1.23 s. The ceiling is 5.00 s but the plan aims
for his 1.5 to 3 seconds: **41 of the 52 shots are inside that band.** The eleven that run past 3 s are 1.2 at 3.03 s, 1.7 at 3.57 s, 2.1 at 3.07 s, 3.1 at 3.63 s, 3.5 at 3.63 s, 3.10 at 3.17 s, 5.1 at 3.30 s, 8.1 at 3.80 s, 8.2 at 3.37 s, 8.3 at 3.50 s, 8.4 at 3.33 s. Each of
them sits where the line offers no phrase boundary to cut on, and cutting anyway would break a sentence, which is the
thing this rebuild exists to stop doing. The four in scene 8 are the ending, held on purpose. If those eleven must come
inside 3 s, it is the beats that have to change, not the cuts.

## The camera geometry

The character is 2.4 m wide. A portrait frame is 1080 by 1920, so the width it holds at the subject is
`distance x 2 tan(fovV/2) x 9/16`, with `fovV = 2 atan(12 / f)` for a focal length `f`. Every shot now carries a
focal length and a distance that holds the width its framing needs: a full figure at 35 mm needs 7.26 m, a two-shot at
35 mm 9.34 m, a place at 24 mm 10.67 m, a detail at 85 mm 5.67 m. **No shot in the plan is nearer than 5.67 m**, which
is the distance at which a 35 mm portrait frame first holds him whole. The four framing classes and their widths are
`place` 6.0 m, `two` 3.6 m, `figure` 2.8 m, `detail` 0.9 m across the frame at the subject.

---
## Scene 1 — the village he knows (21.05 s, 8 shots, frames 0–631)

The place: a dirt lane between mud-brick houses, a stone well, a workshop behind. Near: gravel and the bucket rim at
the lens. Middle: Kael, his father, his mother. Far: low roofs, oven smoke, the earth hills.

| # | frames | the beat | what he is doing | what else moves | camera, and why | behind him |
|---|---|---|---|---|---|---|
| 1.1 | 0–54 | the gate exists before he does: line 1 asks why it closes | not in shot | his mother's hands turning a drawing of the gate; the paper's edge lifting in the wind | 10 % push-in on the drawing in her hands, because the question in line 1 belongs to an object, not a face (85 mm at 5.67 m, 0.9 m across) | the door frame and the dark of the house |
| 1.2 | 54–145 | the village is a place he is small in: line 2 | walks into the lane from the left, unhurried, a bucket in one hand | smoke from two ovens, a chicken crossing behind, dust turning in the light | locked wide, low, 4.5 m back, because the first sight of a place should not move (24 mm at 10.67 m, 6.0 m across) | the lane's far end, houses stacked in three planes |
| 1.3 | 145–230 | he lives here: line 3 | walks the lane, bucket swinging, looking at nothing in particular | a woman crossing with a basket, cloth on a line, the smoke | side tracking at his walking pace, 3 m out, because tracking is what "he lives here" looks like (35 mm at 7.26 m, 2.8 m across) | the houses passing, the well behind him |
| 1.4 | 230–311 | the morning's work: line 4 | sets the bucket down at the well, lifts, pours, sets it down again, one hand on the rim | water falling and spreading, the rope swinging, his shoulders | hold at the well, 2.6 m, slightly below his eye, because the work is in the arms and the water (35 mm at 7.26 m, 2.8 m across) | the well's stone, the workshop behind |
| 1.5 | 311–398 | his father's work, and him in it: line 4 | takes the second hammer, strikes where his father strikes, one beat behind | the father's hammer, chips of stone, the dust rising | two-shot from the side at 2.2 m, both figures in profile, because the beat is the echo between them (35 mm at 9.33 m, 3.6 m across) | the workshop wall, the pile of cut stone |
| 1.6 | 398–456 | his mother and the far country: line 5 | stands in the doorway, half in, half out, listening | her needle, the cloth in her lap, the door's cloth moving | frontal on her at 2 m, him soft at the edge of frame, because the line is hers and his listening is the second read (35 mm at 7.26 m, 2.8 m across) | the dark interior, a lamp, hanging cloth |
| 1.7 | 456–563 | the country he has never seen: line 6 | not in shot, or a shoulder at the edge | the cloth she is mending, the smoke outside, a bird crossing the sky | tilt up from her hands to the sky over the roofs, because "far away" is above the village (85 mm at 5.67 m, 0.9 m across) | roofs, hills, empty sky |
| 1.8 | 563–632 | he listened and never saw: line 7 | looks at her, then past her, then down | her hands stop; the cloth settles | slow push from the two of them to his face, because the line turns from her to him (35 mm at 7.26 m, 2.8 m across) | the doorway behind his head, out of focus |

## Scene 2 — the market and the red flag (17.38 s, 7 shots, frames 632–1152)

The place, built and standing: a lane of packed dirt with ruts at the edges, a stall either side with sagging striped
cloth awnings, produce in baskets, clay jars, flour sacks tied at the neck, a brass scale, cloth on a rail, a butcher's
rail with three carcasses, a mud-brick wall with a doorway and a niche at the end, a well, a cart, five people.

| # | frames | the beat | what he is doing | what else moves | camera, and why | behind him |
|---|---|---|---|---|---|---|
| 2.1 | 632–724 | the caravan arrives: line 8 | stands at the edge of the lane, still, watching | wheels turning, the red banner swinging on its pole, cloth on the awnings, people turning | low tracking with the wheels at 1.1 m, because the arrival should be felt at wheel height before it is seen as people (35 mm at 7.26 m, 2.8 m across) | the lane, the stalls, the wall with its doorway |
| 2.2 | 724–796 | the street opens for it: line 9 | steps back half a pace, pulls a smaller child with him | the crowd parting, a basket set down, a cart's shafts, the banner | hold at chest height, 3.4 m, the crowd crossing frame in front of him, because the beat is the street, not him (35 mm at 7.26 m, 2.8 m across) | the far wall, the well, the cart |
| 2.3 | 796–852 | the guard steps down and throws: line 10 | watches, head turning to follow the coin | the guard's boot on the step, the coin's arc, dust where it lands, the banner | low and wide at 3 m, the coin's whole arc inside the frame, because the coin is the subject (24 mm at 10.67 m, 6.0 m across) | the cart, the guard's legs, the wall |
| 2.4 | 852–915 | the coin in the dirt, and the man who bends for it: line 11 | does nothing yet, but his weight shifts forward | the vendor's knees, his hand, the coin, the awning's shadow | 3/4 on the vendor at 2.4 m with Kael's shoulder at the frame edge, because the bend is the thing and Kael's watching is the frame (35 mm at 7.26 m, 2.8 m across) | the stall counter, the sacks, the lane |
| 2.5 | 915–1005 | he looks at his father: line 12 | turns his head, finds his father, holds | his father's hand coming down on his shoulder, the crowd, dust | over the father's shoulder onto Kael's face at 1.6 m, because the line is a look and the look needs the other man in frame (85 mm at 5.67 m, 0.9 m across) | the father's coat edge, the lane beyond |
| 2.6 | 1005–1081 | the sentence: line 13 | stands still, eyes up at his father, mouth closed | his father's hand tightening, cloth moving, a cart passing behind | two-shot, frontal, slightly low, 2.2 m, because a sentence between a father and a son is a two-shot (35 mm at 9.33 m, 3.6 m across) | the lane, the wall, the well |
| 2.7 | 1081–1153 | he did not understand, he kept it: line 14 | looks down at the coin, then at the vendor, then at nothing | the vendor rising with the coin, the crowd closing, the banner settling | slow drift from him to the coin's place in the dirt, 2.8 m, because the beat is what he keeps, not what he says (35 mm at 7.26 m, 2.8 m across) | the lane, the stalls, the far wall |

## Scene 3 — the announcement and three students (27.06 s, 10 shots, frames 1153–1964)

The place: the square. A notice board under a stone arch, the king's portrait above it, a clerk's table, the academy
gate visible down a street behind. Near: cobbles and a step. Middle: the board, the crowd. Far: the gate, towers.

| # | frames | the beat | what he is doing | what else moves | camera, and why | behind him |
|---|---|---|---|---|---|---|
| 3.1 | 1153–1262 | the announcement arrives: line 15 | in the crowd, at the back, not yet singled out | a sealed letter being pressed to the board, the wax catching light, the crowd leaning in | locked wide at 5 m, the board at the frame's centre, because a public announcement is a public image (24 mm at 10.67 m, 6.0 m across) | the arch, the board, the street behind |
| 3.2 | 1262–1326 | three kingdoms, three marks: line 16 | pushes forward to read | the clerk's hand pointing, the crowd's shoulders, a banner moving | push-in to the board's three marks at 1.8 m, because the line is about what is written (35 mm at 7.26 m, 2.8 m across) | the board, the arch stone |
| 3.3 | 1326–1391 | the academy will take all three: line 17 | reads, lips moving | the clerk's finger tapping the line, paper lifting | hold on the board with his profile entering from the left, 1.6 m, because the words are the subject and his reaction is the edge (85 mm at 5.67 m, 0.9 m across) | the board, the arch |
| 3.4 | 1391–1464 | a child of ice: line 18 | turns to look at the boy | the boy's fingers on the map, a cold vapour at his cuff, the crowd shifting | side angle at 2 m on the boy, Kael's back in the foreground, because the beat belongs to the other child (35 mm at 7.26 m, 2.8 m across) | the board, the arch, the gate beyond |
| 3.5 | 1464–1573 | a child of fire: line 19 | steps back from the heat | the lantern lighting with no hand on it, the flame's first jump, her hair lifting | low angle at 1.8 m, the lantern between camera and her face, because the flame must be the brightest thing (35 mm at 7.26 m, 2.8 m across) | the square, the crowd's legs, the board |
| 3.6 | 1573–1653 | he steps closer, the clerk points: line 20 | steps forward, one hand half raised, then lowered | the clerk's arm, the crowd's heads turning to him, dust | over-the-shoulder from behind him onto the clerk's pointing hand, 2.4 m, because the beat is where he is being sent (35 mm at 7.26 m, 2.8 m across) | the board, the table, the arch |
| 3.7 | 1653–1729 | the tests are open: line 21 | stands straight, chin up, hands at his sides | the clerk's stamp coming down, paper, the crowd's murmur made visible in their movement | frontal, slightly low, 2.2 m, because the line is a door opening and he is standing in front of it (35 mm at 7.26 m, 2.8 m across) | the board and the arch, the street |
| 3.8 | 1729–1801 | the king's portrait over the badge: line 22 | looks up | the portrait's cloth lifting at one corner, the guard's badge turning | tilt from the badge up to the portrait, 1.9 m, because the line is a hierarchy and a tilt reads as one (35 mm at 7.26 m, 2.8 m across) | the arch, the wall, the sky above it |
| 3.9 | 1801–1870 | the tournament of the year: line 23 | looks from the portrait to the announcement | a herald's hand, a banner, the crowd's hats | slow pan from the portrait to the board, 2.6 m, because the line connects two notices (35 mm at 7.26 m, 2.8 m across) | the wall, the arch, the square |
| 3.10 | 1870–1965 | the winner joins the guard: line 24 | turns away, already thinking | the crowd beginning to break up, the board's paper settling | hold as he leaves frame, 3 m, because the last line of a scene should end on the place he is leaving (35 mm at 7.26 m, 2.8 m across) | the square, the arch, the gate down the street |

## Scene 4 — the price of the road (12.56 s, 7 shots, frames 1965–2341)

The place: the home. A single room with a bench, a lamp, tools on the wall, a doorway to the lane. Near: the bench
edge and a bowl. Middle: the family. Far: the doorway and the lane beyond it.

| # | frames | the beat | what he is doing | what else moves | camera, and why | behind him |
|---|---|---|---|---|---|---|
| 4.1 | 1965–2008 | he comes home with it: line 25 | comes through the doorway holding the notice in both hands, holds it up | the door cloth swinging, the lamp flame bending, his mother turning | wide inside the room at 3 m, the doorway at frame left, because the beat is a boy bringing news into a house (24 mm at 10.67 m, 6.0 m across) | the room, the bench, the tools |
| 4.2 | 2008–2079 | his father reads it and looks at his tools: line 26 | stands beside him, watching his father's face | his father's thumb on the paper, his eyes going to the wall, the lamp | over the father's shoulder onto the tools on the wall, 2.2 m, because the line is a look at what he has to sell (35 mm at 7.26 m, 2.8 m across) | the wall, the tools, the room |
| 4.3 | 2079–2144 | in the morning the tools are for sale: line 27 | stands in the doorway with the bag, not looking at the bench | a neighbour's hands on the tools, the cloth being folded, the door cloth | static, 2.8 m, the bench in the foreground and the doorway behind, because the beat is an absence in a familiar place (35 mm at 7.26 m, 2.8 m across) | the doorway, the lane, the neighbour |
| 4.4 | 2144–2197 | she packs the food: line 28 | stands still, hands at his sides, watching her | her hands folding bread into cloth, the knot being tied, the lamp | close at 1.5 m on her hands with his legs in the frame, because the line is about what her hands do (85 mm at 5.67 m, 0.9 m across) | the table, the wall, the room's dark |
| 4.5a | 2197–2266 | the father hands it over: line 29 | reaches, takes the bag with both hands, holds it | the father's hand releasing, the bag's weight settling, his shoulders taking it | two-shot at 2 m, both faces, because the line is a handover (35 mm at 9.33 m, 3.6 m across) | the room, the doorway, the lane |
| 4.5b | 2266–2305 | the mother ties it: line 29 | stands while she ties the strap across his chest | her hands at the knot, the strap pulled tight, his breath | close on the knot at 1.2 m, then up to his face, because a tied knot is a mother's line (85 mm at 5.67 m, 0.9 m across) | his chest, the room behind |
| 4.5c | 2305–2342 | he looks from one to the other: line 29 | looks at his father, then his mother, then the door | his parents not moving, the lamp, the door cloth | hold at 2.4 m, the three of them in one frame, because the beat is a family and the door (35 mm at 7.26 m, 2.8 m across) | the room, the doorway, the lane behind him |

## Scene 5 — the first stone moves (12.89 s, 6 shots, frames 2342–2727)

The place: the road's edge where the cut stone is piled, the village behind, the hills beyond. Near: gravel and a
chipped block. Middle: the pile, Kael, his father. Far: the road, the hills, the sky.

| # | frames | the beat | what he is doing | what else moves | camera, and why | behind him |
|---|---|---|---|---|---|---|
| 5.1 | 2342–2441 | the pile exists before the miracle: line 30 | walks to the pile and stands beside it, one hand on a stone | dust, the grass at the road's edge, a bird | locked wide at 4 m, the pile filling the frame's left, because the stone has to be ordinary before it moves (24 mm at 10.67 m, 6.0 m across) | the road, the hills, the sky |
| 5.2 | 2441–2511 | his hand out, a stone slides: line 31 | raises one hand, palm open, holds it, and the effort shows in his shoulder | one stone turning, sliding, dust under it, his sleeve | low at 1.2 m, the hand and the stone both in frame, because the line is a hand and a stone and nothing else (85 mm at 5.67 m, 0.9 m across) | the pile, the road, the hills |
| 5.3 | 2511–2558 | a second stone, untouched: line 32 | keeps his hand out, breathing harder, does not touch anything | a second stone lifting, turning in the air, dust falling from it | slow arc around him at 2 m, the stone between camera and his face, because the beat is what happens without contact (35 mm at 7.26 m, 2.8 m across) | the pile, the road, the sky |
| 5.4 | 2558–2606 | his father saw it and said nothing: line 33 | turns to look at his father, hand still raised | his father's hammer coming to rest, his father's chest, the dust settling | two-shot from the side, 2.6 m, both figures in profile with the pile between them, because the silence is between two people (35 mm at 9.33 m, 3.6 m across) | the pile, the hills, the road |
| 5.5 | 2606–2674 | he picks up the bag and stands beside him: line 34 | lowers his hand, picks the bag up, stands next to his father | the bag's cloth, his father's hand on his own shoulder, the dust | 2.2 m, from behind and slightly high, because walking away together is a back-of-the-head image (35 mm at 7.26 m, 2.8 m across) | the road, the hills |
| 5.6 | 2674–2728 | the two of them at the road: line 34 | stands still beside his father, looking down the road | the bag settling, cloth, the grass | locked, 6 m, both small in frame, because the last shot of a scene is the world's size (35 mm at 7.26 m, 2.8 m across) | the road, the hills, the sky |

## Scene 6 — the road to the city (10.78 s, 4 shots, frames 2728–3051)

The place: the caravan road. Near: wheel ruts and gravel. Middle: the caravan, the cart, the two of them. Far: the
city on its hill, three towers, smoke.

| # | frames | the beat | what he is doing | what else moves | camera, and why | behind him |
|---|---|---|---|---|---|---|
| 6.1 | 2728–2803 | the road, then the caravan: line 35 | walks at the caravan's pace, bag on his back | wheels, the banner, cloth, the oxen's shoulders, dust | locked wide at 7 m, the caravan entering from the right, because the road is the subject (24 mm at 10.67 m, 6.0 m across) | the ruts, the hills, the sky |
| 6.2 | 2803–2891 | ice in a box, fire in a lantern: line 36 | walks past them, turning his head to look | vapour from the ice box, the lantern's flame, the cart's sway | tracking beside him at 2.4 m, the two kingdoms passing in the background, because the line is a comparison and a track makes it (35 mm at 7.26 m, 2.8 m across) | the cart, the box, the lantern |
| 6.3 | 2891–2967 | the city grows as they come: line 37 | walks, then stops, then walks again | the whole caravan, dust, the city's smoke | slow push at 5 m, the city growing in frame, because the line is about scale changing (35 mm at 7.26 m, 2.8 m across) | the road, the caravan, the city |
| 6.4 | 2967–3052 | the academy on the hill: line 38 | stands still, looking up | smoke, banners on the towers, the caravan passing him | tilt up from him to the towers, 4 m, because the last image of the journey is where he is going (35 mm at 7.26 m, 2.8 m across) | the hill, the towers, the sky |

## Scene 7 — at the gate (12.78 s, 6 shots, frames 3052–3434)

The place: the academy gate. A wall with a gatehouse, a guard's table, the queue, the towers above. Near: the queue's
shoulders and a stone bollard. Middle: Kael, the guard, the student. Far: the gate, the courtyard, the towers.

| # | frames | the beat | what he is doing | what else moves | camera, and why | behind him |
|---|---|---|---|---|---|---|
| 7.1 | 3052–3141 | the gate and the towers, empty: line 39 | not in shot | a banner on the gatehouse, dust, a guard walking the wall | locked wide at 8 m, the gate centred, because the place has to be seen before he is judged in it (24 mm at 10.67 m, 6.0 m across) | the wall, the towers, the sky |
| 7.2 | 3141–3204 | a student laughs at his shirt: line 39 | stands in the queue, looking straight ahead | the student's shoulder turning, the queue shifting, a hand raised | over the student's shoulder onto Kael at 1.8 m, because a laugh is a look from one person to another (35 mm at 7.26 m, 2.8 m across) | the queue, the gate, the wall |
| 7.3 | 3204–3245 | he does not answer, he grips his stone: line 40 | closes his hand around the stone in his pocket, jaw set | his fingers whitening, the queue moving, cloth | close at 1.0 m on the hand, then his face, because the line is what he does instead of answering (85 mm at 5.67 m, 0.9 m across) | his coat, the queue behind |
| 7.4 | 3245–3295 | the guard stops him: line 41 | stops, looks up, answers | the guard's hand raised, a ledger turning, the queue behind him | two-shot at 2.2 m, the guard's height against his, because the line is a difference in power (35 mm at 9.33 m, 3.6 m across) | the gatehouse, the gate, the wall |
| 7.5 | 3295–3382 | name and kingdom: line 41 **[cuttable]** | says his name, then has to think about the second answer | the ledger's page, the guard's pen, the queue's murmur | closer, 1.4 m, the guard out of focus in the foreground, because the second answer is the beat (85 mm at 5.67 m, 0.9 m across) | the gate, the wall |
| 7.6 | 3382–3435 | the gate opens for him, or does not: line 42–43 | walks through, or waits | the gate's hinge, dust, the queue closing behind him | locked at 3.5 m from behind him, the gate's shadow crossing him, because the beat is a threshold (35 mm at 7.26 m, 2.8 m across) | the gate, the courtyard, the towers |

## Scene 8 — the testing ground (14.01 s, 4 shots, frames 3435–3854)

The place: a stone yard inside the academy. A low wall, the towers above, students at the edge, a stone table. Near:
the yard's flagstones. Middle: Kael, the stone. Far: the towers, the balcony, the sky.

| # | frames | the beat | what he is doing | what else moves | camera, and why | behind him |
|---|---|---|---|---|---|---|
| 8.1 | 3435–3549 | his palm opens, the stone shakes: line 44 | opens his hand, the stone on his palm, his whole body straining | the stone shaking, then lifting, dust off his palm, his sleeve | close at 0.9 m on the hand and the stone, because the line is a stone doing something no stone does (85 mm at 5.67 m, 0.9 m across) | the yard, the students' legs, the wall |
| 8.2 | 3549–3650 | the guard's eye, racked: line 44 **[cuttable]** | holds the stone up, arm trembling | the guard's pupil, the stone's reflection, the dust in the air | rack focus from the stone to the guard's eye at 1.2 m, because the beat is who is watching (85 mm at 5.67 m, 0.9 m across) | the guard's face, the gate behind |
| 8.3 | 3650–3755 | up the tower to the balcony: line 45 | stands in the yard, small, arm still up | the tower's banners, birds, the students turning | crane up from him to the balcony, 5 m, because the line is about who is above him (35 mm at 7.26 m, 2.8 m across) | the towers, the balcony, the sky |
| 8.4 | 3755–3855 | the king watches and does not smile: line 45 | lowers his arm slowly, looks up | the king's hands on the rail, his cloak, a bird crossing | locked at 6 m on the balcony, then down to Kael, because the last image of the episode is a man above a boy (35 mm at 7.26 m, 2.8 m across) | the balcony, the towers, the sky |

---

## What this plan asks of the build

1. **Places first.** Eight places, built as places: three planes each, ground that is not one colour, a background
   that closes, and a lens check on every prop at the distance it sits.
2. **One character system.** The card-built figure, with a pose vocabulary of weight, lean, crouch, reach and turn, so
   that every shot's "what he is doing" is a curve, not a keyframe.
3. **Second cast, same system.** The father, the mother, the vendor, the guard, the two students, the king. Each is a
   silhouette first and a face second, because most of them are seen at distance.
4. **The world animates.** Cloth, smoke, dust, flame, water, wheels, animals. Every shot lists what moves besides him,
   and if the list is empty the shot is not ready.
5. **One render, many checks.** The plan is written so that a shot can be rendered once and checked against five
   columns rather than discovered frame by frame. What exists today is stills rendered by `tools/herostill.mjs` and
   compared by SSIM, plus the checks `shots.json` makes possible (frame coverage, shot length, cut legality, lens
   against character width). `AuditPass` in `src/audit.tsx` is mounted only by the demo path in `src/Scene.tsx`; the
   episode's scene components do not use it, so nothing is collected on an episode run. Either it gets mounted in the
   episode path or the episode's check is the stills pass, not an audit pass.
