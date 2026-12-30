# Keep It Alive · STATUS

> Taking over with no context? Start at `README.md` (START HERE section), then `START-HERE.md`, `WORKFLOW-RULES.md`, `docs/HANDOVER.md`, `docs/OWNER-RULES-LEDGER.md`, and the Master Script and Art Plan in `docs/plans/`.

**Updated:** 2026-12-30 (America/New_York) · **Branch `build` (unpublished):** v2.20 (Course 100% complete through Finale · Keep It Alive: The Living Web — `chapters/fin/` with 4 parts `s1`–`s4`, 24 dedicated story panels + vector SVG overlays including carbon/nutrient-cycle circle vs one-way energy overlay on `fin-s2-p02.webp`, 4 zero-scroll Wet Labs [Population Counts Lab, Food Web & Oxygen Lab, Species Transect Lab, Cascade Predictor Lab], 4 Field Trials, 13 LIFE CODE cards [179 total], 3 Specimen Drawer records [42 total], course-wide MIRA ASKS *The Long Night* [28 items across Chapters I–XIII & Finale] with `fin-longnight.webp` backdrop and Dawn course-complete ending [`fin-close.webp` + Mira's first full smile + 13/13 tardigrade bonus], 34 WebP art assets [`fin-s2-p02.webp` placeholder flagged in PATCH-LIST], `kia-v2-20` / 813 SW PRE entries; 30,728/30,731 QA checks PASS with 0 real failures — only 3 known-parked `demo-unlock` checks) · **Live `main` (GitHub Pages):** v2.8 (unchanged; publish is next step).
**Previous:** v2.8 (Chapter III · Power Plant — core Shifts III.1–III.4, zero-scroll Wet Labs, MIRA ASKS, Specimen Drawer, and key art) · previous v2.7 (Chapter II complete) · service-worker cache kia-v2-8.
**Live:** https://albucur.github.io/keep-it-alive/ (repo albucur/keep-it-alive, GitHub Pages from main root).
**Previous live build:** v2.7 (cache kia-v2-7).
**Release archive:** v2.8.tar.gz in the owner bot store backups/keep-it-alive/ (last two backups kept: v2.7.tar.gz, v2.8.tar.gz). Tag v2.8.
**Handover (2026-12-29):** zero-start handover docs refreshed for a new bot on another account; `docs/plans/keep-it-alive-master-script.md` and `docs/plans/keep-it-alive-art-plan.md` (plus PDFs) added to the repo. App unchanged from v2.8 (cache `kia-v2-8`).
**State by chapter:**
| Part | State |
|---|---|
| Chapter I · The Leaky Bubble | 100% complete (story panels, Wet Labs, Margin Notes, Specimen Drawer, MIRA ASKS) |
| Chapter II · The Chemical Workshop | 100% complete (story panels, Wet Labs, Margin Notes, Specimen Drawer, MIRA ASKS) |
| Chapter III · Power Plant | Core complete in v2.8 (4 Shifts, zero-scroll Wet Labs, MIRA ASKS, Margin Notes, Specimen records, 9 key art/Specimen plates); dedicated story panels queued for v2.9 (III.1–III.2) and v2.10 (III.3–III.4) |
| Chapters IV–XIII + Finale · The Living Web | Planned in `docs/plans/keep-it-alive-master-script.md` and `docs/plans/keep-it-alive-art-plan.md`; build milestone by milestone |

**Next:** v2.9 = Chapter III story panels for Shifts III.1 and III.2; v2.10 = Shifts III.3 and III.4; then Chapter IV · Catching Light. Fold in queued Chapter I/II review items when Alex weighs in. Queued for Alex's review — Chapter I: I.2 p05, I.3 p02, I.3 p04, I.3 p05; Chapter II: II.1 p01, II.1 p07, II.2 p01, II.2 p06, II.3 p01, II.3 p05, II.3 p08, II.4 p01, II.4 p04, II.4 p06, II.4 p08.

## QA results (v2.8 build, on the bot's computer, 2026-12-29)
| Gate | Result |
|---|---|
| tools/test_v2.py | **PASS** · 9,114 checks, 0 failed, across 6 viewports + demo unlock (including Chapter III pages, zero-scroll Wet Labs for III.1–III.4 on every landscape viewport, and the Chapter III MIRA ASKS ladder) |
| tests/verify_answers.py | **PASS** · 61,644 checks, 0 failed (Chapters I–III MIRA ASKS + Wet Lab models) |
| Minimum rendered text | 16.0 px DOM/canvas |
| tools/secret_scan.py | **clean** |
| New key art | 9 paintings in assets/art/ch03/ (ch03-open, ch03-close, ch03-s1-thumb … ch03-s4-thumb, ch03-sd1 … ch03-sd3), each 1152×864 WebP, uncropped, zero text, day-for-night lighting |

## QA results (v2.7 build, on the bot's computer, 2026-12-29)
| Gate | Result |
|---|---|
| tools/test_v2.py | **PASS** · 6,733 checks, 0 failed, across 6 viewports + demo unlock |
| tests/verify_answers.py | **PASS** · 52,876 checks, 0 failed |
| Minimum rendered text | 16.0 px DOM/canvas |
| tools/secret_scan.py | **clean** |
| New story art | 17 panels (II.3 p01–p09, II.4 p01–p08), each 1152×864 WebP, shown uncropped (object-fit: contain) |

## QA results (v2.6 build, on the bot's computer, 2026-12-29)
| Gate | Result |
|---|---|
| tools/test_v2.py | **PASS** · 6,733 checks, 0 failed, across 6 viewports + demo unlock |
| tests/verify_answers.py | **PASS** · 52,876 checks, 0 failed |
| Minimum rendered text | 16.0 px DOM/canvas |
| tools/secret_scan.py | **clean** |
| New story art | 17 panels (II.1 p01–p09, II.2 p01–p08), each 1152×864 WebP, shown uncropped (object-fit: contain) |

## QA results (v2.5 build, on the bot's computer, 2026-12-29)
| Gate | Result |
|---|---|
| tools/test_v2.py | **PASS** · 6,733 checks, 0 failed, across 6 viewports + demo unlock, including Chapter II pages, zero-scroll Wet Labs for II.1–II.4 on every landscape viewport, and the Chapter II MIRA ASKS ladder |
| tests/verify_answers.py | **PASS** · 52,876 checks, 0 failed (Chapter I + Chapter II MIRA ASKS, Wet Lab models) |
| Minimum rendered text | 16.0 px DOM/canvas |
| tools/secret_scan.py | **clean** |

## QA results (v2.4 build, on the bot's computer, 2026-12-24)
| Gate | Result |
|---|---|
| `python3 tools/test_v2.py` | **PASS** · 4,115 checks, 0 failed, across 6 viewports (1180×820, 1180×740, 1024×768, 1024×690, 768×1024, 1440×900) + demo unlock |
| Minimum rendered text | 16.0 px DOM/canvas; smallest KaTeX 20.8 px |
| Offline reload | all PRE entries cached in `kia-v2-4`; 0 external requests |
| `python3 tools/secret_scan.py` | **clean** |

## ★ ALEX: PLEASE TEST ON iPAD (landscape)
1. Open the live link. If it still looks like the old Navy v1.2, close and reopen the app once (the offline cache updates to `kia-v2-8`).
2. THE TANK should show the Tank Water palette, the chapter list and Shift cards, and the player name (default Avi). All text should be comfortably readable (16 px minimum).
3. Chapter I Wet Labs I.1 to I.3: no `← THE TANK` line under the tabs; the right column holds only the live controls with `RUN / CLEAR` docked at the bottom, all visible without scrolling. Under the live canvas sits one slim bar with `M1` to `M4 · APEX`, `i GOAL` and `? BRIEFING`. Tap `i GOAL` (or the lit mission pill again) to read the mission goal; tap `? BRIEFING` for the briefing.
4. MIRA ASKS: each depth (Tide Pool, Reef, Savanna Deck, Deep Vent) opens with its painted zone intro, uncropped. Deep Vent stays locked until Savanna Deck is passed.
5. Tap **TEST** in the top bar and enter the Demo passcode you chose. The button turns gold and reads **DEMO ON** (no banner); on Shifts and MIRA ASKS an **ANSWERS** button appears beside it. Tap **DEMO ON** to leave.
5b. Story panels: tap the ‹ › chevrons on the image edges or swipe sideways; the dots below stay on one row.
5c. Specimen Drawer records fill the landscape width with the art on the left and 22 px text on the right. Nothing should be cut off at the right edge. The three Chapter I records have new Tank Water plates, and there is no `← SPECIMEN DRAWER` line above them.
5d. Specimen Drawer *Hooke vs. Newton* and *The Draper's Secret Lens* are repainted in Hollywood day-for-night lighting: the walls, shelves, flasks, charts and portraits behind the figures should be clearly readable, not black.
5e. Shift I.1 STORY panels 1 to 9 are new Tank Water 4:3 paintings (uncropped), including the night Hooke panels 7 and 8 with readable backgrounds. The WATCH INTRO slides now use the new I.1 panels 1, 2 and 9.
5g. Shift II.1 STORY panels 1 to 9 and Shift II.2 STORY panels 1 to 8 are new Tank Water 4:3 paintings (uncropped).
5h. Shift II.3 STORY panels 1 to 9 and Shift II.4 STORY panels 1 to 8 are new Tank Water 4:3 paintings (uncropped). Chapter II art is now complete. Night lab panels should keep readable dome, walls and glassware, not black.
5f. Shift I.2 and Shift I.3 STORY panels are new Tank Water 4:3 paintings (uncropped). Chapter I art is now complete. The Royal Society panel in I.3 (panel 7) should show readable shelves and portraits behind the gentlemen, not black.
5i. THE TANK: Chapter III · Power Plant is unlocked in Demo Mode, with four Shift cards (III.1 Slow Fire, III.2 The Energy Coin, III.3 The Proton Dam, III.4 Running on Empty).
5j. Chapter III Wet Labs (Calorimeter Replay, ATP Glow Test, Proton Dam, Yeast Respirometer): all controls visible beside the live canvas with no scrolling; changes show live.
5k. Chapter III story panels temporarily reuse Chapter III key art until v2.9–v2.10. Check the 9 Chapter III key art and Specimen plates at your iPad brightness.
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
