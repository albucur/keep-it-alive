#!/usr/bin/env python3
"""Creates PLACEHOLDER art (soft gradients + simple shapes, no text) ONLY where the real file is missing,
plus PWA icons and assets/art/MANIFEST.txt listing every expected art filename.
Real Chapter I art: copy it over these paths with the same names. Run: python3 tools/make_placeholders.py"""
import os, random, hashlib, json
from PIL import Image, ImageDraw, ImageFilter
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ART = os.path.join(ROOT, 'assets', 'art')
EXPECT = [('ch1/p%d.jpg' % i, (576, 432)) for i in range(1, 26)] + [('ch1/a%d.jpg' % i, (576, 432)) for i in range(1, 4)] + \
         [('cast/%s.jpg' % n, (480, 480)) for n in ('mira', 'mira-examiner', 'pip', 'leak', 'avram')]
PAL = [((15, 41, 55), (13, 148, 136)), ((239, 228, 207), (217, 119, 6)), ((23, 57, 75), (94, 234, 212)), ((251, 248, 241), (232, 115, 90))]
def make(path, size, seed):
    rnd = random.Random(seed); a, b = PAL[seed % len(PAL)]; W, H = size
    im = Image.new('RGB', size, a); d = ImageDraw.Draw(im)
    for y in range(H):
        f = y / H; d.line([(0, y), (W, y)], fill=tuple(int(a[k] + (b[k] - a[k]) * f * .6) for k in range(3)))
    for _ in range(6):
        r = rnd.randint(min(W, H) // 10, min(W, H) // 3); x = rnd.randint(0, W); y = rnd.randint(0, H)
        d.ellipse([x - r, y - r, x + r, y + r], outline=b, width=max(3, r // 12))
    im = im.filter(ImageFilter.GaussianBlur(2)); os.makedirs(os.path.dirname(path), exist_ok=True); im.save(path, 'JPEG', quality=70)
made = 0
for i, (rel, size) in enumerate(EXPECT):
    p = os.path.join(ART, rel)
    if not os.path.exists(p): make(p, size, i); made += 1
with open(os.path.join(ART, 'MANIFEST.txt'), 'w') as f:
    f.write('Keep It Alive v1 - expected art files (JPEG). Story panels p1-p25 and Specimen Drawer thumbnails a1-a3 are 4:3 (576x432, real art from tools/sheets); cast portraits are square.\n')
    for rel, size in EXPECT: f.write('assets/art/%s  %dx%d\n' % (rel, size[0], size[1]))
ic = os.path.join(ROOT, 'assets', 'icons'); os.makedirs(ic, exist_ok=True)
for s in (192, 512):
    p = os.path.join(ic, 'icon-%d.png' % s)
    if os.path.exists(p): continue
    im = Image.new('RGB', (s, s), (15, 41, 55)); d = ImageDraw.Draw(im); m = s // 6
    d.ellipse([m, m, s - m, s - m], fill=(13, 148, 136), outline=(217, 119, 6), width=max(4, s // 24)); im.save(p)
HF = os.path.join(ROOT, 'tools', 'placeholder-hashes.json')
old = json.load(open(HF)) if os.path.exists(HF) else {}
for rel, size in EXPECT:
    p = os.path.join(ART, rel)
    if rel not in old and os.path.exists(p) and made: old[rel] = hashlib.sha256(open(p, 'rb').read()).hexdigest()
json.dump(old, open(HF, 'w'), indent=1)
print('placeholders created:', made, 'of', len(EXPECT))
