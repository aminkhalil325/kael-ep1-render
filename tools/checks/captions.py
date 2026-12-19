"""Captions match their line and their frame window, and swap hard rather than fading.

The caption state is about three words and changes roughly twice a second inside a line, so a change inside a line is
correct and is not what this checks. What it checks: a caption is on screen for at least PRESENCE of the frames of
every line; a caption does not sit on screen when no line is running; and a caption change is a single-frame swap, so
no state lingers between two values the way a fade or a typewriter would.

The caption block sits in a fixed band of the frame. For each frame this measures near-white ink in that band, which
is the caption and nothing else, then checks: a caption is on screen during every line window and not outside one,
and the caption changes on a line boundary rather than inside a line, in one frame rather than over several.

Line windows come from src/episode/measured.ts, the file the renderer reads, so the check is against the timing that
was actually rendered.
"""
import re
import numpy as np
from .lib import Domain

BAND_TOP = 0.68
BAND_BOTTOM = 0.92
INK = 200
MIN_INK = 25          # ink pixels at 540 px wide; about 400 at full resolution
TOL = 3
PRESENCE = 0.85        # share of a line's frames that must carry a caption
MIN_STATE = 4          # a caption state shorter than this is a fade or a typewriter, not a swap


def lines_from_measured(path='src/episode/measured.ts', fps=30):
    src = open(path).read()
    out = []
    for m in re.finditer(r'\{ n: (\d+), scene: (\d+), start: ([\d.]+), end: ([\d.]+) \}', src):
        out.append(dict(n=int(m.group(1)), scene=int(m.group(2)),
                        from_frame=round(float(m.group(3)) * fps), to_frame=round(float(m.group(4)) * fps)))
    return out


def check(stream, shots, shot_at, lines=None):
    d = Domain('logic.captions')
    lines = lines or lines_from_measured()
    prev_ink = 0
    count = 0
    cover = {}
    gap = 0
    state_len = 0
    for i, a in stream:
        count += 1
        H = a.shape[0]
        band = a[int(BAND_TOP * H):int(BAND_BOTTOM * H), :]
        ink = int((band > INK).sum())
        on = ink >= MIN_INK
        line = next((l for l in lines if l['from_frame'] - TOL <= i <= l['to_frame'] + TOL), None)
        s = shot_at(shots, i)
        if line:
            cover[line['n']] = cover.get(line['n'], [0, 0])
            cover[line['n']][1] += 1
            if on:
                cover[line['n']][0] += 1
        if on and not line:
            gap += 1
            if gap == 7:
                s = shot_at(shots, i)
                d.fail(s['shot'] if s else '?', i, 'logic.caption_extra',
                       f'caption on screen for 7 frames with no line running (ink {ink})')
        else:
            gap = 0
        # a state shorter than MIN_STATE frames means the caption is fading or typing, not swapping
        if on and prev_ink and abs(ink - prev_ink) > max(12, 0.15 * max(ink, prev_ink)):
            if state_len and state_len < MIN_STATE:
                s = shot_at(shots, i)
                d.fail(s['shot'] if s else '?', i, 'logic.caption_swap',
                       f'caption state lasted {state_len} frames before changing (min {MIN_STATE})')
            state_len = 0
        elif on:
            state_len += 1
        prev_ink = ink if on else 0
    for n, (got, total) in cover.items():
        if total and got / total < PRESENCE:
            ln = next((l for l in lines if l['n'] == n), None)
            s = shot_at(shots, ln['from_frame']) if ln else None
            d.fail(s['shot'] if s else '?', ln['from_frame'] if ln else 0, 'logic.caption_missing',
                   f'line {n} has a caption on only {got}/{total} frames ({got/total*100:.0f}%, needs {PRESENCE*100:.0f}%)')
    d.info.update(lines=len(lines), band=[BAND_TOP, BAND_BOTTOM], frames=count, presence=PRESENCE)
    return d
