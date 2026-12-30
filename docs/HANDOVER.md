# Keep It Alive · HANDOVER (zero-start pickup)

> **Read `README.md` → `START-HERE.md` → `WORKFLOW-RULES.md` first.** This is the technical manual behind them. Updated 2026-12-30 (America/New_York) — live `main` is at **v2.23** (Ch I–XIII + Finale 100% complete) to a bot on another account with no prior context and no files from the previous bot.

## 1. Project
Interactive, offline-capable, iPad-first (landscape) biology course for Avram (14). Owner: Alex Bucur (GitHub `albucur`, America/New_York). The player `{P}` (default **Avi**) is the junior night-shift keeper of **The Organism** in **THE TANK** at **Tidewell Biodome**.

**Course:** 13 chapters + Finale, from the canonical `docs/plans/keep-it-alive-master-script.md`:
I The Leaky Bubble · II The Chemical Workshop · III Power Plant · IV Catching Light · V The Code and the Copy · VI Splitting and Shuffling · VII Packets, Not Paint · VIII The Merger · IX The Tree of Life · X Too Big to Breathe · XI Out of Water & Holding Steady · XII Fast Signals · XIII The Arms Race · Finale · Keep It Alive: The Living Web (4 parts + MIRA ASKS "The Long Night").
(The older 9-chapter M0 syllabus in `handover/plans/M0-proposal.md` is superseded.)

Art direction and every asset brief: `docs/plans/keep-it-alive-art-plan.md`.

## 2. Zero-start setup on a fresh computer
1. **Clone:** `git clone https://github.com/albucur/keep-it-alive.git kia-build && cd kia-build` (public repo; reading needs no token).
2. **Get from Alex, on your first turn:**
   - a GitHub fine-grained token with contents write access to `albucur/keep-it-alive`, stored as the environment secret **`KEEP_IT_ALIVE_GITHUB_TOKEN`**;
   - the **Demo Mode passcode**, used only for local Playwright QA through the `KIA_DEMO_PW` environment variable. Alex supplies it in chat or as an environment secret. **Never write it in plaintext into any repo file, comment, test, doc, or log.** The app stores only its SHA-256 hash (`DEMO_HASH` in `assets/js/admin.js`).
3. **Python environment:**
   ```
   python3 -m venv .venv && . .venv/bin/activate
   pip install -r tests/requirements.txt        # sympy, playwright
   python -m playwright install --with-deps chromium
   ```
4. **Serve locally:** `python -m http.server 8000` from the repo root, then open http://localhost:8000/. To see everything at once, tap **TEST** in the top bar and enter the Demo passcode: the button turns into the gold **DEMO ON** and every chapter unlocks.
5. **Persistent storage:** keep release backups in your own persistent store under `backups/keep-it-alive/` as `vX.Y.tar.gz`, and **keep only the last two**.

## 3. Links
- Repo: https://github.com/albucur/keep-it-alive (GitHub Pages from `main` / root, already enabled)
- Live: https://albucur.github.io/keep-it-alive/

## 4. Architecture map (v2.8)
- **Static site, no bundler.** Pages set `<html data-root="...">` so shared JS builds relative links (`KIA.root()`).
- **`assets/js/store.js`** — progress model `window.KIA` (localStorage), multi-chapter progression across Chapters I–III, player name `{P}` default Avi.
- **`assets/js/shell.js`** — top bar (`◂ BACK` following `?from=`, TEST / `DEMO ON`, `ANSWERS`), sizes the stage to `visualViewport` on resize, scroll and rotation so the right edge never clips.
- **`assets/js/admin.js`** — Demo Mode (sessionStorage), passcodes compared as SHA-256 only; compact gold `DEMO ON` top-bar button, no banner. Professor mode is parked on a placeholder hash.
- **`assets/js/prof-answers.js`** — `ANSWERS` / plug-in tools in Demo Mode.
- **`assets/js/pages.js`, `ch1lib.js`** — Shift shell: tabs STORY · WET LAB · LIFE CODE · FIELD TRIAL · MARGIN NOTES · MUTATION LOG; story viewer with gallery `‹` `›` chevrons, swipe and single-row dots; Wet Lab shell with the slim mission bar (`M1–M4 · APEX`, `i GOAL`, `? BRIEFING`) under the canvas.
- **`assets/js/ride.js`, `ride-config.js`, `ride-splash.js`**, plus `chapters/chN/ride-data.js` and `ride.html` — MIRA ASKS four-round ladder (Tide Pool, Reef, Savanna Deck, Deep Vent), zone intro art in `assets/art/mira-asks/`.
- **`assets/js/deck*.js`, `deck-data.js`** — LIFE CODE vault (44 cards at v2.8). **`archive/records.js`, `archive/record.html`** — Specimen Drawer records (9 at v2.8), full-landscape two-column layout.
- **`assets/css/tank.css`** — Palette B · Tank Water UI, Wet Lab layout, gallery and record layouts. `shared.css` and others hold shared components.
- **Chapters:**
  - `chapters/ch1/` — hub, `f1` `f2` `f3` (Shift I.1–I.3), `ride.*`, `notes-data.js`
  - `chapters/ch2/` — hub, `g1`–`g4` (Shift II.1–II.4), `ride.*`, `notes-data.js`
  - `chapters/ch3/` — hub, `h1`–`h4` (Shift III.1–III.4), `ride.*`, `notes-data.js`
  - Each Shift folder: `index.html`, `story.js`, `toys.js` (Wet Lab), `field.js` (Field Trial).
