#!/usr/bin/env python3
"""Review a rendered scene against the checks that are built, in one command.

    python3 tools/checks/review.py --video out/scene1.mp4 --shots shots.json --scene 1 [--json-out r.json]

Prints one line per domain with pass or fail, then every failure with its shot, frame and what is wrong. Domains not
built yet are printed as missing, never silently skipped.
"""
import argparse, os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
from tools.checks import lib, frozen, captions

# The frozen check reads the film at full width: its 32x32 block threshold of 3.0 was calibrated on 1080-wide frames,
# and at the 540 the other checks use a slow push sits right on that number - which is how six calm stretches were
# reported as frozen while the film's own frames were moving 40 to 200 blocks per pair. Captions stay at 540; they do
# not measure motion.
BUILT = [('animation.frozen', frozen.check, 1080), ('logic.captions', captions.check, 540)]
MISSING = {
    'camera.head_in_frame': 'needs the ID pass',
    'camera.body_in_frame': 'needs the ID pass',
    'camera.caption_over_face': 'needs the ID pass',
    'camera.speed_bands': 'to build (transform data)',
    'camera.no_interpolation': 'to build (transform data)',
    'camera.coverage_variety': 'to build (plan rows)',
    'camera.lock_vs_action': 'to build (transform data + plan)',
    'animation.face_swap': 'to build (face track data)',
    'animation.face_inside_shot': 'to build (face track data)',
    'animation.two_faces': 'built in density_check.mjs, to fold in here',
    'animation.weight': 'to build (transform data)',
    'physics.settle': 'to build (transform data)',
    'physics.contact': 'needs the ID pass',
    'physics.floating': 'needs the ID pass',
    'physics.overlap': 'needs the ID pass',
    'physics.prop_follows': 'needs the ID pass',
    'physics.arc': 'to build (transform data)',
    'animation.prop_pop': 'needs the ID pass',
    'logic.places_built': 'to build (plan rows)',
    'logic.cast_density': 'to build (plan rows)',
    'logic.master_match': 'to build (document text)',
    'logic.lines_verbatim': 'to build (document text)',
    'logic.caption_words': 'to build (line data)',
    'logic.caption_font': 'to build (rendered glyph check)',
    'sound.cut_on_onset': 'to build (cuts + line times)',
    'sound.no_gap': 'to build (mix audio)',
    'sound.files_present': 'to build (slots + licence rows)',
    'tech.clock_regenerated': 'to build (regenerate + diff)',
    'tech.rebase': 'to build (workflow file)',
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--video', required=True)
    ap.add_argument('--shots', required=True)
    ap.add_argument('--json-out')
    ap.add_argument('--scene')
    args = ap.parse_args()
    shots = lib.shots_from_plan(args.shots)
    domains = []
    for name, fn, width in BUILT:
        # one broken check must not delete the whole review. A crash becomes a reported failure that says so, and the
        # other checks still run and still write their rows.
        try:
            domains.append(fn(lib.stream_frames(args.video, width=width), shots, lib.shot_at))
        except Exception as e:  # noqa: BLE001 - the point is to catch anything a check can throw
            import traceback
            d = lib.Domain(name)
            d.fail('?', 0, name, f'the check itself crashed: {type(e).__name__}: {e}')
            d.info['traceback'] = traceback.format_exc()[-1500:]
            domains.append(d)
            print(f'!! {name} crashed: {type(e).__name__}: {e}')
    rep = lib.write_report(domains, args.json_out, args.scene)
    lib.print_report(rep)
    print(f'not built yet: {len(MISSING)}')
    for k, v in MISSING.items():
        print(f'  {k:26s} {v}')


if __name__ == '__main__':
    main()
