# Does the last scene's voice take sit in the finished mix?
# Decodes the film and public/audio/vo/s08.wav to 8 kHz mono, builds a 0.05 s envelope of each, finds the lag where
# the take best matches the film, then reports every burst of speech in the take and what the film is doing there.
# Reads only. Usage: python3 tools/audio_match.py <film.mp4>
import array
import glob
import math
import subprocess
import sys

SR = 8000
HOP = 400


def pcm(path):
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", path, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"],
        capture_output=True,
    ).stdout
    a = array.array('h')
    a.frombytes(raw[:len(raw) // 2 * 2])
    return a


def env(a):
    out = []
    for i in range(0, len(a) - HOP + 1, HOP):
        seg = a[i:i + HOP]
        out.append(math.sqrt(sum(x * x for x in seg) / HOP))
    return out


def main():
    if len(sys.argv) < 2:
        print("usage: audio_match.py <film>")
        return
    takes = sorted(glob.glob("public/audio/vo/*.wav"))
    print("takes on the branch: " + " ".join(t.split("/")[-1] for t in takes))
    pick = [t for t in takes if t.endswith("s08.wav")]
    if not pick:
        print("no s08.wav on the branch")
        return
    Ew = env(pcm(pick[0]))
    Em = env(pcm(sys.argv[1]))
    n = len(Ew)
    print("take %.2f s, film %.2f s" % (n * HOP / SR, len(Em) * HOP / SR))
    best = (0, -1.0)
    for lag in range(int(100 * SR / HOP), min(len(Em) - n, int(126 * SR / HOP)) + 1):
        a2 = Em[lag:lag + n]
        num = sum(x * y for x, y in zip(Ew, a2))
        d = math.sqrt(sum(x * x for x in Ew)) * math.sqrt(sum(y * y for y in a2))
        c = num / d if d else 0.0
        if c > best[1]:
            best = (lag, c)
    off = best[0] * HOP / SR
    print("best lag %.2f s, correlation %.3f" % (off, best[1]))
    top = max(Ew)
    k = 0
    while k < n:
        if Ew[k] > 0.3 * top:
            j = k
            while j < n and Ew[j] > 0.3 * top:
                j += 1
            seg = Em[int((off + k * HOP / SR) * SR / HOP):int((off + j * HOP / SR) * SR / HOP)]
            print("take %.2f-%.2f s = film %.2f-%.2f s, take rms %.0f, film rms %.0f" % (
                k * HOP / SR, j * HOP / SR, off + k * HOP / SR, off + j * HOP / SR,
                sum(Ew[k:j]) / (j - k), (sum(seg) / len(seg)) if seg else 0))
            k = j
        else:
            k += 1
    row = []
    t = 121.0
    while t < len(Em) * HOP / SR:
        seg = Em[int(t * SR / HOP):int((t + 1) * SR / HOP)]
        row.append("%.0f:%d" % (t, sum(seg) / len(seg) if seg else 0))
        t += 1.0
    print("bed alone, film rms per second from 121 s: " + " ".join(row))


main()
