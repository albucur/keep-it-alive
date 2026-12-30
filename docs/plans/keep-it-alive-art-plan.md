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


---

## 11. v2.9+ Canonical Spec Alignment & Shot-by-Shot Production Manifest (Ch III–V)

**Revised:** 2026-12-29 (America/New_York) · **Scope:** Locks the v2.8 shipped standard and resolves all slot-level ambiguities before pre-generating art for Chapters III, IV, and V.

### 11.1 Resolution, Path & Cast Clarifications (superseding §1.1 proposal where they conflict)

1. **Uniform slot format (locked from shipped v2.5–v2.8):** Every painted asset — chapter openings, closings, Shift thumbnails, story panels, and Specimen Drawer plates — is delivered as **4:3, 1152×864 WebP**, shown uncropped via `object-fit: contain`.
2. **Canonical repo-relative paths:**
   - Opening / Closing: `assets/art/ch{NN}/ch{NN}-open.webp`, `assets/art/ch{NN}/ch{NN}-close.webp`
   - Shift thumbnails (4 per chapter): `assets/art/ch{NN}/ch{NN}-s{k}-thumb.webp`
   - Story panels: `assets/art/ch{NN}/ch{NN}-s{k}-p{nn}.webp` (2-digit panel index `p01`–`p06`)
   - Specimen Drawer plates (3 per chapter, wired in `archive/records.js`): `assets/art/ch{NN}/ch{NN}-sd{1..3}.webp`
3. **The Drain (locked from shipped `ch03-open.webp` and `ch03-close.webp`):** Tall, gaunt, pale-grey accountant figure in a long dark charcoal coat, slicked-back dark hair (NEVER blue hair), faint pale heat-shimmer wisps rising from his shoulders, holding a dark leather ledger. Use `assets/art/ch03/ch03-open.webp` as his visual reference.
4. **Lighting modes:**
   - **Day-for-Night Tank Water (DFN):** For all night, dim, or deep-vent scenes — cool oceanic teal-navy ambient fill and moonlit/bioluminescent rim light so walls, shelves, and props remain fully readable, balanced with warm amber-gold practical lamps (`#f2b84b`). Zero crushed blacks; never washed out.
   - **Daylight Tank Water (DAY):** For sunlit midday/dawn biodome scenes — warm golden sun shafts through the glass dome, cool teal water reflections, crisp readable shadows.
   - **Historical Painted (HIST):** Period-accurate oil/gouache illustration in umber, parchment, brass, and window daylight or lantern light, with one subtle teal glass accent. Strictly NO modern cast, NO Tidewell elements, NO `{P}` reference images passed.
5. **Scene and mood vs. app overlays:** Paintings carry scene and mood; exact diagrams, counts, symbols and ratios are rendered by the app as vector overlays, never painted.

---

### 11.2 Chapter III · Power Plant — Dedicated Story Panels (24 slots; key art & sd1–sd3 already shipped in v2.8)

*Replaces the temporary key-art placeholders in `chapters/ch3/h1..h4/story.js`. Six dedicated panels per Shift align 1-to-1 with the Master Script beats and preserve every dialogue beat currently in `h1..h4/story.js`.*

#### Shift III.1 · Slow Fire (`chapters/ch3/h1/story.js`)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| `ch03-s1-p01` | `assets/art/ch03/ch03-s1-p01.webp` | LAB | DFN | {P}, Mira, The Drain | Deep-vent sub-bay bench at night watch; {P} (sand vest, blue hair) and Mira (olive jacket) look across a stalled glowing glass tray holding the dim golden Organism while The Drain (gaunt charcoal coat, open ledger, heat wisps) stands at the edge of the lamplight. |
| `ch03-s1-p02` | `assets/art/ch03/ch03-s1-p02.webp` | LAB | DFN | Pip, {P}, Mira | Wet-lab bench; Pip (cream lab coat over teal waders, blank sticky notes) holds tongs over a crucible where a sugar cube erupts in a bright orange flare leaving grey ash; {P} recoils slightly, Mira watches deadpan with folded arms. |
| `ch03-s1-p03` | `assets/art/ch03/ch03-s1-p03.webp` | LAB | DFN | {P}, Mira | Bench close-to-medium shot; a luminous teal-and-amber hologram rises between {P} and Mira showing a golden sugar ring breaking down along a descending staircase of glowing amber energy steps, with small teal sparks caught at each step rather than one big flame. |
| `ch03-s1-p04` | `assets/art/ch03/ch03-s1-p04.webp` | HIST | HIST | Lavoisier, Laplace | Winter 1782–83 Paris stone laboratory by a frosted mullioned window; Antoine Lavoisier (blue period coat, powdered hair) and Pierre-Simon Laplace measure meltwater dripping from a nested copper-and-brass ice calorimeter into a glass cylinder beside a brass balance and a guinea pig in a wire basket. |
| `ch03-s1-p05` | `assets/art/ch03/ch03-s1-p05.webp` | HIST | HIST | Joseph Priestley | 1770s sunlit English study bench; Joseph Priestley in dark Georgian coat and white cravat observes two large inverted glass bell jars over a water trough — one with a fresh green sprig of mint thriving beside a small white mouse, the other with a burned-down candle stub; brass instruments and one teal apothecary bottle. |
| `ch03-s1-p06` | `assets/art/ch03/ch03-s1-p06.webp` | LAB | DFN | {P}, Mira | Deep-vent wet-lab bench; {P} grins and gestures with steady rhythm beside a glass germinating-seed respirometer with a glowing teal fluid drop in its capillary tube and a copper ice calorimeter; Mira nods approvingly with her blank teal tablet. |

#### Shift III.2 · The Energy Coin (`chapters/ch3/h2/story.js`)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| `ch03-s2-p01` | `assets/art/ch03/ch03-s2-p01.webp` | LAB | DFN | Pip, Mira, The Drain | Wet-lab bench; Pip enthusiastically holds a warm brass heat lamp over a glass tray holding the stalled Organism, while a mercury thermometer bulb glows red and the tiny teal membrane pumps stay completely still; Mira points at the stalled tray, The Drain stands in the background shaking his head over his ledger. |
| `ch03-s2-p02` | `assets/art/ch03/ch03-s2-p02.webp` | LAB | DFN | Mira, {P} | Dark-box bench section lit by warm amber practical glow; Mira pipettes a clear drop into a glass vial of firefly extract in a brass rack, causing it to burst into luminous golden-amber bioluminescence while {P} leans in wide-eyed beside a brass luminometer chamber. |
| `ch03-s2-p03` | `assets/art/ch03/ch03-s2-p03.webp` | LAB | DFN | {P}, Mira | Hologram stage above the bench; a crisp bioluminescent hologram shows a glowing golden three-bead ATP token snapping off its third amber bead onto a teal membrane pump, making the pump spin and push a bright bead uphill, while the two-bead ADP floats back to recharge. {P} points at the cycle while Mira watches. |
| `ch03-s2-p04` | `assets/art/ch03/ch03-s2-p04.webp` | HIST | HIST | Lohmann / Fiske & SubbaRow | 1929 early-twentieth-century biochemistry bench lit by warm green-shaded desk lamp and tall window daylight; two glass racks of muscle-extract precipitate tubes, brass analytical balance, glass pipettes, and white crystalline powder on a watch glass beside one small teal reagent bottle (no readable labels). |
| `ch03-s2-p05` | `assets/art/ch03/ch03-s2-p05.webp` | HIST | HIST | Fritz Lipmann | 1941 wartime-era laboratory desk; Fritz Lipmann (middle-aged scientist in tweed jacket and round glasses) leans over a wooden desk sketching an illegible circular energy-cycle diagram on parchment beside glass Warburg manometer flasks and brass clamps, warm lamp and cool window fill. |
| `ch03-s2-p06` | `assets/art/ch03/ch03-s2-p06.webp` | LAB | DFN | {P}, Mira, Pip | Wet-lab bench; {P} stands ready at the brass luminometer surrounded by glowing golden luciferase vials, Mira holds her blank glowing teal tablet, and Pip sheepishly holds a steaming boiled test tube that stays completely dark. |

#### Shift III.3 · The Proton Dam (`chapters/ch3/h3/story.js`)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| `ch03-s3-p01` | `assets/art/ch03/ch03-s3-p01.webp` | LAB | DFN | Pip, Mira, The Drain | Hologram stage in the deep-vent sub-bay; Pip holds a steaming mug of hot water gesturing happily as heat wisps drift upward into nothing, while Mira points at a flat, lifeless holographic membrane above the console; The Drain tallies in his open ledger at the right. |
| `ch03-s3-p02` | `assets/art/ch03/ch03-s3-p02.webp` | LAB | DFN | {P}, Mira | Hologram stage; a dramatic glowing holographic cutaway of a folded mitochondrial inner membrane stretches between {P} and Mira — golden protein pumps embedded in the dark teal membrane actively push bright cyan proton spheres to the upper chamber, building a dense glowing reservoir like water behind a dam. |
| `ch03-s3-p03` | `assets/art/ch03/ch03-s3-p03.webp` | LAB | DFN | {P}, Mira | Close-in hologram view with {P} and Mira framed on either side; cyan protons rush down through a spinning golden rotary ATP synthase turbine embedded in the membrane, throwing off warm golden ATP sparks on the far side, while a small red-rimmed breach elsewhere shows what a leak would do. |
| `ch03-s3-p04` | `assets/art/ch03/ch03-s3-p04.webp` | HIST | HIST | Peter Mitchell, Jennifer Moyle | 1960s private laboratory inside Glynn House, Cornwall — tall leaded manor windows showing misty twilight hills, wooden bookshelves, glass pH electrodes and round-bottom flasks on a heavy oak bench as Peter Mitchell (tweed jacket) and Jennifer Moyle (lab coat) adjust a glass electrode rig under a warm brass desk lamp. |
| `ch03-s3-p05` | `assets/art/ch03/ch03-s3-p05.webp` | HIST | HIST | Boyer & Walker era lab | 1990s structural biology laboratory bench (historical-only, no Tidewell cast); a detailed brass-and-glass physical molecular model of the stalk-and-rotor ATP synthase turbine sits on a wooden bench beside X-ray diffraction film plates on a warm light box and a small teal glass bottle. |
| `ch03-s3-p06` | `assets/art/ch03/ch03-s3-p06.webp` | LAB | DFN | {P}, Mira | Deep-vent hologram console; {P} leans forward determinedly with his hand near the console while the holographic proton dam and golden spinning turbines glow brightly and steadily; Mira stands beside him looking sharp and focused, the Organism glowing healthier in its tray. |

#### Shift III.4 · Running on Empty (`chapters/ch3/h4/story.js`)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| `ch03-s4-p01` | `assets/art/ch03/ch03-s4-p01.webp` | LAB | DFN | {P}, Mira, Pip | Chase bay overlooking the deep-vent tank; dim pulsing amber warning reflections in the glass, the Organism's teal glow flickering low in the tank behind them; Pip throws his hands up worriedly while Mira points calmly to a sealed glass yeast flask on the bench whose amber balloon is still inflating. |
| `ch03-s4-p02` | `assets/art/ch03/ch03-s4-p02.webp` | LAB | DFN | {P}, Mira, Pip | Wet-lab bench comparison; two side-by-side glass yeast flasks — left open to air with gentle steady bubbles, right sealed inside an anaerobic glass bell jar with a gas syringe and vigorous foamy bubbling; {P} peers closely at the gas syringe while Mira explains and Pip holds a blank sticky note. |
| `ch03-s4-p03` | `assets/art/ch03/ch03-s4-p03.webp` | LAB | DFN | {P}, Mira | Hologram above the bench comparing two energy pathways: on the left, a short dim amber backup track yielding just two glowing golden ATP coins; on the right, a full mitochondrial powerhouse glowing bright teal and gold yielding a rich shower of thirty golden ATP coins. {P} and Mira examine the stark contrast. |
| `ch03-s4-p04` | `assets/art/ch03/ch03-s4-p04.webp` | HIST | HIST | Louis Pasteur | 1860s Paris laboratory; bearded Louis Pasteur in a dark waistcoat and coat holds a curved swan-neck glass flask of golden bubbling yeast broth up toward tall arched window light, with a brass microscope and rows of apothecary jars on the oak bench. |
| `ch03-s4-p05` | `assets/art/ch03/ch03-s4-p05.webp` | HIST | HIST | Fletcher & Hopkins (1907) | 1907 Cambridge physiology laboratory bench (clinical, non-gory); brass kymograph drum with blank smoked paper, glass respiration chambers, silver-wire electrodes, and reagent flasks arranged beside a warm brass oil lamp and tall leaded window with one small teal glass bottle. |
| `ch03-s4-p06` | `assets/art/ch03/ch03-s4-p06.webp` | LAB | DFN | {P}, Mira, The Drain | Deep-vent sub-bay bench; {P} smiles wryly leaning on the bench beside the bubbling yeast respirometer flasks, Mira gives her rare subtle half-smile holding her blank teal tablet as the Organism glows steady emerald-teal in the tank, while The Drain in the background frowns down at his balanced ledger. |

---

### 11.3 Chapter IV · Catching Light — Key Art, Specimen Drawer & Story Panels (33 slots)

#### Key Art & Specimen Drawer Plates (9 slots — mirror `assets/art/ch03/` exactly)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| `ch04-open` | `assets/art/ch04/ch04-open.webp` | LAB | DAY | {P} | Kelp-forest tank bay at midday; tall sun shafts pour through the arched glass dome into emerald-teal kelp water; on the foreground wet-lab bench sit pondweed in a glass funnel under an inverted tube, fresh leaves, and a chromatography jar; {P} (sand vest, blue hair) holds a translucent green leaf up toward the sunbeam. |
| `ch04-close` | `assets/art/ch04/ch04-close.webp` | LAB | DFN | None (Organism/specimen hero) | Dusk over the kelp-forest tank with warm brass bench lamps; a vivid scientific cutaway of a leaf (microscope-section style) shows palisade cells packed with luminous green-teal stacked chloroplasts, streams of crisp oxygen bubbles rising from submerged pondweed, and fine translucent xylem tubes climbing a stem. Include one tiny, easily missed hidden tardigrade near the lower epidermis of the leaf section. |
| `ch04-s1-thumb` | `assets/art/ch04/ch04-s1-thumb.webp` | LAB | DFN | None | Realistic scientific brightfield/phase-contrast microscope view of a stained plant leaf cross-section: crisp upper epidermis, tall column-like palisade cells packed with emerald-teal chloroplasts, spongy mesophyll with air spaces, and lower epidermis with stomata; warm brass microscope edge glow. |
| `ch04-s2-thumb` | `assets/art/ch04/ch04-s2-thumb.webp` | LAB | DFN | None | Tall glass chromatography jar on a dark slate wet-lab bench lit by warm amber lamp and cool teal tank fill; a crisp vertical filter-paper strip displays distinct separated pigment bands (yellow-orange carotene, yellow xanthophyll, blue-green chlorophyll a, olive-green chlorophyll b) beside a small mortar with crushed green leaves. |
| `ch04-s3-thumb` | `assets/art/ch04/ch04-s3-thumb.webp` | LAB | DFN | None | White porcelain spotting tile on the dark wet-lab bench holding a cleared green leaf half-stained deep blue-black with amber iodine solution where light struck it, while the strip that had been covered by a foil stencil remains pale golden-brown; glass iodine dropper bottle beside it. |
| `ch04-s4-thumb` | `assets/art/ch04/ch04-s4-thumb.webp` | LAB | DFN | None | Glass potometer apparatus mounted on a brass retort stand on the wet-lab bench: a leafy green shoot sealed tightly into a water-filled glass reservoir connected to a horizontal capillary tube containing a tiny bright air bubble, lit by warm amber desk lamp and cool teal dome glow. |
| `ch04-sd1` | `assets/art/ch04/ch04-sd1.webp` | HIST | HIST | Jan Baptist van Helmont | 1640s Flemish stone courtyard/study; Jan Baptist van Helmont in dark 17th-century Dutch doublet and white collar stands beside a large earthenware tub holding a thriving young willow sapling, a heavy wrought-iron hanging balance scale, a ceramic watering pitcher, and a woven basket of dried dark soil in soft window daylight with one small teal glass vessel. |
| `ch04-sd2` | `assets/art/ch04/ch04-sd2.webp` | HIST | HIST | Jan Ingenhousz | 1779 sunlit English country-house conservatory bench; Jan Ingenhousz in 18th-century brown coat and waistcoat leans close to two clear glass bell jars of water containing submerged green aquatic twigs — the jar in a bright sunbeam shimmers with streams of tiny silver-teal oxygen bubbles, while the shaded jar beside it is completely still. |
| `ch04-sd3` | `assets/art/ch04/ch04-sd3.webp` | HIST | HIST | Dixon & Joly (1894) | 1894 Trinity College Dublin laboratory bench; Henry Dixon and John Joly in late-Victorian wool jackets examine a tall vertical glass tube sealed to a fresh leafy branch with a mercury manometer column rising from a glass dish below, brass clamps and tall arched daylight windows, one small teal reagent bottle. |

#### Chapter IV Story Panels (24 slots — 6 per Shift, wired when Ch IV is built)
- **Shift IV.1 · Where Does the Tree Come From? (`ch04-s1-p01`..`p06`):**
  - `ch04-s1-p01` [LAB, DAY]: {P} and Mira inspect empty food-store canisters beside the kelp-forest tank as bright midday sun shafts pour through the glass roof; the Organism floats dimly in the tank.
  - `ch04-s1-p02` [LAB, DAY]: Pip proudly sets a heavy terracotta pot of dark garden soil on the wet-lab bench, gesturing as if he solved the crisis; Mira raises a sceptical eyebrow while {P} looks puzzled.
  - `ch04-s1-p03` [LAB, DFN]: {P} and Mira peer into a binocular lab microscope beside a freshly sliced leaf on a glass slide; a glowing teal hologram beside the eyepiece reveals layered leaf anatomy with chloroplasts packed near the upper lit surface.
  - `ch04-s1-p04` [HIST, HIST]: Jan Baptist van Helmont's 1648 willow experiment — a thriving willow tree in a large clay pot beside a brass balance weighing a tiny mound of dry soil, soft Dutch-master window light.
  - `ch04-s1-p05` [HIST, HIST]: 1860s Würzburg laboratory; Julius Sachs in dark frock coat examines a glass slide under a brass microscope beside iodine-stained leaf pieces on a white porcelain dish showing dark starch footprints.
  - `ch04-s1-p06` [LAB, DAY]: {P} holds a broad green leaf up into a sunbeam in the kelp bay grinning as Mira stands beside him with her blank teal tablet, faint glowing carbon-dioxide motes drifting in the sunlight around the leaf.
- **Shift IV.2 · Splitting Water (`ch04-s2-p01`..`p06`):**
  - `ch04-s2-p01` [LAB, DFN]: Night watch at the kelp-forest tank; the underwater pondweed stands dark and bubble-free while the Organism's glow dims; Pip points confidently at a CO₂ cylinder while Mira folds her arms.
  - `ch04-s2-p02` [LAB, DFN]: Wet-lab bench; {P} and Mira watch tiny punched green leaf disks rising through clear bicarbonate water in glass beakers lit by separate red, blue, and green glass light filters — disks float high under red and blue, sunk under green.
  - `ch04-s2-p03` [LAB, DFN]: Glowing holographic cutaway of a chloroplast thylakoid membrane between {P} and Mira: beams of red and blue light strike green chlorophyll rings, splitting pale-teal water molecules to release bright rising oxygen bubbles and glowing energy carriers, while green rays bounce off.
  - `ch04-s2-p04` [HIST, HIST]: 1882 Utrecht laboratory; Theodor Engelmann peers through a brass microscope rigged with a glass prism casting a rainbow spectrum across a glowing green filament of *Spirogyra* algae on the stage.
  - `ch04-s2-p05` [HIST, HIST]: 1941 Berkeley chemistry bench (Ruben and Kamen); glass vacuum manifold, round-bottom flasks of heavy-isotope water, and a brass mass-spectrometer tube under a warm shaded lamp and cool window light.
  - `ch04-s2-p06` [LAB, DFN]: {P} holds up a developed chromatography paper strip with bright green and yellow pigment bands beside the glowing kelp tank as bubbles rise from lit pondweed; Mira nods approvingly.
- **Shift IV.3 · Building Sugar (`ch04-s3-p01`..`p06`):**
  - `ch04-s3-p01` [LAB, DFN]: Kelp-tank wet-lab bench; oxygen bubbles stream from pondweed, yet the Organism's nutrient tray sits empty; Pip points at a potted plant sitting in a dark cabinet insisting it must be full of sugar while Mira looks deadpan.
  - `ch04-s3-p02` [LAB, DFN]: {P} carefully lifts a foil stencil off a boiled, ethanol-cleared leaf on a white tile while Mira adds amber iodine drops with a glass pipette — the lit region turns deep blue-black while the covered strip stays pale brown, Pip watching sheepishly.
  - `ch04-s3-p03` [LAB, DFN]: Hologram above the bench showing golden ATP and carrier sparks flowing from sunlit green thylakoid stacks into the calm stroma where carbon-dioxide beads assemble into glowing golden sugar rings; {P} and Mira study the two-stage handoff.
  - `ch04-s3-p04` [HIST, HIST]: 1937 Cambridge biochemistry bench; Robert Hill examines a glass flask of vivid green isolated chloroplast suspension glowing in a shaft of daylight beside an amber iron-salt reagent bottle and gas-collection tube.
  - `ch04-s3-p05` [HIST, HIST]: Late-1940s Berkeley lab (Calvin and Benson); a flat glass "lollipop" vessel glowing green with sunlit *Chlorella* algae suspended above a boiling alcohol beaker, beside a large hanging sheet of paper chromatography showing faint blurred dark spots (no text).
  - `ch04-s3-p06` [LAB, DFN]: {P} grins holding the dramatically patterned blue-black-and-amber iodine-stained leaf on its porcelain tile as Mira makes a note on her blank teal tablet and the Organism glows warmer in the tank.
- **Shift IV.4 · The Plant's Plumbing (`ch04-s4-p01`..`p06`):**
  - `ch04-s4-p01` [LAB, DAY]: Warm sunlit afternoon in the kelp-and-shore deck; tall saplings droop at their upper crowns; Pip crouches by the roots gesturing like a pumping heart while Mira looks up at the wilting top leaves.
  - `ch04-s4-p02` [LAB, DFN]: Wet-lab bench; {P} watches a tiny air bubble race along the glass capillary tube of a potometer with a cut leafy shoot as a brass desk fan blows gently across the leaves; Pip scratches his head seeing a rootless shoot still pulling water.
  - `ch04-s4-p03` [LAB, DFN]: Luminous holographic cutaway of a tall plant stem and leaf between {P} and Mira: a continuous shimmering chain of pale-teal water beads climbs narrow vertical xylem tubes under tension as mist evaporates out of paired bean-shaped green guard cells (stomata) at the leaf underside.
  - `ch04-s4-p04` [HIST, HIST]: 1880 Down House study window; elderly bearded Charles Darwin and his son Francis Darwin examine tiny oat seedlings in small clay pots bending toward a sunlit leaded window, with one seedling tip capped in a tiny silver foil hood standing straight upright.
  - `ch04-s4-p05` [HIST, HIST]: 1928 Utrecht laboratory bench (Frits Went); small glass petri dishes holding translucent agar blocks beside tiny cut oat coleoptile shoots curving gently in soft amber darkroom-safe lamplight, brass tweezers and one teal glass bottle.
  - `ch04-s4-p06` [LAB, DFN]: Dusk over the kelp-forest tank; the tall saplings stand upright and lush again; {P} smiles sipping water through a tall clear glass straw beside the potometer while Mira gives a subtle half-smile holding her blank teal tablet.

---

### 11.4 Chapter V · The Code and the Copy — Key Art, Specimen Drawer & Story Panels (33 slots)

