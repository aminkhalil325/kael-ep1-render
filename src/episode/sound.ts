// The sound plan, as data. No audio files exist yet: this is the sheet the mix will be built from, so that when
// the take and the stems land they drop into named slots instead of being hunted for. Times are episode seconds.
//
// Rules the plan follows:
// - The voiceover is the only thing that carries the story. Music and effects sit under it and get out of its way.
// - One theme, three weights: the village is warm and small, the market turns uneasy, the gate is wide and cold.
// - Every effect is attached to something visible in frame. Nothing is scored "for feeling" on its own.
import { TIMED_LINES, SCENES, EPISODE_SECONDS } from './timeline';
const FPS_SND = 30;

export type Bed = {
  id: string;
  scene: number;
  kind: 'music' | 'ambience';
  slot: string;          // where the file will live once it exists (public/audio/...)
  gain: number;          // linear, 1 = unity
  fadeIn: number;        // seconds
  fadeOut: number;
  note: string;
};

export type Cue = {
  id: string;
  scene: number;
  at: number;            // episode seconds
  line?: number;         // the VO line it sits under, when it is tied to one
  slot: string;
  gain: number;
  note: string;
};

const sceneStart = (n: number) => SCENES[n - 1].start;
const sceneEnd = (n: number) => SCENES[n - 1].end;
const atLine = (n: number) => TIMED_LINES.find((l) => l.n === n)?.start ?? sceneStart(1);


// ---------- the cue changes ----------
// The reference runs about five to six cues a minute, so a change roughly every ten to twelve seconds: eleven or twelve
// across 121 s, not one bed per scene. Each change below is a thing the ear notices: a theme enters, an instrument
// drops out, an effect lands. Times are snapped to the nearest line start so no change ever lands mid-word.
export type CueChange = { id: string; at: number; frame: number; scene: number; kind: 'music' | 'ambience' | 'effect'; slot: string; gain: number; change: string };

const CHANGE_PLAN: Omit<CueChange, 'at' | 'frame' | 'scene'>[] = [
  { id: 'c01', kind: 'ambience', slot: 'audio/amb/village-morning.mp3', gain: 0.5, change: 'village morning under the drawing: sparrows, water, a goat far off' },
  { id: 'c02', kind: 'music', slot: 'audio/music/theme-village.mp3', gain: 0.32, change: 'the theme enters on ney alone as he walks into the lane, under the bucket rope' },
  { id: 'c03', kind: 'effect', slot: 'audio/sfx/bucket-and-hammer.mp3', gain: 0.6, change: 'the hammer lands three times on stone, the third muffled by his lean' },
  { id: 'c04', kind: 'ambience', slot: 'audio/amb/market.mp3', gain: 0.55, change: 'the market: crowd murmur and cart wheels, the murmur dropping as the caravan passes' },
  { id: 'c05', kind: 'music', slot: 'audio/music/theme-square.mp3', gain: 0.28, change: 'the square: paper and wax, then strings enter on the words about the academy' },
  { id: 'c06', kind: 'effect', slot: 'audio/sfx/coin-and-wick.mp3', gain: 0.55, change: 'the coin rings once in the dirt, then the wick catches inside the glass lantern' },
  { id: 'c07', kind: 'music', slot: 'audio/music/theme-square-cold.mp3', gain: 0.26, change: 'the strings thin out under the king portrait and the tournament line' },
  { id: 'c08', kind: 'ambience', slot: 'audio/amb/home.mp3', gain: 0.45, change: 'the room: a fire, cloth folded, metal going down on wood, no crowd' },
  { id: 'c09', kind: 'music', slot: 'audio/music/theme-home.mp3', gain: 0.26, change: 'the yard: wind and grit under the first stone, a held low string that does not resolve' },
  { id: 'c10', kind: 'effect', slot: 'audio/sfx/stone-friction.mp3', gain: 0.6, change: 'the road: wheels and hooves, the theme at a walking tempo with a frame drum, the first forward motion' },
  { id: 'c11', kind: 'music', slot: 'audio/music/theme-road.mp3', gain: 0.34, change: 'the gate square: many feet, a hinge, strings wide and cold' },
  { id: 'c12', kind: 'music', slot: 'audio/music/theme-king.mp3', gain: 0.34, change: 'a held note under the king with no resolution, and the pebble shaking in his palm' },
];

