# Keep It Alive · Chapter I Script: The Leaky Bubble

Owner: Alex Bucur · Learner: Avram (14) · Draft for approval, Sunday Dec 13, 2026 (ET) · Aligned to the M0 proposal approved Dec 13, 2026. Planning only: no app code, no art, no full checkride items.

Totals: 3 lessons · 25 story panels (19 lab, 6 historical-only) · 3 Toy modes · 3 Field Trials · 17 LIFE CODE cards (2 DEPRECATED) · 3 MUTATION LOGs · 3 SPECIMEN DRAWER records.

## 0. Chapter-Wide Decisions

| Decision | Value |
|---|---|
| Chapter | I · **The Leaky Bubble** · unlock **MEMBRANE** (SYSTEM ONLINE organ card) · MUTATION LOG v1.x |
| Lessons (M0, unchanged) | I.1 **Oil and Water** (Hooke) · I.2 **Bigger Is Not Better** (Leeuwenhoek) · I.3 **The Water Rush** (Leeuwenhoek, Hooke). No I.4: M0 lists three lessons for Chapter I and no STRETCH lesson. |
| Lesson tabs | STORY · TOY · LIFE CODE · FIELD TRIAL · MUTATION LOG (Field Trials from Chapter I, per approved M0 default 8). |
| Card vault name | **LIFE CODE** replaces the M0 working label "LAB CARDS" everywhere (tab, vault, `?from=` return links, MIRA ASKS review screen). LITE and DEEP CODE toggles as in *Build the Suit*; calculus appears only in DEEP CODE. |
| Signature Toy | **BUBBLE BUILDER**, run in three lesson modes: `SELF-ASSEMBLY` (I.1), `SIZE LIMIT` (I.2), `WATER RUSH` (I.3). One engine, three hooks: `window.KIA_TOY_I1`, `KIA_TOY_I2`, `KIA_TOY_I3`. |
| Field Trials | I.1 **DETERGENT DRIFT** (reef intake) · I.2 **THE PLANKTON GRANT** (nursery bay) · I.3 **STORM, THEN SUN** (outer tide pools). Zero multiple choice, 3–5 min, star-scored, optional for completion but needed for 3 stars. |
| Lesson unlocks | I.1 → LIPID WALL sub-card · I.2 → SIZE GOVERNOR sub-card · I.3 → WATER BAILER sub-card, which completes **MEMBRANE · SYSTEM ONLINE** on THE TANK hub. Chapter done → MIRA ASKS Tide Pool opens. |
| STACK LINKs | I.1 → *Build the Suit* IV.4 *Crowd Physics* (molecules jostle at random) + Matter Kitchen polarity recap (self-contained). I.2 → *Build the Suit* Ch II (Galileo: scaling) and Ch I *Optics HUD* (single-lens magnifier). I.3 → *Build the Suit* Ch III (Pascal: pressure in a fluid). |
| Troublemaker | **The Leak** only (smug equaliser). The Drain is teased in the v1.3 NEXT line; Spore and The Grinder do not appear. |
| Cast in Chapter I | Avram, Mira, Pip Osmo, The Leak; historical: Robert Hooke, Antonie van Leeuwenhoek, Delft witnesses, Royal Society fellows. **No Charlie** (debuts Ch III). |
| Avram's tie-ins | Ice hockey principal (penalty-kill box, open net, goalie size, shift fatigue, rink boards vs ice, blue line, short shifts); volleyball and drums secondary; video games (Hollow Knight-style charm slots) in the Toy copy. Analogies bridge to the mechanism, never replace it. |
| Pip's blunder | I.3: swaps the sticky notes and puts the salty water on the wrong side of the membrane; the Organism swells and pops (calm, glitter-like burst; restored from backup). Pip's conceded line: I.2 P04. |
| Running gag | One hidden tardigrade: **I.2 P05** (lower-right of the projected tide-pool drop, half behind a diatom). Counts 1 of 9 toward the tardigrade BONUS: card. |
| Mira | Field jacket look in STORY; examiner look (glasses low, hair pinned up, clipboard) on MIRA ASKS only. Rare half-smile once: I.3 P08 (chapter close). Never romantic or flirty. |
| Bio-Lume Lab art notes | Every lab prompt ends with the LAB SUFFIX, every historical prompt with the HIST SUFFIX (both below). Microscale colour code: lipids amber, proteins teal, nucleic acids coral, water pale-teal beads, salt ions coral beads. The Organism in Ch I: a glossy amber-walled bubble with teal interior and coral specks. |
| Historical sheet separation rule | A panel is **Lab** or **Historical-only**, never both. Historical panels contain no Tidewell elements and no modern cast and never receive the Avram refs; lab panels contain no historical figures (no holograms until Ch III). Hooke has no authentic surviving portrait: draw a lean, slightly stooped man of about 30 with long brown hair, face in three-quarter shadow. Leeuwenhoek follows the 1686 Verkolje portrait (long curled wig, broad face, dark coat). |
| Panels | 25 story panels: I.1 = 9, I.2 = 8, I.3 = 8 (19 lab, 6 historical-only). Global IDs p01–p25 for art files (`assets/art/ch1/p01.webp` …). |
| Units | Real SI-prefixed units only: nm, µm, µm², µm³ (= fL), zmol (10⁻²¹ mol), osmol/L, Pa, kPa, atm, K. No invented game units. |
| Copy cue | `BONUS:` marks material beyond the core lesson (internal cue; shown as a BONUS: tag). |

**LAB SUFFIX (append to every lab prompt):** Bio-Lume Lab style: anime/game-cinematic painted, bright biodome daylight through a glass dome, sand, coral and sunset-amber surroundings, bioluminescent teal and emerald reserved for living things; THE TANK is a tall cylindrical glass tank with brass bands (match the approved style swatch); 4:3 landscape; calm, uncluttered lower third for captions; faces large and readable at 300 px wide; teen-appropriate, no gore; zero text, letters, numbers, labels, logos, UI or watermarks anywhere in the image. Pass refs/avram-arena-drums.png and refs/avram-bunk-stretch.png whenever Avram appears; pass the Mira, Pip and The Leak model sheets when they appear.

**HIST SUFFIX (append to every historical-only prompt):** Same painted family retuned to a period palette (umber, parchment, brass, candle or window daylight) with one small teal accent; 4:3 landscape; calm lower third for captions; faces readable at 300 px; historical-only: no Tidewell elements, no Avram, Mira, Pip or The Leak, and do NOT pass the Avram refs; zero text, letters, numbers, labels, logos or watermarks (papers, letters and drawings show only illegible scribble or pictures).

## 1. Lesson I.1 · Oil and Water

| Field | Value |
|---|---|
| Crisis | The Organism is a loose cloud of useful molecules in a tide pool and The Leak is spreading it into the sea. |
| Mechanism derived | Hydrophobic self-assembly: water's hydrogen-bond network is freest when greasy tails huddle, so two-tailed lipids form bilayers and close into bubbles with no blueprint. |
| Anchor drama | Robert Hooke (1665) |
| Unlock | LIPID WALL (sub-card of MEMBRANE) |
| STACK LINK | **STACK LINK · Build the Suit IV.4 · Crowd Physics**: molecules jostle at random, so anything not walled in spreads out (that is all The Leak is). Plus a self-contained Matter Kitchen recap: water is polar (lopsided charge), oil is not. |

### 1.1 Story panels (9)

#### I.1 P01 · p01 · Lab

- **Image prompt (4:3):** Dawn inside THE TANK bay at Tidewell Biodome. A shallow glass tide-pool tray on a brass stand holds a faint glowing cloud of tiny amber, teal and coral specks drifting apart in clear water. Avram (14, sand field vest over dark tee, teal wrist tablet) leans over the rim, nose wrinkled; Mira (~17, olive field jacket, grey tee, sharp brows) stands beside him holding a softly glowing tablet, deadpan; Pip Osmo (~19, oversized lab coat, chest-high waders, sticky notes on sleeves) peers in from behind with a sample jar. Warm sunrise through the dome. + LAB SUFFIX
- **alt:** Avram, Mira and Pip lean over a tide-pool tray where a faint cloud of glowing specks is drifting apart.
- **lines:**
  - `n`: TIDEWELL BIODOME · THE TANK · DAY 1, 06:10. ORGANISM STATUS: SOUP.
  - `a`: That's the Organism? It looks like someone sneezed in a puddle.
  - `v` [deadpan]: It's every useful molecule we own. Currently relocating to the Pacific.

#### I.1 P02 · p02 · Lab

- **Image prompt (4:3):** Same tide-pool tray. The Leak rises out of the water: a semi-transparent smug figure made of slowly dripping water, half-lidded eyes, edges blurring into mist, teal-grey, cartoon not frightening. The glowing specks stream outward toward his open hands. Avram steps back, alarmed; Mira unimpressed with arms folded; Pip clutches his sample jar. + LAB SUFFIX
- **alt:** The Leak, a smug figure made of dripping water, rises from the tray as the glowing specks stream toward him.
- **lines:**
  - `n`: CONTENTS DISPERSING · 4% PER MINUTE.
  - `f`: Oh no. The Leak. He does this to my coffee too.
  - `v` [stern]: He wants everything spread evenly, everywhere, forever. That's not a villain plan. That's physics.
  - `a`: Okay. So we need a wall.

#### I.1 P03 · p03 · Lab

- **Image prompt (4:3):** A sunlit workbench beside THE TANK. Avram holds up a clear vial in which amber oil droplets bead and float as separate blobs in water, his expression smug and certain. Mira, arms folded, raises one sharp brow in sceptical challenge. Coral and brass instruments in soft focus behind. + LAB SUFFIX
- **alt:** Avram holds up a vial of oil beading in water while Mira raises a sceptical eyebrow.
- **lines:**
  - `a`: Walls in water. Wood rots, metal rusts. Oil, though. Oil never mixes. Because they hate each other.
  - `v` [eye-roll]: Molecules don't hate. Try again.

#### I.1 P04 · p04 · Lab

- **Image prompt (4:3):** Avram's wrist tablet projects a large glowing holographic zoom above the bench: a dense network of pale-teal water molecules linked by faint bonds, and one amber greasy tail wedged into it; the water molecules hugging the tail are arranged in a stiff, orderly cage while the rest move freely. Avram and Mira watch from the lower left, faces lit by the hologram. Microscale colour code: lipids amber, proteins teal, nucleic acids coral, water small pale-teal beads, salt ions larger coral beads. + LAB SUFFIX
- **alt:** A hologram shows water molecules forming a stiff cage around a greasy amber tail while the rest of the water moves freely.
- **lines:**
  - `n`: ZOOM ×10,000,000. WATER: STICKY, BUSY, PICKY.
  - `v` [deadpan]: Water molecules grab each other nonstop. A greasy tail can't join in, so nearby water stands in a stiff little cage.
  - `a`: So water isn't shoving oil away. Water's just freer when the grease huddles up.

#### I.1 P05 · p05 · Lab

- **Image prompt (4:3):** Inside a glowing holographic tank above the bench, dozens of lipid molecules (round teal heads, two amber tails each) are snapping together on their own into a double sheet: two rows, tails pointing inward and touching, heads facing out toward the water on both sides. Avram gestures at it, excited, as if diagramming a hockey play; Mira watches with a small smug look. Microscale colour code: lipids amber, proteins teal, nucleic acids coral, water small pale-teal beads, salt ions larger coral beads. + LAB SUFFIX
- **alt:** Lipid molecules assemble themselves into a two-row sheet with heads facing out and tails tucked inside.
- **lines:**
  - `a`: Heads face the water, tails hide in the middle. Two rows, backs together, everybody facing out. It's a penalty-kill box.
  - `v` [smug]: Nobody built it. It builds itself.
  - `n`: SELF-ASSEMBLY · NO BLUEPRINT REQUIRED.

#### I.1 P06 · p06 · Lab

- **Image prompt (4:3):** Holographic sequence in one frame, left to right: a flat lipid double sheet whose ragged edges glow warning amber, the sheet curling, and finally a closed glossy sphere (amber wall) wrapped around a cluster of teal and coral specks. Avram points at the glowing edge; Mira gives a small approving nod; Pip holds up a ring of keys hopefully. Microscale colour code: lipids amber, proteins teal, nucleic acids coral, water small pale-teal beads, salt ions larger coral beads. + LAB SUFFIX
- **alt:** A lipid sheet with glowing edges curls up and closes into a sphere around the specks; Pip hopefully holds up his keys.
- **lines:**
  - `a`: The edges leak. Tails touching water, like an open net. So it closes?
  - `v` [tick-of-approval]: It closes. A sheet with no edges is a bubble.
  - `f`: Can it hold my keys?
  - `v` [deadpan]: No.

#### I.1 P07 · p07 · Historical-only

