# Keep It Alive · Master Art Plan

**For:** Alex Bucur · **Status:** PROPOSAL, for review. No repo, code or art has been touched, generated or published.
**Date:** Thursday, Dec 24, 2026 (ET)
**Built from:** `keep-it-alive-master-outline.md` (13 chapters · 48 Shifts + 4-part Finale), `keep-it-alive-master-script.md` (Shift anatomy, cast bible, Margin Notes, MIRA ASKS rounds), `ui-framework-pack/UI-SPEC.md` §1 (art slots), `tidewell-naming-map.md` (Palette B · Tank Water, Tidewell names), and the built Chapter I art and its review (`assets/art/MANIFEST.txt`, `tools/sheets/ch1-ART-REVIEW.md`, `PATCH-LIST.md`, `docs/plans/ch1-script.md`, the built Chapter I MIRA ASKS plan).

---

## 0. The rules this plan enforces

1. **Never crop. Never generate multi-panel sheets to crop.** Every image is generated once, alone, at exactly **2× the CSS size of the slot it will occupy**, in that slot's aspect ratio. Thumbnails are generated as thumbnails, not cut down from scenes.
2. **Chapter I is regenerated in full** (Alex: "we will regenerate the art in that first bench"). All 28 old 576×432 crops (25 story panels + 3 Specimen Drawer plates) and the 5 square cast portraits are replaced by exact-slot 2× renders. Chapter I also gains the opening art, closing art, Shift and Discovery File thumbnails, and specimen plates it never had.
3. **Priority 1 also includes the four MIRA ASKS zone intros** (Alex's addition): dedicated, engaging, non-cartoonish intro visuals for **Tide Pool, Reef, Savanna Deck and Deep Vent**.
4. **Every chapter gets opening art, closing art, and a proper landing thumbnail for every Shift and every Discovery File** on the chapter hub.
5. **Visual philosophy:** build for a curious teen who has no real biology lab, no microscope, and has never seen a dissection. Cells, tissues, organs, microscope fields, lab glassware and specimens look like real scientific illustration, micrographs or specimen photography, merged with the anime/game-cinematic Bio-Lume look for people and places. **Never cartoonish.** If a visual can't be rendered convincingly, it is cut or replaced by a crisp Canvas/SVG diagram (marked **SVG** below).
6. **Only {P} (default Avi) has blue hair or blue streaks.** Any other character drawn with blue hair is rerolled.
7. **Palette B · Tank Water** sets the shadows, backdrops and lamplight.
8. **Zero text inside generated images.** All words, labels and numbers live in HTML/SVG on top.
9. **Approval gate:** Alex approves each chapter's script, then its model sheets and art preview, before that chapter is built. Art is generated chapter by chapter, just before each chapter's build.

---

## 1. Slot and resolution standard

Stage: iPad landscape, **1180×820 CSS px** at 2× device scale. Top bar 64 px, bottom bar 64 px, body ≈ 668 px tall; left art column 640 px. Render px = CSS px × 2.

### 1.1 Slot table

| # | Slot | Where it appears | CSS px | Render px (2×) | Ratio | File name |
|---|---|---|---|---|---|---|
| S1 | **Title** | Title screen, full stage | 1180×820 | **2360×1640** | 59:41 | `assets/art/title/title-tank.webp` |
| S2 | **Night Watch (Arrival)** | Opening sequence frames | 1180×820 | **2360×1640** | 59:41 | `assets/art/title/nightwatch-{nn}.webp` |
| S3 | **Chapter Opening** | Full-bleed chapter opening screen | 1180×820 | **2360×1640** | 59:41 | `assets/art/ch{NN}/ch{NN}-open.webp` |
| S4 | **Chapter Closing** | Full-bleed chapter close / Organism milestone | 1180×820 | **2360×1640** | 59:41 | `assets/art/ch{NN}/ch{NN}-close.webp` |
| S5 | **Chapter card thumbnail** | THE TANK hub chapter list / map | 320×180 | **640×360** | 16:9 | `assets/art/tank/tank-ch{NN}-thumb.webp` |
| S6 | **Shift landing thumbnail** | Chapter hub, one per Shift | 320×180 | **640×360** | 16:9 | `assets/art/ch{NN}/ch{NN}-s{k}-thumb.webp` |
| S7 | **Discovery File landing thumbnail** | Chapter hub, one per Discovery File | 180×180 | **360×360** | 1:1 | `assets/art/ch{NN}/ch{NN}-df{k}-thumb.webp` |
| S8 | **Shift scene, art only** | Story panel filling the left column | 640×360 | **1280×720** | 16:9 | `assets/art/ch{NN}/ch{NN}-s{k}-p{nn}.webp` |
| S9 | **Shift scene, art + question** | Story panel above a question | 640×360 | **1280×720** | 16:9 | same pattern as S8 |
| S10 | **Weigh It Up scene** | Compare-options screen | 533×300 | **1066×600** | 16:9 | `…-weigh-{nn}.webp` |
| S11 | **Best Guess side art** | Guess-first screen, beside the question | 356×200 | **712×400** | 16:9 | `…-guess-{nn}.webp` |
| S12 | **Wet Lab specimen / microscope plate, full** | Wet Lab or Living Slide, art only | 640×480 | **1280×960** | 4:3 | `assets/art/ch{NN}/ch{NN}-s{k}-spec-{nn}.webp` |
| S13 | **Wet Lab specimen plate, beside controls** | Wet Lab with controls alongside | 480×360 | **960×720** | 4:3 | `…-spec-{nn}b.webp` |
| S14 | **Microscope field** | Circular eyepiece view; the circle is painted *inside* a square image with a dark surround, so no CSS mask crops it | 480×480 | **960×960** | 1:1 | `…-scope-{nn}.webp` |
| S15 | **Discovery File plate** | Discovery Files slider | 566×566 | **1132×1132** | 1:1 | `assets/art/ch{NN}/ch{NN}-df{k}.webp` |
| S16 | **Specimen Drawer plate** | Specimen Drawer record | 420×560 | **840×1120** | 3:4 | `assets/art/ch{NN}/ch{NN}-sd{k}.webp` |
| S17 | **Companion portrait** | Companion line in the text panel | 48×60 | **96×120** | 4:5 | `assets/art/cast/cast-{name}.webp` |
| S18 | **MIRA ASKS examiner portrait** | MIRA ASKS header / Mira lines | 96×120 | **192×240** | 4:5 | `assets/art/cast/cast-mira-asks.webp` |
| S19 | **MIRA ASKS zone intro** | Start-of-round intro for each zone | 1180×820 | **2360×1640** | 59:41 | `assets/art/mira-asks/zone-{tidepool,reef,savanna,deepvent}.webp` |
| S20 | **Margin Note vignette** | End-of-Shift Margin Note card | 300×225 | **600×450** | 4:3 | `assets/art/ch{NN}/ch{NN}-s{k}-mn{n}.webp` |
| S21 | **Margin Note icon** | Small card marker | 64×64 | none (SVG) | 1:1 | `assets/icons/margin-note.svg` |
| S22 | **THE TANK hub Organism stages** | Hub centre, Organism per chapter | 640×640 | **1280×1280** | 1:1 | `assets/art/tank/organism-stage-{nn}.webp` |

### 1.2 Slot notes

- **Full-bleed slots (S1–S4, S19)** are composed at 1180×820. The app widens the stage up to about 1310 CSS px when Safari toolbars shorten the viewport. To keep the no-crop rule, these images are shown with `object-fit: contain` and the spare sides filled with the Tank Water void `#030f14`, **never `object-fit: cover`**. Key content (faces, the Organism, specimens) sits inside the central 80% so nothing important sits near an edge. Top and bottom 64 px bands stay visually quiet because the bars overlay them.
- **Shift scenes move from 4:3 to 16:9 (640×360).** The old layout preview placed the 576×432 crop inside a 640×432 box with side margins. A 640×360 scene fills the 640 px column exactly, gives the question and choices more height, and matches the UI spec's 16:9 intro-card slot.
- **Companion portraits move from square 480×480 (shown with `object-fit: cover`, which crops) to 4:5 at 96×120**, matching the UI spec. MIRA ASKS uses 192×240.
- **The old built CSS uses `object-fit: cover`** on story figures, drawer thumbnails, the intro and portraits. The rebuild must switch art slots to exact-size display (no `cover`, no masks that cut content).
- **Measurement gate:** slots marked in §1.1 are the plan's standard. Before generating any batch, the slot is measured in the first UI rebuild at 1180×820. If a measured slot differs, the render size changes to the measured CSS × 2; nothing is ever resized by cropping.
- **Format:** ship WebP (quality ≈ 82) with the exact pixel dimensions above; keep the PNG masters outside the shipped app in the art-source folder. A dimension check (file px = 2× slot px) runs on every delivered file.
- **Reference model sheets** (cast turnarounds) are production references only. They are never shipped, never cut up, and never used as UI art.

---

## 2. Style and character bible guardrails

### 2.1 Bio-Lume + Tank Water lighting spec

- **Style base:** `refs/bio-lume-lab-style-swatch.jpg`: a glass biodome, THE TANK as a tall cylindrical glass tank with brass bands, anime/game-cinematic painted rendering, rich but believable materials.
- **Tank Water grade:** shadows and unlit backgrounds sink into deep oceanic teal-navy (`#030f14` void, `#061820` background, `#0c2630` panel tone). Warm light comes from **amber-gold lamplight `#f2b84b`** (bench lamps, brass fittings, dawn/dusk sun), never a rust or orange cast. **Bioluminescent teal `#3fe0cf`** is reserved for living things and the Organism's glow. Mira's soft rose `#f2a3c0` is a UI accent only and is not painted onto characters.
- **Time of day tells the arc:** openings at dawn or first light; closings at dusk or lamplit night; the Finale closes at dawn.
- **Composition:** calm, uncluttered lower band for any HTML caption chip; faces large enough to read at 300 px wide; one clear focal point per image.
- **Prompt suffix (lab images):** "Bio-Lume Lab painted style in the Tidewell Tank Water grade: deep oceanic teal-navy shadows, warm amber-gold lamplight, bioluminescent teal only on living things; realistic materials; teen-appropriate, no gore; absolutely no text, letters, numbers, labels, logos, UI or watermarks anywhere."
- **Prompt suffix (historical-only images):** "Painted historical illustration, period-accurate, umber, parchment, brass and window daylight with one small teal accent; no Tidewell elements, no modern cast; papers and drawings show only illegible scribble or pictures; absolutely no text, letters, numbers, labels, logos or watermarks."

### 2.2 Non-cartoonish specimen and microscopy spec

- **Microscope fields (S14):** look like real brightfield or phase-contrast views through an eyepiece: correct stain colours (e.g., methylene blue / iodine for nuclei, acetic-orcein or Feulgen-type magenta for chromosomes, eosin-haematoxylin pink/purple for tissue), real depth of field, slight vignetting, believable artefacts kept subtle.
- **Micrographs:** electron-micrograph-style images are painted in realistic greyscale with teal tinting only where the Shift highlights a living structure.
- **Specimens and dissections:** specimen-photography style on a wax or steel tray, preserved-specimen colours, pins and probes allowed, **calm, clinical, non-gory**, no blood pools, no sensational angles.
- **Lab glassware and instruments:** real shapes (beakers, burettes, colorimeters, potometers, respirometers, chromatography jars, choice chambers), period-correct for historical scenes.
- **Colour code for molecules (from Chapter I):** lipids amber, proteins teal, nucleic acids coral, water pale-teal beads, salt ions coral beads.
- **Cartoon check:** any microbe, organelle, organ or specimen that reads as cute, mascot-like, big-eyed or toyish is rerolled. If two rerolls fail, the asset is dropped and replaced by an SVG/Canvas diagram. Stylised personified troublemakers (The Leak, The Drain, Spore) are the only designed non-real characters, and even they must not drift into childish cartoon.
- **Living Slides, graphs, counters, sliders, pedigrees, cladograms, codon wheels and other data views** are always SVG/Canvas so they stay crisp, interactive and label-accurate.

### 2.3 Zero text in images

No words, letters, numbers, labels, logos, signatures, watermarks, readable screens, readable sticky notes, notebook writing, ruler numerals, dial numbers, calendar numbers or chart axes. Papers, labels and screens show blank glow, ticks or illegible scribble only. Sticky notes on Pip are blank colour.

### 2.4 Cast visual traits (strict)

| Character | Binding look | Reference |
|---|---|---|
| **{P}** (default Avi), 14 | **Blue hair with blue streaks: the only blue hair in the cast.** Sand field vest over dark tee, teal wrist tablet. Never the red sweater from the drums reference. | `refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png` (canonical files; file names only) |
| **Mira**, ~17 | Dark hair, sharp brows, olive field jacket over grey tee, dark cargo pants, glowing teal tablet. Examiner look (MIRA ASKS only): glasses low, hair pinned, brass clipboard. Half-smile at most once per chapter; full smile only at the Finale dawn. | `refs/model-sheets/mira-default-sheet.jpg`, `mira-examiner-sheet.jpg` |
| **Pip Osmo**, ~19 | Messy sandy-brown hair, oversized cream lab coat over teal waders, blank sticky notes on sleeves. | `refs/model-sheets/pip-osmo-sheet.jpg` |
| **The Leak** | Semi-transparent dripping teal-grey water figure, smug, never frightening. | `refs/model-sheets/the-leak-sheet.jpg` |
| **The Drain** (from Ch III) | Thin accountant figure with a ledger, faint heat shimmer. | new model sheet at Ch III |
| **The Grinder** (Ch IX) | Patient selection pressure; shown mostly through its effects. If drawn: stern coach, stopwatch, carved-stone face. | new model sheet at Ch IX |
| **Charlie** (debuts Ch IX) | Kindly naturalist as a translucent teal hologram. | new model sheet at Ch IX |
| **Spore** (Ch XIII) | Cheerful shape-shifter that changes colour and shape between panels; friendly, never realistic or gross. | new model sheet at Ch XIII |
| **Historical figures** | Period-accurate and realistic, **only in historical-only images**, never with the modern cast. Hooke: lean man about 30, long brown hair, face in shadow (no authentic portrait survives). Leeuwenhoek: after the 1686 Verkolje portrait. | `hooke-historical-sheet.jpg`, `leeuwenhoek-historical-sheet.jpg`; new historical sheets per chapter as needed |

Rules: a lab image never contains historical figures (holograms of historical guides only from Charlie's debut in Ch IX); a historical-only image never contains Tidewell or the modern cast and never receives the {P} reference images. Reference limit: at most 5 reference images per generation.

### 2.5 QC checklist (every delivered image)

1. File pixel size equals exactly 2× its slot CSS size, and the aspect ratio matches the slot. No resizing by cropping.
2. Generated as a single image; not cut from a sheet.
3. Zero readable text, letters, numbers, logos, UI or watermarks (checked at 100% zoom).
4. Blue-hair audit: only {P} has blue hair or streaks; {P} is not drawn with any other hair colour.
5. {P} wears the sand field vest, not the red sweater.
6. Cast matches model sheets (Mira's olive jacket, Pip's sandy hair and coat, examiner look only in MIRA ASKS).
7. Historical-only separation respected; period instruments correct.
8. Specimens, cells and microscope views are realistic and non-cartoonish; dissections non-gory.
9. Tank Water grade: teal-navy shadows, amber-gold lamplight, teal only on living things.
10. Science is correct for the Shift (structures, stain colours, equipment, counts that matter).
11. Full-bleed images keep key content in the central safe area and quiet top/bottom bands.
12. Hidden tardigrade present where planned, small and easy to miss.

---

## 3. Priority 1A · Chapter I full regeneration manifest

### 3.1 What exists today and what replaces it

| Today (built v1.2) | Problem | Replacement |
|---|---|---|
| 25 story panels `ch1/p1–p25.jpg`, 576×432, cut from 2×2 sheets | Below 2× for a 640 px column; sheet-and-crop pipeline banned; kept flaws | 25 scenes at **1280×720** (S8), generated singly |
| 3 Specimen Drawer plates `ch1/a1–a3.jpg`, 576×432 | Same | 3 plates at **840×1120** (S16) |
| 5 cast portraits, 480×480, shown cropped | Cropped by `cover` | 4 portraits at **96×120** (S17) + Mira examiner at **192×240** (S18) |
| No opening or closing art | Missing | Opening + closing at **2360×1640** (S3, S4) |
| No Shift or Discovery File thumbnails | Missing | 3 Shift thumbnails (S6) + 5 Discovery File thumbnails (S7) + 1 chapter card (S5) |
| No specimen plates | Missing | 3 microscope fields (S14) |
| No Margin Note art | Missing | 6 Margin Note vignettes (S20) |
| Kept flaws: red sweater on p22/p25; prominent tardigrade on p14; burst spray forming a Leak-like face on p20; Leak rising inside the tank column on p2; Leeuwenhoek's microscope drawn tube-style on p15/p16 | Fixed in regeneration | See briefs below |

Chapter I Discovery Files (from the Master Script's Discovery Stories): **DF1** Hooke, 1665 · **DF2** Gorter and Grendel, 1925 · **DF3** Leeuwenhoek, 1674 · **DF4** The Delft witnesses and Hooke, 1677 · **DF5** Nollet's pig bladder, 1748.

### 3.2 Chapter I asset list and prompt briefs

Every brief ends with the matching suffix from §2.1. "{P}" means the player character drawn from the canonical references.

**Chapter frame**

| ID | Slot · render | Brief |
|---|---|---|
| ch01-open | S3 · 2360×1640 | Dawn in THE TANK bay. Wide full-bleed view of the glass biodome in early gold light; a shallow glass tide-pool tray on a brass stand holds a faint glowing cloud of amber, teal and coral specks drifting apart. {P}, Mira and Pip lean over the rim, small-to-medium in frame, placed in the central safe area. Sunlit glass, wet rock, teal-navy shadows. |
| ch01-close | S4 · 2360×1640 | The same tray at dusk, lamplight amber. A small glossy amber-walled bubble with a teal interior floats intact, faint pumps glowing along its wall. The Leak sulks, dripping, at the tray's edge. {P} gestures proudly, Pip relieved, Mira allows a rare half-smile. |
| tank-ch01-thumb | S5 · 640×360 | Close view of the glass tide-pool tray with the intact amber bubble glowing teal, dawn light, no people needed. |

**Shift landing thumbnails (S6 · 640×360)**

| ID | Brief |
|---|---|
| ch01-s1-thumb | Two-row sheet of amber-headed, twin-tailed lipids curling into a closed bubble around glowing specks, hologram glow over a lab bench. |
| ch01-s2-thumb | A cutaway bubble: rim glowing and busy, centre grey and starved; beside it a cluster of small healthy bubbles. |
| ch01-s3-thumb | Three beakers side by side: a swollen taut bubble, a steady bubble, a shrivelled bubble; Pip's blank swapped sticky notes on the bench in front. |

**Shift I.1 · Oil and Water: story scenes (S8 · 1280×720)**

| ID | Type | Brief |
|---|---|---|
| ch01-s1-p01 | Lab | Dawn tide-pool tray, glowing cloud of specks drifting apart; {P}, Mira and Pip lean over the rim. (Rebuild of p1 as a 16:9 scene.) |
| ch01-s1-p02 | Lab | The Leak rises **out of the tray water** (fix of p2), smug, dripping; specks stream toward his open hands; {P} steps back, Mira unimpressed, Pip clutches a sample jar. |
| ch01-s1-p03 | Lab | {P} holds up a vial of golden oil beading into blobs in water; Mira raises a sceptical eyebrow. Pip, sure of himself, points at the oil. |
| ch01-s1-p04 | Lab | Hologram: pale-teal water molecules forming a stiff cage around a greasy amber tail, other water moving freely. {P} watches; no ghost figure in the background (fix of p4). |
| ch01-s1-p05 | Lab | Lipid molecules self-assemble into a two-row sheet, amber heads facing out, tails tucked inside; Mira points at the sheet. |
| ch01-s1-p06 | Lab | A sheet with glowing edges curls and closes into a sphere around the specks; Pip hopefully holds up his keys. |
| ch01-s1-p07 | Historical | London, 1665, night. Robert Hooke, face in shadow, studies a thin cork slice under a 1660s leather-and-gilt compound microscope lit by an oil lamp through a water-filled globe. |
| ch01-s1-p08 | Historical | Hooke's hand draws the honeycomb pattern of cork beside a cork stopper and a small knife; drawing shows shapes only. |
| ch01-s1-p09 | Lab | The new bubble floats intact in THE TANK; The Leak sulks; {P} and Pip fist-bump; Mira unimpressed. |

**Shift I.2 · Bigger Is Not Better: story scenes (S8 · 1280×720)**

| ID | Type | Brief |
|---|---|---|
| ch01-s2-p01 | Lab | {P} turns a brass dial (ticks only) and the bubble swells to beach-ball size; Mira sceptical. |
| ch01-s2-p02 | Lab | Cutaway hologram: bubble rim glowing and busy, centre grey and starved; Mira points at the grey core. |
| ch01-s2-p03 | Lab | Hologram compares a small and a large sphere built from cubes; the large one has far more inner cubes than skin squares. |
| ch01-s2-p04 | Lab | Pip proudly holds up a pleated paper bag; Mira grudgingly convinced; {P} grins. No Leak cameo. |
| ch01-s2-p05 | Lab | A microscope projects a tide-pool drop full of tiny single-celled swimmers; a **small, easy-to-miss, realistic translucent tardigrade** sits in the lower right of the projected drop (hidden collectible 1 of 13). |
| ch01-s2-p06 | Historical | Delft, 1670s. Leeuwenhoek holds a tiny **flat brass single-lens paddle microscope** to his eye at a window in his cloth shop. |
| ch01-s2-p07 | Historical | Leeuwenhoek leans back from his paddle microscope, astonished, beside a glass of lake water and sealed letters. |
| ch01-s2-p08 | Lab | Several small healthy bubbles glow in THE TANK; {P} relaxes; Mira glances at Pip carrying two buckets. |

**Shift I.3 · The Water Rush: story scenes (S8 · 1280×720)**

| ID | Type | Brief |
|---|---|---|
| ch01-s3-p01 | Lab | Pip carries the Organism toward two basins with blank swapped sticky notes; {P} raises a hand in warning. |
| ch01-s3-p02 | Lab | The Organism swells round and taut in fresh water; Mira stares sternly at a nervous Pip. |
| ch01-s3-p03 | Lab | The bubble pops in a soft spray of glittering specks **with no face or figure in the spray** (fix of p20); Pip clutches his head; Mira facepalms. |
| ch01-s3-p04 | Lab | Hologram: water passes through the membrane toward the salty side, salt ions blocked; {P} explains to a sceptical Mira. |
| ch01-s3-p05 | Lab | {P}, **in the sand field vest**, presses a piston on the salty side of a U-tube to stop water rising; Mira watches (fix of p22 red sweater). |
| ch01-s3-p06 | Historical | Delft, 1677. Respectable Delft citizens take turns looking through Leeuwenhoek's paddle microscope as witnesses; a notary waits; Leeuwenhoek stands confident. |
| ch01-s3-p07 | Historical | Hooke, seen from behind, shows a microscope to Royal Society gentlemen whose faces turn from doubt to surprise. |
| ch01-s3-p08 | Lab | The intact Organism pulses a tiny water pump; {P}, **in the sand vest**, gestures proudly; Mira allows a rare half-smile (fix of p25). |

**Discovery File plates (S15 · 1132×1132) and thumbnails (S7 · 360×360)**

| ID | Brief (plate; thumbnail is its own render of the same subject, composed tighter) |
|---|---|
| ch01-df1 (+thumb) | Hooke at his microscope with the water-globe lamp, a thin cork slice on the stage, face in shadow. |
| ch01-df2 (+thumb) | 1920s lab bench: a shallow water trough with a thin shimmering lipid film spread on the surface, glass slides, a small dish of red blood cells; no people needed. |
| ch01-df3 (+thumb) | Leeuwenhoek's tiny brass paddle microscopes laid in an open cabinet, one held to the light; secretive mood. |
| ch01-df4 (+thumb) | Delft witnesses queueing at Leeuwenhoek's table, a notary with a sealed document showing only a wax seal and scribble. |
| ch01-df5 (+thumb) | 1748: a glass vessel of alcohol covered by a stretched pig bladder, standing in a basin of water, the bladder bulging upward. |

**Specimen Drawer plates (S16 · 840×1120)**

| ID | Record | Brief |
|---|---|---|
| ch01-sd1 | Field Note · The Draper's Secret Lens | An open wooden cabinet of tiny brass single-lens microscopes, candlelight, one lens catching a glint. |
| ch01-sd2 | Rivalry File · Hooke vs. Newton | Two shadowed silhouettes across a table, crossed quills, a glass prism splitting lamplight; Hooke's face not shown. |
| ch01-sd3 | Cold Case · The Cork Monk Rooms | Lab still life: a hockey puck beside a grain-sized glowing cell bubble, a magnifier and a cork stopper. |

**Wet Lab specimen / microscope plates**

| ID | Slot · render | Medium | Brief |
|---|---|---|---|
| ch01-s1-scope-01 | S14 · 960×960 | Painted micrograph-style | Cork section as Hooke saw it: rows of empty box-like cell walls, warm lamplight tone, eyepiece circle painted inside the square. |
| ch01-s2-scope-01 | S14 · 960×960 | Painted micrograph-style | Pond-water drop: realistic ciliates, a rotifer, algae; hidden tardigrade tiny at the edge. |
| ch01-s3-spec-01 | S12 · 1280×960 | Painted lab photo-style | Three plant-tissue or cell samples in beakers: swollen, steady, shrivelled (plasmolysis look), realistic. |
| BUBBLE BUILDER (all 3 modes) | n/a | **Canvas** | Live molecular simulation; not AI art. |

**Margin Note vignettes (S20 · 600×450)**

| ID | Note | Brief |
|---|---|---|
| ch01-s1-mn1 | The lucky cancellation | A 1920s lab balance and glass trough with a thin lipid film, two small error-looking spills cancelling out visually; period bench. |
| ch01-s1-mn2 | Rooms with nobody home | Empty cork "rooms" under a lens, a single living cell with visible contents glowing faintly beside them. |
| ch01-s2-mn1 | The secret lens | A locked cabinet of tiny brass lenses, key in the lock. |
| ch01-s2-mn2 | A draper writes to London | Leeuwenhoek's cloth-shop counter with fabric bolts and a sealed letter. |
| ch01-s3-mn1 | Signed, sealed, swimming | A queue of witnesses, a notary's seal. |
| ch01-s3-mn2 | Pig-bladder balloon | Nollet's bladder stretched tight over a vessel. |

**Cast portraits**

| ID | Slot · render | Brief |
|---|---|---|
| cast-player | S17 · 96×120 | {P}, blue hair with blue streaks, sand field vest, head and shoulders. |
| cast-mira | S17 · 96×120 | Mira, olive jacket, deadpan. |
| cast-pip | S17 · 96×120 | Pip, sandy hair, cream coat, blank sticky note. |
| cast-leak | S17 · 96×120 | The Leak, dripping, smug. |
| cast-mira-asks | S18 · 192×240 | Mira examiner look: glasses low, hair pinned, brass clipboard. |

### 3.3 Chapter I count

| Group | Count |
|---|---|
| Opening + closing | 2 |
| Chapter card thumbnail | 1 |
| Shift thumbnails | 3 |
| Story scenes | 25 |
| Discovery File plates + thumbnails | 5 + 5 |
| Specimen Drawer plates | 3 |
| Microscope / specimen plates | 3 |
| Margin Note vignettes | 6 |
| Cast portraits (4 at S17 + examiner at S18) | 5 |
| **Chapter I regeneration total** | **58** |

---

## 4. Priority 1B · MIRA ASKS zone intro visuals (new, from Alex)

Four dedicated, engaging, non-cartoonish intro stills, one per round, full-bleed at **1180×820 CSS → 2360×1640 render** (S19). They replace the old 2.5 s Canvas splash as the painted establishing frame; the Canvas gauges, pressure rings and motion may still animate **on top** in HTML, so the paintings themselves carry no text, numbers or gauges with numerals. Each shows the Organism at its current stage (in Chapter I, the amber bubble) and Mira in examiner look only if she appears. Reused across chapters; later chapters may add an Organism-stage variant if Alex wants (not counted).

| ID | Zone · feel | Brief |
|---|---|---|
| zone-tidepool | **Tide Pool** · shallow, bright, shifting salinity | Low sun over the Tidewell tide-pool deck, clear shallow water over sand and wet rock, bright caustic light rippling on the pool floor, a glass sample tray at the edge. The Organism, a glossy amber-walled bubble with teal interior, bobs near the surface. Open, inviting, the first test. Palette: warm amber-gold light, teal water, teal-navy shadows in the corners. |
| zone-reef | **Reef** · deeper, dimmer, cooler | Underwater view inside the glass-walled reef tank, about 30 m feel: blue-teal water darkening with depth, sun shafts fading, realistic coral formations in silhouette, small reef fish. The Organism bubble floats unchanged beside a **smaller decoy gas bubble** (a nod to the depth question). Cooler, quieter, more demanding. |
| zone-savanna | **Savanna Deck** · hot, dry, strong sun | The sun-baked savanna deck at harsh midday: dry cracked earth around a shallow evaporating pan, a white salt crust ring creeping inward, heat shimmer above the ground, dry grasses and glass dome ribs beyond. The Organism sits in the shrinking pool. Strong amber-gold glare balanced by teal-navy shade under the dome structure. |
| zone-deepvent | **Deep Vent** (cloaked) · 2,500 m, black-smoker dark | Near-black deep ocean at the biodome's pressurised deep-vent sub-bay: a black-smoker chimney billowing dark mineral plume, faint ember-warm glow at the vent mouth, pale tube worms and vent shrimp rendered realistically, distant sub-bay lights. The Organism glows faintly teal, unchanged. Mysterious, high-stakes, the hidden bonus round. Keep the glow warm-ember, not neon, and the darkness teal-navy, not grey. |

**Count: 4.** QC adds: each zone must be recognisable at a glance and clearly different in light and depth from the other three; no cartoon fish or cute creatures; central safe area holds the Organism.

---

## 5. Chapters II–XIII + Finale asset manifest

Conventions: **Paint** = painted art at the listed slot; **SVG** = live Canvas/SVG diagram (no AI art); **Photo-style** = painted in specimen-photography or micrograph style. Story scene counts are planned at the Master Script's 7–10 panels per Shift; the budget uses **8 per Shift** (built Chapter I averaged 8.3). Final counts lock with each approved chapter script. Every Shift gets 1 Margin Note vignette in the budget; a second is added where the script's second note is visual.

Discovery Files are counted per Discovery Story in the outline (extra stories in the Master Script add plates when that chapter's script is approved).

### 5.1 Cast and reference work per chapter (reference sheets are not shipped art)

| Chapter | New model sheets / references needed |
|---|---|
| II | Cavendish, Lavoisier, Fischer, Buchner, Sumner (historical) |
| III | **The Drain** cast sheet; Lavoisier and Laplace, Mitchell, Pasteur |
| IV | van Helmont, Ingenhousz, Engelmann, Hill, Dixon and Joly |
| V | Griffith, Hershey and Chase, Franklin and Gosling, Meselson and Stahl, Nirenberg, Jacob and Monod |
| VI | Flemming, Boveri, Weismann |
| VII | Mendel, Morgan, Sturtevant, Garrod, Landsteiner |
| VIII | Margulis, Schleiden and Schwann |
| IX | **Charlie** and **The Grinder** cast sheets; Wallace, Darwin, Hardy, the Grants, Woese |
| X | Galileo, Malpighi, Harvey, Spallanzani |
| XI | Anning, Bernard, Bayliss and Starling, Banting and Best |
| XII | Galvani, Loewi, Müller, Tinbergen |
| XIII | **Spore** cast sheet; Metchnikoff, Jenner, Fleming, Marshall |
| Finale | Full cast; Gause, Lindeman, Paine, MacArthur |

### 5.2 Chapter II · The Chemical Workshop

- **Opening** (S3): sunlit Tidewell wet-lab bench: tinted beakers, test-tube rack, pH strips, hotplate, mortar with crushed potato, hologram of folded protein shapes; {P} and Mira in lab coats over field clothes; Pip holds a blank sticky note.
- **Closing** (S4): night bench under warm lamps; finished colour tests (blue-black starch, violet protein, brick-red sugar); the Organism's amber wall studded with tiny teal doors.

| Shift | Thumb | Wet Lab visuals | Discovery File plates |
|---|---|---|---|
| II.1 The Strange Liquid | Drops beading on wax, glass and leaf | **Paint** S12: real drops on three surfaces; needle resting on water; ice floating. **SVG:** flickering hydrogen-bond network, pH strip readings | Cavendish / Lavoisier: burning "inflammable air" makes water |
| II.2 Four Kinds of Brick | Rack of colour-test tubes | **Paint** S12: the four colour tests side by side (iodine blue-black, Benedict's brick-red, Biuret violet, ethanol emulsion cloudy). **SVG:** monomer chains snapping together | Fischer: sugars and peptide chains |
| II.3 The Catalyst Bench | Foam rising in a peroxide tube with potato | **Paint** S12: catalase foam tubes at different temperatures. **SVG:** rate graph, active-site fit. Enzyme shape = **SVG** if painted proteins look toyish | Buchner 1897; Sumner 1926 |
| II.4 Doors and Gates | Beetroot cylinders leaking red into water baths | **Paint** S12: beetroot cylinders in baths, red pigment leaking, colorimeter. **SVG:** channels and pumps in the membrane | Davson–Danielli 1935 → Singer–Nicolson 1972 |

### 5.3 Chapter III · Power Plant

- **Opening:** deep-vent sub-bay lit by black-smoker glow; respirometer, yeast flasks with balloons, slide of stained cells; The Drain with his ledger at the edge of the light.
- **Closing:** mitochondrion as an electron-micrograph-style cutaway, folded inner membrane glowing teal, protons streaming through ATP synthase; The Drain frowns at his ledger.

| Shift | Thumb | Wet Lab visuals | Discovery File plates |
|---|---|---|---|
| III.1 Slow Fire | Ice calorimeter with brass fittings | **Paint** S12: ice calorimeter apparatus; respirometer with germinating seeds. **SVG:** comparison bars | Lavoisier and Laplace, winter 1782–83, guinea pig |
| III.2 The Energy Coin | Firefly-glow vial in a dark bench | **Paint** S13: glowing assay vials and light meter. **SVG:** energy budget | Lohmann 1929; Lipmann 1941 |
| III.3 The Proton Dam | Membrane with pumps and turbines | **SVG:** Proton Dam simulation. **Paint** S14: stained-cell microscope view showing mitochondria | Mitchell and Glynn House; BONUS Boyer |
| III.4 Running on Empty | Yeast flasks with and without air | **Paint** S12: yeast respirometer set-up, dye colour change. **SVG:** ATP yield comparison | Pasteur on fermentation |

### 5.4 Chapter IV · Catching Light

- **Opening:** kelp-forest tank at midday, sun shafts; pondweed in a funnel under an inverted tube, leaf samples, chromatography jar; {P} holds a leaf to the light.
- **Closing:** dusk over the kelp tank; leaf cutaway like a microscope section with stacked chloroplasts glowing green-teal; oxygen bubbles on pondweed; xylem as fine tubes.

| Shift | Thumb | Wet Lab visuals | Discovery File plates |
|---|---|---|---|
| IV.1 Where Does the Tree Come From? | Leaf cross-section under the lens | **Paint** S14: real leaf cross-section, palisade cells packed with chloroplasts. **SVG:** van Helmont mass balance | van Helmont's willow |
| IV.2 Splitting Water | Chromatography strip with pigment bands | **Paint** S12: developed chromatogram strips (sun vs shade); leaf disks floating in a beaker. **SVG:** spectrum | Ingenhousz 1779; Engelmann 1882 |
| IV.3 Building Sugar | Destarched leaf stained with iodine | **Paint** S12: iodine-stained leaf with foil-covered parts brown, lit parts blue-black | Hill 1937; BONUS Ruben and Kamen |
| IV.4 The Plant's Plumbing | Potometer with a leafy shoot | **Paint** S12: potometer set-up. **Paint** S14: stomata peel with guard cells. **SVG:** cohesion–tension column | Dixon and Joly; BONUS Darwin and Went |

### 5.5 Chapter V · The Code and the Copy

- **Opening:** darkened molecular lab, teal glow; centrifuge, cold ethanol, mashed strawberries, diffraction photo with a cross pattern on a light box; Mira studies it.
- **Closing:** same lab at dawn; glowing double helix hologram unwinds into two strands, each rebuilding its partner; ribosome model on the bench.

| Shift | Thumb | Wet Lab visuals | Discovery File plates |
|---|---|---|---|
| V.1 What Carries the Recipe? | White DNA spool on a glass rod | **Paint** S12: strawberry DNA extraction, stringy white DNA at the alcohol boundary | Griffith 1928; Avery 1944; Hershey–Chase blender 1952 |
| V.2 Photo 51 and the Copy | Cross-shaped diffraction pattern | **Paint** S12: painted recreation of a cross-shaped diffraction image (not a copy of the archive photo). **SVG:** laser-through-spring pattern, density bands | Franklin and Gosling 1952; Meselson–Stahl 1958 |
| V.3 Reading the Recipe | Ribosome model on the bench | **SVG:** codon wheel decoder, sequence editor | Nirenberg–Matthaei 1961; Beadle–Tatum |
| V.4 Switches and Typos | Bacterial plates with colour reporter | **Paint** S12: plates with and without lactose, reporter colour showing gene on/off | Jacob–Monod; BONUS McClintock |

### 5.6 Chapter VI · Splitting and Shuffling

- **Opening:** microscopy room; onion root tips in stain, scalpel, slides, microscope with camera; screen shows root-tip cells mid-division.
- **Closing:** two screens: mitosis ending in two identical daughters; meiosis ending in four varied cells; Pip's blank sticky notes, one upside down.

| Shift | Thumb | Wet Lab visuals | Discovery File plates |
|---|---|---|---|
| VI.1 One Becomes Two | Root-tip squash with dividing cells | **Paint** S14: stained onion root-tip squash, realistic chromosomes at several stages | Flemming 1882, salamander cells |
| VI.2 Checkpoints | Normal vs rapidly dividing tissue | **Paint** S14: tissue sections, clinical, non-gory. **SVG:** checkpoint inspector | Boveri, sea-urchin eggs |
| VI.3 Shuffle the Deck | Meiosis slide with paired chromosomes | **Paint** S14: meiosis stages, pairing and crossing over. **SVG:** coin-flip assortment | Weismann; van Beneden 1883 |

### 5.7 Chapter VII · Packets, Not Paint

- **Opening:** greenhouse bench; pea plants with purple and white flowers, paper bags over blossoms, tweezers, tally notebook (marks only); fruit-fly vials, stereo microscope.
- **Closing:** evening greenhouse; family-tree chart of tank fish pinned up with coloured markers (no text); {P} traces a line.

| Shift | Thumb | Wet Lab visuals | Discovery File plates |
|---|---|---|---|
| VII.1 Pea Counts | Corn cob with purple and yellow kernels | **Paint** S12: corn cobs and pea pods for counting. **SVG:** Punnett squares | Mendel, 28,000 plants |
| VII.2 Genes Ride Chromosomes | Fruit flies under a stereo microscope | **Paint** S14: stereo-microscope view of red- and white-eyed flies. **SVG:** recombination map | Sutton 1902; Morgan 1910; Sturtevant 1913 |
| VII.3 Family Trees | Family-tree chart with markers | **SVG:** pedigree puzzles | Garrod 1902 |
| VII.4 Beyond Simple Dominance | Blood-typing card with clumping drops | **Paint** S13: simulated typing card, realistic clumping. **Paint** S12: flower colours for incomplete dominance. **SVG:** height chart | Landsteiner 1900–01 |

### 5.8 Chapter VIII · The Merger

- **Opening:** electron-microscopy suite; tall EM column, monitor with a cell cutaway showing mitochondria and folded membranes, sample grids in a case.
- **Closing:** monitor shows a eukaryotic cell and a plant cell with compartments readable by shape (no text); {P} and Mira in front.

| Shift | Thumb | Wet Lab visuals | Discovery File plates |
|---|---|---|---|
| VIII.1 The Energy-per-Gene Wall | Bacteria and larger cells side by side | **Paint** S14: microscope view of bacteria vs larger cells with graticule ticks (no numerals). **SVG:** size scale | Margulis's rejections |
| VIII.2 Swallowed, Not Digested | Mitochondrion micrograph | **Paint** S12: electron-micrograph-style mitochondria with double membranes. **SVG:** evidence sorting | Margulis's evidence |
| VIII.3 Tour Inside the Cell | Stained cheek cells | **Paint** S14: stained cheek cells and onion cells with nuclei and chloroplasts. **SVG:** organelle tour hotspots | Schleiden and Schwann |

### 5.9 Chapter IX · The Tree of Life

- **Opening:** specimen hall; jars of preserved sea creatures, fossil slabs, pond-water microscope, pressed plant sheets, blank branching diagram; Charlie's teal hologram among the jars.
- **Closing:** branching diagram filled with painted specimens from bacteria to animals, teal lines connecting them; Charlie peers at a beetle jar.

| Shift | Thumb | Wet Lab visuals | Discovery File plates |
|---|---|---|---|
| IX.1 The Grinder's Ledger | Bead bags and moth specimens | **Paint** S12: pinned peppered-moth specimens, light and dark. **SVG:** bead-bag drift, frequency charts | Wallace and Darwin 1858; Hardy and Punnett 1908 |
| IX.2 Splitting Lineages | Finch specimens with different beaks | **Paint** S12: finch specimens or fossil/skeleton specimens. **SVG:** cladogram builder | The Grants on Daphne Major |
| IX.3 Three Domains and the Small | Pond-water drop with ciliates | **Paint** S14: pond water with ciliates, amoebae, diatoms; bacterial shapes on a slide | Woese and Fox 1977; Redi, Spallanzani and Pasteur (spontaneous generation, one plate) |
| IX.4 Fungi, Plants, Animals | Mushroom gills and spores | **Paint** S12: mushroom gills, stem sections, preserved animal specimens (sponge, jellyfish, worm, insect). **Paint** S14: spores | Linnaeus; BONUS Whittaker |

### 5.10 Chapter X · Too Big to Breathe

- **Opening:** dissection and physiology bench; preserved fish on a tray, heart in a specimen jar, dyed agar cubes, stethoscope, blood-smear microscope; calm, clinical.
- **Closing:** the Organism as a small fish-like vertebrate in the reef tank; translucent cutaway with feathery gills, beating heart and branching vessels glowing teal.

| Shift | Thumb | Wet Lab visuals | Discovery File plates |
|---|---|---|---|
| X.1 The Square-Cube Wall | Cut agar cubes with coloured edges | **Paint** S12: cut agar cubes of different sizes, colour front partway in big cubes. **SVG:** SA:V graph | Galileo's bones 1638 |
| X.2 Gills and Lungs | Fish gills, specimen view | **Photo-style Paint** S12: fish gill dissection view, lifted operculum, feathery filaments, non-gory. **SVG:** countercurrent flow | Malpighi 1661 |
| X.3 The Pump and the Pipes | Heart specimen | **Photo-style Paint** S12: sheep or fish heart specimen, chambers and valves. **Paint** S14: blood smear. **SVG:** flow path | Harvey 1628 |
| X.4 Breaking Food Down | Villi under the microscope | **Paint** S14: villi section. **Paint** S12: amylase/starch iodine tubes over time. **SVG:** enzyme curves | Spallanzani; Beaumont; Pavlov |

### 5.11 Chapter XI · Out of Water & Holding Steady

- **Opening:** savanna deck at dawn; bone specimens, joint model, kidney specimen in a tray, thermometers, potted plant leaning toward a lamp.
- **Closing:** the Organism as a land vertebrate at sunset, warm-bodied; cutaway showing skeleton, kidney and hormone glands glowing softly.

| Shift | Thumb | Wet Lab visuals | Discovery File plates |
|---|---|---|---|
| XI.1 Standing Up and Pulling | Bone and joint specimens | **Photo-style Paint** S12: bones and joint specimen. **Paint** S14: muscle tissue slide. **SVG:** lever model | Mary Anning; Tiktaalik |
| XI.2 Water on Land | Kidney cross-section | **Photo-style Paint** S12: kidney specimen cross-section showing cortex and medulla. **SVG:** nephron model, calibration curve | Bernard's fasting rabbits |
| XI.3 Holding Temperature | Insulated warm-water tubes | **Paint** S13: insulation test set-up. **SVG:** countercurrent heat exchange, feedback loop | Bernard / Cannon; Kleiber 1932 |
| XI.4 Slow Signals | Seedlings bending toward light | **Paint** S12: seedlings bent toward a lamp; quorum-sensing bacteria glowing only when crowded (plate photo-style). **SVG:** glucose feedback | Bayliss and Starling; Banting and Best; Darwin and Went |

### 5.12 Chapter XII · Fast Signals

- **Opening:** dim neuro lab; oscilloscope trace glowing, squid specimen in a tray, reflex hammer, model brain, choice chamber with small invertebrates.
- **Closing:** the Organism reacting instantly to a shadow; glowing nerve pathway from eye to brain to muscle, myelinated sections lit brighter.

| Shift | Thumb | Wet Lab visuals | Discovery File plates |
|---|---|---|---|
| XII.1 Frog Legs and the Spike | Galvani-style frog-leg apparatus, historical | **SVG:** spike model, ruler reaction timer. **Paint** S12: myelinated nerve fibre micrograph-style | Galvani vs Volta; Hodgkin and Huxley squid axon |
| XII.2 Synapses | Two-heart set-up | **Paint** S12: Loewi's two-heart apparatus, specimen-style, non-gory. **SVG:** summation | Loewi 1921 |
| XII.3 Senses and the Control Room | Eye model and reflex hammer | **SVG:** blind-spot map, reflex arc. **Paint** S12: brain specimen model or eye cross-section | Müller; Cajal and Golgi |
| XII.4 Learning and Behaviour | Woodlice in a choice chamber | **Paint** S12: choice chamber with damp and dry sides, realistic woodlice. **SVG:** counts over time | Tinbergen's gull chicks; Siffre 1962; BONUS Hamilton |

### 5.13 Chapter XIII · The Arms Race

- **Opening:** teaching biosafety-style bench; agar plates, incubator, microscope, blood-smear slides; Spore peeks from behind the incubator.
- **Closing:** plates with clear zones around antimicrobial disks, one colony growing inside a zone; Spore changes colour again, still present.

| Shift | Thumb | Wet Lab visuals | Discovery File plates |
|---|---|---|---|
| XIII.1 Walls and Alarms | Stained blood smear | **Paint** S14: blood smear with red cells and white blood cells. **SVG:** barrier and inflammation model | Metchnikoff 1882, starfish larvae |
| XIII.2 Self, Not-Self and Memory | Antibody shapes matching | **SVG:** shape-matching, clonal selection | Jenner 1796 |
| XIII.3 Infection and Resistance | Antimicrobial plate with zones | **Photo-style Paint** S12: plate with clear zones and a resistant colony. **SVG:** resistance over generations | Fleming 1928; Marshall 1984; Pasteur's notebook |

### 5.14 Finale · Keep It Alive: The Living Web

- **Opening:** biodome control room at night; tide pool, reef, kelp forest, savanna deck and deep vent visible through glass; indicator panels (no readable text) drifting.
- **Closing:** dawn, all zones stable, the Organism alive within the web, Mira's first full smile; BONUS tardigrade reveal.

| Part | Thumb | Wet Lab visuals | Discovery File plates |
|---|---|---|---|
| F1 Populations and Limits | Duckweed or yeast culture jars over days | **Paint** S12: culture jars. **SVG:** growth curves, mark–release–recapture | Gause 1932 |
| F2 Webs and Cycles | Planted tank with oxygen probe | **Paint** S12: planted tank. **SVG:** food web, day–night oxygen curve | Lindeman; Simard 1997 |
| F3 Niches, Stability and Change | Rocky shore transect | **Paint** S12: rocky shore with mussels and ochre starfish, transect tape (no numerals) | MacArthur's warblers; Paine's starfish |
| F4 Synthesis · Keep It Alive | The whole biodome web | **SVG:** cascade predictor. **Paint** S3/S4 reused for open/close | Miller–Urey 1953; open questions |

---

## 6. Global assets

| Group | Count | Notes |
|---|---|---|
| Title (S1) | 1 | Regenerated in Tank Water grade |
| Night Watch (Arrival) frames (S2) | 3 | Planned; confirm with the rebuilt intro |
| THE TANK chapter card thumbnails (S5) | 14 | 13 chapters + Finale |
| THE TANK Organism stages (S22) | 8 | Specks → bubble → powered cell → plant-like → complex cell → fish-like → land vertebrate → web; confirm hub design |
| Cast portraits (S17) | 8 | {P}, Mira, Pip, The Leak (Priority 1) + The Drain, Charlie, The Grinder, Spore |
| MIRA ASKS examiner portrait (S18) | 1 | Priority 1 |
| MIRA ASKS zone intros (S19) | 4 | **Priority 1** |
| Margin Note icon (S21) | 1 SVG | Not AI art |

Global painted total: 1 + 3 + 14 + 8 + 8 + 1 + 4 = **39** (examiner portrait counted inside the Chapter I regeneration).

---

## 7. Asset counts

Per-chapter counts below = opening + closing + chapter card (counted in global) excluded; Shift thumbnails + story scenes (8 per Shift) + Discovery File plates + Discovery File thumbnails + Wet Lab painted plates + Margin Note vignettes (1 per Shift) + Specimen Drawer plates.

| Chapter | Shifts | Shift thumbs | Story scenes | DF plates | DF thumbs | Wet Lab plates | Margin vignettes | Drawer plates | Open + close | Chapter total |
|---|---|---|---|---|---|---|---|---|---|---|
| I (regen) | 3 | 3 | 25 (built count) | 5 | 5 | 3 | 6 (built script) | 3 | 2 | **52** (+5 cast +1 card = 58, §3.3) |
| II | 4 | 4 | 32 | 5 | 5 | 5 | 4 | 2 | 2 | 59 |
| III | 4 | 4 | 32 | 6 | 6 | 6 | 4 | 2 | 2 | 62 |
| IV | 4 | 4 | 32 | 7 | 7 | 6 | 4 | 2 | 2 | 64 |
| V | 4 | 4 | 32 | 9 | 9 | 3 | 4 | 2 | 2 | 65 |
| VI | 3 | 3 | 24 | 4 | 4 | 3 | 3 | 2 | 2 | 45 |
| VII | 4 | 4 | 32 | 6 | 6 | 4 | 4 | 2 | 2 | 60 |
| VIII | 3 | 3 | 24 | 3 | 3 | 4 | 3 | 2 | 2 | 44 |
| IX | 4 | 4 | 32 | 7 | 7 | 6 | 4 | 2 | 2 | 64 |
| X | 4 | 4 | 32 | 6 | 6 | 7 | 4 | 2 | 2 | 63 |
| XI | 4 | 4 | 32 | 8 | 8 | 6 | 4 | 2 | 2 | 66 |
| XII | 4 | 4 | 32 | 8 | 8 | 4 | 4 | 2 | 2 | 64 |
| XIII | 3 | 3 | 24 | 5 | 5 | 3 | 3 | 2 | 2 | 47 |
| Finale | 4 parts | 4 | 32 | 7 | 7 | 4 | 4 | 2 | 2 | 62 |
| **Sum** | **52** |  |  |  |  |  |  |  |  | **817** |

- **Chapter I regeneration (Priority 1):** **58** painted assets (includes 5 cast portraits and the Chapter I card).
- **MIRA ASKS zone intros (Priority 1):** **4**.
- **Priority 1 total:** **62**.
- **Full course:** 817 chapter assets + 39 global = **856** painted assets, plus SVG/Canvas diagrams that are built, not generated.
- Counts are a planning budget: story scenes settle at 7–10 per Shift with each approved script, and Master Script additions (extra Discovery Stories or Margin Notes) adjust the per-chapter totals.

---

## 8. Milestone batching order

1. **First UI rebuild lands (Tank Water shell).** Measure every art slot at 1180×820; confirm or adjust §1.1 sizes. No art is generated before this measurement.
2. **Priority 1 batch, after Alex approves the Chapter I art preview:**
   - four MIRA ASKS zone intros (Tide Pool, Reef, Savanna Deck, Deep Vent);
   - Chapter I opening and closing art;
   - Chapter I story scenes p01–p25 at 1280×720;
   - Chapter I Shift thumbnails, Discovery File plates and thumbnails, chapter card;
   - Specimen Drawer plates, microscope/specimen plates, Margin Note vignettes;
   - cast portraits at 96×120 and the examiner portrait at 192×240;
   - title and Night Watch frames.
   Deliver as one contact sheet for Alex's review; reroll only real defects.
3. **Then chapter by chapter, II → XIII → Finale:** chapter script approved → new model sheets and a small art preview (opening, closing, one Shift scene, one specimen plate) approved by Alex → full chapter batch generated → QC checklist → chapter build.
4. Each batch is generated at exact slot sizes, one image per file, and checked with the dimension test before wiring.

---

## 9. Decisions for Alex

1. **Shift scenes at 16:9 (640×360)** instead of the old 4:3: recommended; confirm after seeing the first UI rebuild.
2. **Full-bleed opening/closing and zone intros at 2360×1640**, shown with `contain` on wider stages: confirm.
3. **Margin Notes:** painted vignette per note (budgeted) or SVG icon only? Painted recommended for the "rich visual experience".
4. **Zone intros reused across chapters** (4 images) or one Organism-stage variant per chapter (up to 56)? Reuse recommended.
5. **Organism hub stages (8):** confirm the hub design before generating.

---

## 10. Verification

- Player-facing names use `{P}`; the old name appears only inside canonical reference file names and paths (`refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png`, `assets/art/cast/avram.jpg`), never as a displayed name.
- No aviation or planetary-colony jargon in any planned asset name or brief; MIRA ASKS is used for the assessment rounds.
- The word "lesson" is not used as a label; Shift is used throughout.
- Neither banned phrasing appears.
- No personal details about the player.
