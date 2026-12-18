// The episode's clock. The eight scene windows live in windows.ts and everything here is derived from them,
// so a scene length can never drift from the active cut.
import { LINES, VO, wordCount } from './lines';
import { WINDOWS, TOTAL_SECONDS, WINDOW_SET } from './windows';
import { MEASURED_LINES } from './measured';

export const FPS = 30;
export const EPISODE_SECONDS = TOTAL_SECONDS;
export const EPISODE_FRAMES = Math.round(EPISODE_SECONDS * FPS);
export { WINDOW_SET };

export type Scene = {
  n: number;
  titleAr: string;
  titleEn: string;
  start: number;      // seconds, inclusive
  end: number;        // seconds, exclusive
  first: number;      // first frame
  last: number;       // last frame
  lines: number[];    // VO line numbers in this scene
};

// the windows themselves live in windows.ts; this file only derives from them

export const SCENES: Scene[] = WINDOWS.map((w) => ({
  ...w,
  first: Math.round(w.start * FPS),
  last: Math.round(w.end * FPS) - 1,
  lines: LINES.filter((l) => l.scene === w.n).map((l) => l.n),
}));

export const sceneByN = (n: number) => SCENES[n - 1];

/** How long a scene runs in the active cut, in seconds. The only length a scene composition should use. */
export const sceneDur = (n: number) => sceneByN(n).end - sceneByN(n).start;

/** Which scene is on screen at this episode frame. */
export const sceneAtFrame = (frame: number): Scene => {
  const s = SCENES.find((x) => frame >= x.first && frame <= x.last);
  return s ?? (frame < 0 ? SCENES[0] : SCENES[SCENES.length - 1]);
};

/** The scene's own frame number (0 = the scene's first frame). */
export const localFrame = (frame: number) => frame - sceneAtFrame(frame).first;

// ---------- voiceover timing ----------
// Amin's document gives the words and the arithmetic rate (2.375 words/second) but the take does not exist yet.
// These windows are the plan the take will be cut to: inside each scene, lines run in order, each as long as its
// word count needs at that rate, with a short breath between them. When the real take lands, replace start/end
// with the forced-alignment times; nothing else has to change.
export const VO_RATE = 2.375;    // words per second, from the document's own arithmetic
export const VO_PAD = 0.25;      // silence at each end of a scene
export const VO_GAP = 0.18;      // breath between lines
export const VO_MIN = 0.9;       // a short line still gets room to land

export type LineTiming = VO & { start: number; end: number; dur: number };

const sceneLines = (scene: number) => LINES.filter((l) => l.scene === scene);

const rawDur = (l: VO) => Math.max(VO_MIN, wordCount(l.text) / VO_RATE);

export const LINE_TIMINGS: LineTiming[] = SCENES.flatMap((s) => {
  const ls = sceneLines(s.n);
  const usable = s.end - s.start - 2 * VO_PAD;
  const natural = ls.reduce((a, l) => a + rawDur(l), 0) + VO_GAP * Math.max(0, ls.length - 1);
  const k = natural > usable ? usable / natural : 1;
  let t = s.start + VO_PAD;
  return ls.map((l) => {
    const dur = rawDur(l) * k;
    const start = t;
    const end = start + dur;
    t = end + VO_GAP * k;
    return { ...l, start, end, dur };
  });
});

// If the take has been aligned (src/episode/measured.ts), the measured times win: the captions and every camera beat
// keyed to a line then sit on the voice instead of on the arithmetic plan.
const MEASURED = new Map(MEASURED_LINES.map((m) => [m.n, m]));
const withMeasured = (l: LineTiming): LineTiming => {
  const m = MEASURED.get(l.n);
  if (!m) return l;
  return { ...l, start: m.start, end: m.end, dur: m.end - m.start };
};

export const TIMED_LINES: LineTiming[] = LINE_TIMINGS.map(withMeasured);
export const timingOf = (n: number) => TIMED_LINES.find((l) => l.n === n);
export const lineAt = (t: number) => TIMED_LINES.find((l) => t >= l.start && t < l.end);

// ---------- captions ----------
// The document's caption rule: Arabic, never more than three words on a line, never over a face.
export const CAPTION_MAX_WORDS = 3;

export type Caption = { line: number; text: string; start: number; end: number };

export const CAPTIONS: Caption[] = TIMED_LINES.flatMap((l) => {
  const w = l.text.split(/\s+/).filter(Boolean);
  const groups: string[][] = [];
  for (let i = 0; i < w.length; i += CAPTION_MAX_WORDS) groups.push(w.slice(i, i + CAPTION_MAX_WORDS));
  const total = w.length || 1;
  let t = l.start;
  return groups.map((g) => {
    const dur = (g.length / total) * (l.end - l.start);
    const c = { line: l.n, text: g.join(' '), start: t, end: t + dur };
    t += dur;
    return c;
  });
});

export const captionAt = (t: number) => CAPTIONS.find((c) => t >= c.start && t < c.end);