#### Key Art & Specimen Drawer Plates (9 slots)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| `ch05-open` | `assets/art/ch05/ch05-open.webp` | LAB | DFN | Mira | Darkened molecular biology bay lit by bioluminescent teal and warm amber practicals; brass bench centrifuge, chilled glass tube of clear ethanol with white threadlike DNA rising from mashed red strawberries, and a glowing darkroom light box showing a crisp dark X-shaped diffraction pattern (no text); Mira studies the pattern intently. |
| `ch05-close` | `assets/art/ch05/ch05-close.webp` | LAB | DAY | None | Molecular lab at cool-gold dawn through the biodome glass; a luminous bioluminescent teal-and-coral double-helix hologram gently unzips into two strands, each assembling a matching partner strand, beside a detailed brass-and-glass ribosome model on the bench. |
| `ch05-s1-thumb` | `assets/art/ch05/ch05-s1-thumb.webp` | LAB | DFN | None | Close-up on the wet-lab bench: a slender glass stirring rod lifting a delicate spool of pearly-white fibrous DNA strands right out of the boundary between dark red strawberry extract and chilled clear ethanol in a tall glass cylinder. |
| `ch05-s2-thumb` | `assets/art/ch05/ch05-s2-thumb.webp` | LAB | DFN | None | Painted recreation of a glowing X-ray diffraction plate resting on a warm-rimmed darkroom light box on the wet-lab bench: a crisp, unmistakable dark X-shaped cross of concentric fuzzy dashes on luminous misty grey-teal film, completely free of text or numbers. |
| `ch05-s3-thumb` | `assets/art/ch05/ch05-s3-thumb.webp` | LAB | DFN | None | Detailed non-cartoonish physical molecular model of a two-part ribosome resting on the dark wet-lab bench, a glowing coral ribbon threading through its cleft while a folded teal protein chain emerges from the top, lit by warm amber lamp and cool teal tank glow. |
| `ch05-s4-thumb` | `assets/art/ch05/ch05-s4-thumb.webp` | LAB | DFN | None | Two glass agar petri dishes side by side on the dark bench under cool-teal and warm-amber light: the left plate holds pale cream bacterial colonies (switch off), while the right plate glows with vivid turquoise-blue colonies (reporter gene switched on). |
| `ch05-sd1` | `assets/art/ch05/ch05-sd1.webp` | HIST | HIST | Hershey & Chase (1952) | 1952 Cold Spring Harbor bench; Alfred Hershey and Martha Chase in crisp mid-century lab coats operate a gleaming chrome-and-glass kitchen Waring blender beside glass centrifuge tubes and wooden test-tube racks in warm window daylight with one small teal glass bottle. |
| `ch05-sd2` | `assets/art/ch05/ch05-sd2.webp` | HIST | HIST | Rosalind Franklin (1952) | 1952 King's College London basement lab; Rosalind Franklin in a tailored dark skirt and crisp white lab coat adjusts a brass-and-steel microfocus X-ray diffraction camera on a heavy wooden bench under a warm shaded lamp and cool basement window light, diffraction plate holder nearby (no text). |
| `ch05-sd3` | `assets/art/ch05/ch05-sd3.webp` | HIST | HIST | Nirenberg & Matthaei (1961) | 1961 Bethesda NIH laboratory bench; Marshall Nirenberg and Heinrich Matthaei in white lab coats pipette drops into a long row of twenty numbered-free glass test tubes in a wooden rack beside a brass water bath and glass flasks, warm practical lamp and cool window fill. |

#### Chapter V Story Panels (24 slots — 6 per Shift, wired when Ch V is built)

*Added 2026-12-29 (America/New_York), before any Chapter V story panel was painted. Derived from the Master Script's Chapter V beats (V · The Code and the Copy), the refs/ character guide and shipped canon. Same six-panel structure as Chapters III–IV: p01 Crisis hook · p02 Pip's wrong assumption + bench demo · p03 Hologram mechanism · p04–p05 Discovery Story panels (historical-only) · p06 Name & payoff. Where a Shift lists three or four Discovery Stories, the two story panels take the ones not already shown on that chapter's Specimen Drawer plate, following the Chapter IV precedent (IV.2 and IV.4 gave their Specimen Drawer subject no story panel): V.1 uses Griffith and Avery–MacLeod–McCarty (Hershey–Chase is `ch05-sd1`); V.2 uses Watson & Crick and Meselson & Stahl (Franklin & Gosling are `ch05-sd2`; Chargaff's ratios are carried by the base-pair colours in p03); V.3 uses Beadle & Tatum and Crick & Brenner (Nirenberg & Matthaei are `ch05-sd3`); V.4 uses both of its stories, Jacob & Monod and McClintock. Setting for every LAB panel: the Tidewell molecular biology bay of `ch05-open.webp` at night watch (tall brass-banded cylindrical tank with teal reef water, arched dome windows, dark stone benches, brass bench centrifuge, warm brass bench lamps). The Organism is shown as in Chapters III–IV: a softly glowing translucent amber-gold sphere with tiny teal membrane beads, here held in a shallow glass culture tray on the bench. Colour code (Art Plan §2.2): nucleic acids coral, proteins teal. Mira never smiles in these panels (her one half-smile per chapter is kept for the chapter close). Historical panels are historical-only: no Tidewell, no modern cast, no {P} references. Every panel: 4:3, 1152×864 WebP, zero crop, zero text, letters, numbers, labels or logos.*

##### Shift V.1 · What Carries the Recipe? (`chapters/ch5/j1/story.js`)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| `ch05-s1-p01` | `assets/art/ch05/ch05-s1-p01.webp` | LAB | DFN | {P}, Mira | Molecular biology bay at night watch. On the bench a shallow glass culture tray holds the Organism, a glowing amber-gold sphere, caught mid-division, beside its daughter cells from earlier divisions: the daughters are visibly wrong, mismatched in size and shape, some lopsided, some pale and dim, some with patchy teal beads. {P} (sand vest, blue hair) leans in, troubled; Mira (olive jacket, dark bun) studies the tray with narrowed eyes. |
| `ch05-s1-p02` | `assets/art/ch05/ch05-s1-p02.webp` | LAB | DFN | Pip, {P}, Mira | Wet-lab bench. Pip (messy sandy-brown hair, oversized cream lab coat over teal waders, blank sticky notes on sleeves) confidently holds up a small glass dish of pale protein powder, insisting proteins must carry the instructions. In front of him the strawberry DNA extraction: a zip bag of mashed strawberries, a filter funnel over a beaker, and a tall glass cylinder of dark red extract under a clear layer of ice-cold ethanol, with a glass rod lifting a spool of pearly-white stringy DNA from the boundary. {P} looks from the protein dish to the DNA spool; Mira raises a sceptical eyebrow. |
| `ch05-s1-p03` | `assets/art/ch05/ch05-s1-p03.webp` | LAB | DFN | {P}, Mira | Hologram above the bench showing the remove-one-candidate test as three side-by-side lanes. Each lane holds a small dish of extract beside a cluster of round harmless bacteria: in the first lane the teal protein molecules in the extract are broken into fragments and the bacteria glow with a new thick capsule; in the second lane the coral RNA strands are broken and the bacteria again gain the capsule; in the third lane the coral DNA strands are broken and the bacteria stay plain, with no capsule. {P} points at the third lane; Mira watches the comparison. No letters or symbols. |
| `ch05-s1-p04` | `assets/art/ch05/ch05-s1-p04.webp` | HIST | HIST | Frederick Griffith | 1928 London pathology laboratory bench in warm window daylight. Frederick Griffith, a middle-aged British pathologist in a white lab coat, examines round glass petri dishes of bacterial colonies: smooth glistening colonies and rough dull colonies, beside a small heated water bath holding a flask of heat-killed culture, glass flasks and one small teal bottle. Calm and clinical; no animals in view. |
| `ch05-s1-p05` | `assets/art/ch05/ch05-s1-p05.webp` | HIST | HIST | Avery, MacLeod, McCarty | 1944 Rockefeller Institute laboratory, New York. Oswald Avery (elderly, slender, white-haired, in a white lab coat), Colin MacLeod and Maclyn McCarty (both middle-aged, in white coats) work at a bench over rows of glass test tubes of bacterial extract, small dropper bottles of purified enzymes, a bench centrifuge and glass petri dishes, warm window daylight with one small teal reagent bottle. |
| `ch05-s1-p06` | `assets/art/ch05/ch05-s1-p06.webp` | LAB | DFN | {P}, Mira | Molecular biology bay bench. {P} holds up the glass rod wound with the pearly-white DNA spool from the strawberry extraction, sure of the answer; Mira stands beside him with her blank glowing teal tablet, attentive. At the back of the bench a chrome-and-glass kitchen blender stands quietly, an echo of the blender experiment. In the culture tray the Organism's newest daughter cells now match it evenly in size and glow. |

##### Shift V.2 · Photo 51 and the Copy (`chapters/ch5/j2/story.js`)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| `ch05-s2-p01` | `assets/art/ch05/ch05-s2-p01.webp` | LAB | DFN | {P}, Mira | Night watch in the molecular biology bay. A luminous coral DNA double-helix hologram floats above the bench, and around the culture tray the Organism's daughter cells are copies with visible errors: uneven shapes and patchy glow, though less scrambled than in V.1. {P} frowns at the flawed copies; Mira studies the helix, arms folded. |
| `ch05-s2-p02` | `assets/art/ch05/ch05-s2-p02.webp` | LAB | DFN | Pip, {P}, Mira | Wet-lab bench. Pip proudly sets a brand-new small physical double-helix model on the bench right beside an older, untouched helix model, acting out his idea that copying means building a new molecule from scratch next to the old one. In front of them a rack of clear centrifuge tubes holding pale density gradients, each with one thin horizontal band of DNA: the bands sit at a middle height, not as a fully new light band beside an unchanged heavy one. {P} points at the middle band; Mira looks unconvinced by Pip. |
| `ch05-s2-p03` | `assets/art/ch05/ch05-s2-p03.webp` | LAB | DFN | {P}, Mira | Hologram stage above the bench: a luminous upright coral DNA double helix stands in the centre, unzipped from the top into a Y shape, the two separated strands peeling apart. Along each separated strand a new partner strand is being built from free nucleotide pieces, and the base pairs show as matching coloured bead pairs of only two kinds (one colour pair and another colour pair), so each strand is visibly the template for the other. Each finished arm is a double helix made of one older, deeper-toned strand and one newer, brighter strand. {P} and Mira stand on either side, following the unzipping. |
| `ch05-s2-p04` | `assets/art/ch05/ch05-s2-p04.webp` | HIST | HIST | Watson, Crick | 1953 Cavendish Laboratory, Cambridge. Young James Watson and Francis Crick in shirts and ties stand beside their tall laboratory model of the DNA double helix built from metal plates, rods and retort-stand clamps on a wooden bench, adjusting a base plate; a few loose metal plates and a brass lamp nearby, window daylight, one small teal glass bottle. No photographs or papers with marks. |
| `ch05-s2-p05` | `assets/art/ch05/ch05-s2-p05.webp` | HIST | HIST | Meselson, Stahl | 1958 Caltech laboratory. Matthew Meselson and Franklin Stahl, two young scientists in white lab coats, examine a row of slender transparent ultracentrifuge cells held up before a viewing lamp; each cell shows one or two thin horizontal bands in a clear density gradient, beside the large analytical ultracentrifuge and flasks of bacterial culture, warm lamp and cool window fill, one small teal bottle. |
| `ch05-s2-p06` | `assets/art/ch05/ch05-s2-p06.webp` | LAB | DFN | {P}, Mira | Molecular biology bay bench. Between {P} and Mira floats the coral hologram of the helix unzipped into two strands, each rebuilt with its new partner strand; on the bench the rack of density-gradient tubes with their middle bands. {P} gestures along the two strands as he explains; Mira nods, holding her blank teal tablet. The daughter cells in the culture tray now match the Organism cleanly. |

##### Shift V.3 · Reading the Recipe (`chapters/ch5/j3/story.js`)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| `ch05-s3-p01` | `assets/art/ch05/ch05-s3-p01.webp` | LAB | DFN | {P}, Mira | Night watch in the molecular biology bay. The Organism in its culture tray glows intact and healthy, its recipe safe, but on the bench beside it a detailed physical ribosome model (two rounded subunits) sits idle and dark, and the tray holds no new protein glow. {P} looks puzzled at the idle model; Mira studies it, chin on hand. |
| `ch05-s3-p02` | `assets/art/ch05/ch05-s3-p02.webp` | LAB | DFN | Pip, {P}, Mira | Wet-lab bench. Pip confidently lines up four smooth coloured glass beads (four distinct colours, no markings) beside a shallow tray holding twenty small amino-acid beads of many different shapes and shades, trying to pair one letter bead with one amino acid and plainly running short. {P} counts along the tray; Mira watches deadpan. No letters, numbers or symbols on anything. |
| `ch05-s3-p03` | `assets/art/ch05/ch05-s3-p03.webp` | LAB | DFN | {P}, Mira | Hologram above the bench: on the left a coral DNA double helix opens along a short stretch while a single coral messenger-RNA ribbon is built along one strand and peels away; the ribbon threads through the cleft of a ribosome (two rounded subunits) in the centre, where small clover-shaped transfer-RNA carriers arrive carrying single amino-acid beads; on the right a growing chain of teal amino-acid beads folds into a protein. The ribbon's beads are read in groups of three. {P} and Mira stand on either side of the hologram. |
| `ch05-s3-p04` | `assets/art/ch05/ch05-s3-p04.webp` | HIST | HIST | Beadle, Tatum | 1941 Stanford laboratory. George Beadle and Edward Tatum in white lab coats examine rows of glass culture tubes of orange-pink bread mould *Neurospora*, some tubes with lush growth and some with thin, stunted growth, beside a period X-ray tube apparatus on a stand, warm lamp and window daylight, one small teal bottle. |
| `ch05-s3-p05` | `assets/art/ch05/ch05-s3-p05.webp` | HIST | HIST | Crick, Brenner | 1961 Cambridge molecular biology laboratory. Francis Crick and Sydney Brenner in shirts and lab coats lean over round glass petri dishes showing cloudy bacterial lawns dotted with clear round plaques made by a virus, comparing dishes, with glass flasks and a warm desk lamp, one small teal bottle. |
| `ch05-s3-p06` | `assets/art/ch05/ch05-s3-p06.webp` | LAB | DFN | {P}, Mira | Molecular biology bay bench. The physical ribosome model is now lit and working, a coral messenger ribbon threaded through it and a folded teal protein chain resting beside it; {P} holds a short strip of plain coloured beads grouped in threes, pleased; Mira stands beside him with her blank teal tablet. The Organism glows steadily in its tray. |

##### Shift V.4 · Switches and Typos (`chapters/ch5/j4/story.js`)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| `ch05-s4-p01` | `assets/art/ch05/ch05-s4-p01.webp` | LAB | DFN | {P}, Mira, The Drain | Night watch in the molecular biology bay. The culture tray holds the Organism and several daughter cells that all blaze with the same wasteful over-bright glow, none specialised, while faint warm wisps of wasted energy drift off the tray. {P} and Mira look at the glaring daughters; at the edge of the lamplight The Drain (tall, gaunt, pale-grey, long dark charcoal coat, slicked-back dark hair, heat-shimmer wisps, dark leather ledger) tallies the waste. |
| `ch05-s4-p02` | `assets/art/ch05/ch05-s4-p02.webp` | LAB | DFN | Pip, {P}, Mira | Wet-lab bench. Pip holds up two small glass sample dishes of clearly different cells and insists different cells must carry different recipes. Between the dishes stand two tall glass cylinders, each with an identical spool of pearly-white DNA lifted on a glass rod, showing the recipes are the same. {P} compares the two spools; Mira raises a sceptical eyebrow at Pip. |
| `ch05-s4-p03` | `assets/art/ch05/ch05-s4-p03.webp` | LAB | DFN | {P}, Mira | Hologram above the bench showing a bacterial gene switch as a split view of the same coral DNA strand. Left half: a teal repressor protein sits clamped on the DNA just ahead of a row of genes that stay dark and idle. Right half: small sugar beads bind the repressor, which has lifted off the DNA, and the genes glow bright turquoise as they are read. {P} and Mira compare the two halves. No letters. |
| `ch05-s4-p04` | `assets/art/ch05/ch05-s4-p04.webp` | HIST | HIST | Jacob, Monod | 1961 Pasteur Institute, Paris. François Jacob and Jacques Monod in white lab coats at a bench of glass flasks of bacterial culture in a gently shaking water bath and round petri dishes, one dish of pale cream colonies and one of colonies tinted blue, warm lamp and tall window daylight, one small teal bottle. |
| `ch05-s4-p05` | `assets/art/ch05/ch05-s4-p05.webp` | HIST | HIST | Barbara McClintock | Late-1940s Cold Spring Harbor laboratory bench by a sunny window. Barbara McClintock, a small middle-aged woman with short dark hair, in a practical shirt, examines several ears of maize whose kernels are speckled and streaked with purple and cream patches, beside a brass dissecting magnifier, a field notebook of pressed leaves with no writing, and one small teal bottle. |
| `ch05-s4-p06` | `assets/art/ch05/ch05-s4-p06.webp` | LAB | DFN | {P}, Mira | Molecular biology bay bench. Two round glass petri dishes side by side: pale cream colonies on the left, vivid turquoise glowing colonies on the right. {P} gestures between them like a coach calling a line change; Mira stands beside him with her blank teal tablet, attentive and unsmiling. In the culture tray the Organism's daughter cells now glow calmly and differently from one another, each doing its own job. |


### 11.5 Chapter VI · Splitting and Shuffling — Key Art, Specimen Drawer & Story Panels (26 slots)

*Added 2026-12-29 (America/New_York), before any Chapter VI art was painted. Derived from the Master Script's Chapter VI beats (VI · Splitting and Shuffling), Art Plan §5.6, the refs/ character guide and shipped canon.*

**Slot count note.** Chapter VI has **three** Shifts in the Master Script (VI.1 *One Becomes Two*, VI.2 *Checkpoints*, VI.3 *Shuffle the Deck*), not four. Its full set is therefore **26 slots**: opening + closing key art (2), Shift thumbnails (3), Specimen Drawer plates (3) and story panels (18 = 6 per Shift). The "4 thumbs / 24 panels" count used for Chapters III–V does not apply here.

**Chapter VI conventions.**
- Setting for every LAB panel: the Tidewell **microscopy room** of the Chapter VI opening (dark stone benches, brass compound microscopes with camera heads, a wall-mounted monitor, trays of onion root tips in stain, slides and coverslips, warm brass bench lamps, arched dome windows), at night watch unless stated. Style and lighting follow §11.1: DFN for night scenes, DAY for the dawn/day close, HIST for historical panels.
- The Organism keeps its canon look: a softly glowing translucent amber-gold sphere with tiny teal membrane beads, held in a shallow glass culture tray on the bench.
- Chromosome colour code: chromosomes are shown in deep violet-magenta stain (as in stained root-tip squashes), with sister chromatids identical in colour; in meiosis panels the two homologues of a pair are violet and coral so pairing and crossing over read clearly. No letters or numbers on any chromosome, slide or screen.
- Cast: {P} (blue hair, sand vest), Mira (dark bun, olive jacket; never smiles in story panels), Pip (messy sandy-brown hair, oversized cream lab coat over teal waders, blank sticky notes), The Drain only where the script puts him (he does not appear in Chapter VI story beats, so he is not painted here).
- Six-panel structure per Shift, as in Chapters III–V: p01 Crisis hook · p02 Pip's wrong assumption + bench demo · p03 Hologram mechanism · p04–p05 Discovery Story panels (historical-only) · p06 Name & payoff.
- Discovery Stories: each Chapter VI Shift lists exactly two Discovery Stories, so p04 and p05 take both. The Specimen Drawer plates (§5.6) show the same scientists' benches as records; this is allowed because no Shift has more stories than panels.
- Historical panels are historical-only: no Tidewell, no modern cast, no {P} references; correct sex, era and setting; papers blank or illegible faint scribble only.
- Hidden tardigrade (Chapter VI, one): tiny and easy to miss on the edge of a root-tip slide in `ch06-open`.
- Every slot: 4:3, 1152×864 WebP, zero crop, zero text, letters, numbers, labels or logos.

#### Key Art & Specimen Drawer Plates (8 slots)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| `ch06-open` | `assets/art/ch06/ch06-open.webp` | LAB | DFN | Mira | Night watch in the Tidewell microscopy room. On the bench: a dish of pale onion root tips in purple stain, a scalpel, glass slides and coverslips, and a brass compound microscope with a camera head. The wall monitor shows a stained root-tip squash: rows of rectangular plant cells, most with a round nucleus, a few mid-division with dark violet chromosome threads lined up or pulled apart. Mira studies the monitor. One tiny, easy-to-miss translucent tardigrade sits on the edge of a root-tip slide in the foreground. |
| `ch06-close` | `assets/art/ch06/ch06-close.webp` | LAB | DAY | Pip | End of day, cool-gold light through the biodome glass. Two monitors side by side: the left shows mitosis ending in two identical round daughter cells; the right shows meiosis ending in four smaller cells that differ from one another in chromosome colour pattern. On the bench below, glass slides with blank sticky notes, one sticky note stuck on upside down. Pip stands beside them, pleased, blank sticky notes on his sleeves. |
| `ch06-s1-thumb` | `assets/art/ch06/ch06-s1-thumb.webp` | LAB | DFN | None | Close-up on the bench: a stained onion root-tip squash on a glass slide under a coverslip, beside the microscope objective; the slide shows rows of cells, several with clearly visible violet chromosomes at different mitosis stages (condensed, lined up at the middle, pulled to opposite ends). |
| `ch06-s2-thumb` | `assets/art/ch06/ch06-s2-thumb.webp` | LAB | DFN | None | Two stained tissue slides side by side on the bench under cool-teal and warm-amber light: left, normal tissue with orderly cells and only an occasional dividing cell; right, rapidly dividing tissue with many cells caught mid-division, crowded but calm and clinical, non-gory. |
| `ch06-s3-thumb` | `assets/art/ch06/ch06-s3-thumb.webp` | LAB | DFN | None | A prepared meiosis slide (lily anther section) on the microscope stage: cells showing paired homologous chromosomes, violet and coral partners lying side by side and crossing, lit by the microscope lamp and warm bench light. |
| `ch06-sd1` | `assets/art/ch06/ch06-sd1.webp` | HIST | HIST | Walther Flemming (1882) | 1882 Kiel anatomy laboratory. Walther Flemming, a bearded German anatomist in his late thirties, in a dark suit and waistcoat, studies a glass slide at a brass microscope; on the bench a small glass tank holds salamander larvae, with fine glass dishes of aniline dye, prepared slides of thin larval fin and gill tissue, and one small teal bottle, warm window daylight. |
| `ch06-sd2` | `assets/art/ch06/ch06-sd2.webp` | HIST | HIST | Theodor Boveri (c. 1902) | Early-1900s Würzburg zoology laboratory. Theodor Boveri, a dark-haired, moustached German zoologist in his early forties, in a dark suit, examines glass dishes of sea-urchin eggs and early embryos under a brass microscope, with a jar of spiny sea urchins, watch glasses and one small teal bottle, warm window daylight. |
| `ch06-sd3` | `assets/art/ch06/ch06-sd3.webp` | HIST | HIST | Édouard van Beneden (1883) | 1883 Liège zoology laboratory. Édouard van Beneden, a bearded Belgian zoologist in his late thirties, in a dark suit, studies slides of roundworm (*Ascaris*) eggs at a brass microscope, with glass dishes of prepared eggs, fine needles, a notebook of blank pages and one small teal bottle, warm window daylight. |

#### Chapter VI Story Panels (18 slots — 6 per Shift, wired when Ch VI is built)

