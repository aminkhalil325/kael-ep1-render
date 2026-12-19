# Sound cast

Every slot in `src/episode/sound.ts` against a measured file, or marked empty with the reason. Cast by measurement,
not by ear: duration against the slot, clipping, silent head and tail (trimming work), and three spectral numbers that
say what the sound is. Spectral centroid is brightness in Hz; spectral flatness is 0 for tonal and 1 for noise.

Measured 2026-12-19 with `tools/audio_measure.py`. Licences and source pages are in SOUND_LICENCES.md. Nothing is
mounted in a render.

## Beds

| slot | file | length | measurement | verdict |
|---|---|---|---|---|
| `amb/village-morning` | none | | | EMPTY: no birds or water taken yet |
| `amb/market` | `crowd-murmur_13` | 22.7 s | 2298 Hz, flat 0.49, no clip, 0.04 s lead | good: broadband murmur, long enough for a 17 s scene |
| `amb/square` | `crowd-murmur_15` | 30.2 s | 2116 Hz, flat 0.46, 0.70 % clip, rms -8.6 dB | close call: loudest of the three and clipped at the top, needs -6 dB and the clipped peaks trimmed |
| `amb/home` | none | | | EMPTY: no fire taken yet |
| `amb/yard` | `wind_11` | 19.0 s | 790 Hz, flat 0.02, no clip | good: dark and steady, which is the yard |
| `amb/road` | `wind_10` | 42.7 s | 1281 Hz, flat 0.26, no clip | good: open-ground wind, long enough to run under the whole scene |
| `amb/gate` | `crowd-hush_23` | 26.5 s | 1589 Hz, flat 0.34, rms -43 dB | close call: a small-group murmur, very quiet, so it is a hush rather than a hall; needs +8 dB and a stone room added |
| `amb/test` | `wind_12` | 8.0 s | 385 Hz, flat 0.02 | good: almost subsonic, right for wind above the tower, but it loops short |

## Effects

| slot | file | length | measurement | verdict |
|---|---|---|---|---|
| `sfx/bucket-rope` | `rope-creak_02` | 15.0 s | 3166 Hz, flat 0.008 (tonal creak), no clip | good: a real creak, tonal not noisy, which is what a rope under load sounds like |
| `sfx/cloth-fold` | `cloth_16` | 1.7 s | 1345 Hz, flat 0.31 | good |
| `sfx/far-city` | none | | | EMPTY |
| `sfx/caravan-arrive` | `cart-wheels_22` | 11.3 s | 973 Hz, flat 0.10, no clip | good: laden cart on cobbles, dark and heavy |
| `sfx/crowd-part` | `crowd-murmur_14` | 3.1 s | 1896 Hz, flat 0.28 | close call: it is a crowd reaction, not feet shuffling |
| `sfx/coin-drop` | `coin-drop_23` | 1.1 s | 7390 Hz, zcr 0.62, peak -1.9 dB | good: bright transient, exactly the shape asked for |
| `sfx/cloth-bend` | `cloth_17` | 12.1 s | 2361 Hz, flat 0.53 | good: longer than needed, trim to the bend |
| `sfx/seal-crack` | none | | | EMPTY |
| `sfx/paper-map` | `paper_26` | 1.4 s | 5697 Hz, flat 0.93 | good: bright paper, no music in it |
| `sfx/lantern-ignite` | none | | | EMPTY |
| `sfx/official-gesture` | none | | | EMPTY |
| `sfx/tools-handle` | none | | | EMPTY |
| `sfx/tools-on-cloth` | `cloth_17` (excerpt) | 12.1 s | 2361 Hz, flat 0.53 | close call: cloth is right, the metal is missing |
| `sfx/bag-pack` | `cloth_16` (excerpt) | 1.7 s | 1345 Hz, flat 0.31 | close call: cloth only |
| `sfx/stone-grit` | `stone-scrape_06` | 2.4 s | 1160 Hz, flat 0.21 | good: dark and gritty, dry |
| `sfx/stone-grit-2` | `stone-scrape_05` | 1.2 s | 2561 Hz, flat 0.52 | good: same family, closer and drier |
| `sfx/step-stop` | none | | | EMPTY |
| `sfx/bag-lift` | `cloth_17` (excerpt) | 12.1 s | 2361 Hz, flat 0.53 | close call: cloth only |
| `sfx/convoy` | `cart-wheels_21` | 38.8 s | 3188 Hz, flat 0.69, rms -41 dB | close call: right texture, 13 dB too quiet, needs gain before it can sit under a scene |
| `sfx/ice-box` | none | | | EMPTY |
| `sfx/fire-lanterns` | none | | | EMPTY |
| `sfx/city-reveal` | none | | | EMPTY |
| `sfx/student-laugh` | none | | | EMPTY |
| `sfx/stone-grip` | `stone-scrape_04` | 7.8 s | 2309 Hz, flat 0.48 | good: hand and stone, dry |
| `sfx/guard-armour` | none | | | EMPTY |
| `sfx/crowd-hush` | `crowd-hush_23` | 26.5 s | 1589 Hz, flat 0.34 | good once gained: the murmur stopping is what the slot needs, and the file's quiet tail does that |
| `sfx/stone-rumble` | none | | | EMPTY: the rotary hammer is a power tool, not a stone shaking; do not use it |
| `sfx/king-theme-far` | `drone_16` (excerpt) | 240 s | 1018 Hz, flat 0.12, tail 0.78 s | close call: it is music, and this slot wants one low brass note |

