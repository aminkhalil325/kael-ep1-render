#!/usr/bin/env python3
"""How much the picture actually moves between two frames, in pixels.

The skill's numbers are in field of view, metres and degrees; what a viewer sees is pixels. This measures the second
thing: the global shift between two frames, by phase correlation on the luminance, and the share of pixels that changed
beyond JPEG noise. A shot whose shift is under a pixel per frame is a still photograph with a caption on it, whatever
the camera keys say.

    python3 motion.py a.jpg b.jpg [--frames 30]
"""
import argparse, sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ap = argparse.ArgumentParser()
ap.add_argument('a'); ap.add_argument('b')
ap.add_argument('--frames', type=int, default=30, help='frames between the two stills, for px/frame')
ap.add_argument('--crop', type=int, default=0, help='pixels to cut off each edge before correlating (caption band)')
a = ap.parse_args()

def lum(p):
    im = np.asarray(Image.open(p).convert('L')).astype(np.float32)
    if a.crop:
        im = im[a.crop:-a.crop, a.crop:-a.crop]
    return im

A, B = lum(a.a), lum(a.b)
A = A - ndi.gaussian_filter(A, 8)
B = B - ndi.gaussian_filter(B, 8)
win = np.outer(np.hanning(A.shape[0]), np.hanning(A.shape[1]))
F = np.fft.rfft2(A * win) * np.conj(np.fft.rfft2(B * win))
F = F / (np.abs(F) + 1e-9)
c = np.fft.irfft2(F, s=A.shape)
peak = np.unravel_index(np.argmax(c), c.shape)
dy = peak[0] if peak[0] <= A.shape[0] // 2 else peak[0] - A.shape[0]
dx = peak[1] if peak[1] <= A.shape[1] // 2 else peak[1] - A.shape[1]
raw_a = np.asarray(Image.open(a.a).convert('RGB')).astype(np.int16)
raw_b = np.asarray(Image.open(a.b).convert('RGB')).astype(np.int16)
d = np.abs(raw_a - raw_b).max(axis=2)
d[int(d.shape[0]*0.78):, :] = 0   # the caption band is not the picture: it changes on every line and says nothing about motion
moved = float((d > 8).mean())
mag = float(np.hypot(dx, dy))
print(f"shift: {mag:.1f} px over {a.frames} frames = {mag / max(a.frames,1):.2f} px/frame  (dx={dx} dy={dy})")
print(f"changed: {moved*100:.2f}% of pixels by more than 8 levels")
print("verdict: " + ("a real move" if mag / max(a.frames,1) >= 2 else "reads as a still" if mag < 2 else "marginal"))
