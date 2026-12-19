"""Shared plumbing for the scene checks: one report format, one way to read frames.

Every check returns a Domain: a name, a pass flag, and a list of failures. A failure always names the shot, the
frame and what is wrong, so a report can be read as a work list rather than a verdict.
"""
import json, os, subprocess, tempfile


class Failure(dict):
    def __init__(self, shot, frame, check, message, **extra):
        super().__init__(shot=shot, frame=frame, check=check, message=message, **extra)


class Domain:
    def __init__(self, name):
        self.name = name
        self.failures = []
        self.info = {}

    def fail(self, *a, **k):
        self.failures.append(Failure(*a, **k))

    @property
    def ok(self):
        return not self.failures

    def as_dict(self):
        return dict(passed=self.ok, failures=self.failures, info=self.info)


def shots_from_plan(path):
    """Plan rows: [{"shot": 1, "from": 0, "to": 58, "name": "...", "location": "...", "cast": [...]}]"""
    return json.load(open(path))


def shot_at(shots, frame):
    return next((s for s in shots if s['from'] <= frame <= s['to']), None)


def extract_frames(video, out_dir=None, fps=None):
    out_dir = out_dir or tempfile.mkdtemp(prefix='frames')
    os.makedirs(out_dir, exist_ok=True)
    cmd = ['ffmpeg', '-v', 'error', '-y', '-i', video, '-vsync', '0', os.path.join(out_dir, 'f%05d.png')]
    subprocess.run(cmd, check=True)
    return sorted(os.path.join(out_dir, f) for f in os.listdir(out_dir) if f.endswith('.png'))


def write_report(domains, path=None, scene=None):
    rep = dict(scene=scene, domains={d.name: d.as_dict() for d in domains},
               passed=all(d.ok for d in domains),
               failure_count=sum(len(d.failures) for d in domains))
    if path:
        json.dump(rep, open(path, 'w'), indent=1)
    return rep


def print_report(rep):
    state = 'PASS' if rep['passed'] else 'FAIL'
    print(f"scene {rep.get('scene')}: {state}, {rep['failure_count']} failure(s)")
    for name, d in rep['domains'].items():
        mark = 'pass' if d['passed'] else f"FAIL ({len(d['failures'])})"
        print(f"  {name:12s} {mark}")
        for f in d['failures'][:20]:
            print(f"     shot {f['shot']} frame {f['frame']}: {f['message']}")
        if len(d['failures']) > 20:
            print(f"     ... {len(d['failures']) - 20} more")
