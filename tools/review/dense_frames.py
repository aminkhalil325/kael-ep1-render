#!/usr/bin/env python3
"""Every half second of the film as an image, sorted into scene folders so it can be walked scene by scene.

    python3 tools/review/dense_frames.py --video film.mp4 --out out/dense

Writes out/dense/sceneN/fNNNN_tSSS.S.jpg and out/dense/index.json (one row per frame: frame, seconds, scene, shot).
Frames are cut from the finished file, not re-rendered, so what is reviewed is what he watched.
"""
import argparse, json, os, pathlib, subprocess, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2]))
from tools.review.scenes import scene_of_frame

ap = argparse.ArgumentParser()
ap.add_argument('--video', required=True)
ap.add_argument('--out', default='out/dense')
ap.add_argument('--step', type=float, default=0.5)
ap.add_argument('--fps', type=int, default=30)
ap.add_argument('--shots', default='shots.json')
a = ap.parse_args()

root = pathlib.Path(a.out)
(root / 'all').mkdir(parents=True, exist_ok=True)
# one frame every half second, straight out of ffmpeg, no re-encode of the picture beyond the jpeg itself
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a.video, '-vf', f'fps={1/a.step:g}', '-q:v', '3',
                str(root / 'all' / 'f%04d.jpg')], check=True)
files = sorted((root / 'all').glob('f*.jpg'))
plan = json.load(open(a.shots, encoding='utf-8'))['shots']

rows = []
for k, f in enumerate(files):
    frame = round(k * a.step * a.fps)
    scene = scene_of_frame(frame, a.fps)
    shot = next((s for s in plan if s['startFrame'] <= frame <= s['endFrame']), None)
    d = root / f'scene{scene}'
    d.mkdir(exist_ok=True)
    name = f'f{frame:04d}_t{frame/a.fps:06.2f}.jpg'
    os.replace(f, d / name)
    rows.append(dict(frame=frame, seconds=round(frame / a.fps, 2), scene=scene,
                     shot=shot['number'] if shot else None,
                     path=f'scene{scene}/{name}'))
(root / 'all').rmdir()
json.dump(rows, open(root / 'index.json', 'w', encoding='utf-8'), indent=1)
print(f'{len(rows)} frames written under {root}, {len(set(r["scene"] for r in rows))} scenes')
for s in sorted(set(r['scene'] for r in rows)):
    print(f'  scene {s}: {sum(1 for r in rows if r["scene"] == s)} frames')
