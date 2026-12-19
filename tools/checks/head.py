#!/usr/bin/env python3
"""Head in frame, measured on rendered pixels.

The character is flat line art: a pale face inside a thick black outline. This finds the face as the bright region
bounded by that outline (and by anything darker that crosses it, such as a beam), merges the pieces a dark object
splits it into, then walks up the centre column through the hair to the top of the head. Reaching row 0 on the way
up means the top of the head is outside the frame.

Report: per frame, head height as a share of frame height, the top margin, and a pass or a failure naming the shot
and frame. Thresholds are ours: the top of the head must be at least 2% of frame height inside the frame, and the
head must be between 8% and 60% of frame height (below 8% the character is a dot; above 60% the shot is a crop).

usage: python3 tools/checks/head.py --frames <dir> --fps 30 --shots shots.json [--debug out_dir]
       python3 tools/checks/head.py --video out/scene1.mp4 --shots shots.json
"""
import argparse, json, os, re, subprocess, sys, tempfile
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi

MIN_TOP_MARGIN = 0.02     # share of frame height the head must clear the top edge by
MIN_HEAD = 0.08
MAX_HEAD = 0.60
BRIGHT = 150
MERGE_GAP = 150           # px: pieces of one face split by a darker object closer than this are one face


def frames_from_video(path, fps, workdir):
    os.makedirs(workdir, exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-vsync', '0',
                    os.path.join(workdir, 'f%05d.png')], check=True)
    return sorted(os.path.join(workdir, f) for f in os.listdir(workdir) if f.endswith('.png'))


def face_box(a):
    H, W, _ = a.shape
    lum = a.mean(axis=2)
    bright = lum > BRIGHT
    lab, n = ndi.label(bright)
    boxes = []
    for i, sl in enumerate(ndi.find_objects(lab), start=1):
        if sl is None:
            continue
        area = int((lab[sl] == i).sum())
        if area < 4000:
            continue
        boxes.append([sl[1].start, sl[0].start, sl[1].stop, sl[0].stop, area])
    # merge pieces of one face split by a darker object crossing it
    changed = True
    while changed:
        changed = False
        for i in range(len(boxes)):
            for j in range(i + 1, len(boxes)):
                a1, b1 = boxes[i], boxes[j]
                ox = min(a1[2], b1[2]) - max(a1[0], b1[0])
                ov = min(a1[3], b1[3]) - max(a1[1], b1[1])
                if ox > 0.5 * min(a1[2] - a1[0], b1[2] - b1[0]) and -MERGE_GAP < ov:
                    boxes[i] = [min(a1[0], b1[0]), min(a1[1], b1[1]), max(a1[2], b1[2]), max(a1[3], b1[3]), a1[4] + b1[4]]
                    boxes.pop(j)
                    changed = True
                    break
            if changed:
                break
    cands = [b for b in boxes if 150 < b[3] - b[1] < 950 and 0.10 * W < b[2] - b[0] < 0.85 * W
             and 0.45 < (b[2] - b[0]) / max(1, b[3] - b[1]) < 2.4]
    if not cands:
        return None
    return max(cands, key=lambda b: b[4])


