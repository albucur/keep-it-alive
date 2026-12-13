# START HERE · Keep It Alive

*For a bot that knows nothing about this app. Written 2026-12-13 (America/New_York). Everything you need is in this repo; read this file, then `WORKFLOW-RULES.md`.*

## ★ WORKFLOW RULES (non-negotiable; full copy in `WORKFLOW-RULES.md`)

### 1. LOCAL-ONLY BUILD AND TEST; THE CLOUD AGENT ONLY PUBLISHES
All coding, generators, tests, builds, screenshots and screenshot review happen on the bot's own computer, in a working copy (`/workspace/kia-vN-build/` or similar). Never develop, test or look at screenshots in a cloud agent. A cloud agent (or any publish-only job) only publishes work that has already passed every gate here. The bot never pushes to GitHub itself unless Alex says otherwise.

### 2. THE PUBLISH SEQUENCE (exact, every time)
Pack the verified build as `site-vNN.tar.gz` plus `.sha256` and a manifest in the bot's persistent store, then send a fresh, small publish-only job that does exactly this:
1. Make sure `main` is current. `OLD_SHA=$(git rev-parse --short HEAD)`. Create and push the backup branch `backup/main-<OLD_SHA>` **before** touching `main`.
2. Verify the archive's SHA-256 equals the expected value. **If it does not match, or the file is unreadable, STOP and report.**
3. Replace `main`'s content with the archive: remove tracked files (keep `.git/`), extract the archive into the repo root, confirm `.nojekyll`, `index.html`, `sw.js`, `STATUS.md` and `refs/` exist (keep `.nojekyll` and `refs/` in every release), stage everything.
4. Commit as `albucur <albucur@users.noreply.github.com>` (`git -c user.name=albucur -c user.email=albucur@users.noreply.github.com commit -m "vNN: <summary>"`) and push to `origin main`.
5. GitHub Pages is already enabled (branch `main`, path `/`). Poll `https://albucur.github.io/keep-it-alive/index.html` and `.../sw.js` every 15 s for up to 3 minutes until `index.html` is HTTP 200 **and `sw.js` contains the current cache name** (for example `kia-v1-2`).
6. Follow-up commit (same author): update `STATUS.md` with the live commit SHA, backup branch, archive SHA-256 and live URL; push.
7. Report back: backup branch, both commit SHAs, Pages result, HTTP statuses.
A ready-to-paste job text is in `handover/publish/CLOUD-AGENT-PUBLISH-JOB.md`.

### 3. CLEAN PUBLISH REPORTS TO ALEX
Reports to Alex leave out SHAs, branch names and hashes (they live in `STATUS.md`) **unless something failed**. A report says: what is live now, what changed, the live link, and what to test on the iPad.

### 4. NEVER PUBLISH PARTIAL MILESTONES
Keep milestones conservative. Save a numbered archive (with SHA-256) after each finished one. Never leave much work unsaved. Do not publish half a milestone unless Alex asks.

### 5. BACKUPS: KEEP THE LAST 1-2
Keep only the last one or two `backup/main-*` branches and archives. **Ask Alex before the first prune.**

### 6. LIVING DOCS STAY CURRENT
After every step update: `STATUS.md` (live state, tests, waiting on Alex, a section headed "★ ALEX: PLEASE TEST ON iPAD" and the open questions), `CHANGES.md`, `PATCH-LIST.md`, `README.md`, `docs/HANDOVER.md` and `docs/OWNER-RULES-LEDGER.md`. A bot that knows nothing must be able to continue from them.

### 7. ZERO SECRETS
No credentials, tokens or keys in any file. Passcodes exist only as SHA-256 hashes (input is trimmed and lowercased before hashing); the plaintext never goes into any file, comment, test or doc. Run `python3 tools/secret_scan.py` before every publish; it must print "clean". Tests that need the real Demo value read it from the `KIA_DEMO_PW` environment variable set only in the shell.

### 8. NO PERSONAL DETAILS IN THE REPO
The repo is public. Name Avram by first name and interests only. No name of the institution he attends, no country, city or address, anywhere (docs, art prompts, comments, file names). `tools/secret_scan.py` enforces this.

### 9. BANNED BOOK-REFERENCE PHRASING
Never write the two banned book-reference phrasings (the exact regex is `FORBID` in `tests/verify_answers.py`; do not copy them into any file, docs included). Mark extra material with `BONUS:` alone.

### 10. OFFLINE AND SELF-CONTAINED
KaTeX 0.16.11 + mhchem are vendored; zero external CDN URLs; no network calls at run time. Every shipped file must be in `sw.js` `PRE` (regenerate with `python3 tools/gen_sw.py`; folders `tests, tools, docs, refs, handover` are not shipped to the cache). Bump `CACHE` and `KIA_BUILD` in `tools/gen_sw.py` whenever a shipped file changes, and update the matching static check in `tools/test_v1.py`.

### 11. THE ANSWER GATE
`python3 tests/verify_answers.py` must exit 0 before any release (sympy answer keys, 30 items x 200 seeds, banned-copy guard).

