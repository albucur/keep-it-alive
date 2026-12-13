# Keep It Alive · STATUS

**Build:** `v1` (Engine + Chapter I · The Leaky Bubble) · **Updated:** 2026-12-13 (publish run)
**Live:** https://albucur.github.io/keep-it-alive/ — needs one-time GitHub Pages toggle (main / root). Repo `albucur/keep-it-alive` is public; v1 is on `main`.
**Release archive:** `site-v1.tar.gz` SHA-256 `18cf91ce0bc110b7556489afc3e8935ae92fadc06a4e62afb5aad8c6c0abff2d` (owner bot store `backups/keep-it-alive/v1-ch1/`).
**Publish commit:** `3fa1e6f5318b7f8e2ed8e1d704353b350629cb69` · **backup branch:** `backup/main-bdaeccf`.
**GitHub Pages:** needs one-time GitHub Pages toggle (main / root). `GET /repos/albucur/keep-it-alive/pages` returned 404; `POST` to enable `main` / `/` returned 403 (`Resource not accessible by integration`). Live URLs were not polled.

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
v1 is on `main` at `3fa1e6f5318b7f8e2ed8e1d704353b350629cb69` (backup `backup/main-bdaeccf`; archive SHA-256 `18cf91ce0bc110b7556489afc3e8935ae92fadc06a4e62afb5aad8c6c0abff2d`). GitHub Pages is not serving yet: needs one-time GitHub Pages toggle (main / root). Target: https://albucur.github.io/keep-it-alive/

## What's waiting on Alex
- iPad test pass (checklist above) and the 3 open questions.

## Next
- One-time GitHub Pages toggle: Settings → Pages → Deploy from branch `main` / root. After that, https://albucur.github.io/keep-it-alive/index.html and https://albucur.github.io/keep-it-alive/sw.js should return HTTP 200 and `sw.js` should contain `kia-v1`.
- Milestone 2: Chapter II · Power Plant (script + checkride plan for approval first).
