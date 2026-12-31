#!/usr/bin/env python3
"""A face cut by the frame edge, found on the dense frames.

The head check in tools/checks/head.py measures the TOP edge only. The defect that shipped in scene 7 was a face cut by
the LEFT edge, which nothing was looking for. This looks at all four edges on every dense frame.

A face in this film is a warm near-white region: bright, and with red at least as high as blue, which is what separates
it from the blue sky and the tan sand. Components under MIN_AREA are ignored so caption strokes and glints do not count.

    python3 tools/review/edges.py --dir out/dense --out out/report/edges.json
"""
import argparse, json, pathlib
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ap = argparse.ArgumentParser()
ap.add_argument('--dir', default='out/dense')
ap.add_argument('--out', default='out/report/edges.json')
ap.add_argument('--min-area', type=int, default=3000)
ap.add_argument('--touch', type=int, default=4, help='pixels: how close to the edge counts as touching')
a = ap.parse_args()

root = pathlib.Path(a.dir)
index = {r['path']: r for r in json.load(open(root / 'index.json', encoding='utf-8'))}
failures, looked = [], 0
for p in sorted(root.glob('scene*/f*.jpg')):
    looked += 1
    im = np.asarray(Image.open(p).convert('RGB')).astype(np.int16)
    R, G, B = im[:, :, 0], im[:, :, 1], im[:, :, 2]
    pale = (R > 195) & (G > 185) & (B > 170) & (R >= B - 5)
    lab, n = ndi.label(pale)
    H, W = pale.shape
    for i, sl in enumerate(ndi.find_objects(lab), start=1):
        if sl is None:
            continue
        area = int((lab[sl] == i).sum())
        if area < a.min_area:
            continue
        y0, y1 = sl[0].start, sl[0].stop
        x0, x1 = sl[1].start, sl[1].stop
        sides = []
        if x0 <= a.touch: sides.append('left')
        if x1 >= W - a.touch: sides.append('right')
        if y0 <= a.touch: sides.append('top')
        if y1 >= H - a.touch: sides.append('bottom')
        if not sides:
            continue
        row = index.get(str(p.relative_to(root)), {})
        failures.append(dict(frame=row.get('frame'), seconds=row.get('seconds'), scene=row.get('scene'),
                             shot=row.get('shot'), check='camera.face_at_edge', sides=sides,
                             area=area, box=[int(x0), int(y0), int(x1), int(y1)],
                             file=str(p.relative_to(root)),
                             message=f'a pale face-sized region ({area} px) is cut by the {" and ".join(sides)} edge'))
out = dict(check='face_at_edge', frames=looked, pass_=not failures, failures=failures)
pathlib.Path(a.out).parent.mkdir(parents=True, exist_ok=True)
json.dump(out, open(a.out, 'w', encoding='utf-8'), indent=1)
print(f'face_at_edge: {len(failures)} candidate(s) over {looked} dense frames')
for f in failures[:20]:
    print(f"  frame {f['frame']} scene {f['scene']} shot {f['shot']}: {f['message']}")
