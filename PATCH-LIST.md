# Keep It Alive · PATCH LIST (open fixes and requests)

## v2.23 on `main` (2026-12-30)
- [x] Long story overlay lines are no longer cut off at the right edge or spilling out of inner boxes (pre-existing issue reported in v2.22).
- [x] `tools/test_v2.py` checks every story overlay on all viewports.
- [ ] **For Alex's review:** the remaining art review items listed under v2.22 below.

## v2.22 on `main` (2026-12-30)
- [x] The 4 placeholder panels (ch11-s1-p02, ch11-s4-p06, ch13-s1-p01, fin-s2-p02) now ship finished art.
- [x] 18 flagged panels replaced with clearly better re-rolls; 45 kept as-is.
- [x] Demo passcode checks pass (5/5 demo-unlock checks).
- [ ] **For Alex's review:** ch12-s2-p03 (Mira still sleeveless); fin-s1-p04 (Gause looks down at the tubes); fin-s4-p06 (Organism small and low at the left); kept-as-is panels listed in the report.
- [x] **Known issue (pre-existing, fixed in v2.23):** long story overlay lines were cut off at the right edge of the overlay box on some panels.

## v2.21 hotfix on `main` (2026-12-30)
- [x] Chapter XIII and Finale hub headings no longer show Chapter XII's "Milliseconds Matter" caption.
- [x] Finale F.2 Wet Lab labels and other right-edge canvas clipping from Chapter IV through the Finale fixed.
- [ ] **Parked for later art re-roll (4 total):** `ch11-s1-p02.webp`, `ch11-s4-p06.webp`, `ch13-s1-p01.webp`, `fin-s2-p02.webp`.
- [ ] **Parked for Alex:** Demo passcode mismatch. `admin.js` left unchanged.

