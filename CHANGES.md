# Keep It Alive · CHANGES

## v2.12 on `build` branch (2026-12-30, unpublished — live `main` stays at v2.8)
- **Chapter VI · Splitting and Shuffling 100% complete:** Copied and registered all 26 approved `ch06` art assets (opening/closing key art, 3 Shift thumbs, 3 Specimen Drawer plates, 18 story panels) into `assets/art/ch06/` and `assets/art/MANIFEST.txt`. Built `chapters/ch6/` hub, `notes-data.js`, `ride.html`, `ride-data.js` (28 MIRA ASKS items across Tide Pool, Reef, Savanna Deck, Deep Vent), and Shifts `k1`–`k3` (18 dedicated story panels, 3 zero-scroll Wet Labs: Root-Tip Squash, Checkpoint Inspector, Meiosis Slides & Coin Flips, and 3 Field Trials).
- **Shared wiring & data:** Added `REQ6 = ['k1','k2','k3']`, `ride6`, `viable6` in `store.js`; wired Chapter VI into `hub.js`, `pages.js` (removed Ch VI from UPCOMING), `decktab.js`, `ride.js`, `shell.js`, `ch1lib.js`; added 10 LIFE CODE cards to `deck-data.js` (78 total) and 3 Specimen Drawer records to `archive/records.js` (18 total).
- **Tests & Service Worker:** Generated `tests/answer-keys/ch6.json`; bumped `sw.js` to `kia-v2-12` / `v2.12` (410 PRE entries); extended `tools/test_v2.py` to cover all Chapter VI pages. Gates: `verify_answers.py` PASS; `secret_scan.py` clean; `test_v2.py` **14,928 / 14,928** static + 6-viewport Playwright checks PASS (16.0 px floor met on every viewport). Known-parked: 3 `demo-unlock` checks (`KIA_DEMO_PW` vs `DEMO_HASH` mismatch; `admin.js` left untouched).

## v2.11 on `build` branch (2026-12-30, unpublished — live `main` stays at v2.8)
- **Chapter V · The Code and the Copy 100% complete:** Copied and registered all 33 approved `ch05` art assets (opening/closing key art, 4 Shift thumbs, 3 Specimen Drawer plates, 24 story panels) into `assets/art/ch05/` and `assets/art/MANIFEST.txt`. Built `chapters/ch5/` hub, `notes-data.js`, `ride.html`, `ride-data.js` (28 MIRA ASKS items across Tide Pool, Reef, Savanna Deck, Deep Vent), and Shifts `j1`–`j4` (24 dedicated story panels, 4 zero-scroll Wet Labs: DNA Extraction, Diffraction & Density Bands, Codon Wheel Decoder, Switch Plates, and 4 Field Trials).
- **Shared wiring & data:** Added `REQ5 = ['j1','j2','j3','j4']`, `ride5`, `viable5` in `store.js`; wired Chapter V into `hub.js`, `pages.js` (removed Ch V from UPCOMING), `decktab.js`, `ride.js`, `shell.js`, `ch1lib.js`; added 11 LIFE CODE cards to `deck-data.js` (68 total) and 3 Specimen Drawer records to `archive/records.js` (15 total).
- **Tests & Service Worker:** Generated `tests/answer-keys/ch5.json`; bumped `sw.js` to `kia-v2-11` / `v2.11` (368 PRE entries); extended `tools/test_v2.py` to cover all Chapter V pages. Gates: `verify_answers.py` PASS; `secret_scan.py` clean; `test_v2.py` **13,277 / 13,277** static + 6-viewport Playwright checks PASS (16.0 px floor met on every viewport). Known-parked: 3 `demo-unlock` checks (`KIA_DEMO_PW` vs `DEMO_HASH` mismatch; `admin.js` left untouched).

## v2.10 on `build` branch (2026-12-30, unpublished — live `main` stays at v2.8)
- **Chapter IV · Catching Light 100% complete:** Copied and registered all 33 approved `ch04` art assets (opening/closing key art, 4 Shift thumbs, 3 Specimen Drawer plates, 24 story panels) into `assets/art/ch04/` and `assets/art/MANIFEST.txt`. Built `chapters/ch4/` hub, `notes-data.js`, `ride.html`, `ride-data.js` (28 MIRA ASKS items across Tide Pool, Reef, Savanna Deck, Deep Vent), and Shifts `i1`–`i4` (24 dedicated story panels, 4 zero-scroll Wet Labs: Leaf Section Microscope, Chromatography & Leaf Disks, Starch Test on Leaves, Potometer & Stomata Peel, and 4 Field Trials).
- **Shared wiring & data:** Added `REQ4 = ['i1','i2','i3','i4']`, `ride4`, `viable4` in `store.js`; wired Chapter IV into `hub.js`, `pages.js`, `decktab.js`, `ride.js` (also fixed `CHL` init order for all chapters), `shell.js`, `ch1lib.js`; added 13 LIFE CODE cards to `deck-data.js` (57 total) and 3 Specimen Drawer records to `archive/records.js` (12 total).
- **Tests & Service Worker:** Generated `tests/answer-keys/ch4.json`; updated `tests/verify_answers.py` to derive LIFE CODE card validity dynamically rather than hardcoding 44; bumped `sw.js` to `kia-v2-10` / `v2.10` (315 PRE entries); extended `tools/test_v2.py` to cover all Chapter IV pages. Gates: `verify_answers.py` PASS; `secret_scan.py` clean; `test_v2.py` **11,194 / 11,194** static + 6-viewport Playwright checks PASS (16.0 px floor met on every viewport). Known-parked: 3 `demo-unlock` checks (`KIA_DEMO_PW` vs `DEMO_HASH` mismatch; sanity check confirmed no raw/strip/case/nospace match; `admin.js` left untouched).

