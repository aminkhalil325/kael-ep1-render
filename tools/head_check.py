#!/usr/bin/env python3
"""Head height and top-of-head-in-frame, measured on a rendered frame.

STATUS: NOT YET A GATE. Works on shot 6 (f462 of scene 1: head 35.5% of frame,
top cropped, which matches the frame by eye). On shot 7 the face's bright
interior is open to the shirt through the neck, so the component's bottom is
the shirt hem and the chin is wrong. On shot 8 a dark wooden beam crosses the
face and splits the interior, so no head is found at all. Do not use this to
sign off a shot until those two cases are handled.

Method: the character is flat line art, so the face is the bright region
enclosed by the head's black outline. binary_fill_holes(dark) gives the solid
silhouette; the enclosed interiors are fill_holes & ~dark, with no luminance
threshold, so shading across the face does not matter. The topmost head-sized
enclosed interior is taken as the face; walking up the centre column through
the dark hair gives the top of the head, and reaching row 0 means the top is
outside the frame.

Why pixels and not the transform dump: the dump at out/transform_s1.json
reports 33% and "not cropped" for shots 6, 7 and 8 of the same render, and the
pixels say otherwise on shots 6 and 8. The dump is not evidence.

usage: python3 tools/head_check.py frame1.png frame2.png ...
"""
from PIL import Image
import numpy as np, sys
from scipy import ndimage as ndi


def head_metrics(path):
    a = np.array(Image.open(path).convert('RGB')).astype(int)
    H, W, _ = a.shape
    lum = a.mean(axis=2)
    dark = lum < 70
    filled = ndi.binary_fill_holes(dark)
    inner = filled & ~dark
    lab, n = ndi.label(inner)
    cands = []
    for i, sl in enumerate(ndi.find_objects(lab), start=1):
        if sl is None:
            continue
        h = sl[0].stop - sl[0].start
        w = sl[1].stop - sl[1].start
        if h < 150 or w < 100:
            continue
        if not (0.6 < w / h < 2.2):
            continue
        if int((lab[sl] == i).sum()) < 20000:
            continue
        cands.append((sl[0].start, sl[1].start, sl[0].stop, sl[1].stop))
    if not cands:
        return None
    fy0, x0, fy1, x1 = sorted(cands)[0]
    cx = (x0 + x1) // 2
    y = fy0
    while y > 0 and dark[y, cx]:
        y -= 1
    top = y + 1
    return dict(top=top, chin=fy1, head=fy1 - top, H=H, cropped=top <= 2)


if __name__ == '__main__':
    for f in sys.argv[1:]:
        m = head_metrics(f)
        if not m:
            print(f'{f}  no head found')
            continue
        pct = m['head'] / m['H'] * 100
        verdict = 'TOP CROPPED' if m['cropped'] else 'inside'
        print(f"{f}  head {m['head']}px = {pct:.1f}% of frame  "
              f"top margin {m['top'] / m['H'] * 100:.1f}%  {verdict}")
