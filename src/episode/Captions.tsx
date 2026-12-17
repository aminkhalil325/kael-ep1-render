// Arabic captions over the picture. The document's rule: never more than three words on a line, never over a face.
// Timing comes from the VO plan in timeline.ts, so captions follow the take once the take is cut to it.
import React from 'react';
import { captionAt } from './timeline';

const FONT = '"Noto Naskh Arabic", "Segoe UI", "Tahoma", serif';

export const Captions: React.FC<{ t: number }> = ({ t }) => {
  const c = captionAt(t);
  if (!c) return null;
  const u = Math.min(1, (t - c.start) / 0.08);              // a fast settle, no bounce: the tone is calm
  return (
    <div style={{
      position: 'absolute', left: 60, right: 60, top: 1430,
      display: 'flex', justifyContent: 'center', direction: 'rtl',
    }}>
      <span style={{
        fontFamily: FONT, fontSize: 62, lineHeight: 1.35, color: '#fff', textAlign: 'center',
        transform: `translateY(${(1 - u) * 10}px)`, opacity: 0.35 + 0.65 * u,
        WebkitTextStroke: '10px #000', paintOrder: 'stroke fill', textShadow: '0 4px 14px rgba(0,0,0,0.55)',
      }}>{c.text}</span>
    </div>
  );
};
