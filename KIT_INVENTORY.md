# What the project already ships, and what is actually new

Read from the source tree, not from memory. Three lists, with paths. The point of the pass: anything in the first list
gets used instead of rebuilt, anything in the second gets wired instead of rewritten, and only the third is new work.

## 1. Exists and is usable as it stands

**Ground and terrain**
`src/nature.ts` `makeTerrain`, `groundTex`; `src/village.tsx` `VGround`; `src/square.tsx` `SquareFloor`;
`src/home.tsx` `HomeWall`, `HomeYard`; `src/road.tsx` `RoadGround`; `src/gate.tsx` `GateWall`, `GateSteps`;
`src/yard.tsx` `YardWall`.

**Vegetation**
`src/nature.ts` `makeGrass`, `makeFlowers`, `buildTree`, `canopyCards`, `FOLIAGE`, `leafMaterial`, `barkMaterial`;
`src/envkit.tsx` `Clump`, `Rock`, `RockPile`, `OliveTree`, `Cypress`, `Bush`; `src/village.tsx` `VGrass`.

**Sky and atmosphere**
`src/nature.ts` `SkyP`, `skyMaterial`; `src/village.tsx` `VSky`, `Dust`, `FarHills`, `FarRoofs`, `Smoke`;
`src/lookworld.tsx` `Clouds`, `SunGlow`, `Motes`.

**Lighting**
`src/lightkit.tsx` `CardLight`, `setCardLights`, `LitCard`, `LightPost`; `src/rimcard.tsx` `RimLight`, `setRimLights`,
`lightSide`; `src/world.tsx` `fxLights`.

**Camera**
`src/cues.ts` `camAt`, the key table and `LENS`; `src/probe.tsx` (camera probe and framing report).

**Characters**
`src/draw.ts` `charTexture`, `setFrame`, `setLook`, `CharSpec`; `src/chars.ts` `HERO_KAEL`, `HERO_KAEL_HURT`;
`src/cast.ts` `Actor`, `mix`, `life`, `beats`, `handWorld`, `partWorld`, `bodyPoint`, `castAt`;
`src/lookmotion.ts` `castLook`.

**Props that already exist as set pieces**
`src/market.tsx` `Coin`, `Cart`, `Scale`, `Stall`, `Sacks`, `Kerb`; `src/home.tsx` `ToolsForSale`, `FoodBag`, `Stool`,
`WorkBench`; `src/road.tsx` `IceCrate`, `LanternPost`, `CityHill`; `src/square.tsx` `NoticeBoard`, `KingPlaque`,
`Lantern`, `Crowd`; `src/yard.tsx` `StoneHeap`, `MovingStone`; `src/village.tsx` `Well`, `Workshop`, `Barrels`,
`ClothLine`, `Awning`, `Pots`; `src/envkit.tsx` `Barrel`, `Crate`, `Basket`, `Net`, `RopeCoil`.

**Textures**
`src/tex2.ts`, `src/tex3.ts`, `src/props.ts` (canvas textures for sacks, plaques, banners, bills, cloth, stone, timber,
iron, brass, and so on).

## 2. Exists but is not wired into the episode

- **`src/mongol.ts` `seatLeg`** - draws seated legs into a character card. This is the helper for the mother on the
  bench, and it is written for the Mongol rider card, so it is a wiring job and not a new drawing problem. `gutal`
  (boots) and `mongolProp` (a held object drawn into the card) come with it.
- **`src/genie.ts`** - a complete second character family with `kitHands`, `kitFace`, `kitBody`, `drawLamp`. Unused.
- **`src/acw.ts`, `src/seakit.ts`, `src/lighthouse.tsx`, `HERO_A`/`HERO_B`/`SAILOR`/`KEEPER` in `src/chars.ts`** - the
  reference film's cast and sets. Unused by the episode and not needed by it.
- **`src/lookworld.tsx` `Gulls`, `Ships`, `Beam`, `nightViewTex`, `ViewPane`** - atmosphere layers, unused.
- **`src/world.tsx` `World`** - the legacy single-film world, imported by `src/Scene.tsx`, not by any episode scene.

## 3. Does not exist and has to be built

- **A grip binder.** `handWorld` gives the world position of a hand and is used for the bucket in `src/kael/s1.ts`, but
  nothing declares "this prop is held from frame A to B and settles after frame B". The bucket is hand-written. That one
  layer is the difference between every prop being a contact problem and none of them being one.
- **A shot list as data.** The shots exist as camera keys with a comment naming the plan shot. Nothing machine-readable,
  which is why the checks cannot yet check location and cast per shot.
- **Physics.** There is no engine. Motion is authored by hand; `MovingStone` has a hop parameter and that is the whole
  of it. Falls and settles are drawn, not simulated.
- **The wax seal, the map, and the stone in his pocket.** Three props the plan names that no module provides.

## Which of the plan's props are already covered

| plan prop | scene | covered by |
|---|---|---|
| bucket and rope | 1 | `village.tsx` `Well` + the hand-written contact in `kael/s1.ts` |
| coin | 2 | `market.tsx` `Coin` |
| cart and caravan | 2, 6 | `market.tsx` `Cart` |
| wax seal | 3 | **nothing** |
| map | 3 | **nothing** (paper textures only) |
| lantern | 3, 6 | `square.tsx` `Lantern`, `road.tsx` `LanternPost` |
| king's portrait | 3 | `square.tsx` `KingPlaque` as a plaque; a portrait needs a texture |
| tools | 4 | `home.tsx` `ToolsForSale` |
| food bag | 4 | `home.tsx` `FoodBag` |
| two stones | 5 | `yard.tsx` `StoneHeap`, `MovingStone` |
| ice box | 6 | `road.tsx` `IceCrate` |
| red shirt | 7 | `draw.ts` `CharSpec` colour |
| stone in his pocket | 7 | **nothing** (a small stone, trivial) |

Ten of thirteen covered, one partly, three new. The props were never the gap. The binding is.
