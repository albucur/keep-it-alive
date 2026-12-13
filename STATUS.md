# Keep It Alive · STATUS

**Build:** `v1.1` (Navy theme · iPad fit · tab icons) on top of v1 (Engine + Chapter I) · **Updated:** 2026-12-13 (America/New_York)
**Live:** v1 is live at https://albucur.github.io/keep-it-alive/ (repo `albucur/keep-it-alive`, GitHub Pages from `main` root). v1.1 is packed and verified, waiting for publish.
**Release archive:** `site-v1.1.tar.gz` in the owner bot's persistent store under `backups/keep-it-alive/v1.1/` (SHA-256 in `site-v1.1.tar.gz.sha256`). Previous: `v1-ch1/site-v1.tar.gz`.
**main sha:** _(the v1.1 publish run fills this in)_ · **backup branch:** `backup/main-<v1 sha>` is created by the publish run.

## ★ ALEX: PLEASE TEST ON iPAD
1. Open the live link after the v1.1 publish. If you still see the old cream look, close and reopen the app once (the offline cache updates to `kia-v1-1`).
2. Lessons I.1–I.3, STORY tab: step through every panel in landscape **and** portrait. The heading, the tab row, the panel, the ← / → buttons and the caption should all sit on one screen with no scrolling. Long captions scroll inside their own box.
3. Tab rows: lesson tabs (Story, Toy, LIFE CODE, Field Trial, Mutation Log) and the new section row on the shell pages (The Tank, Chapter I, Toys & Field Trials, Checkrides, LIFE CODE, Specimen Drawer). Each concept should use the same icon everywhere.
4. Navy theme: is text easy to read everywhere? Is LIFE CODE math light on dark? Do the art panels look good on navy?
5. TOY and FIELD TRIAL: the simulation stage fits on screen.
6. LIFE CODE (vault and lesson tab): each card fits one screen (one wide card per row, text in two columns on iPad landscape).
7. MIRA ASKS: tier buttons, questions and results read well on navy.
8. Airplane Mode after one full visit, then reload: everything still works offline.

## ★ OPEN QUESTIONS FOR ALEX
1. **Professor / Demo passcodes** (still open from v1): the build ships placeholder SHA-256 hashes in `assets/js/admin.js`. Tell the bot the two passcodes you want; only their hashes go into the code.
2. Kept art flaws (red sweater on p22/p25; a p14 tardigrade that's easy to spot): reroll or keep?
3. Navy theme uses the app's system font. Want the Lyceum serif headings (Cinzel) too? That needs a vendored font file.

## QA results (v1.1, on the bot's computer)
| Gate | Result |
|---|---|
| `python3 tests/verify_answers.py` | **PASS** · 30 items × 200 seeds · 34,000 checks, 0 failed, 2 harmless warnings |
| `python3 tools/test_v1.py` | **PASS** · 1,386 checks, 0 failed: 4 static + 343 × 4 viewports (1024×768, 1180×820, 768×1024 touch, 1440×900) + fit checks at iPad-with-Safari heights 1180×740 and 1024×690 |
| Story fit | all 25 panels pass at all 6 sizes: title, tabs, crisis line, 4:3 panel, ← / → buttons and caption all inside the viewport |
| Tab icons | every lesson tab, section tab and hub button has its icon (checked on every page) |
| Contrast | WCAG AA spot-check (4.5:1 body, 3:1 large) passes on every page and viewport |
| Offline reload | **PASS** · all 128 PRE entries cached in `kia-v1-1`; KaTeX_Main font loaded; math renders, 0 `.katex-error` |
| External requests / CDN | **0** |
| Copy grep (forbidden phrases, `FORBID` in tests/verify_answers.py) | **0 hits** |
| Secret grep | **Clean** (only story words like "The Draper's Secret Lens" and the passcode field's `type="password"`) |

## What's live
v1 (Engine + Chapter I) on `main`.

## What's waiting on Alex
- The iPad test pass above and the 3 open questions.

## Next
- Publish v1.1 with a fresh, small CloudAgent run (backup branch first, then a STATUS.md sha follow-up commit).
- Milestone 2: Chapter II · Power Plant (script + checkride plan for approval first).