- **Image prompt (4:3):** London, 1665, night. Robert Hooke (lean, slightly stooped man about 30, long brown hair, face in three-quarter shadow; no authentic portrait exists) sits at a tall ornate brass-and-leather compound microscope. An oil lamp's flame is focused through a water-filled glass globe onto a thin slice of cork on the stage. Cluttered workshop of a natural philosopher: brass instruments, glassware, papers with illegible scribble. + HIST SUFFIX
- **alt:** Robert Hooke, face in shadow, studies a thin slice of cork under a large brass microscope lit by a lamp and a water globe.
- **lines:**
  - `n`: LONDON · 1665 · ROBERT HOOKE, CURATOR OF EXPERIMENTS AT THE ROYAL SOCIETY.
  - `n`: He shaves cork paper-thin, focuses lamplight through a globe of water, and sees rows of tiny empty boxes.

#### I.1 P08 · p08 · Historical-only

- **Image prompt (4:3):** Close view of Hooke's drawing table, 1665: a quill and ink pot beside a large engraving-style drawing of cork's honeycomb of small box-like pores (picture only, no lettering); a cork bottle stopper and a small knife lie next to it; Hooke's hand (lace cuff) holds the quill. Candlelight, warm umber tones, one teal glint on the glass globe in the background. + HIST SUFFIX
- **alt:** Hooke's hand draws the honeycomb pattern of cork beside a cork stopper and a small knife.
- **lines:**
  - `n`: He calls them cells: Latin for small rooms. His own comparison was a honeycomb.
  - `n`: He is looking at the empty walls of dead cork cells. What lived inside the rooms, nobody yet knew.

#### I.1 P09 · p09 · Lab

- **Image prompt (4:3):** THE TANK, late morning. Inside the tall glass tank floats a small glossy amber-walled bubble with a teal interior and coral specks, intact and glowing. The Leak sulks at the edge of the tray, arms crossed, dripping. Avram and Pip fist-bump in the foreground; Mira holds her tablet, deadpan, one brow up. + LAB SUFFIX
- **alt:** The new bubble floats intact in THE TANK while The Leak sulks; Avram and Pip fist-bump and Mira looks unimpressed.
- **lines:**
  - `n`: MUTATION LOG v1.1 · WALL ADDED.
  - `a`: Wall: online. Leak: sulking.
  - `v` [deadpan]: Your wall has no doors. Nothing gets in. It'll starve politely.
  - `a`: Cool. Cool cool cool.

### 1.2 Interactive Toy: BUBBLE BUILDER · SELF-ASSEMBLY

| Field | Spec |
|---|---|
| Hook | `window.KIA_TOY_I1` |
| Fail-able goal | Wall in the Organism's contents before The Leak spreads them: keep at least 90% of the cargo inside after 60 s. |
| Fail state | Retention falls below 90% at t = 60 s, or the lipids form micelles (no cargo space) or an open sheet (edges leak). |
| Controls | Pick a lipid from the shelf (tails: 1 or 2; tail length n = 12–20 carbons; head size a₀ = 0.50–0.90 nm²), drag a batch of 100–5,000 into the tray, tap RUN. The engine computes P and self-assembles the matching shape. |
| Constraints | Lipids are the only building material; no glue, no frame. Tray at 25 °C, seawater. Shape follows the packing parameter only. |
| Hidden / derived quantity | Packing parameter P = v/(a₀·l_c) (shown only after M2 as the derived quantity; named on the LIFE CODE card). |
| Par & stars | ★ M3 passed · ★★ M3 passed in ≤ 3 RUNs · ★★★ ★★ plus M4 within 5% of par. |
| Break-One-Rule switch | **TURN OFF THE HYDROPHOBIC EFFECT**: Water stops caring about tails. Assembly halts at once; any existing bilayer disperses (sheet and vesicle half-life drop to 3 s); retention hits 0% by t ≈ 15 s; the Organism greys out and The Leak takes a bow. Console: "RULE BROKEN: water no longer cares. Neither does your wall." Switch resets on exit; it never counts toward missions or stars. |

**Missions**

| # | Mission | Goal & pass condition |
|---|---|---|
| M1 | Hide the tails | Make any structure with zero tails touching water. Expected discovery: one-tailed lipids make micelles (tails hidden, but no room inside). Pass: shape = micelle or bilayer. |
| M2 | Make a sheet | Make a flat double sheet. Pass: P between 0.5 and 1. Mira: "A sheet. With edges. Edges are where water touches tails." |
| M3 | Close the bubble | Enclose the cargo and keep ≥ 90% after 60 s. Only a closed vesicle passes (sheet half-life 12 s; vesicle half-life 600 s → 93.3% at 60 s). |
| M4 · APEX | Fewest lipids | BONUS: Enclose a vesicle of radius 50 nm with the fewest lipids. Par: within 5% of N = 2·4πr²/a₀ (≈ 89,760 at a₀ = 0.70 nm²). Video-game framing in copy: "Charm slots are limited. Spend them well." |

**Deterministic hook API** (`window.KIA_TOY_I1`)

- `seed(n)` → reseeds the mulberry32 RNG (default 1)
- `setLipid({tails, n, a0})` → returns {v, lc, P} using Tanford v = tails·(0.0274 + 0.0269n) nm³, l_c = 0.15 + 0.1265n nm
- `shape()` → 'micelle' | 'cylinder' | 'bilayer' | 'inverted' (bands below)
- `drop(count) · run(seconds)` → advances fixed dt = 1/30 s; no Math.random, no Date
- `breakRule(bool) · state()` → {P, shape, closed, retained, lipidsUsed, runs, stars}

**Math verified by tests/verify_answers.py (calculus-free)**

| Quantity | Equation | Worked check |
|---|---|---|
| Tanford chain volume | v = tails × (0.0274 + 0.0269·n) nm³ | n = 16, two tails → v = 0.9156 nm³ |
| Tanford chain length | l_c = 0.15 + 0.1265·n nm | n = 16 → l_c = 2.174 nm |
| Packing parameter | P = v / (a₀·l_c) | one tail, a₀ = 0.70 → P = 0.301 (micelle); two tails → P = 0.602 (bilayer) |
| Shape bands | P ≤ 1/3 sphere micelle · 1/3 < P ≤ 1/2 cylinder micelle · 1/2 < P ≤ 1 bilayer/vesicle · P > 1 inverted | boundary values belong to the lower band |
| Retention | R(t) = 0.5^(t / t½); t½ = 3 s (no wall), 12 s (open sheet), 600 s (vesicle) | vesicle, 60 s → R = 93.3%; sheet → 3.1% |
| Lipids per vesicle (thin shell) | N = 2 × 4πr² / a₀ | r = 50 nm, a₀ = 0.70 nm² → N = 89,760 |

### 1.3 Field Trial: DETERGENT DRIFT

| Field | Spec |
|---|---|
| Setting | Reef tank intake. A cleaning crew rinsed soapy buckets into the overflow; single-tail detergent molecules are slipping into the walls of a culture of Organism-like cells. |
| Goal | Keep the walls' average packing parameter above 0.50 through three detergent waves (20%, 40%, 60% of wall molecules). |
| Direct manipulation (no MC) | Drag a lipid feed (standard head a₀ = 0.70 nm², P = 0.60, or small head a₀ = 0.55 nm², P = 0.77) into the intake; drag filter cartridges onto the pipe (each removes 0.10 of the detergent fraction). A live wall meter shows sheet vs micelle. |
| Hidden quantity | Mixed packing P_mix = x·P_det + (1 − x)·P_lipid (linear mixing, a game simplification stated on the results screen); detergent P = 0.30. |
| Stars | ★ all three waves held · ★★ with ≤ 3 filters · ★★★ with ≤ 1 filter (needs the small-head lipid: limit x ≤ 0.57, so only wave 3 needs one filter). |
| Time | 3–4 min |
| Lines | Pip: "I thought soap made things cleaner." Mira: "It does. It dissolves walls. Germs have walls. So do we." |
| Verified numbers | Standard lipid: x_max = (0.60 − 0.50)/(0.60 − 0.30) = 0.338 → waves 2 and 3 need 1 and 3 filters. Small head: x_max = 0.572 → only wave 3 needs 1 filter. |

### 1.4 LIFE CODE cards (6)

#### `hydrophobic` · MECHANISM · The Hydrophobic Effect

- **LITE:** Water molecules cling to each other with hydrogen bonds. A greasy (nonpolar) surface can't join in, so the water touching it is locked into a stiff cage. When greasy parts huddle together, less water is caged and the water gains freedom. That gain, not a repulsive force, pushes grease together. Readable form: ΔG = ΔH − T·ΔS (clustering frees water: ΔS > 0, so ΔG < 0)
- **DEEP CODE:** `\Delta G = \Delta H - T\,\Delta S`. Transfer of a small hydrocarbon from oil into water at 25 °C: ΔH ≈ 0, ΔS strongly negative (caged water), so ΔG = ΔH − TΔS > 0. Reverse it (tails cluster) and ΔG < 0.
- **Badge:** SCALAR (no vector badge)
```js
{
 "id": "hydrophobic",
 "ch": 1,
 "sub": "I.1",
 "kind": "MECHANISM",
 "title": "The Hydrophobic Effect",
 "plain": "Water molecules cling to each other with hydrogen bonds. A greasy (nonpolar) surface can't join in, so the water touching it is locked into a stiff cage. When greasy parts huddle together, less water is caged and the water gains freedom. That gain, not a repulsive force, pushes grease together.",
 "eq": "\\Delta G = \\Delta H - T\\,\\Delta S",
 "sym": [
  {
   "s": "ΔG",
   "m": "free-energy change (negative = happens on its own)",
   "u": "kJ/mol"
  },
  {
   "s": "ΔH",
   "m": "enthalpy change (bond energy)",
   "u": "kJ/mol"
  },
  {
   "s": "T",
   "m": "absolute temperature",
   "u": "K"
  },
  {
   "s": "ΔS",
   "m": "entropy change (freedom)",
   "u": "kJ/(mol·K)"
  }
 ],
 "who": "Walter Kauzmann named \"hydrophobic bonding\"",
 "when": "1959 (Charles Tanford's book {i:The Hydrophobic Effect}, 1973)",
 "limits": "Needs liquid water. Near 25 °C the effect is mostly entropy; it weakens in the cold and changes character when hot.",
 "stack": "Build the Suit IV (Heat Management: free energy, entropy) · Matter Kitchen polarity recap",
 "bonus": "BONUS: In 1773 Benjamin Franklin poured a teaspoon of oil on a pond on Clapham Common; it calmed about half an acre of water, a film one molecule thick.",
 "badge": "SCALAR",
 "deep": "Transfer of a small hydrocarbon from oil into water at 25 °C: ΔH ≈ 0, ΔS strongly negative (caged water), so ΔG = ΔH − TΔS > 0. Reverse it (tails cluster) and ΔG < 0."
}
```

#### `amphiphile` · STRUCTURE · Two-Faced Molecules (Amphiphiles)

- **LITE:** A phospholipid has a head that loves water (charged or polar) and two greasy fatty-acid tails that hide from it. One molecule, two personalities: that split is what lets it build walls. Readable form: per tail: v ≈ 0.0274 + 0.0269·n nm³; l_c ≈ 0.15 + 0.1265·n nm
- **DEEP CODE:** `v \approx 0.0274 + 0.0269\,n\ \text{nm}^3,\quad l_c \approx 0.15 + 0.1265\,n\ \text{nm}`. Each CH₂ adds about 0.0269 nm³ and 0.1265 nm (the C–C bond projected on the chain axis); the end group adds the constants.
- **Badge:** SCALAR (no vector badge)
```js
{
 "id": "amphiphile",
 "ch": 1,
 "sub": "I.1",
 "kind": "STRUCTURE",
 "title": "Two-Faced Molecules (Amphiphiles)",
 "plain": "A phospholipid has a head that loves water (charged or polar) and two greasy fatty-acid tails that hide from it. One molecule, two personalities: that split is what lets it build walls.",
 "eq": "v \\approx 0.0274 + 0.0269\\,n\\ \\text{nm}^3,\\quad l_c \\approx 0.15 + 0.1265\\,n\\ \\text{nm}",
 "sym": [
  {
   "s": "n",
   "m": "carbons in one fatty-acid tail",
   "u": "(count)"
  },
  {
   "s": "v",
   "m": "volume of one tail",
   "u": "nm³"
  },
  {
   "s": "l_c",
   "m": "fully stretched tail length",
   "u": "nm"
  }
 ],
 "who": "Charles Tanford",
 "when": "1972",
 "limits": "Saturated, fully stretched chains. A double bond kinks the tail: shorter and fatter.",
 "stack": "Matter Kitchen polarity recap",
 "bonus": "",
 "badge": "SCALAR",
 "deep": "Each CH₂ adds about 0.0269 nm³ and 0.1265 nm (the C–C bond projected on the chain axis); the end group adds the constants."
}
```

