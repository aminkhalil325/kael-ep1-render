"""Captions match their line and their frame window.

The caption block sits in a fixed band of the frame. For each frame this measures how much near-white ink is in that
band, which is the caption and nothing else, then checks two things: a caption is on screen during every line's
window and not outside one, and the caption changes at a line boundary rather than in the middle of a line.

The line windows come from src/episode/measured.ts, the same file the renderer reads, so the check is against the
timing that was actually rendered.
"""
import re
import numpy as np
from PIL import Image
from .lib import Domain

BAND_TOP = 0.68       # share of frame height
BAND_BOTTOM = 0.92
INK = 200             # near-white ink
MIN_INK = 400         # pixels of ink that count as a caption on screen
TOL = 3               # frames of slack at each end of a line window


def lines_from_measured(path='src/episode/measured.ts', fps=30):
    src = open(path).read()
    out = []
    for m in re.finditer(r'\{ n: (\d+), scene: (\d+), start: ([\d.]+), end: ([\d.]+) \}', src):
        n, scene, a, b = int(m.group(1)), int(m.group(2)), float(m.group(3)), float(m.group(4))
        out.append(dict(n=n, scene=scene, from_frame=round(a * fps), to_frame=round(b * fps)))
    return out


def check(frames, shots, shot_at, lines=None):
    d = Domain('logic.captions')
    lines = lines or lines_from_measured()
    prev_ink = None
    for i, f in enumerate(frames):
        a = np.asarray(Image.open(f).convert('L'))
        H = a.shape[0]
        band = a[int(BAND_TOP * H):int(BAND_BOTTOM * H), :]
        ink = int((band > INK).sum())
        on = ink >= MIN_INK
        line = next((l for l in lines if l['from_frame'] - TOL <= i <= l['to_frame'] + TOL), None)
        s = shot_at(shots, i)
        if line and not on:
            d.fail(s['shot'] if s else '?', i, 'logic.caption_missing',
                   f'line {line["n"]} is running but no caption is on screen (ink {ink})')
        if on and not line:
            d.fail(s['shot'] if s else '?', i, 'logic.caption_extra',
                   f'caption on screen with no line running (ink {ink})')
        if prev_ink is not None and line and prev_ink:
            changed = abs(ink - prev_ink) > max(120, 0.12 * max(ink, prev_ink))
            if changed and i - line['from_frame'] > TOL:
                d.fail(s['shot'] if s else '?', i, 'logic.caption_midline_change',
                       f'caption changed inside line {line["n"]} (ink {prev_ink} -> {ink})')
        prev_ink = ink if on else 0
    d.info['lines'] = len(lines)
    d.info['band'] = [BAND_TOP, BAND_BOTTOM]
    return d
