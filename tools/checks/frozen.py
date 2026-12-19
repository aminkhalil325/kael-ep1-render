"""No frozen stretch: something on screen must change within every 12-15 frames.

Measured on the rendered frames: mean absolute difference between consecutive frames over the whole picture. A run
of MAX_RUN frames whose difference stays under STILL_THRESHOLD is a freeze and fails, naming the first frame of the
run and how long it lasted.
"""
import numpy as np
from PIL import Image
from .lib import Domain

STILL_THRESHOLD = 1.2   # mean abs difference in 0-255 levels between consecutive frames
MAX_RUN = 12            # frames


def check(frames, shots, shot_at, threshold=STILL_THRESHOLD, max_run=MAX_RUN):
    d = Domain('animation.frozen')
    prev = None
    run_start = None
    for i, f in enumerate(frames):
        a = np.asarray(Image.open(f).convert('L'), dtype=np.int16)
        if prev is not None:
            diff = float(np.abs(a - prev).mean())
            if diff < threshold:
                if run_start is None:
                    run_start = i - 1
            else:
                if run_start is not None and (i - run_start) >= max_run:
                    s = shot_at(shots, run_start)
                    d.fail(s['shot'] if s else '?', run_start,
                           'animation.frozen',
                           f'nothing moved for {i - run_start} frames (max {max_run})')
                run_start = None
        prev = a
    if run_start is not None and (len(frames) - run_start) >= max_run:
        s = shot_at(shots, run_start)
        d.fail(s['shot'] if s else '?', run_start, 'animation.frozen',
               f'nothing moved for {len(frames) - run_start} frames (max {max_run})')
    d.info['threshold'] = threshold
    return d
