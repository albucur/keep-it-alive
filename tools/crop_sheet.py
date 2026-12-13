#!/usr/bin/env python3
"""crop_sheet.py - split a 2x2 generated sheet into four clean 4:3 panels.

Usage: python3 crop_sheet.py SHEET.jpg OUTDIR name1 name2 name3 name4 [--width 576] [--quality 80]
Order: upper-left, upper-right, lower-left, lower-right.
Detects outer margins and inner gutters as near-uniform rows/columns (low std-dev),
searching for the gutter near the centre; falls back to the exact midpoint.
"""
import sys, argparse
import numpy as np
from PIL import Image

def uniform_profile(a, axis):
    # std of luminance along each line (axis=1 -> per row)
    return a.std(axis=axis)

def find_gutter(prof, lo, hi, thresh):
    idx = [i for i in range(lo, hi) if prof[i] < thresh]
    if not idx:
        return None
    # largest contiguous run nearest centre
    runs, start = [], idx[0]
    for p, q in zip(idx, idx[1:] + [None]):
        if q != p + 1:
            runs.append((start, p)); start = q
    mid = (lo + hi) / 2
    runs.sort(key=lambda r: (-(r[1] - r[0]), abs((r[0] + r[1]) / 2 - mid)))
    return runs[0]

def trim_edge(prof, n, thresh, maxfrac=0.08):
    a = 0
    while a < n * maxfrac and prof[a] < thresh: a += 1
    b = n - 1
    while b > n * (1 - maxfrac) and prof[b] < thresh: b -= 1
    return a, b + 1

def split(img, thresh=9.0):
    g = np.asarray(img.convert('L'), dtype=np.float32)
    H, W = g.shape
    rows, cols = uniform_profile(g, 1), uniform_profile(g, 0)
    gr = find_gutter(rows, int(H * 0.40), int(H * 0.60), thresh)
    gc = find_gutter(cols, int(W * 0.40), int(W * 0.60), thresh)
    rmid0, rmid1 = (gr if gr else (H // 2, H // 2))
    cmid0, cmid1 = (gc if gc else (W // 2, W // 2))
    t0, t1 = trim_edge(rows, H, thresh)
    l0, l1 = trim_edge(cols, W, thresh)
    pad = 3  # shave anti-aliased border pixels
    boxes = [
        (l0 + pad, t0 + pad, cmid0 - pad, rmid0 - pad),
        (cmid1 + 1 + pad, t0 + pad, l1 - pad, rmid0 - pad),
        (l0 + pad, rmid1 + 1 + pad, cmid0 - pad, t1 - pad),
        (cmid1 + 1 + pad, rmid1 + 1 + pad, l1 - pad, t1 - pad),
    ]
    return boxes, (gr, gc, (t0, t1), (l0, l1))

def to43(im, width):
    w, h = im.size
    target = 4 / 3
    if w / h > target:
        nw = int(h * target); x = (w - nw) // 2; im = im.crop((x, 0, x + nw, h))
    else:
        nh = int(w / target); y = (h - nh) // 2; im = im.crop((0, y, w, y + nh))
    return im.resize((width, int(width * 3 / 4)), Image.LANCZOS)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('sheet'); ap.add_argument('outdir'); ap.add_argument('names', nargs=4)
    ap.add_argument('--width', type=int, default=576); ap.add_argument('--quality', type=int, default=80)
    a = ap.parse_args()
    img = Image.open(a.sheet).convert('RGB')
    boxes, info = split(img)
    print(a.sheet, img.size, 'gutters/trim:', info)
    for name, box in zip(a.names, boxes):
        out = to43(img.crop(box), a.width)
        fn = f"{a.outdir}/{name}.jpg"
        out.save(fn, 'JPEG', quality=a.quality, optimize=True, progressive=True)
        print(' ', fn, box)

if __name__ == '__main__':
    main()