// one change every ~10 s, snapped to the nearest line start so nothing lands mid-word
const TARGETS = CHANGE_PLAN.map((_, i) => (i * EPISODE_SECONDS) / CHANGE_PLAN.length);
const lineStarts = TIMED_LINES.map((l) => l.start);
const sceneOf = (t: number) => SCENES.find((s) => t >= s.start && t < s.end)?.n ?? 8;
export const CUE_CHANGES: CueChange[] = (() => {
  let prev = -1;
  return CHANGE_PLAN.map((c, i) => {
    const target = TARGETS[i];
    let best = lineStarts[0], bd = Infinity;
    for (const t of lineStarts) { const d = Math.abs(t - target); if (d < bd) { bd = d; best = t; } }
    // only snap when a line start is close, so a cue never drifts into the next scene for a tidy number
    const at = i === 0 ? 0 : Math.max(bd <= 1.5 ? best : target, prev + 4);
    prev = at;
    return { ...c, at: Math.round(at * 100) / 100, frame: Math.round(at * FPS_SND), scene: sceneOf(at) };
  });
})();

// ---------- beds ----------
export const BEDS: Bed[] = [
  { id: 'village-amb', scene: 1, kind: 'ambience', slot: 'audio/amb/village-morning.mp3', gain: 0.5, fadeIn: 1.2, fadeOut: 1.0,
    note: 'Sparrows, a distant goat, water in the well bucket. Small and near.' },
  { id: 'village-theme', scene: 1, kind: 'music', slot: 'audio/music/theme-village.mp3', gain: 0.32, fadeIn: 1.5, fadeOut: 1.2,
    note: 'The series theme, played on a single ney over a soft oud pulse. 84 bpm, no percussion yet.' },
  { id: 'market-amb', scene: 2, kind: 'ambience', slot: 'audio/amb/market.mp3', gain: 0.55, fadeIn: 0.8, fadeOut: 1.0,
    note: 'Crowd murmur, cart wheels on gravel, a hawker far off.' },
  { id: 'market-theme', scene: 2, kind: 'music', slot: 'audio/music/theme-market.mp3', gain: 0.3, fadeIn: 0.6, fadeOut: 1.0,
    note: 'Same theme, a low frame drum under it and the ney pushed a tone darker: the day the caravan arrives.' },
  { id: 'square-amb', scene: 3, kind: 'ambience', slot: 'audio/amb/square.mp3', gain: 0.5, fadeIn: 1.0, fadeOut: 1.0,
    note: 'A square with a crowd reading aloud; paper, footsteps, one child.' },
  { id: 'square-theme', scene: 3, kind: 'music', slot: 'audio/music/theme-square.mp3', gain: 0.28, fadeIn: 1.0, fadeOut: 1.0,
    note: 'The theme opens up: strings enter on the words "الأكاديمية هتستقبل".' },
  { id: 'home-amb', scene: 4, kind: 'ambience', slot: 'audio/amb/home.mp3', gain: 0.45, fadeIn: 1.0, fadeOut: 1.0,
    note: 'One room, a fire, cloth being folded. No crowd.' },
  { id: 'home-theme', scene: 4, kind: 'music', slot: 'audio/music/theme-home.mp3', gain: 0.26, fadeIn: 1.0, fadeOut: 1.2,
    note: 'The theme on oud alone, slow, no percussion. This is the quietest scene in the episode.' },
  { id: 'yard-amb', scene: 5, kind: 'ambience', slot: 'audio/amb/yard.mp3', gain: 0.4, fadeIn: 0.8, fadeOut: 1.0,
    note: 'Open yard, wind, grit. Almost silent under the stones.' },
  { id: 'yard-theme', scene: 5, kind: 'music', slot: 'audio/music/theme-stone.mp3', gain: 0.3, fadeIn: 0.8, fadeOut: 1.0,
    note: 'A held low string enters on line 31 and does not resolve until line 34.' },
  { id: 'road-amb', scene: 6, kind: 'ambience', slot: 'audio/amb/road.mp3', gain: 0.5, fadeIn: 1.0, fadeOut: 1.0,
    note: 'Caravan: wheels, hooves, wind across open ground.' },
  { id: 'road-theme', scene: 6, kind: 'music', slot: 'audio/music/theme-road.mp3', gain: 0.34, fadeIn: 1.0, fadeOut: 1.0,
    note: 'The theme at a walking tempo with a frame drum; the first time the music moves forward.' },
  { id: 'gate-amb', scene: 7, kind: 'ambience', slot: 'audio/amb/gate.mp3', gain: 0.55, fadeIn: 1.0, fadeOut: 1.0,
    note: 'Big stone room: many voices, a gate chain, footsteps on flagstones.' },
  { id: 'gate-theme', scene: 7, kind: 'music', slot: 'audio/music/theme-gate.mp3', gain: 0.26, fadeIn: 1.0, fadeOut: 0.8,
    note: 'Theme stripped to a low drone. The crowd carries this scene, not the score.' },
  { id: 'test-amb', scene: 8, kind: 'ambience', slot: 'audio/amb/test.mp3', gain: 0.45, fadeIn: 0.8, fadeOut: 1.0,
    note: 'A hush: the crowd has stopped talking. Wind above the tower.' },
  { id: 'test-theme', scene: 8, kind: 'music', slot: 'audio/music/theme-test.mp3', gain: 0.36, fadeIn: 1.0, fadeOut: 2.0,
    note: 'One note, held, from line 43 to the cut. Nothing else. The episode ends on that note.' },
];

