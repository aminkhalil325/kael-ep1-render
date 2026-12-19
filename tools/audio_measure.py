#!/usr/bin/env python3
"""Measure a sound file well enough to cast it to a slot without hearing it.

For each file: duration, peak and RMS level, how much of it is clipped, how much
silent head and tail it carries (that is trimming work, so a file that starts
with two seconds of nothing is a worse fit), and three spectral numbers that say
what the sound *is*: spectral centroid in Hz (brightness: a coin is bright, wind
is dark), spectral flatness (0 is tonal, 1 is noise: wind and grit are noisy,
cloth is between, a held note is tonal), and zero-crossing rate.

usage: python3 tools/audio_measure.py file1.mp3 file2.wav ...
"""
import subprocess, sys, json
import numpy as np

SR = 22050
FRAME = 2048
HOP = 1024


def load(path):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR),
                        '-f', 'f32le', '-'], capture_output=True)
    if p.returncode != 0:
        raise RuntimeError(p.stderr.decode()[:200])
    return np.frombuffer(p.stdout, dtype=np.float32)


def measure(path):
    x = load(path)
    if x.size == 0:
        return None
    dur = x.size / SR
    peak = float(np.max(np.abs(x)))
    rms = float(np.sqrt(np.mean(x ** 2)) + 1e-12)
    clipped = float(np.mean(np.abs(x) > 0.999))
    # silent head and tail below -50 dBFS, in seconds
    win = int(0.02 * SR)
    env = np.array([np.sqrt(np.mean(x[i:i + win] ** 2)) for i in range(0, max(1, x.size - win), win)])
    loud = np.nonzero(env > 10 ** (-50 / 20))[0]
    lead = float(loud[0] * win / SR) if loud.size else dur
    tail = float(dur - (loud[-1] + 1) * win / SR) if loud.size else 0.0
    # spectral numbers over the loud part only
    frames = []
    for i in range(0, x.size - FRAME, HOP):
        seg = x[i:i + FRAME]
        if np.sqrt(np.mean(seg ** 2)) < rms * 0.3:
            continue
        s = np.abs(np.fft.rfft(seg * np.hanning(FRAME)))
        frames.append(s)
    if not frames:
        return None
    S = np.mean(np.array(frames), axis=0)
    freqs = np.fft.rfftfreq(FRAME, 1 / SR)
    centroid = float((S * freqs).sum() / (S.sum() + 1e-12))
    flat = float(np.exp(np.mean(np.log(S + 1e-12))) / (np.mean(S) + 1e-12))
    zcr = float(np.mean(np.abs(np.diff(np.sign(x))) > 0))
    return dict(dur=dur, peak_db=20 * np.log10(peak + 1e-12), rms_db=20 * np.log10(rms),
                clip_pct=clipped * 100, lead=lead, tail=tail,
                centroid=centroid, flatness=flat, zcr=zcr)


if __name__ == '__main__':
    rows = []
    for f in sys.argv[1:]:
        try:
            m = measure(f)
        except Exception as e:
            print(f'{f}\tERROR\t{e}')
            continue
        if m:
            rows.append((f, m))
    print(f"{'file':34s} {'dur':>7s} {'peak':>6s} {'rms':>6s} {'clip%':>6s} {'lead':>5s} {'tail':>5s} {'centroid':>9s} {'flat':>5s} {'zcr':>5s}")
    for f, m in rows:
        name = f.split('/')[-1]
        print(f"{name:34s} {m['dur']:7.2f} {m['peak_db']:6.1f} {m['rms_db']:6.1f} {m['clip_pct']:6.2f} "
              f"{m['lead']:5.2f} {m['tail']:5.2f} {m['centroid']:9.0f} {m['flatness']:5.3f} {m['zcr']:5.3f}")
