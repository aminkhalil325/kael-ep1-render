"""Scene windows, read from the file the renderer reads, so the review and the film cannot drift apart."""
import pathlib, re

def windows():
    win = pathlib.Path('src/episode/windows.ts').read_text(encoding='utf-8')
    m = re.search(r'NATURAL_SECONDS\s*=\s*\[([^\]]+)\]', win)
    durs = [float(x) for x in m.group(1).split(',') if x.strip()]
    starts, acc = [], 0.0
    for d in durs:
        starts.append(acc)
        acc += d
    return durs, starts

def scene_of_frame(frame, fps=30):
    durs, starts = windows()
    t = frame / fps
    for i, (s, d) in enumerate(zip(starts, durs), start=1):
        if s <= t < s + d:
            return i
    return len(durs)
