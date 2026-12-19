#!/usr/bin/env python3
"""Review a rendered scene against the checks that are built, in one command.

    python3 tools/checks/review.py --video out/scene1.mp4 --shots shots.json [--json-out report.json]

Prints one line per domain with pass or fail, then every failure with its shot, its frame and what is wrong.
Domains not built yet are listed as missing rather than silently skipped.
"""
import argparse, os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
from tools.checks import lib, frozen, captions

BUILT = {'animation.frozen': frozen.check, 'logic.captions': captions.check}
MISSING = {
    'camera.head_in_frame': 'needs the check pass (per-part ID colours) before it can be trusted',
    'camera.jump': 'not built',
    'camera.shot_duration': 'not built',
    'physics.contact_before_force': 'needs the check pass',
    'physics.floating_prop': 'needs the check pass',
    'physics.interpenetration': 'needs the check pass',
    'animation.face_change': 'not built',
    'animation.prop_pop': 'needs the check pass',
    'props.noun_on_screen': 'needs the plan rows and the check pass',
    'logic.location_and_cast': 'needs the plan rows',
    'logic.continuity': 'needs the plan rows',
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--video')
    ap.add_argument('--frames')
    ap.add_argument('--shots', required=True)
    ap.add_argument('--json-out')
    ap.add_argument('--scene')
    args = ap.parse_args()
    shots = lib.shots_from_plan(args.shots)
    frames = lib.extract_frames(args.video) if args.video else sorted(
        os.path.join(args.frames, f) for f in os.listdir(args.frames) if f.endswith('.png'))
    domains = []
    for name, fn in BUILT.items():
        if fn is frozen.check:
            domains.append(fn(frames, shots, lib.shot_at))
        else:
            domains.append(fn(frames, shots, lib.shot_at))
    rep = lib.write_report(domains, args.json_out, args.scene)
    lib.print_report(rep)
    print('not built yet:')
    for k, v in MISSING.items():
        print(f'  {k:28s} {v}')


if __name__ == '__main__':
    main()
