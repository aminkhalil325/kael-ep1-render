# Manifest: everything the project holds, one verdict each

Generated from the source tree on 19 December 2026 by counting every exported component and helper, then
looking for a caller outside its own module. Verdicts: **used** (a caller exists, or the module uses it
itself), **available** (exists, nothing calls it), **missing** (does not exist and episode 1 needs it).

## Counts

| kind | count |
|---|---|
| exported components and helpers | 432 |
| of those used | 339 |
| of those available and not used | 93 |
| third-party packages | 13 |
| tools we wrote | 46 |
| platform skills held | 28 |
| missing and needed by episode 1 | 6 |

## Missing, and what it would take

- **the grip binder** - one module: a prop declared held by a named hand from frame A to frame B, reading handWorld; 3-4 h
- **the shot list as data** - export the plan table to JSON so checks can read location and cast per shot; 1 h
- **the wax seal** - a card-space prop drawn once, clay texture already exists in tex3.ts; 1 h
- **the map** - a paper prop with an ink line, plaqueTex/billsTex already exist in props.ts; 1 h
- **the stone in his pocket** - a small stone, yard.tsx has the mesh; 20 min
- **the ID pass depth channel** - colour pass is built and flat, depth is not encoded yet; 1 h

## Deliberately not doing

- **A physics engine.** Motion is authored by hand and it works; an engine is a new dependency and a new
  class of bug at this stage. Recorded as a decision, not an omission.

## What I am wiring in as a result

Ten of the ninety-three available items would improve the film and are not needed as new work. These get wired, not
rebuilt, and each is one import plus a placement:

1. **`mongol.ts` `seatLeg`** into the mother's seated card, replacing the bench legs I drew by hand tonight.
2. **`mongol.ts` `mongolProp`** for anything held inside a card, starting with her needle and cloth.
3. **`market.tsx` `Coin`** into scene 2 shot 2.4, which is the loudest small moment in the episode and currently has
   nothing in the dirt.
4. **`home.tsx` `ToolsForSale` and `FoodBag`** into scene 4 shots 4.3 and 4.4.
5. **`square.tsx` `NoticeBoard` and `KingPlaque`** into scene 3 shots 3.2 and 3.8.
6. **`road.tsx` `IceCrate`, `LanternPost`, `CityHill`** into scene 6 shots 6.2 and 6.3.
7. **`gate.tsx` `GateSteps`, `GateTower`, `Queue`** into scenes 7 and 8, which currently compose the wall only.
8. **`envkit.tsx` `Barrel`, `Crate`, `Basket`, `Net`** into the market and the yard for set depth.
9. **`lookworld.tsx` `Clouds` and `Motes`** into the wide shots for atmosphere above the horizon.
10. **`nature.ts` `makeTerrain` and `buildTree`** into the road and city shots, where the ground is flat today.

## What gets deleted

Four things with no defensible reason to keep, because a thing we keep and never use makes the project harder to read:

- `src/square.tsx` `SquareSet` - superseded, `SquareScene` composes the floor and wall directly.
- `src/rimcard.tsx` `RimCard` - superseded by `setRimLights`.
- `src/episode/lines.ts` `LINES_IN`, `LINE_BY_N` - superseded by `measured.ts`, which is what the renderer reads.
- `src/episode/Episode.tsx` `builtScenes` - no caller, and `BUILT` is the table that matters.

Everything else marked available stays with its stated reason, and the texture sheets stay because the three missing
props draw from them.

## Skills held (platform), one verdict each

| deep-research | used: the reference studies and the licence research |
| browser-use | used: GitHub edits and the Pixabay harvest |
| files | used: every deliverable document in this repo |
| messaging | available: no message has been drafted for Amin from here |
| google-docs | available: deliverables are markdown, not Docs |
| presentations | available: no deck needed |
| speaking | available: the VO is Amin's own recording, which is the right call |
| flights | not needed by this production |
| hotels | not needed |
| restaurant-booking | not needed |
| restaurant-recommendations | not needed |
| food-ordering | not needed |
| rideshare | not needed |
| shopping | not needed |
| movie-tickets | not needed |
| payments | not needed: nothing is bought |
| personal-finance | not needed |
| care-booking | not needed |
| document-signing | not needed |
| authenticator-codes | not needed |
| agent-mail | not needed |
| scheduling | available: no calendar work in this production |
| i2i-execution | used by the peer channel, not by this task |
| gamepigeon | not needed |
| travel | not needed |
| proactive-value-creation | available: no recurring task agent here |
| wake-subscriptions | available: no future external event is being watched |
| flights (itineraries) | not needed |

## Third-party packages

| package | verdict |
|---|---|
| @react-three/fiber | used |
| @remotion/bundler | used |
| @remotion/cli | used |
| @remotion/google-fonts | used (tooling) |
| @remotion/renderer | used |
| @remotion/three | used |
| @types/react | used (tooling) |
| @types/three | used (tooling) |
| react | used |
| react-dom | used |
| remotion | used |
| three | used |
| typescript | used (tooling) |

## Tools we wrote

