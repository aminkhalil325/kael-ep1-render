"""Shared plumbing for the scene checks: one report format, one way to read a video.

Every check returns a Domain: a name, a pass flag, and a list of failures. A failure always names the shot, the
frame and what is wrong, so a report reads as a work list rather than a verdict.

Frames are streamed from ffmpeg as greyscale at a reduced size. Nothing is written to disk, which is what made the
first version of this too slow to run on a whole scene.
"""
import json, os, subprocess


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
    return json.load(open(path))


def shot_at(shots, frame):
    return next((s for s in shots if s['from'] <= frame <= s['to']), None)


def stream_frames(video, width=540):
    """Yield (index, grey frame) at the given width, keeping the 9:16 aspect."""
    height = round(width * 16 / 9)
    size = width * height
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', video, '-vf', f'scale={width}:{height}',
                          '-pix_fmt', 'gray', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
    idx = 0
    while True:
        buf = p.stdout.read(size)
        if len(buf) < size:
            break
        import numpy as np
        yield idx, np.frombuffer(buf, dtype=np.uint8).reshape(height, width)
        idx += 1
    p.stdout.close()
    p.wait()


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
        print(f"  {name:22s} {mark}")
        for f in d['failures'][:15]:
            print(f"     shot {f['shot']} frame {f['frame']}: {f['message']}")
        if len(d['failures']) > 15:
            print(f"     ... {len(d['failures']) - 15} more")
