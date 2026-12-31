#!/usr/bin/env python3
"""A face cut by the frame edge, found on the dense frames.

The head check in tools/checks/head.py measures the TOP edge only. The defect that shipped in scene 7 was a face cut by
the LEFT edge, which nothing was looking for. This looks at all four edges on every dense frame.

Version 2: version 1 called any pale region a face, so a wall, a floor and the sky all fired and the list was 268
guesses. This one requires the region to look like a drawn face before it is reported:

  - pale and warm (a face in this film is near-white with red at least as high as blue, which separates it from the blue
    sky and the tan sand), inside a plausible size band for a head in a 1080x1920 frame;
  - roughly face-shaped: taller than it is wide, within a band;
  - carrying dark ink inside it: at least one eye, mouth or brow mark. A wall, a doorway and the sky carry none.

Anything it rejects is counted by reason and printed, so a short list is a measurement and not a silence.

    python3 tools/review/edges.py --dir out/dense --out out/report/edges.json
"""
import argparse, json, pathlib
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ap = argparse.ArgumentParser()
ap.add_argument('--dir', default='out/dense')
ap.add_argument('--out', default='out/report/edges.json')
ap.add_argument('--min-area', type=int, default=6000, help='px: smaller than this cannot be a head at this size')
ap.add_argument('--max-area-share', type=float, default=0.18, help='share of the frame: bigger than this is scenery')
ap.add_argument('--touch', type=int, default=4, help='pixels: how close to the edge counts as touching')
ap.add_argument('--min-ink', type=int, default=2, help='dark marks required inside the region: one is a sand patch')
a = ap.parse_args()

root = pathlib.Path(a.dir)
index = {r['path']: r for r in json.load(open(root / 'index.json', encoding='utf-8'))}
failures, looked = [], 0
rejects = {'size': 0, 'shape': 0, 'no ink': 0, 'not at an edge': 0}
for p in sorted(root.glob('scene*/f*.jpg')):
    looked += 1
    im = np.asarray(Image.open(p).convert('RGB')).astype(np.int16)
    R, G, B = im[:, :, 0], im[:, :, 1], im[:, :, 2]
    H, W = R.shape
    pale = (R > 195) & (G > 185) & (B > 170) & (R >= B - 5)
    ink = (R < 120) & (G < 120) & (B < 120)
    lab, n = ndi.label(pale)
    for i, sl in enumerate(ndi.find_objects(lab), start=1):
        if sl is None:
            continue
        comp = lab[sl] == i
        area = int(comp.sum())
        if area < a.min_area or area > a.max_area_share * H * W:
            rejects['size'] += 1
            continue
        y0, y1 = sl[0].start, sl[0].stop
        x0, x1 = sl[1].start, sl[1].stop
        w, h = x1 - x0, y1 - y0
        if h <= 0 or w / h < 0.42 or w / h > 1.9:
            rejects['shape'] += 1
            continue
        sides = []
        if x0 <= a.touch: sides.append('left')
        if x1 >= W - a.touch: sides.append('right')
        if y0 <= a.touch: sides.append('top')
        if y1 >= H - a.touch: sides.append('bottom')
        if not sides:
            rejects['not at an edge'] += 1
            continue
        sub = ink[y0:y1, x0:x1]
        ilab, inum = ndi.label(sub)
        marks = 0
        for j, isl in enumerate(ndi.find_objects(ilab), start=1):
            if isl is None:
                continue
            ia = int((ilab[isl] == j).sum())
            if ia < 0.004 * area or ia > 0.55 * area:
                continue
            marks += 1
        if marks < a.min_ink:
            rejects['no ink'] += 1
            continue
        row = index.get(str(p.relative_to(root)), {})
        failures.append(dict(frame=row.get('frame'), seconds=row.get('seconds'), scene=row.get('scene'),
                             shot=row.get('shot'), check='camera.face_at_edge', sides=sides,
                             area=area, box=[int(x0), int(y0), int(x1), int(y1)], marks=marks,
                             file=str(p.relative_to(root)),
                             message=f'a face ({w}x{h} px, {marks} dark mark(s)) is cut by the {" and ".join(sides)} edge'))
out = dict(check='face_at_edge', frames=looked, pass_=not failures, rejected=rejects, failures=failures)
pathlib.Path(a.out).parent.mkdir(parents=True, exist_ok=True)
json.dump(out, open(a.out, 'w', encoding='utf-8'), indent=1)
print(f'face_at_edge: {len(failures)} face(s) cut by an edge over {looked} dense frames')
print(f'  rejected: {rejects}')
for f in failures[:20]:
    print(f"  frame {f['frame']} scene {f['scene']} shot {f['shot']}: {f['message']}")