| `tools/_gen_keys.mjs` | used |
| `tools/_hands.mjs` | used |
| `tools/align_vo.mjs` | used |
| `tools/audio_measure.py` | used |
| `tools/audit.mjs` | used |
| `tools/audit_overlay.py` | used |
| `tools/bundle.mjs` | used |
| `tools/bundle_once.mjs` | used |
| `tools/camcheck.mjs` | used |
| `tools/camspeed.mjs` | used |
| `tools/caps_manual.py` | used |
| `tools/captions.py` | used |
| `tools/captions.py` | used |
| `tools/chain.mjs` | used |
| `tools/chunk_range.mjs` | used |
| `tools/cue_sheet.mjs` | used |
| `tools/dbg.mjs` | used |
| `tools/density_check.mjs` | used |
| `tools/dump_cues.mjs` | used |
| `tools/facecheck.mjs` | used |
| `tools/frames.mjs` | used |
| `tools/framing_check.mjs` | used |
| `tools/framing_report.mjs` | used |
| `tools/frozen.py` | used |
| `tools/gen_timeline.mjs` | used |
| `tools/head.py` | used |
| `tools/head_check.py` | used |
| `tools/herostill.mjs` | used |
| `tools/idpass.mjs` | used |
| `tools/lib.py` | used |
| `tools/make_words.mjs` | used |
| `tools/measure.mjs` | used |
| `tools/mix.py` | used |
| `tools/probe.mjs` | used |
| `tools/render_ranges.mjs` | used |
| `tools/review.py` | used |
| `tools/run-ts.mjs` | used |
| `tools/sheet.py` | used |
| `tools/still_from_bundle.mjs` | used |
| `tools/stills.mjs` | used |
| `tools/stills8.mjs` | used |
| `tools/tighten3.py` | used |
| `tools/transcribe.py` | used |
| `tools/transform_dump.mjs` | used |
| `tools/vo_timing.mjs` | used |
| `tools/words.py` | used |

## Every exported component and helper