- **Art:** `assets/art/ch01/`, `assets/art/ch02/`, `assets/art/ch03/` — 1152×864 WebP, 4:3. Names: `chNN-open`, `chNN-close`, `chNN-sK-thumb`, `chNN-sK-pNN` (story panels), `chNN-sdK` (Specimen plates). `assets/art/MANIFEST.txt` lists them. Chapter III has no `ch03-sK-pNN` story panels yet.
- **`sw.js`** — generated by `tools/gen_sw.py`; `CACHE = 'kia-v2-8'`, `KIA_BUILD = 'v2.8'`. `docs`, `tests`, `tools`, `refs`, `handover` are not precached.
- **Story overlays (v2.23):** `svgPass()` in `assets/js/shell.js` wraps or refits long overlay lines after applying the 16 px font floor. For a structured diagram where automatic fitting breaks the layout, add `data-nofit="1"` to its `<svg>` and lay it out by hand in the chapter `story.js`. `tools/test_v2.py` checks every overlay on every viewport, including inner boxes.
- **Tests:** `tests/verify_answers.py` with `tests/answer-keys/ch1.json`, `ch2.json`, `ch3.json`; `tools/test_v2.py` (6 viewports: 1180×820, 1180×740, 1024×768, 1024×690, 768×1024, 1440×900, plus Demo unlock); `tools/secret_scan.py`.

## 5. Build / test / publish procedure
1. Make the milestone changes locally. After adding or removing shipped files run `python3 tools/gen_sw.py`; when shipped files change, bump `CACHE` and `KIA_BUILD` in `tools/gen_sw.py` first (for example `kia-v2-9` / `v2.9`).
2. Gates, all must pass:
   ```
   python3 tests/verify_answers.py
   python3 tools/secret_scan.py
   KIA_DEMO_PW=<Demo passcode from Alex> python tools/test_v2.py
   ```
   Screenshots land in `tools/shots/` (git-ignored). Look at the key ones, including Wet Lab zero-scroll fit and art.
3. Update the living docs (`STATUS.md`, `CHANGES.md`, `PATCH-LIST.md`, `README.md`, `START-HERE.md`, `docs/HANDOVER.md`, `docs/OWNER-RULES-LEDGER.md`).
4. Commit and push directly:
   ```
   git add -A
   git -c user.name=albucur -c user.email=albucur@users.noreply.github.com commit -m "vX.Y: <summary>"
   git -c credential.helper= -c credential.helper='!f() { echo username=x-access-token; echo "password=$KEEP_IT_ALIVE_GITHUB_TOKEN"; }; f' push origin main
   git tag vX.Y && git -c credential.helper= -c credential.helper='!f() { echo username=x-access-token; echo "password=$KEEP_IT_ALIVE_GITHUB_TOKEN"; }; f' push origin vX.Y
   ```
   Never put the token in the remote URL or `.git/config`, and never print it.
5. Verify: `git status --short` empty, `git log origin/main..HEAD` empty, then poll https://albucur.github.io/keep-it-alive/ and `.../sw.js` until both return HTTP 200 and `sw.js` shows the new cache name.
6. Back up: `tar --exclude=.git -czf <store>/backups/keep-it-alive/vX.Y.tar.gz .` and delete backups older than the newest two.
7. Report to Alex: what is live, what changed, the live link, what to test on the iPad, and the "For Alex's Review" list. No SHAs or branch names unless something failed. Long documents go as PDF.

## 6. Current state (v2.8)
- **Chapters I and II: 100% complete**, including all story panels, Wet Labs, Margin Notes, Specimen Drawer and MIRA ASKS.
- **Chapter III · Power Plant: core complete (v2.8)** — Shifts III.1–III.4, zero-scroll Wet Labs, MIRA ASKS, Margin Notes, Specimen records, 9 key art/Specimen plates. Story panels temporarily reuse Chapter III key art.
- **Chapters IV–XIII + Finale:** planned in `docs/plans/`, ready to build.
- QA: Playwright 9,114/9,114; answers 61,644/61,644; 16.0 px floor; secret scan clean.

## 7. Next milestones
1. **`v2.9`** — dedicated Chapter III story panels for **Shift III.1 · Slow Fire** and **Shift III.2 · The Energy Coin**, painted one 4:3 1152×864 image each in Tank Water style, day-for-night where dim, character-accurate, zero text, wired into `chapters/ch3/h1/story.js` and `h2/story.js`.
2. **`v2.10`** — dedicated Chapter III story panels for **Shift III.3 · The Proton Dam** and **Shift III.4 · Running on Empty**. Chapter III is then 100% complete.
3. **Chapter IV · Catching Light** core (Shifts, zero-scroll Wet Labs, LIFE CODE, Field Trials, Margin Notes, Specimen records, MIRA ASKS, key art), then its story panels; continue through XIII and the Finale, following the Master Script and Art Plan.
4. **Any re-rolls Alex requests** from the queued review list (also in `STATUS.md`):
   - Chapter I: I.2 p05 (tardigrade a bit cute / easy to spot), I.3 p02 (swollen Organism on a shallow tray rather than submerged), I.3 p04 (stylized membrane hologram), I.3 p05 (salty side slightly ambiguous, extra beaker).
   - Chapter II: II.1 p01 and II.2 p01 (Organism in a shallow tray), II.1 p07 (Cavendish panel readable but slightly dimmer), II.2 p06 (Fischer with many crystal dishes), plus minor notes queued on II.3 p01, II.3 p05, II.3 p08, II.4 p01, II.4 p04, II.4 p06, II.4 p08.
   - Do not re-roll these unless Alex asks.

## 8. Standing rules
See `WORKFLOW-RULES.md` (current v2 rules) and `docs/OWNER-RULES-LEDGER.md` (dated history). Never put credentials, passcodes or tokens in any file; never put personal details about where Avram studies or lives in the repo.
