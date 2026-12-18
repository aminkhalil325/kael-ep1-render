// Scene 1 captions: the seven lines of the scene, at most three words on screen at a time, advanced word by word
// through each sentence on the same measured voice times the picture is cut to.
//
// Hard states only. A new chunk appears on one frame and the old one is gone: no fade, no pop, no typewriter.
// The block sits low in the frame (68 % of height), under the face in every shot of the scene.
import React from 'react';
import { LINES } from '../episode/lines';
import { timingOf } from '../episode/timeline';

export type CapState = { text: string; from: number; to: number };
const MAX_WORDS = 3;      // his document: three words a line at most
const TARGET = 0.52;      // seconds per state, the cadence measured off the reference film

const build = (): CapState[] => {
  const out: CapState[] = [];
  for (const l of LINES.filter((x) => x.scene === 1)) {
    const tm = timingOf(l.n);
    if (!tm) continue;
    const words = l.text.split(/\s+/).filter(Boolean);
    const span = Math.max(0.3, tm.end - tm.start);
    // as many states as the cadence wants, but never more than one per word and never more than three words each
    const n = Math.min(words.length, Math.max(Math.ceil(words.length / MAX_WORDS), Math.round(span / TARGET)));
    const per = span / n;
    for (let i = 0; i < n; i++) {
      const a = Math.round((i * words.length) / n), b = Math.round(((i + 1) * words.length) / n);
      out.push({ text: words.slice(a, b).join(' '), from: tm.start + i * per, to: tm.start + (i + 1) * per });
    }
  }
  return out;
};

export const CAP_STATES: CapState[] = build();

export const captionAt = (t: number): CapState | null => {
  let cur: CapState | null = null;
  for (const s of CAP_STATES) { if (t >= s.from) cur = s; else break; }
  return cur && t < cur.to ? cur : null;
};

export const S1Captions: React.FC<{ t: number }> = ({ t }) => {
  const cur = captionAt(t);
  if (!cur) return null;
  return (
    <div style={{
      position: 'absolute', left: 56, right: 56, top: 1300, textAlign: 'center', direction: 'rtl',
      pointerEvents: 'none',
    }}>
      <span style={{
        fontFamily: "'Noto Naskh Arabic', 'Noto Sans Arabic', 'KACST', 'DejaVu Sans', sans-serif",
        fontWeight: 700, fontSize: 64, lineHeight: 1.22, color: '#FFFFFF',
        // a thicker outline plus a tight, dark shadow under the glyphs: white text has to separate from a pale shirt
        // or a saturated sash as well as from sand and wood, and in a close-up that is most of the lower frame
        WebkitTextStroke: '14px #000000', paintOrder: 'stroke fill',
        textShadow: '0 6px 18px rgba(0,0,0,0.85), 0 2px 5px rgba(0,0,0,0.95)',
      }}>{cur.text}</span>
    </div>
  );
};