##### Shift VI.1 · One Becomes Two (`chapters/ch6/k1/story.js`)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| `ch06-s1-p01` | `assets/art/ch06/ch06-s1-p01.webp` | LAB | DFN | {P}, Mira | Microscopy room at night watch. The culture tray holds the Organism with a small torn, dim patch on its membrane, waiting for repair, and no new daughter cells beside it; next to the tray a root-tip slide under the microscope shows cells that are not dividing. {P} looks worried at the stalled tray; Mira studies it, arms folded. |
| `ch06-s1-p02` | `assets/art/ch06/ch06-s1-p02.webp` | LAB | DFN | Pip, {P}, Mira | Bench demo. Pip confidently mimes splitting something in half with his hands, insisting each half gets roughly half the stuff. On the bench a shallow dish shows the result of that idea: two uneven half-cells, each holding only a few violet chromosomes and both dim and failing, beside a healthy cell holding a full set. {P} frowns at the failing halves; Mira raises a sceptical eyebrow at Pip. |
| `ch06-s1-p03` | `assets/art/ch06/ch06-s1-p03.webp` | LAB | DFN | {P}, Mira | Hologram above the bench showing mitosis as a left-to-right sequence of one cell: DNA copied and chromosomes condensed as X-shaped pairs of identical sister chromatids; chromosomes lined up in the middle; sister chromatids pulled apart to opposite ends; two nuclei forming; the cell pinching into two identical daughters, each with a full matching set. {P} and Mira stand on either side of the hologram. |
| `ch06-s1-p04` | `assets/art/ch06/ch06-s1-p04.webp` | HIST | HIST | Walther Flemming | 1882 Kiel. Walther Flemming, bearded, late thirties, in shirtsleeves and waistcoat, bends over a brass microscope examining thin stained tissue from salamander larvae; beside him small dishes of violet aniline dye, glass slides, a tank with salamander larvae, and open pages of hand-drawn dividing cells showing thread-like chromosomes (drawings only, no writing), warm lamp light, one small teal bottle. |
| `ch06-s1-p05` | `assets/art/ch06/ch06-s1-p05.webp` | HIST | HIST | Rudolf Virchow | 1855 Berlin pathology institute. Rudolf Virchow, a clean-shaven German physician in his early thirties with dark hair, in a dark frock coat, at a brass microscope with glass slides of tissue showing cells dividing into two, specimen jars and a warm window, one small teal bottle. Calm, scholarly. |
| `ch06-s1-p06` | `assets/art/ch06/ch06-s1-p06.webp` | LAB | DFN | {P}, Mira | Microscopy room bench. The culture tray now holds the repaired Organism beside two identical daughter cells matching it exactly in size and glow. {P} holds up a root-tip slide toward the monitor, which shows two daughter cells with matching full sets of violet chromosomes, pleased, like a captain after an exact line change; Mira stands beside him with her blank teal tablet, attentive. |

##### Shift VI.2 · Checkpoints (`chapters/ch6/k2/story.js`)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| `ch06-s2-p01` | `assets/art/ch06/ch06-s2-p01.webp` | LAB | DFN | {P}, Mira | Microscopy room at night watch. The culture tray holds the Organism and its daughters; several daughters are visibly damaged (torn membrane patches, uneven glow) yet are caught mid-division, splitting anyway. The monitor shows a tissue view with damaged cells dividing. {P} looks alarmed; Mira narrows her eyes at the tray. |
| `ch06-s2-p02` | `assets/art/ch06/ch06-s2-p02.webp` | LAB | DFN | Pip, {P}, Mira | Bench demo. Pip, eager, gestures "faster, faster", insisting cells should divide whenever they can. On the bench two stained tissue slides: normal tissue with orderly cells paused between divisions, and runaway tissue crowded with many dividing cells, calm and clinical. {P} compares the two slides; Mira raises a sceptical eyebrow at Pip. |
| `ch06-s2-p03` | `assets/art/ch06/ch06-s2-p03.webp` | LAB | DFN | {P}, Mira | Hologram above the bench: the cell cycle as a glowing teal ring with three checkpoint gates. At the first gate a small cell is checked for size; at the second the copied DNA is checked; at the third the chromosomes lined up in the middle are checked for attachment to spindle threads. A damaged cell is shown paused at a gate for repair, and beside it a badly damaged cell quietly breaks into neat small membrane-bound fragments (orderly self-destruction). {P} and Mira study the gates. |
| `ch06-s2-p04` | `assets/art/ch06/ch06-s2-p04.webp` | HIST | HIST | Theodor Boveri | c. 1902–1914 Würzburg. Theodor Boveri, moustached, in a dark suit, compares glass dishes of sea-urchin eggs under a brass microscope: normal embryos developing evenly and abnormal embryos developing unevenly, with a jar of sea urchins and one small teal bottle, warm window daylight. |
| `ch06-s2-p05` | `assets/art/ch06/ch06-s2-p05.webp` | HIST | HIST | Hartwell, Nurse, Hunt | Late 1970s–1980s cell-cycle research. Three scientists shown as a triptych-like single scene in one laboratory: Leland Hartwell (American, dark hair, glasses) and Paul Nurse (British, dark hair, beard) examining petri dishes and flasks of budding yeast, and Tim Hunt (British, wavy hair, beard) with glass dishes of sea-urchin eggs; warm practical lamps, one small teal bottle. All three men, period clothing of the era, no text. |
| `ch06-s2-p06` | `assets/art/ch06/ch06-s2-p06.webp` | LAB | DFN | {P}, Mira | Microscopy room bench. The tray's daughters are now healthy and even, and the damaged ones have stopped dividing. {P} taps a steady rhythm on the bench edge like a drummer checking the count before the next bar, satisfied; Mira stands beside him with her blank teal tablet. The monitor shows orderly tissue with only a few cells dividing. |

##### Shift VI.3 · Shuffle the Deck (`chapters/ch6/k3/story.js`)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| `ch06-s3-p01` | `assets/art/ch06/ch06-s3-p01.webp` | LAB | DFN | {P}, Mira | Microscopy room at night watch. The culture tray holds a row of daughter cells that are all exact copies, identical in size, colour and glow; the tank water behind them has turned murkier and cooler, hinting that conditions are changing, and the identical daughters look equally dull. {P} looks concerned; Mira studies the identical row. |
| `ch06-s3-p02` | `assets/art/ch06/ch06-s3-p02.webp` | LAB | DFN | Pip, {P}, Mira | Bench demo. Pip confidently holds two glass slides and insists sex cells divide like any other cell and then join up. On the bench a hologram strip shows the consequence: each generation's cells carry twice as many violet chromosomes as the one before, a rising pile. {P} counts the growing sets, doubtful; Mira raises a sceptical eyebrow at Pip. |
| `ch06-s3-p03` | `assets/art/ch06/ch06-s3-p03.webp` | LAB | DFN | {P}, Mira | Hologram above the bench showing meiosis left to right: homologous chromosomes (violet and coral partners) pair up and swap short pieces (crossing over, visible colour swaps); pairs line up in the middle in mixed orientations; first division separates homologues; second division separates sister chromatids; four smaller cells result, each with half the chromosomes and a different mix of violet and coral. {P} and Mira stand on either side. |
| `ch06-s3-p04` | `assets/art/ch06/ch06-s3-p04.webp` | HIST | HIST | August Weismann | 1880s Freiburg zoology institute. August Weismann, a German zoologist in his fifties with a full beard and spectacles, in a dark suit, at his desk reasoning over glass dishes of small aquatic organisms and eggs, a brass microscope beside him, warm lamp and window light, one small teal bottle; papers blank. |
| `ch06-s3-p05` | `assets/art/ch06/ch06-s3-p05.webp` | HIST | HIST | Édouard van Beneden | 1883 Liège. Édouard van Beneden, bearded, late thirties, in a dark suit, looks through a brass microscope at slides of roundworm (*Ascaris*) eggs; beside him a glass dish of prepared eggs and a drawing plate showing a few large chromosomes in an egg (drawing only, no writing), warm window daylight, one small teal bottle. |
| `ch06-s3-p06` | `assets/art/ch06/ch06-s3-p06.webp` | LAB | DFN | {P}, Mira | Microscopy room bench. The culture tray holds four smaller cells that differ from one another in colour tint and glow, beside the Organism. {P} fans out the four varied cells' slide like a shuffled hand of cards before a new round, pleased; Mira stands beside him with her blank teal tablet, attentive. The tank water behind is clear again. |

### 11.6 Chapter VII · Packets, Not Paint — Key Art, Specimen Drawer & Story Panels (33 slots)

*Added 2026-12-29 (America/New_York), before any Chapter VII art was painted. Derived from the Master Script's Chapter VII beats (VII · Packets, Not Paint), Art Plan §5.7, the refs/ character guide and shipped canon.*

*Revised 2026-12-30 (America/New_York): Re-specced 11 diagram-heavy Chapter VII story panels (`ch07-s2-p01/p02/p03/p06`, `ch07-s3-p01/p02/p03/p06`, `ch07-s4-p01/p03/p06`) under the new §11.1(5) overlay rule so paintings carry scene, characters, mood, and one simple physical prop while exact pedigrees, fly counts, marker swaps, and 4-mode diagrams render as vector app overlays.*

**Slot count note.** Chapter VII has **four** Shifts in the Master Script (VII.1 *Pea Counts*, VII.2 *Genes Ride Chromosomes*, VII.3 *Family Trees*, VII.4 *Beyond Simple Dominance*). Its full set is therefore **33 slots**: opening + closing key art (2), Shift thumbnails (4), Specimen Drawer plates (3) and story panels (24 = 6 per Shift), the same count as Chapters IV and V.

**Chapter VII conventions.**
- Setting for every LAB panel: the Tidewell **greenhouse** of the Chapter VII opening (glass-and-iron greenhouse roof and walls, long wooden benches, trays of pea plants with purple and white flowers, paper bags tied over blossoms, tweezers, seed trays with pea pods, a rack of fruit-fly vials, a stereo microscope, blank tally notebooks, warm brass bench lamps). Style and lighting follow §11.1: DAY for the sunlit greenhouse opening, DFN for night-watch panels and the evening close, HIST for historical panels.
- The Organism keeps its canon look: a softly glowing translucent amber-gold sphere with tiny teal membrane beads, held in a shallow glass culture tray. Its "useful change" in this chapter is a sturdier outer wall that handles fresh water better, shown as a thicker, brighter rim of tiny teal membrane beads.
- Trait colour code: pea flowers are purple or white; corn kernels are purple or yellow; fruit-fly eyes are brick red or white; tank fish are small, realistic biodome fish. Pedigrees, Punnett grids and gene maps are drawn as shapes only (squares, circles, bars, dots), never with letters, numbers or words.
- Cast: {P} (blue hair, sand vest), Mira (dark bun, olive jacket; never smiles in story panels), Pip (messy sandy-brown hair, oversized cream lab coat over teal waders, blank sticky notes). The Drain does not appear in Chapter VII story beats, so he is not painted here.
- **Exact cast per panel (new, after the Chapter VI Pip intrusions):** every prompt opens with "Exactly N people in this image:" and names only the characters in that panel, followed by "No other people". Two-person panels add "no Pip, no lab assistant, no third person".
- Six-panel structure per Shift, as in Chapters III–VI: p01 Crisis hook · p02 Pip's wrong assumption + bench demo · p03 Hologram mechanism · p04–p05 Discovery Story panels (historical-only) · p06 Name & payoff.
- Discovery Stories: VII.1, VII.3 and VII.4 list exactly two Discovery Stories, so p04 and p05 take both. VII.2 lists three (Sutton and Boveri; Morgan; Sturtevant); following the Chapter V rule, its two story panels take the stories not already shown on the chapter's Specimen Drawer plate, so Morgan (ch07-sd2) gets no story panel and VII.2 p04–p05 show Sutton and Boveri, and Sturtevant.
- Specimen Drawer plates (3): ch07-sd1 Mendel (VII.1), ch07-sd2 Morgan (VII.2), ch07-sd3 Landsteiner (VII.4), matching the §5.7 Discovery File subjects.
- Historical panels are historical-only: no Tidewell, no modern cast, no {P} references; correct sex, era and setting; papers blank or illegible faint scribble only.
- Hidden tardigrade (Chapter VII, one): tiny and easy to miss on a pea pod in the seed tray in ch07-open.
- Every slot: 4:3, 1152×864 WebP, zero crop, zero text, letters, numbers, labels or logos.

#### Key Art & Specimen Drawer Plates (9 slots)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| ch07-open | assets/art/ch07/ch07-open.webp | LAB | DAY | None | Sunlit Tidewell greenhouse bench: trays of pea plants with purple and white flowers, small paper bags tied over some blossoms, fine tweezers, and an open notebook showing only rows of tally marks (no writing). A rack of fruit-fly vials stands beside a stereo microscope. One tiny, easy-to-miss translucent tardigrade sits on a pea pod in the seed tray. |
| ch07-close | assets/art/ch07/ch07-close.webp | LAB | DFN | {P} | Evening greenhouse, warm bench lamps and cool teal dusk through the glass. A large family-tree chart of the biodome's tank fish is pinned to the wall, drawn as branching lines with small fish shapes and coloured dot markers (no text). {P} traces a line across a skipped generation with one finger. |
| ch07-s1-thumb | assets/art/ch07/ch07-s1-thumb.webp | LAB | DFN | None | Close-up on the bench: a corn cob with a mix of purple and yellow kernels on a wooden tray, beside dried pea pods and a blank tally sheet, warm lamp and cool teal fill. |
| ch07-s2-thumb | assets/art/ch07/ch07-s2-thumb.webp | LAB | DFN | None | Stereo-microscope view of fruit flies on a white dish: red-eyed and white-eyed flies, males and females, beside a sorting brush and glass vials. |
| ch07-s3-thumb | assets/art/ch07/ch07-s3-thumb.webp | LAB | DFN | None | A pedigree chart of biodome animal records on a clipboard: three generations of squares and circles joined by lines, some shapes shaded, with coloured markers beside it (no text). |
| ch07-s4-thumb | assets/art/ch07/ch07-s4-thumb.webp | LAB | DFN | None | A simulated blood-typing card with three round wells on the bench, some wells showing realistic grainy red clumping and others smooth, with glass droppers beside it (no letters on the card). |
| ch07-sd1 | assets/art/ch07/ch07-sd1.webp | HIST | HIST | Gregor Mendel (1856–1866) | 1860s Brno abbey garden and greenhouse. Gregor Mendel, an Augustinian friar in his forties with round spectacles, in a black cassock, tends rows of pea plants, tying a small paper bag over a blossom, with tweezers and a notebook of tally marks only, warm daylight, one small teal bottle. |
| ch07-sd2 | assets/art/ch07/ch07-sd2.webp | HIST | HIST | Thomas Hunt Morgan (1910) | 1910 Columbia University "Fly Room". Thomas Hunt Morgan, a moustached American zoologist in his mid-forties, in a dark suit, examines milk bottles crowded with fruit flies and bananas at a cluttered bench with a brass microscope, warm window daylight, one small teal bottle. |
| ch07-sd3 | assets/art/ch07/ch07-sd3.webp | HIST | HIST | Karl Landsteiner (1900–1901) | 1900 Vienna pathological institute. Karl Landsteiner, a clean-shaven Austrian physician in his early thirties, in a dark suit, studies rows of small glass dishes and test tubes in which drops of blood serum and red cells show fine grainy clumping, warm window daylight, one small teal bottle; papers blank. |

#### Chapter VII Story Panels (24 slots — 6 per Shift, wired when Ch VII is built)

##### Shift VII.1 · Pea Counts (chapters/ch7/l1/story.js)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| ch07-s1-p01 | assets/art/ch07/ch07-s1-p01.webp | LAB | DFN | {P}, Mira | Greenhouse bench at night watch. Three shallow glass trays in a row show three generations of the Organism: the first tray holds daughters with a thick, bright rim of teal membrane beads (the useful wall); the second holds their offspring with thin, plain rims; the third holds the next generation, mostly thin-rimmed with about one in four showing the thick bright rim again. {P} looks puzzled; Mira studies the trays. |
| ch07-s1-p02 | assets/art/ch07/ch07-s1-p02.webp | LAB | DFN | Pip, {P}, Mira | Bench demo. Pip confidently mixes purple and white paint on a palette into a uniform pale lilac, insisting traits mix like paint. Beside the palette, a tray of pea flowers shows only pure purple and pure white blooms, none lilac. {P} looks doubtful; Mira raises a sceptical eyebrow at Pip. |
| ch07-s1-p03 | assets/art/ch07/ch07-s1-p03.webp | LAB | DFN | {P}, Mira | Hologram above the bench: a pea-flower family tree in three tiers. Top: a purple-flowered pea and a white-flowered pea. Middle: their offspring, all purple-flowered. Bottom: the next generation, purple and white flowers mixed, about three purple for every one white. Small glowing packets inside the stems hint that traits travel as discrete units. {P} and Mira study the hologram. |
| ch07-s1-p04 | assets/art/ch07/ch07-s1-p04.webp | HIST | HIST | Gregor Mendel | 1860s Brno abbey garden. Gregor Mendel, an Augustinian friar in his forties with round spectacles, in a black cassock, cross-pollinates a pea blossom with fine tweezers, paper bags tied over nearby blossoms, rows of pea plants with purple and white flowers, warm daylight, one small teal bottle. |
| ch07-s1-p05 | assets/art/ch07/ch07-s1-p05.webp | HIST | HIST | Hugo de Vries, Carl Correns, Erich von Tschermak | 1900. Three botanists shown as a triptych-like single composition of three adjoining studies: Hugo de Vries (Dutch, bearded, around fifty) with evening-primrose pots; Carl Correns (German, bearded, around thirty-six) with maize cobs and pea plants; Erich von Tschermak (Austrian, moustached, around twenty-nine) with pea plants; each has an old printed booklet lying closed or showing blank pages, warm lamps, one small teal bottle. |
| ch07-s1-p06 | assets/art/ch07/ch07-s1-p06.webp | LAB | DFN | {P}, Mira | Greenhouse bench. A tray holds a row of pea plants whose flowers are mostly purple with a few white, close to three purple for every white. {P} counts them on his fingers, pleased, like checking drop rates; Mira stands beside him with her blank teal tablet. |

##### Shift VII.2 · Genes Ride Chromosomes (chapters/ch7/l2/story.js)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| ch07-s2-p01 | assets/art/ch07/ch07-s2-p01.webp | LAB | DFN | {P}, Mira | Greenhouse bench at night watch beside a softly backlit glass aquarium of biodome tank fish. One vivid golden-striped fish with a long flowing tail glides right across the front glass as {P} leans in close, pointing with a puzzled frown; Mira watches over his shoulder, observant. App overlay: vector callout of the linked trait pair (golden stripe + long tail) and sex-biased spot counts. |
| ch07-s2-p02 | assets/art/ch07/ch07-s2-p02.webp | LAB | DFN | Pip, {P}, Mira | Greenhouse bench demo. Pip stands proudly beside a neat row of stoppered glass fly vials, gesturing as if traits sort cleanly on their own. In the foreground on a white porcelain dish sits a single realistic fruit fly with pale white eyes (matching the approved fruit-fly reference) viewed under a brass hand lens as {P} leans in sceptically; Mira raises an eyebrow at Pip. App overlay: vector eye-colour-by-sex fly counts contradicting Pip. |
| ch07-s2-p03 | assets/art/ch07/ch07-s2-p03.webp | LAB | DFN | {P}, Mira | Greenhouse bench at night watch. Above the bench floats a simple bioluminescent hologram of one pair of large glowing translucent chromosomes — one cool teal-violet, one warm coral-amber — gently crossing their lower arms in an X-shaped embrace mid-swap, with a soft luminous halo where the arms touch. {P} and Mira look up at it in quiet focus. App overlay: exact gene-marker dots, linked vs. recombined daughter cells, and X/Y sex-chromosome pairing. |
| ch07-s2-p04 | assets/art/ch07/ch07-s2-p04.webp | HIST | HIST | Walter Sutton, Theodor Boveri | 1902. Two scientists shown as a paired composition of two adjoining laboratories: Walter Sutton, a young American in his mid-twenties, clean-shaven, studies grasshopper chromosomes at a brass microscope with a jar of large grasshoppers; Theodor Boveri, moustached, in his early forties, studies sea-urchin eggs at his microscope; warm window daylight, one small teal bottle each; papers blank. |
| ch07-s2-p05 | assets/art/ch07/ch07-s2-p05.webp | HIST | HIST | Alfred Sturtevant | 1913 Columbia Fly Room. Alfred Sturtevant, a young American student in his early twenties, clean-shaven, in shirtsleeves and waistcoat, sorts fruit flies under a hand lens among milk bottles of flies, with a long hand-drawn horizontal line on paper carrying small dots at different spacings (a gene map drawn as a line and dots only, no letters or numbers), warm lamp, one small teal bottle. |
| ch07-s2-p06 | assets/art/ch07/ch07-s2-p06.webp | LAB | DFN | {P}, Mira | Greenhouse bench at night watch beside the stereo microscope and a rack of stoppered fly vials. Under a warm brass bench lamp, {P} holds a clean white porcelain sorting dish with a few realistic fruit flies (matching the approved fruit-fly reference) and a fine camel-hair sorting brush, looking pleased; Mira stands beside him with her blank teal tablet. App overlay: exact sorted red-eye vs. white-eye male/female fly counts and ratios. |

##### Shift VII.3 · Family Trees (chapters/ch7/l3/story.js)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| ch07-s3-p01 | assets/art/ch07/ch07-s3-p01.webp | LAB | DFN | {P}, Mira | Greenhouse bench at night watch beside a softly backlit aquarium of biodome tank fish. {P} leans over an open archival leather binder seen at a steep oblique angle — only soft, out-of-focus branching lines are visible on the parchment, no legible symbols or text — frowning as he taps a page; Mira stands beside him studying the fish tank. App overlay: exact three-generation fish pedigree (squares/circles, trait shaded in generations 1 and 3, skipping generation 2). |
| ch07-s3-p02 | assets/art/ch07/ch07-s3-p02.webp | LAB | DFN | Pip, {P}, Mira | Greenhouse bench demo at night watch. Pip grins and flicks a smooth blank brass token into the air with his thumb, shrugging off the pattern as pure luck. On the wooden bench sit three open archive folders seen at a steep oblique angle (faint abstract branching lines only, no readable symbols); {P} rests a hand on the folders, unconvinced, while Mira watches Pip sceptically. App overlay: three side-by-side family pedigrees showing the identical generation-skipping pattern. |
| ch07-s3-p03 | assets/art/ch07/ch07-s3-p03.webp | LAB | DFN | {P}, Mira | Greenhouse bench at night watch. Above the bench glows a wide luminous teal bioluminescent hologram of an abstract branching family-tree web of glowing lines and soft light nodes seen in atmospheric three-quarter perspective (pure geometric light, zero text, zero numbers, zero pedigree symbols). {P} and Mira study the glowing web together. App overlay: three exact vector pedigree templates side by side (autosomal recessive, autosomal dominant, X-linked recessive). |
| ch07-s3-p04 | assets/art/ch07/ch07-s3-p04.webp | HIST | HIST | Archibald Garrod | 1902 London hospital laboratory. Archibald Garrod, an English physician in his mid-forties with a neat moustache, in a dark suit, examines glass specimen jars of urine, some darkened to deep brown-black on standing, beside a brass microscope and a blank family chart drawn as squares and circles; warm window daylight, one small teal bottle. |
| ch07-s3-p05 | assets/art/ch07/ch07-s3-p05.webp | HIST | HIST | None (chart only) | Early-1900s European royal archive room, no people. A large pedigree chart spread on a polished table, drawn as squares and circles joined by lines across several generations, with a few squares shaded; small oval portrait miniatures of Victorian royals rest beside it, warm lamp light, one small teal bottle. No text. |
| ch07-s3-p06 | assets/art/ch07/ch07-s3-p06.webp | LAB | DFN | {P}, Mira | Greenhouse bench at night watch. {P} holds a wooden clipboard angled slightly toward his chest (back and edge visible, no legible chart symbols), smiling with quiet detective satisfaction as he holds a brass stylus; Mira stands beside him with her blank teal tablet, and the biodome tank fish glide calmly in the backlit aquarium behind them. App overlay: solved pedigree with half-shaded carrier circles/squares and fully shaded affected individuals. |