The four you said would be noticed are all covered: hammer on stone (`hammer-stone_07`, 15.7 s, 3751 Hz, flat 0.66,
three distinct strikes), bucket rope, caravan wheels and hooves (`cart-wheels_22` and `horse-hooves_19`, 8.3 s, 1666 Hz),
crowd hush.

## The eight themes, two candidates each

Chosen by measurement against what each theme has to do, for Amin to pick by ear. All are Pixabay, no attribution, and
each needs its licence certificate and date kept before it is mounted.

| theme | what it has to be | candidate A | candidate B |
|---|---|---|---|
| village | ney over a soft pulse, 84 bpm, no percussion | `ney_01` Arabic Sufi Ney Background, 239.8 s, 1255 Hz, flat 0.24, no clip | `oud_06` Cinematic Oud - Alhambra, 177.6 s, 1356 Hz, flat 0.29, no clip |
| market | same theme darker, frame drum under it | `frame-drum_12` Atlas, 266.8 s, 1795 Hz, flat 0.36, no lead silence | `arabic_09` Arabic Desert Oud Journey, 142.4 s, 2623 Hz, flat 0.61 |
| square | opens up, strings enter | `cinematic-strings_14` 115.7 s, 1838 Hz, flat 0.41, 0.02 % clip | `cinematic-strings_13` 125.6 s, 1873 Hz, flat 0.39, 0.62 % clip |
| home | oud alone, slow, the quietest scene | `sad-oud_18` Palestinian Soul, 201.5 s, 650 Hz, flat 0.07 | `oud_06` (also the village B) |
| stone / yard | a held low string that does not resolve | `drone_16` 240.0 s, 1018 Hz, flat 0.12 | `sad-oud_17` Sad Duduk, 236.7 s, 770 Hz, flat 0.09 |
| road | walking tempo with a frame drum, forward motion | `frame-drum_10` Drum Circle 01, 479.6 s, 1713 Hz, flat 0.38 | `frame-drum_11` Drum Circle 02, 317.6 s, 1752 Hz, flat 0.40 |
| gate | low drone, the crowd carries the scene | `drone_15` 304.9 s, 1648 Hz, flat 0.33 | `drone_16` (also the stone A) |
| test | one held note, nothing else, ends the episode | `drone_16` tail-trimmed to one note | `sad-oud_18` opening note, trimmed |

Two candidates are the same file in three rows. That is honest rather than tidy: the pool has four drones and four ouds,
not sixteen, and picking the same dark drone for gate and test is defensible because they are the two coldest moments
and they are far apart in the episode.

## What is still missing

Fourteen slots are empty and each needs a search: birds and water, fire, wax seal, lantern, official gesture, tools on a
handle, a step stopping, ice in a crate, fire in glass, the city reveal, a student laugh, guard armour, a stone rumble,
and a far shimmer. None of them are in the pool I have; none of them are the four that matter most.
