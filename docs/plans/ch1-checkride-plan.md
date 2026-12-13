# Keep It Alive · Chapter I MIRA ASKS Checkride Plan

Owner: Alex Bucur · Learner: Avram (14) · Plan for approval only: no JS items yet. Item schema follows the VERA ASKS authoring guide (`id, tier, fmt, gen(R), text, mira, cards, ask, opts, follow, predict, lines, bad, steps, decoys, built, sol, insight, wrong, hint, snark, heavy, heavyNote`).

## 1. Tiers, runs and passes

| Tier | Zone & conditions | Tests | Pool | Draw | Pass | Unlock |
|---|---|---|---|---|---|---|
| Tide Pool | 0 m · 25 °C · shifting salinity | Recognition and direct application | 8 | 5 | 4 | Open once I.1–I.3 are done |
| Reef | 30 m · ≈ 4 atm · cooler, dimmer | Combine two ideas or iterate | 8 | 4 | 3 | Clear Tide Pool |
| Savanna | 35 °C · dry air · strong sun | Creative construction plus limits | 8 | 3 | 2 | Clear Reef · certifies MEMBRANE VIABLE ✓ |
| Deep Vent (CLOAKED) | 2,500 m · 250 atm · 350 °C black smoker | Mira argues back: defend or concede | 6 | 3 | 2 | Perfect Savanna run |

House rules applied: no scratch pad, units on every numeric answer (picker with distractors), one hint per question (25 fuel, caps credit at half), seeded numbers recomputed over 200 seeds, every miss gets Mira's named-mistake explanation, harder tiers combine Chapter I ideas with the Build the Suit stack (Pascal, scaling) since there is no earlier biology chapter.

## 2. Item plan by tier

### Tide Pool