#### `packing` · LAW · The Packing Parameter (Shape Rule)

- **LITE:** Whether lipids make a ball, a tube or a sheet depends on their shape: how much tail volume sits under each head. Cone-shaped (one tail, big head) curves into a micelle; cylinder-shaped (two tails) lies flat in a bilayer. Readable form: P = v / (a₀ · l_c)
- **DEEP CODE:** `P = \dfrac{v}{a_0\,l_c}`. Bands: P ≤ 1/3 spherical micelle; 1/3–1/2 cylindrical micelle; 1/2–1 bilayer (vesicles); P > 1 inverted phases. Each band is the condition that a cone, wedge or cylinder of that shape can tile the surface with no gaps.
- **Badge:** SCALAR (no vector badge)
```js
{
 "id": "packing",
 "ch": 1,
 "sub": "I.1",
 "kind": "LAW",
 "title": "The Packing Parameter (Shape Rule)",
 "plain": "Whether lipids make a ball, a tube or a sheet depends on their shape: how much tail volume sits under each head. Cone-shaped (one tail, big head) curves into a micelle; cylinder-shaped (two tails) lies flat in a bilayer.",
 "eq": "P = \\dfrac{v}{a_0\\,l_c}",
 "sym": [
  {
   "s": "P",
   "m": "packing parameter",
   "u": "(no unit)"
  },
  {
   "s": "v",
   "m": "total tail volume",
   "u": "nm³"
  },
  {
   "s": "a₀",
   "m": "area per head at the water surface",
   "u": "nm²"
  },
  {
   "s": "l_c",
   "m": "tail length",
   "u": "nm"
  }
 ],
 "who": "Jacob Israelachvili, D. John Mitchell & Barry Ninham",
 "when": "1976",
 "limits": "A geometric estimate. a₀ shifts with salt, pH and temperature; mixtures behave roughly like an average.",
 "stack": "Build the Suit II (Galileo: geometry sets what a structure can do)",
 "bonus": "",
 "badge": "SCALAR",
 "deep": "Bands: P ≤ 1/3 spherical micelle; 1/3–1/2 cylindrical micelle; 1/2–1 bilayer (vesicles); P > 1 inverted phases. Each band is the condition that a cone, wedge or cylinder of that shape can tile the surface with no gaps."
}
```

#### `bilayer` · MECHANISM · Bilayers Close into Bubbles

- **LITE:** A flat bilayer still has edges where tails touch water. Curling up and closing removes every edge, so a sheet seals itself into a hollow sphere (a vesicle). Small tears heal the same way. Readable form: N ≈ 2 × 4πr² / a₀
- **DEEP CODE:** `N \approx \dfrac{2 \cdot 4\pi r^2}{a_0}`. Two leaflets, head surfaces at r and r − d: N = 4π[r² + (r − d)²]/a₀. With r = 50 nm, d = 4 nm, a₀ = 0.70 nm²: N ≈ 82,900, about 8% below the thin-shell value.
- **Badge:** SCALAR (no vector badge)
```js
{
 "id": "bilayer",
 "ch": 1,
 "sub": "I.1",
 "kind": "MECHANISM",
 "title": "Bilayers Close into Bubbles",
 "plain": "A flat bilayer still has edges where tails touch water. Curling up and closing removes every edge, so a sheet seals itself into a hollow sphere (a vesicle). Small tears heal the same way.",
 "eq": "N \\approx \\dfrac{2 \\cdot 4\\pi r^2}{a_0}",
 "sym": [
  {
   "s": "N",
   "m": "lipids in the vesicle",
   "u": "(count)"
  },
  {
   "s": "r",
   "m": "vesicle radius",
   "u": "nm"
  },
  {
   "s": "a₀",
   "m": "area per head",
   "u": "nm²"
  }
 ],
 "who": "Evert Gorter & François Grendel",
 "when": "1925",
 "limits": "Thin-shell estimate: good when r is much larger than the 4–5 nm bilayer thickness (the inner layer is slightly smaller).",
 "stack": "Build the Suit II (scaling: area grows as r²)",
 "bonus": "BONUS: Gorter and Grendel spread the lipids from red blood cells on water and found they covered about twice the cells' surface: two layers. Two of their errors happened to cancel; the answer survived anyway.",
 "badge": "SCALAR",
 "deep": "Two leaflets, head surfaces at r and r − d: N = 4π[r² + (r − d)²]/a₀. With r = 50 nm, d = 4 nm, a₀ = 0.70 nm²: N ≈ 82,900, about 8% below the thin-shell value."
}
```

#### `hooke-cells` · HISTORY · Cells (Hooke, 1665)

- **LITE:** Robert Hooke's book *Micrographia* showed cork as rows of tiny boxes he called cells. He was seeing the empty walls of dead plant cells, the first time anyone named the unit life is built from. Readable form: ≈ 1.2 × 10⁹ cells per cubic inch (Hooke's own count for cork)
- **DEEP CODE:** `\approx 1.2 \times 10^{9}\ \text{cells per cubic inch}`. Hooke estimated about 60 cells along a tenth of an inch, so roughly 1,100 per inch and over a billion per cubic inch.
- **Badge:** SCALAR (no vector badge)
```js
{
 "id": "hooke-cells",
 "ch": 1,
 "sub": "I.1",
 "kind": "HISTORY",
 "title": "Cells (Hooke, 1665)",
 "plain": "Robert Hooke's book Micrographia showed cork as rows of tiny boxes he called cells. He was seeing the empty walls of dead plant cells, the first time anyone named the unit life is built from.",
 "eq": "\\approx 1.2 \\times 10^{9}\\ \\text{cells per cubic inch}",
 "sym": [
  {
   "s": "10⁹",
   "m": "one billion",
   "u": "(count)"
  }
 ],
 "who": "Robert Hooke",
 "when": "1665",
 "limits": "Hooke saw walls, not living contents; the idea that all living things are made of cells came in the 1830s (Schleiden, Schwann).",
 "stack": "Build the Suit I (Optics HUD: lenses magnify)",
 "bonus": "",
 "badge": "SCALAR",
 "deep": "Hooke estimated about 60 cells along a tenth of an inch, so roughly 1,100 per inch and over a billion per cubic inch."
}
```

#### `dep-repel` · DEPRECATED · DEPRECATED · "Oil and Water Repel Each Other"

- **LITE:** The old story: oil and water push each other apart. In fact oil and water molecules attract each other slightly. Water simply attracts itself far more, and grease huddling frees caged water. Replaced by: The Hydrophobic Effect. Readable form: E(water–water) > E(oil–water) > 0: both attractive; water–water wins
- **DEEP CODE:** `E_{\text{water–water}} > E_{\text{oil–water}} > 0`. If oil–water were truly repulsive, mixing would be strongly endothermic; measured ΔH of mixing small hydrocarbons into water at 25 °C is close to zero.
- **Badge:** SCALAR (no vector badge)
```js
{
 "id": "dep-repel",
 "ch": 1,
 "sub": "I.1",
 "kind": "DEPRECATED",
 "title": "DEPRECATED · \"Oil and Water Repel Each Other\"",
 "plain": "The old story: oil and water push each other apart. In fact oil and water molecules attract each other slightly. Water simply attracts itself far more, and grease huddling frees caged water. Replaced by: The Hydrophobic Effect.",
 "eq": "E_{\\text{water–water}} > E_{\\text{oil–water}} > 0",
 "sym": [
  {
   "s": "E",
   "m": "strength of attraction between a molecule pair",
   "u": "kJ/mol"
  }
 ],
 "who": "Folk explanation; corrected by Kauzmann's analysis",
 "when": "replaced 1959",
 "limits": "Still a fine shortcut for cooking. Not for building cells.",
 "stack": "Matter Kitchen polarity recap",
 "bonus": "",
 "badge": "SCALAR",
 "deep": "If oil–water were truly repulsive, mixing would be strongly endothermic; measured ΔH of mixing small hydrocarbons into water at 25 °C is close to zero."
}
```

### 1.5 MUTATION LOG v1.1 · Wall Added. Wall Does Not Have Doors.

| Entry | Text |
|---|---|
| NEW FEATURE | Self-assembling lipid wall. No blueprint, no foreman. Water does all the work and doesn't even know it. |
| HARDWARE | Phospholipid bilayer, about 4–5 nm thick. Heads out, tails in, both rows facing the water. |
| THE NUMBERS | Two tails: P ≈ 0.60 → bilayer. About 9 × 10⁴ lipids per 100 nm vesicle. |
| DEPRECATED | "Oil and water hate each other." Molecules have no feelings. Water just likes itself more. |
| ROLLED BACK | Single-tail lipids. Formed micelles: great at hiding tails, useless at holding anything. |
| WONTFIX | Wall has no doors. Nothing gets in, nothing gets out. Ticket reassigned to v1.3 and Chapter II. |
| KEPT / FIX | Edges were the bug. Closing the sheet into a sphere is the fix. Small tears self-heal. |
| LEDGER | Hooke (1665) for the word. Gorter & Grendel (1925) for counting two layers. Kauzmann (1959) for naming the effect. |
| NEXT | v1.2: make it bigger. What could go wrong. |

**LIPID WALL · ONLINE** · ONLINE: Self-sealing bilayer around the Organism's contents. Heals small tears on its own. · OFFLINE: Doors. Size control. Water balance. · NEXT: I.2 · Bigger Is Not Better

## 2. Lesson I.2 · Bigger Is Not Better

