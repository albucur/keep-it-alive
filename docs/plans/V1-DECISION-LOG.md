# Keep It Alive · v1 DECISION LOG

## Decisions taken while finishing v1 (2026-12-13, resumed 10:45 EST)
1. **Art format:** kept real crops as 576×432 JPEG (4:3), matching `.story-fig` / `.dr-thumb` (`aspect-ratio: 4/3`). Cast portraits 480×480 JPEG. No WebP conversion (JPEG is small and universal). Placeholder generator updated to these sizes; a static test fails if any placeholder hash is still shipped.
2. **Cast filenames** follow the code: `mira.jpg` (from mira-default), `mira-examiner.jpg`, `pip.jpg` (pip-osmo), `leak.jpg` (the-leak); `avram.jpg` shipped too for later use.
3. **refs/** (Avram canonicals, swatch, 6 model sheets + contact + prompts) shipped in the repo for future art calls but excluded from the service-worker precache (`gen_sw.py` SKIP_DIRS) to keep the offline download small.
4. **Service worker** now skips `/video/` and `/audio/` (house rule from *Build the Suit*).
5. **Bug fix (blocking):** `ride-splash.js` declared an inner `function key(e)` that hoisted over the `key` (tier) argument, so every tier click threw and no checkride could start. Renamed to `onKey`. Found by the new Playwright suite.
6. **Touch targets:** story-panel dots were 30×46 px; widened to 44 px (gap 2 px, wraps).
7. **QA suite written:** `tools/test_v1.py` (did not exist in the checkpoint). KaTeX "rendered" checks run in Demo Mode because LIFE CODE cards are sealed for a fresh student save; the offline check also uses Demo Mode so equations exist to render.
8. **Passcodes:** no env vars were set; build keeps placeholder hashes. Flagged for Alex.
9. **.gitignore** added for `tools/shots/` and `__pycache__/`.

## Toys and Field Trials
- BUBBLE BUILDER modes: I.1 Self-Assembly (packing parameter P → micelle / sheet / vesicle; M3 needs ≥ 90% retained at 60 s; M4 APEX par 89,760 lipids at r = 50 nm), I.2 Size Limit (r² skin vs r³ hunger; folding and threads), I.3 Water Rush (osmotic influx, pumps, wall, burst).
- Break-One-Rule switch on each Toy; resets when you leave the tab.
- Field Trials: Detergent Drift (★★★ = small-head feed + 1 filter on wave 3), The Plankton Grant (par 3,900 µm² membrane), Storm, Then Sun (5 brine blocks at the storm, canopy at 13:00, no pumps). Each result screen carries a one-line game-simplification note.

## Checkride
- 30 items: Tide Pool 8 / Reef 8 / Savanna 8 / Deep Vent 6 (cloaked). Formats: tools 10, commit 5, plan 5, bug 4, argue 4, mc 2. **Heavy-math flags: 10 items.**
- Draws 5/4/3/3, passes 4/3/2/2; 100 fuel, 25 per hint, hint credit capped at 0.5; unit picker on every numeric part.

## Art
- 9 sheet generations + 2 single p7 images; rerolls: p7 (Hooke face lit → R2 shadowed), p9 (wrong outfit, no Pip), p10 (brown-haired Avram), p13 (visible calendar text), p14 (tardigrade drawn as a seal). Full notes: `tools/sheets/ch1-ART-REVIEW.md`. Kept flaws: PATCH-LIST.md.

## Test results
- verify_answers.py: PASS · 34,000 checks (30 items × 200 seeds), 0 failed, 2 harmless warnings (C1T7, C1S4).
- test_v1.py: PASS · 1,043 checks, 0 failed across 1024×768, 1180×820, 768×1024 (touch), 1440×900, plus offline KaTeX reload.
- Visual check (1180×820, looked once): hub Tank + chapter tiles clean; Chapter I picker with sealed/blurred drawer thumbs for a fresh save; I.1 story shows the real lab panel with Avram and Pip; Toy win card ("APEX BUILD ★★★"); LIFE CODE cards typeset; Field Trial result ★★★ with simplification note; I.3 Mutation Log ends in MEMBRANE · SYSTEM ONLINE; checkride home shows all four tiers cleared + MEMBRANE · VIABLE stamp. Only nit: the win toast briefly overlaps toy controls.
