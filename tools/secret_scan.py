#!/usr/bin/env python3
"""Pre-publish scan: secrets + personal-detail scrub + banned copy. Exit 0 = clean, 1 = findings.
Run from anywhere:  python3 tools/secret_scan.py
Skips tools/shots, .git, vendor (KaTeX), binary files, and this file (its patterns would match itself).
Patterns are built from fragments so this file never contains the words it looks for."""
import os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SELF = os.path.abspath(__file__)
SKIP_DIRS = {'shots', '.git', 'vendor', 'node_modules', '__pycache__'}
TEXT_EXT = ('.html', '.js', '.css', '.md', '.json', '.txt', '.py', '.sh', '.webmanifest', '.svg', '.yml', '.yaml')
J = lambda *p: ''.join(p)
# 1. credentials / secrets
SECRET = re.compile('|'.join([
    J(r'gh[pousr]_', r'[A-Za-z0-9]{20,}'), J(r'github_pat', r'_[A-Za-z0-9_]{20,}'), J(r'\bsk-', r'[A-Za-z0-9]{20,}'),
    J(r'AKIA', r'[0-9A-Z]{16}'), J(r'-----BEGIN ', r'[A-Z ]*PRIVATE KEY'), J(r'xox', r'[baprs]-[A-Za-z0-9-]{10,}'),
    J(r'(pass', r'word|pass', r'code|pw|secret|api[_-]?key|auth', r'[_-]?token)\s*[:=]\s*[\'"][^\'"\s]{4,}[\'"]'),
]), re.I)
# 2. personal details that must never be in the repo (school, country, home location)
SCRUB = re.compile('|'.join([J(r'\bind', r'ia\b'), J(r'ne', r'ev\b'), J(r'falls ', r'church'), J(r'\bex', r'pat'), J(r'\bM', r'YP\b'),
    J(r'international bacc', r'alaureate'), J(r'\bvirg', r'inia\b'), J(r'\bsch', r'ool\b'), J(r'\bboard', r'ing\b'), J(r'raj', r'asthan')]), re.I)
EMAIL = re.compile(r'[\w.+-]+@[\w-]+\.[\w.-]+')
OK_EMAIL = {J('albucur', '@users.noreply.github.com')}
# 3. banned copy (same rule as tests/verify_answers.py)
BANNED = re.compile(J(r'not in (the )?', r'book|outside the ', r'book'), re.I)
# known-benign matches (story words, form markup, regexes that define the rules)
BENIGN = [J(r'type="pass', r'word"'), J('Secret', ' Lens'), 'FORBID', J('Secret', ' lens')]
hits = []
for d, dirs, files in os.walk(ROOT):
    dirs[:] = [x for x in dirs if x not in SKIP_DIRS]
    for f in files:
        p = os.path.join(d, f)
        if os.path.abspath(p) == SELF or not f.endswith(TEXT_EXT): continue
        try: lines = open(p, encoding='utf-8').read().splitlines()
        except Exception: continue
        rel = os.path.relpath(p, ROOT)
        for i, ln in enumerate(lines, 1):
            if any(b in ln for b in BENIGN) and not SCRUB.search(ln): continue
            for tag, rx in (('SECRET', SECRET), ('PERSONAL', SCRUB), ('BANNED-COPY', BANNED)):
                if rx.search(ln) and not (tag == 'BANNED-COPY' and rel.endswith('verify_answers.py')): hits.append('%s %s:%d %s' % (tag, rel, i, ln.strip()[:110]))
            for m in EMAIL.findall(ln):
                if m not in OK_EMAIL and not m.endswith(('.png', '.jpg', '.webp')): hits.append('EMAIL %s:%d %s' % (rel, i, m))
if hits:
    print('\n'.join(hits[:60])); print('FINDINGS: %d' % len(hits)); sys.exit(1)
print('secret/personal/banned-copy scan: clean'); sys.exit(0)