## v2.9 on `build` branch (2026-12-30, unpublished — live `main` stays at v2.8)
- **Chapter III · Power Plant story panels complete (24/24):** Copied all 24 dedicated Tank Water 4:3 1152×864 WebP story panels (`ch03-s1-p01.webp`–`ch03-s4-p06.webp`) into `assets/art/ch03/`, registered them in `assets/art/MANIFEST.txt`, and wired all 6 beats per Shift into `chapters/ch3/h1..h4/story.js`, replacing the v2.8 key-art placeholders.
- **Pre-existing v2.8 bug fixed:** `chapters/ch3/h1..h4/story.js` were missing the trailing `if (window.KIACH) KIACH.mountStory(window.KIA_STORY);` call (causing Chapter III Story tabs to render blank) and used speaker class `"p"` instead of `"f"` for Pip. Both are now fixed across all four Shifts.
- **Service worker & QA:** Bumped `sw.js` to `kia-v2-9` / `v2.9` (262 PRE entries) via `tools/gen_sw.py`, updated `tools/test_v2.py` cache check to `kia-v2-9` / `v2.9`. Gates: `verify_answers.py` 61,662/61,662 PASS; `secret_scan.py` clean; `test_v2.py` 9,109/9,109 static + 6-viewport checks PASS (16.0 px floor met on all 6 viewports). **Parked:** 3 `demo-unlock` checks failed because Vault `KIA_DEMO_PW` does not match the stored `DEMO_HASH` in `assets/js/admin.js` (left `admin.js` untouched).

## Art-bank docs update (2026-12-30, round 18 — Chapter XII specs §11.11)
- **Art Plan §11.11:** Added shot-by-shot production specs for all 33 Chapter XII (*Fast Signals*) slots (opening/closing key art, 4 Shift thumbnails, 3 Specimen Drawer plates, 24 story panels across Shifts XII.1–XII.4), applying the §11.1(5) overlay rule from the start and reusing the §11.8 character locks. Specimen Drawer decision: sd1 Luigi Galvani's frog-leg apparatus (1780s), sd2 Otto Loewi's two-heart experiment (1921), sd3 Niko Tinbergen's gull chicks. Story choices: XII.1 p04 is a paired Galvani/Volta composition; XII.3 p05 is a paired Cajal/Golgi composition; Hamilton (BONUS) is not painted. Setting decision: opening key art, thumbnails and bench panels use the dim neuro lab; crisis hooks and the closing key art use the savanna deck.
- **Art bank manifest:** Added 33 planned Chapter XII entries (planned total 307). Approved total unchanged at 250 / 307; the 24 Chapter XI story panels remain to be painted. Docs and art-bank staging only; no app code or shipped assets changed (live v2.8 untouched).

## Art-bank docs update (2026-12-30, round 17 — Chapter X finished, Chapter XI specs §11.10)
- **Art bank:** Chapter X story panels completed (Batch 39, 11 slots). Chapters III–X are fully painted: 241 / 241 approved.
- **Art Plan §11.10:** Added shot-by-shot production specs for all 33 Chapter XI (*Out of Water & Holding Steady*) slots (opening/closing key art, 4 Shift thumbnails, 3 Specimen Drawer plates, 24 story panels across Shifts XI.1–XI.4), applying the §11.1(5) overlay rule from the start and reusing the §11.8 character locks. Specimen Drawer decision: sd1 Mary Anning (Lyme Regis), sd2 Claude Bernard's fasting rabbits (1840s), sd3 Bayliss and Starling (1902). Story choices: XI.2 p05 and XI.3 p04 are paired Bernard/Cannon compositions; XI.4 p05 pairs Darwin and Francis Darwin (1880) with Frits Went (1928); Tiktaalik (XI.1 p05) shows Neil Shubin at the 2004 Ellesmere Island site.
- **Art bank manifest:** Added 33 planned Chapter XI entries (planned total 274). Docs and art-bank staging only; no app code or shipped assets changed (live v2.8 untouched).