## v2.20 status on `build` branch (2026-12-30, unpublished; `main`/live is still v2.8)
- [x] **Milestone 12 · Finale · Keep It Alive: The Living Web 100% complete** (`chapters/fin/` with parts `s1`–`s4`, `ch: 14` / `ride14` / `viable14` in `store.js`; 34 art assets including `fin-longnight.webp` backdrop; 24 story panels + vector SVG overlays; 4 zero-scroll Wet Labs; 4 Field Trials; 13 LIFE CODE cards [179 total]; 3 Specimen Drawer records [42 total]; 28 course-wide MIRA ASKS *The Long Night* items + Dawn course-complete ending with `fin-close.webp`, Mira's first full smile, and 13/13 tardigrade bonus; `kia-v2-20` / 813 SW PRE entries; 0 real QA failures).
- [ ] **Parked for later art re-roll (4 total):**
  - `assets/art/ch11/ch11-s1-p02.webp`
  - `assets/art/ch11/ch11-s4-p06.webp`
  - `assets/art/ch13/ch13-s1-p01.webp`
  - `assets/art/fin/fin-s2-p02.webp` (placeholder art; wired with carbon/nutrient-cycle circle vs one-way energy flow SVG teaching overlay)
- [ ] **Next:** Final review & merge/publish `build` → `main` (do not publish until Alex approves).

## v2.19 status on `build` branch (2026-12-30, unpublished; `main`/live is still v2.8)
- [x] **Chapter XIII · The Arms Race 100% complete** (26 art assets, 3 Shifts `r1`–`r3` with vector SVG overlays for all manifest `App overlay:` slots + geometric clear-zone & resistant-colony ring SVG overlay on `ch13-close.webp`, 3 zero-scroll Wet Labs, 3 Field Trials, 14 LIFE CODE cards [166 total], 3 Specimen Drawer records [39 total], 28 MIRA ASKS items, `kia-v2-19` / 759 SW PRE entries, 28,645/28,648 QA checks PASS with 0 real failures).
- [ ] **Parked for later art re-roll:** `assets/art/ch13/ch13-s1-p01.webp` (placeholder art; wired normally with `BREACH · ALARM: OFF` + skin-barrier-broken overlay), alongside `assets/art/ch11/ch11-s1-p02.webp` and `assets/art/ch11/ch11-s4-p06.webp`.
- [ ] **Next:** Milestone 12 (`v2.20` — Finale · The Living Web).

## v2.18 status on `build` branch (2026-12-30, unpublished; `main`/live is still v2.8)
- [x] **Chapter XII · Fast Signals 100% complete** (33 approved art assets, 4 Shifts with vector SVG overlays for all manifest `App overlay:` slots including full spinal reflex-arc loop on `ch12-s3-p03`, 4 zero-scroll Wet Labs, 4 Field Trials, 15 LIFE CODE cards [152 total], 3 Specimen Drawer records [36 total], 28 MIRA ASKS items).
- [ ] **Parked for later art re-roll:** `assets/art/ch11/ch11-s1-p02.webp` and `assets/art/ch11/ch11-s4-p06.webp` (placeholder art slots; app SVG overlays carry the teaching points).
- [ ] **Parked for Alex:** Vault `KIA_DEMO_PW` does not match `DEMO_HASH` in `assets/js/admin.js`. Left `admin.js` untouched; please confirm which passcode is right.

## v2.17 status on `build` branch (2026-12-30, unpublished; `main`/live is still v2.8)
- [x] **Chapter XI · Out of Water & Holding Steady 100% complete** (33 art assets, 4 Shifts with vector SVG overlays for all manifest `App overlay:` slots + explicit teaching overlays on placeholder slots `ch11-s1-p02` & `ch11-s4-p06`, 4 zero-scroll Wet Labs, 4 Field Trials, 13 LIFE CODE cards [137 total], 3 Specimen Drawer records [33 total], 28 MIRA ASKS items).
- [ ] **Parked for later art re-roll:** `assets/art/ch11/ch11-s1-p02.webp` and `assets/art/ch11/ch11-s4-p06.webp` are placeholder art slots (wired normally; app SVG overlays carry the exact teaching points).
- [ ] **Parked for Alex:** Vault `KIA_DEMO_PW` does not match `DEMO_HASH` in `assets/js/admin.js`. Left `admin.js` untouched; please confirm which passcode is right.

## v2.16 status on `build` branch (2026-12-30, unpublished; `main`/live is still v2.8)
- [x] **Chapter X · Too Big to Breathe 100% complete** (33 art assets, 4 Shifts with vector SVG overlays for all manifest `App overlay:` slots, 4 zero-scroll Wet Labs, 4 Field Trials, 12 LIFE CODE cards [124 total], 3 Specimen Drawer records [30 total], 28 MIRA ASKS items).
- [ ] **Parked for Alex:** Vault `KIA_DEMO_PW` does not match `DEMO_HASH` in `assets/js/admin.js`. Left `admin.js` untouched; please confirm which passcode is right.

## v2.15 status on `build` branch (2026-12-30, unpublished; `main`/live is still v2.8)
- [x] **Chapter IX · The Tree of Life 100% complete** (33 art assets, 4 Shifts with vector SVG overlays for all manifest `App overlay:` slots, 4 zero-scroll Wet Labs, 4 Field Trials, 12 LIFE CODE cards [112 total], 3 Specimen Drawer records [27 total], 28 MIRA ASKS items).
- [ ] **Parked for Alex:** Vault `KIA_DEMO_PW` does not match `DEMO_HASH` in `assets/js/admin.js`. Left `admin.js` untouched; please confirm which passcode is right.

## v2.14 status on `build` branch (2026-12-30, unpublished; `main`/live is still v2.8)
- [x] **Chapter VIII · The Merger 100% complete** (26 art assets, 3 Shifts + Animal-vs-Plant Eukaryote vector SVG cell-comparison monitor overlay on `ch08-close` & `m3` P06, 3 zero-scroll Wet Labs, 3 Field Trials, 10 LIFE CODE cards [100 total], 3 Specimen Drawer records [24 total], 28 MIRA ASKS items).
- [ ] **Parked for Alex:** Vault `KIA_DEMO_PW` does not match `DEMO_HASH` in `assets/js/admin.js`. Left `admin.js` untouched; please confirm which passcode is right.

## v2.13 status on `build` branch (2026-12-30, unpublished; `main`/live is still v2.8)
- [x] **Chapter VII · Packets, Not Paint 100% complete** (33 art assets, 4 Shifts with vector SVG overlays for all 11 re-specced diagram slots, 4 zero-scroll Wet Labs, 4 Field Trials, 12 LIFE CODE cards, 3 Specimen Drawer records, 28 MIRA ASKS items).
- [ ] **Parked for Alex:** Vault `KIA_DEMO_PW` does not match `DEMO_HASH` in `assets/js/admin.js`. Left `admin.js` untouched; please confirm which passcode is right.

## v2.12 status on `build` branch (2026-12-30, unpublished; `main`/live is still v2.8)
- [x] **Chapter VI · Splitting and Shuffling 100% complete** (26 art assets, 3 Shifts, 3 zero-scroll Wet Labs, 3 Field Trials, 10 LIFE CODE cards, 3 Specimen Drawer records, 28 MIRA ASKS items).
- [ ] **Parked for Alex:** Vault `KIA_DEMO_PW` does not match `DEMO_HASH` in `assets/js/admin.js`. Left `admin.js` untouched; please confirm which passcode is right.

## v2.11 status on `build` branch (2026-12-30, unpublished; `main`/live is still v2.8)
- [x] **Chapter V · The Code and the Copy 100% complete** (33 art assets, 4 Shifts, 4 zero-scroll Wet Labs, 4 Field Trials, 11 LIFE CODE cards, 3 Specimen Drawer records, 28 MIRA ASKS items).
- [ ] **Parked for Alex:** Vault `KIA_DEMO_PW` does not match `DEMO_HASH` in `assets/js/admin.js`. Left `admin.js` untouched; please confirm which passcode is right.

## v2.10 status on `build` branch (2026-12-30, unpublished; `main`/live is still v2.8)
- [x] **Chapter IV · Catching Light 100% complete** (33 art assets, 4 Shifts, 4 zero-scroll Wet Labs, 4 Field Trials, 13 LIFE CODE cards, 3 Specimen Drawer records, 28 MIRA ASKS items).
- [ ] **Parked for Alex:** Vault `KIA_DEMO_PW` does not match `DEMO_HASH` in `assets/js/admin.js` (verified no match across raw/strip/lower/upper/nospace variants). Left `admin.js` untouched; please confirm which passcode is right.

## v2.9 status on `build` branch (2026-12-30, unpublished; `main`/live is still v2.8)
- [x] **Chapter III dedicated story panels wired (24/24)** across Shifts III.1–III.4, plus fixed missing `KIACH.mountStory` call and Pip's speaker class (`"f"`).
- [ ] **Parked for Alex:** Vault `KIA_DEMO_PW` does not match the SHA-256 `DEMO_HASH` stored in `assets/js/admin.js` (causing 3 `demo-unlock` checks in `tools/test_v2.py` to fail). `admin.js` was left unchanged so Alex's iPad passcode stays intact.

## v2.8 status (2026-12-29)
- [ ] **Queued for Alex's review (re-roll only if Alex asks):**
  - Chapter I: I.2 p05 (tardigrade a bit cute / easy to spot), I.3 p02 (swollen Organism on a shallow tray rather than submerged), I.3 p04 (stylized membrane hologram), I.3 p05 (salty side slightly ambiguous, extra beaker).
  - Chapter II: II.1 p01 and II.2 p01 (Organism in a shallow tray), II.1 p07 (Cavendish panel readable but slightly dimmer than the lab scenes), II.2 p06 (Fischer with many crystal dishes), II.3 p01, II.3 p05, II.3 p08, II.4 p01, II.4 p04, II.4 p06, II.4 p08 (minor notes; eyeball on iPad).
- [ ] **Chapter III story panels:** dedicated panels for III.1–III.2 (v2.9) and III.3–III.4 (v2.10). Until then Chapter III stories reuse Chapter III key art.
- [x] v1 kept art flaws below refer to the old 576×432 Chapter I JPEGs, which were replaced by the v2.3/v2.4 Tank Water panels. Only the tardigrade note carries over (as I.2 p05 above).
- [x] v1 "Demo banner" fit notes are obsolete: Demo Mode is now a top-bar `DEMO ON` button.


## Open: needs Alex
- [ ] **Professor mode** is parked on its placeholder hash (`ADMIN_HASH` in `assets/js/admin.js`). Alex will set a passcode when there are saved games and scores to watch. Never store the plaintext. (The Demo passcode is set, as a hash only.)
- [ ] Kept art flaws below: reroll or keep?
- [ ] Navy theme uses the system font; add the Lyceum serif headings (needs a vendored font file)?

## Kept art flaws (minor; reroll only if Alex asks)
- p2: The Leak rises inside the tank column rather than out of the tray.
- p4: faint Leak-like ghost in the background.
- p6: Pip holds the finished sphere instead of a ring of keys.
- p10: brass dial has tick marks only (fine, no numerals).
- p11: Pip, not Mira, points at the grey core.
- p13: The Leak cameos in the background; Mira also touches the bag.
- p14: hidden tardigrade is larger and more prominent than "easy to miss".
- p15/p16: Leeuwenhoek's microscope drawn tube-style, not a flat paddle.
- p20: burst spray forms a Leak-like smiling face (reads as The Leak gloating).
- p22, p25: Avram in a red sweater (from the drums canonical) instead of the vest; p25 Mira small in frame.
- Story panels are 576×432 JPEG (crisp at lesson size; could be regenerated at higher resolution later).

## Polish ideas (not blocking)
- verify_answers warnings C1T7 / C1S4: a named-mistake value can equal the integer answer for some seeds (harmless; right answer is checked first). Could re-tune the mistake generators.
- Toast messages sit over the toy controls for ~2.6 s after a win; consider docking them lower on small screens.

## Done in v1
- Splash crash (tier key shadowed) fixed; story dots 44 px; SW media skip; real art wired in.

## v1.1 notes
- Toast messages still sit over the toy controls for ~2.6 s after a win (unchanged).
- LIFE CODE cards are checked to fit in LITE mode. In DEEP CODE mode the longest cards can run taller than an iPad landscape screen (normal page scroll).
- Navy theme uses the system font; the Lyceum web fonts were not copied (open question 3).
- Done in v1.1: Navy theme, story/toy/field/card fit, icons on every tab row, hub demo-button icon.

## v1.2 notes
- Done in v1.2: Demo passcode set (hash only), DEEP CODE landscape fit, win toast moved off the controls.
- At 1024×690 in Demo Mode (banner shown) the 2 longest DEEP CODE cards scroll slightly inside their own box. Everything is still visible with the heading and tabs on screen.
- Professor mode parked (placeholder).

## v1.2.1 notes
- Handover only; no app change. Blue-hair audit (2026-12-13): in all 25 Chapter I panels only Avram has blue hair.
- Generators (`tools/gen_data.py`, `tools/gen_pages.py`) are Chapter I shaped; parametrise them when building Chapter II.
- Release archives from v1 to v1.2 were kept in the previous bot's store and are not in the repo; git history reproduces them.