### 12. THE BROWSER QA GATE
`python3 tools/test_v1.py` (Playwright Chromium) at 1024x768, 1180x820, 768x1024 (touch), 1440x900, plus iPad-with-Safari-bars sizes 1180x740 and 1024x690. Required: 0 console/page errors, 0 broken images, 0 horizontal overflow, every tap target at least 44 px, 0 `.katex-error`, 0 external requests, and a working offline reload.

### 13. THE APP IS ALWAYS USED ON iPAD LANDSCAPE
Landscape iPad is the primary QA target. Portrait must not break but is secondary.

### 14. EVERYTHING FITS ONE SCREEN
Every story panel plus its text fits one iPad screen with the heading and the top buttons visible and reachable without scrolling. Same for toys, Field Trials, LIFE CODE cards and checkride screens.

### 15. TAB ICONS ARE CONSISTENT APP-WIDE
One inline-SVG icon per concept (`assets/js/icons.js`), reused on every tab row and button for that concept. Local SVG only.

### 16. NAVY DARK PALETTE IS THE ONLY THEME
Source: https://pearl-aurora-eagle-umbra.grok.me/ (`css/style.css` `:root`). `--bg #070c22` · `--bg2 #0c1534` · `--card #101b40` · `--card2 #15224f` · `--card3 #1c2b5e` · `--ink #eef1fb` · `--muted #9aa6c8` · `--gold #e0b25a` · `--gold2 #f5d48e` · `--blue #4da3ff` · `--red #ef6b5f` · `--emerald #5fd0a0` · `--teal #2dd4bf` · `--teal-l #5EEAD4` · `--coral #f08a72` · text on bright fills `#0a1230` · lines `rgba(160,190,255,.16)` and `.34` · radial glows `#1a2a66` / `#1b1440` · `theme-color #070C22`. Body text stays WCAG AA.

### 17. LOOK AT EACH SCREENSHOT ONCE
Review a screenshot once and move on. Run long jobs in the background, resume from the last saved milestone after a crash, and send progress updates only at real milestones.

### 18. AVRAM TIE-INS AND LOOK
Avram (14): **ice hockey is the primary personal tie-in**; volleyball and drums are secondary; video games stay. **Only Avram has blue hair/streaks.** Any other character drawn with blue hair gets regenerated. Canonical refs: `refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png`.

### 19. ALEX APPROVES BEFORE A CHAPTER IS BUILT
For every chapter, get Alex's approval of the script and checkride plan, then of the model sheets and art, **before** building the engine work. Never build ahead of approval.

### 20. ON TAKEOVER: CONFIRM, THEN WAIT
A new bot reads these rules, confirms them back to Alex, summarises the state, and then waits for Alex's go. No changes, commits or publishes before that.

---

## 1. What the app is
**Keep It Alive** is an interactive biology casebook that teaches biology from first principles (crisis, constraint, derive, then name) through an iPad-first, offline-capable web app. The student is the life-support officer for **The Organism**, one fragile bubble of life living in **THE TANK**, the central bay of **Tidewell Biodome** (a floating research habitat with tide pools, a reef tank, a savanna deck and a deep-vent sub-bay). Each chapter is one survival crisis, one organ system and one SYSTEM ONLINE card on the hub.
- **9 chapters + Finale, 32 lessons.** I The Leaky Bubble · II Power Plant · III The Recipe and the Editor · IV The Merger · V Too Big to Breathe · VI Crawling Out · VII Running Hot · VIII The Arms Race · IX Thinking Meat · Finale: Keep It Alive.
- **Lesson tabs:** STORY · TOY · LIFE CODE (the card vault; the M0 plan called it LAB CARDS) · FIELD TRIAL · MUTATION LOG. **MIRA ASKS** is the checkride ladder: Tide Pool, Reef, Savanna (certifies VIABLE ✓), Deep Vent (cloaked until a perfect Savanna).
- **Look:** Bio-Lume Lab painted art (anime/game-cinematic; bioluminescent teal and emerald against warm coral, sand and sunset amber; zero text inside generated images) on the **Navy** dark UI theme.
- **Cast:** Avram (hero), Mira (dry examiner and lab partner), Pip Osmo (lovable intern who gets one detail wrong per chapter), Charlie (Darwin hologram, from Ch III), troublemakers The Leak, The Drain, Spore, The Grinder. Historical figures appear only in historical-only panels.
- **Stack:** static HTML/CSS/vanilla JS, no bundler, no CDN, offline service worker, progress in localStorage. Live: https://albucur.github.io/keep-it-alive/ · repo `albucur/keep-it-alive` (public; GitHub Pages from `main` / root).
- **Sibling:** *Build the Suit* (physics, repo `albucur/physics-workshop`) sets the quality bar and the house patterns.

