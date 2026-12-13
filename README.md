# Keep It Alive

An interactive biology casebook for Avram (14). The student is the life-support officer for one fragile bubble of life, "The Organism", inside the Tidewell Biodome. Each chapter adds a survival system (membrane, power, recipe, merger, ...) and ends with a MIRA ASKS checkride. Sibling project to *Build the Suit* (`albucur/physics-workshop`).

**New here, or taking over from another bot? Read `START-HERE.md` first, then `WORKFLOW-RULES.md` (non-negotiable).**

- **Live:** https://albucur.github.io/keep-it-alive/
- **Repo:** `albucur/keep-it-alive` (public, GitHub Pages, `main` / root)
- **Build:** v1.2 = engine + Chapter I · The Leaky Bubble, Navy theme, iPad fit rule, tab icons, Demo passcode set, DEEP CODE landscape fit
- **Stack:** static HTML/CSS/vanilla JS, no build step, no CDN. KaTeX 0.16.11 + mhchem vendored. Works offline (service worker `kia-v1-2`). Progress in localStorage.

## Quick start
```
python3 -m http.server 8000      # from the repo root, then open http://localhost:8000/
python3 tests/verify_answers.py  # answer-key gate (needs sympy)
python3 tools/test_v1.py         # 4-viewport + iPad-size Playwright QA (needs playwright + chromium)
python3 tools/secret_scan.py     # secrets / personal details / banned copy: must say clean
```

## Read next
- `START-HERE.md` then `WORKFLOW-RULES.md`: what the app is, who it is for, current state, the non-negotiable workflow rules, repo map
- `STATUS.md`: what's live, shas, test results, open questions, iPad test list
- `docs/HANDOVER.md`: architecture, file map, build / test / publish procedure
- `docs/OWNER-RULES-LEDGER.md`: Alex's standing rules and locked decisions
- `PATCH-LIST.md`, `CHANGES.md`, `docs/plans/`
- `handover/` (not shipped): art sources, M0 and Chapter I plans with generators, release scripts, previews, the onboarding prompt
