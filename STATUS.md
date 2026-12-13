# Keep It Alive · STATUS

**Build:** `v1` (Engine + Chapter I · The Leaky Bubble) · **Updated:** 2026-12-13 (America/New_York)
**Live:** not yet published. Target: https://albucur.github.io/keep-it-alive/ (repo `albucur/keep-it-alive`, public, GitHub Pages from `main` root).
**Release archive:** `site-v1.tar.gz` in the owner bot's persistent store under `backups/keep-it-alive/v1-ch1/` (SHA-256 in `site-v1.tar.gz.sha256`).
**main sha:** _(filled in by the publish run)_ · **backup branch:** none yet (first publish).

## ★ ALEX: PLEASE TEST ON iPAD
1. Open the live link in Safari, then Share → Add to Home Screen. Open it from the icon.
2. Hub: the Tank shows zone I; tap **WATCH INTRO**, swipe/tap through, close it.
3. Chapter I → I.1 *Oil and Water*: read all story panels (art should be the real Bio-Lume Lab panels, no gradient placeholders).
4. TOY: build a micelle (M1), a sheet (M2), then close the bubble (M3). Try the **Break-One-Rule** switch once.
5. LIFE CODE tab: equations render as typeset math (no red error text). Flip LITE / DEEP.
6. FIELD TRIAL *Detergent Drift*: drag a feed, set filters, run the waves; check the one-line simplification note.
7. Finish I.2 and I.3, then MIRA ASKS: the dive splash plays and **SKIP →** works; Deep Vent stays "? · CLOAKED" until a perfect Savanna.
8. Turn on Airplane Mode after one full visit and reload: pages and math still work offline.
9. Check that every button is easy to hit with a finger in portrait and landscape.

## ★ OPEN QUESTIONS FOR ALEX
1. **Professor / Demo passcodes.** The build ships *placeholder* SHA-256 hashes in `assets/js/admin.js` (no passcode env vars were set at build time and no plaintext is stored anywhere). Tell the bot the two passcodes you want; it will swap in their hashes (plaintext never goes into any file).
2. Art flaws kept on purpose (see PATCH-LIST.md): Avram in a red sweater instead of the vest on p22/p25; the I.2 tardigrade (p14) is more prominent than "easy to miss". Reroll or keep?
3. First publish creates the repo. OK to create `albucur/keep-it-alive` as **public** with GitHub Pages on `main` / root (your M0 default)?

## QA results (v1, on the bot's computer)
| Gate | Result |
|---|---|
| `python3 tests/verify_answers.py` | **PASS** · 30 items × 200 seeds · 34,000 checks, 0 failed, 2 harmless warnings |
| `python3 tools/test_v1.py` (Playwright, Chromium) | **PASS** · 1,043 checks, 0 failed (3 static + 260 × 4 viewports: 1024×768, 1180×820, 768×1024 touch, 1440×900) |
| Offline reload (service worker, `set_offline(True)`) | **PASS** · all 128 PRE entries cached; `document.fonts.check('1em KaTeX_Main')` true; KaTeX renders, 0 `.katex-error` |
| External requests / CDN | **0** (every request is same-origin; KaTeX 0.16.11 vendored) |
| Copy grep (forbidden phrases, `FORBID` in tests/verify_answers.py) | **0 hits** (only the forbid-regex inside the test itself) |
| Secret grep (password, passphrase, token, secret, cookie, api_key, ghp_, github_pat, emails, vault ids) | **Clean.** Hits are story words only ("The Draper's Secret Lens", "secret lenses") and the passcode field's `type="password"` attribute. No emails. |

## What's live
Nothing yet. v1 is packed and verified, waiting for the first CloudAgent publish.

## What's waiting on Alex
- iPad test pass (checklist above) and the 3 open questions.

## Next
- Publish v1 (fresh, small CloudAgent run), then STATUS.md follow-up commit with the new sha.
- Milestone 2: Chapter II · Power Plant (script + checkride plan for approval first).
