// The faces scene 1 needs, built from the shipped vocabulary in draw.ts so each one is a value set rather than a new
// drawing. Values follow references/acting/ACTING.md: one feeling per phrase, the brows carry it, the head moves with it.
import type { CharSpec } from '../draw';

export type FaceName = 'curious' | 'listening' | 'wonder' | 'quiet' | 'warm' | 'effort' | 'settled';

export const KAEL_FACES: Record<FaceName, Partial<CharSpec>> = {
  curious: { eyes: 'dot', mouth: 'line', brow: -0.2, headRot: 0.14, headDY: -2, look: 0.5, turn: 0.1 },
  listening: { eyes: 'half', mouth: 'line', brow: -0.15, headRot: 0.12, headDY: 2, look: -0.6, turn: -0.25 },
  wonder: { eyes: 'ring', mouth: 'o', brow: -0.3, headRot: -0.12, headDY: -4, look: 0.3, turn: 0 },
  quiet: { eyes: 'half', mouth: 'line', brow: 0, headRot: 0.1, headDY: 2, look: 0.2, turn: 0 },
  warm: { eyes: 'arc', mouth: 'smile', brow: -0.15, headRot: 0.2, headDY: 3, look: -0.5, turn: -0.25 },
  effort: { eyes: 'half', mouth: 'line', brow: 0.3, headRot: -0.18, headDY: 3, look: 0.1, turn: 0 },
  settled: { eyes: 'half', mouth: 'line', brow: 0.1, headRot: -0.1, headDY: 0, look: 0.15, turn: 0 },
};
