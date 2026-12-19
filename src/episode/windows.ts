// The one place the scene windows live. Everything downstream (line timings, captions, the episode length) is derived
// from whichever table is active here, so switching between his 120 s cut and the 184 s recorded take is one word in
// this file: WINDOW_SET below. Nothing else in the code knows or cares which cut it is building.
//
// his:   the eight windows written in Amin's document (16+14+21+14+12+14+15+14 = 120 s).
// take:  the eight recorded voice files, measured with ffprobe on 17 December 2026, laid end to end. Scenes 6 and 8
//        keep their recorded lengths (12.96 s and 11.40 s) by the owner's instruction, not his 14 s each.
//        Total 183.64 s.

export type Window = { n: number; titleAr: string; titleEn: string; start: number; end: number };

const TITLES: { n: number; titleAr: string; titleEn: string }[] = [
  { n: 1, titleAr: 'القرية التي يعرفها كايل', titleEn: 'The village he knows' },
  { n: 2, titleAr: 'السوق والراية الحمراء', titleEn: 'The market and the red flag' },
  { n: 3, titleAr: 'الإعلان وثلاثة طلاب', titleEn: 'The sealed announcement and three students' },
  { n: 4, titleAr: 'ثمن الرحلة', titleEn: 'The price of the trip' },
  { n: 5, titleAr: 'أول حجر يتحرك', titleEn: 'The first stone moves' },
  { n: 6, titleAr: 'الطريق إلى المدينة', titleEn: 'The road to the city' },
  { n: 7, titleAr: 'أمام البوابة', titleEn: 'At the gate' },
  { n: 8, titleAr: 'أول اختبار ونظرة الملك', titleEn: 'First test, the king watches' },
];

const HIS_SECONDS = [16, 14, 21, 14, 12, 14, 15, 14];
// the recorded take, trimmed where a pause ran long: his delivery table asks for pauses, so the trim keeps every
// gap of 0.8 s or more and only removes what ran past it, plus 0.3 s at each file edge. No word is cut.
// raw files: 30.84 25.08 37.60 21.72 21.76 12.96 22.28 11.40 = 183.64 s
const TAKE_SECONDS = [25.04, 23.13, 35.03, 17.81, 19.20, 12.98, 18.91, 9.57];   // = 161.67 s, measured on the trimmed files

// natural: the same recorded take with every gap capped at 0.20 s by a silence remover (-35 dB). No word is cut and
// nothing is time-stretched, so nobody sounds rushed. Measured with ffprobe on public/audio/vo/nat/*.wav on
// 19 December 2026. Scenes 1-3 run longer than his split and 6-8 shorter; the total is 120.96 s against his 120.
// 20 December 2026: scene 8 is held to his own ask of fourteen seconds, because it is the ending, and the sound master is
// locked to that clock at 128.506 s. Fourteen point zero one puts the film's end at 128.51, which is the master's length.
const NATURAL_SECONDS = [21.05, 17.38, 27.06, 12.56, 12.89, 10.78, 12.78, 14.01];

const build = (durations: number[]): Window[] => {
  let t = 0;
  return TITLES.map((t0, i) => {
    const start = Math.round(t * 100) / 100;
    t += durations[i];
    return { ...t0, start, end: Math.round(t * 100) / 100 };
  });
};

export const HIS_WINDOWS = build(HIS_SECONDS);
export const TAKE_WINDOWS = build(TAKE_SECONDS);
export const NATURAL_WINDOWS = build(NATURAL_SECONDS);

// THE SWITCH: this one word. 'his' is his document's 120 s cut, 'take' is the 183.64 s recorded take.
// It is a literal on purpose: webpack does not inline process.env into the render bundle, so an environment
// variable here would read as undefined at render time and silently leave you on 'his'.
export type WindowSet = 'his' | 'take' | 'natural';
export const WINDOW_SET: WindowSet = 'natural';
export const windowsFor = (set: WindowSet): Window[] =>
  set === 'natural' ? NATURAL_WINDOWS : set === 'take' ? TAKE_WINDOWS : HIS_WINDOWS;
export const WINDOWS: Window[] = windowsFor(WINDOW_SET);
export const TOTAL_SECONDS = WINDOWS[WINDOWS.length - 1].end;

// how long each scene's recorded file is, for the take table and for anything that needs the raw measurement
export const TAKE_FILE_SECONDS: Record<number, number> = Object.fromEntries(TAKE_SECONDS.map((s, i) => [i + 1, s]));