## Art-bank docs update (2026-12-30, round 12 — Chapter IX specs §11.8)
- **Art Plan §11.8:** Added shot-by-shot production specs for all 33 Chapter IX (*The Tree of Life*) slots (opening/closing key art, 4 Shift thumbnails, 3 Specimen Drawer plates, 24 story panels across Shifts IX.1–IX.4), applying the §11.1(5) overlay rule from the start. Closing art is wordless. Specimen Drawer decision: sd1 Wallace (1858), sd2 Woese and Fox (1977), sd3 Redi (1668), so IX.1 and IX.3 story panels take the remaining Discovery Stories.
- **Art Plan §11.8 · New character locks:** Locked the looks of Charlie (the elderly Darwin as a translucent teal hologram: white hair fringe, long white beard) and The Grinder (stern coach, dark tracksuit, whistle, stopwatch, short iron-grey hair, carved-stone face) for reuse in later chapters.
- **Art bank manifest:** Added 33 planned Chapter IX entries (planned total 208; Chapters III–VIII are 175/175 approved). No app code or shipped assets changed (live v2.8 untouched).

## Art-bank docs update (2026-12-30, round 11 — ch08-close re-spec)
- **Art Plan §11.7:** Re-specced `ch08-close` after three failed tries (labels on the monitor, then patches on clothing). The closing image now shows {P} and Mira from behind, looking out through the glass observation wall into the glowing Tank; no screens or monitors with content are in frame, and clothing is plain. Tries reset; earlier tries stay archived in the store's `rejects/`.
- Docs and art-bank staging only. No app code or shipped assets changed (live v2.8 untouched).

## Art-bank docs update (2026-12-30, round 9 — Chapter VIII specs §11.7)
- **Art Plan §11.7:** Added shot-by-shot production specs for all 26 Chapter VIII (*The Merger*) slots (opening/closing key art, 3 Shift thumbnails, 3 Specimen Drawer plates, 18 story panels across Shifts VIII.1–VIII.3), applying the §11.1(5) overlay rule from the start.
- **Art bank manifest:** Added 26 planned Chapter VIII entries (bringing planned total to 175; Chapters III–VII are 149/149 approved). No app code or shipped assets changed (live v2.8 untouched).

## Art-bank docs update (2026-12-30, round 9 — overlay rule & Ch VII re-specs)
- **Art Plan §11.1(5) & §11.6:** Added standing overlay rule (*"Paintings carry scene and mood; exact diagrams, counts, symbols and ratios are rendered by the app as vector overlays, never painted"*) and re-specced 11 diagram-heavy Chapter VII story panels (`ch07-s2-p01/p02/p03/p06`, `ch07-s3-p01/p02/p03/p06`, `ch07-s4-p01/p03/p06`) as cinematic scenes with explicit app-overlay build notes.
- **Art bank manifest:** Updated prompts and refs (using approved `ch07-s2-thumb.webp` as the fruit-fly reference for `ch07-s2-p02` and `ch07-s2-p06`) and reset tries for the 11 re-specced slots; previous tries remain archived in `rejects/`. No app code or shipped assets changed (live v2.8 untouched).

## v2.8 art bank · Chapter VII slot specs (2026-12-29, docs only, app unchanged)
- Added shot-by-shot specs for all 33 Chapter VII · Packets, Not Paint slots (opening, closing, 4 Shift thumbnails, 3 Specimen Drawer plates, 24 story panels) to `docs/plans/keep-it-alive-art-plan.md` §11.6, in the same table format as §11.5. Chapter VII has four Shifts. VII.2 lists three Discovery Stories, so its story panels show Sutton and Boveri, and Sturtevant, while Morgan is the Specimen Drawer plate `ch07-sd2`. Every Chapter VII prompt names the exact cast ("Exactly N people in this image"). Matching manifest entries were added as planned. Batch 20 staged the VI.2 retries and all six Shift VI.3 panels; `ch06-s2-p01` needs a re-roll. Nothing under `assets/` or `chapters/` changed; service worker stays `kia-v2-8`.

## v2.8 art bank · Chapter VI slot specs (2026-12-29, docs only, app unchanged)
- Added shot-by-shot specs for Chapter VI · Splitting and Shuffling to `docs/plans/keep-it-alive-art-plan.md` as new §11.5, in the same table format as Chapters III–V, derived from the Master Script's Chapter VI beats, Art Plan §5.6, the refs/ character guide and shipped canon.
- Chapter VI has three Shifts, so the section specs 26 slots: opening and closing key art, 3 Shift thumbnails, 3 Specimen Drawer plates and 18 story panels (6 per Shift). Each Shift lists exactly two Discovery Stories, so its two story panels take both.
- Art bank: Batches 15–16 staged Shift V.3 (6 approved) and Shift V.4 (4 approved; `ch05-s4-p03` and `ch05-s4-p05` await a re-roll). Nothing under `assets/` or `chapters/` changed; service worker stays `kia-v2-8`.