| Field | Value |
|---|---|
| Crisis | Avram inflates the bubble to store more fuel; the rim thrives but the core starves. |
| Mechanism derived | Surface-to-volume: supply enters through the skin (∝ r²) but demand comes from the insides (∝ r³), so there is a largest viable radius r_max = 3J/q; fixes are stay small, divide, fold or stretch. |
| Anchor drama | Antonie van Leeuwenhoek (1674–1676) |
| Unlock | SIZE GOVERNOR (sub-card of MEMBRANE) |
| STACK LINK | **STACK LINK · Build the Suit Ch II · Galileo**: double every length and areas grow ×4 while volumes grow ×8 (why giants can't just be scaled up). Plus **Build the Suit Ch I · Optics HUD**: a single lens of short focal length is a powerful magnifier (how Leeuwenhoek saw cells). |

### 2.1 Story panels (8)

#### I.2 P01 · p10 · Lab

- **Image prompt (4:3):** THE TANK bay. Avram turns a large brass dial on the tank's control pedestal, grinning; inside the tall glass tank the amber-walled bubble has swollen to beach-ball size and fills much of the water column. Mira stands beside him, arms folded, one brow raised in sceptical warning. Sunlit dome, coral planters. + LAB SUFFIX
- **alt:** Avram turns a dial and the bubble in THE TANK swells to the size of a beach ball while Mira looks sceptical.
- **lines:**
  - `a`: Bigger bubble, bigger fuel tank. Like a bigger goalie: covers more net.
  - `v` [sceptic]: Bigger goalies get tired too. Watch the middle.
  - `n`: RADIUS ×10 · CORE FUEL: DROPPING.

#### I.2 P02 · p11 · Lab

- **Image prompt (4:3):** Holographic cutaway of the oversized bubble projected above the tank: the outer rim glows bright teal and busy with moving specks, while the centre is grey, dim and sluggish, specks barely moving. Avram leans in, puzzled; Mira points to the grey core with her stylus, deadpan. Microscale colour code: lipids amber, proteins teal, nucleic acids coral, water small pale-teal beads, salt ions larger coral beads. + LAB SUFFIX
- **alt:** A cutaway hologram shows the bubble's rim glowing and busy while its centre is grey and starved.
- **lines:**
  - `n`: CORE STARVING · RIM FINE.
  - `a`: Edge is fine, middle's gassed. That's a third-period shift. Why?
  - `v` [deadpan]: Food comes in through the skin. Who eats it?
  - `a`: Everything inside.

#### I.2 P03 · p12 · Lab

- **Image prompt (4:3):** Above the workbench, a glowing hologram shows two spheres built from small glowing unit cubes, one twice as wide as the other; the outer skin squares glow teal, the inner cubes glow amber, and the larger sphere has far more amber cubes. Avram counts on his fingers, focused; Mira gives a crisp nod; Pip watches over Avram's shoulder. + LAB SUFFIX
- **alt:** A hologram compares a small and a large sphere built from cubes; the large one has far more inside cubes than skin squares.
- **lines:**
  - `a`: Rink math. Make the rink twice as wide: boards double, ice goes ×4. In 3D, skin ×4, insides ×8.
  - `v` [tick-of-approval]: Skin grows with r squared. Hunger grows with r cubed. Hunger wins.

#### I.2 P04 · p13 · Lab

- **Image prompt (4:3):** Pip Osmo, sticky notes fluttering on his sleeves, holds up a paper bag he has pleated into an accordion, looking delighted with himself. Mira, beside him, gives a reluctant, narrow-eyed concession look. Avram, grinning, mimes marking a calendar in the air. Bright lab bench, brass fittings, coral. + LAB SUFFIX
- **alt:** Pip proudly holds up a pleated paper bag; Mira looks grudgingly convinced and Avram grins.
- **lines:**
  - `f`: So the trick isn't being big. It's having more outside per inside.
  - `v` [grudging]: ...Annoyingly, that's exactly it.
  - `a`: Pip scores. Somebody mark the date.

#### I.2 P05 · p14 · Lab

- **Image prompt (4:3):** Microscope station at the tank rim: a large brass-and-glass microscope projects a round glowing view of a tide-pool water drop onto a curved screen: tiny single-celled swimmers, glassy diatoms, a few beating-hair ciliates, all small. HIDDEN TARDIGRADE (running gag): one tiny chubby eight-legged tardigrade at the lower-right edge of the projected drop, half hidden behind a diatom, easy to miss. Avram and Mira look up at the screen from the left. Microscale colour code: lipids amber, proteins teal, nucleic acids coral, water small pale-teal beads, salt ions larger coral beads. + LAB SUFFIX
- **alt:** A microscope projects a tide-pool drop full of tiny single-celled swimmers; a small tardigrade hides at the lower right.
- **lines:**
  - `n`: TIDE-POOL SAMPLE · EVERY SINGLE CELL IN HERE IS TINY.
  - `a`: They all stayed small. Everybody got the memo but us.
  - `v` [deadpan]: Nature got the memo a few billion years ago. You got it at lunch.

#### I.2 P06 · p15 · Historical-only

- **Image prompt (4:3):** Delft, 1674, daylight at a tall leaded window. Antonie van Leeuwenhoek (broad face, long curled wig, dark coat, white collar, following the 1686 Verkolje portrait) holds a tiny flat brass-plate microscope with a single bead lens right up to his eye, squinting with intense focus. Behind him, shelves of folded cloth bolts from his draper's shop; on the table, small glass vials of water. + HIST SUFFIX
- **alt:** Antonie van Leeuwenhoek holds a tiny brass single-lens microscope to his eye at a window in his cloth shop.
- **lines:**
  - `n`: DELFT · 1674 · ANTONIE VAN LEEUWENHOEK, CLOTH MERCHANT.
  - `n`: He makes lenses smaller than a pea, the best magnifying about 270 times, and refuses to say exactly how.

#### I.2 P07 · p16 · Historical-only

- **Image prompt (4:3):** Leeuwenhoek's study by candlelight: he leans back from his tiny microscope with a look of pure astonishment, one hand raised; on the desk, a glass of murky lake water, a quill, and several folded letters with red wax seals (illegible scribble only). Warm umber palette with a single teal glint in the water glass. + HIST SUFFIX
- **alt:** Leeuwenhoek leans back from his microscope, astonished, beside a glass of lake water and sealed letters.
- **lines:**
  - `n`: In a drop of lake water he finds animalcules: tiny living things, darting. He writes to the Royal Society in London. In Dutch.
  - `n`: London's reply, roughly: really?

#### I.2 P08 · p17 · Lab

- **Image prompt (4:3):** THE TANK, afternoon. The Organism is small again: a handful of small glossy amber-walled bubbles glow evenly bright teal inside, all healthy. Avram relaxes against the tank rail, satisfied; Mira, tablet in hand, glances meaningfully toward Pip, who is wandering past in the background carrying two buckets. + LAB SUFFIX
- **alt:** Several small healthy bubbles glow in THE TANK; Avram relaxes while Mira glances at Pip carrying two buckets.
- **lines:**
  - `n`: MUTATION LOG v1.2 · SHRUNK SELF. FEELS GREAT.
  - `a`: Small and fed beats big and gassed. Short shifts win games.
  - `v` [deadpan]: Enjoy it. Someone's about to move your tank.

### 2.2 Interactive Toy: BUBBLE BUILDER · SIZE LIMIT

| Field | Spec |
|---|---|
| Hook | `window.KIA_TOY_I2` |
| Fail-able goal | Grow the Organism as large as possible while every part of it stays fed (supply through the membrane ≥ demand from the volume). |
| Fail state | The core flashes red (supply < demand) and the creature loses fuel; three red flashes end the attempt. |
| Controls | Radius slider (0.5–12 µm), shape picker (sphere, thread, folded sphere), fold factor f (1.0–3.0), DIVIDE button (split into n equal daughters). Mission sets uptake J (20–90 zmol µm⁻² s⁻¹) and demand q (15–60 zmol µm⁻³ s⁻¹). |
| Constraints | J is fixed by the membrane (per µm² of skin); q is fixed by the chemistry (per µm³ of insides). Volume is conserved on division. |
| Hidden / derived quantity | r_max = 3J/q (sphere), a_max = 2J/q (long thread), fold needed f = r/r_max, daughters needed n = ⌈(r/r_max)³⌉. |
| Par & stars | ★ M1–M3 passed · ★★ each passed on the first lock-in · ★★★ ★★ plus M4 total volume ≥ 4,000 µm³. |
| Break-One-Rule switch | **MAKE SKIN GROW LIKE INSIDES**: Area is forced to scale as r³ instead of r². Supply now rises as fast as demand, so the core never goes red at any size: the bubble swells until it hits the tank glass in about 8 s. Banner: "THIS UNIVERSE DOES NOT EXIST." Mira: "Congratulations. You broke geometry." Never counts toward missions or stars. |

**Missions**

| # | Mission | Goal & pass condition |
|---|---|---|
| M1 | Find the edge | Grow a sphere until the core goes red; lock in the largest radius that stays fed. Pass: within ±3% of r_max = 3J/q (e.g. J = 40, q = 30 → 4.0 µm). |
| M2 | Same cargo, new shape | Keep volume fixed at 1,000 µm³ (a sphere would need r = 6.20 µm, starving) and pass the supply test by switching to a thread or folded sphere. |
| M3 | Divide to survive | A cell at r = 6.0 µm with r_max = 4.0 µm must split into equal daughters that are all fed. Pass: n = 4 (fewest that works; (6/4)³ = 3.375). |
| M4 · APEX | Biggest fed body | BONUS: Reach the largest total volume with fold factor capped at 2.0 and threads capped at 250 µm long. Copy: "Charm slots: two. Pick your build." |

**Deterministic hook API** (`window.KIA_TOY_I2`)

- `seed(n) · setParams({J, q}) · setShape('sphere'|'thread'|'fold', {r, a, L, f})`
- `supply()` → J·A (zmol/s) · demand() → q·V (zmol/s) · fed() → supply ≥ demand
- `divide(n)` → n spheres of radius r/n^(1/3) (volume conserved)
- `breakRule(bool) · state()` → {r, A, V, supply, demand, fed, redFlashes, stars}

**Math verified by tests/verify_answers.py (calculus-free)**

| Quantity | Equation | Worked check |
|---|---|---|
| Sphere | A = 4πr², V = (4/3)πr³, A/V = 3/r | r = 2 µm → A/V = 1.5 µm⁻¹ |
| Starvation radius | J·4πr² = q·(4/3)πr³ → r_max = 3J/q | J = 40, q = 30 → r_max = 4.00 µm |
| Thread (ends ignored) | A/V = 2/a → a_max = 2J/q | a_max = 2.667 µm |
| Folded sphere | f·J·4πr² ≥ q·(4/3)πr³ → f ≥ r/r_max | r = 6 µm → f ≥ 1.50 |
| Division | daughter radius = r/n^(1/3); n_min = ⌈(r/r_max)³⌉ | r = 6, r_max = 4 → n = 4; daughter r = 3.78 µm |

### 2.3 Field Trial: THE PLANKTON GRANT

| Field | Spec |
|---|---|
| Setting | Tidewell Plankton Nursery Bay. A donor wants three "giant single-cell" display creatures; each must be fed everywhere and fit the 250 µm display port. |
| Goal | Design three cells (briefs A, B, C) at J = 40, q = 30 that meet a minimum volume and pass the supply test. |
| Direct manipulation (no MC) | Drag-build each cell: sphere radius handle, thread radius and length handles, fold-factor dial (max 2.0). A live supply-vs-demand bar fills as you drag. |
| Hidden quantity | r_max = 3J/q = 4.0 µm, a_max = 2J/q ≈ 2.67 µm; fold f ≥ r/r_max; thread length L = V/(πa²). |
| Stars | ★ all three briefs met · ★★ least total membrane area within 15% of par · ★★★ within 5% of par. |
| Time | 4–5 min |
| Lines | Mira: "Biggest single cell. Fed. In a 250-micron port. Show me." Avram: "Long and skinny. Like a stick, not a puck." |
| Verified numbers | A: V ≥ 200 µm³ → plain sphere r = 3.63 µm (< 4, fed). B: V ≥ 1,000 µm³ → sphere r = 6.20 µm needs f ≥ 1.55 (allowed) or thread a = 2.5 µm, L ≥ 50.9 µm. C: V ≥ 4,000 µm³ → sphere needs f ≥ 2.46 (> 2.0, refused); thread a = 2.5 µm, L = 203.7 µm (fits 250 µm). |

### 2.4 LIFE CODE cards (6)

#### `sav` · LAW · Surface-to-Volume Ratio

- **LITE:** Everything a cell eats or dumps crosses its skin, but everything inside it needs feeding. Grow bigger and the skin falls behind the insides. Readable form: A/V = 3/r (sphere); 6/L (cube of side L)
- **DEEP CODE:** `\dfrac{A}{V} = \dfrac{4\pi r^2}{\tfrac{4}{3}\pi r^3} = \dfrac{3}{r}`. Marginal version: dA/dV = 2/r for a sphere, so each extra µm³ of insides brings less and less new skin.
- **Badge:** SCALAR (no vector badge)
```js
{
 "id": "sav",
 "ch": 1,
 "sub": "I.2",
 "kind": "LAW",
 "title": "Surface-to-Volume Ratio",
 "plain": "Everything a cell eats or dumps crosses its skin, but everything inside it needs feeding. Grow bigger and the skin falls behind the insides.",
 "eq": "\\dfrac{A}{V} = \\dfrac{4\\pi r^2}{\\tfrac{4}{3}\\pi r^3} = \\dfrac{3}{r}",
 "sym": [
  {
   "s": "A",
   "m": "surface area",
   "u": "µm²"
  },
  {
   "s": "V",
   "m": "volume",
   "u": "µm³"
  },
  {
   "s": "r",
   "m": "radius",
   "u": "µm"
  }
 ],
 "who": "Galileo Galilei (square–cube law, Two New Sciences)",
 "when": "1638",
 "limits": "Smooth shapes. Folds, flattening and long thin shapes cheat the rule (see Fold, Flatten, Stretch).",
 "stack": "Build the Suit Ch II · Galileo (scaling)",
 "bonus": "",
 "badge": "SCALAR",
 "deep": "Marginal version: dA/dV = 2/r for a sphere, so each extra µm³ of insides brings less and less new skin."
}
```

#### `rmax` · LAW · The Starvation Radius

- **LITE:** Supply comes in per square micrometre of skin; demand is per cubic micrometre of insides. Set them equal and there is a largest radius at which the cell can still feed itself. Readable form: J·4πr² = q·(4/3)πr³ → r_max = 3J/q
- **DEEP CODE:** `J \cdot 4\pi r^2 = q \cdot \tfrac{4}{3}\pi r^3 \;\Rightarrow\; r_{\max} = \dfrac{3J}{q}`. Supply/demand = 3J/(q·r): halves every time r doubles.
- **Badge:** SCALAR (no vector badge)
```js
{
 "id": "rmax",
 "ch": 1,
 "sub": "I.2",
 "kind": "LAW",
 "title": "The Starvation Radius",
 "plain": "Supply comes in per square micrometre of skin; demand is per cubic micrometre of insides. Set them equal and there is a largest radius at which the cell can still feed itself.",
 "eq": "J \\cdot 4\\pi r^2 = q \\cdot \\tfrac{4}{3}\\pi r^3 \\;\\Rightarrow\\; r_{\\max} = \\dfrac{3J}{q}",
 "sym": [
  {
   "s": "J",
   "m": "uptake per area of membrane",
   "u": "zmol µm⁻² s⁻¹"
  },
  {
   "s": "q",
   "m": "consumption per volume",
   "u": "zmol µm⁻³ s⁻¹"
  },
  {
   "s": "r_max",
   "m": "largest fed radius",
   "u": "µm"
  }
 ],
 "who": "Derived in the Toy; idea popularised by J. B. S. Haldane's essay \"On Being the Right Size\"",
 "when": "1926",
 "limits": "Assumes uniform demand and a fixed J; ignores how long food takes to reach the centre (that's Chapter V).",
 "stack": "Build the Suit Ch II · Galileo",
 "bonus": "BONUS: Haldane's essay also explains why a mouse survives a fall that a horse does not; same square–cube logic.",
 "badge": "SCALAR",
 "deep": "Supply/demand = 3J/(q·r): halves every time r doubles."
}
```

#### `divide` · MECHANISM · Divide to Survive

- **LITE:** Splitting one cell into equal daughters keeps the total volume but adds skin. Each daughter is smaller, so each is better fed. Readable form: daughter radius r/n^(1/3); n_min = ⌈(r/r_max)³⌉; total area grows ×n^(1/3)
- **DEEP CODE:** `r_d = \dfrac{r}{n^{1/3}},\qquad n_{\min} = \left\lceil \left(\dfrac{r}{r_{\max}}\right)^{3} \right\rceil`. Total area after splitting: n·4π(r/n^(1/3))² = n^(1/3)·4πr².
- **Badge:** SCALAR (no vector badge)
```js
{
 "id": "divide",
 "ch": 1,
 "sub": "I.2",
 "kind": "MECHANISM",
 "title": "Divide to Survive",
 "plain": "Splitting one cell into equal daughters keeps the total volume but adds skin. Each daughter is smaller, so each is better fed.",
 "eq": "r_d = \\dfrac{r}{n^{1/3}},\\qquad n_{\\min} = \\left\\lceil \\left(\\dfrac{r}{r_{\\max}}\\right)^{3} \\right\\rceil",
 "sym": [
  {
   "s": "n",
   "m": "number of equal daughters",
   "u": "(count)"
  },
  {
   "s": "r_d",
   "m": "daughter radius",
   "u": "µm"
  }
 ],
 "who": "Cells from cells: Robert Remak, popularised by Rudolf Virchow",
 "when": "1852–1855",
 "limits": "Equal split, volume conserved. Real cells copy their recipe first (Chapter III).",
 "stack": "Build the Suit Ch II (scaling)",
 "bonus": "",
 "badge": "SCALAR",
 "deep": "Total area after splitting: n·4π(r/n^(1/3))² = n^(1/3)·4πr²."
}
```

#### `fold` · MECHANISM · Fold, Flatten, Stretch

- **LITE:** If a cell must stay big, it can cheat geometry: fold its membrane (more skin per volume), flatten, or stretch into a long thin thread where no point is far from the surface. Readable form: fold factor f ≥ r/r_max; thread radius a ≤ 2J/q
- **DEEP CODE:** `f \ge \dfrac{r}{r_{\max}},\qquad a_{\max} = \dfrac{2J}{q}`. Thread: A/V = 2πaL/(πa²L) = 2/a, so J·2/a ≥ q gives a ≤ 2J/q.
- **Badge:** SCALAR (no vector badge)
```js
{
 "id": "fold",
 "ch": 1,
 "sub": "I.2",
 "kind": "MECHANISM",
 "title": "Fold, Flatten, Stretch",
 "plain": "If a cell must stay big, it can cheat geometry: fold its membrane (more skin per volume), flatten, or stretch into a long thin thread where no point is far from the surface.",
 "eq": "f \\ge \\dfrac{r}{r_{\\max}},\\qquad a_{\\max} = \\dfrac{2J}{q}",
 "sym": [
  {
   "s": "f",
   "m": "fold factor (real area ÷ smooth area)",
   "u": "(no unit)"
  },
  {
   "s": "a",
   "m": "thread radius",
   "u": "µm"
  }
 ],
 "who": "Microvilli first seen clearly with the electron microscope",
 "when": "1950s",
 "limits": "Thread rule ignores the end caps (good when length ≫ radius). Folding costs membrane material.",
 "stack": "Build the Suit Ch II (scaling)",
 "bonus": "BONUS: The gut lining folds and refolds its surface; its absorbing area is many times its smooth area.",
 "badge": "SCALAR",
 "deep": "Thread: A/V = 2πaL/(πa²L) = 2/a, so J·2/a ≥ q gives a ≤ 2J/q."
}
```

#### `animalcules` · HISTORY · Animalcules (Leeuwenhoek, 1674–1676)

- **LITE:** A Delft cloth merchant with homemade single-bead lenses saw living single cells for the first time: protists in lake water (1674) and, in 1676, far smaller ones that were almost certainly bacteria. Readable form: M ≈ 250 mm / f (simple magnifier)
- **DEEP CODE:** `M \approx \dfrac{250\ \text{mm}}{f}`. M = 250 mm/f assumes the image is viewed at the near point (25 cm).
- **Badge:** SCALAR (no vector badge)
```js
{
 "id": "animalcules",
 "ch": 1,
 "sub": "I.2",
 "kind": "HISTORY",
 "title": "Animalcules (Leeuwenhoek, 1674–1676)",
 "plain": "A Delft cloth merchant with homemade single-bead lenses saw living single cells for the first time: protists in lake water (1674) and, in 1676, far smaller ones that were almost certainly bacteria.",
 "eq": "M \\approx \\dfrac{250\\ \\text{mm}}{f}",
 "sym": [
  {
   "s": "M",
   "m": "magnification",
   "u": "(×)"
  },
  {
   "s": "f",
   "m": "focal length of the lens",
   "u": "mm"
  }
 ],
 "who": "Antonie van Leeuwenhoek",
 "when": "1674–1676",
 "limits": "Simple-magnifier formula; a bead lens about 1 mm in focal length gives roughly 250×.",
 "stack": "Build the Suit Ch I · Optics HUD",
 "bonus": "BONUS: He wrote around 190 letters to the Royal Society, all in Dutch, and was elected a Fellow in 1680.",
 "badge": "SCALAR",
 "deep": "M = 250 mm/f assumes the image is viewed at the near point (25 cm)."
}
```

#### `dep-spontgen` · DEPRECATED · DEPRECATED · Spontaneous Generation

- **LITE:** The old idea: life springs from mud, meat or grain on its own. Leeuwenhoek argued that weevils and fleas hatch from eggs; Francesco Redi had shown maggots come from fly eggs (1668). Replaced by: cells come only from cells. Readable form: cell → cell + cell (never mud → cell)
- **DEEP CODE:** `\text{cell} \rightarrow \text{cell} + \text{cell}`.
- **Badge:** SCALAR (no vector badge)
```js
{
 "id": "dep-spontgen",
 "ch": 1,
 "sub": "I.2",
 "kind": "DEPRECATED",
 "title": "DEPRECATED · Spontaneous Generation",
 "plain": "The old idea: life springs from mud, meat or grain on its own. Leeuwenhoek argued that weevils and fleas hatch from eggs; Francesco Redi had shown maggots come from fly eggs (1668). Replaced by: cells come only from cells.",
 "eq": "\\text{cell} \\rightarrow \\text{cell} + \\text{cell}",
 "sym": [
  {
   "s": "→",
   "m": "gives rise to",
   "u": ""
  }
 ],
 "who": "Redi (1668), Leeuwenhoek; final blow by Louis Pasteur",
 "when": "1668–1862",
 "limits": "How the very first cells arose is a separate open question (Finale, UNFINISHED BLUEPRINTS).",
 "stack": "",
 "bonus": "BONUS: Pasteur's swan-neck flasks (1859–1862) return in Chapter II.",
 "badge": "SCALAR",
 "deep": ""
}
```

### 2.5 MUTATION LOG v1.2 · Shrunk Self. Feels Great.

| Entry | Text |
|---|---|
| NEW FEATURE | Size governor. Organism now checks skin against insides before growing. |
| HARDWARE | Optional membrane folds and a DIVIDE routine (volume conserved, skin added). |
| THE NUMBERS | r_max = 3J/q. At J = 40, q = 30: 4.0 µm. Doubling r halves supply per demand. |
| DEPRECATED | Spontaneous generation. Life does not come from mud. Cells come from cells. |
| ROLLED BACK | Beach-ball mode (radius ×10). Rim fed, core starving, morale low. |
| WONTFIX | Infinite folding. Costs membrane, and food still has to travel to the middle. Filed as a cold case. |
| KEPT / FIX | Small is fast. When big is required: fold, flatten, stretch or split. |
| LEDGER | Leeuwenhoek (1674–76) for seeing small life. Galileo (1638) for the square–cube law. Pip (today) for "more outside per inside." |
| NEXT | v1.3: somebody is moving the tank. |

**SIZE GOVERNOR · ONLINE** · ONLINE: Grows only while skin can feed the insides; divides when it can't. · OFFLINE: Water balance. Power. · NEXT: I.3 · The Water Rush

## 3. Lesson I.3 · The Water Rush

| Field | Value |
|---|---|
| Crisis | Pip swaps the sticky notes and drops the seawater-salty Organism into fresh water; it swells and pops. |
| Mechanism derived | Osmosis: the membrane lets water through but not salt, so water flows toward the saltier side; osmotic pressure Π = cRT is far more than a bare bilayer can hold, so cells add a wall, match the salt, or pump water out. |
| Anchor drama | Leeuwenhoek's witnesses and Hooke's replication (1677) |
| Unlock | WATER BAILER (completes MEMBRANE · SYSTEM ONLINE) |
| STACK LINK | **STACK LINK · Build the Suit Ch III · Pascal**: pressure in a fluid pushes equally in every direction, and it takes a real push (force per area) to stop a flow. Osmotic pressure is that push. |

### 3.1 Story panels (8)

#### I.3 P01 · p18 · Lab

- **Image prompt (4:3):** THE TANK bay, early afternoon. Pip Osmo, cheerful and distracted, carries the small glowing Organism in a glass vial toward two basins on a bench: one with blue-green seawater and a white salt-crust ring, one with clear rainwater. Blank sticky notes on the two basins are visibly swapped (one half-peeling off). Avram, in the background, raises a hand in warning; Mira glances up from her tablet. + LAB SUFFIX
- **alt:** Pip carries the Organism toward two basins whose sticky notes are swapped while Avram raises a hand in warning.
- **lines:**
  - `n`: 14:02 · TANK MAINTENANCE · PIP ON DUTY.
  - `f`: Seawater for the Organism, fresh for the ferns. Sticky notes don't lie.
  - `a`: Pip. Your sticky notes are on the wrong buckets.
  - `f`: They're on buckets. That's the main thing.

#### I.3 P02 · p19 · Lab

- **Image prompt (4:3):** The Organism floats in the clear freshwater basin, visibly swollen: round, taut and shiny, its amber wall stretched thin and glowing a warning amber; a soft amber alarm light pulses over the bench. Mira stares at Pip with a stern, flat look; Pip smiles nervously, hands half-raised. + LAB SUFFIX
- **alt:** The Organism swells, round and taut, in fresh water while Mira stares sternly at a nervous Pip.
- **lines:**
  - `n`: OUTSIDE: FRESH. INSIDE: SEAWATER-SALTY. VOLUME +4%… +5%…
  - `v` [stern]: Pip.
  - `f`: In my defence, it looks very healthy. Very round.

#### I.3 P03 · p20 · Lab

- **Image prompt (4:3):** The swollen bubble bursts with a gentle, sparkly pop: a soft spray of glittering teal and amber specks drifting outward in the basin like confetti (calm, zero gore). Pip, hands on his head, is mortified; Avram winces; Mira presses her palm to her forehead in a full facepalm. + LAB SUFFIX
- **alt:** The bubble pops in a soft spray of glittering specks; Pip clutches his head and Mira facepalms.
- **lines:**
  - `n`: MEMBRANE FAILURE · ORGANISM RESTORED FROM BACKUP.
  - `v` [facepalm]: He put the salty water on the wrong side of the membrane.
  - `a`: So it drank the bath until it popped.

#### I.3 P04 · p21 · Lab

- **Image prompt (4:3):** Avram stands before a large glowing hologram of a membrane cross-section: small pale-teal water beads pass freely through the amber bilayer in both directions, but more flow toward the side crowded with larger coral salt ions, which cannot pass. Mira beside him, sceptical brow raised, stylus poised. Microscale colour code: lipids amber, proteins teal, nucleic acids coral, water small pale-teal beads, salt ions larger coral beads. + LAB SUFFIX
- **alt:** A hologram shows water passing through the membrane toward the salty side while salt ions are blocked; Avram explains to a sceptical Mira.
- **lines:**
  - `a`: The wall's a blue line. Water's onside both ways, salt never crosses.
  - `v` [sceptic]: So why does water pile in on the salty side?
  - `a`: Fresh side has more free water hitting the wall. More crosses in than out. Net flood.

#### I.3 P05 · p22 · Lab

- **Image prompt (4:3):** On the bench, a tall glass U-tube with a membrane at the bottom bend: the water column on the salty (faintly coral-tinted) arm has risen higher than the clear arm. Avram presses a brass piston down on the salty arm to hold the levels even, concentrating; Mira watches, deadpan, holding her tablet. + LAB SUFFIX
- **alt:** Avram presses a piston on the salty side of a U-tube to stop water rising while Mira watches.
- **lines:**
  - `n`: STACK LINK · BUILD THE SUIT III · PASCAL.
  - `a`: Push back hard enough and the flood stops. That push is the osmotic pressure.
  - `v` [deadpan]: Seawater against fresh: about twenty-four atmospheres. Your bubble takes almost none.

#### I.3 P06 · p23 · Historical-only

- **Image prompt (4:3):** Delft, 1677, Leeuwenhoek's study in daylight. A short line of respectably dressed Delft citizens (a notary in black with a white collar, a pastor, a well-to-do merchant) wait their turn as one bends to peer through Leeuwenhoek's tiny brass microscope; Leeuwenhoek stands beside them, arms folded, quietly confident. On the table, documents with wax seals (illegible scribble). + HIST SUFFIX
- **alt:** Respectable Delft citizens take turns looking through Leeuwenhoek's microscope as witnesses while he waits, confident.
- **lines:**
  - `n`: DELFT · 1677. London doubts the animalcules.
  - `n`: Leeuwenhoek invites respected Delft witnesses, a notary and a pastor among them, to look for themselves and sign statements.

#### I.3 P07 · p24 · Historical-only

- **Image prompt (4:3):** London, November 1677, a wood-panelled Royal Society meeting room lit by tall windows. Robert Hooke (lean, slightly stooped, long brown hair, seen from three-quarter behind so his face stays in shadow) stands beside a microscope on a table as bewigged gentlemen in dark coats lean in one by one to look, their faces turning from doubt to surprise. + HIST SUFFIX
- **alt:** Hooke, seen from behind, shows a microscope to Royal Society gentlemen whose faces turn from doubt to surprise.
- **lines:**
  - `n`: LONDON · NOVEMBER 1677. Hooke builds his own instruments, hunts until he finds the animalcules too, and shows the Society.
  - `n`: The doubting stops once they look.

#### I.3 P08 · p25 · Lab

- **Image prompt (4:3):** THE TANK at golden hour. Inside the tall glass tank the Organism floats intact in brackish water; inside it, a small glowing teal bubble (a water pump vacuole) visibly pulses, squeezing water out in a tiny jet. The Leak sulks outside the glass. Avram, relaxed and proud, gestures at it; Mira, beside him, shows a rare, small, restrained half-smile (warm, not romantic), tablet lowered; Pip in the background gives two thumbs up. + LAB SUFFIX
- **alt:** The intact Organism pulses a tiny water pump while Avram gestures proudly and Mira allows a rare half-smile.
- **lines:**
  - `a`: Three fixes: armour wall, match the salt, or bail nonstop. We bail. Penalty kill forever.
  - `n`: MUTATION LOG v1.3 · STOPPED EXPLODING. MOSTLY. SYSTEM ONLINE: MEMBRANE.
  - `v` [half-smile]: ...Alive. For now. Don't make it weird.

### 3.2 Interactive Toy: BUBBLE BUILDER · WATER RUSH

| Field | Spec |
|---|---|
| Hook | `window.KIA_TOY_I3` |
| Fail-able goal | Keep the cell intact for 60 s while the outside salinity swings; par: fewest pumps. |
| Fail state | Volume above +6% (membrane tears; area strain over 4%) or below −10% (cell shrivels and stalls). |
| Controls | Outside salinity follows the mission's schedule; Avram places pumps (each removes 1.5 fL/s of water, i.e. 1.5 µm³/s), toggles a wall (holds up to a set pressure), or adds trapped solute to match. Rhythm cue: each pump pulses on a steady eighth-note beat (drum tie-in, sound optional). |
| Constraints | Cell radius 5.0 µm (V₀ = 523.6 fL), inside 1.00 osmol/L, water permeability k = 0.02 fL µm⁻² s⁻¹ per osmol/L, membrane tears at 4% area strain. |
| Hidden / derived quantity | Equilibrium volume V = V₀·C_in/C_out; tear limit V/V₀ = (1 + ε)^(3/2); inflow Q = k·A·ΔC; osmotic pressure Π = cRT. |
| Par & stars | ★ M1–M3 passed · ★★ M3 at par (no extra pumps) · ★★★ ★★ plus M4 within ±3%. |
| Break-One-Rule switch | **LET SALT THROUGH THE MEMBRANE**: The membrane becomes leaky to solutes. Salt crosses until inside equals outside, so osmotic swelling never happens; but every useful molecule leaks out too and the Organism's contents match the sea within about 10 s (The Leak wins on points). Console: "No more water rush. Also no more you." Never counts toward missions or stars. |

**Missions**

| # | Mission | Goal & pass condition |
|---|---|---|
| M1 | Which way? | Commit, then see: predict swell / shrink / nothing for three beakers (fresh 0.00, matched 1.00, brine 2.00 osmol/L); then watch. |
| M2 | Find the match | Dial the outside salinity until the cell neither swells nor shrinks. Pass: 1.00 ± 0.02 osmol/L. |
| M3 | Survive the swing | Outside drops to 0.20 osmol/L for 60 s. Pumps needed for initial inflow: Q = 5.03 fL/s → n = 4. Par: 4 pumps. |
| M4 · APEX | Wall or pump? | BONUS: Choose a wall instead: what pressure must it hold in fresh water at 25 °C? Π = cRT = 2.48 MPa ≈ 24.5 atm. |

**Deterministic hook API** (`window.KIA_TOY_I3`)

- `seed(n) · setSchedule([{t, Cout}]) · addPump() · removePump() · setWall(maxPa) · setInside(C)`
- `run(seconds)` → fixed dt = 1/30 s: dV = (k·A·(C_in − C_out) − pumps·1.5)·dt with C_in = n_solute/V
- `volumeRatio() · areaStrain()` → (V/V₀)^(2/3) − 1 · torn() · shrivelled()
- `breakRule(bool) · state()` → {V, ratio, strain, pumps, torn, stars}

**Math verified by tests/verify_answers.py (calculus-free)**

| Quantity | Equation | Worked check |
|---|---|---|
| Direction | water flows toward higher solute concentration | C_out < C_in → swell; C_out > C_in → shrink |
| Equilibrium volume | V = V₀ · C_in / C_out (trapped solute, ideal) | C_out = 0.20 → V/V₀ = 5.0 (it tears long before) |
| Tear limit | V_max/V₀ = (1 + ε)^(3/2) | ε = 0.04 → 1.0606 (+6.1%); minimum safe outside = 0.943 osmol/L |
| Inflow | Q = k·4πr²·ΔC | r = 5, ΔC = 0.80 → Q = 5.027 fL/s; pumps = ⌈Q/1.5⌉ = 4 |
| Time to tear with no pumps | t ≈ (V_max − V₀)/Q | ≈ 6.3 s |
| Osmotic pressure | Π = c·R·T (c in mol/m³, R = 8.314 J mol⁻¹ K⁻¹, T in K) | ΔC = 1.00 osmol/L, 298.15 K → 2479 kPa = 24.46 atm |

### 3.3 Field Trial: STORM, THEN SUN

| Field | Spec |
|---|---|
| Setting | Tidewell's outer tide pools. At 09:00 a storm drain bursts and floods a 1,000 L culture pool with 600 L of rain; by afternoon the savanna sun is evaporating it. |
| Goal | Keep a tray of marine cells (inside 1.00 osmol/L) between −10% and +6% volume through a compressed 3-minute day. |
| Direct manipulation (no MC) | Timeline drag-and-drop: brine top-ups (3.0 osmol/L, 50 L blocks), pumps per tray, a shade canopy that halves evaporation, and one emergency move to the reef tank (costs a star). |
| Hidden quantity | Salt is conserved: C = total osmoles / volume; mixing C = (C₁V₁ + C₂V₂)/(V₁ + V₂); safe band C_in/1.0606 ≤ C_out ≤ C_in/0.90. |
| Stars | ★ tray survives · ★★ no emergency move and ≤ par brine (250 L) · ★★★ ★★ plus canopy timed so no top-up is wasted. |
| Time | 4–5 min |
| Lines | Pip: "Rain is just free water, right?" Mira: "For ferns." |
| Verified numbers | After rain: C = 0.625 osmol/L, below the tear limit 0.943. Brine needed: (1000 + 3x)/(1600 + x) ≥ 0.943 → x ≥ 247.2 L, so par = 250 L (five blocks) → C = 0.946 osmol/L. Afternoon: 1,750 osmol stays in the pool; cells hit −10% when C = 1.111, i.e. V = 1575 L, so at most 275 L may evaporate before the canopy must be up. |

### 3.4 LIFE CODE cards (5)

#### `osmosis` · MECHANISM · Osmosis

- **LITE:** When a membrane lets water through but blocks dissolved stuff, water flows toward the side with more dissolved particles (less free water). It isn't pulled by salt; more free water simply hits and crosses from the dilute side. Readable form: C_out < C_in → water in (swell); C_out > C_in → water out (shrink)
- **DEEP CODE:** `C_{\text{out}} < C_{\text{in}} \;\Rightarrow\; \text{water in (swell)}`. Equivalent statement: water moves down its own chemical-potential gradient, μ_w = μ_w° + RT ln x_w (water's mole fraction).
- **Badge:** SCALAR (no vector badge)
```js
{
 "id": "osmosis",
 "ch": 1,
 "sub": "I.3",
 "kind": "MECHANISM",
 "title": "Osmosis",
 "plain": "When a membrane lets water through but blocks dissolved stuff, water flows toward the side with more dissolved particles (less free water). It isn't pulled by salt; more free water simply hits and crosses from the dilute side.",
 "eq": "C_{\\text{out}} < C_{\\text{in}} \\;\\Rightarrow\\; \\text{water in (swell)}",
 "sym": [
  {
   "s": "C",
   "m": "total dissolved particle concentration (osmolarity)",
   "u": "osmol/L"
  }
 ],
 "who": "Jean-Antoine Nollet (pig-bladder experiment); René Dutrochet named it",
 "when": "1748; 1820s",
 "limits": "Counts particles, not their type: 1 mol of table salt gives about 2 osmol (Na⁺ + Cl⁻).",
 "stack": "Build the Suit IV.4 · Crowd Physics (random motion)",
 "bonus": "",
 "badge": "SCALAR",
 "deep": "Equivalent statement: water moves down its own chemical-potential gradient, μ_w = μ_w° + RT ln x_w (water's mole fraction)."
}
```

#### `vanthoff` · LAW · Osmotic Pressure

- **LITE:** The pressure you would have to apply on the salty side to stop the water rush. It depends only on how many dissolved particles there are and the temperature. Readable form: Π = i·c·R·T
- **DEEP CODE:** `\Pi = i\,c\,R\,T`. From equal chemical potential of water on both sides: Π·V̄_w = −RT ln x_w ≈ RT·n_s/n_w, so Π ≈ cRT (uses ln(1 − x) ≈ −x for small x).
- **Badge:** SCALAR (no vector badge)
```js
{
 "id": "vanthoff",
 "ch": 1,
 "sub": "I.3",
 "kind": "LAW",
 "title": "Osmotic Pressure",
 "plain": "The pressure you would have to apply on the salty side to stop the water rush. It depends only on how many dissolved particles there are and the temperature.",
 "eq": "\\Pi = i\\,c\\,R\\,T",
 "sym": [
  {
   "s": "Π",
   "m": "osmotic pressure",
   "u": "Pa"
  },
  {
   "s": "i",
   "m": "particles per formula unit (NaCl ≈ 2)",
   "u": "(no unit)"
  },
  {
   "s": "c",
   "m": "molar concentration",
   "u": "mol/m³ (1 mol/L = 1000 mol/m³)"
  },
  {
   "s": "R",
   "m": "gas constant, 8.314",
   "u": "J mol⁻¹ K⁻¹"
  },
  {
   "s": "T",
   "m": "absolute temperature",
   "u": "K"
  }
 ],
 "who": "Wilhelm Pfeffer measured it; Jacobus van 't Hoff found the law (first Nobel Prize in Chemistry, 1901)",
 "when": "1877; 1886–1887",
 "limits": "Dilute, ideal solutions. Seawater (about 1 osmol/L) is close enough; very concentrated brines are not.",
 "stack": "Build the Suit Ch III · Pascal (pressure) · same form as the gas law PV = nRT",
 "bonus": "",
 "badge": "SCALAR",
 "deep": "From equal chemical potential of water on both sides: Π·V̄_w = −RT ln x_w ≈ RT·n_s/n_w, so Π ≈ cRT (uses ln(1 − x) ≈ −x for small x)."
}
```

#### `bvh` · LAW · The Swell-or-Shrink Rule

- **LITE:** Particles trapped inside can't leave, so the cell gains or loses water until inside and outside match. Halve the outside concentration and the ideal cell doubles its volume. Readable form: C₁V₁ = C₂V₂ → V₂ = V₁ · C₁/C₂
- **DEEP CODE:** `C_1 V_1 = C_2 V_2 \;\Rightarrow\; V_2 = V_1 \dfrac{C_1}{C_2}`. Equilibrium means C_in = C_out; with n trapped osmoles, C_in = n/V, so V = n/C_out.
- **Badge:** SCALAR (no vector badge)
```js
{
 "id": "bvh",
 "ch": 1,
 "sub": "I.3",
 "kind": "LAW",
 "title": "The Swell-or-Shrink Rule",
 "plain": "Particles trapped inside can't leave, so the cell gains or loses water until inside and outside match. Halve the outside concentration and the ideal cell doubles its volume.",
 "eq": "C_1 V_1 = C_2 V_2 \\;\\Rightarrow\\; V_2 = V_1 \\dfrac{C_1}{C_2}",
 "sym": [
  {
   "s": "C₁, C₂",
   "m": "inside concentration before, after",
   "u": "osmol/L"
  },
  {
   "s": "V₁, V₂",
   "m": "cell volume before, after",
   "u": "fL (µm³)"
  }
 ],
 "who": "Boyle–van 't Hoff relation (named for its likeness to Boyle's law)",
 "when": "1880s",
 "limits": "Ignores the part of the cell that isn't water (proteins, structures): V = V_b + (V₀ − V_b)·C₀/C.",
 "stack": "Build the Suit Ch III · Boyle-type inverse law",
 "bonus": "",
 "badge": "SCALAR",
 "deep": "Equilibrium means C_in = C_out; with n trapped osmoles, C_in = n/V, so V = n/C_out."
}
```

#### `lysis` · NUMBER · Membrane Stretch Limit

- **LITE:** A bare lipid bilayer can stretch only about 3–5% in area before it tears. For a sphere that is only about 5–8% more volume: the Organism pops long before it reaches equilibrium. Readable form: V_max/V₀ = (1 + ε)^(3/2); ε = 0.04 → 1.061
- **DEEP CODE:** `\dfrac{V_{\max}}{V_0} = (1+\varepsilon)^{3/2}`. A ∝ V^(2/3) for a sphere, so V ∝ A^(3/2).
- **Badge:** SCALAR (no vector badge)
```js
{
 "id": "lysis",
 "ch": 1,
 "sub": "I.3",
 "kind": "NUMBER",
 "title": "Membrane Stretch Limit",
 "plain": "A bare lipid bilayer can stretch only about 3–5% in area before it tears. For a sphere that is only about 5–8% more volume: the Organism pops long before it reaches equilibrium.",
 "eq": "\\dfrac{V_{\\max}}{V_0} = (1+\\varepsilon)^{3/2}",
 "sym": [
  {
   "s": "ε",
   "m": "area strain at tearing (≈ 0.03–0.05)",
   "u": "(no unit)"
  },
  {
   "s": "V_max",
   "m": "largest volume before tearing",
   "u": "fL"
  }
 ],
 "who": "Micropipette stretching experiments (Evan Evans and colleagues)",
 "when": "1970s–2000s",
 "limits": "Pure bilayers. Real cells add slack (folds) and a cytoskeleton.",
 "stack": "Build the Suit (elastic limits)",
 "bonus": "",
 "badge": "SCALAR",
 "deep": "A ∝ V^(2/3) for a sphere, so V ∝ A^(3/2)."
}
```

#### `osmofix` · MECHANISM · Three Fixes: Wall, Match, Bail

- **LITE:** Cells survive water rushes three ways: a stiff wall that holds the pressure (plants, bacteria), matching the outside salt (many sea creatures), or pumping water out nonstop (freshwater protists' contractile vacuoles). Pumping costs energy. Readable form: Q_in = k·A·ΔC; pumps = ⌈Q_in / p⌉
- **DEEP CODE:** `Q_{\text{in}} = k\,A\,\Delta C,\qquad n_{\text{pumps}} = \left\lceil \dfrac{Q_{\text{in}}}{p} \right\rceil`. Water flux J_w = L_p(ΔΠ − ΔP); a wall supplies ΔP so flux stops when ΔP = ΔΠ (turgor).
- **Badge:** SCALAR (no vector badge)
```js
{
 "id": "osmofix",
 "ch": 1,
 "sub": "I.3",
 "kind": "MECHANISM",
 "title": "Three Fixes: Wall, Match, Bail",
 "plain": "Cells survive water rushes three ways: a stiff wall that holds the pressure (plants, bacteria), matching the outside salt (many sea creatures), or pumping water out nonstop (freshwater protists' contractile vacuoles). Pumping costs energy.",
 "eq": "Q_{\\text{in}} = k\\,A\\,\\Delta C,\\qquad n_{\\text{pumps}} = \\left\\lceil \\dfrac{Q_{\\text{in}}}{p} \\right\\rceil",
 "sym": [
  {
   "s": "Q_in",
   "m": "water inflow",
   "u": "fL/s"
  },
  {
   "s": "k",
   "m": "water permeability",
   "u": "fL µm⁻² s⁻¹ per osmol/L"
  },
  {
   "s": "A",
   "m": "membrane area",
   "u": "µm²"
  },
  {
   "s": "ΔC",
   "m": "concentration difference",
   "u": "osmol/L"
  },
  {
   "s": "p",
   "m": "one pump's rate",
   "u": "fL/s"
  }
 ],
 "who": "Contractile vacuoles were among the first cell structures seen under 18th-century microscopes",
 "when": "1700s",
 "limits": "Initial inflow only: as the cell swells ΔC shrinks, so the Toy steps it forward in time.",
 "stack": "Build the Suit IV (every pump is an engine that needs fuel)",
 "bonus": "BONUS: A pumping vacuole in a pond protist can fill and empty every few seconds.",
 "badge": "SCALAR",
 "deep": "Water flux J_w = L_p(ΔΠ − ΔP); a wall supplies ΔP so flux stops when ΔP = ΔΠ (turgor)."
}
```

### 3.5 MUTATION LOG v1.3 · Stopped Exploding. Mostly.

| Entry | Text |
|---|---|
| NEW FEATURE | Water bailer: a pulsing pump vacuole that throws water out as fast as it leaks in. |
| HARDWARE | Selective wall: water crosses, salt doesn't. Turns out that's both the problem and the point. |
| THE NUMBERS | Seawater vs fresh: Π ≈ 24 atm. Bare bilayer tears at about +6% volume. |
| DEPRECATED | "Salt sucks water in." Nothing sucks. More free water crosses from the dilute side. |
| ROLLED BACK | Pip's sticky-note labelling system. |
| WONTFIX | Armour-plated wall. Holds 24 atm, but then nothing gets in or out. Plants took that build; we didn't. |
| KEPT / FIX | Pumps sized to inflow: ⌈k·A·ΔC / p⌉. Brine top-ups for storm days. |
| LEDGER | Leeuwenhoek and his Delft witnesses (1677). Hooke (Nov 1677) for checking instead of sneering. Pfeffer and van 't Hoff (1877–87) for the pressure. |
| NEXT | The bailer runs on credit. The Drain has sent an invoice. |

**MEMBRANE · SYSTEM ONLINE** · ONLINE: Self-sealing lipid wall · size governor · water bailer. The Organism holds its insides in, its size in check and its water out. · OFFLINE: POWER. Every pump stroke is billed, and nothing is paying. · NEXT: Chapter II · Power Plant

## 4. LIFE CODE Deck Summary & Badge Audit

| id | Lesson | Kind | Title | Badge | Vector badge? | BONUS line |
|---|---|---|---|---|---|---|
| hydrophobic | I.1 | MECHANISM | The Hydrophobic Effect | SCALAR | No | Yes |
| amphiphile | I.1 | STRUCTURE | Two-Faced Molecules (Amphiphiles) | SCALAR | No | — |
| packing | I.1 | LAW | The Packing Parameter (Shape Rule) | SCALAR | No | — |
| bilayer | I.1 | MECHANISM | Bilayers Close into Bubbles | SCALAR | No | Yes |
| hooke-cells | I.1 | HISTORY | Cells (Hooke, 1665) | SCALAR | No | — |
| dep-repel | I.1 | DEPRECATED | DEPRECATED · "Oil and Water Repel Each Other" | SCALAR | No | — |
| sav | I.2 | LAW | Surface-to-Volume Ratio | SCALAR | No | — |
| rmax | I.2 | LAW | The Starvation Radius | SCALAR | No | Yes |
| divide | I.2 | MECHANISM | Divide to Survive | SCALAR | No | — |
| fold | I.2 | MECHANISM | Fold, Flatten, Stretch | SCALAR | No | Yes |
| animalcules | I.2 | HISTORY | Animalcules (Leeuwenhoek, 1674–1676) | SCALAR | No | Yes |
| dep-spontgen | I.2 | DEPRECATED | DEPRECATED · Spontaneous Generation | SCALAR | No | Yes |
| osmosis | I.3 | MECHANISM | Osmosis | SCALAR | No | — |
| vanthoff | I.3 | LAW | Osmotic Pressure | SCALAR | No | — |
| bvh | I.3 | LAW | The Swell-or-Shrink Rule | SCALAR | No | — |
| lysis | I.3 | NUMBER | Membrane Stretch Limit | SCALAR | No | — |
| osmofix | I.3 | MECHANISM | Three Fixes: Wall, Match, Bail | SCALAR | No | Yes |

Audit: every Chapter I quantity (P, A/V, r_max, J, q, n, f, Π, C, V, ε, N) is a scalar. J is used only as a magnitude normal to the membrane, so it carries no vector badge. Zero vector badges in Chapter I.

## 5. SPECIMEN DRAWER

### FIELD NOTE · The Draper's Secret Lens (`sd-lens-secret`, unlock after I.2)

- Antonie van Leeuwenhoek made over 500 lenses and several hundred tiny brass microscopes, and never published how he made his best ones. Visitors were shown ordinary instruments; the best stayed in a cabinet.
- Modern scans of surviving lenses suggest some were ground and polished, and some may have been made from blown or melted glass beads. The question was argued for three centuries.
- He also never fully explained how he lit his specimens. A cloth merchant with no university training kept a better-guarded secret than most labs.
- Hook line: Avram: "He's the guy who won't share his stick-taping method. And keeps scoring."

### RIVALRY FILE · Hooke vs. Newton (`sd-hooke-newton`, unlock after I.1)

- 1672: young Isaac Newton sends the Royal Society his theory of light and colour. Robert Hooke, its Curator of Experiments, critiques it sharply. Newton is furious.
- 1676: Newton writes to Hooke, "If I have seen further it is by standing on the shoulders of giants." Some historians read it as a dig at Hooke's short stature; others think it was ordinary politeness. Unproven either way.
- 1686: Hooke claims he gave Newton the inverse-square idea for gravity; Newton strikes references to Hooke from his *Principia*.
- No authentic portrait of Hooke survives. The popular story that Newton had it destroyed is a myth with no evidence (and our art keeps Hooke's face in shadow for honesty, not drama).
- Hook line: Mira: "Two geniuses, one Society, zero chill."

### COLD CASE · The Cork Monk Rooms (Why Not Puck-Sized?) (`sd-cold-cork`, unlock after I.2 · closes in Ch V)

- Filed with Hooke's word "cell": folklore says he named them after monks' small rooms; his own comparison was a honeycomb. Folklore is cleared; the real case stays open.
- Open question: why can't a single cell simply grow to the size of a hockey puck (7.6 cm across)? Folding fixes the skin problem (I.2). What it doesn't fix is the trip: food still has to travel from the skin to the centre.
- Evidence on file: nearly all cells are 1–100 µm. Exceptions exist (BONUS: a bacterium found in 2022, *Thiomargarita magnifica*, reaches about 1 cm, mostly as a long thread with a huge water-filled sac inside).
- Status: OPEN. Payoff in Chapter V (Too Big to Breathe), where diffusion time grows with the square of distance.
- Hook line: Avram: "A puck-sized cell. Asking for a friend."

## 6. Mira's Arc & Callbacks

| Beat | Expression | What happens |
|---|---|---|
| I.1 P01 | deadpan | Sets the bar: the Organism is "every useful molecule we own, currently relocating to the Pacific." Gatekeeper energy. |
| I.1 P03 | eye-roll | Rejects "they hate each other." Establishes the charter: mechanisms, not feelings. |
| I.1 P06 | tick-of-approval | First approval, for deriving that a sheet with no edges is a bubble. Immediately undercut by Pip's keys. |
| I.1 P09 | deadpan | "It'll starve politely." Callback seed: doors, paid off in v1.3 and Chapter II. |
| I.2 P01 | sceptic | "Bigger goalies get tired too." Meets Avram on hockey turf, which tells him she listens. |
| I.2 P04 | grudging | Concedes Pip's line ("Annoyingly, that's exactly it"). Shows she rewards correct, whoever says it. |
| I.3 P02–P03 | stern → facepalm | Pip's wrong-side salt. One word ("Pip.") then the facepalm. No meanness; the backup restores the Organism. |
| I.3 P04 | sceptic | Pushes Avram from "water goes to salt" to the real mechanism (net flow of free water). |
| I.3 P08 | half-smile | Rare chapter-end half-smile: "...Alive. For now. Don't make it weird." The single full smile is saved for the Finale. |
| MIRA ASKS | examiner look | Home line: "Alive is a low bar. Clear it." Cert line on Savanna: "MEMBRANE: VIABLE. Don't let it go to your head. It doesn't have one yet." |

**Callbacks planted in Chapter I**

- "Doors" (I.1 P09) → the WONTFIX in v1.1 → pumps in I.3 → channels and the proton dam in Chapter II.
- "More outside per inside" (Pip, I.2 P04) → Mira quotes it back in Chapter V when folds return as lungs and gills.
- Pip's sticky notes → ROLLED BACK in v1.3 → a running label gag (blank notes, never text in the art).
- The Leak sulking (I.1 P09, I.3 P08) → defeated, never destroyed; returns at skin in Chapter VI.
- Hooke in shadow (I.1, I.3) → the RIVALRY FILE explains why.
- "The bailer runs on credit" (v1.3 NEXT) → The Drain's first line in Chapter II.

## 7. Verification Manifest (tests/verify_answers.py)

| Where | Quantity | Equation | Expected |
|---|---|---|---|
| I.1 Toy | Tanford chain volume | v = tails × (0.0274 + 0.0269·n) nm³ | n = 16, two tails → v = 0.9156 nm³ |
| I.1 Toy | Tanford chain length | l_c = 0.15 + 0.1265·n nm | n = 16 → l_c = 2.174 nm |
| I.1 Toy | Packing parameter | P = v / (a₀·l_c) | one tail, a₀ = 0.70 → P = 0.301 (micelle); two tails → P = 0.602 (bilayer) |
| I.1 Toy | Shape bands | P ≤ 1/3 sphere micelle · 1/3 < P ≤ 1/2 cylinder micelle · 1/2 < P ≤ 1 bilayer/vesicle · P > 1 inverted | boundary values belong to the lower band |
| I.1 Toy | Retention | R(t) = 0.5^(t / t½); t½ = 3 s (no wall), 12 s (open sheet), 600 s (vesicle) | vesicle, 60 s → R = 93.3%; sheet → 3.1% |
| I.1 Toy | Lipids per vesicle (thin shell) | N = 2 × 4πr² / a₀ | r = 50 nm, a₀ = 0.70 nm² → N = 89,760 |
| I.1 Field Trial | DETERGENT DRIFT | see spec | Standard lipid: x_max = (0.60 − 0.50)/(0.60 − 0.30) = 0.338 → waves 2 and 3 need 1 and 3 filters. Small head: x_max = 0.572 → only wave 3 needs 1 filter. |
| I.2 Toy | Sphere | A = 4πr², V = (4/3)πr³, A/V = 3/r | r = 2 µm → A/V = 1.5 µm⁻¹ |
| I.2 Toy | Starvation radius | J·4πr² = q·(4/3)πr³ → r_max = 3J/q | J = 40, q = 30 → r_max = 4.00 µm |
| I.2 Toy | Thread (ends ignored) | A/V = 2/a → a_max = 2J/q | a_max = 2.667 µm |
| I.2 Toy | Folded sphere | f·J·4πr² ≥ q·(4/3)πr³ → f ≥ r/r_max | r = 6 µm → f ≥ 1.50 |
| I.2 Toy | Division | daughter radius = r/n^(1/3); n_min = ⌈(r/r_max)³⌉ | r = 6, r_max = 4 → n = 4; daughter r = 3.78 µm |
| I.2 Field Trial | THE PLANKTON GRANT | see spec | A: V ≥ 200 µm³ → plain sphere r = 3.63 µm (< 4, fed). B: V ≥ 1,000 µm³ → sphere r = 6.20 µm needs f ≥ 1.55 (allowed) or thread a = 2.5 µm, L ≥ 50.9 µm. C: V ≥ 4,000 µm³ → sphere needs f ≥ 2.46 (> 2.0, refused); thread a = 2.5 µm, L = 203.7 µm (fits 250 µm). |
| I.3 Toy | Direction | water flows toward higher solute concentration | C_out < C_in → swell; C_out > C_in → shrink |
| I.3 Toy | Equilibrium volume | V = V₀ · C_in / C_out (trapped solute, ideal) | C_out = 0.20 → V/V₀ = 5.0 (it tears long before) |
| I.3 Toy | Tear limit | V_max/V₀ = (1 + ε)^(3/2) | ε = 0.04 → 1.0606 (+6.1%); minimum safe outside = 0.943 osmol/L |
| I.3 Toy | Inflow | Q = k·4πr²·ΔC | r = 5, ΔC = 0.80 → Q = 5.027 fL/s; pumps = ⌈Q/1.5⌉ = 4 |
| I.3 Toy | Time to tear with no pumps | t ≈ (V_max − V₀)/Q | ≈ 6.3 s |
| I.3 Toy | Osmotic pressure | Π = c·R·T (c in mol/m³, R = 8.314 J mol⁻¹ K⁻¹, T in K) | ΔC = 1.00 osmol/L, 298.15 K → 2479 kPa = 24.46 atm |
| I.3 Field Trial | STORM, THEN SUN | see spec | After rain: C = 0.625 osmol/L, below the tear limit 0.943. Brine needed: (1000 + 3x)/(1600 + x) ≥ 0.943 → x ≥ 247.2 L, so par = 250 L (five blocks) → C = 0.946 osmol/L. Afternoon: 1,750 osmol stays in the pool; cells hit −10% when C = 1.111, i.e. V = 1575 L, so at most 275 L may evaporate before the canopy must be up. |

## 8. Art & Build Notes

| Panel | File | Setting | alt |
|---|---|---|---|
| I.1 P01 | assets/art/ch1/p01.webp | Lab | Avram, Mira and Pip lean over a tide-pool tray where a faint cloud of glowing specks is drifting apart. |
| I.1 P02 | assets/art/ch1/p02.webp | Lab | The Leak, a smug figure made of dripping water, rises from the tray as the glowing specks stream toward him. |
| I.1 P03 | assets/art/ch1/p03.webp | Lab | Avram holds up a vial of oil beading in water while Mira raises a sceptical eyebrow. |
| I.1 P04 | assets/art/ch1/p04.webp | Lab | A hologram shows water molecules forming a stiff cage around a greasy amber tail while the rest of the water moves freely. |
| I.1 P05 | assets/art/ch1/p05.webp | Lab | Lipid molecules assemble themselves into a two-row sheet with heads facing out and tails tucked inside. |
| I.1 P06 | assets/art/ch1/p06.webp | Lab | A lipid sheet with glowing edges curls up and closes into a sphere around the specks; Pip hopefully holds up his keys. |
| I.1 P07 | assets/art/ch1/p07.webp | Historical-only | Robert Hooke, face in shadow, studies a thin slice of cork under a large brass microscope lit by a lamp and a water globe. |
| I.1 P08 | assets/art/ch1/p08.webp | Historical-only | Hooke's hand draws the honeycomb pattern of cork beside a cork stopper and a small knife. |
| I.1 P09 | assets/art/ch1/p09.webp | Lab | The new bubble floats intact in THE TANK while The Leak sulks; Avram and Pip fist-bump and Mira looks unimpressed. |
| I.2 P01 | assets/art/ch1/p10.webp | Lab | Avram turns a dial and the bubble in THE TANK swells to the size of a beach ball while Mira looks sceptical. |
| I.2 P02 | assets/art/ch1/p11.webp | Lab | A cutaway hologram shows the bubble's rim glowing and busy while its centre is grey and starved. |
| I.2 P03 | assets/art/ch1/p12.webp | Lab | A hologram compares a small and a large sphere built from cubes; the large one has far more inside cubes than skin squares. |
| I.2 P04 | assets/art/ch1/p13.webp | Lab | Pip proudly holds up a pleated paper bag; Mira looks grudgingly convinced and Avram grins. |
| I.2 P05 | assets/art/ch1/p14.webp | Lab | A microscope projects a tide-pool drop full of tiny single-celled swimmers; a small tardigrade hides at the lower right. |
| I.2 P06 | assets/art/ch1/p15.webp | Historical-only | Antonie van Leeuwenhoek holds a tiny brass single-lens microscope to his eye at a window in his cloth shop. |
| I.2 P07 | assets/art/ch1/p16.webp | Historical-only | Leeuwenhoek leans back from his microscope, astonished, beside a glass of lake water and sealed letters. |
| I.2 P08 | assets/art/ch1/p17.webp | Lab | Several small healthy bubbles glow in THE TANK; Avram relaxes while Mira glances at Pip carrying two buckets. |
| I.3 P01 | assets/art/ch1/p18.webp | Lab | Pip carries the Organism toward two basins whose sticky notes are swapped while Avram raises a hand in warning. |
| I.3 P02 | assets/art/ch1/p19.webp | Lab | The Organism swells, round and taut, in fresh water while Mira stares sternly at a nervous Pip. |
| I.3 P03 | assets/art/ch1/p20.webp | Lab | The bubble pops in a soft spray of glittering specks; Pip clutches his head and Mira facepalms. |
| I.3 P04 | assets/art/ch1/p21.webp | Lab | A hologram shows water passing through the membrane toward the salty side while salt ions are blocked; Avram explains to a sceptical Mira. |
| I.3 P05 | assets/art/ch1/p22.webp | Lab | Avram presses a piston on the salty side of a U-tube to stop water rising while Mira watches. |
| I.3 P06 | assets/art/ch1/p23.webp | Historical-only | Respectable Delft citizens take turns looking through Leeuwenhoek's microscope as witnesses while he waits, confident. |
| I.3 P07 | assets/art/ch1/p24.webp | Historical-only | Hooke, seen from behind, shows a microscope to Royal Society gentlemen whose faces turn from doubt to surprise. |
| I.3 P08 | assets/art/ch1/p25.webp | Lab | The intact Organism pulses a tiny water pump while Avram gestures proudly and Mira allows a rare half-smile. |

## 9. OPEN QUESTIONS (defaults used)

Reply by number, or say "use defaults".

1. Card vault name: LIFE CODE (as in the master brief) instead of the M0 working label LAB CARDS? **Default:** LIFE CODE everywhere: tab, vault, ?from= links, review screens.
2. Lesson Toys as three modes of one engine (BUBBLE BUILDER · SELF-ASSEMBLY / SIZE LIMIT / WATER RUSH) rather than three separate toys? **Default:** Three modes of BUBBLE BUILDER (one engine, three hooks).
3. Keep Chapter I at three lessons (as approved in M0), or add a STRETCH I.4 "Doors and Gates" (channels, carriers)? **Default:** Three lessons; doors are deferred to Chapter II (proton dam) and Chapter IX (gated channels).
4. Pip's blunder: wrong-side salt in I.3 (pop, restored from backup) and his conceded line in I.2 P04? **Default:** Yes, as scripted.
5. Tardigrade placement: I.2 P05 (projected tide-pool drop, lower right)? **Default:** I.2 P05.
6. Mira's rare half-smile at I.3 P08 (chapter close)? **Default:** I.3 P08; full smile stays reserved for the Finale.
7. Hooke depiction: no authentic portrait exists, so draw a generic lean 1660s natural philosopher with the face in shadow? **Default:** Yes; the RIVALRY FILE explains it.
8. Units: real SI-prefixed units (nm, µm, fL, zmol, osmol/L, kPa, atm) rather than simplified game units? **Default:** Real units with a unit picker (distractors included).
9. Chapter I checkride: full four-tier ladder with a 30-item pool (8/8/8/6), runs of 5/4/3/3, passes 4/3/2/2? **Default:** Full ladder as planned in ch1-checkride-plan.
10. STACK LINK citations: cite Build the Suit by chapter (II Galileo, III Pascal, IV.4 Crowd Physics, I Optics HUD) with self-contained bridge cards? **Default:** Yes; bridge cards are self-contained, so nothing depends on exact lesson numbers.
11. Field Trial game simplifications (linear packing mix in DETERGENT DRIFT; thread end caps ignored in THE PLANKTON GRANT) stated on each results screen? **Default:** Yes, one line each under LIMITS.
12. Art budget: 25 story panels (19 lab, 6 historical-only) in one generation pass after the model sheets, rerolls only for real defects? **Default:** Yes.
