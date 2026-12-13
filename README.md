# Keep It Alive

An interactive biology casebook for Avram (8th grade, IB MYP). The student is the life-support officer for one fragile bubble of life, "The Organism", inside the Tidewell Biodome. Each chapter adds a survival system (membrane, power, recipe, merger, ...) and ends with a MIRA ASKS checkride. Sibling project to *Build the Suit* (`albucur/physics-workshop`).

- **Live:** https://albucur.github.io/keep-it-alive/
- **Repo:** `albucur/keep-it-alive` (public, GitHub Pages, `main` / root)
- **Build:** v1.2 = engine + Chapter I · The Leaky Bubble, Navy theme, iPad fit rule, tab icons, Demo passcode set, DEEP CODE landscape fit
- **Stack:** static HTML/CSS/vanilla JS, no build step, no CDN. KaTeX 0.16.11 + mhchem vendored. Works offline (service worker `kia-v1`). Progress in localStorage.

## Quick start
```
python3 -m http.server 8000      # from the repo root, then open http://localhost:8000/
python3 tests/verify_answers.py  # answer-key gate (needs sympy)
python3 tools/test_v1.py         # 4-viewport Playwright QA (needs playwright + chromium)
```

## Read next
- `STATUS.md`: what's live, shas, test results, open questions, iPad test list
- `docs/HANDOVER.md`: architecture, file map, build / test / publish procedure
- `docs/OWNER-RULES-LEDGER.md`: Alex's standing rules and locked decisions
- `PATCH-LIST.md`, `CHANGES.md`, `docs/plans/`