## v2.8 art bank · Chapter V story-panel specs (2026-12-29, docs only, app unchanged)
- Added shot-by-shot specs for the 24 Chapter V story panels (`ch05-s1-p01..p06` through `ch05-s4-p01..p06`) to `docs/plans/keep-it-alive-art-plan.md` §11.4, in the same table format as the Chapter III panels, derived from the Master Script's Chapter V beats, the refs/ character guide and shipped canon. Discovery Story panels use the stories not already shown on the Chapter V Specimen Drawer plates. Matching prompts and reference images were added to the art-bank manifest (`handover/art-bank/manifest.json`), which also gained full prompts for `ch05-s3-thumb` and `ch05-sd1..sd3`. Service worker stays `kia-v2-8`.

## v2.8 plan audit · Master Art Plan & Script alignment (2026-12-29, docs only, app unchanged)
- Added `docs/plans/keep-it-alive-art-plan.md` §11 and an alignment note in `docs/plans/keep-it-alive-master-script.md`: locked the v2.8+ uniform 4:3 1152×864 WebP slot standard, locked The Drain's visual canon from shipped `ch03-open.webp`, and authored shot-by-shot briefs for Chapter III story panels (24 slots), Chapter IV key art/Specimen Drawer/story panels (33 slots), and Chapter V key art/Specimen Drawer/planned story panels (33 slots). Service worker stays `kia-v2-8`.

## v2.8 handover · Zero-start docs (2026-12-29, docs only, app unchanged)
- Added `docs/plans/keep-it-alive-master-script.md` and `docs/plans/keep-it-alive-art-plan.md` (with their PDFs): the complete 13-chapter + Finale Master Script and Master Art Plan, so a bot cloning only this repo has the full plan. One wording change in the Art Plan copy replaces a personal-detail term the secret scan forbids.
- `README.md` now opens with a "START HERE — Zero-Start Bot Orientation" section and the current course map.
- `START-HERE.md`, `WORKFLOW-RULES.md` (new "Current rules (v2)" section), `docs/HANDOVER.md` (fresh-computer setup, token push, architecture map, procedure, next milestones) and `docs/OWNER-RULES-LEDGER.md` (v2 rules 22–39) updated to v2.8.
- `STATUS.md` and `PATCH-LIST.md` record the chapter-by-chapter state and the queued review list. Service worker stays `kia-v2-8`.

## v2.8 · Chapter III · Power Plant — core build & key art (2026-12-29)
- New `chapters/ch3/`: chapter hub page, four Shifts (III.1 *Slow Fire* · CALORIMETER REPLAY, III.2 *The Energy Coin* · ATP GLOW TEST, III.3 *The Proton Dam* · PROTON DAM, III.4 *Running on Empty* · YEAST RESPIROMETER), each with Story (temporarily reusing Chapter III key art until v2.9 paints dedicated story panels), zero-scroll live Wet Lab (M1–M4 + `i GOAL` / `? BRIEFING` slim bar), LIFE CODE, Field Trial (NIGHT WATCH LEDGER, PAY THE PUMP, PLUG THE LEAK, CHASE WITHOUT AIR), MARGIN NOTES (Discovery Stories + Margin Notes per Master Script), and MUTATION LOG.
- Chapter III MIRA ASKS: 28 seeded/conceptual items across Tide Pool (8), Reef (8), Savanna Deck (6), and Deep Vent (6, unlocking right after passing Savanna Deck), stored separately from Chapters I and II.
- 11 new LIFE CODE cards (44 total) and 3 Chapter III Specimen Drawer records (*The Guinea Pig in the Ice Box*, *The Country-House Rebel*, *Pasteur, Buchner, and the Living Flask*; 9 records total).
- THE TANK: Chapter III unlocks in progression after Chapter II (and immediately in Demo Mode); Discovery Files (11), Lab Notes stars (66), and LIFE CODE counts updated across Chapters I–III.
- Art: `assets/art/ch03/` — 9 new 1152×864 Tank Water WebP paintings (`ch03-open`, `ch03-close`, `ch03-s1-thumb` … `ch03-s4-thumb`, `ch03-sd1` … `ch03-sd3`), uncropped, zero text, Hollywood day-for-night lighting.
- QA: `tests/verify_answers.py` extended (61,644/61,644 PASS), `tools/test_v2.py` extended across all 6 viewports (9,114/9,114 PASS, 16.0 px font floor), `tools/secret_scan.py` clean, service worker bumped to `kia-v2-8` / `v2.8`.

