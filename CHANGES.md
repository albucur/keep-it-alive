# Keep It Alive · CHANGES

## v1 · Engine + Chapter I (2026-12-13)
- Core engine: hub (The Tank, zones I–IX), progress store (`kia.v1` localStorage), SAVE / RESTORE codes, intro slideshow, Professor / Demo modes (SHA-256 passcodes, docked banner via `--banner-h`, SHOW ANSWERS + PLUG THEM IN ribbon), `?from=` return links, offline service worker (`kia-v1`).
- Chapter I · The Leaky Bubble: I.1 *Oil and Water*, I.2 *Bigger Is Not Better*, I.3 *The Water Rush*. 25 story panels, 3 Specimen Drawer records, 5 cast portraits.
- BUBBLE BUILDER toy in three modes (Self-Assembly, Size Limit, Water Rush) with M1–M3, M4 APEX and the Break-One-Rule switch.
- Field Trials: *Detergent Drift*, *The Plankton Grant*, *Storm, Then Sun* (zero multiple choice, ★–★★★, one-line simplification notes).
- LIFE CODE vault: 17 cards (LITE + DEEP CODE, 2 DEPRECATED), KaTeX 0.16.11 + mhchem vendored offline.
- Mutation Logs ending in `MEMBRANE · SYSTEM ONLINE`.
- MIRA ASKS checkride: 30 items in 4 tiers (Tide Pool 8 / Reef 8 / Savanna 8 / Deep Vent 6, cloaked), six formats, seeded draws, unit picker, 2.5 s animated dive splash per tier.
- QA tooling: `tests/verify_answers.py` (sympy answer-key gate), `tools/test_v1.py` (4-viewport Playwright suite incl. offline KaTeX).
- Fixes during final QA: dive splash crashed on every tier (inner `key` handler shadowed the tier-key argument, so no checkride could start) → renamed to `onKey`; story panel dots widened to 44 px touch targets; service worker now skips `/video/` and `/audio/`; real Chapter I art wired in (4:3 JPEG, replacing placeholders).
