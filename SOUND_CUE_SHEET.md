# Sound cue sheet

Generated from src/episode/sound.ts by tools/cue_sheet.mjs. One change every ten to twelve seconds, twelve across the
episode, which is the reference's five to six cues a minute at this length. Every time is snapped to a line start, so no
change lands mid-word.

The voiceover stays the only thing carrying the story. Each cue is a thing the ear notices: a theme enters, an
instrument drops, an effect lands.

| id | frame | time | since previous | scene | kind | what changes |
|---|---|---|---|---|---|---|
| c01 | 0 | 0.00 s | 0.0 s | 1 | ambience | village morning under the drawing: sparrows, water, a goat far off |
| c02 | 266 | 8.86 s | 8.9 s | 1 | music | the theme enters on ney alone as he walks into the lane, under the bucket rope |
| c03 | 639 | 21.30 s | 12.4 s | 2 | effect | the hammer lands three times on stone, the third muffled by his lean |
| c04 | 925 | 30.82 s | 9.5 s | 2 | ambience | the market: crowd murmur and cart wheels, the murmur dropping as the caravan passes |
| c05 | 1250 | 41.68 s | 10.9 s | 3 | music | the square: paper and wax, then strings enter on the words about the academy |
| c06 | 1472 | 49.05 s | 7.4 s | 3 | effect | the coin rings once in the dirt, then the wick catches inside the glass lantern |
| c07 | 1807 | 60.23 s | 11.2 s | 3 | music | the strings thin out under the king portrait and the tournament line |
| c08 | 2117 | 70.55 s | 10.3 s | 4 | ambience | the room: a fire, cloth folded, metal going down on wood, no crowd |
| c09 | 2436 | 81.20 s | 10.7 s | 5 | music | the theme on oud alone for the goodbye, the quietest moment in the episode |
| c10 | 2736 | 91.19 s | 10.0 s | 6 | effect | stone dragging on dirt in the yard, then a second one, and wind under it |
| c11 | 3059 | 101.97 s | 10.8 s | 7 | music | the road: wheels and hooves, the theme at a walking tempo with a frame drum |
| c12 | 3351 | 111.70 s | 9.7 s | 7 | music | the gate square, a hinge, then a held note under the king with no resolution |

## What does not exist yet

The slots are named; the stems are not authored. `REQUIRED_FILES` lists them and the mix cannot be rendered until they
exist. Ambience and effects can be synthesised procedurally (wind, crowd, stone friction, a bucket rope), but the four
theme variants are music and cannot be faked by a filter chain: they need to be composed or licensed.
