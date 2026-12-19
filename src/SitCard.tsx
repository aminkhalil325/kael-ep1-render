// Renders a character card on its own, at 2x, so the drawing can be looked at directly instead of inferred through a
// 3D camera. This is the debugging view the seated pass needed: the card is the thing that has to read, not the render.
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, getInputProps } from 'remotion';
import { drawChar, charTexture, CW, CH, OX, OY, CharSpec } from './draw';
import { MOTHER_SPEC } from './VillageSceneB';

export const SitCard: React.FC = () => {
  const [url, setUrl] = useState('');
  const [handle] = useState(() => delayRender('card'));
  useEffect(() => {
    const p0 = getInputProps() as { mounted?: boolean; viaTexture?: boolean };
    const spec: CharSpec = ((getInputProps() as { standing?: boolean }).standing
      ? { ...MOTHER_SPEC } as CharSpec
      : p0.mounted
      ? { ...MOTHER_SPEC, mounted: true, seatDir: 1 } as CharSpec
      : { ...MOTHER_SPEC, sitting: true, bodyY: 65, benchCol: '#6B4A32', propR: 'needle', propL: 'cloth', look: 0.05, headRot: 0.14 } as CharSpec);
    if (p0.viaTexture) {
      // the exact texture the world path builds, not a copy of how it builds it
      const tex = charTexture(spec);
      setUrl((tex.image as HTMLCanvasElement).toDataURL('image/png'));
      continueRender(handle);
      return;
    }
    const c = document.createElement('canvas');
    c.width = CW * 2; c.height = CH * 2;
    const g = c.getContext('2d')!;
    g.fillStyle = '#9a7a52'; g.fillRect(0, 0, c.width, c.height);
    g.scale(2, 2);
    drawChar(g, spec);
    setUrl(c.toDataURL('image/png'));
    continueRender(handle);
  }, [handle]);
  return (
    <AbsoluteFill style={{ backgroundColor: '#9a7a52' }}>
      {url ? <img src={url} width={CW * 2} height={CH * 2} /> : null}
    </AbsoluteFill>
  );
};
export const SITCARD_W = CW * 2, SITCARD_H = CH * 2;
