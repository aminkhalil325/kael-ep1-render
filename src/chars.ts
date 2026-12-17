// The cast, in the locked look (one body plan, costume changes only).
// Hero marker: the sailor's yellow sou'wester. Nobody else wears yellow.
import { CharSpec } from './draw';

const BASE = { eyes: 'half', mouth: 'line', brow: 0, armL: 0.3, armR: 0.3, legL: 0.05, legR: -0.05, bendL: 20, bendR: 20 } as const;

// the sailor: a dory fisherman, yellow oilskin smock and sou'wester over a navy jersey, dark wool trousers, sea boots,
// a big brown mustache; a squircle head tipped a little
export const SAILOR: CharSpec = {
  ...BASE, coat: '#E9B52C', trousers: '#2E3440', accent: '#26304A', outfit: 'oilskin', hat: 'souwester', hatCol: '#F0B82A',
  boots: true, headShape: 'squircle', headTilt: 0.05, bodyShape: 'barrel', mustache: true, beard: '#6A4128', beardStyle: 'stache',
};
// the keeper on the gallery: a dark-blue service coat with brass buttons, a peaked cap; grey mustache
export const KEEPER: CharSpec = {
  ...BASE, coat: '#202A46', trousers: '#202A46', accent: '#C9A23A', outfit: 'uniform', hat: 'peaked', hatCol: '#1A2036',
  boots: true, headShape: 'egg', headTilt: -0.04, bodyShape: 'bean', mustache: true, beard: '#9A9A98', beardStyle: 'stache',
};

// ---------- THE HERO (the recurring host, brand.json `host`) ----------
// Locked body plan only (SKILL.md §7): shaped head, narrow body under the head with no neck, long thin legs, noodle limbs,
// dark mitten hands, #160C0E outline. Only these fields differ between characters, and they never change between shorts.
// OPTION A (chosen): rounded-square head, red knit beanie with a cream cuff and pompom, mustard canvas overalls over a
// cream shirt. Face: warm, open, a little shy. Amin's note: never smug or arrogant.
export const HERO_A: CharSpec = {
  ...BASE, eyes: 'dot', mouth: 'smile', brow: -0.12, look: 0.12, headRot: 0.13, headDY: 3,
  coat: '#D8A02A', trousers: '#2E3A4A', accent: '#F2E4C8',
  outfit: 'overalls', hat: 'beanie', hatCol: '#C8402F', boots: false,
  headShape: 'squircle', headTilt: 0.05, bodyShape: 'barrel',
};
// The same boy, hurt but determined: the face for the scenes where he is treated badly. Same costume, same marker.
export const HERO_A_HURT: CharSpec = {
  ...HERO_A, eyes: 'half', mouth: 'line', brow: 0.35, look: 0.15, headRot: -0.18, headDY: -4,
};
// OPTION B: wide-bean head, coral knit scarf, deep-teal field coat.
export const HERO_B: CharSpec = {
  ...BASE, eyes: 'dot', mouth: 'line', brow: -0.05, look: 0.35, headRot: 0.14, headDY: 2,
  coat: '#1F6F6B', trousers: '#26303A', accent: '#E4633F',
  outfit: 'sweeper', scarf: '#E4633F', boots: true,
  headShape: 'bean', headTilt: -0.05, bodyShape: 'bell',
};

// ---------- KAEL (the host, from Amin's episode-1 document) ----------
// Yellow hair, red shirt, round head, friendly. Locked body plan otherwise: narrow body, no neck, noodle limbs, dark
// mittens, #160C0E outline, head #FCF9F4. The markers never change between episodes.
export const HERO_KAEL: CharSpec = {
  ...BASE, eyes: 'dot', mouth: 'smile', brow: -0.12, look: 0.12, headRot: 0.12, headDY: 3,
  coat: '#C8402F', trousers: '#4A3A2A', accent: '#B5342A',
  hairStyle: 'kael', hairCol: '#F0C43A', boots: false,
  headShape: 'bean', headTilt: 0.05, bodyShape: 'barrel',
};
// Kael hurt but determined: the same boy, for the scenes where he is treated badly.
export const HERO_KAEL_HURT: CharSpec = {
  ...HERO_KAEL, eyes: 'half', mouth: 'line', brow: 0.35, look: 0.15, headRot: -0.18, headDY: -4,
};