def head_metrics(path):
    a = np.array(Image.open(path).convert('RGB')).astype(int)
    H, W, _ = a.shape
    lum = a.mean(axis=2)
    dark = lum < 60
    box = face_box(a)
    if box is None:
        return None
    x0, y0, x1, y1 = box[:4]
    # cut the face off the body at the neck: first row below the widest row where it narrows to under 45 %
    sub = (lum[y0:y1, x0:x1] > BRIGHT)
    rows = sub.sum(axis=1)
    wmax = int(rows.max()) if rows.size else 0
    wrow = int(np.argmax(rows)) if rows.size else 0
    chin = y1
    for r in range(wrow, rows.size):
        if rows[r] < 0.45 * wmax:
            chin = y0 + r
            break
    cx = x0 + int(np.argmax(rows)) if rows.size else (x0 + x1) // 2
    y = y0
    while y > 0 and dark[y, cx]:
        y -= 1
    top = y + 1
    return dict(top=top, chin=chin, head=chin - top, H=H, W=W, box=(x0, y0, x1, chin), cx=cx)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--frames')
    ap.add_argument('--video')
    ap.add_argument('--shots', required=True, help='json: [{"shot":1,"from":0,"to":58,"name":"..."}]')
    ap.add_argument('--debug')
    ap.add_argument('--json-out')
    args = ap.parse_args()
    shots = json.load(open(args.shots))
    tmp = None
    if args.video:
        tmp = tempfile.mkdtemp(prefix='headframes')
        files = frames_from_video(args.video, 30, tmp)
    else:
        files = sorted(os.path.join(args.frames, f) for f in os.listdir(args.frames) if f.endswith('.png'))
    failures, per_shot, per_frame = [], {}, []
    for order, f in enumerate(files):
        m_num = re.search(r'f(\d+)\.png$', os.path.basename(f))
        idx = int(m_num.group(1)) if m_num else order
        shot = next((s for s in shots if s['from'] <= idx <= s['to']), None)
        name = shot['shot'] if shot else '?'
        m = head_metrics(f)
        if m is None:
            failures.append(dict(shot=name, frame=idx, check='camera.head_in_frame',
                                 message='no head found in frame'))
            continue
        pct = m['head'] / m['H']
        margin = m['top'] / m['H']
        per_frame.append(dict(frame=idx, shot=name, head_pct=round(pct * 100, 1), top_margin=round(margin * 100, 1)))
        s = per_shot.setdefault(name, dict(min_pct=9, max_pct=0, min_margin=9, frames=0))
        s['frames'] += 1
        s['min_pct'] = min(s['min_pct'], pct)
        s['max_pct'] = max(s['max_pct'], pct)
        s['min_margin'] = min(s['min_margin'], margin)
        if margin < MIN_TOP_MARGIN:
            failures.append(dict(shot=name, frame=idx, check='camera.head_in_frame',
                                 message=f'top of head {margin*100:.1f}% from the top edge, needs {MIN_TOP_MARGIN*100:.0f}%',
                                 head_pct=round(pct * 100, 1)))
        if pct < MIN_HEAD or pct > MAX_HEAD:
            failures.append(dict(shot=name, frame=idx, check='camera.head_size',
                                 message=f'head is {pct*100:.1f}% of frame height, outside {MIN_HEAD*100:.0f}-{MAX_HEAD*100:.0f}%',
                                 head_pct=round(pct * 100, 1)))
        if args.debug and idx % 25 == 0:
            os.makedirs(args.debug, exist_ok=True)
            im = Image.open(f).convert('RGB')
            d = ImageDraw.Draw(im)
            d.rectangle(m['box'], outline=(0, 255, 0), width=5)
            d.line([(0, m['top']), (im.width, m['top'])], fill=(255, 0, 0), width=4)
            im.save(os.path.join(args.debug, f'head_{idx:04d}.png'))
    out = dict(check='head_in_frame', frames=len(files), pass_=not failures, failures=failures,
               shots={k: dict(min_pct=round(v['min_pct'] * 100, 1), max_pct=round(v['max_pct'] * 100, 1),
                              min_margin=round(v['min_margin'] * 100, 1), frames=v['frames'])
                      for k, v in per_shot.items()})
    if args.json_out:
        json.dump(out, open(args.json_out, 'w'), indent=1)
    print(f"head_in_frame: {len(failures)} failure(s) over {len(files)} frames")
    for k, v in sorted(out['shots'].items(), key=lambda x: str(x[0])):
        print(f"  shot {k}: head {v['min_pct']}-{v['max_pct']}% of frame, smallest top margin {v['min_margin']}%")
    for f in failures[:12]:
        print(f"  FAIL shot {f['shot']} frame {f['frame']}: {f['message']}")


if __name__ == '__main__':
    main()
