"""No frozen stretch: something on screen must change within every 12-15 frames.

A whole-frame mean difference misses the case that matters: a locked-off wide where only the character moves, which
is most of this film. So the picture is cut into 32x32 blocks and a frame counts as moving if ANY block changed by
more than BLOCK_THRESHOLD. A run of MAX_RUN frames with no block moving is a freeze and fails, naming the first frame
of the run and how long it lasted.
"""
import numpy as np
from .lib import Domain

STILL_THRESHOLD = 1.2
BLOCK_THRESHOLD = 3.0
MAX_RUN = 12
BLOCK = 32


def check(stream, shots, shot_at, threshold=BLOCK_THRESHOLD, max_run=MAX_RUN):
    d = Domain('animation.frozen')
    prev = None
    run_start = None
    count = 0
    for i, a in stream:
        count += 1
        a = a.astype(np.int16)
        if prev is not None:
            d_ = np.abs(a - prev)
            h, w = d_.shape
            hb, wb = h // BLOCK, w // BLOCK
            blocks = d_[:hb * BLOCK, :wb * BLOCK].reshape(hb, BLOCK, wb, BLOCK).mean(axis=(1, 3))
            diff = float(blocks.max())
            if diff < threshold:
                if run_start is None:
                    run_start = i - 1
            else:
                if run_start is not None and (i - run_start) >= max_run:
                    s = shot_at(shots, run_start)
                    d.fail(s['shot'] if s else '?', run_start, 'animation.frozen',
                           f'no part of the picture moved for {i - run_start} frames (max {max_run})')
                run_start = None
        prev = a
    if run_start is not None and (count - run_start) >= max_run:
        s = shot_at(shots, run_start)
        d.fail(s['shot'] if s else '?', run_start, 'animation.frozen',
               f'no part of the picture moved for {count - run_start} frames (max {max_run})')
    d.info.update(block_threshold=threshold, block=BLOCK, frames=count)
    return d