##### Shift VII.4 · Beyond Simple Dominance (chapters/ch7/l4/story.js)
| Slot ID | Target Repo Path | Set | Lighting | Characters | Setting & Composition |
|---|---|---|---|---|---|
| ch07-s4-p01 | assets/art/ch07/ch07-s4-p01.webp | LAB | DFN | {P}, Mira | Greenhouse bench at night watch. In the foreground, a brightly lit small glass tank holds three large unmistakable biodome fish — one deep crimson, one pale silver, and a rose-pink fish swimming between them — while beside the tank sit two contrasting terracotta pots, one with a noticeably short leafy shore plant and one with a tall leafy shore plant. {P} leans in puzzled; Mira studies the pink fish. App overlay: incomplete-dominance cross (red × silver → pink) and smooth polygenic height-distribution curve. |
| ch07-s4-p02 | assets/art/ch07/ch07-s4-p02.webp | LAB | DFN | Pip, {P}, Mira | Bench demo. Pip confidently stirs red and white paint into pink, insisting that anything not three-to-one means traits blend after all. On the bench, a tray of flowers shows red, pink and white blooms as separate distinct colours. {P} looks doubtful; Mira raises a sceptical eyebrow at Pip. |
| ch07-s4-p03 | assets/art/ch07/ch07-s4-p03.webp | LAB | DFN | {P}, Mira | Greenhouse bench at night watch. Above the bench floats a luminous teal-and-amber hologram showing a single large translucent botanical blossom glowing softly in blended crimson-and-white light alongside drifting golden-teal light motes (pure atmospheric mood, no multi-panel chart or symbols). {P} and Mira study the glowing hologram together. App overlay: four-card vector comparison (incomplete dominance, codominance, multiple alleles, polygenic height curve). |
| ch07-s4-p04 | assets/art/ch07/ch07-s4-p04.webp | HIST | HIST | Karl Landsteiner | 1901 Vienna pathological institute. Karl Landsteiner, a clean-shaven Austrian physician in his early thirties, in a dark suit, mixes drops of blood serum and red cells in small glass dishes and watches fine grainy clumping in some dishes and smooth red pools in others, warm window daylight, one small teal bottle; papers blank. |
| ch07-s4-p05 | assets/art/ch07/ch07-s4-p05.webp | HIST | HIST | Herman Nilsson-Ehle | 1909 Swedish plant-breeding station at Svalöv. Herman Nilsson-Ehle, a Swedish agronomist in his mid-thirties with a neat moustache, in a tweed suit, lays out wheat ears and loose kernels in a row of shades from white through pale pink and light red to deep red, on a wooden bench, warm window daylight, one small teal bottle; papers blank. |
| ch07-s4-p06 | assets/art/ch07/ch07-s4-p06.webp | LAB | DFN | {P}, Mira | Greenhouse bench at night watch. In the warm pool of a brass bench lamp, {P} holds up a clean white porcelain three-well blood-typing slide (two smooth ruby droplets and one visibly grainy clumped droplet, zero text or letters), smiling with satisfaction; a small tray of red, pink and white flowers sits softly out of focus on the bench beside him, and Mira stands at his shoulder with her blank teal tablet. App overlay: interactive blood-typing result key and summary of non-Mendelian inheritance modes. |

---

### 11.7 Chapter VIII · The Merger — Key Art, Specimen Drawer & Story Panels (26 slots)

*Added 2026-12-30 (America/New_York), before any Chapter VIII art was painted. Derived from the Master Script's Chapter VIII beats (VIII · The Merger), Art Plan §5.8, the `refs/` character guide, shipped canon, and the §11.1(5) scene-and-mood vs. app-overlay rule.*

**Slot count note.** Chapter VIII has **three** Shifts in the Master Script (VIII.1 *The Energy-per-Gene Wall*, VIII.2 *Swallowed, Not Digested*, VIII.3 *Tour Inside the Cell*). Its full set is therefore **26 slots**: opening + closing key art (2), Shift thumbnails (3), Specimen Drawer plates (3), and story panels (18 = 6 per Shift), the same count as Chapter VI.

**Chapter VIII conventions.**
- Setting for every LAB panel: the Tidewell **electron-microscopy suite** (tall brushed-steel and brass electron microscope column, dark-glass console monitors, open velvet-lined brass sample-grid cases, compound light microscope with methylene-blue and iodine staining dropper bottles, warm amber brass bench lamps, glass walls looking out into dark Tank water). Lighting follows §11.1: DFN for night-watch suite panels, HIST for historical panels.
- Overlay rule (§11.1(5)) applied from the start: paintings carry characters, mood, and one clear physical prop or sculptural hologram; exact graticule scales, energy-per-gene graphs, endosymbiosis evidence tables, and organelle-job hotspots are rendered as vector app overlays.

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch08-open | assets/art/ch08/ch08-open.webp | LAB | DFN | None (establishing suite) | Tidewell electron-microscopy suite, no people. A tall brushed-steel and brass electron microscope column rises beside a dark-wood console desk; a softly glowing monitor displays a cutaway eukaryotic cell with recognisable folded mitochondria and internal membranes (no text); an open velvet-lined case holds tiny brass sample grids beside warm brass desk lamps. Hidden tardigrade: one tiny translucent tardigrade tucked quietly on a framed micrograph print on the side wall. |
| ch08-close | assets/art/ch08/ch08-close.webp | LAB | DFN | {P}, Mira | *Re-specced 2026-12-30 (round 11) after 3 failed tries (labels on the monitor, then patches on clothing).* Tidewell electron-microscopy suite at night watch, seen from behind the two keepers. {P} and Mira stand side by side with their backs to the viewer, in three-quarter rear view or soft silhouette, looking out through the tall curved glass observation wall into the glowing oceanic Tank, where a living reef of kelp, corals, small fish and drifting plankton glows in teal and amber, lit by the Tank itself. No screens, monitors or consoles with any content are in frame (any monitor is switched off, dark and turned away). Plain unadorned clothing seen from the back: {P}'s khaki-sand field vest, Mira's olive-green field jacket, no patches, badges or emblems. Quiet shared awe. The animal-cell / plant-cell comparison from the Master Script closing beat is carried by the app as a vector overlay if wanted. |
| ch08-s1-thumb | assets/art/ch08/ch08-s1-thumb.webp | LAB | DFN | None (microscopy close-up) | Close-up microscope view comparing tiny rod-shaped glowing teal bacteria beside one much larger complex eukaryotic cell on a dark backlit stage, with fine hairline brass eyepiece reference ticks along one edge (no numerals or text). App overlay: calibrated graticule scale and µm readout. |
| ch08-s2-thumb | assets/art/ch08/ch08-s2-thumb.webp | LAB | DFN | None (micrograph close-up) | High-detail electron-micrograph-style painting of a single bean-shaped mitochondrion cut lengthwise to reveal its double outer membrane and deeply folded inner cristae, glowing softly in silver-teal light on a dark microscopy screen (no text). App overlay: evidence callouts. |
| ch08-s3-thumb | assets/art/ch08/ch08-s3-thumb.webp | LAB | DFN | None (stained slide close-up) | Brightly lit glass microscope slide on the dark bench showing translucent blue-stained cheek cells with crisp dark-blue round nuclei beside a crisp glass dropper bottle of methylene blue and a brass compound microscope objective (no text). |
| ch08-sd1 | assets/art/ch08/ch08-sd1.webp | HIST | HIST | Lynn Margulis | 1967 Boston University laboratory. Lynn Margulis, an American biologist in her late twenties with dark shoulder-length wavy hair, wearing a sensible 1960s blouse and cardigan, sits at a wooden lab desk beside a stack of returned manuscript envelopes and a brass-and-black binocular microscope, examining dark electron-micrograph prints of mitochondria; warm window daylight, one small teal glass bottle; papers blank. |
| ch08-sd2 | assets/art/ch08/ch08-sd2.webp | HIST | HIST | Matthias Schleiden, Theodor Schwann | 1838–1839 Berlin study. Matthias Schleiden (mid-thirties, clean-shaven, dark frock coat) and Theodor Schwann (late twenties, clean-shaven, spectacles, dark coat) lean over a wooden table lit by tall window daylight, comparing thin plant stem slices and animal tissue sketches beside two brass 1830s microscopes; one small teal glass bottle; papers show faint unlabelled cell sketches only. |
| ch08-sd3 | assets/art/ch08/ch08-sd3.webp | HIST | HIST | George Palade | 1950s Rockefeller Institute in New York. George Palade, a Romanian-American cell biologist in his early forties with neatly combed dark hair and a dark suit under a white lab coat, sits beside a towering 1950s electron microscope column examining backlit film micrographs of folded cell membranes; warm desk lamp and cool green-tinted viewing glow, one small teal bottle; no text. |
| ch08-s1-p01 | assets/art/ch08/ch08-s1-p01.webp | LAB | DFN | {P}, Mira | Electron-microscopy suite at night watch. On the console monitor, The Organism's glowing amber-gold sphere looks strained and dim around its outer rim as tiny new teal machinery buds stall for lack of energy. {P} leans over the console concerned; Mira watches the dim glow with a calm, focused expression. App overlay: status readout (NEW GENES: 12 · ENERGY: INSUFFICIENT). |
| ch08-s1-p02 | assets/art/ch08/ch08-s1-p02.webp | LAB | DFN | Pip, {P}, Mira | Electron-microscopy suite bench. Pip leans back casually with folded arms and a dismissive shrug, claiming bacteria stayed simple out of laziness. On the lit microscope stage between them, a glowing darkfield view shows tiny bacteria beside a huge complex cell; {P} frowns at Pip while Mira gives Pip a sharp, unimpressed look. |
| ch08-s1-p03 | assets/art/ch08/ch08-s1-p03.webp | LAB | DFN | {P}, Mira | Electron-microscopy suite. Above the bench floats a simple luminous hologram comparing two glowing spheres — one small, bright-rimmed bacterial sphere and one giant swollen sphere whose thin outer glowing shell looks pale and stretched around a huge dim interior. {P} and Mira study the surface-to-volume bottleneck. App overlay: membrane-area vs. volume ratio and energy-per-gene curve. |
| ch08-s1-p04 | assets/art/ch08/ch08-s1-p04.webp | HIST | HIST | Lynn Margulis | 1967 Boston. Lynn Margulis (late twenties, wavy dark hair, 1960s cardigan) sits at a wooden study table surrounded by a tall stack of returned brown manuscript envelopes, calmly opening a fresh blank sheet beside her typewriter and microscope, determined not to give up; warm desk lamp, one small teal bottle; zero text. |
| ch08-s1-p05 | assets/art/ch08/ch08-s1-p05.webp | HIST | HIST | Nick Lane, William Martin (2010s modern-historical lab study) | 2010s university biochemistry study. Two European biochemists in their forties–fifties in tweed/dark jackets lean over a warm oak library table comparing a large printed micrograph of a bacterium with a micrograph of a mitochondrion-packed eukaryotic cell; warm window light, one small teal glass bottle; papers blank. App overlay: energy-per-gene comparison. |
| ch08-s1-p06 | assets/art/ch08/ch08-s1-p06.webp | LAB | DFN | {P}, Mira | Electron-microscopy suite. {P} smiles with a sudden realisation as he gestures beside the calibrated compound microscope and glowing micrograph monitor; Mira stands beside him with her blank teal tablet, nodding slightly as if ready for the next step. App overlay: calibrated cell measurement summary. |
| ch08-s2-p01 | assets/art/ch08/ch08-s2-p01.webp | LAB | DFN | {P}, Mira | Electron-microscopy suite. On the dark glowing monitor, a large translucent host cell has engulfed a bright amber-teal glowing bacterium that remains intact and glowing inside it, beginning to pinch in two as it divides. {P} leans close in surprise; Mira watches closely. App overlay: status (GUEST: PRESENT · GUEST: DIVIDING). |
| ch08-s2-p02 | assets/art/ch08/ch08-s2-p02.webp | LAB | DFN | Pip, {P}, Mira | Electron-microscopy suite bench. Pip holds up a small glass beaker and gestures matter-of-factly, insisting anything swallowed gets digested. On the glowing monitor behind them, the bright engulfed bacterium is clearly dividing into two inside the host cell; {P} points back at the monitor, challenging Pip, while Mira watches with a raised eyebrow. |
| ch08-s2-p03 | assets/art/ch08/ch08-s2-p03.webp | LAB | DFN | {P}, Mira | Electron-microscopy suite. Above the bench floats a clean bioluminescent hologram of a single large translucent mitochondrion cut open to show its double outer membrane and a small glowing golden ring of circular DNA floating inside it. {P} and Mira study the glowing ring together. App overlay: multi-line endosymbiosis evidence table. |
| ch08-s2-p04 | assets/art/ch08/ch08-s2-p04.webp | HIST | HIST | Konstantin Mereschkowski | 1905 Kazan botanical laboratory. Konstantin Mereschkowski, a Russian botanist in his late forties with a neat beard and pince-nez spectacles in a dark 1900s suit, examines bright green moss and algae slides at a brass microscope beside fresh lichen specimens on a wooden bench; warm window daylight, one small teal bottle; papers blank. |
| ch08-s2-p05 | assets/art/ch08/ch08-s2-p05.webp | HIST | HIST | 1970s molecular biologist (woman researcher) | 1970s university molecular-biology lab. A female researcher in her thirties in a plain white lab coat holds a glowing backlit autoradiogram film strip up to a warm light box beside glass flasks and a 1970s benchtop centrifuge, comparing dark horizontal band patterns (no text or digits); one small teal glass bottle. |
| ch08-s2-p06 | assets/art/ch08/ch08-s2-p06.webp | LAB | DFN | {P}, Mira | Electron-microscopy suite. On the monitor, multiple warm glowing mitochondria and emerald chloroplasts sit harmoniously inside living cells. {P} smiles warmly, holding up a tiny brass electron-microscope sample grid with fine tweezers; Mira stands beside him with her blank teal tablet, satisfied. App overlay: completed endosymbiosis case-strength meter. |
| ch08-s3-p01 | assets/art/ch08/ch08-s3-p01.webp | LAB | DFN | {P}, Mira | Electron-microscopy suite. On the wide monitor, a large uncompartmentalised cell interior looks chaotic — bright amber sparks and swirling teal droplets colliding in one crowded open space. {P} winces slightly, puzzled; Mira studies the cluttered interior calmly. App overlay: status readout (JOBS: COLLIDING). |
| ch08-s3-p02 | assets/art/ch08/ch08-s3-p02.webp | LAB | DFN | Pip, {P}, Mira | Electron-microscopy suite bench. Pip waves a hand dismissively beside a tray of open glass jars all mixed together on the bench, insisting rooms and walls don't change chemistry. Mira points cleanly at two sealed separate glass flasks holding different-coloured liquids (amber and teal), unimpressed; {P} watches Mira's point land. |
| ch08-s3-p03 | assets/art/ch08/ch08-s3-p03.webp | LAB | DFN | {P}, Mira | Electron-microscopy suite. Above the bench floats a luminous, jewel-like 3D bioluminescent hologram of a single cutaway eukaryotic cell with distinct glowing compartments — central violet-teal nucleus, folded ribbon-like ER and Golgi stacks, amber bean-shaped mitochondria, and small glowing transport vesicles — arranged cleanly with zero text. {P} and Mira admire the organised architecture. App overlay: interactive organelle-by-job hotspots. |
| ch08-s3-p04 | assets/art/ch08/ch08-s3-p04.webp | HIST | HIST | Matthias Schleiden, Theodor Schwann | 1838 Berlin dinner-table conversation. Schleiden and Schwann sit across a warm candlelit oak table after dinner, leaning forward excitedly as they compare sketches of plant cells and animal cartilage on blank parchment sheets beside a small brass pocket lens and one subtle teal glass decanter; zero text. |
| ch08-s3-p05 | assets/art/ch08/ch08-s3-p05.webp | HIST | HIST | George Palade | 1950s Rockefeller Institute darkroom-bench. George Palade (early forties, neatly combed dark hair, white lab coat over dark suit) lays out a sequence of glossy black-and-white electron micrographs on a backlit viewing table showing secretory vesicles moving through membrane stacks; warm overhead lamp, one small teal bottle; zero text. |
| ch08-s3-p06 | assets/art/ch08/ch08-s3-p06.webp | LAB | DFN | {P}, Mira | Electron-microscopy suite payoff. Beside the compound microscope, glass staining droppers (deep blue methylene blue and golden iodine), and cleanly stained slides, {P} beams with satisfaction while Mira offers a rare faint half-smile, holding her blank teal tablet; on the wide monitor behind them, a complete living eukaryotic cell glows smoothly in balance. |
### 11.8 Chapter IX · The Tree of Life — Key Art, Specimen Drawer & Story Panels (33 slots)

*Added 2026-12-30 (America/New_York), before any Chapter IX art was painted. Derived from the Master Script's Chapter IX beats (IX · The Tree of Life), Art Plan §2.4 and §5.9, the refs/ character guide, shipped canon, and the §11.1(5) scene-and-mood vs. app-overlay rule.*