## 2. Who
- **Owner:** Alex Bucur, GitHub `albucur`, time zone America/New_York (ET). He approves scripts, art and publishes, and tests on his iPad.
- **Learner:** Avram, 14, a strong, curious teen reader and gamer. Interests: **ice hockey (primary tie-in)**, volleyball and drums (secondary), video games. Only Avram has blue hair/streaks. Treat him as a full teen: never dumb the science down.

## 3. Current state (2026-12-13)
- **v1.2 is live** on `main` (cache name `kia-v1-2`). It has the engine plus **Chapter I · The Leaky Bubble** (3 lessons, 3 Toys, 3 Field Trials, 17 LIFE CODE cards, 30 checkride items), the Navy theme, the iPad fit rule, consistent tab icons, the Demo passcode (hash only) and the DEEP CODE landscape fit.
- **This handover (v1.2.1)** changed only docs and the non-shipped `handover/` folder; app behaviour is identical to v1.2.
- **Next:** Chapter II · Power Plant, following the plan in `handover/plans/` (M0) and the rules above (script and checkride plan for Alex's approval first).
- **Parked:** Professor mode (placeholder passcode hash; Alex's call: no saved games or scores to protect yet).
- **Kept art flaws** (red sweater on p22/p25; a p14 tardigrade that is easy to spot) are listed in `PATCH-LIST.md`: reroll or keep is an open question for Alex.
- Live state, open questions and the iPad test list: `STATUS.md`.

## 4. Reading order
1. `START-HERE.md` (this file) → 2. `WORKFLOW-RULES.md` → 3. `STATUS.md` (live state, ★ test list, open questions) → 4. `docs/HANDOVER.md` (architecture, file map, procedures) → 5. `docs/OWNER-RULES-LEDGER.md` (every owner rule and locked decision, dated) → 6. `PATCH-LIST.md` and `CHANGES.md` → 7. `docs/plans/` (Chapter I script and checkride plan, V1 / V1.1 / V1.2 decision logs) → 8. `handover/README.md` and `handover/plans/M0-proposal.md` (the full nine-chapter plan, cast and checkride design).

## 5. Repo map
```
START-HERE.md  WORKFLOW-RULES.md  STATUS.md  README.md  CHANGES.md  PATCH-LIST.md
index.html toys.html checkrides.html     hub + shortcut pages          (shipped)
chapters/ch1/ …  deck/  archive/  admin/ lessons, LIFE CODE vault, record archive, Professor console (shipped)
assets/{css,js,art,icons,vendor/katex}   engine, art (576x432 JPEG), inline icons, vendored KaTeX (shipped)
sw.js manifest.webmanifest .nojekyll     offline cache (generated), PWA manifest
tests/    verify_answers.py + answer keys                      (not shipped)
tools/    generators, test_v1.py, secret_scan.py, sheets/      (not shipped)
docs/     HANDOVER.md, OWNER-RULES-LEDGER.md, plans/           (not shipped)
refs/     Avram canonicals, style swatch, model sheets         (not shipped)
handover/ art-source/ plans/ scripts/ publish/ previews/ ONBOARDING-PROMPT.md   (not shipped)
```

## 6. Build, test, pack, publish (short form; details in `docs/HANDOVER.md` §5)
```
cd <your working copy>
python3 tools/gen_data.py && python3 tools/gen_pages.py && python3 tools/gen_sw.py   # after content/file changes
python3 tests/verify_answers.py                    # exit 0
KIA_DEMO_PW=<set in shell only> python3 tools/test_v1.py   # exit 0; 4 viewports + 2 iPad-with-bars sizes
python3 tools/secret_scan.py                       # "clean"
bash handover/scripts/pack_release.sh v1.3 <out-dir>        # archive + .sha256 + manifest
bash handover/scripts/verify_release.sh <archive>           # fresh unpack, re-run both gates
```
Publishing is rule 2 (backup branch, SHA check, replace main, commit as albucur, push, poll Pages, follow-up STATUS commit). Tools needed: Python 3.11+, sympy, Playwright (Python) with Chromium. Pillow is useful for art crops (`tools/crop_sheet.py`).

## 7. Account-specific setup the new bot must do itself
1. **Archive storage.** Keep your own numbered release archives (`site-vNN.tar.gz` + `.sha256` + manifest) in your own persistent store. The repo's `handover/` folder already holds everything that was local-only (art sources, plans, scripts, previews), and `main`'s git history is the other backup.
2. **GitHub access** to `albucur/keep-it-alive`. **Alex must grant it** to your account (or give you a publish route he approves). Without it you can read the public repo but not publish.
3. **A way to publish** that matches rule 1: a fresh publish-only cloud-agent run, or whatever Alex approves. Ask Alex which.
4. GitHub Pages is **already enabled** (branch `main`, path `/`); do not re-enable it.
5. A local build folder, a Python environment with sympy and Playwright, and an image-generation route for new panels (see `handover/README.md` for the art pipeline).

## 8. First message to Alex
Confirm the rules back in your own words, summarise the state in about five lines, list the account setup you still need, then **wait for Alex's go**. The paste-in prompt Alex uses is `handover/ONBOARDING-PROMPT.md`.
