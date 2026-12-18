// Cairo Bold: the face Amin asked for by name, at the real 700 weight.
// The file was fetched from Google Fonts' own CSS API for family=Cairo:wght@700 and committed to public/fonts, so the
// render never needs the network and never gets a synthesised bold. That matters in Arabic: a faux bold thickens every
// stroke evenly, closes the counters and smears the dots, and it is not the face he asked for.
import { useEffect, useState } from 'react';
import { continueRender, delayRender, staticFile } from 'remotion';

const FAMILY = 'Cairo';
let injected = false;

const css = () => `
@font-face{font-family:'Cairo';font-style:normal;font-weight:700;font-display:block;
  src:url('${staticFile('fonts/Cairo-Bold-arabic.woff2')}') format('woff2');
  unicode-range:U+0600-06FF,U+0750-077F,U+0870-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC;}
@font-face{font-family:'Cairo';font-style:normal;font-weight:700;font-display:block;
  src:url('${staticFile('fonts/Cairo-Bold-latin.woff2')}') format('woff2');
  unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+2000-206F,U+20AC,U+2122;}`;

/** Injects the face and holds the frame until it is loaded, so no frame renders in a fallback. */
export const useCairo = (): string => {
  const [handle] = useState(() => delayRender('Cairo Bold'));
  useEffect(() => {
    if (!injected) {
      const el = document.createElement('style');
      el.id = 'cairo-bold';
      el.textContent = css();
      document.head.appendChild(el);
      injected = true;
    }
    const done = () => continueRender(handle);
    Promise.all([
      document.fonts.load('700 64px Cairo', 'م'),
      document.fonts.load('700 64px Cairo', 'A'),
    ]).then(done).catch(done);
  }, [handle]);
  return FAMILY;
};

export const CAIRO_STACK = `'Cairo', 'Noto Naskh Arabic', 'Noto Sans Arabic', sans-serif`;