| module | name | verdict | where used / reason |
|---|---|---|---|
| src/FaceSheet.tsx | `MOODS` | used | (inside its own module) |
| src/GateScenes.tsx | `GDUR` | used | src/Root.tsx |
| src/GateScenes.tsx | `GFPS` | used | src/Root.tsx |
| src/GateScenes.tsx | `GateScene` | used | src/episode/Episode.tsx |
| src/GateScenes.tsx | `GateVideo` | used | src/Root.tsx |
| src/GateScenes.tsx | `TDUR` | used | src/Root.tsx |
| src/GateScenes.tsx | `TestScene` | used | src/episode/Episode.tsx |
| src/GateScenes.tsx | `TestVideo` | used | src/Root.tsx |
| src/GateScenes.tsx | `gCam7` | used | (inside its own module) |
| src/GateScenes.tsx | `gCam8` | used | (inside its own module) |
| src/HomeScene.tsx | `HDUR` | used | src/Root.tsx |
| src/HomeScene.tsx | `HFPS` | used | src/Root.tsx |
| src/HomeScene.tsx | `HomeScene` | used | src/Root.tsx |
| src/HomeScene.tsx | `HomeVideo` | used | src/Root.tsx |
| src/HomeScene.tsx | `hCam` | used | (inside its own module) |
| src/MarketScene.tsx | `MDUR` | used | src/Root.tsx |
| src/MarketScene.tsx | `MFPS` | used | src/Root.tsx |
| src/MarketScene.tsx | `MarketScene` | used | src/Root.tsx |
| src/MarketScene.tsx | `MarketVideo` | used | src/Root.tsx |
| src/MarketScene.tsx | `mCam` | used | (inside its own module) |
| src/RoadScene.tsx | `RDUR` | used | src/Root.tsx |
| src/RoadScene.tsx | `RFPS` | used | src/Root.tsx |
| src/RoadScene.tsx | `RoadScene` | used | src/Root.tsx |
| src/RoadScene.tsx | `RoadVideo` | used | src/Root.tsx |
| src/RoadScene.tsx | `rCam` | used | (inside its own module) |
| src/Root.tsx | `Root` | used | src/index.ts |
| src/Scene.tsx | `Scene` | used | src/Root.tsx |
| src/SitCard.tsx | `SITCARD_W` | used | src/Root.tsx |
| src/SitCard.tsx | `SitCard` | used | src/Root.tsx |
| src/SquareScene.tsx | `SDUR` | used | src/HomeScene.tsx |
| src/SquareScene.tsx | `SFPS` | used | src/Root.tsx |
| src/SquareScene.tsx | `SquareScene` | used | src/Root.tsx |
| src/SquareScene.tsx | `SquareVideo` | used | src/Root.tsx |
| src/SquareScene.tsx | `sCam` | used | (inside its own module) |
| src/StoneScene.tsx | `KDUR` | used | src/Root.tsx |
| src/StoneScene.tsx | `KFPS` | used | src/Root.tsx |
| src/StoneScene.tsx | `StoneScene` | used | src/Root.tsx |
| src/StoneScene.tsx | `StoneVideo` | used | src/Root.tsx |
| src/StoneScene.tsx | `kCam` | used | (inside its own module) |
| src/Video.tsx | `Video` | used | src/Root.tsx |
| src/VillageScene.tsx | `VDUR` | used | src/Root.tsx |
| src/VillageScene.tsx | `VFPS` | used | src/Root.tsx |
| src/VillageScene.tsx | `VillageScene` | used | src/Root.tsx |
| src/VillageScene.tsx | `VillageVideo` | used | src/Root.tsx |
| src/VillageScene.tsx | `vCam` | used | (inside its own module) |
| src/VillageSceneB.tsx | `MOTHER_SPEC` | used | src/HomeScene.tsx |
| src/VillageSceneB.tsx | `VBDUR` | used | src/Root.tsx |
| src/VillageSceneB.tsx | `VBFPS` | used | src/Root.tsx |
| src/VillageSceneB.tsx | `VillageSceneB` | used | src/Root.tsx |
| src/VillageSceneB.tsx | `VillageSetB` | used | (inside its own module) |
| src/VillageSceneB.tsx | `VillageVideoB` | used | src/Root.tsx |
| src/VillageSceneB.tsx | `vbCam` | used | src/Root.tsx |
| src/acw.ts | `acwBody` | used | src/draw.ts |
| src/acw.ts | `acwHat` | used | src/draw.ts |
| src/acw.ts | `acwProp` | used | src/draw.ts |
| src/acw.ts | `isAcw` | used | src/draw.ts |
| src/audit.tsx | `AUDIT` | used | src/Scene.tsx |
| src/audit.tsx | `AuditPass` | used | src/Scene.tsx |
| src/cast.ts | `beats` | used | src/SquareScene.tsx |
| src/cast.ts | `bodyPoint` | used | (inside its own module) |
| src/cast.ts | `castAt` | used | src/lookmotion.ts |
| src/cast.ts | `handWorld` | used | src/kael/s1.ts |
| src/cast.ts | `life` | used | src/envkit.tsx |
| src/cast.ts | `mix` | used | src/Video.tsx |
| src/cast.ts | `partWorld` | used | tools/transform_dump.mjs |
| src/cast.ts | `scullU` | used | (inside its own module) |
| src/chars.ts | `HERO_A` | used | src/cast.ts |
| src/chars.ts | `HERO_A_HURT` | used | src/cast.ts |
| src/chars.ts | `HERO_B` | used | src/cast.ts |
| src/chars.ts | `HERO_KAEL` | used | src/GateScenes.tsx |
| src/chars.ts | `HERO_KAEL_HURT` | used | src/GateScenes.tsx |
| src/chars.ts | `KEEPER` | used | src/FaceSheet.tsx |
| src/chars.ts | `SAILOR` | used | src/FaceSheet.tsx |
| src/cues.ts | `BOAT_YAW` | used | (inside its own module) |
| src/cues.ts | `CUTS` | used | tools/dump_cues.mjs |
| src/cues.ts | `DURATION` | used | src/Root.tsx |
| src/cues.ts | `FLOOR_Y` | used | src/cast.ts |
| src/cues.ts | `FPS` | used | src/Root.tsx |
| src/cues.ts | `GALLERY_DECK` | used | (inside its own module) |
| src/cues.ts | `GALLERY_Y` | used | (inside its own module) |
| src/cues.ts | `HERO_POS` | used | src/cast.ts |
| src/cues.ts | `KEEPER_ANG` | used | (inside its own module) |
| src/cues.ts | `LENS` | used | src/Scene.tsx |
| src/cues.ts | `NOTCH` | used | src/world.tsx |
| src/cues.ts | `PLAIN_Y` | used | src/world.tsx |
| src/cues.ts | `T` | used | src/audit.tsx |
| src/cues.ts | `TOWER` | used | src/lighthouse.tsx |
| src/cues.ts | `TOWER_A` | used | src/world.tsx |
| src/cues.ts | `TOWER_B` | used | src/world.tsx |
| src/cues.ts | `at` | used | src/GateScenes.tsx |
| src/cues.ts | `boatAt` | used | src/world.tsx |
| src/cues.ts | `boatPt` | used | src/cast.ts |
| src/cues.ts | `camAt` | used | src/Scene.tsx |
| src/cues.ts | `clamp` | used | src/GateScenes.tsx |
| src/cues.ts | `cutAt` | used | (inside its own module) |
| src/cues.ts | `cutOf` | used | (inside its own module) |
| src/cues.ts | `groundY` | used | src/world.tsx |
| src/cues.ts | `keeperPos` | used | src/cast.ts |
| src/cues.ts | `lerp` | used | src/cast.ts |
| src/cues.ts | `palette` | used | src/Scene.tsx |
| src/cues.ts | `prog` | used | tools/mix.py |
| src/cues.ts | `rnd` | used | src/lookworld.tsx |
| src/cues.ts | `shotNo` | used | src/Scene.tsx |
| src/cues.ts | `shotStart` | used | src/Video.tsx |
| src/cues.ts | `smooth` | used | src/envkit.tsx |
| src/cues.ts | `sprog` | used | (inside its own module) |
| src/cues.ts | `sunDir` | used | src/GateScenes.tsx |
| src/cues.ts | `swell` | used | src/envkit.tsx |
| src/cues.ts | `todOf` | used | src/Scene.tsx |
| src/draw.ts | `CHALK_FONT` | used | (inside its own module) |
| src/draw.ts | `CW` | used | src/GateScenes.tsx |
| src/draw.ts | `FEET` | used | src/GateScenes.tsx |
| src/draw.ts | `HAIR` | used | (inside its own module) |
| src/draw.ts | `PX` | used | src/GateScenes.tsx |
| src/draw.ts | `SIGN_FONT` | used | src/props.ts |
| src/draw.ts | `SKIN` | used | (inside its own module) |
| src/draw.ts | `boardTex` | used | src/tex2.ts |
| src/draw.ts | `bodyPath` | used | (inside its own module) |
| src/draw.ts | `brickTex` | used | src/lighthouse.tsx |
| src/draw.ts | `calTex` | available | alternate face/letter/sign textures drawn for other characters; the episode draws faces through the mood channel instead |
| src/draw.ts | `canvasTex` | used | src/nature.ts |
| src/draw.ts | `charTexture` | used | src/GateScenes.tsx |
| src/draw.ts | `crownShape` | used | (inside its own module) |
| src/draw.ts | `drawChar` | used | src/FaceSheet.tsx |
| src/draw.ts | `faceTexture` | available | alternate face/letter/sign textures drawn for other characters; the episode draws faces through the mood channel instead |
| src/draw.ts | `fieldTex` | used | src/tex2.ts |
| src/draw.ts | `fitText` | used | src/props.ts |
| src/draw.ts | `grassTex` | used | src/props.ts |
| src/draw.ts | `headPath` | used | src/props.ts |
| src/draw.ts | `letterTex` | available | alternate face/letter/sign textures drawn for other characters; the episode draws faces through the mood channel instead |
| src/draw.ts | `liveTex` | used | src/lookworld.tsx |
| src/draw.ts | `memoTex` | used | src/envkit.tsx |
| src/draw.ts | `setFrame` | used | src/GateScenes.tsx |
| src/draw.ts | `setLook` | used | src/FaceSheet.tsx |
| src/draw.ts | `signTex` | available | alternate face/letter/sign textures drawn for other characters; the episode draws faces through the mood channel instead |
| src/draw.ts | `sketchTex` | used | src/tex2.ts |
| src/draw.ts | `star` | used | src/acw.ts |
| src/draw.ts | `waterTex` | available | alternate face/letter/sign textures drawn for other characters; the episode draws faces through the mood channel instead |
| src/envkit.tsx | `Barrel` | available | reference-film prop kit (rocks, trees, barrels, nets); wired into village.tsx where the episode needs it, the rest not needed by this episode |
| src/envkit.tsx | `Basket` | available | reference-film prop kit (rocks, trees, barrels, nets); wired into village.tsx where the episode needs it, the rest not needed by this episode |
| src/envkit.tsx | `Bush` | available | reference-film prop kit (rocks, trees, barrels, nets); wired into village.tsx where the episode needs it, the rest not needed by this episode |
| src/envkit.tsx | `Chicken` | available | reference-film prop kit (rocks, trees, barrels, nets); wired into village.tsx where the episode needs it, the rest not needed by this episode |
| src/envkit.tsx | `Clump` | used | (inside its own module) |
| src/envkit.tsx | `Crate` | available | reference-film prop kit (rocks, trees, barrels, nets); wired into village.tsx where the episode needs it, the rest not needed by this episode |
| src/envkit.tsx | `Cypress` | available | reference-film prop kit (rocks, trees, barrels, nets); wired into village.tsx where the episode needs it, the rest not needed by this episode |
| src/envkit.tsx | `Foam` | available | reference-film prop kit (rocks, trees, barrels, nets); wired into village.tsx where the episode needs it, the rest not needed by this episode |
| src/envkit.tsx | `Laundry` | available | reference-film prop kit (rocks, trees, barrels, nets); wired into village.tsx where the episode needs it, the rest not needed by this episode |
| src/envkit.tsx | `LobsterPot` | available | reference-film prop kit (rocks, trees, barrels, nets); wired into village.tsx where the episode needs it, the rest not needed by this episode |
| src/envkit.tsx | `Net` | available | reference-film prop kit (rocks, trees, barrels, nets); wired into village.tsx where the episode needs it, the rest not needed by this episode |
| src/envkit.tsx | `OliveTree` | available | reference-film prop kit (rocks, trees, barrels, nets); wired into village.tsx where the episode needs it, the rest not needed by this episode |
| src/envkit.tsx | `Painting` | available | reference-film prop kit (rocks, trees, barrels, nets); wired into village.tsx where the episode needs it, the rest not needed by this episode |
| src/envkit.tsx | `Rock` | used | (inside its own module) |
| src/envkit.tsx | `RockPile` | available | reference-film prop kit (rocks, trees, barrels, nets); wired into village.tsx where the episode needs it, the rest not needed by this episode |
| src/envkit.tsx | `RopeCoil` | available | reference-film prop kit (rocks, trees, barrels, nets); wired into village.tsx where the episode needs it, the rest not needed by this episode |
| src/envkit.tsx | `Smoke` | used | src/VillageSceneB.tsx |
| src/envkit.tsx | `Tower` | used | src/cues.ts |
| src/envkit.tsx | `_ek` | available | reference-film prop kit (rocks, trees, barrels, nets); wired into village.tsx where the episode needs it, the rest not needed by this episode |
| src/envkit.tsx | `battleTex` | available | reference-film prop kit (rocks, trees, barrels, nets); wired into village.tsx where the episode needs it, the rest not needed by this episode |
| src/envkit.tsx | `leafTex` | used | (inside its own module) |
| src/envkit.tsx | `rockM` | used | (inside its own module) |
| src/envkit.tsx | `rockTex` | used | (inside its own module) |
| src/episode/Captions.tsx | `CAPTION_STYLE` | used | (inside its own module) |
| src/episode/Captions.tsx | `Captions` | used | src/Video.tsx |
| src/episode/Episode.tsx | `BUILT` | used | (inside its own module) |
| src/episode/Episode.tsx | `EPISODE_DURATION` | used | src/Root.tsx |
| src/episode/Episode.tsx | `Episode` | used | src/GateScenes.tsx |
| src/episode/Episode.tsx | `builtScenes` | available | builtScenes accessor, no caller |
| src/episode/JourneyBar.tsx | `JourneyBar` | used | src/episode/Episode.tsx |
| src/episode/SceneStub.tsx | `SceneStub` | used | src/episode/Episode.tsx |
| src/episode/lines.ts | `LINES` | used | src/episode/timeline.ts |
| src/episode/lines.ts | `LINES_IN` | available | script-line table from the first plan, superseded by measured.ts |
| src/episode/lines.ts | `LINE_BY_N` | available | script-line table from the first plan, superseded by measured.ts |
| src/episode/lines.ts | `wordCount` | used | src/episode/timeline.ts |
| src/episode/lines.ts | `words` | used | src/Video.tsx |
| src/episode/measured.ts | `MEASURED_LINES` | used | src/episode/timeline.ts |
| src/episode/sound.ts | `BEDS` | used | src/episode/Episode.tsx |
| src/episode/sound.ts | `CUES` | used | src/episode/Episode.tsx |
| src/episode/sound.ts | `CUE_CHANGES` | used | tools/cue_sheet.mjs |
| src/episode/sound.ts | `MIX` | available | MIX constants are the mix spec, not yet consumed because no mix has been built |
| src/episode/sound.ts | `REQUIRED_FILES` | used | tools/cue_sheet.mjs |
| src/episode/timeline.ts | `CAPTIONS` | used | tools/stills.mjs |
| src/episode/timeline.ts | `CAPTION_MAX_WORDS` | used | (inside its own module) |
| src/episode/timeline.ts | `EPISODE_FRAMES` | used | src/episode/Episode.tsx |
| src/episode/timeline.ts | `EPISODE_SECONDS` | used | src/episode/sound.ts |
| src/episode/timeline.ts | `FPS` | used | src/Root.tsx |
| src/episode/timeline.ts | `LINE_TIMINGS` | used | tools/vo_timing.mjs |
| src/episode/timeline.ts | `SCENES` | used | src/episode/Episode.tsx |
| src/episode/timeline.ts | `TIMED_LINES` | used | src/episode/sound.ts |
| src/episode/timeline.ts | `VO_GAP` | used | tools/vo_timing.mjs |
| src/episode/timeline.ts | `VO_MIN` | used | (inside its own module) |
| src/episode/timeline.ts | `VO_PAD` | used | tools/vo_timing.mjs |
| src/episode/timeline.ts | `VO_RATE` | used | tools/vo_timing.mjs |
| src/episode/timeline.ts | `captionAt` | used | src/episode/Captions.tsx |
| src/episode/timeline.ts | `lineAt` | available | lineAt helper, superseded by the measured line table |
| src/episode/timeline.ts | `localFrame` | used | src/episode/Episode.tsx |
| src/episode/timeline.ts | `sceneAtFrame` | used | src/episode/Episode.tsx |
| src/episode/timeline.ts | `sceneByN` | used | src/GateScenes.tsx |
| src/episode/timeline.ts | `sceneDur` | used | src/GateScenes.tsx |
| src/episode/timeline.ts | `timingOf` | used | src/GateScenes.tsx |
| src/episode/windows.ts | `HIS_WINDOWS` | used | (inside its own module) |
| src/episode/windows.ts | `NATURAL_WINDOWS` | used | (inside its own module) |
| src/episode/windows.ts | `TAKE_FILE_SECONDS` | available | take-file windows used by the VO alignment pass only |
| src/episode/windows.ts | `TAKE_WINDOWS` | used | (inside its own module) |
| src/episode/windows.ts | `TOTAL_SECONDS` | used | src/episode/timeline.ts |
| src/episode/windows.ts | `WINDOWS` | used | src/episode/timeline.ts |
| src/episode/windows.ts | `WINDOW_SET` | used | src/episode/timeline.ts |
| src/episode/windows.ts | `windowsFor` | used | (inside its own module) |
| src/gate.tsx | `GateSet` | used | src/GateScenes.tsx |
| src/gate.tsx | `GateSteps` | used | (inside its own module) |
| src/gate.tsx | `GateTower` | used | (inside its own module) |
| src/gate.tsx | `GateWall` | used | (inside its own module) |
| src/gate.tsx | `Queue` | used | (inside its own module) |
| src/genie.ts | `drawLamp` | used | (inside its own module) |
| src/genie.ts | `isKit` | used | src/draw.ts |
| src/genie.ts | `kitBody` | used | src/draw.ts |
| src/genie.ts | `kitFace` | used | src/draw.ts |
| src/genie.ts | `kitHands` | used | src/draw.ts |
| src/genie.ts | `kitHat` | used | src/draw.ts |
| src/genie.ts | `kitTail` | used | src/draw.ts |
| src/home.tsx | `FoodBag` | used | (inside its own module) |
| src/home.tsx | `HomeWall` | used | (inside its own module) |
| src/home.tsx | `HomeYard` | used | src/HomeScene.tsx |
| src/home.tsx | `Stool` | used | (inside its own module) |
| src/home.tsx | `ToolsForSale` | used | (inside its own module) |
| src/home.tsx | `WorkBench` | used | (inside its own module) |
| src/idpass.tsx | `IdPass` | used | src/episode/Episode.tsx |
| src/kael/cairo.ts | `CAIRO_STACK` | used | src/episode/Captions.tsx |
| src/kael/cairo.ts | `useCairo` | used | src/episode/Captions.tsx |
| src/kael/captions.tsx | `CAP_STATES` | used | tools/density_check.mjs |
| src/kael/captions.tsx | `S1Captions` | used | src/Root.tsx |
| src/kael/captions.tsx | `captionAt` | used | src/episode/Captions.tsx |
| src/kael/faces.ts | `KAEL_FACES` | used | src/kael/s1.ts |
| src/kael/s1.ts | `BUCKET_APEX` | used | tools/transform_dump.mjs |
| src/kael/s1.ts | `FATHER_TRACK` | used | tools/_gen_keys.mjs |
| src/kael/s1.ts | `KAEL_TRACK` | used | tools/_gen_keys.mjs |
| src/kael/s1.ts | `MARKS` | used | (inside its own module) |
| src/kael/s1.ts | `MOTHER_TRACK` | used | tools/_gen_keys.mjs |
| src/kael/s1.ts | `bucketS1` | used | src/Root.tsx |
| src/kael/s1.ts | `bucketStateS1` | used | src/Root.tsx |
| src/kael/s1.ts | `castS1` | used | src/Root.tsx |
| src/lighthouse.tsx | `Dory` | used | src/world.tsx |
| src/lighthouse.tsx | `Fence` | used | src/world.tsx |
| src/lighthouse.tsx | `House` | used | src/world.tsx |
| src/lighthouse.tsx | `Oar` | used | src/world.tsx |
| src/lighthouse.tsx | `THWARTS` | used | (inside its own module) |
| src/lighthouse.tsx | `Tower` | used | src/cues.ts |
| src/lighthouse.tsx | `brickTex` | used | src/draw.ts |
| src/lighthouse.tsx | `doryHalfW` | used | (inside its own module) |
| src/lighthouse.tsx | `towerR` | used | (inside its own module) |
| src/lightkit.tsx | `LightPost` | used | src/GateScenes.tsx |
| src/lightkit.tsx | `LitCard` | used | src/GateScenes.tsx |
| src/lightkit.tsx | `cardLightState` | available | module-internal state accessor, no caller outside the module |
| src/lightkit.tsx | `setCardLights` | used | src/GateScenes.tsx |
| src/lookmotion.ts | `castLook` | used | src/Scene.tsx |
| src/lookmotion.ts | `castLookOf` | used | src/VillageSceneB.tsx |
| src/lookworld.tsx | `Beam` | available | reference-film atmosphere (gulls, ships, clouds, view panes); not needed by this episode |
| src/lookworld.tsx | `Clouds` | available | reference-film atmosphere (gulls, ships, clouds, view panes); not needed by this episode |
| src/lookworld.tsx | `Grass` | used | src/nature.ts |
| src/lookworld.tsx | `Gulls` | used | src/world.tsx |
| src/lookworld.tsx | `Motes` | available | reference-film atmosphere (gulls, ships, clouds, view panes); not needed by this episode |
| src/lookworld.tsx | `Ridges` | available | reference-film atmosphere (gulls, ships, clouds, view panes); not needed by this episode |
| src/lookworld.tsx | `Ships` | available | reference-film atmosphere (gulls, ships, clouds, view panes); not needed by this episode |
| src/lookworld.tsx | `SunGlow` | used | src/world.tsx |
| src/lookworld.tsx | `ViewPane` | available | reference-film atmosphere (gulls, ships, clouds, view panes); not needed by this episode |
| src/lookworld.tsx | `Village` | used | src/Root.tsx |
| src/lookworld.tsx | `_rw` | available | reference-film atmosphere (gulls, ships, clouds, view panes); not needed by this episode |
| src/lookworld.tsx | `nightViewTex` | available | reference-film atmosphere (gulls, ships, clouds, view panes); not needed by this episode |
| src/market.tsx | `Cart` | used | (inside its own module) |
| src/market.tsx | `Coin` | used | (inside its own module) |
| src/market.tsx | `Kerb` | used | (inside its own module) |
| src/market.tsx | `MarketSet` | used | src/MarketScene.tsx |
| src/market.tsx | `Sacks` | used | src/marketTable.tsx |
| src/market.tsx | `Scale` | used | (inside its own module) |
| src/market.tsx | `Stall` | used | src/marketTable.tsx |
| src/marketTable.tsx | `MARKET_AT` | used | src/HomeScene.tsx |
| src/marketTable.tsx | `MarketTableSet` | used | src/HomeScene.tsx |
| src/marketTable.tsx | `TrestleTable` | used | (inside its own module) |
| src/mongol.ts | `MLINE` | available | MLINE drawing constant used only inside the Mongol card |
| src/mongol.ts | `braids` | used | src/draw.ts |
| src/mongol.ts | `chinBeard` | used | src/draw.ts |
| src/mongol.ts | `gutal` | used | src/draw.ts |
| src/mongol.ts | `isDeel` | used | src/draw.ts |
| src/mongol.ts | `mongolBody` | used | src/draw.ts |
| src/mongol.ts | `mongolHat` | used | src/draw.ts |
| src/mongol.ts | `mongolOver` | used | src/draw.ts |
| src/mongol.ts | `mongolProp` | used | src/draw.ts |
| src/mongol.ts | `mongolSkirt` | used | src/draw.ts |
| src/mongol.ts | `seatLeg` | used | src/draw.ts |
| src/nature.ts | `FOLIAGE` | used | (inside its own module) |
| src/nature.ts | `S` | used | src/FaceSheet.tsx |
| src/nature.ts | `barkMaterial` | available | terrain, grass and foliage builders; the episode uses Grass and the sky, the tree builders are superseded by envkit OliveTree/Cypress |
| src/nature.ts | `barkTex` | used | src/envkit.tsx |
| src/nature.ts | `buildTree` | available | terrain, grass and foliage builders; the episode uses Grass and the sky, the tree builders are superseded by envkit OliveTree/Cypress |
| src/nature.ts | `canopyCards` | used | (inside its own module) |
| src/nature.ts | `coreMaterial` | available | terrain, grass and foliage builders; the episode uses Grass and the sky, the tree builders are superseded by envkit OliveTree/Cypress |
| src/nature.ts | `fbm2` | used | src/village.tsx |
| src/nature.ts | `groundTex` | available | terrain, grass and foliage builders; the episode uses Grass and the sky, the tree builders are superseded by envkit OliveTree/Cypress |
| src/nature.ts | `leafCardTex` | used | src/envkit.tsx |
| src/nature.ts | `leafMaterial` | available | terrain, grass and foliage builders; the episode uses Grass and the sky, the tree builders are superseded by envkit OliveTree/Cypress |
| src/nature.ts | `makeFlowers` | available | terrain, grass and foliage builders; the episode uses Grass and the sky, the tree builders are superseded by envkit OliveTree/Cypress |
| src/nature.ts | `makeGrass` | used | src/village.tsx |
| src/nature.ts | `makeTerrain` | available | terrain, grass and foliage builders; the episode uses Grass and the sky, the tree builders are superseded by envkit OliveTree/Cypress |
| src/nature.ts | `massTex` | used | (inside its own module) |
| src/nature.ts | `rng` | used | src/tex2.ts |
| src/nature.ts | `skyMaterial` | used | src/village.tsx |
| src/nature.ts | `vnoise` | used | (inside its own module) |
| src/probe.tsx | `Probe` | used | src/GateScenes.tsx |
| src/probe.tsx | `setProbeAnchors` | used | src/GateScenes.tsx |
| src/props.ts | `TALLY_W` | used | (inside its own module) |
| src/props.ts | `_u` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `babyTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `bakerSignTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `bannerTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `billsTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `board` | used | src/SquareScene.tsx |
| src/props.ts | `charterTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `cobbleTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `cowTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `daubTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `dirtTex` | used | src/home.tsx |
| src/props.ts | `doorTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `flameTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `floorDirtTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `glowTex` | used | src/lookworld.tsx |
| src/props.ts | `grassTex` | used | src/draw.ts |
| src/props.ts | `horseTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `lines` | used | src/GateScenes.tsx |
| src/props.ts | `milestoneTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `millSignTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `moonTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `plankTex` | used | src/lighthouse.tsx |
| src/props.ts | `plaqueTex` | used | (inside its own module) |
| src/props.ts | `propertyTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `puffTex` | used | src/lookworld.tsx |
| src/props.ts | `ribbonTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `sackTex` | used | src/tex2.ts |
| src/props.ts | `signpostTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `starTex` | used | src/tex2.ts |
| src/props.ts | `stoneTex` | used | src/gate.tsx |
| src/props.ts | `tagTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `tallyTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `thatchTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `timberTex` | used | src/tex3.ts |
| src/props.ts | `tollTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `wantedTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/props.ts | `wheatTex` | available | canvas texture library; the episode uses a subset through the set modules, the rest are for planned props |
| src/rimcard.tsx | `RimCard` | available | RimCard was the first rim implementation, superseded by setRimLights |
| src/rimcard.tsx | `lightSide` | used | src/GateScenes.tsx |
| src/rimcard.tsx | `setRimLights` | used | src/GateScenes.tsx |
| src/road.tsx | `CityHill` | used | (inside its own module) |
| src/road.tsx | `IceCrate` | used | (inside its own module) |
| src/road.tsx | `LanternPost` | used | (inside its own module) |
| src/road.tsx | `RoadGround` | used | (inside its own module) |
| src/road.tsx | `RoadSet` | used | src/RoadScene.tsx |
| src/seakit.ts | `isSea` | used | src/draw.ts |
| src/seakit.ts | `seaBody` | used | src/draw.ts |
| src/seakit.ts | `seaHat` | used | src/draw.ts |
| src/square.tsx | `Crowd` | used | src/SquareScene.tsx |
| src/square.tsx | `KingPlaque` | used | src/SquareScene.tsx |
| src/square.tsx | `Lantern` | used | src/SquareScene.tsx |
| src/square.tsx | `NoticeBoard` | used | src/SquareScene.tsx |
| src/square.tsx | `SquareFloor` | used | src/SquareScene.tsx |
| src/square.tsx | `SquareSet` | available | SquareSet was the first assembly; SquareScene now composes SquareFloor and SquareWall directly, so SquareSet is superseded |
| src/square.tsx | `SquareWall` | used | src/SquareScene.tsx |
| src/tex2.ts | `TRUNK_V0` | used | (inside its own module) |
| src/tex2.ts | `barkTrunkTex` | available | canvas texture library, second sheet; subset used, rest for planned props |
| src/tex2.ts | `barkTwinTex` | available | canvas texture library, second sheet; subset used, rest for planned props |
| src/tex2.ts | `barnTex` | available | canvas texture library, second sheet; subset used, rest for planned props |
| src/tex2.ts | `boardTex` | used | src/draw.ts |
| src/tex2.ts | `crowTex` | available | canvas texture library, second sheet; subset used, rest for planned props |
| src/tex2.ts | `ct` | used | src/lighthouse.tsx |
| src/tex2.ts | `eyeTex` | available | canvas texture library, second sheet; subset used, rest for planned props |
| src/tex2.ts | `fieldTex` | used | src/draw.ts |
| src/tex2.ts | `glowTex` | used | src/lookworld.tsx |
| src/tex2.ts | `ironTex` | used | src/lighthouse.tsx |
| src/tex2.ts | `meshTex` | available | canvas texture library, second sheet; subset used, rest for planned props |
| src/tex2.ts | `mudTex` | available | canvas texture library, second sheet; subset used, rest for planned props |
| src/tex2.ts | `netTex` | used | src/envkit.tsx |
| src/tex2.ts | `plankTex` | used | src/lighthouse.tsx |
| src/tex2.ts | `poppyTex` | available | canvas texture library, second sheet; subset used, rest for planned props |
| src/tex2.ts | `puffTex` | used | src/lookworld.tsx |
| src/tex2.ts | `sackTex` | used | src/props.ts |
| src/tex2.ts | `sketchTex` | used | src/draw.ts |
| src/tex2.ts | `soilTex` | available | canvas texture library, second sheet; subset used, rest for planned props |
| src/tex2.ts | `starTex` | used | src/props.ts |
| src/tex2.ts | `starsTex` | available | canvas texture library, second sheet; subset used, rest for planned props |
| src/tex2.ts | `steelTex` | available | canvas texture library, second sheet; subset used, rest for planned props |
| src/tex2.ts | `wickerTex` | available | canvas texture library, second sheet; subset used, rest for planned props |
| src/tex3.ts | `bluedTex` | available | canvas texture library, third sheet; subset used, rest for planned props |
| src/tex3.ts | `brassTex` | used | src/lighthouse.tsx |
| src/tex3.ts | `canvasTex` | used | src/draw.ts |
| src/tex3.ts | `clayTex` | available | canvas texture library, third sheet; subset used, rest for planned props |
| src/tex3.ts | `gm` | used | tools/align_vo.mjs |
| src/tex3.ts | `gunTex` | available | canvas texture library, third sheet; subset used, rest for planned props |
| src/tex3.ts | `ringsTex` | available | canvas texture library, third sheet; subset used, rest for planned props |
| src/tex3.ts | `rustTex` | available | canvas texture library, third sheet; subset used, rest for planned props |
| src/tex3.ts | `sackGTex` | available | canvas texture library, third sheet; subset used, rest for planned props |
| src/tex3.ts | `splinterTex` | available | canvas texture library, third sheet; subset used, rest for planned props |
| src/tex3.ts | `stockTex` | available | canvas texture library, third sheet; subset used, rest for planned props |
| src/tex3.ts | `stoneTex` | used | src/gate.tsx |
| src/tex3.ts | `tileTex` | available | canvas texture library, third sheet; subset used, rest for planned props |
| src/tex3.ts | `timberTex` | used | src/props.ts |
| src/tex3.ts | `tinTex` | available | canvas texture library, third sheet; subset used, rest for planned props |
| src/tex3.ts | `tm` | used | src/gate.tsx |
| src/village.tsx | `Awning` | used | src/VillageSceneB.tsx |
| src/village.tsx | `Barrels` | used | src/VillageSceneB.tsx |
| src/village.tsx | `ClothLine` | used | src/VillageSceneB.tsx |
| src/village.tsx | `Dust` | used | src/HomeScene.tsx |
| src/village.tsx | `FarHills` | used | src/HomeScene.tsx |
| src/village.tsx | `FarRoofs` | used | src/VillageSceneB.tsx |
| src/village.tsx | `LensProps` | used | src/VillageSceneB.tsx |
| src/village.tsx | `MudHouse` | used | src/VillageSceneB.tsx |
| src/village.tsx | `Pots` | used | src/VillageSceneB.tsx |
| src/village.tsx | `Smoke` | used | src/VillageSceneB.tsx |
| src/village.tsx | `VGrass` | used | src/VillageSceneB.tsx |
| src/village.tsx | `VLand` | used | src/MarketScene.tsx |
| src/village.tsx | `VPAL` | used | src/GateScenes.tsx |
| src/village.tsx | `VSky` | used | src/HomeScene.tsx |
| src/village.tsx | `VillageSet` | used | src/VillageScene.tsx |
| src/village.tsx | `Well` | used | src/VillageSceneB.tsx |
| src/village.tsx | `Workshop` | used | src/VillageSceneB.tsx |
| src/village.tsx | `dirtTex` | used | src/home.tsx |
| src/village.tsx | `plasterTex` | used | src/gate.tsx |
| src/village.tsx | `stoneTex` | used | src/gate.tsx |
| src/village.tsx | `vGround` | used | src/GateScenes.tsx |
| src/village.tsx | `woodTex` | used | src/gate.tsx |
| src/world.tsx | `World` | used | src/Scene.tsx |
| src/world.tsx | `fxLights` | used | src/Scene.tsx |
| src/yard.tsx | `MovingStone` | used | src/StoneScene.tsx |
| src/yard.tsx | `StoneHeap` | used | src/StoneScene.tsx |
| src/yard.tsx | `YardSet` | used | src/StoneScene.tsx |
| src/yard.tsx | `YardWall` | used | (inside its own module) |