// ---------- effects, tied to what is on screen ----------
export const CUES: Cue[] = [
  { id: 'bucket', scene: 1, at: sceneStart(1) + 2.0, slot: 'audio/sfx/bucket-rope.mp3', gain: 0.5, note: 'The bucket comes up the well while line 4 runs.' },
  { id: 'cloth', scene: 1, at: atLine(5), line: 5, slot: 'audio/sfx/cloth-fold.mp3', gain: 0.35, note: 'His mother folding clothes.' },
  { id: 'far-city', scene: 1, at: atLine(6), line: 6, slot: 'audio/sfx/far-city.mp3', gain: 0.25, note: 'A far, unreal shimmer for the city he has only heard about.' },

  { id: 'caravan-in', scene: 2, at: sceneStart(2) + 0.4, slot: 'audio/sfx/caravan-arrive.mp3', gain: 0.6, note: 'Wheels and hooves entering the market.' },
  { id: 'crowd-part', scene: 2, at: atLine(9), line: 9, slot: 'audio/sfx/crowd-part.mp3', gain: 0.45, note: 'The crowd clearing the way, a shuffle of feet.' },
  { id: 'coin', scene: 2, at: atLine(10), line: 10, slot: 'audio/sfx/coin-drop.mp3', gain: 0.5, note: 'One coin on packed earth. It should be the loudest small sound in the scene.' },
  { id: 'bend', scene: 2, at: atLine(11), line: 11, slot: 'audio/sfx/cloth-bend.mp3', gain: 0.3, note: 'The vendor bending, cloth and breath.' },

  { id: 'seal', scene: 3, at: sceneStart(3) + 0.6, slot: 'audio/sfx/seal-crack.mp3', gain: 0.55, note: 'Wax seal breaking: the sound that starts the turn of the episode.' },
  { id: 'map', scene: 3, at: atLine(18), line: 18, slot: 'audio/sfx/paper-map.mp3', gain: 0.35, note: 'The ice child unfolding the map.' },
  { id: 'lantern', scene: 3, at: atLine(19), line: 19, slot: 'audio/sfx/lantern-ignite.mp3', gain: 0.5, note: 'A lantern catching, no flame sound: a small whoomph and the crowd reacting.' },
  { id: 'queue', scene: 3, at: atLine(20), line: 20, slot: 'audio/sfx/official-gesture.mp3', gain: 0.3, note: 'The clerk pointing him to the last line.' },

  { id: 'tools', scene: 4, at: atLine(26), line: 26, slot: 'audio/sfx/tools-handle.mp3', gain: 0.4, note: 'His father turning a chisel over in his hand.' },
  { id: 'market-stall', scene: 4, at: atLine(27), line: 27, slot: 'audio/sfx/tools-on-cloth.mp3', gain: 0.35, note: 'The tools laid out for sale, metal on cloth.' },
  { id: 'bag', scene: 4, at: atLine(28), line: 28, slot: 'audio/sfx/bag-pack.mp3', gain: 0.3, note: 'His mother tying the food bag.' },

  { id: 'stone-1', scene: 5, at: atLine(31), line: 31, slot: 'audio/sfx/stone-grit.mp3', gain: 0.45, note: 'Grit under a small stone moving. Dry, not magical.' },
  { id: 'stone-2', scene: 5, at: atLine(32), line: 32, slot: 'audio/sfx/stone-grit-2.mp3', gain: 0.5, note: 'The second stone, a touch louder and closer.' },
  { id: 'father-still', scene: 5, at: atLine(33), line: 33, slot: 'audio/sfx/step-stop.mp3', gain: 0.3, note: 'His father stopping mid-step.' },
  { id: 'bag-lift', scene: 5, at: atLine(34), line: 34, slot: 'audio/sfx/bag-lift.mp3', gain: 0.3, note: 'The bag coming up off the ground.' },

  { id: 'convoy', scene: 6, at: sceneStart(6) + 0.3, slot: 'audio/sfx/convoy.mp3', gain: 0.5, note: 'The caravan around him, other kingdoms close by.' },
  { id: 'ice-box', scene: 6, at: atLine(36), line: 36, slot: 'audio/sfx/ice-box.mp3', gain: 0.4, note: 'Ice shifting inside a crate.' },
  { id: 'lanterns', scene: 6, at: atLine(36) + 0.8, line: 36, slot: 'audio/sfx/fire-lanterns.mp3', gain: 0.35, note: 'Fire in glass, a low crackle passing.' },
  { id: 'city-rise', scene: 6, at: atLine(37), line: 37, slot: 'audio/sfx/city-reveal.mp3', gain: 0.45, note: 'A wide airy swell as the city fills the frame.' },

  { id: 'laugh', scene: 7, at: atLine(39), line: 39, slot: 'audio/sfx/student-laugh.mp3', gain: 0.4, note: 'One student laughing at the red shirt. Two others join late.' },
  { id: 'grip', scene: 7, at: atLine(40), line: 40, slot: 'audio/sfx/stone-grip.mp3', gain: 0.3, note: 'His hand closing on the stone in his pocket.' },
  { id: 'guard-q', scene: 7, at: atLine(41), line: 41, slot: 'audio/sfx/guard-armour.mp3', gain: 0.35, note: 'The guard turning, armour and a boot on stone.' },

  { id: 'hush', scene: 8, at: sceneStart(8) + 0.5, slot: 'audio/sfx/crowd-hush.mp3', gain: 0.5, note: 'The crowd going quiet, one voice trailing off.' },
  { id: 'rumble', scene: 8, at: atLine(44), line: 44, slot: 'audio/sfx/stone-rumble.mp3', gain: 0.55, note: 'The stone starting to shake. Sub-audible at first, then felt.' },
  { id: 'king', scene: 8, at: atLine(45), line: 45, slot: 'audio/sfx/king-theme-far.mp3', gain: 0.3, note: 'A single low brass note from far above, the king noticing.' },
];

// ---------- the mix ----------
export const MIX = {
  loudnessTarget: -14,          // LUFS integrated, the platform norm for vertical video
  truePeak: -1,                 // dBTP
  voLevel: -3,                  // dBFS under the loudest word
  duckUnderVO: -12,             // music and ambience drop to this relative level while a line runs
  duckAttack: 0.12,             // seconds
  duckRelease: 0.35,
  captionSafety: 'no effect louder than the word it sits under',
};

/** Everything that must exist on disk before the mix can be built, in one list. */
export const REQUIRED_FILES = [...BEDS.map((b) => b.slot), ...CUES.map((c) => c.slot)];
