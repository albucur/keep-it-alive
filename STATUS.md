# Keep It Alive · STATUS

**Build:** `v1.2` (Demo passcode set · DEEP CODE landscape fit · win toast moved) on top of v1.1 (Navy theme · iPad fit · tab icons) · **Updated:** 2026-12-13 (America/New_York)
**Live:** v1.1 is live at https://albucur.github.io/keep-it-alive/ (repo `albucur/keep-it-alive`, GitHub Pages from `main` root). v1.2 is packed and verified, not published.
**Release archive:** `site-v1.2.tar.gz` in the owner bot's persistent store under `backups/keep-it-alive/v1.2/` (SHA-256 in `site-v1.2.tar.gz.sha256`). Previous: `v1.1/site-v1.1.tar.gz`.
**main sha:** _(the v1.2 publish run fills this in)_ · **backup branch:** `backup/main-<v1.1 sha>` is created by the publish run.

## ★ ALEX: PLEASE TEST ON iPAD (landscape)
1. Open the live link after v1.2 is published. If it looks like v1.1, close and reopen the app once (the offline cache updates to `kia-v1-2`).
2. On THE TANK tap **DEMO MODE** and enter the Demo passcode you chose. DEMO MODE should open (capitals and extra spaces are fine). Everything unlocks and nothing is saved.
3. LIFE CODE vault and each lesson's LIFE CODE tab: switch to **DEEP CODE** and scroll through the cards in landscape. Each card should sit fully on screen under the top bar, with the heading visible. The longest cards may scroll inside their own box.
4. Finish a Toy: the "complete · LIFE CODE decrypted" message now appears top-left over the simulation, not over the controls, and taps pass through it.
5. Story panels, toys and Field Trials should still fit as in v1.1.
6. Airplane Mode after one full visit, then reload: everything still works offline.

## ★ OPEN QUESTIONS FOR ALEX
1. **Professor mode is parked** (your call: no saved games or scores yet). It keeps its placeholder code, so nobody can open it for now. Say when you want it set.
2. Kept art flaws (red sweater on p22/p25; a p14 tardigrade that's easy to spot): reroll or keep?
3. Navy theme uses the system font. Add the Lyceum serif headings (Cinzel)? That needs a vendored font file.

## QA results (v1.2, on the bot's computer)
| Gate | Result |
|---|---|
| `python3 tests/verify_answers.py` | **PASS** · 30 items × 200 seeds · 34,000 checks, 0 failed, 2 harmless warnings |
| `python3 tools/test_v1.py` | **PASS** · 1,463 checks, 0 failed: 6 static + 4 main viewports (1024×768, 1180×820, 768×1024 touch, 1440×900) + iPad-with-Safari heights 1180×740 and 1024×690 + demo-passcode unlock test |
| DEEP CODE fit (new) | 34 cards (vault + 3 lesson LIFE CODE tabs) × 5 landscape sizes × {student save with I.1–I.3 done, Demo Mode}: every card fits under the sticky top bar/tabs with the heading visible. Only 2 cards (1024×690, Demo banner) scroll inside their own box |
| Demo passcode (new) | wrong passcode rejected; chosen passcode unlocks DEMO MODE (also in capitals with spaces); `?demo=` link works; stored hash is SHA-256 only and not the placeholder; Professor hash still the placeholder |
| Story fit | all 25 panels at all 6 sizes |
| Offline reload | **PASS** · all 128 PRE entries cached in `kia-v1-2`; KaTeX_Main loaded; 0 `.katex-error` |
| External requests / CDN | **0** |
| Copy grep (forbidden phrases, `FORBID` in tests/verify_answers.py) | **0 hits** |
| Secret grep | **Clean.** The plaintext Demo passcode is not written anywhere as a passcode. The ordinary English word appears only in unrelated text ("four tiers", "four views") |

## What's live
v1.1 on `main`.

## What's waiting on Alex
- v1.2 publish approval, the iPad test pass, and the open questions.

## Next
- Publish v1.2 when asked (fresh small CloudAgent run: backup branch, SHA check, replace, STATUS sha follow-up, live checks).
- Milestone 2: Chapter II · Power Plant.
