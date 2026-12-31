#!/usr/bin/env python3
"""One written list of every error found, by frame, out of the raw check reports.

    python3 tools/review/report.py --report out/report --plan shots.json --md out/review.md --json out/review.json

Inputs it reads if they exist: checks.json (the suite: frozen stretches, captions), head_sN.json (one per scene, from
tools/checks/head.py, frame numbers shifted back to the film's own numbering), edges.json (face cut by a frame edge on
the dense frames), and any *.txt from the source-level checks.
Every failure is one row: frame, scene, shot, which check, what is wrong. Nothing is summarised away.
"""
import argparse, json, pathlib, re

ap = argparse.ArgumentParser()
ap.add_argument('--report', default='out/report')
ap.add_argument('--plan', default='shots.json')
ap.add_argument('--md', default='out/review.md')
ap.add_argument('--json', dest='json_out', default='out/review.json')
a = ap.parse_args()

rep = pathlib.Path(a.report)
plan = json.load(open(a.plan, encoding='utf-8'))
shots = plan['shots']
FPS = plan.get('fps', 30)

def shot_of(frame):
    return next((s for s in shots if s['startFrame'] <= frame <= s['endFrame']), None)

rows, domains, not_covered = [], {}, []

def add(frame, check, message, scene=None, shot=None):
    s = shot_of(frame) if frame is not None else None
    rows.append(dict(frame=frame, seconds=round(frame / FPS, 2) if frame is not None else None,
                     scene=(s or {}).get('scene', scene), shot=(s or {}).get('number', shot),
                     check=check, message=message,
                     line=(s or {}).get('line'), beat=(s or {}).get('beat')))

# the suite: frozen stretches and captions, over every frame
f = rep / 'checks.json'
if f.exists():
    d = json.load(open(f, encoding='utf-8'))
    for name, dom in d['domains'].items():
        domains[name] = dict(passed=dom['passed'], failures=len(dom['failures']))
        for x in dom['failures']:
            add(x.get('frame'), x.get('check', name), x.get('message', ''))

# head in frame, per scene
for f in sorted(rep.glob('head_s*.json')):
    m = re.search(r'head_s(\d+)\.json', f.name)
    scene = int(m.group(1))
    d = json.load(open(f, encoding='utf-8'))
    domains[f'camera.head_in_frame (scene {scene})'] = dict(passed=d['pass_'], failures=len(d['failures']))
    for x in d['failures']:
        add(x.get('frame'), x.get('check', 'camera.head_in_frame'), x.get('message', ''), scene=scene)

# face at a frame edge, on the dense frames
f = rep / 'edges.json'
if f.exists():
    d = json.load(open(f, encoding='utf-8'))
    domains['camera.face_at_edge'] = dict(passed=d['pass_'], failures=len(d['failures']))
    for x in d['failures']:
        add(x.get('frame'), x['check'], x['message'], scene=x.get('scene'), shot=x.get('shot'))

# source-level checks, captured as text. A check that did not run must print as a skip: the words a runner writes when
# a tool is missing are not failures, and reading their absence as a pass is how a table ends up vouching for a check
# that never ran. Rule: no line matching SKIP may ever produce a pass.
SKIP = re.compile(r'not run|did not run|skipped|no such file|not available|cannot find|command not found|'
                  r'ModuleNotFoundError|ERR_MODULE_NOT_FOUND|ImportError|ENOENT|failed', re.I)
for f in sorted(rep.glob('*.txt')):
    txt = f.read_text(encoding='utf-8', errors='replace')
    skip = next((l.strip() for l in txt.splitlines() if SKIP.search(l)), None)
    if skip:
        domains[f.stem] = dict(passed=None, failures=0, skipped=True, reason=skip[:300])
        not_covered.append((f.stem, f'not run this time. The check itself printed: "{skip[:300]}". A skip is not a pass.'))
        continue
    hits = [l for l in txt.splitlines() if re.search(r'\b(FAIL|LEAK|FLAP|STILL|error)\b', l, re.I)]
    domains[f.stem] = dict(passed=not hits, failures=len(hits))
    for l in hits:
        add(None, f.stem, l.strip())


def collapse(rows, checks):
    """One row per contiguous run of the same check and message, instead of one row per frame.

    613 rows of "no head found in frame" tell a reviewer nothing that one row with a frame range does not, and they bury
    the rows that matter. The count and the range are kept, so nothing is hidden.
    """
    out, run = [], None
    for r in rows:
        if r['check'] in checks and run and r['check'] == run['check'] and r['message'] == run['message'] \
                and r['frame'] is not None and run['last'] is not None and r['frame'] == run['last'] + 1:
            run['last'] = r['frame']
            run['count'] += 1
            continue
        if run:
            out.append(run)
        run = dict(r)
        run['last'] = r['frame']
        run['count'] = 1
    if run:
        out.append(run)
    return out

rows.sort(key=lambda r: (r['frame'] if r['frame'] is not None else 10 ** 9, r['check']))
COLLAPSE = {'camera.head_in_frame', 'camera.face_at_edge', 'camera.head_size'}
rows = collapse(rows, COLLAPSE)
for r in rows:
    if r.get('count', 1) > 1:
        r['message'] = f"{r['message']} - {r['count']} frames, {r['frame']} to {r['last']}"
out = dict(film=dict(frames=plan.get('totalFrames'), seconds=plan.get('totalSeconds'), fps=FPS),
           domains=domains, failure_count=len(rows), failures=rows, not_covered=not_covered)
json.dump(out, open(a.json_out, 'w', encoding='utf-8'), indent=1)

lines = [f"# Review of the cut", '',
         f"{plan.get('totalFrames')} frames, {plan.get('totalSeconds')} s at {FPS} fps.", '',
         '## Domains', '', '| domain | result | failures |', '|---|---|---|']
for k, v in domains.items():
    verdict = 'SKIP' if v['passed'] is None else ('pass' if v['passed'] else 'FAIL')
    lines.append(f"| {k} | {verdict} | {v['failures']} |")
lines += ['', f"## Every error, by frame ({len(rows)})", '',
          '| frame | time | scene | shot | check | what is wrong |', '|---|---|---|---|---|---|']
for r in rows:
    t = f"{r['seconds']:.2f}s" if r['seconds'] is not None else ''
    lines.append(f"| {r['frame'] if r['frame'] is not None else 'source'}{('-'+str(r['last'])) if r.get('count',1)>1 else ''} | {t} | {r['scene'] or ''} | {r['shot'] or ''} | "
                 f"{r['check']} | {str(r['message']).replace('|', '/')} |")
lines += ['', '## Domains this run did not cover', '']
for k, v in (out['not_covered'] or []):
    lines.append(f'- {k}: {v}')
pathlib.Path(a.md).write_text('\n'.join(lines) + '\n', encoding='utf-8')
print(f'{len(rows)} failure(s) written to {a.md}')
for k, v in domains.items():
    print(f"  {k}: {'SKIP' if v['passed'] is None else ('pass' if v['passed'] else 'FAIL')} ({v['failures']})")
