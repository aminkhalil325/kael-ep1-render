#!/usr/bin/env python3
"""Measure how much the picture moves from one frame to the next.

    python3 tools/freeze_measure.py <dir of png frames> <first index> <last index> [label]

The numbers are the review's own criterion: the frame is cut into 32x32 blocks and a block counts as
moving when its mean absolute change is above 3.0. A frame with no such block is a frame where nothing
in the picture moved, which is what review-report-N calls animation.frozen.
"""
import glob
import os
import sys

import numpy as np
from PIL import Image

BLOCK = 32
THRESH = 3.0


WIDTH = 0


def load(path):
    im = Image.open(path).convert('L')
    if WIDTH:
        h = round(WIDTH * im.height / im.width)
        im = im.resize((WIDTH, h), Image.BILINEAR)
    return np.asarray(im, dtype=float)


def moving_blocks(a, b):
    h = (a.shape[0] // BLOCK) * BLOCK
    w = (a.shape[1] // BLOCK) * BLOCK
    d = np.abs(a[:h, :w] - b[:h, :w])
    blocks = d.reshape(h // BLOCK, BLOCK, w // BLOCK, BLOCK).mean(axis=(1, 3))
    return int((blocks > THRESH).sum()), float(blocks.max())


def main():
    if len(sys.argv) < 4:
        print('usage: freeze_measure.py <dir> <first> <last> [label]')
        return 1
    global WIDTH
    dirpath = sys.argv[1]
    first, last = int(sys.argv[2]), int(sys.argv[3])
    label = sys.argv[4] if len(sys.argv) > 4 else dirpath
    WIDTH = int(sys.argv[5]) if len(sys.argv) > 5 else 0
    frames = sorted(glob.glob(os.path.join(dirpath, '*.png')))
    print(f'{label}: {len(frames)} frames in {dirpath}' + (f', measured at width {WIDTH}' if WIDTH else ', measured at native width'))
    print('the review counts a frame as moving if any 32x32 block changes by more than 3.0')
    if len(frames) < 2:
        print('not enough frames to compare')
        return 0
    frozen_run = 0
    worst = 0
    for i in range(max(0, first - 1), min(len(frames) - 1, last)):
        a, b = load(frames[i]), load(frames[i + 1])
        n, mx = moving_blocks(a, b)
        print(f'  {i + 1} -> {i + 2}: mean {np.abs(b - a).mean():.3f}  blocks>3 {n}  max {mx:.2f}')
        if n == 0:
            frozen_run += 1
            worst = max(worst, frozen_run)
        else:
            frozen_run = 0
    print(f'longest run of frames with nothing moving: {worst}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
