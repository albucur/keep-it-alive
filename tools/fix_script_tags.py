#!/usr/bin/env python3
"""Normalise escaped closing script tags (an authoring-tool artefact) in HTML and Python files of the build."""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BAD = chr(60) + '\\/script>'
GOOD = chr(60) + '/script>'
n = 0
for d, _, fs in os.walk(ROOT):
    if '/.git' in d or 'vendor' in d: continue
    for f in fs:
        if f.endswith(('.html', '.py')) and f != 'fix_script_tags.py':
            p = os.path.join(d, f); s = open(p, encoding='utf-8').read()
            if BAD in s: open(p, 'w', encoding='utf-8').write(s.replace(BAD, GOOD)); n += 1
print('fixed', n)