| ID | Format | Title | Concept / mechanism | N/C | Units | heavy | heavyNote (data only) | Trap / twist | LIFE CODE |
|---|---|---|---|---|---|---|---|---|---|
| C1T1 | tools | Skin per inside | SA:V of a sphere, A/V = 3/r | N | µm⁻¹ (distractors µm, µm², µm³) | 0 | — | Unit trap: answer must be per µm; the picker offers µm and µm². | sav |
| C1T2 | tools | What will it build? | Packing parameter P = v/(a₀l_c) → shape band | N | no unit (dimensionless) + shape pick | 0 | — | Two-tail lipid with a very large head (a₀ ≈ 0.94 nm²) lands at P ≈ 0.45 (cylinder micelle, not bilayer): "two tails" alone doesn't guarantee a wall. | packing |
| C1T3 | commit | Dropped in the pond | Osmosis direction + ideal equilibrium V₂/V₁ = C₁/C₂ | N | × (volume factor) | 0 | — | Twist after the sim: ideal answer ×5, but the cell tears at ×1.06; follow-up asks which happens first. | osmosis, bvh, lysis |
| C1T4 | tools | Pressure on the wall | Osmotic pressure Π = cRT | N | kPa or atm (distractors Pa·L, mol/L, J) | 1 | Convert osmol/L → mol/m³ (×1000), T to kelvin, result ~10⁵–10⁶ Pa, then to atm; scientific notation. | Forgetting ×1000 gives an answer 1000 times too small; Mira: "That cell would pop from a sneeze." | vanthoff |
| C1T5 | bug | Pip orders the lipids | Lipids per vesicle N = 2·4πr²/a₀ | N | lipids (count) | 1 | Answer ~10⁴–10⁵; r in nm squared; factor 2 for two leaflets. | Pip's bug: he used (4/3)πr³, the volume, for the wall (his "cubic area"). | bilayer |
| C1T6 | commit | Double the radius | Supply ∝ r², demand ∝ r³: qualitative prediction | C | none | 0 | — | Commit before the sim: most guess "same ratio, just bigger"; the reveal shows the core greying. | sav, rmax |
| C1T7 | plan | Rescue order | Order the rescue steps and size pumps n = ⌈Q/p⌉ | N | pumps (count) | 0 | — | Decoy step "add salt to the cell" (can't cross the wall); rounding down leaves the cell short. | osmofix |
| C1T8 | mc | Why a wall at all? | Hydrophobic effect vs folk repulsion | C | none | 0 | — | Four traps: "water repels oil with a force" (close-but-wrong, the DEPRECATED card); "lipids are lighter than water" (true but irrelevant); "a protein blueprint assembles them" (hidden assumption); "lipids are shy" (goofy, Mira-dismissed). | hydrophobic, dep-repel |

### Reef

| ID | Format | Title | Concept / mechanism | N/C | Units | heavy | heavyNote (data only) | Trap / twist | LIFE CODE |
|---|---|---|---|---|---|---|---|---|---|
| C1R1 | tools | Starvation radius | r_max = 3J/q (combine area supply and volume demand) | N | µm | 0 | — | Using A/V = 1/r (forgetting the 3) gives a third of the answer. | rmax, sav |
| C1R2 | tools | How many daughters? | Divide to survive: n = ⌈(r/r_max)³⌉ | N | daughters (count) | 1 | Cube of a ratio, then round up; inverse check via cube root. | Splitting into r/r_max pieces (linear thinking) leaves daughters starving. | divide |
| C1R3 | bug | Pip's thermometer | Π = cRT with T in kelvin | N | atm | 1 | Scientific notation; conversion Pa → atm; temperature in K. | Pip's bug: T = 25 (°C) instead of 298 K, an answer about 12 times too small. | vanthoff |
| C1R4 | plan | Fold or fail | Plan: find r_max, compare, fold factor f = r/r_max | N | no unit (fold factor) | 0 | — | Decoy step "multiply the volume by f"; folding changes area only. | fold, rmax |
| C1R5 | tools | How fresh can it get? | Tear limit (1 + ε)^(3/2) + Boyle–van 't Hoff → minimum safe outside concentration | N | osmol/L | 1 | Fractional exponent 3/2 (square root of a cube) and a two-step chain. | Applying the 4% strain to volume directly (C_min = C_in/1.04) is close-but-wrong. | lysis, bvh |
| C1R6 | commit | Does depth crush it? | Pascal: water-filled cell vs gas bubble at 30 m | C | none | 0 | — | Commit: "cell shrinks at 4 atm"; the sim shows the gas bubble shrinking and the cell unchanged (pressure equal inside and out, water barely compresses). | vanthoff (STACK LINK Pascal) |
| C1R7 | plan | Find the match | Isotonic point from one swelling measurement: C_iso = C_test·V_test/V₀ | N | osmol/L | 0 | — | Decoy: average the two concentrations; the rule is inverse, not linear. | bvh |
| C1R8 | bug | Pip's diagnosis | Why the big cell starved: geometry, not thin skin | C | none | 0 | — | Pip's bug line: "the big cell's membrane is thinner"; the real line is skin-per-inside. | sav, rmax |

### Savanna

| ID | Format | Title | Concept / mechanism | N/C | Units | heavy | heavyNote (data only) | Trap / twist | LIFE CODE |
|---|---|---|---|---|---|---|---|---|---|
| C1S1 | tools | Evaporating pool | Salt conserved: C₂ = C₁V₁/V₂; find the pool volume where cells hit −10% | N | L | 0 | — | BUILT STEP: the amount of salt is the hidden constant. Trap: assuming salinity rises linearly with time. | bvh |
| C1S2 | tools | Long and skinny | Thread cell: A/V ≈ 2/a → a_max = 2J/q; limit: ends ignored | N | µm | 0 | — | BUILT STEP: thread geometry. Follow-up limit: rule fails when length is not ≫ radius. | fold |
| C1S3 | commit | Wall's job | Turgor: wall must hold Π = ΔC·R·T at 308 K | N | kPa | 1 | T = 35 °C → 308.15 K; result ~10³ kPa; scientific notation. | Commit: walled vs wall-less cell in rain; then size the wall. Using 25 °C is a near miss (−3%). | vanthoff, osmofix |
| C1S4 | plan | Pump budget | Inflow Q = k·A·ΔC, pumps vs wall decision | N | pumps (count) | 0 | — | Decoy: size pumps to the cell's volume instead of its area. | osmofix |
| C1S5 | bug | Gorter & Grendel redo | Lipid film area ÷ cell surface area = number of layers | N | no unit (layers) | 1 | Areas in µm² summed over ~10⁹ cells; scientific notation; m² ↔ µm². | Pip divides the wrong way and "discovers" half a layer. BONUS history. | bilayer |
| C1S6 | mc | Just pump faster? | Limits: pumps live in the membrane, so pump capacity also scales with r² | C | none | 0 | — | Four traps: "pumps can be stacked inside" (hidden assumption); "faster pumps use less energy" (close-but-wrong); "bigger cells have bigger pumps" (special case); "just believe harder" (goofy). | rmax, osmofix |
| C1S7 | tools | How much is wall? | Thin shell: fraction ≈ 3t/r with t in nm, r in µm | N | % | 1 | nm → µm conversion (÷1000) and thin-shell approximation. | BUILT STEP: thin-shell shortcut. Unit trap: mixing nm and µm gives 1,000× error. | sav, bilayer |
| C1S8 | plan | Storm then sun | Order a day's survival plan: brine, pumps, canopy, when each matters | C | none | 0 | — | Decoy: adding brine before the rain (overshoots and shrinks the cells). | osmofix, bvh |

### Deep Vent (CLOAKED)

| ID | Format | Title | Concept / mechanism | N/C | Units | heavy | heavyNote (data only) | Trap / twist | LIFE CODE |
|---|---|---|---|---|---|---|---|---|---|
| C1D1 | argue | Thicker is better | Membrane thickness is set by tail length; trade-offs | C | none | 0 | — | Mira: "Thicker wall, safer cell. Obviously." Hold: thickness fixed by l_c; thicker blocks traffic. | packing, amphiphile |
| C1D2 | argue | 250 atmospheres | Pressure acts on both sides; water barely compresses | C | none | 0 | — | Mira: "250 atm. Squashed." Hold: no crushing; BONUS: real effect is stiffer lipid packing. | vanthoff (Pascal) |
| C1D3 | argue | One guy, secret lenses | Replication as the test of a claim (Leeuwenhoek, Hooke 1677) | C | none | 0 | — | Mira: "Secret method, one witness. Dust." Hold: witnesses plus independent replication. | animalcules |
| C1D4 | argue | Fold forever | Folding fixes area, not distance to the centre (plants the Ch V cold case) | C | none | 0 | — | Mira: "Fold enough and size is unlimited." Hold: the trip to the middle still grows. | fold, rmax |
| C1D5 | commit | Hot water, same salt | Π ∝ T: compare 623 K and 298 K; limits of the ideal law | N | × (ratio) and atm | 1 | Kelvin conversion at both temperatures; ratio ≈ 2.09; atm values ~50. | Using °C ratio (350/25 = 14) is the trap; follow-up: ideal law strains near 350 °C. | vanthoff |
| C1D6 | tools | Exact lipid count | Two-leaflet count N = 4π[r² + (r − d)²]/a₀ vs thin-shell | N | lipids (count) and % | 1 | Multi-step: two radii, squares, sum, ×4π, ÷a₀, then % difference; ~10⁴–10⁵. | Thin-shell answer is ~8% high at r = 50 nm; the item asks when the shortcut is good enough. | bilayer |

## 3. Calibration matrix

| Tier | Items | Numeric | Conceptual | Numeric % | Conceptual % | Heavy |
|---|---|---|---|---|---|---|
| Tide Pool | 8 | 6 | 2 | 75% | 25% | 2 |
| Reef | 8 | 6 | 2 | 75% | 25% | 3 |
| Savanna | 8 | 6 | 2 | 75% | 25% | 3 |
| Deep Vent (CLOAKED) | 6 | 2 | 4 | 33% | 67% | 2 |

Tiers 1–3 combined: 18/24 numeric = 75% (target 75–82%). Deep Vent: 4/6 conceptual = 67% (target ≈ 67%).

## 4. Format distribution

| Tier | tools | commit | bug | plan | mc | argue | Total |
|---|---|---|---|---|---|---|---|
| Tide Pool | 3 | 2 | 1 | 1 | 1 | 0 | 8 |
| Reef | 3 | 1 | 2 | 2 | 0 | 0 | 8 |
| Savanna | 3 | 1 | 1 | 2 | 1 | 0 | 8 |
| Deep Vent (CLOAKED) | 1 | 1 | 0 | 0 | 0 | 4 | 6 |
| All | 10 | 5 | 4 | 5 | 2 | 4 | 30 |

## 5. Heavy-Math Quick Index (data-only flag, never shown to Avram)

| ID | Tier | Format | heavyNote |
|---|---|---|---|
| C1T4 | Tide Pool | tools | Convert osmol/L → mol/m³ (×1000), T to kelvin, result ~10⁵–10⁶ Pa, then to atm; scientific notation. |
| C1T5 | Tide Pool | bug | Answer ~10⁴–10⁵; r in nm squared; factor 2 for two leaflets. |
| C1R2 | Reef | tools | Cube of a ratio, then round up; inverse check via cube root. |
| C1R3 | Reef | bug | Scientific notation; conversion Pa → atm; temperature in K. |
| C1R5 | Reef | tools | Fractional exponent 3/2 (square root of a cube) and a two-step chain. |
| C1S3 | Savanna | commit | T = 35 °C → 308.15 K; result ~10³ kPa; scientific notation. |
| C1S5 | Savanna | bug | Areas in µm² summed over ~10⁹ cells; scientific notation; m² ↔ µm². |
| C1S7 | Savanna | tools | nm → µm conversion (÷1000) and thin-shell approximation. |
| C1D5 | Deep Vent (CLOAKED) | commit | Kelvin conversion at both temperatures; ratio ≈ 2.09; atm values ~50. |
| C1D6 | Deep Vent (CLOAKED) | tools | Multi-step: two radii, squares, sum, ×4π, ÷a₀, then % difference; ~10⁴–10⁵. |

## 6. Animated splash spec (2.5 s, pure HTML/Canvas)

| Zone | Depth | Pressure | Temp gauge | Light | Pressure rings | Motion | Palette |
|---|---|---|---|---|---|---|---|
| Tide Pool | 0 m | 1.0 atm | 25 °C | 100% | 1 slow ring | Sunlit caustics on sand; salinity needle wobbles 0.9–1.1 osmol/L; bubble bobs ±4 px. | Warm amber sky, teal water |
| Reef | 30 m | ≈ 4 atm | 22 °C | 60% | 3 rings, tightening | Bubble keeps its size while a decoy gas bubble beside it shrinks to about a quarter of its volume (teaches C1R6). | Teal to deep teal, coral silhouettes |
| Savanna | pool surface | 1.0 atm | 35 °C | 120% (glare) | none | Bubble drops into a shallow sun-baked pan; heat shimmer; a white salt ring creeps inward as water evaporates. | Sunset amber, sand |
| Deep Vent (CLOAKED) | 2,500 m | 250 atm | 350 °C at plume | 8% plus plume glow | 6 rings, tight | Screen falls almost black; black-smoker plume billows up behind; bubble unchanged in size; gauge needle pins hot. | Slate #0F2937, ember orange |

The Chapter I diver is the Organism itself: a glossy amber-walled bubble with teal interior and coral specks. It never changes size with depth (a water-filled cell barely compresses), which the Reef decoy gas bubble makes visible. SKIP → button plus tap, Space, Enter or Esc; prefers-reduced-motion shows one still frame per zone; no video files.

