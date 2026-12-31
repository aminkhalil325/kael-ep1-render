#!/usr/bin/env python3
"""One row per frame, for every frame of the film, with the method named for each metric.

    python3 tools/review/frame_measures.py --video film.mp4 --out out/frame_measures.csv --summary out/summary.json

The quad review asks for a per-frame verdict table from every automated measure that can be run on each frame, and for
the method behind each number. This is that table. Frames are streamed from the finished encode at native size, so the
numbers describe the file he watches, not a re-render.

Metrics, and exactly how each is measured:

  brightness   mean of the luma channel, Rec.601 (0.299R + 0.587G + 0.114B), 0-255
  saturation   mean HSV saturation times 100, computed on the same frame
  edge_density percent of pixels whose Sobel gradient magnitude exceeds EDGE_THRESHOLD (60 of 1020)
  motion       mean absolute luma difference against the previous frame, 0-255; frame 0 is blank by definition
  uniform      share of pixels within 2 of the frame's own mean luma, a flat or black frame scores near 1.0

None of these is the Zeej reference measurement. The inherited targets (motion 6.84, first 1.5 s about 12, brightness
about 70, saturation 52, edge density 10.1) were measured on other films by a method that is not recorded, so the
comparison is indicative and the report says so.
"""
import argparse, csv, json, subprocess
import numpy as np

EDGE_THRESHOLD = 60.0

ap = argparse.ArgumentParser()
ap.add_argument('--video', required=True)
ap.add_argument('--out', default='out/frame_measures.csv')
ap.add_argument('--summary', default='out/frame_measures_summary.json')
ap.add_argument('--fps', type=int, default=30)
a = ap.parse_args()

W, H = 1080, 1920
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', a.video, '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-'],
                     stdout=subprocess.PIPE)
size = W * H * 3
prev = None
rows = []
i = 0
while True:
    buf = p.stdout.read(size)
    if len(buf) < size:
        break
    f = np.frombuffer(buf, dtype=np.uint8).reshape(H, W, 3).astype(np.float32)
    r, g, b = f[:, :, 0], f[:, :, 1], f[:, :, 2]
    luma = 0.299 * r + 0.587 * g + 0.114 * b
    mx = f.max(axis=2)
    mn = f.min(axis=2)
    sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0.0)
    gy, gx = np.gradient(luma)
    edges = np.hypot(gx, gy) > EDGE_THRESHOLD
    if prev is None:
        motion = 0.0
    else:
        motion = float(np.abs(luma - prev).mean())
    prev = luma
    mean = float(luma.mean())
    rows.append(dict(frame=i, seconds=round(i / a.fps, 3),
                     brightness=round(mean, 2),
                     saturation=round(float(sat.mean()) * 100, 2),
                     edge_density=round(float(edges.mean()) * 100, 2),
                     motion=round(motion, 3),
                     uniform=round(float((np.abs(luma - mean) <= 2).mean()), 3)))
    i += 1
p.stdout.close()
p.wait()

with open(a.out, 'w', newline='', encoding='utf-8') as fh:
    w = csv.DictWriter(fh, fieldnames=list(rows[0].keys()))
    w.writeheader()
    w.writerows(rows)

first90 = [r['motion'] for r in rows[:45]]
summary = dict(
    frames=len(rows), fps=a.fps,
    method=dict(brightness='mean Rec.601 luma, 0-255',
                saturation='mean HSV saturation x100',
                edge_density='percent of pixels with Sobel magnitude > 60',
                motion='mean absolute luma difference vs previous frame, 0-255',
                uniform='share of pixels within 2 of the frame mean luma'),
    measured=dict(
        motion_mean=round(float(np.mean([r['motion'] for r in rows[1:]])), 3),
        motion_first_1_5s=round(float(np.mean(first90)), 3),
        brightness_mean=round(float(np.mean([r['brightness'] for r in rows])), 2),
        saturation_mean=round(float(np.mean([r['saturation'] for r in rows])), 2),
        edge_density_mean=round(float(np.mean([r['edge_density'] for r in rows])), 2),
        uniform_frames=[r['frame'] for r in rows if r['uniform'] > 0.95][:200],
        darkest_frame=min(rows, key=lambda r: r['brightness'])['frame'],
        brightest_frame=max(rows, key=lambda r: r['brightness'])['frame'],
    ),
    targets=dict(source='inherited from the earlier Zeej reference films, not measured from Kael; method not recorded',
                 motion=6.84, motion_first_1_5s=12, brightness=70, saturation=52, edge_density=10.1),
)
json.dump(summary, open(a.summary, 'w', encoding='utf-8'), indent=1)
print(json.dumps(summary['measured'], indent=1))
print(f'{len(rows)} rows written to {a.out}')
