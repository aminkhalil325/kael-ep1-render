#!/usr/bin/env python3
"""Turn the shot plan (shots.json) into the flat shot list the checks expect, and keep what a reviewer needs.

The checks in tools/checks/ want [{"shot": .., "from": frame, "to": frame}] and nothing else. The plan carries more
than that: the line, the beat, who is in shot. This keeps all of it, so a failure can be read against the intention
instead of only against a frame number.

    python3 tools/review/plan_to_shots.py shots.json out/shots_flat.json
"""
import json, sys

plan = json.load(open(sys.argv[1], encoding='utf-8'))
flat = []
for s in plan['shots']:
    flat.append(dict(
        shot=s['number'], scene=s['scene'], from_=s['startFrame'], to_=s['endFrame'],
        from_frame=s['startFrame'], to_frame=s['endFrame'],
        line=s.get('line'), lineText=s.get('lineText'), beat=s.get('beat'),
        him=s.get('him'), place=s.get('place'),
    ))
# the shape tools/checks/lib.py reads: shot / from / to
out = [dict(shot=f['shot'], scene=f['scene'], **{'from': f['from_frame'], 'to': f['to_frame']},
            line=f['line'], beat=f['beat'], him=f['him']) for f in flat]
json.dump(out, open(sys.argv[2], 'w', encoding='utf-8'), indent=1)
print(f'{len(out)} shots written to {sys.argv[2]}')
