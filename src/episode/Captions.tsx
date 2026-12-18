// Arabic captions over the picture. The document's rule: never more than three words on a line, never over a face.
// Timing comes from the VO plan in timeline.ts, so captions follow the take once the take is cut to it.
import React from 'react';
import { getInputProps } from 'remotion';
import { captionAt } from './timeline';

// Bold and geometric on purpose: a book face at this size reads thin on a phone. Sans Arabic Black is the
// heaviest weight Noto ships, and the fallbacks stay Arabic-capable.
// The style can be overridden per render with --props '{"captionStyle":{...}}' so a weight or a family can be
// compared on real frames without touching the code.
export type CaptionStyle = { family: string; weight: number; size: number; stroke: number };
export const CAPTION_STYLE: CaptionStyle = {
  family: '"Noto Sans Arabic", "Noto Kufi Arabic", "Noto Naskh Arabic", "Tahoma", sans-serif',
  weight: 900,
  size: 66,
  stroke: 7,
};

export const Captions: React.FC<{ t: number }> = ({ t }) => {
  const override = (getInputProps() as { captionStyle?: Partial<CaptionStyle> }).captionStyle;
  const style: CaptionStyle = { ...CAPTION_STYLE, ...(override ?? {}) };
  const c = captionAt(t);
  if (!c) return null;
  const u = Math.min(1, (t - c.start) / 0.08);              // a fast settle, no bounce: the tone is calm
  return (
    <div style={{
      position: 'absolute', left: 60, right: 60, top: 1430,
      display: 'flex', justifyContent: 'center', direction: 'rtl',
    }}>
      <span style={{
        fontFamily: style.family, fontWeight: style.weight, fontSize: style.size, lineHeight: 1.3, color: '#fff', textAlign: 'center',
        transform: `translateY(${(1 - u) * 10}px)`, opacity: 0.35 + 0.65 * u,
        WebkitTextStroke: `${style.stroke}px #000`, paintOrder: 'stroke fill', textShadow: '0 5px 16px rgba(0,0,0,0.6)',
      }}>{c.text}</span>
    </div>
  );
};
