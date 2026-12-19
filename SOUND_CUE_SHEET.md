# Sound cue sheet

Generated from src/episode/sound.ts by tools/cue_sheet.mjs. One change every ten to twelve seconds, twelve across the
episode, which is the reference's five to six cues a minute at this length. Every time is snapped to a line start, so no
change lands mid-word.

The voiceover stays the only thing carrying the story. Each cue is a thing the ear notices: a theme enters, an
instrument drops, an effect lands.

| id | frame | time | since previous | scene | kind | what changes |
|---|---|---|---|---|---|---|
| c01 | 0 | 0.00 s | 0.0 s | 1 | ambience | village morning under the drawing: sparrows, water, a goat far off |
| c02 | 274 | 9.14 s | 9.1 s | 1 | music | the theme enters on ney alone as he walks into the lane, under the bucket rope |
| c03 | 564 | 18.79 s | 9.6 s | 1 | effect | the hammer lands three times on stone, the third muffled by his lean |
| c04 | 915 | 30.50 s | 11.7 s | 2 | ambience | the market: crowd murmur and cart wheels, the murmur dropping as the caravan passes |
| c05 | 1210 | 40.32 s | 9.8 s | 3 | music | the square: paper and wax, then strings enter on the words about the academy |
| c06 | 1512 | 50.40 s | 10.1 s | 3 | effect | the coin rings once in the dirt, then the wick catches inside the glass lantern |
| c07 | 1801 | 60.05 s | 9.6 s | 3 | music | the strings thin out under the king portrait and the tournament line |
| c08 | 2130 | 71.01 s | 11.0 s | 4 | ambience | the room: a fire, cloth folded, metal going down on wood, no crowd |
| c09 | 2441 | 81.38 s | 10.4 s | 5 | music | the yard: wind and grit under the first stone, a held low string that does not resolve |
| c10 | 2735 | 91.18 s | 9.8 s | 6 | effect | the road: wheels and hooves, the theme at a walking tempo with a frame drum, the first forward motion |
| c11 | 3052 | 101.72 s | 10.5 s | 7 | music | the gate square: many feet, a hinge, strings wide and cold |
| c12 | 3347 | 111.57 s | 9.8 s | 7 | music | a held note under the king with no resolution, and the pebble shaking in his palm |

## What does not exist yet

The slots are named; the stems are not authored. `REQUIRED_FILES` lists them and the mix cannot be rendered until they
exist. Ambience and effects can be synthesised procedurally (wind, crowd, stone friction, a bucket rope), but the four
theme variants are music and cannot be faked by a filter chain: they need to be composed or licensed.
