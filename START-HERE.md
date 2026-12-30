# START HERE · Keep It Alive

*For a bot that knows nothing about this app. Updated 2026-12-30 (America/New_York) — `build` branch is at **v2.15** (unpublished); live `main` remains **v2.8**. Everything you need is in this repo. Read this file, then `WORKFLOW-RULES.md`, then `docs/HANDOVER.md`.*

> Older sections of the v1 handover (v1.2.1, 2026-12-13) are superseded wherever they conflict with this file. In particular: the theme is **Palette B · Tank Water** (not Navy); the bot pushes to GitHub itself with the token Alex provides (no cloud-agent publish job); Alex approved autonomous milestone work from the Master Script and Art Plan (no per-chapter approval gate); the course is **13 chapters + Finale** (not 9).

## 1. What the app is
**Keep It Alive** is an interactive biology course that teaches from first principles (crisis, constraint, derive, then name) as an iPad-first, offline-capable web app used in **landscape**. The player is the junior night-shift keeper of **The Organism**, one fragile living thing in **THE TANK**, the central bay of **Tidewell Biodome**. Each chapter is one survival crisis; each playable unit is a **Shift**.

- **Shift tabs:** `STORY` → `WET LAB` → `LIFE CODE` → `FIELD TRIAL` → `MARGIN NOTES` → `MUTATION LOG`.
- **End-of-chapter check:** **MIRA ASKS**, a four-round ladder: **Tide Pool → Reef → Savanna Deck → Deep Vent**. Deep Vent unlocks as soon as Savanna Deck is passed. Never call these "quizzes".
- **Other areas:** LIFE CODE vault (`deck/`), Specimen Drawer / Discovery Files records (`archive/`), Professor console (`admin/`, parked).
- **Naming:** player `{P}`, default **Avi** (the player can rename; never hardcode "Avram" in the app). In-world names only; no aviation jargon ("checkride", "all-up test") and never the word "lesson" as a label.
- **Stack:** static HTML/CSS/vanilla JS, no bundler, no CDN, offline service worker, progress in localStorage.

## 2. Who
- **Owner:** Alex Bucur, GitHub `albucur`, time zone America/New_York (ET). He tests on his iPad in landscape and gives feedback with marked-up screenshots.
- **Learner:** Avram, 14, a strong, curious teen reader and gamer. **Ice hockey is the primary personal tie-in**; volleyball, drums and video games are secondary. Treat him as a full teen: never dumb the science down.
- **Cast:** {P}/Avi (the only character with blue hair or blue streaks), Mira (senior keeper, deadpan examiner in MIRA ASKS), Pip Osmo (cheerful technician, one wrong assumption per Shift), The Organism, The Leak, The Drain (Chapter III), The Grinder, Spore, Charlie (hologram guide, debuts Chapter IX). Historical figures appear only in historical-only panels.

## 3. Current state (v2.8, 2026-12-29)
| Part | State |
|---|---|
| Chapter I · The Leaky Bubble (Shifts I.1–I.3) | **100% complete**: Story with 25 dedicated Tank Water panels, zero-scroll Wet Labs, LIFE CODE, Field Trials, Margin Notes, Specimen Drawer (3 records, day-for-night repaints), 4-round MIRA ASKS with zone intro art |
| Chapter II · The Chemical Workshop (Shifts II.1–II.4) | **100% complete**: 34 dedicated story panels, 4 zero-scroll Wet Labs (Water Bench, Food Test Bench, Catalyst Bench, Membrane Permeability Rig), Margin Notes, 3 Specimen records, 28 MIRA ASKS items, 9 key/Specimen plates |
| Chapter III · Power Plant (Shifts III.1–III.4) | **100% complete on `build` (v2.9)**: 24 dedicated story panels wired (`h1`–`h4`), plus v2.8 core: 4 Shifts, 4 zero-scroll Wet Labs (Calorimeter Replay, ATP Glow Test, Proton Dam, Yeast Respirometer), Margin Notes, 3 Specimen records, 28 MIRA ASKS items, 9 key art/Specimen plates. Story panels temporarily reuse Chapter III key art |
| Chapters IV–XIII + Finale · The Living Web | **Planned** in `docs/plans/keep-it-alive-master-script.md` and `docs/plans/keep-it-alive-art-plan.md`; build milestone by milestone |

**Next milestones:** `v2.9` Chapter III story panels for Shifts III.1 and III.2 → `v2.10` Chapter III story panels for Shifts III.3 and III.4 → Chapter IV · Catching Light core → its story panels, and so on. Fold in any art re-rolls Alex requests from the review list in `STATUS.md`.

**QA at v2.8:** Playwright `tools/test_v2.py` 9,114/9,114 across 6 viewports; `tests/verify_answers.py` 61,644/61,644; 16.0 px font floor; `tools/secret_scan.py` clean.

## 4. Reading order
1. `README.md` (START HERE section) → 2. this file → 3. `WORKFLOW-RULES.md` → 4. `STATUS.md` → 5. `docs/HANDOVER.md` → 6. `docs/OWNER-RULES-LEDGER.md` → 7. `docs/plans/keep-it-alive-master-script.md` → 8. `docs/plans/keep-it-alive-art-plan.md` → 9. `CHANGES.md`, `PATCH-LIST.md`.
Historical (v1 era, useful background only): `docs/plans/ch1-script.md`, `docs/plans/ch1-checkride-plan.md`, `docs/plans/V1*-DECISION-LOG.md`, `handover/`.

## 5. Repo map
```
README.md START-HERE.md WORKFLOW-RULES.md STATUS.md CHANGES.md PATCH-LIST.md
index.html toys.html checkrides.html
chapters/ch1/{index,ride}.html, ride-data.js, notes-data.js, f1..f3/{index.html,story.js,toys.js,field.js}
chapters/ch2/{index,ride}.html, ride-data.js, notes-data.js, g1..g4/{index.html,story.js,toys.js,field.js}
chapters/ch3/{index,ride}.html, ride-data.js, notes-data.js, h1..h4/{index.html,story.js,toys.js,field.js}
deck/  archive/ (records.js, record.html)  admin/
assets/css/{tank,shared,deck,ride,intro,admin,fonts}.css
assets/js/{store,shell,hub,admin,admin-console,prof-answers,pages,ch1lib,deck*,ride*,intro,icons,math,save*}.js
assets/art/{ch01,ch02,ch03,mira-asks,cast}/  MANIFEST.txt
assets/vendor/katex/
sw.js manifest.webmanifest .nojekyll
tests/  verify_answers.py, answer-keys/{ch1,ch2,ch3}.json
tools/  gen_sw.py, test_v2.py, secret_scan.py, generators
docs/   HANDOVER.md, OWNER-RULES-LEDGER.md, plans/keep-it-alive-master-script.{md,pdf}, plans/keep-it-alive-art-plan.{md,pdf}
refs/   character references, style swatch, model sheets
handover/  v1-era sources (historical)
```

## 6. On takeover
Confirm the rules back to Alex in a few lines, summarise the state, ask for the GitHub token (saved as `KEEP_IT_ALIVE_GITHUB_TOKEN`) and the Demo passcode (for local QA only, never written to a file), and wait for his go before changing anything.
