# Keep It Alive · STATUS

> Taking over? Read `START-HERE.md` then `WORKFLOW-RULES.md` first (repo root).

**Updated:** 2026-12-24 (America/New_York, publish run) · **Build:** `v2.4` (Chapter I complete: Shift I.2 and I.3 story panels in Tank Water 4:3) · previous `v2.3` (Hollywood day-for-night Specimen Drawer plates, new Shift I.1 story panels in Tank Water) · previous `v2.2` (Wet Lab fit, no duplicate back rows, new Chapter I Specimen Drawer plates) · earlier `v2.1` (Milestones 2a + 2b): Chapter I Tank Water key art + MARGIN NOTES tab (Discovery Stories + Margin Notes) · service-worker cache `kia-v2-4`.
**Live:** https://albucur.github.io/keep-it-alive/ (repo `albucur/keep-it-alive`, GitHub Pages from `main` root).
**Previous live build:** `v2.3` (cache `kia-v2-3`), archived as rollback snapshot `v2.3.tar.gz` in the owner bot store `backups/keep-it-alive/`.
**Release archive:** `v2.4.tar.gz` in the owner bot store `backups/keep-it-alive/` (last two backups kept: `v2.3.tar.gz`, `v2.4.tar.gz`). Tag `v2.4`.
**Next:** Paused after `v2.4` for Alex's feedback on the finished Chapter I art. Do not start Chapter II until he says so.

## QA results (v2.4 build, on the bot's computer, 2026-12-24)
| Gate | Result |
|---|---|
| `python3 tools/test_v2.py` | **PASS** · 4,115 checks, 0 failed, across 6 viewports (1180×820, 1180×740, 1024×768, 1024×690, 768×1024, 1440×900) + demo unlock |
| Minimum rendered text | 16.0 px DOM/canvas; smallest KaTeX 20.8 px |
| Offline reload | all PRE entries cached in `kia-v2-4`; 0 external requests |
| `python3 tools/secret_scan.py` | **clean** |

## ★ ALEX: PLEASE TEST ON iPAD (landscape)
1. Open the live link. If it still looks like the old Navy v1.2, close and reopen the app once (the offline cache updates to `kia-v2-4`).
2. THE TANK should show the Tank Water palette, the chapter list and Shift cards, and the player name (default Avi). All text should be comfortably readable (16 px minimum).
3. Chapter I Wet Labs I.1 to I.3: no `← THE TANK` line under the tabs; the right column holds only the live controls with `RUN / CLEAR` docked at the bottom, all visible without scrolling. Under the live canvas sits one slim bar with `M1` to `M4 · APEX`, `i GOAL` and `? BRIEFING`. Tap `i GOAL` (or the lit mission pill again) to read the mission goal; tap `? BRIEFING` for the briefing.
4. MIRA ASKS: each depth (Tide Pool, Reef, Savanna Deck, Deep Vent) opens with its painted zone intro, uncropped. Deep Vent stays locked until Savanna Deck is passed.
5. Tap **TEST** in the top bar and enter the Demo passcode you chose. The button turns gold and reads **DEMO ON** (no banner); on Shifts and MIRA ASKS an **ANSWERS** button appears beside it. Tap **DEMO ON** to leave.
5b. Story panels: tap the ‹ › chevrons on the image edges or swipe sideways; the dots below stay on one row.
5c. Specimen Drawer records fill the landscape width with the art on the left and 22 px text on the right. Nothing should be cut off at the right edge. The three Chapter I records have new Tank Water plates, and there is no `← SPECIMEN DRAWER` line above them.
5d. Specimen Drawer *Hooke vs. Newton* and *The Draper's Secret Lens* are repainted in Hollywood day-for-night lighting: the walls, shelves, flasks, charts and portraits behind the figures should be clearly readable, not black.
5e. Shift I.1 STORY panels 1 to 9 are new Tank Water 4:3 paintings (uncropped), including the night Hooke panels 7 and 8 with readable backgrounds. The WATCH INTRO slides now use the new I.1 panels 1, 2 and 9.
5f. Shift I.2 and Shift I.3 STORY panels are new Tank Water 4:3 paintings (uncropped). Chapter I art is now complete. The Royal Society panel in I.3 (panel 7) should show readable shelves and portraits behind the gentlemen, not black.
6. Airplane Mode after one full visit, then reload: everything still works offline.

## ★ OPEN QUESTIONS FOR ALEX
1. **Professor mode is parked** (your call: no saved games or scores yet). It keeps its placeholder code, so nobody can open it for now. Say when you want it set.
2. Kept art flaws (red sweater on p22/p25; a p14 tardigrade that's easy to spot): reroll or keep?
3. Navy theme uses the system font. Add the Lyceum serif headings (Cinzel)? That needs a vendored font file.

## QA results (v1.2.1 handover build, on the bot's computer, 2026-12-13)
| Gate | Result |
|---|---|
| `python3 tools/secret_scan.py` | **clean** (secrets, personal details, banned copy; whole tree except tools/shots, vendor) |
| `python3 tests/verify_answers.py` | **PASS** · 30 items × 200 seeds · 34,000 checks, 0 failed, 2 harmless warnings |
| `python3 tools/test_v1.py` | **PASS** · 1,465 checks, 0 failed: 8 static (incl. handover-not-precached and secret/personal/banned-copy scan) + 4 main viewports (1024×768, 1180×820, 768×1024 touch, 1440×900) + iPad-with-Safari heights 1180×740 and 1024×690 + demo-passcode unlock test |
| DEEP CODE fit (new) | 34 cards (vault + 3 lesson LIFE CODE tabs) × 5 landscape sizes × {student save with I.1–I.3 done, Demo Mode}: every card fits under the sticky top bar/tabs with the heading visible. Only 2 cards (1024×690, Demo banner) scroll inside their own box |
| Demo passcode (new) | wrong passcode rejected; chosen passcode unlocks DEMO MODE (also in capitals with spaces); `?demo=` link works; stored hash is SHA-256 only and not the placeholder; Professor hash still the placeholder |
| Story fit | all 25 panels at all 6 sizes |
| Offline reload | **PASS** · all 128 PRE entries cached in `kia-v1-2`; KaTeX_Main loaded; 0 `.katex-error` |
| External requests / CDN | **0** |
| Copy grep (forbidden phrases, `FORBID` in tests/verify_answers.py) | **0 hits** |
| Secret grep | **Clean.** The plaintext Demo passcode is not written anywhere as a passcode. The ordinary English word appears only in unrelated text ("four tiers", "four views") |

## What's live
v2.3 (day-for-night Specimen Drawer plates, new Shift I.1 story panels) is on `main`, tag `v2.3`, served at https://albucur.github.io/keep-it-alive/. Cache `kia-v2-3`.

## What's waiting on Alex
- The iPad test pass, and the open questions.

## Next
- Milestone 2 onward: next chapters from the finalized Master Script.
