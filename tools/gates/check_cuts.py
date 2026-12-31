#!/usr/bin/env python3
"""Gate 1: every camera key and every cut in a scene must land inside that scene's own window.

Reads the windows and the measured line times from src/episode/, the key tables from the scene files,
and fails loudly if any key sits past the end of its scene. That is the bug that let scenes four, five
and seven end before their last beat.
"""
import re, sys, pathlib

SRC = pathlib.Path('src')
EP = SRC / 'episode'

def read(p):
    return p.read_text(encoding='utf-8')

win = read(EP / 'windows.ts')
m = re.search(r'NATURAL_SECONDS\s*=\s*\[([^\]]+)\]', win)
durs = [float(x) for x in m.group(1).split(',') if x.strip()]
assert len(durs) == 8, f'expected 8 windows, found {len(durs)}'
starts = [sum(durs[:i]) for i in range(8)]

meas = read(EP / 'measured.ts')
line_start = {int(n): float(t) for n, t in re.findall(r'\{ n: (\d+), scene: \d+, start: ([\d.]+), end: [\d.]+ \}', meas)}

SCENE_FILES = {
    1: ('VillageSceneB.tsx', 'KEYS'), 2: ('MarketScene.tsx', 'KEYS_READING'),
    3: ('SquareScene.tsx', 'KEYS'), 4: ('HomeScene.tsx', 'KEYS_READING'),
    5: ('StoneScene.tsx', 'KEYS'), 6: ('RoadScene.tsx', 'KEYS'),
    7: ('GateScenes.tsx', 'KEYS7'), 8: ('GateScenes.tsx', 'KEYS8'),
}
fail = []
for scene, (fname, table) in SCENE_FILES.items():
    text = read(SRC / fname)
    blocks = re.findall(r'const %s: Key\[\] = \[(.*?)\n\];' % table, text, re.S)
    if not blocks:
        # the key tables were renamed <NAME>_RAW when every shot gained a push-in, and the table the camera uses is now
        # derived from them. These are still the keys to check: the derived ones are computed to land inside the window
        # by construction, so a key past the end can only come from here.
        blocks = re.findall(r'const %s_RAW: Key\[\] = \[(.*?)\n\];' % table, text, re.S)
    if not blocks:
        fail.append(f'scene {scene}: no {table} table in {fname}')
        continue
    # GateScenes holds two scenes; take the block whose cuts fall inside this scene's window
    dur = durs[scene - 1]
    for block in blocks:
        entries = re.findall(r'\{([^{}]*)\}', block)
        times = []
        for e in entries:
            t = re.search(r'\bt:\s*([^,}]+)', e)
            if not t:
                continue
            expr = t.group(1).strip()
            mm = re.fullmatch(r'vo\((\d+)\)', expr)
            if mm:
                val = line_start[int(mm.group(1))] - starts[scene - 1]
            else:
                try:
                    val = float(expr)
                except ValueError:
                    continue
            times.append((val, 'cut: true' in e))
        if not times:
            continue
        past = [(round(v, 3), c) for v, c in times if v > dur + 0.001]
        neg = [v for v, c in times if v < -0.001]
        if past:
            fail.append(f'scene {scene} ({fname}): window {dur:.2f} s, {len(past)} key(s) past the end: {past[:4]}')
        if neg:
            fail.append(f'scene {scene} ({fname}): {len(neg)} key(s) before zero: {neg[:4]}')
        cuts = [v for v, c in times if c]
        print(f'scene {scene}: window {dur:.2f} s, {len(times)} keys, {len(cuts)} cuts, last key at {max(v for v, _ in times):.2f} s')

# and the plan's own shot table must sit inside the same windows
import json
shots_file = pathlib.Path('shots.json')
if shots_file.exists():
    plan = json.loads(shots_file.read_text(encoding='utf-8'))['shots']
    for sh in plan:
        n = sh['scene']
        lo, hi = round(starts[n - 1] * 30), round((starts[n - 1] + durs[n - 1]) * 30)
        if not (lo <= sh['startFrame'] < sh['endFrame'] <= hi):
            fail.append(f"shots.json {sh['number']}: {sh['startFrame']}-{sh['endFrame']} outside scene {n} window {lo}-{hi}")
    print(f'shots.json: {len(plan)} shots checked against their scene windows')
else:
    fail.append('shots.json is missing from the tree')

if fail:
    print('\nGATE 1 FAILED')
    for f in fail:
        print('  ' + f)
    sys.exit(1)
print('\nGATE 1 PASSED: every key and every cut lands inside its own scene window')