## v2.7 · Chapter II complete: Shift II.3 and II.4 story panels (2026-12-29)
- Shift II.3 *The Catalyst Bench*: 9 new story panels assets/art/ch02/ch02-s3-p01.webp … ch02-s3-p09.webp, painted fresh as single 4:3 1152×864 WebP paintings, uncropped (object-fit: contain), no text. The Organism beside an hourglass; potato foaming in peroxide; boiled potato sitting still beside the foaming raw potato; folded enzyme with its substrate in the pocket; three enzyme states (folded, heat-unraveled, warped pocket); Eduard Buchner grinding yeast and pressing out cell-free juice; James Sumner with urease crystals; Emil Fischer with a key and lock beside molecular models; Avi holding a key beside the enzyme hologram while Mira corrects the lock-and-key idea.
- Shift II.4 *Doors and Gates*: 8 new story panels assets/art/ch02/ch02-s4-p01.webp … ch02-s4-p08.webp, same format. The dim Organism with amber specks around its tray; beetroot in cold, heated and leaking beakers; a torn membrane leaking its contents; a bilayer hologram with proteins set through it; Davson and Danielli with the protein-sandwich model; Singer and Nicolson with a protein-studded membrane model; Peter Agre with red-blood-cell tubes and a glowing channel protein; the healthy glowing Organism under a membrane hologram with passages.
- Night panels use Hollywood day-for-night lighting: cool moonlight fill plus warm lamps, readable backgrounds. Only Avi has blue hair; Pip keeps his sticky notes.
- Wired into chapters/ch2/g3/story.js, chapters/ch2/g4/story.js (new descriptive alt text) and assets/art/MANIFEST.txt. Chapter II art is now 100% dedicated Tank Water panels: every story panel in II.1–II.4, the key art, Shift thumbnails and Specimen Drawer plates.
- Service-worker cache kia-v2-7, build v2.7; the 17 new panels are precached.

## v2.6 · Chapter II story panels: Shift II.1 and Shift II.2 (2026-12-29)
- Shift II.1 *The Strange Liquid*: 9 new story panels assets/art/ch02/ch02-s1-p01.webp … ch02-s1-p09.webp, painted fresh as single 4:3 1152×864 WebP paintings, uncropped (object-fit: contain), no text. The dim Organism in its tray; Pip, Mira and the needle resting on water; floating ice, drops on wax, glass and a leaf; bent water-molecule hologram; hydrogen-bond network hologram with the needle; floating ice roof over the tank; Cavendish burning hydrogen; Lavoisier with the flask of water; ice floating above the glowing organisms.
- Shift II.2 *Four Kinds of Brick*: 8 new story panels assets/art/ch02/ch02-s2-p01.webp … ch02-s2-p08.webp, same format. Night lab under the moonlit dome; the colour tests (blue-black, brick-red, violet, milky white); sugar, butter, egg and noodles on the bench; monomer beads snapping together and releasing water; the four molecular forms hologram; Emil Fischer with a peptide chain model; Friedrich Wöhler heating the salt to urea crystals; four chains beside the Organism.
- Night panels use Hollywood day-for-night lighting: cool moonlight fill plus warm lamps, readable backgrounds. Only Avi has blue hair; Pip keeps his sticky notes.
- Wired into chapters/ch2/g1/story.js, chapters/ch2/g2/story.js (new descriptive alt text) and assets/art/MANIFEST.txt. Shifts II.3 and II.4 still use the temporary key art / Shift thumbnails.
- Service-worker cache kia-v2-6, build v2.6; the 17 new panels are precached.

## v2.5 · Chapter II · The Chemical Workshop — core build (2026-12-29)
- New chapters/ch2/: chapter page, four Shifts (II.1 The Strange Liquid · WATER BENCH, II.2 Four Kinds of Brick · FOOD TEST BENCH, II.3 The Catalyst Bench · ENZYME RATE RIG, II.4 Doors and Gates · MEMBRANE PERMEABILITY RIG), each with Story, a live Wet Lab (M1–M4, mission pills + i GOAL + ? BRIEFING under the canvas, controls update the canvas live), LIFE CODE, Field Trial (RINK CHECK, PANTRY AUDIT, FEVER IN THE KELP BAY, SUGAR-POOR POOL), MARGIN NOTES (Discovery Stories + two Margin Notes) and MUTATION LOG.
- Chapter II story panels temporarily show the Chapter II key art and Shift thumbnails until v2.6 paints each panel.
- Wet Lab fit: II.1 and II.2 show only the controls each mission needs, and II.2 option labels are shorter, so the control column fits with zero scrolling on every landscape viewport.
- MIRA ASKS for Chapter II: 28 items across Tide Pool, Reef, Savanna Deck and Deep Vent (Deep Vent unlocks right after Savanna Deck is passed). Chapter II progress is stored separately from Chapter I.
- 16 new LIFE CODE cards (33 total) and 3 Specimen Drawer records (Water Is a Compound, the life force / Wöhler, aquaporin), 6 records total.
- THE TANK: Chapter II opens after Chapter I is finished, and immediately in Demo Mode. Discovery Files, Lab Notes and star totals now count both chapters.
- Art: assets/art/ch02/ — ch02-open, ch02-close, ch02-s1-thumb … ch02-s4-thumb, ch02-sd1 … ch02-sd3, all 1152×864 WebP, uncropped, no text.
- QA: tests/verify_answers.py covers Chapter II; tools/test_v2.py covers Chapter II pages, labs, notes, drawer and MIRA ASKS. Service-worker cache kia-v2-5.