**Slot count note.** Chapter IX has **four** Shifts in the Master Script (IX.1 *The Grinder's Ledger*, IX.2 *Splitting Lineages*, IX.3 *Three Domains and the Small*, IX.4 *Fungi, Plants, Animals*). Its full set is therefore **33 slots**: opening + closing key art (2), Shift thumbnails (4), Specimen Drawer plates (3) and story panels (24 = 6 per Shift), the same count as Chapters IV, V and VII.

**Chapter IX conventions.**
- Setting for every LAB panel: the Tidewell **specimen hall** of the Chapter IX opening (tall dark-wood and brass specimen cabinets, glass jars of preserved sea creatures, fossil slabs, a microscope station with pond-water jars, droppers and slides, pressed plant sheets in portfolios, trays of pinned insect and moth specimens, cloth bead bags, and a large branching diagram painted on the back wall; warm amber brass lamps, glass walls looking out into dark Tank water). Lighting follows §11.1: DFN for night-watch hall panels, HIST for historical panels.
- Overlay rule (§11.1(5)) applied from the start: paintings carry characters, mood, and one clear physical prop or sculptural hologram; allele-frequency charts, bead-bag tallies, Hardy–Weinberg readouts, feature matrices, cladograms, domain trees, status readouts and comparison tables are rendered as vector app overlays. Any painted branching diagram shows plain lines and painted specimen pictures only, never labels, letters or numbers.
- Cast: {P} (blue hair, sand vest; the ONLY blue hair), Mira (dark bun, olive jacket; never smiles in story panels), Pip (messy sandy-brown hair, oversized cream lab coat over teal waders, blank sticky notes; no glasses, no jacket), Charlie and The Grinder (locked below).
- **Exact cast per panel:** every prompt opens with "Exactly N people in this image:" and names only the characters in that panel, followed by "No other people".
- Six-panel structure per Shift, as before: p01 Crisis hook · p02 Pip's wrong assumption + bench demo · p03 Hologram mechanism · p04–p05 Discovery Story panels (historical-only) · p06 Name & payoff.
- **Discovery Story allocation (decision).** IX.2 and IX.4 list exactly two stories, so their panels take both. IX.1 lists three and IX.3 lists four, so the three Specimen Drawer plates absorb the extras:
  - **ch09-sd1 = Wallace and Darwin, 1858** (IX.1; §5.9 Discovery File). IX.1 p04 = Hardy and Punnett 1908; IX.1 p05 = Kettlewell's peppered moths, 1950s.
  - **ch09-sd2 = Carl Woese and George Fox, 1977** (IX.3; §5.9 Discovery File).
  - **ch09-sd3 = Francesco Redi, 1668** (IX.3). IX.3 p04 = Spallanzani 1765; IX.3 p05 = Pasteur's swan-neck flasks, 1860s.
  - IX.2 p04 = the Grants on Daphne Major; IX.2 p05 = Darwin's 1837 tree sketch. IX.4 p04 = Linnaeus; IX.4 p05 = Whittaker 1969.
  - Note: §5.9 groups Redi, Spallanzani and Pasteur as one Discovery File plate. Making that trio one plate would absorb three stories and leave IX.3 with only one story for two panels, so Redi alone takes sd3 and the other two experiments take the panels. The Grants (IX.2) and Linnaeus (IX.4) appear as story panels rather than plates.
- Historical panels are historical-only: no Tidewell, no modern cast, no {P} references, no Charlie hologram; correct sex, age (hair colour stated), era and setting; papers blank or faint unlabelled sketches only. Darwin in 1837 (age 28) and 1858 (age 49) is clean-shaven with brown hair and side-whiskers; the full white beard belongs only to the elderly Charlie hologram.
- Hidden tardigrade (Chapter IX, one): tiny and easy to miss in the pond-water sample jar at the microscope station in ch09-open.
- Every slot: 4:3, 1152×864 WebP, zero crop, zero text, letters, numbers, labels or logos.

#### New character locks (Chapter IX debuts; reuse in later chapters)

- **Charlie (Darwin's hologram).** The ghost of Charles Darwin, the Victorian naturalist who spent a lifetime reading the tree of life (owner decision: "Charlie (Darwin) as hologram guide", docs/OWNER-RULES-LEDGER.md; look from the M0 proposal cast table). Depicted as Darwin in his **late sixties**: bald crown with a fringe of **white hair** at the sides and back, long full **white beard**, heavy brow, kind curious eyes, slightly stooped posture, dark Victorian frock coat over a waistcoat, loosely knotted dark cravat, slightly untidy; often holds a brass magnifying glass. Rendered as a **translucent teal hologram** (soft teal glow, faint horizontal scan lines, the background faintly visible through him), gentle and wondering, never frightening. Never blue hair; never opaque. Appears only in Tidewell LAB scenes, never inside historical-only panels. Historical Darwin panels (1837, 1858) show the younger, clean-shaven Darwin instead.
- **The Grinder.** A slow, patient force of selection and time, shown mostly through its effects (drought, cold, famine, changing tank conditions). If drawn: a broad, stern **coach** in a plain dark charcoal tracksuit, a whistle on a cord around the neck, a steel stopwatch in hand, arms often crossed; **short iron-grey hair** (never blue), a weathered, impassive face like carved grey stone. Few words; stern but not monstrous or frightening, teen-appropriate. May carry a dark stone-grey ledger in Shift IX.1. Opaque and solid, unlike Charlie.

#### Key Art & Specimen Drawer Plates (9 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch09-open | assets/art/ch09/ch09-open.webp | LAB | DFN | Charlie | Tidewell specimen hall, no modern cast. Tall cabinets of glass jars holding preserved sea creatures, fossil slabs, a microscope station with pond-water jars, droppers and slides, pressed plant sheets, and a large blank branching diagram (plain lines only) on the back wall. Charlie's translucent teal hologram (elderly Darwin, white hair fringe, long white beard) flickers on among the jars, curious. Hidden tardigrade: one tiny translucent tardigrade in the pond-water sample jar at the microscope station. App overlay: status (LINEAGE: UNKNOWN · SPECIMENS: 212). |
| ch09-close | assets/art/ch09/ch09-close.webp | LAB | DFN | {P}, Mira, Charlie | The back-wall branching diagram is now filled with painted specimens from bacteria to animals (glowing microbes, protists, fungi, ferns, fish, insects, birds, mammals) joined by glowing teal branch lines, completely wordless. Charlie's teal hologram leans in to peer at a glass beetle jar on a cabinet; {P} and Mira stand nearby, quietly satisfied. |
| ch09-s1-thumb | assets/art/ch09/ch09-s1-thumb.webp | LAB | DFN | None | Close-up on the hall bench: cloth bags of coloured glass beads (teal and amber) beside a shallow tray of pinned peppered-moth specimens, light speckled and dark, under a warm brass lamp. App overlay: drift and frequency charts. |
| ch09-s2-thumb | assets/art/ch09/ch09-s2-thumb.webp | LAB | DFN | None | Close-up of a row of small mounted Darwin's-finch specimens with clearly different beak shapes (thick crushing beak, slender insect beak, long cactus beak) on a wooden tray, warm lamp and cool teal fill. |
| ch09-s3-thumb | assets/art/ch09/ch09-s3-thumb.webp | LAB | DFN | None | Microscope-view close-up of a pond-water drop: translucent slipper-shaped ciliates with fine hair fringes, a blobby amoeba with pseudopods, glassy boat-shaped diatoms, tiny rod bacteria; no faces or eyes on any organism. |
| ch09-s4-thumb | assets/art/ch09/ch09-s4-thumb.webp | LAB | DFN | None | Close-up of a mushroom lying on its side on the bench, pale gills exposed, beside a dark spore print on white paper and a brass hand lens. |
| ch09-sd1 | assets/art/ch09/ch09-sd1.webp | HIST | HIST | Alfred Russel Wallace | 1858 Malay Archipelago, a simple island house room during Wallace's fever. Alfred Russel Wallace (35, dark brown hair, full dark-brown beard), wrapped in a light blanket at a wooden writing desk, writes his natural-selection essay with a pen beside a sealed envelope, collecting boxes of beetles and bird skins, and a brass lens; warm lantern light and humid window daylight, one small teal glass bottle; papers blank. (Darwin, 49 in 1858, clean-shaven with brown side-whiskers, received the essay; the two never met that year, so only Wallace is painted.) |
| ch09-sd2 | assets/art/ch09/ch09-sd2.webp | HIST | HIST | Carl Woese, George Fox | 1977 University of Illinois microbiology lab. Carl Woese (49, greying brown hair, full greying beard, glasses) and George Fox (early thirties, dark brown hair, moustache) lean over a light box studying autoradiogram films with dark band patterns (no text), beside gel trays and glass flasks; one small teal bottle. |
| ch09-sd3 | assets/art/ch09/ch09-sd3.webp | HIST | HIST | Francesco Redi | 1668 Florence. Francesco Redi (42, long dark-brown curled hair, thin moustache, dark 17th-century coat with white collar) examines a row of glass jars of meat, some covered with fine gauze and some open, with flies near the open jars; warm window daylight, one small teal glass bottle; no text. |

#### Chapter IX Story Panels (24 slots — 6 per Shift, wired when Ch IX is built)

##### Shift IX.1 · The Grinder's Ledger

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch09-s1-p01 | assets/art/ch09/ch09-s1-p01.webp | LAB | DFN | {P}, Mira, The Grinder | Specimen hall. A glass tank's conditions have changed (water turned murky and cooler-looking); inside, one group of small fish has dwindled to a few while another group thrives. {P} and Mira watch, concerned. At the edge of the scene The Grinder (broad stern coach, dark tracksuit, whistle, stopwatch, short iron-grey hair, carved-stone face) stands with arms crossed beside an open dark ledger. App overlay: status (POPULATION: SHIFTING · GENERATIONS: 20). |
| ch09-s1-p02 | assets/art/ch09/ch09-s1-p02.webp | LAB | DFN | Pip, {P}, Mira, Charlie | Specimen hall bench with bead bags and moth trays. Pip gestures confidently, claiming struggling creatures decide to change. Charlie's teal hologram tilts his head, gently questioning; {P} looks thoughtful; Mira is unimpressed with Pip. |
| ch09-s1-p03 | assets/art/ch09/ch09-s1-p03.webp | LAB | DFN | {P}, Mira | Specimen hall. Above the bench floats a luminous teal hologram of a small population of moths, some light and some dark, resting on a dark bark-like surface, with a few birds nearby in the hologram. {P} and Mira study which moths stand out. App overlay: selection vs. drift curves, Hardy–Weinberg baseline. |
| ch09-s1-p04 | assets/art/ch09/ch09-s1-p04.webp | HIST | HIST | G. H. Hardy, Reginald Punnett | 1908 Cambridge rooms. G. H. Hardy (31, dark brown hair, clean-shaven, tweed suit) works simple algebra on a blank chalkboard while Reginald Punnett (33, dark brown hair, neat moustache) watches, a cricket bat leaning by the door; warm firelight and window light, one small teal bottle; board shows only faint unreadable marks. |
| ch09-s1-p05 | assets/art/ch09/ch09-s1-p05.webp | HIST | HIST | Bernard Kettlewell | 1950s English woodland. Bernard Kettlewell (mid-forties, dark brown hair, glasses, field jacket) releases marked peppered moths onto tree trunks, some pale lichen-covered and some soot-darkened, with a moth trap nearby; soft daylight, one small teal tin; no text. |
| ch09-s1-p06 | assets/art/ch09/ch09-s1-p06.webp | LAB | DFN | {P}, Mira | Specimen hall payoff. {P} smiles beside trays of light and dark moth specimens and bead bags; Mira holds her blank teal tablet with a thoughtful look. App overlay: named terms (natural selection, genetic drift, allele frequency). |

##### Shift IX.2 · Splitting Lineages

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch09-s2-p01 | assets/art/ch09/ch09-s2-p01.webp | LAB | DFN | {P}, Mira | Specimen hall. A large glass tank is split by a clear divider; the small fish on the left and right sides have grown visibly different in colour and shape. {P} and Mira compare the two sides, puzzled. App overlay: status (POPULATIONS: DIVERGING). |
| ch09-s2-p02 | assets/art/ch09/ch09-s2-p02.webp | LAB | DFN | Pip, {P}, Mira, Charlie | Specimen hall. Pip points at a preserved dolphin and a preserved shark in jars, insisting look-alikes are close relatives. Charlie's teal hologram smiles quizzically; {P} glances between the two animals; Mira raises an eyebrow. |
| ch09-s2-p03 | assets/art/ch09/ch09-s2-p03.webp | LAB | DFN | {P}, Mira | Specimen hall bench with fossil slabs and skeleton specimens (fish, amphibian, reptile, bird, mammal). Above them floats a luminous teal hologram of a branching tree shape with small glowing specimen silhouettes at its tips, no labels. {P} and Mira study the branches. App overlay: cladogram builder and feature matrix. |
| ch09-s2-p04 | assets/art/ch09/ch09-s2-p04.webp | HIST | HIST | Peter Grant, Rosemary Grant | 1977 Daphne Major, Galápagos: dry volcanic island with cactus and shrubs after drought. Peter Grant (about 40, brown hair, short beard) and Rosemary Grant (about 40, brown hair tied back) measure a small brown medium ground finch with callipers beside a notebook and seed trays; bright daylight, one small teal canteen; notebook blank. |
| ch09-s2-p05 | assets/art/ch09/ch09-s2-p05.webp | HIST | HIST | Charles Darwin (1837) | 1837 London study. Charles Darwin (28, brown hair, clean-shaven, dark coat) sketches in an open notebook by lamplight; the page shows only a faint unlabelled branching sketch of plain lines, no words. Specimen boxes and a brass lens nearby; one small teal ink bottle. |
| ch09-s2-p06 | assets/art/ch09/ch09-s2-p06.webp | LAB | DFN | {P}, Mira | Specimen hall payoff. {P} smiles beside the skeleton and fossil specimens; Mira holds her blank teal tablet, satisfied. App overlay: named terms (speciation, phylogeny, clade, shared derived character). |

##### Shift IX.3 · Three Domains and the Small

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch09-s3-p01 | assets/art/ch09/ch09-s3-p01.webp | LAB | DFN | {P}, Mira | Specimen hall microscope station. Pond-water jars, droppers and slides; the monitor shows a teeming drop full of unfamiliar tiny organisms. {P} leans in, amazed; Mira watches closely. App overlay: status (UNKNOWN ORGANISMS: MANY). |
| ch09-s3-p02 | assets/art/ch09/ch09-s3-p02.webp | LAB | DFN | Pip, {P}, Mira | Specimen hall microscope station. Pip waves dismissively, claiming tiny things are all the same. On the monitor, one organism swims with a fringe of fine hairs while another crawls like a blob; {P} points at the difference; Mira looks unimpressed with Pip. |
| ch09-s3-p03 | assets/art/ch09/ch09-s3-p03.webp | LAB | DFN | {P}, Mira | Specimen hall. Above the bench floats a luminous hologram of three glowing clusters of microbes with distinct looks: small rod bacteria, odd-shaped archaea-like microbes, and larger protists (ciliates, amoebae), no labels. {P} and Mira compare them. App overlay: three-domain tree. |
| ch09-s3-p04 | assets/art/ch09/ch09-s3-p04.webp | HIST | HIST | Lazzaro Spallanzani | 1765 Italian study. Lazzaro Spallanzani (36, dark brown hair, clean-shaven, dark clerical coat) seals glass flasks of broth over a small brazier, with sealed and unsealed flasks side by side; warm firelight, one small teal bottle; no text. |
| ch09-s3-p05 | assets/art/ch09/ch09-s3-p05.webp | HIST | HIST | Louis Pasteur | 1860s Paris laboratory. Louis Pasteur (about 40, dark brown hair, full dark beard) holds up a glass flask with a long curved swan neck of broth, other swan-neck flasks on the bench; warm window light, one small teal bottle; no text. |
| ch09-s3-p06 | assets/art/ch09/ch09-s3-p06.webp | LAB | DFN | {P}, Mira | Specimen hall payoff. {P} smiles at the microscope beside pond-water jars and slides; Mira holds her blank teal tablet. App overlay: named terms (three domains, archaea, protists). |

##### Shift IX.4 · Fungi, Plants, Animals

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch09-s4-p01 | assets/art/ch09/ch09-s4-p01.webp | LAB | DFN | {P}, Mira | Specimen hall bench piled with unsorted specimens: mushrooms, fern fronds, a sponge, a jellyfish in a jar, a worm, insects. {P} and Mira look at the pile, unsure where to start. App overlay: status (SPECIMENS: UNSORTED). |
| ch09-s4-p02 | assets/art/ch09/ch09-s4-p02.webp | LAB | DFN | Pip, {P}, Mira, Charlie | Specimen hall bench. Pip holds up a mushroom, insisting it is a plant. Charlie's teal hologram leans in, gently questioning; {P} looks at the mushroom thoughtfully; Mira is unimpressed with Pip. |
| ch09-s4-p03 | assets/art/ch09/ch09-s4-p03.webp | LAB | DFN | {P}, Mira | Specimen hall. Above the bench floats a luminous hologram showing a green plant in light, a mushroom with fine thread-like mycelium spreading into wood, and a small animal, each glowing differently, no labels. {P} and Mira compare how each feeds. App overlay: compare table (nutrition, support, symmetry, movement). |
| ch09-s4-p04 | assets/art/ch09/ch09-s4-p04.webp | HIST | HIST | Carl Linnaeus | 1735 Dutch garden study. Carl Linnaeus (28, light-brown hair, clean-shaven, 18th-century coat) arranges pressed plant sheets and pinned insects on a table beside a closed book; warm window light, one small teal bottle; sheets and book show no writing. |
| ch09-s4-p05 | assets/art/ch09/ch09-s4-p05.webp | HIST | HIST | Robert Whittaker | 1969 university office. Robert Whittaker (48, dark brown hair, clean-shaven, 1960s suit) studies specimens on his desk: a mushroom, a potted plant, a preserved animal jar, and a dish of microbes; warm desk lamp, one small teal bottle; papers blank. |
| ch09-s4-p06 | assets/art/ch09/ch09-s4-p06.webp | LAB | DFN | {P}, Mira | Specimen hall payoff. Specimens now sorted into neat groups on the bench; {P} smiles; Mira holds her blank teal tablet with a rare faint approving look. App overlay: named terms (kingdoms, body plan, modes of nutrition). |


### 11.9 Chapter X · Too Big to Breathe — Key Art, Specimen Drawer & Story Panels (33 slots)

*Added 2026-12-30 (America/New_York), before any Chapter X art is painted. Derived from the Master Script's Chapter X beats (X · Too Big to Breathe), Art Plan §2.4 and §5.10, the refs/ character guide, shipped canon, and the §11.1(5) scene-and-mood vs. app-overlay rule.*

**Slot count note.** Chapter X has **four** Shifts in the Master Script (X.1 *The Square-Cube Wall*, X.2 *Gills and Lungs*, X.3 *The Pump and the Pipes*, X.4 *Breaking Food Down*). Its full set is therefore **33 slots**: opening + closing key art (2), Shift thumbnails (4), Specimen Drawer plates (3) and story panels (24 = 6 per Shift), the same count as Chapters IV, V, VII and IX.

**Chapter X conventions.**
- Setting for every LAB panel: the Tidewell **dissection and physiology bench** of the Chapter X opening (a stainless and dark-wood bench, a preserved fish on a shallow tray, a specimen jar holding a heart, agar cubes dyed with indicator on a cutting board, a stethoscope, a microscope with a blood-smear slide, glass tubes and water baths, warm amber bench lamps, glass walls looking out into dark Tank water). Calm, clinical, **non-gory**: specimens are intact or neatly prepared, no blood pools, no exposed wounds. Lighting follows §11.1: DFN for night-watch bench panels, HIST for historical panels.
- Overlay rule (§11.1(5)) applied from the start: paintings carry characters, mood, and one clear physical prop or sculptural hologram. Surface-area-to-volume graphs and ratios, cube-size readouts, penetration depths, countercurrent oxygen shading and flow arrows, heart flow paths, pulse readouts, enzyme rate curves, iodine colour scales and status readouts are rendered as vector app overlays, never painted. Painted holograms may show a sculptural shape (cubes, a gill arch, a heart, folded villi) with plain glowing flow lines, never labels, letters, numbers or arrows with text.
- Cast: {P} (blue hair, sand vest; the ONLY blue hair), Mira (dark bun, olive jacket; never smiles in story panels except the rare faint approving look allowed in a payoff), Pip (messy sandy-brown hair, oversized cream lab coat over teal waders, blank pastel sticky notes; no glasses, no jacket). Charlie and The Grinder do not appear in the Chapter X script, so they are not cast here; their §11.8 locks stand for later chapters.
- **Clothing check:** all modern clothing is plain. No star patches, badges, emblems or printed tags on vests, jackets or sleeves (several Chapter IX tries failed on a star patch on Mira's sleeve). Pip is framed so his teal waders are visible beneath the open cream coat.
- **Exact cast per panel:** every prompt opens with "Exactly N people in this image:" and names only the characters in that panel, followed by "No other people".
- Six-panel structure per Shift, as before: p01 Crisis hook · p02 Pip's wrong assumption + bench demo · p03 Hologram mechanism · p04–p05 Discovery Story panels (historical-only) · p06 Name & payoff.
- **Discovery Story allocation (decision).** The Specimen Drawer plates follow the §5.10 Discovery File subjects: **ch10-sd1 = Galileo's bones, 1638** (X.1); **ch10-sd2 = Malpighi, 1661** (X.2); **ch10-sd3 = Harvey, 1628** (X.3).
  - X.1 p04 = Galileo's bones (plate subject repeated as a story panel, as Mendel was in Chapter VII); X.1 p05 = the cork cold case closes (Hooke's cork, 1665, callback to Chapter I).
  - X.2 p04 = Malpighi's capillaries in the frog lung, 1661; X.2 p05 = countercurrent exchange in fish gills (no single named discoverer, so a mid-20th-century physiology bench with no people, in the manner of ch07-s3-p05).
  - X.3 p04 = Harvey's arithmetic, 1628; X.3 p05 = Malpighi completes the circuit, 1661.
  - X.4 lists three stories and has no plate of its own, so X.4 p04 = Spallanzani, 1780s, and X.4 p05 = a paired composition of Beaumont and St Martin (1820s–1830s) with Pavlov (1890s), as paired compositions were used in Chapter VII.
- Historical panels are historical-only: no Tidewell, no modern cast, no {P} references; correct sex, age (hair colour stated), era and setting; papers and books blank or faint unlabelled sketches only. Historical panels stay non-gory: no wounds, no animal suffering; Pavlov's dogs appear calm and unharmed, and St Martin's injury is never shown.
- Hidden tardigrade (Chapter X, one): tiny and easy to miss beside the agar cubes on the bench in ch10-open.
- Every slot: 4:3, 1152×864 WebP, zero crop, zero text, letters, numbers, labels or logos.

#### Key Art & Specimen Drawer Plates (9 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch10-open | assets/art/ch10/ch10-open.webp | LAB | DFN | None | Tidewell dissection and physiology bench at night watch, no people. A preserved fish on a shallow tray, a specimen jar holding a heart, agar cubes dyed with indicator on a cutting board, a stethoscope, and a microscope with a blood-smear slide; calm, clinical, non-gory. In a glass tank behind the bench, a small translucent multicellular Organism glows, its centre dim and dark. Hidden tardigrade: one tiny translucent tardigrade beside the agar cubes. App overlay: status (CORE O₂: CRITICAL · CORE WASTE: RISING). |
| ch10-close | assets/art/ch10/ch10-close.webp | LAB | DFN | None | The Organism, now a small fish-like vertebrate, swims in the reef tank; its body is a translucent cutaway showing feathery gills, a beating heart and branching vessels glowing teal. Calm reef light, cool teal water, warm amber accents from the tank lamps. No people. |
| ch10-s1-thumb | assets/art/ch10/ch10-s1-thumb.webp | LAB | DFN | None | Close-up of agar cubes of different sizes cut open on a board: the small cubes are fully changed to a deep pink-purple colour, the big cubes show a coloured outer layer with a pale unchanged centre; a plain ruler with no readable markings lies beside them. App overlay: SA:V graph. |
| ch10-s2-thumb | assets/art/ch10/ch10-s2-thumb.webp | LAB | DFN | None | Specimen-photography close-up of a fish with its gill cover lifted, showing rows of feathery red-pink gill filaments; calm, non-gory, on a shallow tray. App overlay: countercurrent flow. |
| ch10-s3-thumb | assets/art/ch10/ch10-s3-thumb.webp | LAB | DFN | None | Specimen-photography close-up of a prepared heart specimen on a tray, chambers and vessels visible from outside, non-gory, beside a stethoscope. App overlay: flow path. |
| ch10-s4-thumb | assets/art/ch10/ch10-s4-thumb.webp | LAB | DFN | None | Microscope-view close-up of a small-intestine lining: rows of finger-like villi with fine brush borders, softly lit teal and warm tones, edge to edge, no circular vignette. |
| ch10-sd1 | assets/art/ch10/ch10-sd1.webp | HIST | HIST | Galileo Galilei | 1638 Florence area, a scholar's study. Galileo Galilei (74, white hair, full white beard, dark robe) compares two bones on a table: a slender small-animal bone and a hugely thick giant-animal bone, with faint unlabelled sketches of bones on paper beside them; warm window daylight, one small teal glass bottle; no writing. |
| ch10-sd2 | assets/art/ch10/ch10-sd2.webp | HIST | HIST | Marcello Malpighi | 1661 Bologna. Marcello Malpighi (33, dark brown hair, thin moustache, dark 17th-century coat with white collar) studies a frog's lung spread under a simple early microscope by window light; the lung shows a fine branching network of tiny vessels; warm daylight, one small teal glass bottle; non-gory, the frog shown as a prepared specimen only; papers blank. |
| ch10-sd3 | assets/art/ch10/ch10-sd3.webp | HIST | HIST | William Harvey | 1628 London physician's study. William Harvey (50, dark hair, pointed beard and moustache, dark doublet with white collar) sits at a desk with a prepared heart specimen in a dish, a pulse-timing pendulum and a sheet of faint tally marks only; warm window daylight, one small teal glass bottle; no writing. |

#### Story Panels · Shift X.1 · The Square-Cube Wall (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch10-s1-p01 | assets/art/ch10/ch10-s1-p01.webp | LAB | DFN | {P}, Mira | Physiology bench. In the tank behind the bench the Organism has grown into a larger translucent multicellular blob whose centre has gone dark while its edges still glow. {P} and Mira look at it, concerned. App overlay: status (CENTRE: STARVING). |
| ch10-s1-p02 | assets/art/ch10/ch10-s1-p02.webp | LAB | DFN | Pip, {P}, Mira | Bench demo with agar cubes. Pip shrugs casually beside a row of indicator agar cubes of different sizes, insisting bigger just means more of the same. {P} holds up a cut-open big cube with a pale centre; Mira looks unimpressed with Pip. |
| ch10-s1-p03 | assets/art/ch10/ch10-s1-p03.webp | LAB | DFN | {P}, Mira | Above the bench floats a luminous teal hologram of three cubes: a small cube, the same cube doubled in size, and a folded, frilled sheet shape, with a soft glow reaching the centre of the small cube and the folded sheet but not the big cube; no labels. {P} and Mira compare them. App overlay: SA:V graph and ratios. |
| ch10-s1-p04 | assets/art/ch10/ch10-s1-p04.webp | HIST | HIST | Galileo Galilei | 1638. Galileo Galilei (74, white hair, full white beard, dark robe) holds a thick giant bone beside a thin small bone, explaining to an unseen reader; faint unlabelled bone sketches on the table; warm window daylight, one small teal bottle. |
| ch10-s1-p05 | assets/art/ch10/ch10-s1-p05.webp | HIST | HIST | Robert Hooke | 1665 London, callback to the cork cold case. Robert Hooke (30, long dark-brown hair, clean-shaven, dark coat) looks through his leather-and-gilt microscope at a thin cork slice, with a cork stopper and a small knife beside it; the view is a honeycomb of tiny empty rooms, shapes only; oil-lamp light, one small teal bottle. |
| ch10-s1-p06 | assets/art/ch10/ch10-s1-p06.webp | LAB | DFN | {P}, Mira | Physiology bench payoff. Cut-open agar cubes on the board, small ones fully coloured, big ones pale in the centre; {P} smiles; Mira holds her blank teal tablet. App overlay: named terms (surface area to volume ratio, diffusion limitation). |

#### Story Panels · Shift X.2 · Gills and Lungs (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch10-s2-p01 | assets/art/ch10/ch10-s2-p01.webp | LAB | DFN | {P}, Mira | Physiology bench beside the tank. The larger Organism in the tank breathes hard, its glow flickering low; {P} leans toward the glass, worried; Mira watches closely. App overlay: status (O₂ UPTAKE: LOW). |
| ch10-s2-p02 | assets/art/ch10/ch10-s2-p02.webp | LAB | DFN | Pip, {P}, Mira | Bench demo. Pip waves a hand dismissively over a fish specimen with its gill cover lifted, insisting gills just need to be big and flow direction doesn't matter. {P} gestures as if to try it both ways; Mira raises an eyebrow. Non-gory. |
| ch10-s2-p03 | assets/art/ch10/ch10-s2-p03.webp | LAB | DFN | {P}, Mira | Above the bench floats a luminous hologram of a feathery gill arch with fine filaments, with two soft streams of light flowing past each other in opposite directions, one teal and one warm amber; no arrows with text, no labels. {P} and Mira study it. App overlay: countercurrent flow and extraction readout. |
| ch10-s2-p04 | assets/art/ch10/ch10-s2-p04.webp | HIST | HIST | Marcello Malpighi | 1661 Bologna. Marcello Malpighi (33, dark brown hair, thin moustache, dark 17th-century coat) examines a frog lung under an early microscope; a fine capillary network is visible in the lung tissue; a pinned insect rests nearby on a card; warm window light, one small teal bottle; non-gory. |
| ch10-s2-p05 | assets/art/ch10/ch10-s2-p05.webp | HIST | HIST | None | Mid-20th-century physiology laboratory, no people. A fish gill preparation in a shallow glass dish under a bench lamp, connected to fine glass tubes carrying water past it, with a brass microscope and blank papers; warm lamp light, one small teal bottle; no text. |
| ch10-s2-p06 | assets/art/ch10/ch10-s2-p06.webp | LAB | DFN | {P}, Mira | Physiology bench payoff. The fish specimen with lifted gill cover rests on its tray; {P} smiles; Mira holds her blank teal tablet. App overlay: named terms (gas exchange surface, countercurrent exchange, alveoli). |

#### Story Panels · Shift X.3 · The Pump and the Pipes (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch10-s3-p01 | assets/art/ch10/ch10-s3-p01.webp | LAB | DFN | {P}, Mira | Physiology bench. The heart specimen jar sits in front of the tank, where the Organism's glow pulses unevenly, as if flow has stalled. {P} and Mira look puzzled. App overlay: status (FLOW: STALLED). |
| ch10-s3-p02 | assets/art/ch10/ch10-s3-p02.webp | LAB | DFN | Pip, {P}, Mira | Bench demo. Pip rocks a shallow tray of water back and forth like a tide, insisting blood ebbs and flows out and back in the same pipes. The heart specimen sits on its tray nearby; Mira points at it skeptically; {P} looks between them. |
| ch10-s3-p03 | assets/art/ch10/ch10-s3-p03.webp | LAB | DFN | {P}, Mira | Above the bench floats a luminous teal hologram of a heart with its chambers and delicate valve flaps visible, joined to a loop of vessels that narrow into a fine branching capillary web; soft light flows one way around the loop; no labels. {P} and Mira trace it with their eyes. App overlay: flow path. |
| ch10-s3-p04 | assets/art/ch10/ch10-s3-p04.webp | HIST | HIST | William Harvey | 1628 London. William Harvey (50, dark hair, pointed beard and moustache, dark doublet) counts pulse beats with a finger on a seated patient's wrist while a pendulum swings beside him, a sheet of faint tally marks on the desk; warm window daylight, one small teal bottle; no writing. |
| ch10-s3-p05 | assets/art/ch10/ch10-s3-p05.webp | HIST | HIST | Marcello Malpighi | 1661 Bologna. Marcello Malpighi (33, dark brown hair, thin moustache) at his microscope, with a prepared frog lung showing the tiny connecting vessels between larger vessels; warm window light, one small teal bottle; non-gory. |
| ch10-s3-p06 | assets/art/ch10/ch10-s3-p06.webp | LAB | DFN | {P}, Mira | Physiology bench payoff. {P} smiles with two fingers on his own wrist, checking his pulse, the stethoscope and heart specimen nearby; Mira holds her blank teal tablet. App overlay: named terms (circulation, valves, arteries, veins, capillaries). |

#### Story Panels · Shift X.4 · Breaking Food Down (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch10-s4-p01 | assets/art/ch10/ch10-s4-p01.webp | LAB | DFN | {P}, Mira | Physiology bench with a dish of food beside the tank. The big Organism in the tank looks fed but its glow stays dim and patchy. {P} and Mira look concerned. App overlay: status (NUTRIENTS ABSORBED: LOW). |
| ch10-s4-p02 | assets/art/ch10/ch10-s4-p02.webp | LAB | DFN | Pip, {P}, Mira | Bench demo. Pip grinds food in a mortar, insisting chewing is enough to make food usable. Test tubes of starch solution and a white iodine spot tile sit on the bench; {P} looks doubtful; Mira is unimpressed with Pip. App overlay: iodine colour results. |
| ch10-s4-p03 | assets/art/ch10/ch10-s4-p03.webp | LAB | DFN | {P}, Mira | Above the bench floats a luminous hologram of a folded gut wall covered in finger-like villi, with tiny glowing nutrient specks passing through the villi into fine vessels; no labels. {P} and Mira study it. App overlay: enzyme curves. |
| ch10-s4-p04 | assets/art/ch10/ch10-s4-p04.webp | HIST | HIST | Lazzaro Spallanzani | 1780s Italian study. Lazzaro Spallanzani (about 55, grey hair, clean-shaven, dark clerical coat) draws a small sponge on a thread from a glass jar holding a calm crow, and squeezes it into a small glass dish; warm window light, one small teal bottle; the bird is calm and unharmed; no text. |
| ch10-s4-p05 | assets/art/ch10/ch10-s4-p05.webp | HIST | HIST | William Beaumont, Alexis St Martin, Ivan Pavlov | Paired composition of two adjoining historical scenes. Left, 1820s–1830s frontier Michigan: William Beaumont (about 45, dark brown hair, sideburns, dark coat) sits at a table with Alexis St Martin (about 25, dark hair, plain shirt), observing a small dish of food samples; no wound shown. Right, 1890s St Petersburg: Ivan Pavlov (about 45, full brown beard, dark suit) stands beside a calm dog near feeding bowls and glass collecting tubes. Warm light, one small teal bottle in each scene; papers blank. |
| ch10-s4-p06 | assets/art/ch10/ch10-s4-p06.webp | LAB | DFN | {P}, Mira | Physiology bench payoff. Tubes and the microscope with a villi slide on the bench; {P} smiles; Mira holds her blank teal tablet with a rare faint approving look. App overlay: named terms (digestion, digestive enzymes, absorption, villi). |

### 11.10 Chapter XI · Out of Water & Holding Steady — Key Art, Specimen Drawer & Story Panels (33 slots)

*Added 2026-12-30 (America/New_York), before any Chapter XI art is painted. Derived from the Master Script's Chapter XI beats (XI · Out of Water & Holding Steady), Art Plan §2.4 and §5.11, the refs/ character guide, shipped canon, the §11.8 character locks, and the §11.1(5) scene-and-mood vs. app-overlay rule.*

**Slot count note.** Chapter XI has **four** Shifts in the Master Script (XI.1 *Standing Up and Pulling*, XI.2 *Water on Land*, XI.3 *Holding Temperature*, XI.4 *Slow Signals: Hormones and Cell Signalling*). Its full set is therefore **33 slots**: opening + closing key art (2), Shift thumbnails (4), Specimen Drawer plates (3) and story panels (24 = 6 per Shift). The planned art-bank total becomes **274**.

**Chapter XI conventions.**
- Setting for every LAB panel: the Tidewell **savanna deck** (a dry, open deck of pale sand and golden grass under the glass dome, scattered rocks and a low acacia-like tree, a long wooden bench holding bone specimens, a joint model with elastic "muscle" bands, a kidney specimen in a shallow tray, thermometers, glass tubes of warm water, a potted plant and trays of seedlings under a lamp, glass walls looking out into the biodome). Calm, clinical, **non-gory**: specimens intact or neatly prepared.
- Lighting: the opening is **dawn** and the closing is **sunset**, both warm daylight (DAY) with cool teal glass reflections and crisp readable shadows. Story panels and thumbnails are night-watch scenes lit **DFN** (cool teal-navy fill and rim light, warm amber practical lamps, no crushed blacks, never washed out), unless a beat names day or night on the deck.
- Overlay rule (§11.1(5)) applied from the start: paintings carry characters, mood, and one clear physical prop or sculptural hologram. Lever diagrams, sliding-filament detail, nephron flow paths, calibration curves, salt gradients, feedback-loop diagrams, metabolic scaling graphs, glucose curves and status readouts are rendered as vector app overlays, never painted. Painted holograms may show a sculptural shape (a skeleton, a joint with muscle bands, a kidney with a long loop, a feedback ring of plain glowing shapes, a seedling) with plain glowing flow lines, never labels, letters, numbers or arrows with text.
- Cast: {P} (blue hair, sand vest; the ONLY blue hair), Mira (dark bun, olive jacket; never smiles in story panels except the rare faint approving look allowed in a payoff), Pip (messy sandy-brown hair, oversized cream lab coat over teal waders, blank pastel sticky notes; no glasses, no jacket). Charlie and The Grinder do not appear in the Chapter XI script, so they are not cast here; their §11.8 locks stand for later chapters.
- **Clothing check:** all modern clothing is completely plain and unadorned. No star patches, badges, emblems or printed tags on vests, jackets or sleeves. Pip is framed so his teal waders are visible beneath the open cream coat.
- **Exact cast per panel:** every prompt opens with "Exactly N people in this image:" and names only the characters in that panel, followed by "No other people".
- Six-panel structure per Shift, as before: p01 Crisis hook · p02 Pip's wrong assumption + bench demo · p03 Hologram mechanism · p04–p05 Discovery Story panels (historical-only) · p06 Name & payoff.
- **Discovery Story allocation (decision).** The §5.11 Discovery File column lists subjects per Shift but not three plates, so the three Specimen Drawer plates are: **ch11-sd1 = Mary Anning, Lyme Regis** (XI.1); **ch11-sd2 = Claude Bernard's fasting rabbits, 1840s** (XI.2); **ch11-sd3 = Bayliss and Starling, 1902** (XI.4).
  - XI.1 p04 = Mary Anning (plate subject repeated as a story panel, as Galileo was in Chapter X); XI.1 p05 = Tiktaalik, Ellesmere Island, 2004.
  - XI.2 p04 = Bernard's fasting rabbits, 1840s; XI.2 p05 = Bernard's internal environment, with Walter Cannon (paired composition).
  - XI.3 p04 = Bernard and Cannon on steady internal conditions (paired composition); XI.3 p05 = Kleiber's scaling, 1932.
  - XI.4 p04 = Banting and Best, Toronto, 1921; XI.4 p05 = Darwin and his son Francis, 1880, with Frits Went, 1928 (paired composition). Bayliss and Starling stay on the plate ch11-sd3.
- Historical panels are historical-only: no Tidewell, no modern cast, no {P} references; correct sex, age (hair colour stated), era and setting; papers blank or faint unlabelled sketches only. Historical panels stay non-gory: animals calm and unharmed, no wounds, no dissection shown.
- Hidden tardigrade (Chapter XI, one): tiny and easy to miss on the kidney specimen tray in ch11-open.
- Every slot: 4:3, 1152×864 WebP, zero crop, zero text, letters, numbers, labels or logos.

#### Key Art & Specimen Drawer Plates (9 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch11-open | assets/art/ch11/ch11-open.webp | LAB | DAY | None | The savanna deck at dawn, dry and bright, no people. A long bench holds bone specimens, a joint model with elastic bands, a kidney specimen in a shallow tray, thermometers, and a potted plant leaning toward a lamp. The Organism, a soft translucent blob-like creature with no face, has crawled out of the water onto the sand and slumps. Hidden tardigrade: one tiny translucent tardigrade on the kidney specimen tray. App overlay: status (SUPPORT: NONE · WATER: FALLING · TEMP: DRIFTING). |
| ch11-close | assets/art/ch11/ch11-close.webp | LAB | DAY | None | The Organism, now a land vertebrate, stands on the savanna deck at sunset, warm-bodied, with a translucent cutaway showing its skeleton, kidney and small hormone glands glowing softly teal. Warm sunset light, cool teal glass reflections. No people. |
| ch11-s1-thumb | assets/art/ch11/ch11-s1-thumb.webp | LAB | DFN | None | Close-up on the deck bench: bone and joint specimens (a long bone, a ball-and-socket joint) beside a joint model with two elastic muscle bands, warm lamp and cool teal fill. App overlay: lever model. |
| ch11-s2-thumb | assets/art/ch11/ch11-s2-thumb.webp | LAB | DFN | None | Specimen-photography close-up of a kidney specimen cut lengthwise in a shallow tray, showing the darker outer cortex and the paler inner medulla; non-gory. App overlay: nephron model, calibration curve. |
| ch11-s3-thumb | assets/art/ch11/ch11-s3-thumb.webp | LAB | DFN | None | Insulation test set-up: several glass tubes of warm water, some wrapped in different insulating materials (wool, felt, foil-like silver wrap), each with a plain thermometer with no readable markings. App overlay: feedback loop, countercurrent heat exchange. |
| ch11-s4-thumb | assets/art/ch11/ch11-s4-thumb.webp | LAB | DFN | None | Trays of seedlings bending toward a warm lamp on the deck bench, beside a dish of bacterial colonies that glow teal only where they are crowded together. App overlay: glucose feedback. |
| ch11-sd1 | assets/art/ch11/ch11-sd1.webp | HIST | HIST | Mary Anning | Early 1800s, the beach below the cliffs at Lyme Regis. Mary Anning (about 12, brown hair under a plain bonnet, plain period dress and shawl) kneels beside a large fossil marine-reptile skeleton with a long snout and four paddle limbs exposed in a slab of grey rock; her brother Joseph (about 15, brown hair, plain period clothes) stands nearby holding a small pick; soft daylight, one small teal glass bottle; no writing. |
| ch11-sd2 | assets/art/ch11/ch11-sd2.webp | HIST | HIST | Claude Bernard | 1840s Paris physiology laboratory. Claude Bernard (about 35, dark brown hair, short dark beard, dark frock coat) at a bench with calm rabbits in clean cages, a dish of meat and a dish of greens, and small glass sample dishes of clear and of cloudy liquid; warm window light, one small teal bottle; animals calm and unharmed; papers blank. |
| ch11-sd3 | assets/art/ch11/ch11-sd3.webp | HIST | HIST | William Bayliss, Ernest Starling | 1902 London physiology laboratory. William Bayliss (about 42, dark brown hair, full dark beard, dark suit) and Ernest Starling (about 36, dark hair, neat moustache, white lab coat) at a bench with glass tubing, funnels and a small anaesthetised animal preparation fully covered by cloth except the apparatus, calm and non-gory; warm window light, one small teal bottle; papers blank. |

#### Story Panels · Shift XI.1 · Standing Up and Pulling (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch11-s1-p01 | assets/art/ch11/ch11-s1-p01.webp | LAB | DFN | {P}, Mira | Savanna deck. The Organism has crawled onto the dry sand and slumps flat, unable to hold itself up. {P} crouches beside it, worried; Mira watches closely. App overlay: status (SUPPORT: NONE). |
| ch11-s1-p02 | assets/art/ch11/ch11-s1-p02.webp | LAB | DFN | Pip, {P}, Mira | Bench argument, no model (re-roll composition approved by Alex). No bone or knee model. Pip, mid-argument, pushes his two clenched fists toward each other in the air in front of his chest; {P} demonstrates pulling by flexing one arm, fist drawn up toward the shoulder; Mira watches, skeptical. App overlay: the "muscles only pull" correction. |
| ch11-s1-p03 | assets/art/ch11/ch11-s1-p03.webp | LAB | DFN | {P}, Mira | Above the bench floats a luminous teal hologram of an arm skeleton bending at the elbow, with two glowing muscle bands on opposite sides of the joint, one shortening as the other lengthens; sculptural, no labels. {P} and Mira study it. App overlay: lever and sliding-filament detail. |
| ch11-s1-p04 | assets/art/ch11/ch11-s1-p04.webp | HIST | HIST | Mary Anning, Joseph Anning | Early 1800s Lyme Regis shore. Mary Anning (about 12, brown hair, plain bonnet and shawl) brushes sand from a fossil skeleton in the cliff rock while her brother Joseph (about 15, brown hair) holds a lantern; grey cliffs and sea behind; soft daylight, one small teal bottle. |
| ch11-s1-p05 | assets/art/ch11/ch11-s1-p05.webp | HIST | HIST | Neil Shubin | 2004 Ellesmere Island, Arctic field site. Neil Shubin (about 43, dark brown hair, short beard, red parka) kneels on bare grey rock and brushes a fossil fish skull and fin with wrist-like bones emerging from the stone; cold pale daylight, one small teal flask; no text. |
| ch11-s1-p06 | assets/art/ch11/ch11-s1-p06.webp | LAB | DFN | {P}, Mira | Savanna deck payoff. Bone specimens and the joint model on the bench; {P} smiles and mimes a skating stride with his arms; Mira holds her blank teal tablet. App overlay: named terms (skeleton, joints, levers, antagonistic muscles, sliding filament). |

#### Story Panels · Shift XI.2 · Water on Land (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch11-s2-p01 | assets/art/ch11/ch11-s2-p01.webp | LAB | DFN | {P}, Mira | Savanna deck in dry air. The Organism on the sand looks dull and slightly shrivelled, its glow low; a shallow dish of water beside it is nearly dry. {P} and Mira look concerned. App overlay: status (WATER LOSS: HIGH · WASTE: RISING). |
| ch11-s2-p02 | assets/art/ch11/ch11-s2-p02.webp | LAB | DFN | Pip, {P}, Mira | Bench demo. Pip tips a tray so liquid runs off like a drain, beside the kidney specimen cut lengthwise, insisting the kidney just dumps waste and water together. {P} looks doubtful; Mira is unimpressed with Pip. |
| ch11-s2-p03 | assets/art/ch11/ch11-s2-p03.webp | LAB | DFN | {P}, Mira | Above the bench floats a luminous teal hologram of a kidney cross-section with one sculptural nephron: a round filter knot leading into a long hairpin loop dipping deep and back up; soft glowing flow lines; no labels. {P} and Mira study it. App overlay: nephron flow, reabsorption, calibration curve. |
| ch11-s2-p04 | assets/art/ch11/ch11-s2-p04.webp | HIST | HIST | Claude Bernard | 1840s Paris. Claude Bernard (about 35, dark brown hair, short dark beard, dark frock coat) compares two small glass dishes, one of clear liquid and one of cloudy liquid, beside calm rabbits in cages, one eating greens; warm window light, one small teal bottle; animals unharmed. |
| ch11-s2-p05 | assets/art/ch11/ch11-s2-p05.webp | HIST | HIST | Claude Bernard, Walter Cannon | Paired composition of two adjoining historical scenes. Left, 1860s Paris study: Claude Bernard (about 50, dark hair greying at the temples, full dark beard, dark coat) sits among glassware and calm animal cages, thoughtful. Right, about 1926 Harvard study: Walter Cannon (about 55, grey hair, neat grey moustache, dark suit) at a desk with a physiological recording drum showing only a plain wavy trace; warm light, one small teal bottle in each scene; papers blank. |
| ch11-s2-p06 | assets/art/ch11/ch11-s2-p06.webp | LAB | DFN | {P}, Mira | Savanna deck payoff. Kidney specimen and a row of colourimeter tubes with a deepening colour series on the bench; {P} smiles; Mira holds her blank teal tablet. App overlay: named terms (excretion, osmoregulation, nephron, selective reabsorption). |

#### Story Panels · Shift XI.3 · Holding Temperature (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch11-s3-p01 | assets/art/ch11/ch11-s3-p01.webp | LAB | DFN | {P}, Mira | Cold night on the savanna deck, day-for-night. The Organism on the sand shivers faintly, its glow uneven; frost-pale light on the rocks. {P} hugs his arms, cold; Mira watches the Organism closely. App overlay: status (BODY TEMP: DRIFTING). |
| ch11-s3-p02 | assets/art/ch11/ch11-s3-p02.webp | LAB | DFN | Pip, {P}, Mira | Bench demo with insulated warm-water tubes. Pip stands arms wide beside the tubes, insisting warm-blooded means always hot no matter what. {P} rubs his arms as if shivering, questioning; Mira raises an eyebrow. |
| ch11-s3-p03 | assets/art/ch11/ch11-s3-p03.webp | LAB | DFN | {P}, Mira | Above the bench floats a luminous hologram of the Organism as a land vertebrate with a soft glowing ring of plain shapes circling from its skin to its core and back, suggesting a control loop; no labels, no arrows with text. {P} and Mira study it. App overlay: negative-feedback loop, scaling graph. |
| ch11-s3-p04 | assets/art/ch11/ch11-s3-p04.webp | HIST | HIST | Claude Bernard, Walter Cannon | Paired composition of two adjoining historical scenes. Left, 1860s Paris: Claude Bernard (about 50, dark hair greying at the temples, full dark beard, dark coat) in his laboratory among glassware. Right, 1920s Harvard: Walter Cannon (about 55, grey hair, neat grey moustache, dark suit) beside a calm cat resting in a warm box, observing it; warm light, one small teal bottle in each scene; papers blank. |
| ch11-s3-p05 | assets/art/ch11/ch11-s3-p05.webp | HIST | HIST | Max Kleiber | 1932 California animal nutrition laboratory. Max Kleiber (about 39, dark brown hair, clean-shaven, white lab coat) stands between a small calm rat in a glass chamber and a calm cow in a stall, comparing them; warm light, one small teal bottle; animals unharmed; papers blank. |
| ch11-s3-p06 | assets/art/ch11/ch11-s3-p06.webp | LAB | DFN | {P}, Mira | Savanna deck payoff. Insulated tubes and plain thermometers on the bench; {P} smiles; Mira holds her blank teal tablet with a rare faint approving look. App overlay: named terms (negative feedback, set point, thermoregulation). |

#### Story Panels · Shift XI.4 · Slow Signals: Hormones and Cell Signalling (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch11-s4-p01 | assets/art/ch11/ch11-s4-p01.webp | LAB | DFN | {P}, Mira | Savanna deck after feeding. A dish of food sits by the Organism, now a small land vertebrate, which looks sluggish, its glow flaring unevenly in patches as if its organs act out of sync. {P} and Mira look concerned. App overlay: status (COORDINATION: POOR · BLOOD GLUCOSE: HIGH). |
| ch11-s4-p02 | assets/art/ch11/ch11-s4-p02.webp | LAB | DFN | Pip, {P}, Mira | Bench demo, tight close-up (round 21 re-spec). Tight close-up of the seedling tray, the shoots clearly curving toward a warm lamp on one side; Pip may be out of frame or shown only as a hand. The bend is the point; the app overlay can add the arrow. |
| ch11-s4-p03 | assets/art/ch11/ch11-s4-p03.webp | LAB | DFN | {P}, Mira | Above the bench floats a luminous teal hologram of a branching vessel carrying small glowing messenger shapes to distant cells, where they fit into matching receptor shapes on the cell surfaces; sculptural, no labels. {P} and Mira study it. App overlay: glucose feedback curves. |
| ch11-s4-p04 | assets/art/ch11/ch11-s4-p04.webp | HIST | HIST | Frederick Banting, Charles Best | 1921 Toronto laboratory. Frederick Banting (about 30, dark brown hair, clean-shaven, white lab coat) and Charles Best (about 22, dark hair, clean-shaven, white lab coat) work at a bench with glass flasks, ice and a calm dog resting nearby, unharmed; warm window light, one small teal bottle; papers blank. |
| ch11-s4-p05 | assets/art/ch11/ch11-s4-p05.webp | HIST | HIST | Charles Darwin, Francis Darwin, Frits Went | Paired composition of two adjoining historical scenes. Left, 1880 English study: Charles Darwin (about 71, bald crown, full white beard, dark coat) and his son Francis Darwin (about 32, brown hair, full brown beard, dark coat) observe grass seedlings in small pots, some with tiny dark caps over their tips, bending toward a window. Right, 1928 Dutch laboratory: Frits Went (about 25, dark hair, clean-shaven, white lab coat) places tiny agar blocks on cut seedling tips under a dim lamp. Warm light, one small teal bottle in each scene; papers blank. |
| ch11-s4-p06 | assets/art/ch11/ch11-s4-p06.webp | LAB | DFN | {P}, Mira | Savanna deck payoff, macro side close-up (re-roll composition approved by Alex). Macro close-up from the side of a few seedlings in a pot, their stems clearly arched and curved like hooks toward a warm lamp at the frame edge (phototropism); the dish of crowded bacterial colonies glowing teal may sit beside the pot; no people. The bend is the point; the app overlay can add the arrow. App overlay: named terms (hormone, receptor, feedback control, quorum sensing). |

### 11.11 Chapter XII · Fast Signals — Key Art, Specimen Drawer & Story Panels (33 slots)

*Added 2026-12-30 (America/New_York), before any Chapter XII art is painted. Derived from the Master Script's Chapter XII beats (XII · Fast Signals), Art Plan §2.4 and §5.12, the refs/ character guide, shipped canon, the §11.8 character locks, and the §11.1(5) scene-and-mood vs. app-overlay rule.*

**Slot count note.** Chapter XII has **four** Shifts in the Master Script (XII.1 *Frog Legs and the Spike*, XII.2 *Synapses*, XII.3 *Senses and the Control Room*, XII.4 *Learning and Behaviour*). Its full set is therefore **33 slots**: opening + closing key art (2), Shift thumbnails (4), Specimen Drawer plates (3) and story panels (24 = 6 per Shift). The planned art-bank total becomes **307**.

**Chapter XII conventions.**
- Setting: the Master Script places the opening art in a dim **Tidewell neuro lab** (oscilloscope with a glowing green trace, a squid specimen in a tray, reflex hammer, model brain, a choice chamber with small invertebrates) and the story beats on the **savanna deck**. Decision: the opening key art, the thumbnails and the bench-demo and hologram panels (p02, p03, p06) use the dim neuro lab; the crisis hooks (p01) and the closing key art play on the savanna deck, where the predator's shadow falls. The neuro lab is a night-watch room of dark teal glass, wooden benches, brass lamps and specimen shelves, calm and clinical.
- The Organism in Chapter XII is the small translucent land vertebrate established in ch11-close (four legs, a head, no cartoon face; eyes only as natural animal eyes, never cute or exaggerated), with a faint teal inner glow.
- Lighting: all Chapter XII key art, thumbnails and LAB panels are night-watch scenes lit **DFN** (cool teal-navy fill and rim light, warm amber practical lamps, no crushed blacks, never washed out). Historical panels use the light of their own era and place.
- Overlay rule (§11.1(5)) applied from the start: paintings carry characters, mood, and one clear physical prop or sculptural hologram. Oscilloscope traces, spike and threshold graphs, ion-flow detail, summation diagrams, blind-spot maps, reflex-arc paths, choice-chamber counts and status readouts are rendered as vector app overlays, never painted. A painted oscilloscope may show one plain glowing green curve with no grid numbers, labels or scales. Painted holograms may show sculptural shapes (a neurone with bead-like myelin segments, a synaptic gap with small glowing messenger spheres, a brain and spinal cord with a plain glowing path, a gull chick and bill) with plain glowing flow lines, never labels, letters, numbers or arrows with text.
- Cast: {P} (blue hair, sand vest; the ONLY blue hair), Mira (dark bun, olive jacket; never smiles in story panels except the rare faint approving look allowed in a payoff), Pip (messy sandy-brown hair, oversized cream lab coat over teal waders, blank pastel sticky notes; no glasses, no jacket). Charlie and The Grinder do not appear in the Chapter XII script, so they are not cast here; their §11.8 locks stand for later chapters.
- **Clothing check:** all modern clothing is completely plain and unadorned. No star patches, badges, emblems or printed tags on vests, jackets or sleeves. Pip is framed so his teal waders are visible beneath the open cream coat.
- **Exact cast per panel:** every prompt opens with "Exactly N people in this image:" and names only the characters in that panel, followed by "No other people".
- Six-panel structure per Shift, as before: p01 Crisis hook · p02 Pip's wrong assumption + bench demo · p03 Hologram mechanism · p04–p05 Discovery Story panels (historical-only) · p06 Name & payoff.
- **Discovery Story allocation (decision).** The §5.12 Discovery File column lists Galvani, Loewi, Müller and Tinbergen, so the three Specimen Drawer plates are: **ch12-sd1 = Luigi Galvani's frog-leg apparatus, 1780s** (XII.1); **ch12-sd2 = Otto Loewi's two-heart experiment, 1921** (XII.2); **ch12-sd3 = Niko Tinbergen's gull chicks** (XII.4). Müller appears in story panel XII.3 p04.
  - XII.1 p04 = Galvani and Volta (paired composition); XII.1 p05 = Hodgkin and Huxley, 1952.
  - XII.2 p04 = Loewi's dream and two-heart experiment, 1921; XII.2 p05 = Sherrington, 1897.
  - XII.3 p04 = Müller, 1826; XII.3 p05 = Cajal and Golgi, 1906 (paired composition).
  - XII.4 p04 = Tinbergen's gull chicks; XII.4 p05 = Siffre in the Scarasson cave, 1962. Hamilton (BONUS) is not painted.
- Historical panels are historical-only: no Tidewell, no modern cast, no {P} references; correct sex, age (hair colour stated), era and setting; papers blank or faint unlabelled sketches only. Historical panels stay non-gory: animals calm, no wounds, no dissection shown; prepared specimens are intact and clean.
- Hidden tardigrade (Chapter XII, one): tiny and easy to miss in the choice chamber in ch12-open.
- Every slot: 4:3, 1152×864 WebP, zero crop, zero text, letters, numbers, labels or logos.

#### Key Art & Specimen Drawer Plates (9 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch12-open | assets/art/ch12/ch12-open.webp | LAB | DFN | None | A dim Tidewell neuro lab at night, no people. A bench holds an oscilloscope with one plain glowing green curve, a squid specimen resting in a shallow tray, a reflex hammer, a model brain, and a choice chamber with small woodlice. Hidden tardigrade: one tiny translucent tardigrade inside the choice chamber. App overlay: status (RESPONSE TIME: TOO SLOW). |
| ch12-close | assets/art/ch12/ch12-close.webp | LAB | DFN | None | The savanna deck at night. A predator's shadow falls across the sand and the Organism, a small translucent land vertebrate, springs away instantly; a glowing teal nerve pathway runs through its translucent body from eye to brain to muscle, the myelinated sections lit brighter. No people. |
| ch12-s1-thumb | assets/art/ch12/ch12-s1-thumb.webp | LAB | DFN | None | Close-up on the neuro-lab bench: a Galvani-style apparatus of brass hooks and rods holding a prepared pair of frog legs, beside a small early battery of stacked metal discs, and a dropped-ruler reaction test ruler; warm lamp, cool teal fill; non-gory. App overlay: spike model, ruler reaction timer. |
| ch12-s2-thumb | assets/art/ch12/ch12-s2-thumb.webp | LAB | DFN | None | Specimen-style close-up of Loewi's two-heart set-up: two small glass chambers, each holding a calm frog heart, joined by a glass tube; non-gory. App overlay: summation. |
| ch12-s3-thumb | assets/art/ch12/ch12-s3-thumb.webp | LAB | DFN | None | Close-up of a model brain beside a cutaway eye model and a reflex hammer on the bench, warm lamp and cool teal fill. App overlay: blind-spot map, reflex arc. |
| ch12-s4-thumb | assets/art/ch12/ch12-s4-thumb.webp | LAB | DFN | None | Close-up of a choice chamber with a damp dark side and a dry light side, realistic woodlice gathered on the damp side. App overlay: counts over time. |
| ch12-sd1 | assets/art/ch12/ch12-sd1.webp | HIST | HIST | Luigi Galvani | 1780s Bologna laboratory. Luigi Galvani (about 50, powdered grey wig, dark coat) at a bench where a brass hook holds a prepared pair of frog legs beside an electrostatic machine with a glass disc; a small spark jumps at the machine; warm candlelight, one small teal bottle; specimens clean and non-gory; papers blank. |
| ch12-sd2 | assets/art/ch12/ch12-sd2.webp | HIST | HIST | Otto Loewi | 1921 Graz physiology laboratory at night. Otto Loewi (about 48, dark hair, neat dark moustache, white lab coat) leans over two small glass chambers holding frog hearts, joined by a tube, with a fine electrode; warm lamp, one small teal bottle; non-gory; papers blank. |
| ch12-sd3 | assets/art/ch12/ch12-sd3.webp | HIST | HIST | Niko Tinbergen | 1950s North Sea sand dunes. Niko Tinbergen (about 45, light brown hair, clean-shaven, plain field jacket) crouches beside a herring-gull nest watching downy grey-brown chicks peck at the red spot on an adult gull's yellow bill; soft daylight, one small teal flask; no text. |

#### Story Panels · Shift XII.1 · Frog Legs and the Spike (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch12-s1-p01 | assets/art/ch12/ch12-s1-p01.webp | LAB | DFN | {P}, Mira | Savanna deck at night. A predator's shadow sweeps across the sand; the Organism, a small translucent land vertebrate, is still frozen in place, reacting too late, its glow dim. {P} and Mira look alarmed. App overlay: status (SIGNAL DELAY: HIGH). |
| ch12-s1-p02 | assets/art/ch12/ch12-s1-p02.webp | LAB | DFN | Pip, {P}, Mira | Neuro-lab bench demo. Pip pours water through a thin glass tube into a model muscle, insisting nerves carry fluid like tiny pipes. {P} points at the Galvani-style frog-leg apparatus with its brass hooks, questioning; Mira raises an eyebrow. |
| ch12-s1-p03 | assets/art/ch12/ch12-s1-p03.webp | LAB | DFN | {P}, Mira | Above the bench floats a luminous teal hologram of a long neurone whose axon is wrapped in bead-like myelin segments, with a bright pulse of light leaping from gap to gap along it; sculptural, no labels. {P} and Mira study it. App overlay: spike model, threshold, ion flow. |
| ch12-s1-p04 | assets/art/ch12/ch12-s1-p04.webp | HIST | HIST | Luigi Galvani, Alessandro Volta | Paired composition of two adjoining historical scenes. Left, 1780s Bologna: Luigi Galvani (about 50, powdered grey wig, dark coat) watches a prepared frog leg twitch on a brass hook beside an electrostatic machine. Right, 1790s Pavia: Alessandro Volta (about 50, powdered grey hair, dark coat) stacks discs of two different metals separated by damp cloth into an early battery. Warm candlelight, one small teal bottle in each scene; non-gory; papers blank. |
| ch12-s1-p05 | assets/art/ch12/ch12-s1-p05.webp | HIST | HIST | Alan Hodgkin, Andrew Huxley | 1952 Cambridge and Plymouth physiology laboratory. Alan Hodgkin (about 38, dark brown hair, clean-shaven, white lab coat) and Andrew Huxley (about 35, dark hair, clean-shaven, white lab coat) work at a bench with a squid specimen in a shallow dish, fine glass electrodes and an oscilloscope showing one plain glowing curve; warm lamp, one small teal bottle; non-gory; papers blank. |
| ch12-s1-p06 | assets/art/ch12/ch12-s1-p06.webp | LAB | DFN | {P}, Mira | Neuro-lab payoff. The frog-leg apparatus and a dropped ruler on the bench; {P} smiles in a goalie-ready crouch; Mira holds her blank teal tablet. App overlay: named terms (resting potential, action potential, threshold, myelin). |

#### Story Panels · Shift XII.2 · Synapses (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch12-s2-p01 | assets/art/ch12/ch12-s2-p01.webp | LAB | DFN | {P}, Mira | Savanna deck at night. The Organism, a small translucent land vertebrate, tries to move but its limbs lag, faint teal pulses fading out along its body before reaching the muscles. {P} and Mira look concerned. App overlay: status (HANDOFF: FAILING). |
| ch12-s2-p02 | assets/art/ch12/ch12-s2-p02.webp | LAB | DFN | Pip, {P}, Mira | Neuro-lab bench demo. Pip presses two wire ends together so a small spark jumps between them, insisting nerves touch end to end and the spark jumps straight across. {P} looks doubtful beside Loewi's two-heart set-up; Mira is unimpressed with Pip. |
| ch12-s2-p03 | assets/art/ch12/ch12-s2-p03.webp | LAB | DFN | {P}, Mira | Above the bench floats a luminous teal hologram of a synaptic gap between two nerve endings: small glowing messenger spheres drift across the gap from one side and settle into matching receptor shapes on the other; sculptural, no labels. {P} and Mira study it. App overlay: summation, excitatory and inhibitory inputs. |
| ch12-s2-p04 | assets/art/ch12/ch12-s2-p04.webp | HIST | HIST | Otto Loewi | 1921 Graz, night. Otto Loewi (about 48, dark hair, neat dark moustache) in a dressing gown at his bedside desk, writing quickly by lamplight on a blank sheet, then, in the same night scene, the laboratory bench with the two-heart set-up glimpsed beyond; one small teal bottle; non-gory; papers blank. |
| ch12-s2-p05 | assets/art/ch12/ch12-s2-p05.webp | HIST | HIST | Charles Sherrington | 1897 Liverpool physiology laboratory. Charles Sherrington (about 40, dark brown hair, neat dark moustache, dark suit) studies a calm dog resting on a padded table, observing its reflexes with a small hammer; warm window light, one small teal bottle; animal calm and unharmed; papers blank. |
| ch12-s2-p06 | assets/art/ch12/ch12-s2-p06.webp | LAB | DFN | {P}, Mira | Neuro-lab payoff. Loewi's two-heart set-up on the bench; {P} smiles and taps a rhythm with two fingers like a drummer passing a cue; Mira holds her blank teal tablet with a rare faint approving look. App overlay: named terms (synapse, neurotransmitter, summation). |

#### Story Panels · Shift XII.3 · Senses and the Control Room (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch12-s3-p01 | assets/art/ch12/ch12-s3-p01.webp | LAB | DFN | {P}, Mira | Savanna deck at night. A small predator shape lurks at the edge of the frame while the Organism, a small translucent land vertebrate, faces the wrong way, unaware; a fallen twig touches its flank and it reacts slowly. {P} and Mira look worried. App overlay: status (AWARENESS: PARTIAL). |
| ch12-s3-p02 | assets/art/ch12/ch12-s3-p02.webp | LAB | DFN | Pip, {P}, Mira | Neuro-lab bench demo. Pip holds the cutaway eye model up and gestures broadly, insisting the eye sees everything in front of it perfectly. {P} holds up a plain card with one cross and one dot (simple shapes only), questioning; Mira raises an eyebrow. |
| ch12-s3-p03 | assets/art/ch12/ch12-s3-p03.webp | LAB | DFN | {P}, Mira | Neuro-lab bench, scene re-spec (round 23). {P} sits at the bench and jerks one hand back from a hot spot, the warm glass of a lit bench lamp he has just touched, startled, the hand pulled away in mid-motion; Mira watches the reflex. No painted nerve path and no reflex-loop hologram. App overlay: draws the reflex loop (fingertip to spinal cord and back to the arm muscle), plus blind-spot map. |
| ch12-s3-p04 | assets/art/ch12/ch12-s3-p04.webp | HIST | HIST | Johannes Peter Müller | 1826 Bonn study. Johannes Peter Müller (about 25, dark brown hair, clean-shaven, dark coat) sits with eyes closed, gently pressing a fingertip on one closed eyelid, noticing the sensation of light; warm lamp, one small teal bottle; papers blank. |
| ch12-s3-p05 | assets/art/ch12/ch12-s3-p05.webp | HIST | HIST | Santiago Ramón y Cajal, Camillo Golgi | Paired composition of two adjoining historical scenes. Left, about 1906 Madrid: Santiago Ramón y Cajal (about 54, dark hair, full dark beard, dark suit) at a microscope with blank slides showing faint branching cell shapes. Right, about 1906 Pavia: Camillo Golgi (about 63, grey hair, full grey beard, dark suit) at a microscope with slides showing a faint dense dark network. Warm light, one small teal bottle in each scene; papers blank. |
| ch12-s3-p06 | assets/art/ch12/ch12-s3-p06.webp | LAB | DFN | {P}, Mira | Neuro-lab payoff. The eye model, reflex hammer and plain blind-spot card on the bench; {P} smiles, glancing sideways as if reading the play through peripheral vision; Mira holds her blank teal tablet. App overlay: named terms (receptors, blind spot, reflex arc, central nervous system). |

#### Story Panels · Shift XII.4 · Learning and Behaviour (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch12-s4-p01 | assets/art/ch12/ch12-s4-p01.webp | LAB | DFN | {P}, Mira | Savanna deck at night. The Organism, a small translucent land vertebrate, wanders indecisively between a sheltered rock hollow and open sand, its glow flickering unevenly. {P} and Mira watch, concerned. App overlay: status (DECISIONS: RANDOM). |
| ch12-s4-p02 | assets/art/ch12/ch12-s4-p02.webp | LAB | DFN | Pip, {P}, Mira | Neuro-lab bench demo with the choice chamber. Pip waves a hand vaguely over the chamber, insisting animals just wander and end up somewhere. {P} points at the realistic woodlice gathered on the damp side, questioning; Mira is unimpressed with Pip. |
| ch12-s4-p03 | assets/art/ch12/ch12-s4-p03.webp | LAB | DFN | {P}, Mira | Above the bench floats a luminous hologram: on one side a downy gull chick pecking at a red spot on a gull's bill, on the other a small glowing ring of plain shapes suggesting a daily cycle; sculptural, no labels. {P} and Mira study it. App overlay: habituation, circadian rhythm. |
| ch12-s4-p04 | assets/art/ch12/ch12-s4-p04.webp | HIST | HIST | Niko Tinbergen | 1950s North Sea dunes. Niko Tinbergen (about 45, light brown hair, clean-shaven, plain field jacket) lies low in the sand watching herring-gull chicks peck at the red spot on a cardboard gull-head model with a yellow bill; soft daylight, one small teal flask; no text. |
| ch12-s4-p05 | assets/art/ch12/ch12-s4-p05.webp | HIST | HIST | Michel Siffre | 1962 Scarasson cave, underground camp. Michel Siffre (about 23, dark brown hair, short dark beard, plain caving clothes and helmet with a lamp) sits at a small camp table inside a canvas tent in the dark cave, a simple camp bed nearby, no clock visible; warm lamp glow with cool cave shadows, readable rock walls, one small teal flask; papers blank. |
| ch12-s4-p06 | assets/art/ch12/ch12-s4-p06.webp | LAB | DFN | {P}, Mira | Neuro-lab payoff. The choice chamber with woodlice on the damp side on the bench; {P} smiles; Mira holds her blank teal tablet with a rare faint approving look. App overlay: named terms (innate behaviour, learned behaviour, habituation, circadian rhythm). |

---

### 11.12 Chapter XIII · The Arms Race — Key Art, Specimen Drawer & Story Panels (26 slots)

*Added 2026-12-30 (America/New_York), round 23, before any Chapter XIII art is painted. Derived from the Master Script's Chapter XIII beats (XIII · The Arms Race), Art Plan §2.4 and §5.13, the refs/ character guide, shipped canon, and the §11.1(5) scene-and-mood vs. app-overlay rule.*

**Slot count note.** Chapter XIII has **3** Shifts in the Master Script (XIII.1 *Walls and Alarms*, XIII.2 *Self, Not-Self and Memory*, XIII.3 *Infection and Resistance*). Its full set is therefore **26 slots**, the same structure as Chapters VI and VIII: opening + closing key art (2), Shift thumbnails (3), Specimen Drawer plates (3) and story panels (18 = 6 per Shift). With §11.13 the planned art-bank total becomes **367**.

**Chapter XIII conventions.**
- Setting: the Master Script places the opening art at a teaching **biosafety-style bench** (agar plates, incubator, microscope, blood-smear slides) with Spore peeking from behind the incubator. Decision: the opening key art, the thumbnails, and the bench-demo, hologram and payoff panels (p02, p03, p06) use a dim Tidewell teaching biosafety bench at night watch: dark teal glass, wooden benches, brass lamps, a small incubator cabinet, stacked agar plates, a microscope and slide boxes, calm and clinical. The crisis hooks (p01) and the closing key art play on the savanna deck, where the Organism lives. The bench is a teaching set only: plates are shown as finished, observed results; no culturing steps, swabs or procedures are depicted.
- **Spore (new cast, Chapter XIII lead).** No model sheet exists yet; this section is Spore's lock until one is drawn. **Round 24 correction:** the Master Script describes Spore only as a "cheerful shape-shifting troublemaker" that "changes colour and shape between panels" and never gives it a face, eyes or a smile. The standing rules (never cartoonish; no faces or eyes on creatures or models) therefore apply in full. Spore is a small, glossy, semi-translucent living blob about the size of a grapefruit, softly luminous from within, with a smooth, completely featureless surface: **no face, no eyes, no mouth, no smile, no expression marks of any kind**, and never big-eyed, mascot-like or toyish. Spore shows its mood only through **colour, inner glow and shape**: a soft, changeable outline that can stretch, flatten, swell, pulse brighter or sprout rounded lobes. Spore changes colour and shape between panels: **ch13-open coral-peach, rounded, warm steady glow; XIII.1 lime-green, stretched thin as it slips through a scrape; XIII.2 violet, slightly lobed; XIII.3 amber-gold, spiky-edged; ch13-close teal-rose, flattened and still present, glow still bright.** Spore is never realistic, gross or frightening, and is never drawn as a real microbe. Real microbes, colonies and blood cells are painted realistically and never have faces. Prompt wording for every Spore appearance: "Spore is a glossy translucent blob with a smooth featureless surface, no face, no eyes, no mouth; its mood shows only through colour, glow and shape."
- The Organism in Chapter XIII is the small translucent land vertebrate established in ch11-close and ch12-close (four legs, a head, no cartoon face; eyes only as natural animal eyes), with a faint teal inner glow. When ill it looks duller and droops slightly, never wounded or gory; a "scrape" is shown only as a small pale scuff on the skin.
- Lighting: all Chapter XIII key art, thumbnails and LAB panels are night-watch scenes lit **DFN** (cool teal-navy fill and rim light, warm amber practical lamps, no crushed blacks, never washed out). Historical panels use the light of their own era and place.
- Overlay rule (§11.1(5)) applied from the start: paintings carry characters, mood, and one clear physical prop or sculptural hologram. Cell counts, barrier and inflammation diagrams, shape-matching and clonal-selection diagrams, antibody graphs, zone diameters, resistance-over-generations curves and status readouts are rendered as vector app overlays, never painted. Painted holograms may show sculptural shapes (a skin barrier with a few defenders, a lymphocyte with matching and non-matching antigen shapes, plates with clear zones) with plain glowing flow lines, never labels, letters, numbers or arrows with text. Plates, slides and instrument faces carry no markings, dials or writing.
- Cast: {P} (blue hair, sand vest; the ONLY blue hair), Mira (dark bun, olive jacket; never smiles in story panels except the rare faint approving look allowed in a payoff), Pip (messy sandy-brown hair, oversized cream lab coat over teal waders, blank pastel sticky notes; no glasses, no jacket), Spore (see lock above). Charlie, The Leak, The Drain and The Grinder do not appear in the Chapter XIII script, so they are not cast here.
- **Clothing check:** all modern clothing is completely plain and unadorned. No star patches, badges, emblems or printed tags on vests, jackets or sleeves. Mira wears a long-sleeved olive jacket with arms fully covered, plain fabric. Pip is framed so his teal waders are visible beneath the open cream coat.
- **Exact cast per panel:** every prompt opens with "Exactly N people in this image:" and names only the characters in that panel (Spore counted separately as a creature), followed by "No other people".
- Six-panel structure per Shift, as before: p01 Crisis hook · p02 Pip's wrong assumption + bench demo · p03 Hologram mechanism · p04–p05 Discovery Story panels (historical-only) · p06 Name & payoff.
- **Discovery Story allocation (decision).** §5.13 lists Metchnikoff 1882, Jenner 1796, Fleming 1928, Marshall 1984 and Pasteur's notebook, and the LIFE CODE HISTORY cards are Metchnikoff, Jenner and Fleming, so the three Specimen Drawer plates are: **ch13-sd1 = Élie Metchnikoff's starfish larvae, 1882** (XIII.1); **ch13-sd2 = Edward Jenner, 1796** (XIII.2); **ch13-sd3 = Alexander Fleming's mould plate, 1928** (XIII.3).
  - XIII.1 p04 = Metchnikoff in Messina, 1882; XIII.1 p05 = Pasteur's swan-neck flasks and germ theory, 1860s (the germ-theory background named in the script).
  - XIII.2 p04 = Jenner, 1796; XIII.2 p05 = Macfarlane Burnet, 1950s.
  - XIII.3 p04 = Fleming, 1928; XIII.3 p05 = Marshall and Warren, 1980s (paired composition). Pasteur's chicken-cholera notebook (1879) is not painted; it is a Margin Note subject.
- Historical panels are historical-only: no Tidewell, no modern cast, no Spore, no {P} references; correct sex, age (hair colour stated), era and setting; papers blank or faint unlabelled sketches only. Historical panels stay non-gory: no needles in skin, no wounds, no illness shown in detail; animals calm.
- Hidden tardigrade (Chapter XIII, one): tiny and easy to miss on a blood-smear slide on the bench in ch13-open.
- Every slot: 4:3, 1152×864 WebP, zero crop, zero text, letters, numbers, labels or logos.

#### Key Art & Specimen Drawer Plates (8 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch13-open | assets/art/ch13/ch13-open.webp | LAB | DFN | Spore | A dim Tidewell teaching biosafety bench at night, no people. The bench holds stacked agar plates with realistic bacterial colonies, a small incubator cabinet, a brass microscope, and a few stained blood-smear slides in a slide box. Spore, a small glossy coral-peach translucent blob with a smooth featureless surface (no face, no eyes, no mouth), peeks from behind the incubator, its warm steady glow and rounded shape giving it a cheerful presence. Hidden tardigrade: one tiny translucent tardigrade on a blood-smear slide. App overlay: status (INVADERS: PRESENT · DEFENCES: UNAWARE). |
| ch13-close | assets/art/ch13/ch13-close.webp | LAB | DFN | Spore | The savanna deck at night, a bench in the foreground, no people. Several agar plates show pale bacterial lawns with clear round zones around small plain white disks, and one colony grows inside a clear zone. Spore, now teal-rose and flattened, with a smooth featureless surface (no face, no eyes, no mouth), sits beside the plates, still present, its bright glow keeping it cheerful. App overlay: Mira's line and named terms. |
| ch13-s1-thumb | assets/art/ch13/ch13-s1-thumb.webp | LAB | DFN | None | Close-up of a stained blood-smear slide on the microscope stage: many pale pink disc-shaped red blood cells and a few larger white blood cells with purple-stained nuclei of different shapes; warm lamp, cool teal fill. App overlay: barrier and inflammation model. |
| ch13-s2-thumb | assets/art/ch13/ch13-s2-thumb.webp | LAB | DFN | None | Close-up on the bench: a set of smooth sculptural molecular models, Y-shaped antibody forms and small antigen shapes, some fitting together like matching pieces, some not; no faces, no labels. App overlay: shape-matching, clonal selection. |
| ch13-s3-thumb | assets/art/ch13/ch13-s3-thumb.webp | LAB | DFN | None | Photo-style close-up of an agar plate with a pale bacterial lawn, small plain white antimicrobial disks, clear round zones around most disks, and one colony growing inside a clear zone. App overlay: resistance over generations. |
| ch13-sd1 | assets/art/ch13/ch13-sd1.webp | HIST | HIST | Élie Metchnikoff | 1882 Messina, a rented seaside room used as a laboratory. Élie Metchnikoff (about 37, dark brown hair, full dark beard, dark jacket) studies a glass dish of tiny transparent starfish larvae under a brass microscope, a small thorn beside the dish; window daylight, one small teal bottle; larvae calm, non-gory; papers blank. |
| ch13-sd2 | assets/art/ch13/ch13-sd2.webp | HIST | HIST | Edward Jenner | 1796 English country surgery. Edward Jenner (about 47, grey-brown hair, clean-shaven, dark coat and waistcoat) at a wooden table with small glass vials, a cowpox crust in a small dish and a lancet laid down on the table; warm window light, one small teal bottle; no patient shown; papers blank. |
| ch13-sd3 | assets/art/ch13/ch13-sd3.webp | HIST | HIST | Alexander Fleming | 1928 London laboratory at St Mary's. Alexander Fleming (about 47, short greying hair, clean-shaven, white lab coat) examines an agar plate with bacterial colonies and a patch of blue-green mould surrounded by a clear ring; warm lamp, one small teal bottle; papers blank. |

#### Story Panels · Shift XIII.1 · Walls and Alarms (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch13-s1-p01 | assets/art/ch13/ch13-s1-p01.webp | LAB | DFN | Spore, {P}, Mira | Savanna deck at night, flank close-up (re-roll composition approved by Alex). Close-up of the flank of the Organism, a small see-through land vertebrate; a small scrape on the flank, and Spore, a faint glossy faceless greenish translucent blob with a smooth featureless surface (no face, no eyes, no mouth), seeping into the scrape. No mouth involvement, nothing hanging from the mouth or chest. {P} and Mira may be softly blurred in the background or out of frame. App overlay: status (BREACH · ALARM: OFF). |
| ch13-s1-p02 | assets/art/ch13/ch13-s1-p02.webp | LAB | DFN | Pip, {P}, Mira | Biosafety bench demo. Pip holds up a sheet of clear cling film and wraps it loosely around a model limb, insisting skin is just wrapping. {P} points at a stained blood-smear slide under the microscope, questioning; Mira is unimpressed with Pip. |
| ch13-s1-p03 | assets/art/ch13/ch13-s1-p03.webp | LAB | DFN | {P}, Mira | Above the bench floats a luminous teal hologram: a cut-through of skin as a layered barrier, and below a small breach where rounded defender cells gather and engulf small plain invading shapes; sculptural, no faces, no labels. {P} and Mira study it. App overlay: barriers, inflammation, phagocytosis. |
| ch13-s1-p04 | assets/art/ch13/ch13-s1-p04.webp | HIST | HIST | Élie Metchnikoff | 1882 Messina seaside laboratory. Élie Metchnikoff (about 37, dark brown hair, full dark beard, dark jacket) bends over a brass microscope looking at tiny transparent starfish larvae in a glass dish, a small thorn beside it; window daylight on the sea outside, one small teal bottle; non-gory; papers blank. |
| ch13-s1-p05 | assets/art/ch13/ch13-s1-p05.webp | HIST | HIST | Louis Pasteur | 1860s Paris laboratory. Louis Pasteur (about 40, dark hair, neat dark beard, dark frock coat) examines a row of glass flasks with long curved swan necks, some broth clear, one cloudy; warm window light, one small teal bottle; papers blank. |
| ch13-s1-p06 | assets/art/ch13/ch13-s1-p06.webp | LAB | DFN | {P}, Mira | Biosafety bench payoff. The stained blood-smear slide and the microscope on the bench; {P} smiles; Mira holds her blank teal tablet with a rare faint approving look. App overlay: named terms (barriers, inflammation, phagocytosis, innate immunity). |

#### Story Panels · Shift XIII.2 · Self, Not-Self and Memory (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch13-s2-p01 | assets/art/ch13/ch13-s2-p01.webp | LAB | DFN | Spore, {P}, Mira | Savanna deck at night. Spore, now a small glossy violet translucent blob with a smooth featureless surface (no face, no eyes, no mouth) and a slightly lobed outline, returns and hovers near the Organism, a small translucent land vertebrate, which looks wary but steadier. {P} and Mira watch closely. App overlay: status (SECOND EXPOSURE). |
| ch13-s2-p02 | assets/art/ch13/ch13-s2-p02.webp | LAB | DFN | Pip, {P}, Mira | Biosafety bench demo. Pip resets a row of identical plain glass tubes to the start, insisting every infection hits just as hard and the body starts from scratch. {P} points at two sculptural antibody models on the bench, one small group and one large cluster, questioning; Mira raises an eyebrow. |
| ch13-s2-p03 | assets/art/ch13/ch13-s2-p03.webp | LAB | DFN | {P}, Mira | Above the bench floats a luminous teal hologram: a few rounded lymphocyte shapes, each with a different small receptor shape, and one matching a spiky antigen shape and multiplying into a cluster, with a few calm memory cells set aside; sculptural, no faces, no labels. {P} and Mira study it. App overlay: clonal selection, memory, antibody graph. |
| ch13-s2-p04 | assets/art/ch13/ch13-s2-p04.webp | HIST | HIST | Edward Jenner, James Phipps, Sarah Nelmes | 1796 English country surgery. Edward Jenner (about 47, grey-brown hair, clean-shaven, dark coat) stands beside eight-year-old James Phipps (light brown hair, plain shirt) seated calmly on a stool, while milkmaid Sarah Nelmes (about 20, brown hair under a linen cap, plain country dress) shows her hand; small glass vials on the table; warm window light, one small teal bottle; no needles in skin, no illness; papers blank. |
| ch13-s2-p05 | assets/art/ch13/ch13-s2-p05.webp | HIST | HIST | Macfarlane Burnet | 1950s Melbourne laboratory. Macfarlane Burnet (about 57, grey hair, clean-shaven, white lab coat) at a desk with a microscope and glass slides, thinking over faint unlabelled sketches of rounded cells; warm lamp, one small teal bottle; papers blank. |
| ch13-s2-p06 | assets/art/ch13/ch13-s2-p06.webp | LAB | DFN | {P}, Mira | Biosafety bench payoff. The sculptural antibody and antigen models on the bench; {P} smiles; Mira holds her blank teal tablet with a rare faint approving look. App overlay: named terms (adaptive immunity, antigen, antibody, clonal selection, memory, vaccination). |

#### Story Panels · Shift XIII.3 · Infection and Resistance (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| ch13-s3-p01 | assets/art/ch13/ch13-s3-p01.webp | LAB | DFN | Spore, {P}, Mira | Savanna deck at night. Spore, now a small glossy amber-gold translucent blob with a smooth featureless surface (no face, no eyes, no mouth) and a spiky-edged outline, has changed again beside the Organism, a small translucent land vertebrate that looks dull and unwell; a dish of plain white antimicrobial disks sits unused nearby. {P} and Mira look concerned. App overlay: status (RESISTANCE: RISING). |
| ch13-s3-p02 | assets/art/ch13/ch13-s3-p02.webp | LAB | DFN | Pip, {P}, Mira | Biosafety bench demo. Pip tips a large heap of plain white antimicrobial disks onto an agar plate, insisting medicines always work if you use enough. {P} points at a colony growing inside a clear zone on another plate, questioning; Mira is unimpressed with Pip. |
| ch13-s3-p03 | assets/art/ch13/ch13-s3-p03.webp | LAB | DFN | {P}, Mira | Above the bench floats a luminous hologram of three agar plates in a row: the first lawn mostly cleared around its disks, the second with a few colonies inside the clear zones, the third crowded with colonies inside the zones; sculptural, realistic colonies, no faces, no labels. {P} and Mira study it. App overlay: selection for resistance over generations. |
| ch13-s3-p04 | assets/art/ch13/ch13-s3-p04.webp | HIST | HIST | Alexander Fleming | 1928 London laboratory. Alexander Fleming (about 47, short greying hair, clean-shaven, white lab coat) holds up an agar plate with bacterial colonies and a patch of blue-green mould surrounded by a clear ring, surprised and attentive; warm lamp, one small teal bottle; papers blank. |
| ch13-s3-p05 | assets/art/ch13/ch13-s3-p05.webp | HIST | HIST | Barry Marshall, Robin Warren | Paired composition of two adjoining historical scenes, 1980s Perth. Left: Robin Warren (about 47, grey hair, glasses, white lab coat) studies stained stomach-biopsy slides at a microscope. Right: Barry Marshall (about 33, dark brown hair, moustache, white lab coat) holds a small glass beaker of cloudy broth at a bench. Warm light, one small teal bottle in each scene; no illness shown; papers blank. |
| ch13-s3-p06 | assets/art/ch13/ch13-s3-p06.webp | LAB | DFN | Spore, {P}, Mira | Biosafety bench payoff. Agar plates with clear zones and one colony growing inside a zone on the bench; Spore, teal-rose, with a smooth featureless surface (no face, no eyes, no mouth), sits at the edge of the bench, still present; {P} smiles; Mira holds her blank teal tablet with a rare faint approving look. App overlay: named terms (antibiotic resistance, selection, antigenic change, infectious disease). |

---

### 11.13 Finale · Keep It Alive: The Living Web — Key Art, Specimen Drawer, Story Panels & The Long Night (34 slots)

*Added 2026-12-30 (America/New_York), round 23, before any Finale art is painted. Derived from the Master Script's Finale beats (Finale · Keep It Alive: The Living Web, Parts 1–4 and MIRA ASKS: The Long Night), Art Plan §5.14, the refs/ character guide, shipped canon, and the §11.1(5) scene-and-mood vs. app-overlay rule.*

**Slot count and sizing (decision).** The Finale has **4 parts** (F1 *Populations and Limits*, F2 *Webs and Cycles*, F3 *Niches, Stability and Change*, F4 *Synthesis · Keep It Alive*) plus the all-chapters MIRA ASKS run **The Long Night**. It uses the same slot structure as a four-Shift chapter, **33 slots**: opening + closing key art (2), part thumbnails (4), Specimen Drawer plates (3) and story panels (24 = 6 per part). The Long Night adds **1** dedicated slot, a painted backdrop for the final MIRA ASKS run; the four zone intros it uses are the existing global MIRA ASKS zone intros (S19) and are not repainted. Finale total: **34 slots**. Paths use the folder `assets/art/fin/` and the prefix `fin-` (decision: short, distinct from the chapter numbers). Planned art-bank total with §11.12: **307 + 26 + 34 = 367**.

**Finale conventions.**
- Setting: the Master Script places the opening in the **biodome control room at night**, with the tide pool, reef, kelp forest, savanna deck and deep vent visible through glass and indicator panels drifting, and the closing at **dawn** with all zones stable. Decision: the opening and closing key art, the F4 panels and The Long Night use the control room; the part thumbnails and the crisis, bench and hologram panels of F1–F3 play in the zone each part is about (F1 a tank bench with culture jars, F2 the planted tank and kelp forest, F3 the rocky shore and tide pool), seen from the night-watch deck.
- The Organism in the Finale is complete: the small translucent land vertebrate of ch12-close, alive within the web among the plants and animals of the biodome, never a new creature.
- Lighting: opening, thumbnails, LAB panels and The Long Night are night scenes lit **DFN** (cool teal-navy fill and rim light, warm amber practicals, no crushed blacks, never washed out). The closing and the F4 payoff are **DAY** at dawn: warm golden first light through the dome glass, cool teal water reflections. Historical panels use the light of their own era and place.
- Overlay rule (§11.1(5)): growth curves, mark–release–recapture counts, food-web links, day–night oxygen curves, transect data, cascade maps and indicator readouts are vector app overlays, never painted. Indicator panels in the control room are plain glowing bars and soft colour fields with no text, numbers, grids or symbols. Transect tapes are plain, with no numerals.
- Cast: {P} (blue hair, sand vest; the ONLY blue hair), Mira (dark bun, olive jacket; her first full smile appears only in fin-close and fin-s4-p06, the dawn payoff), Pip (messy sandy-brown hair, oversized cream lab coat over teal waders, blank pastel sticky notes; no glasses). In The Long Night Mira appears in her examiner look (glasses low, hair pinned, brass clipboard). Spore, Charlie, The Leak, The Drain and The Grinder are not in the Finale script and are not cast.
- **Clothing check:** all modern clothing completely plain and unadorned; Mira in long plain olive sleeves. **Exact cast per panel:** prompts open with "Exactly N people in this image:" and end with "No other people".
- Six-panel structure per part, as before: p01 Crisis hook · p02 Pip's wrong assumption + bench demo · p03 Hologram mechanism · p04–p05 Discovery Story panels (historical-only) · p06 Name & payoff.
- **Discovery Story allocation (decision).** §5.14 lists Gause, Lindeman, Simard, MacArthur, Paine, Miller–Urey and open questions; the LIFE CODE HISTORY cards are Paine and Lindeman. Specimen Drawer plates: **fin-sd1 = Georgy Gause's competition cultures, 1930s**; **fin-sd2 = Raymond Lindeman at Cedar Bog Lake, about 1941**; **fin-sd3 = Robert Paine's starfish removal, 1960s**.
  - F1 p04 = Gause; F1 p05 = Verhulst, 1838.
  - F2 p04 = Lindeman; F2 p05 = Simard, 1997.
  - F3 p04 = MacArthur's warblers, 1958; F3 p05 = Paine's starfish.
  - F4 p04 = Miller and Urey, 1953; F4 p05 = open questions (a quiet historical-style still life, no people).
- Historical panels are historical-only: no Tidewell, no modern cast, no {P} references; correct sex, age (hair colour stated), era and setting; papers blank; non-gory.
- Hidden tardigrade (the thirteenth, revealed at the end): tiny and easy to miss among the moss at the edge of the tide pool in fin-close.
- Every slot: 4:3, 1152×864 WebP, zero crop, zero text, letters, numbers, labels or logos.

#### Key Art, Thumbnails, Specimen Drawer & The Long Night (10 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| fin-open | assets/art/fin/fin-open.webp | LAB | DFN | None | The biodome control room at night, no people. Through the glass walls: the tide pool, reef, kelp forest, savanna deck and deep vent, all dim and slightly off-balance (a thinning patch of plants, still water). Plain glowing indicator panels drift in colour, no text. App overlay: status (BIODOME: UNSTABLE). |
| fin-close | assets/art/fin/fin-close.webp | LAB | DAY | {P}, Mira | Dawn. All zones stable and alive through the glass; the Organism, a small translucent land vertebrate, stands among the plants and animals of the web; {P} smiles; Mira gives her first full smile. Hidden tardigrade: one tiny translucent tardigrade among the moss at the edge of the tide pool. |
| fin-s1-thumb | assets/art/fin/fin-s1-thumb.webp | LAB | DFN | None | Close-up on a bench: a row of glass jars of duckweed and cloudy yeast cultures at different densities, suggesting days passing; no labels. App overlay: growth curves, mark–release–recapture. |
| fin-s2-thumb | assets/art/fin/fin-s2-thumb.webp | LAB | DFN | None | A planted tank with green water plants, small fish and snails, and a plain dissolved-oxygen probe in the water; cool teal fill, warm lamp. App overlay: food web, day–night oxygen curve. |
| fin-s3-thumb | assets/art/fin/fin-s3-thumb.webp | LAB | DFN | None | A rocky shore transect: a plain tape (no numerals) laid across wet rocks with mussels, barnacles, seaweed and an ochre starfish, and a plain square quadrat frame. App overlay: distribution plot. |
| fin-s4-thumb | assets/art/fin/fin-s4-thumb.webp | LAB | DFN | None | The whole biodome web seen from the control room at night: all zones visible and linked by faint glowing teal threads through the glass; no text. App overlay: cascade predictor. |
| fin-sd1 | assets/art/fin/fin-sd1.webp | HIST | HIST | Georgy Gause | Early-1930s Moscow laboratory. Georgy Gause (about 23, dark hair, clean-shaven, white lab coat) studies rows of small glass culture tubes and flasks of yeast and paramecia; warm window light, one small teal bottle; papers blank. |
| fin-sd2 | assets/art/fin/fin-sd2.webp | HIST | HIST | Raymond Lindeman | About 1941, Cedar Bog Lake, Minnesota. Raymond Lindeman (about 26, dark hair, clean-shaven, plain field clothes) in a small boat among reeds and water lilies, collecting a water sample in a glass jar; soft daylight, one small teal flask in the boat; notebook blank. |
| fin-sd3 | assets/art/fin/fin-sd3.webp | HIST | HIST | Robert Paine | 1960s Pacific rocky shore at low tide. Robert Paine (about 33, dark hair, clean-shaven, plain field jacket and rubber boots) crouches on wet rocks covered with mussels, barnacles and seaweed, beside a tide pool with an ochre starfish; overcast daylight, one small teal flask; notebook blank. |
| fin-longnight | assets/art/fin/fin-longnight.webp | LAB | DFN | Mira | The Long Night. The biodome control room late at night, the zones glowing softly beyond the glass; Mira in her examiner look (glasses low, dark hair pinned, brass clipboard, plain clothing) stands ready at the console; calm, serious, expectant. App overlay: MIRA ASKS round titles and progress. |

#### Story Panels · Finale Part 1 · Populations and Limits (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| fin-s1-p01 | assets/art/fin/fin-s1-p01.webp | LAB | DFN | {P}, Mira | Tank bench at night. A crowded culture jar thick with growth beside a second jar that has gone thin and nearly clear, a boom followed by a crash; the Organism, a small translucent land vertebrate, watches from the deck edge. {P} and Mira look worried. App overlay: status (POPULATION: SWINGING). |
| fin-s1-p02 | assets/art/fin/fin-s1-p02.webp | LAB | DFN | Pip, {P}, Mira | Tank bench demo. Pip pours food into a jar already packed with duckweed, insisting populations grow forever as long as there is food somewhere. {P} points at a jar where the duckweed has stopped spreading, questioning; Mira is unimpressed with Pip. |
| fin-s1-p03 | assets/art/fin/fin-s1-p03.webp | LAB | DFN | {P}, Mira | Above the bench floats a luminous teal hologram: a tank filling with small glowing organisms, sparse at first, then crowded, then steady at a full level; beside it a few small creatures in a dish, some with a tiny plain colour dot; sculptural, no labels. {P} and Mira study it. App overlay: logistic curve, carrying capacity, Lincoln index. |
| fin-s1-p04 | assets/art/fin/fin-s1-p04.webp | HIST | HIST | Georgy Gause | Early-1930s Moscow laboratory. Georgy Gause (about 23, dark hair, clean-shaven, white lab coat) compares glass tubes of yeast and paramecium cultures, some thriving, some thinning; warm lamp, one small teal bottle; papers blank. |
| fin-s1-p05 | assets/art/fin/fin-s1-p05.webp | HIST | HIST | Pierre François Verhulst | 1838 Brussels study. Pierre François Verhulst (about 34, dark hair, sideburns, dark coat) at a desk with blank sheets and a quill, thinking; warm window light, one small teal bottle; papers blank or faint unlabelled curves only. |
| fin-s1-p06 | assets/art/fin/fin-s1-p06.webp | LAB | DFN | {P}, Mira | Tank bench payoff. The row of culture jars on the bench; {P} smiles; Mira holds her blank teal tablet with a rare faint approving look. App overlay: named terms (exponential growth, carrying capacity, logistic growth, competition, Lincoln index). |

#### Story Panels · Finale Part 2 · Webs and Cycles (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| fin-s2-p01 | assets/art/fin/fin-s2-p01.webp | LAB | DFN | {P}, Mira | The planted tank at night, lights low. Small fish hang listless near the surface, the plants still; a plain oxygen probe in the water. {P} and Mira look concerned. App overlay: status (NIGHT O₂: LOW). |
| fin-s2-p02 | assets/art/fin/fin-s2-p02.webp | LAB | DFN | Pip, {P}, Mira | Kelp-forest deck demo at night. Pip sweeps one arm in a big circle in the air, the circular gesture shown with a soft motion trail, or explains with both hands held together making a round shape, insisting energy cycles round and round like nutrients. {P} points up at the dark dome glass where no light comes in, questioning; Mira raises an eyebrow. |
| fin-s2-p03 | assets/art/fin/fin-s2-p03.webp | LAB | DFN | {P}, Mira | Above the bench floats a luminous hologram of a small sculptural food web: water plants, snails, small fish and a larger fish linked by plain glowing lines, with fallen leaves and small decomposers at the bottom returning faint glowing specks to the plants; no labels, no arrows with text. {P} and Mira study it. App overlay: trophic levels, energy flow, nutrient cycles. |
| fin-s2-p04 | assets/art/fin/fin-s2-p04.webp | HIST | HIST | Raymond Lindeman | About 1941, a lakeside field station at Cedar Bog Lake. Raymond Lindeman (about 26, dark hair, clean-shaven, plain shirt) at a wooden table with sample jars of lake water and plants, looking out at the reedy lake; soft daylight, one small teal bottle; papers blank. |
| fin-s2-p05 | assets/art/fin/fin-s2-p05.webp | HIST | HIST | Suzanne Simard | 1997 British Columbia forest. Suzanne Simard (about 37, brown hair, plain field clothes) kneels at the forest floor between a paper birch and a Douglas fir, carefully sampling soil near their roots with small glass vials; soft daylight through the trees, one small teal flask; notebook blank. |
| fin-s2-p06 | assets/art/fin/fin-s2-p06.webp | LAB | DFN | {P}, Mira | Planted-tank payoff, lights back on. The planted tank healthy, plants and fish lively; {P} smiles; Mira holds her blank teal tablet with a rare faint approving look. App overlay: named terms (food web, trophic levels, energy flow, nutrient cycles, decomposers). |

#### Story Panels · Finale Part 3 · Niches, Stability and Change (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| fin-s3-p01 | assets/art/fin/fin-s3-p01.webp | LAB | DFN | {P}, Mira | Rocky shore and tide pool at night. Mussels crowd the rocks, other small shore creatures are scarce, and no starfish is in sight. {P} and Mira look worried. App overlay: status (DIVERSITY: FALLING). |
| fin-s3-p02 | assets/art/fin/fin-s3-p02.webp | LAB | DFN | Pip, {P}, Mira | Rocky-shore deck demo. Pip holds up two similar small shore crabs and pushes them apart, insisting similar species cannot share a habitat. {P} points at the rocks where different creatures live at different heights, questioning; Mira is unimpressed with Pip. |
| fin-s3-p03 | assets/art/fin/fin-s3-p03.webp | LAB | DFN | {P}, Mira | Above the bench floats a luminous hologram of a tall conifer with several small warblers feeding in different parts of the tree, and beside it a tide-pool rock with an ochre starfish among mussels, barnacles and anemones; sculptural, natural animals, no labels. {P} and Mira study it. App overlay: niche, resource partitioning, keystone species. |
| fin-s3-p04 | assets/art/fin/fin-s3-p04.webp | HIST | HIST | Robert MacArthur | 1958 northeastern conifer forest. Robert MacArthur (about 28, dark hair, clean-shaven, plain field clothes) stands with binoculars watching small warblers feeding in different parts of a tall spruce; soft daylight, one small teal flask; notebook blank. |
| fin-s3-p05 | assets/art/fin/fin-s3-p05.webp | HIST | HIST | Robert Paine | 1960s Pacific rocky shore at low tide. Robert Paine (about 33, dark hair, clean-shaven, plain field jacket and rubber boots) crouches beside a tide pool, gently lifting an ochre starfish from the rocks; mussels, barnacles and seaweed around; overcast daylight, one small teal flask; notebook blank. |
| fin-s3-p06 | assets/art/fin/fin-s3-p06.webp | LAB | DFN | {P}, Mira | Rocky-shore payoff. A diverse tide pool with starfish, mussels, anemones, barnacles and seaweed, a plain transect tape across the rocks; {P} smiles; Mira holds her blank teal tablet with a rare faint approving look. App overlay: named terms (niche, resource partitioning, keystone species, stability, distribution). |

#### Story Panels · Finale Part 4 · Synthesis · Keep It Alive (6 slots)

| Slot ID | Target Repo Path | Set | Light | Characters | Scene Beat & App Overlay Note |
|---|---|---|---|---|---|
| fin-s4-p01 | assets/art/fin/fin-s4-p01.webp | LAB | DFN | {P}, Mira | Biodome control room at night. Several zones wobble at once through the glass: the planted tank dim, plants thinning, a predator missing from the shore; plain indicator panels drifting in colour. The Organism, a small translucent land vertebrate, looks unsteady. {P} and Mira look alarmed. App overlay: status (CASCADE RISK). |
| fin-s4-p02 | assets/art/fin/fin-s4-p02.webp | LAB | DFN | Pip, {P}, Mira | Control room demo. Pip confidently turns one plain knob on the console, insisting fixing one thing sorts out everything else. {P} points at the other zones through the glass, questioning; Mira raises an eyebrow. |
| fin-s4-p03 | assets/art/fin/fin-s4-p03.webp | LAB | DFN | {P}, Mira | Above the console floats a luminous hologram: the biodome zones as a sculptural web of faint glowing threads, with the Organism's translucent body beside it showing simple glowing outlines of lungs, heart and kidneys, threads linking body and web; no labels. {P} and Mira study it. App overlay: cascade predictor, body-systems map. |
| fin-s4-p04 | assets/art/fin/fin-s4-p04.webp | HIST | HIST | Stanley Miller, Harold Urey | 1953 Chicago laboratory. Stanley Miller (about 23, dark hair, clean-shaven, white lab coat) adjusts a sealed glass apparatus of flasks and tubes with two electrodes, while Harold Urey (about 60, grey hair, clean-shaven, dark suit) watches; a small violet spark glows inside the glass; warm lamp, one small teal bottle; papers blank. |
| fin-s4-p05 | assets/art/fin/fin-s4-p05.webp | HIST | HIST | None | Open questions. A quiet historical-style still life, no people: a sealed glass flask of early-atmosphere gases on a wooden bench beside blank notebooks, a window opening onto a starry night sky; warm lamp, one small teal bottle. |
| fin-s4-p06 | assets/art/fin/fin-s4-p06.webp | LAB | DAY | {P}, Mira | Dawn payoff in the control room. All zones stable through the glass, the Organism alive among the web; {P} smiles; Mira gives her first full smile. App overlay: named terms (systems thinking, interdependence, feedback across scales). |
