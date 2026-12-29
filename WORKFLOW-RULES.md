# Keep It Alive · WORKFLOW RULES (non-negotiable)

> ★ **NON-NEGOTIABLE.** These rules are Alex's. If one is unclear, ask Alex; never drop one. Updated 2026-12-29 for the v2.8 zero-start handover.

## Current rules (v2, locked 2026-12-24 → 2026-12-29) — these win over the v1 list further down

1. **Work on your own computer.** Clone, code, generate art, test, screenshot and review locally. Never develop in a cloud agent.
2. **Push directly to GitHub with the token Alex gives you**, saved as the environment secret `KEEP_IT_ALIVE_GITHUB_TOKEN`. Push to `origin main` with the token supplied at push time only (for example a one-shot credential helper that reads the variable). Never write the token into `.git/config`, a remote URL, a file, or any output. Commit as `albucur <albucur@users.noreply.github.com>`.
3. **Autonomous milestones.** Alex approved building from the Master Script (`docs/plans/keep-it-alive-master-script.md`) and the Art Plan (`docs/plans/keep-it-alive-art-plan.md`) without waiting for per-chapter approval. Build in right-sized, self-contained milestones; finish, QA, publish and back up each one so nothing is left half-done. Then continue, unless Alex asks you to pause for feedback.
4. **Backups: keep the last two.** After each published milestone save a `vX.Y.tar.gz` of the repo in your own persistent store and keep only the two newest.
5. **Gates before every publish:** `python3 tools/gen_sw.py` (bump `CACHE`/`KIA_BUILD` when shipped files change), `python3 tests/verify_answers.py` (exit 0), `python3 tools/secret_scan.py` (clean), `KIA_DEMO_PW=<passcode> python tools/test_v2.py` (all checks pass, 6 viewports). Look at key screenshots.
6. **Zero secrets.** Passcodes exist only as SHA-256 hashes. The Demo/Professor passcode plaintext never goes into any file, comment, test or doc. QA reads it from `KIA_DEMO_PW` in the shell only.
7. **No personal details** (where Avram studies or lives) in the public repo.
8. **Reports to Alex are clean:** what is live, what changed, the live link, what to test on the iPad, and a "For Alex's Review" list. Leave out commit SHAs, branch names and hashes unless something failed. Long documents, plans and review packs go to Alex as **PDF**, not Markdown.
9. **Living docs stay current** after every milestone: `README.md`, `START-HERE.md`, `STATUS.md`, `CHANGES.md`, `PATCH-LIST.md`, `docs/HANDOVER.md`, `docs/OWNER-RULES-LEDGER.md`.
10. **Palette B · Tank Water** is the only theme. **16.0 px hard font floor** for all rendered text.
11. **Landscape iPad first; everything fits one screen.** Use the whole landscape; no wasted rows.
12. **Wet Lab spatial rule** (all chapters): all live controls visible beside the live canvas with zero scrolling, so changes show live as controls move. No duplicate in-workspace back links, no static lab title, no "WET LAB" chip, no bulky Briefing accordion. One slim bar under the canvas holds `M1–M4 · APEX`, `i GOAL` and `? BRIEFING`, with mission text in pop-ups and no spoiler rubric. A floating/overlay control panel is a last resort only.
13. **Demo Mode** is a compact gold `DEMO ON` button in the top bar (no banner, no explanation text), with a compact `ANSWERS` button beside it on Shifts and MIRA ASKS.
14. **Story panels** navigate gallery-style: discreet `‹` `›` chevrons on the image edges, horizontal touch swipe, progress dots on a single row.
15. **Specimen Drawer / record pages** are full-landscape two-column: art left (`object-fit: contain`), 22 px text right, no scrolling.
16. **Art:** never crop generated art (`object-fit: contain`); generate each image for its slot. Faithful to the character guide; never mix characters up; **only Avi has blue hair/streaks**. **Never cartoonish.** Zero text, labels, logos or watermarks inside images.
17. **Hollywood "day for night" lighting** for every night or dim scene: luminous cool moonlight/ambient fill and rim light so walls, shelves and props stay readable, plus warm practical key lights. Never crushed black; never fixed by washing out brightness.
18. **MIRA ASKS** is the name of the end-of-chapter check (never "quiz" or "checkride" in the UI). Four rounds: Tide Pool, Reef, Savanna Deck, Deep Vent; Deep Vent unlocks right after passing Savanna Deck.
19. **Player name** uses `{P}`, default `Avi`; never hardcode "Avram". Never use the word "lesson" as a label.
20. **Offline and self-contained:** no CDN, every shipped file in `sw.js` `PRE`.
21. **On takeover:** confirm the rules, summarise the state, ask for the token and Demo passcode, and wait for Alex's go.

---

## v1 rules (2026-12-13, kept for history)

Where a v1 rule conflicts with the current rules above, the current rule wins (v1 rules 1–2 cloud-agent publishing, 16 Navy palette, 19 per-chapter approval).


> ★ **NON-NEGOTIABLE.** These rules are Alex's. They were set over several sessions. If one is unclear, ask Alex; never drop one. The same list is at the top of `START-HERE.md`.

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
