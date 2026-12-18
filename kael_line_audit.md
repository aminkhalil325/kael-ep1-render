# Kael episode 1 - document against film, line by line
Audit of Amin's master document (`Kael_Episode_1_Master_and_Script_v2`, 45 VO lines, 8 scenes) against the delivered cut: 4958 frames, 165.266 s, 30 fps, master at commit c8731ea.
**R** realised: the film shows what the document asks for.
**P** partly realised: the shot, the set or the object is there, the action the document describes is not, or is only suggested.
**M** missing: nothing on screen answers the document at that beat.
A line with several separate stage beats has a row per beat; the Line column keeps the line number, the first column counts beats.
Frame numbers are global frames on the 30 fps grid, computed as the middle of each line's window in `src/episode/measured.ts` (the file the reviewer checks), so anyone can pull the exact frame from the master with `ffmpeg -vf select=eq(n\,FRAME)`. Beats that share a line share its frame.
| # | Line | Scene | Document says the viewer sees | Film shows | Shot | Frame | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | 1 | 1 | Push-in on the academy gate drawing, held by the mother on old paper | Gate drawing on the wall board, camera pushes in on it; no hand holds it | S1 push-in on the notice board | 33 | P |
| 2 | 2 | 1 | Cut to a wide of the lane, Kael small and still far from the gate | Wide of the lane, Kael standing in it, camera static | S1 wide of the lane | 146 | P |
| 3 | 3 | 1 | The village: mud-brick houses, a stone well, a small workshop behind | Village set reads: clay houses, well, workshop, warm morning light | S1 tracking well to workshop | 290 | R |
| 4 | 4 | 1 | Kael lifts the bucket with both hands and sets it down with real contact | Bucket sits by the well as set dressing; his arms never move | S1 bucket close | 426 | M |
| 5 | 4 | 1 | Kael helps his father push a piece of rock | Both stand at the workshop; no contact, no push | S1 workshop, father and Kael | 426 | M |
| 6 | 4 | 1 | The father strikes the rock with a short hammer | The swing exists: his arm and the hammer prop both strike on a timed curve; contact with the rock is not shown | S1 workshop, father and Kael | 426 | P |
| 7 | 5 | 1 | The mother at the door mends cloth with needle and thread | She holds a needle and cloth as props, held static; no sewing motion | S1 mother with the paper | 550 | P |
| 8 | 5 | 1 | She raises her eyes to him while she talks | Her look and head turn rise on a timed curve as line 5 starts | S1 mother's face | 550 | P |
| 9 | 6 | 1 | The shining city and people who control fire, as drawings, not as a present event | Her face in frame; no city or fire image on screen | S1 mother's face | 671 | P |
| 10 | 7 | 1 | Rack focus off the paper to Kael's face; he looks at the paper, not the lens | Rack focus lands; his gaze is fixed by the rig, not aimed at the paper | S1 rack focus to Kael | 796 | P |
| 11 | 8 | 2 | The caravan enters from depth under red flags, carts and draft animals whole | Carts, flags and animals are in the set; nothing enters, nothing moves | S2 low tracking with the wheels | 906 | M |
| 12 | 9 | 2 | The crowd pulls its goods aside and opens the road | The crowd is static | S2 crowd opens the road | 1003 | M |
| 13 | 10 | 2 | The guard steps down from the cart with one clear step | Guard stands; no step | S2 18 degree pan to the guard | 1098 | M |
| 14 | 10 | 2 | He throws a coin that bounces once and settles near the vendor's foot | The coin is a static object on the ground | S2 close on the coin | 1098 | M |
| 15 | 11 | 2 | The vendor bends from the knees and picks it up without raising his eyes | Vendor stands; no bend, no pick-up | S2 close on the coin | 1188 | M |
| 16 | 12 | 2 | Kael turns to his father; the father puts a hand on his shoulder and pulls him back half a step | Both stand; no contact, no step back | S2 father and Kael | 1284 | M |
| 17 | 13 | 2 | The father says the line looking at the guard, not at the lens | Staging is right: he faces the guard, not the lens | S2 father speaks | 1394 | R |
| 18 | 14 | 2 | Close on Kael; he did not understand but kept the sentence | Close-up holds; no reaction played | S2 Kael keeps the sentence | 1498 | P |
| 19 | 15 | 3 | Macro push-in on the royal wax seal | Macro push lands, but the seal reads as a red dot, not wax | S3 macro on the seal | 1616 | P |
| 20 | 16 | 3 | The clerk breaks the seal and unrolls the notice on the board; tilt across the three marks | The notice is already open on the board; the tilt across the marks is there | S3 tilt across the marks | 1732 | P |
| 21 | 17 | 3 | The clerk reads the line out to the square | Clerk in frame at the board; no read performed | S3 clerk reads | 1818 | P |
| 22 | 18 | 3 | The ice child runs a finger along the map and points the correct route | He holds a map; no finger action | S3 tracking on the ice child's finger | 1902 | M |
| 23 | 19 | 3 | The fire girl brings her fingertip to the wick; a spark lights it without touching | Lantern glows; no hand, no spark, no ignition | S3 orbit round the lantern | 2015 | P |
| 24 | 20 | 3 | Kael steps in from behind his mother's shoulder; the clerk points at the test line | A small scalar nudges him forward; the clerk's arm is static | S3 clerk's finger on the test line | 2135 | P |
| 25 | 21 | 3 | Push-in on the test line of the notice | Push-in lands on the notice | S3 push-in on the test line | 2244 | R |
| 26 | 22 | 3 | The king's portrait above the guard badge | Both are on the notice and the camera passes them | S3 king's portrait above the badge | 2344 | R |
| 27 | 23 | 3 | The tournament notice under it | Present on the notice | S3 tournament notice | 2432 | R |
| 28 | 24 | 3 | The guard badge itself; the winner joins the guard | Present and readable | S3 guard badge | 2529 | R |
| 29 | 25 | 4 | Kael comes home with the notice folded in his hand; the father reads it | Kael stands with his parents; no prop in hand; the father leans into a read | S4 over his shoulder on the father | 2660 | P |
| 30 | 26 | 4 | The father looks from the notice to his hammer and chisels | The camera cuts to the tools; his look is rig-static | S4 father's hand on his tools | 2766 | P |
| 31 | 27 | 4 | Time cut to morning: the tools laid out for sale, the father's hands empty | The tools insert exists and reads | S4 tools on the market table | 2864 | P |
| 32 | 28 | 4 | The mother ties the food bag and puts it in Kael's hands | She stands; the bag is set dressing; no tie, no hand-off | S4 tracking with the mother | 2963 | M |
| 33 | 29 | 4 | The three of them in the morning; a hold on Kael looking from the tools to his parents | The hold exists; the look is not played | S4 the three of them | 3072 | P |
| 34 | 30 | 5 | Kael faces the pile of stones at a three-quarter angle, the father behind his left shoulder | Composition matches the document | S5 he stands at the pile | 3201 | R |
| 35 | 31 | 5 | He raises his right hand toward the nearest stone without touching it | His arm is static | S5 side close-up on hand and stone | 3324 | M |
| 36 | 31 | 5 | The stone slides a short distance toward him; the dolly follows it 0.8 m | The stone is static; only the camera moves past it | S5 dolly follows the stone | 3324 | M |
| 37 | 32 | 5 | A second stone trembles and slides; Kael steps back half a step in surprise | No tremble, no slide, no step back | S5 second stone trembling | 3448 | M |
| 38 | 33 | 5 | Cut to a near-frontal face of the father; he watches in silence | The cut lands and the father is framed | S5 father's face | 3569 | R |
| 39 | 34 | 5 | The father lifts the travel bag from the ground and stands beside him | He shifts a little; the bag is static | S5 the two of them, he lifts the bag | 3663 | P |
| 40 | 35 | 6 | Kael walks in profile to the right beside the empty cart | A walk scalar moves him; feet slide, no stride | S6 side tracking on his steps | 3757 | P |
| 41 | 36 | 6 | An ice traveller guards a transparent box; a hand on the lid | Box and ice block exist and read; no traveller holds it | S6 the ice box | 3855 | P |
| 42 | 36 | 6 | Whip-pan from the ice box to the lit lantern carried by a fire traveller | The lantern exists and glows; the pan is fast rather than a whip | S6 whip-pan to the lantern | 3855 | P |
| 43 | 37 | 6 | Zoom-out revealing the city walls and tall buildings | Zoom-out works and the city grows | S6 zoom-out to the city | 3955 | R |
| 44 | 38 | 6 | The academy on its hill with three towers | Reads exactly as written | S6 the academy on the hill | 4044 | R |
| 45 | 39 | 7 | Low-angle push-in on the towers, then Kael approaches the gate in steps | Push-in lands; Kael stands, does not approach | S7 low-angle push-in on the towers | 4162 | P |
| 46 | 39 | 7 | A student notices the red shirt and laughs to his friend | The student is placed; the laugh is a head rotation | S7 Kael at the gate | 4162 | P |
| 47 | 40 | 7 | Kael hears it, looks at him, turns to the entrance, grips the stone in his right hand | No look, no turn, no grip | S7 Kael at the gate | 4268 | M |
| 48 | 41 | 7 | The guard steps forward and stops him with an open palm, then asks name and kingdom | The guard is placed; no step, no palm | S7 close on the guard | 4367 | P |
| 49 | 42 | 7 | Kael raises his eyes and answers | No eye lift; no performance | S7 back to Kael | 4486 | M |
| 50 | 43 | 7 | The guard looks down at the stone, then at Kael | The cut to the guard lands; the gaze does not travel | S7 the guard looks at the stone | 4605 | P |
| 51 | 44 | 8 | Kael opens his right palm; the stone rests on it and begins to tremble | The palm never opens; the stone never trembles | S8 macro on the stone | 4749 | M |
| 52 | 44 | 8 | Rack focus from the stone to the guard's eye | The rack focus lands | S8 rack focus to the guard's eye | 4749 | R |
| 53 | 45 | 8 | Long tilt-up from the gate to the balcony; the king watches, no smile, no speech | Tilt-up lands on the king on his ledge, faceless by design | S8 tilt-up to the king | 4882 | R |

**Totals.** 53 stage beats across 45 lines: 12 realised, 25 partly realised, 16 missing. Every one of the 45 lines is present in the film as recorded voice and burned-in Arabic caption; no line is cut, reworded or missing. The gap is entirely in what the picture does under the words.

**Missing beats by scene.** scene 1: 2, scene 2: 6, scene 3: 1, scene 4: 1, scene 5: 3, scene 6: 0, scene 7: 2, scene 8: 1. The two scenes that carry the story's turn, the market and the stone, are the weakest on screen.

**Correction, 18 Dec 12:43.** Three scene 1 rows moved from missing to partly realised after reading the scene code rather than the stills: the father's hammer swing, the mother's needle and cloth, and her look up to Kael on line 5 all exist as timed motion. The stills could not show them and I had marked them from the stills. The frames pass in progress checks every other row.

**Correction, 18 Dec 12:44.** The other side is right about rows 46 to 49 and it was worse than those four rows: 48 of the 53 frames had been typed by hand as approximations instead of computed from measured.ts. Every frame in the table is now the computed mid-line frame, and every one falls inside its own line window. No verdict or description changed.