## v2.4 · Chapter I complete: Shift I.2 and I.3 story panels (2026-12-24)
- All 16 remaining Chapter I story panels regenerated fresh as single 4:3 1152×864 WebP paintings, uncropped (`object-fit: contain`), no text: `assets/art/ch01/ch01-s2-p01.webp` … `ch01-s2-p08.webp` and `ch01-s3-p01.webp` … `ch01-s3-p08.webp`. Chapter I now runs entirely on Tank Water art (I.1, I.2 and I.3 story panels, Specimen Drawer plates, opening/closing art and Shift thumbnails).
- Shift I.2: the dial shows ticks only; the cutaway hologram keeps a glowing rim and a grey starved centre; the cube-sphere comparison; Pip's pleated paper bag; the microscope drop with a small tardigrade at the lower right; Leeuwenhoek with his flat brass paddle microscope; Leeuwenhoek astonished beside lake water and sealed letters; small healthy bubbles with Pip carrying two buckets.
- Shift I.3: Pip and the swapped blank sticky notes; the swollen Organism; the pop as a spray of glittering specks with no face in the spray; the membrane hologram; the U-tube piston, with the boy in the sand field vest; Delft witnesses; Hooke from behind showing the Royal Society a microscope; the intact Organism pulsing its water pump, boy in the sand vest.
- Hollywood day-for-night: the Royal Society panel `ch01-s3-p07` came out with crushed shadows, so its shadows were lifted (highlights left alone, slight cool fill) until the shelves, portraits and panelling read clearly while the scene stays an evening meeting.
- Wired into `chapters/ch1/f2/story.js`, `chapters/ch1/f3/story.js`, the WATCH INTRO "YOUR JOB" slide (`assets/js/intro.js`), `tools/gen_data.py` and `assets/art/MANIFEST.txt`. The legacy `assets/art/ch1/p10.jpg` … `p25.jpg` are removed, and the empty `assets/art/ch1/` folder is gone. Historical plan documents still name the old planned paths; they are not loaded by the app.
- Service-worker cache `kia-v2-4`, build `v2.4`. Chapter II is not started; waiting for feedback.


## v2.3 · Hollywood day-for-night lighting, Shift I.1 story panels (2026-12-24)
- New standing art rule (Alex): Hollywood **day for night** lighting for night and dim scenes. Dark interiors and exteriors are never crushed into unreadable black; cool slate-blue moonlight ambient fill and rim light keep walls, shelves, instruments, framed paintings and props readable, with warm golden practical key lights (lamps, candles, prisms) for contrast without washout.
- Specimen Drawer `ch01-sd2` *Hooke vs. Newton* repainted: moonlit Royal Society study, readable shelves, flasks, chart and portraits; Newton lit in three-quarter view; Hooke seen from behind, face honestly obscured, curly hair and coat rim-lit.
- Specimen Drawer `ch01-sd1` *The Draper's Secret Lens* repainted in the same lighting (its background and drawer were mostly crushed dark). `ch01-sd3` *The Cork Monk Rooms* was already well lit and is unchanged.
- All nine Shift I.1 story panels regenerated fresh as single 4:3 1152×864 WebP paintings, uncropped (`object-fit: contain`), no text: `assets/art/ch01/ch01-s1-p01.webp` … `ch01-s1-p09.webp`. Fixes carried over from the art plan: no ghost figure in p04, The Leak rising out of the tray in p02, Pip holding his keys in p06, The Leak as a dripping water figure (not a cartoon baby) in p09, and the night Hooke panels p07 and p08 in day-for-night lighting.
- The WATCH INTRO slides that used `ch1/p1.jpg`, `p2.jpg` and `p9.jpg` now use the new I.1 panels. The old 576×432 `assets/art/ch1/p1.jpg` … `p9.jpg` are removed. `tools/gen_data.py` writes the new I.1 paths.
- Service-worker cache `kia-v2-3`, build `v2.3`.

## v2.2 · Wet Lab fit, no duplicate back rows, Chapter I Specimen Drawer plates (2026-12-24)
- Duplicate in-workspace return rows (`← THE TANK`, `← SPECIMEN DRAWER`, `← WET LABS & FIELD TRIALS`, etc.) are no longer drawn inside the workspace on any page. The top bar's **◂ BACK** and **◂ THE TANK** cover them; **◂ BACK** now honours a `?from=` origin (including the saved Shift tab for LIFE CODE vault links) and appears even on a direct open.
- Wet Labs I.1 to I.3, new layout: the static lab title and `WET LAB` chip and the bulky BRIEFING accordion are gone from the right column. One slim bar under the live canvas holds the `M1` to `M4 · APEX` pills, an `i GOAL` button and a `? BRIEFING` button. The mission goal opens in a dismissible popover, without the spoiler rubric text ("Expected discovery…", "Pass:…"); the bottom Lab Board still names the active mission. `? BRIEFING` opens the full briefing, including the "what if it fails" explanation.
- The right column holds only the live controls, with each mission's action row (`RUN 60 S` / `CLEAR TRAY`, `LOCK IN`, `WATCH`) docked at the bottom. Slider rows put label, slider and value on one line. Every mission of all three Wet Labs fits with zero vertical scrolling and no `▼ MORE` pill on every landscape viewport. Portrait stacks canvas, mission bar and controls and scrolls as a whole without overlap.
- New `tools/test_v2.py` checks: Wet Lab zero-scroll fit for every mission (and with "what if it fails" on) at all landscape viewports, and `?from=` return through the top bar.
- Three new Chapter I Specimen Drawer plates, Tank Water 4:3 (1152×864 WebP, no text): `ch01-sd1` The Draper's Secret Lens, `ch01-sd2` Hooke vs. Newton (both faces in shadow), `ch01-sd3` The Cork Monk Rooms. Shown with `object-fit: contain`. The old 576×432 `ch1/a1–a3.jpg` are removed.
- Service-worker cache `kia-v2-2`, build `v2.2`.

