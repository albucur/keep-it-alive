# Keep It Alive · STATUS

> Taking over? Read `START-HERE.md` then `WORKFLOW-RULES.md` first (repo root).

**Updated:** 2026-12-13 (America/New_York, publish run) · **Build:** `v1.2.1` handover is live (zero-start docs; app identical to v1.2: Demo passcode · DEEP CODE landscape fit · win toast, on top of v1.1 Navy theme · iPad fit · tab icons) · service-worker cache `kia-v1-2`.
**Live:** https://albucur.github.io/keep-it-alive/ (repo `albucur/keep-it-alive`, GitHub Pages from `main` root). `START-HERE.md`, `index.html`, and `sw.js` all HTTP 200; live `sw.js` contains `kia-v1-2`.
**Handover (v1.2.1):** the zero-start handover is in place: `START-HERE.md`, `WORKFLOW-RULES.md`, rewritten `docs/HANDOVER.md`, and the non-shipped `handover/` folder (art sources, plans, scripts, previews, `ONBOARDING-PROMPT.md`). App behaviour is identical to v1.2; the cache name stays `kia-v1-2`.
**Release archive:** `site-v1.2.1-handover.tar.gz` SHA-256 `c2f905b4677f8f5db7230b7afbdf96a72a6fce10e707e806e3daf31aec90cccb` (owner bot store `backups/keep-it-alive/v1.2.1-handover/`).
**Publish commit:** `b8bed33176f4c7950b93dec2fc30d83b4abe8d84` · **backup branch:** `backup/main-e8f7485`.
**Next:** Chapter II · Power Plant (script and checkride plan for Alex's approval first). Waiting on Alex: the questions below.


## ★ ALEX: PLEASE TEST ON iPAD (landscape)
1. Open the live link. If it does not look like v1.2, close and reopen the app once (the offline cache updates to `kia-v1-2`).
2. On THE TANK tap **DEMO MODE** and enter the Demo passcode you chose. DEMO MODE should open (capitals and extra spaces are fine). Everything unlocks and nothing is saved.
3. LIFE CODE vault and each lesson's LIFE CODE tab: switch to **DEEP CODE** and scroll through the cards in landscape. Each card should sit fully on screen under the top bar, with the heading visible. The longest cards may scroll inside their own box.
4. Finish a Toy: the "complete · LIFE CODE decrypted" message now appears top-left over the simulation, not over the controls, and taps pass through it.
5. Story panels, toys and Field Trials should still fit as in v1.1.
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
v1.2.1 handover is on `main` and served at https://albucur.github.io/keep-it-alive/. App behaviour matches v1.2; cache `kia-v1-2`. `START-HERE.md` HTTP 200.

## What's waiting on Alex
- The iPad test pass, and the open questions.

## Next
- Milestone 2: Chapter II · Power Plant (script and checkride plan for Alex's approval first).
