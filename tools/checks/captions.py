"""Captions checked against the cue list, not against a guess at what text looks like.

The old version counted near-white pixels in the caption band and called that a caption. On this film that is wrong in
both directions: a bright wall or bright sand in the band read as a caption that was never there (frames 3649 and 3741),
and nothing about the check could tell a caption from scenery.

This version uses the truth the pipeline already owns. The caption cue list is rebuilt here from the same two files the
renderer reads - the measured line windows (src/episode/measured.ts) and the line text (src/episode/lines.ts) - with the
same three-words-a-group rule as src/episode/timeline.ts. So for every frame the check knows which caption should be on
screen, and it never has to recognise Arabic:

  - MISS:   the cue says a caption is on screen and the band is empty.
  - EXTRA:  no cue is running, but the band carries the caption that was on screen a moment ago - the ink's own column
            extent and weight are compared with the caption learned in the same shot, so bright scenery cannot match it.
  - the hard-swap rule is not checked here yet. It needs a real frame-by-frame stream to tune, and an untuned version
    reports every change of light as a caption fault. The renderer's 80 ms settle was the actual fade and it is gone.

A frame with no cue and no caption learned nearby is not judged at all: that is a shot with no captions in it, and
bright sand in the band is not evidence of anything.
"""
import re
import numpy as np

BAND_TOP = 0.68
BAND_BOTTOM = 0.92
INK = 200
MIN_INK = 400          # ink pixels in the band at 540 px wide: a three-word caption is thousands
MATCH_EXTENT = 40      # px: how close the ink's column span has to be to the learned caption's
MATCH_WEIGHT = 0.35    # share: and how close its weight has to be
TOL = 3                # frames of tolerance on a line window
MAX_WORDS = 3
PRESENCE = 0.85


def lines_from_measured(path='src/episode/measured.ts', fps=30):
    src = open(path).read()
    out = []
    for m in re.finditer(r'\{ n: (\d+), scene: (\d+), start: ([\d.]+), end: ([\d.]+) \}', src):
        out.append(dict(n=int(m.group(1)), scene=int(m.group(2)),
                        from_frame=round(float(m.group(3)) * fps), to_frame=round(float(m.group(4)) * fps),
                        start=float(m.group(3)), end=float(m.group(4))))
    return out


def text_from_lines(path='src/episode/lines.ts'):
    src = open(path).read()
    return {int(n): t for n, t in re.findall(r'\{ n: (\d+), scene: \d+, tag: "[^"]*", text: "([^"]*)" \}', src)}


def cues_from(lines, texts, fps=30):
    """The same grouping src/episode/timeline.ts builds: three words a group, each group taking its share of the line."""
    cues = []
    for l in lines:
        words = texts.get(l['n'], '').split()
        if not words:
            continue
        total = len(words)
        t = l['start']
        for i in range(0, total, MAX_WORDS):
            g = words[i:i + MAX_WORDS]
            dur = (len(g) / total) * (l['end'] - l['start'])
            cues.append(dict(line=l['n'], text=' '.join(g),
                             from_frame=round(t * fps), to_frame=max(round(t * fps) + 1, round((t + dur) * fps))))
            t += dur
    return cues


def band_ink(a):
    """Ink in the caption band: the count, and the column span it occupies."""
    H = a.shape[0]
    band = a[int(BAND_TOP * H):int(BAND_BOTTOM * H), :]
    m = band > INK
    n = int(m.sum())
    if n == 0:
        return 0, None
    cols = np.where(m.any(axis=0))[0]
    return n, (int(cols.min()), int(cols.max()))


def check(stream, shots, shot_at, lines=None, texts=None):
    from .lib import Domain
    d = Domain('logic.captions')
    lines = lines or lines_from_measured()
    texts = texts or text_from_lines()
    cues = cues_from(lines, texts)
    cue_at = {}
    # TOL frames of grace at each end: the renderer decides on the float times, this check decides on rounded frames, so
    # a caption that is on screen for the last frame of its cue can look like one that outlived it. The old check used
    # the same three frames of tolerance for the same reason.
    for c in cues:
        for f in range(c['from_frame'] - TOL, c['to_frame'] + TOL):
            cue_at[f] = c

    cover, learned, baseline = {}, {}, {}
    skipped_extra = 0
    for i, a in stream:
        ink, extent = band_ink(a)
        cue = cue_at.get(i)
        # shot_at returns the shot RECORD, not its name: the first version keyed a dict on it and crashed the check
        rec = shot_at(shots, i)
        shot = (rec or {}).get('shot', '?') if isinstance(rec, dict) else (rec or '?')
        if cue:
            cover[cue['line']] = cover.get(cue['line'], [0, 0])
            cover[cue['line']][1] += 1
            if ink >= MIN_INK:
                cover[cue['line']][0] += 1
                learned[shot] = (extent, ink)
            elif i > cue['from_frame'] + TOL and i < cue['to_frame'] - TOL:
                d.fail(shot or '?', i, 'logic.caption_missing',
                       f"cue says line {cue['line']} is on screen here and the caption band is empty (ink {ink})")
        else:
            # no cue: only a fault if this is the caption we already saw in this shot, still sitting there, and only
            # in a shot whose band is dark enough for the measurement to mean anything. A shot with a pale wall in the
            # band carries more than MIN_INK of white before any caption runs, so it is counted as not judged instead.
            base = baseline.setdefault(shot, ink)
            ref = learned.get(shot)
            if ref and ink >= MIN_INK and ref[0] and extent and base >= 3 * MIN_INK:
                skipped_extra += 1
            elif ref and ink >= MIN_INK and ref[0] and extent:
                same_span = abs(extent[0] - ref[0][0]) <= MATCH_EXTENT and abs(extent[1] - ref[0][1]) <= MATCH_EXTENT
                same_weight = abs(ink - ref[1]) <= MATCH_WEIGHT * max(ref[1], 1)
                if same_span and same_weight:
                    d.fail(shot or '?', i, 'logic.caption_extra',
                           f"caption still on screen with no line running (ink {ink}, the same block as line "
                           f"{next((c['line'] for c in reversed(cues) if c['to_frame'] <= i), '?')})")

    if skipped_extra:
        # a note, not a failure: these frames are outside what this check can judge, and a note says so without
        # putting a row in the work list that nobody can act on
        d.info['extra_unjudged'] = (f"{skipped_extra} frame(s) with no cue and a bright caption band: the extra test "
                                    f"cannot tell a caption from scenery there, so those frames are judged neither way")
    for n, (hit, total) in cover.items():
        if total and hit / total < PRESENCE:
            first = next((l['from_frame'] for l in lines if l['n'] == n), 0)
            d.fail('?', first, 'logic.caption_presence',
                   f"line {n}: a caption was on screen for {hit} of its {total} frames")
    return d