## v2.1 · Chapter I key art + Margin Notes, real-iPad UI fixes (2026-12-24) · Milestones 2a + 2b
- M2a: Chapter I Discovery Stories and Margin Notes synced to the finalized Master Script; new **MARGIN NOTES** tab on Shifts I.1 to I.3 (Discovery Stories + two Margin Notes per Shift, locked notes shown dashed).
- M2a: new Tank Water Chapter I art, uncropped 4:3: opening hero, closing scene (shown once all three Shifts are ✓ STABLE) and Shift I.1 to I.3 thumbnails.
- M2b · Demo Mode: the full-width Demo banner is gone. **TEST** in the top bar opens the passcode box; once active it becomes a gold **DEMO ON** button (tap to leave) with no text beside it. On Shifts and MIRA ASKS a compact **ANSWERS** button in the top bar opens the answer key. `--banner-h` stays 0.
- M2b · Story panels: the ← / → buttons under the image are removed, so the progress dots sit on one centred row. Discreet translucent ‹ › chevrons sit on the left and right edges of the image (dimmed at the first and last panel). Swipe left/right on the image to move between panels.
- M2b · Specimen Drawer records: in landscape the record uses the full stage width, art on the left and chip, title and 22 px text on the right; portrait keeps a vertical stack. The repeated "Record" page heading is hidden. Specimen Drawer thumbnails use `object-fit: contain`, so no art is cropped.
- M2b · Stage fit uses `visualViewport` width and height (and its offsets), and refits on visualViewport resize/scroll and orientation change, to stop the right edge clipping on iPad Chrome.
- Service-worker cache `kia-v2-1`, build `v2.1`.

## v2.0 · Tank Water UI rebuild, Chapter I polish, MIRA ASKS zone intros (2026-12-24) · Milestones 1 + 1.5
- Tank Water UI rebuild: fixed 1180x820 stage in the Tank Water palette (top bar, control strip, two columns, Lab Board). Local fonts. 16 px text floor on every viewport.
- THE TANK rebuilt: chapter list, Shift cards, five drawers, player name `{P}` (default Avi).
- In-world naming: Shift, Wet Lab, Chapter Rounds.
- Chapter I Wet Lab polish: the cartoon sad-face droplet in BUBBLE BUILDER is replaced by biological diffusion visuals; the Wet Lab action bar (`RUN 60 S` / `CLEAR TRAY`) is docked below the scroll box so it no longer overlaps controls; Shift 2's leftover rule switch is replaced by a real biological fault (detergent and solvent spill).
- MIRA ASKS: four full-bleed painted zone intros (Tide Pool, Reef, Savanna Deck, Deep Vent), shown uncropped at every viewport. Deep Vent opens after PASSING Savanna Deck.
- Portrait layout clip fixed.
- Service-worker cache bumped to `kia-v2-0` (`KIA_BUILD = 'v2.0'`) so returning iPads drop the old `kia-v1-2` cache; new art, fonts, CSS and `shell.js` are precached (140 PRE entries).
- QA: tools/test_v2.py (replaces test_v1.py). Page and data generators retired.

## v1.2.1 · Zero-start handover (2026-12-13) · docs and non-shipped files only
- App behaviour is identical to v1.2. No shipped file changed: cache name stays `kia-v1-2`, `KIA_BUILD = 'v1.2'`, 128 PRE entries.
- New root docs: `START-HERE.md` (what the app is, owner, learner, state, reading order, repo map, setup) and `WORKFLOW-RULES.md` (20 numbered non-negotiable rules; the same list is at the top of START-HERE).
- New `handover/` folder (not shipped; skipped by `tools/gen_sw.py` and the test page walk): raw art sheets, rejected alternates and contact sheets, art prompts, the M0 proposal and Chapter I plan (docx, pdf, md) with their generator scripts, pack/verify scripts, a cloud-agent publish job template, previews v1 to v1.2, `ONBOARDING-PROMPT.md`.
- New `tools/secret_scan.py` (secrets, personal details, banned copy) and two new static checks in `tools/test_v1.py` (handover not precached; scan clean).
- Docs rewritten for a zero-context reader: `docs/HANDOVER.md`, `README.md`, `STATUS.md`, `docs/OWNER-RULES-LEDGER.md` (rules 14 to 19). Personal details removed from every file.

## v1.2 · Demo passcode, DEEP CODE landscape fit, win toast (2026-12-13)
- **Demo passcode** set to the one Alex chose. Only its SHA-256 is stored in `assets/js/admin.js`. Input is trimmed and lowercased before hashing (case-insensitive, stray spaces ignored), both in the passcode box and in the `?demo=` link.
- **Professor mode parked:** its placeholder hash stays, per Alex.
- **DEEP CODE landscape fit:** in landscape (≥ 901 px wide) LIFE CODE card content flows into 3 columns. Each card is capped at the screen height minus the sticky bars, and a taller card scrolls inside its own body (`.lc-body` wrapper added in `deck.js`). Switching LITE/DEEP keeps the card being read in place. Portrait is unchanged.
- **Win toast:** the lesson-complete toast moved from bottom-center (over the toy controls) to top-left under the tab row, over the simulation, and lets taps pass through.
- Build `v1.2`: `sw.js` cache `kia-v1-2`, `KIA_BUILD = 'v1.2'`, 128 PRE entries.
- Tests: DEEP CODE fit at 5 landscape sizes (student + Demo), demo-passcode unlock test (value only from the `KIA_DEMO_PW` env var, never stored), static checks that the Demo hash is no longer the placeholder and Professor is still parked.

## v1.1 · Navy theme, iPad fit, tab icons (2026-12-13)
- **Navy theme** is the only theme. The palette comes from the Navy theme at https://pearl-aurora-eagle-umbra.grok.me/ (its `css/style.css` `:root`): navy backgrounds and cards, light ink, gold accents and links, electric-blue selection. Bio-Lume teal is kept for science accents and gold for stars. KaTeX is light on dark, art sits on deep navy, and `theme-color` is #070C22.
- **iPad fit rule:** each story panel and its caption fit on one screen, with the heading, tab row and ← / → buttons visible. `KIACH.fitStory` sizes the 4:3 art to the available height, the caption scrolls in its own box, and sizes are recomputed on resize, rotation and Safari bar changes. Toy and Field Trial stages are capped to the screen height. LIFE CODE cards are one wide card per row with two text columns.
- **Tab icons everywhere:** one inline-SVG icon per concept (`assets/js/icons.js`), on lesson tabs, a new section tab row on every shell page, hub buttons (now incl. CHAPTER I, SAVE/RESTORE, WATCH INTRO, DEMO MODE), tile codes and section headings.
- Build `v1.1`: `sw.js` cache `kia-v1-1`, `KIA_BUILD = 'v1.1'`, 128 PRE entries (all exist).
- Tests: `tools/test_v1.py` gained story-fit (25 panels × 6 viewports), tab-icon, WCAG AA contrast, toy, field and card fit, and build-label checks.
- Fix: hub EXIT DEMO MODE label kept its icon.

## v1 · Engine + Chapter I (2026-12-13)
- Core engine: hub (The Tank, zones I–IX), progress store (`kia.v1` localStorage), SAVE / RESTORE codes, intro slideshow, Professor / Demo modes (SHA-256 passcodes, docked banner via `--banner-h`, SHOW ANSWERS + PLUG THEM IN ribbon), `?from=` return links, offline service worker (`kia-v1`).
- Chapter I · The Leaky Bubble: I.1 *Oil and Water*, I.2 *Bigger Is Not Better*, I.3 *The Water Rush*. 25 story panels, 3 Specimen Drawer records, 5 cast portraits.
- BUBBLE BUILDER toy in three modes (Self-Assembly, Size Limit, Water Rush) with M1–M3, M4 APEX and the Break-One-Rule switch.
- Field Trials: *Detergent Drift*, *The Plankton Grant*, *Storm, Then Sun* (zero multiple choice, ★–★★★, one-line simplification notes).
- LIFE CODE vault: 17 cards (LITE + DEEP CODE, 2 DEPRECATED), KaTeX 0.16.11 + mhchem vendored offline.
- Mutation Logs ending in `MEMBRANE · SYSTEM ONLINE`.
- MIRA ASKS checkride: 30 items in 4 tiers (Tide Pool 8 / Reef 8 / Savanna 8 / Deep Vent 6, cloaked), six formats, seeded draws, unit picker, 2.5 s animated dive splash per tier.
- QA tooling: `tests/verify_answers.py` (sympy answer-key gate), `tools/test_v1.py` (4-viewport Playwright suite incl. offline KaTeX).
- Fixes during final QA: dive splash crashed on every tier (inner `key` handler shadowed the tier-key argument, so no checkride could start) → renamed to `onKey`; story panel dots widened to 44 px touch targets; service worker now skips `/video/` and `/audio/`; real Chapter I art wired in (4:3 JPEG, replacing placeholders).
