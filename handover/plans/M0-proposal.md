**MILESTONE 0 · CONCEPT PROPOSAL**

**Keep It Alive**

Milestone 0 Concept Proposal

First-Principles Biology Adventure for Avram (14) · Lineage: *Build the Suit* (v1–v29)

**Prepared for:** Alex Bucur (Owner)

**Learner:** Avram (14)

**Date:** Sunday, Dec 13, 2026 (ET)

**Status: Awaiting M0 Approval** (no scripts, art, or code started)

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr>
<th><p><strong>EXECUTIVE SUMMARY</strong></p>
<p><em>Keep It Alive</em> is the biology sequel in the <em>Build the Suit</em> family: an offline-capable, iPad-first adventure in which Avram keeps <strong>The Organism</strong> alive inside <strong>THE TANK</strong> at <strong>Tidewell Biodome</strong>, a floating research habitat.</p>
<p>Every chapter opens with a survival crisis that physics and chemistry make unavoidable (things leak, energy drains, copies decay, diffusion is too slow), and Avram derives the living system that solves it before it gets its textbook name.</p>
<p>The proposal below fixes the charter, cast, nine chapters plus Finale (32 lessons), nine signature Toys with Field Trials, the MIRA ASKS checkride ladder, the M1 engineering bar and hosting. Ten numbered questions at the end need a reply by number; each has a default.</p></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

*Table 1. At a glance*

| **Item** | **Proposal** |
|----|----|
| **Unifying Artifact** | **The Organism**: one creature that evolves chapter by chapter, from a single-cell lipid bubble to a thinking animal; each chapter brings a new organ system online. |
| **Setting** | **THE TANK** at **Tidewell Biodome**: tide pools, reef tank, savanna deck and a deep-vent sub-bay on a floating research habitat. |
| **Chapters** | Nine chapters (I–IX) plus Finale; 32 lessons (3–4 per chapter). |
| **Core Loop** | Crisis → Constraint → Derive → Name → Test. Lesson tabs: STORY · TOY · LAB CARDS · FIELD TRIAL · MUTATION LOG, with SYSTEM ONLINE cards on THE TANK hub. |
| **Checkride Ladder** | MIRA ASKS: Tide Pool → Reef → Savanna (certifies VIABLE ✓) → Deep Vent (CLOAKED). |
| **Visual Style** | Bio-Lume Lab: anime/game-cinematic painted family; bioluminescent teal and emerald against warm coral, sand and sunset amber. |
| **Platform** | Plain HTML/CSS/JS, no build step, no CDNs, offline service worker; iPad Safari landscape-first, portrait kept. |
| **Repo Slug** | albucur/keep-it-alive → GitHub Pages. |

# 1. Concept Note & First-Principles Charter

*Keep It Alive* treats biology as engineering under pressure. The universe keeps trying to kill The Organism (it leaks, it overheats, it runs out of fuel, it gets eaten), and every organ system is the best patch evolution has found so far. Avram does not memorise the patch list; he hits the crisis, works out the constraint, designs a fix, and only then learns what nature calls it and who figured it out.

## 1.1 The non-negotiable charter

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr>
<th><p><strong>CHARTER (APPLIES TO EVERY LESSON, TOY AND CHECKRIDE ITEM)</strong></p>
<blockquote>
<p><strong>• No rote memorisation.</strong> Vocabulary is earned. A term appears only after Avram has needed the thing it names.</p>
<p><strong>• Mechanisms, not metaphors.</strong> Analogies (drums, volleyball) are a bridge, never the explanation. Every lesson lands on the actual molecules, gradients or forces.</p>
<p><strong>• Constraints first, solutions second.</strong> Each lesson opens with what physics and chemistry forbid; the biology is the workaround.</p>
<p><strong>• Derive, then name.</strong> Avram builds the idea in the Toy before the LAB CARD gives it its official name and equation.</p>
<p><strong>• History as debugging.</strong> Scientists appear as people fixing a broken model: the wrong guess, the stubborn data, the fix that got laughed at.</p>
<p><strong>• Never dumb down.</strong> Real numbers, real units, real controversy. Hard is fine; confusing is a bug.</p>
</blockquote></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

## 1.2 The Continuous Science Stack

The three games form one stack. Biology is pitched as **chemistry fighting entropy under selection pressure**, so every chapter explicitly reaches back to the layers below it.

| **Layer** | **Game** | **What it supplies to Keep It Alive** |
|----|----|----|
| **Physics** | *Build the Suit* | Pressure, buoyancy, heat and engines, batteries and circuits, waves and interference, scaling laws. |
| **Chemistry** | *Matter Kitchen* | Bonds and polarity, water as a solvent, pH, reaction energy, catalysts, equilibrium. |
| **Biology** | *Keep It Alive* | Chemistry that keeps itself organised against entropy, copies itself with errors, and is filtered by selection. |

Each lesson carries a STACK LINK bridge card: a one-screen callback that names the earlier law and shows it doing the work (for example, STACK LINK · Build the Suit V · Volta's pile on the proton-gradient lesson). Where *Matter Kitchen* content is not yet built, the bridge is phrased as a self-contained recap so nothing depends on an unfinished game.

## 1.3 Unifying Artifact & Setting

**The Organism** lives in **THE TANK**, the central bay of **Tidewell Biodome**, a floating research habitat with four zones that double as the checkride venues: open **tide pools**, a glass-walled **reef tank**, a sun-baked **savanna deck** and a pressurised **deep-vent sub-bay**. The Organism starts as a single-cell lipid bubble in Chapter I and evolves, one survival crisis at a time, into a warm-blooded thinking animal by Chapter IX.

- **THE TANK hub:** the home screen. The Organism floats at centre; each finished chapter snaps a SYSTEM ONLINE organ card onto its silhouette (membrane, power, genome, partners, plumbing, frame, thermostat, defences, nerves).

- **VIABLE ✓ stamps:** passing a chapter's MIRA ASKS Savanna tier stamps that system VIABLE ✓ on the hub, the equivalent of FLIGHT CERTIFIED in *Build the Suit*.

- **SPECIMEN DRAWER:** the archive (the Lab Archive equivalent) for people, side stories and cold cases that pay off chapters later.

- **MUTATION LOG:** the Patch Notes equivalent. Each lesson ends with The Organism's changelog (chapter number = major version, so Chapter III notes are v3.x).

## 1.4 Visual Direction: Bio-Lume Lab

Same painted anime/game-cinematic family as *Build the Suit*, retuned for life science. The biodome is **bright**: daylight through glass, sand, coral and sunset amber, with bioluminescent teal and emerald reserved for living things and UI highlights. The warm/cool contrast keeps the look clear of a dark, all-blue underwater palette.

| **Element** | **Direction** |
|----|----|
| **Palette** | Deep Ocean Slate \#0F2937 (structure), Bioluminescent Teal \#0D9488 (life, accents), Warm Amber \#D97706 (alerts, highlights), coral and sand neutrals. |
| **Lighting** | Sunlit glass domes by day; bioluminescence glows at dusk scenes and inside cells. Deep Vent is the only dark zone, lit by black-smoker glow. |
| **Microscale** | Cells and molecules drawn as readable, glossy game objects with consistent colour coding (lipids amber, proteins teal, nucleic acids coral). |
| **Running gag** | One hidden **tardigrade** per chapter, tucked into a panel or Toy. Finding all nine unlocks a small BONUS: card on why tardigrades are so hard to kill. |
| **Image rules** | Zero text, labels or logos inside generated images; all words live in the HTML. Teen-appropriate; no gore. |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr>
<th><p><strong>BIOLOGY SAFETY GUARDRAIL</strong></p>
<p>The game teaches <strong>why</strong> living systems work. It never gives procedures for culturing pathogens, editing organisms or making toxins, and it shows no gore. Disease and immunity are taught at the level of mechanism and history (self vs not-self, memory, the cost of defence), and Spore stays a cartoon stress-tester, never a recipe.</p></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

# 2. Cast Architecture & Model-Sheet Prompts

The cast mirrors the *Build the Suit* structure (hero, dry examiner-peer, fallible intern, historical hologram, villains) with new names, looks and arcs. Model sheets are generated first, at M1, and every later image references them.

| **Role** | **Name** | **Persona & Voice** | **Character Arc** | **Visual Design** |
|----|----|----|----|----|
| **Player / hero** | Avram (14) | Swagger plus self-deprecation; reaches for drum and volleyball analogies ("the sodium pump is basically a hi-hat on sixteenths"). | From "just make it not die" to thinking like an engineer of living systems. | Canonical look from both *Build the Suit* refs; Tidewell field vest over a tee, wrist tablet. |
| **Examiner & lab partner** | Mira (~17) | Dry, deadpan, precise. "Alive is a low bar. Clear it." Hints are sarcastic and cost fuel. | Gatekeeper → rare chapter-end half-smiles → first "...Huh." mid-game → one full smile at the finale. | Sharp brows, field jacket over grey tee, glowing tablet. MIRA ASKS only: glasses low on nose, hair pinned up, clipboard. |
| **Intern** | Pip Osmo (~19) | Lovable, absent-minded, enthusiastic; sticky notes everywhere. | Gets one small detail hilariously wrong per chapter (with visible in-world damage to The Organism); occasionally lands a line Mira concedes. | Oversized lab coat, waders, sticky notes on sleeves and clipboard. |
| **Historical guide** | Charlie (Darwin's Hologram) | Gentle, endlessly curious, delighted by every creature; wanders into beetle-collecting tangents. | Introduced in Chapter III; becomes the voice of deep time and selection for the rest of the game. | Stooped, bearded, Victorian coat; hologram flicker. Tangent glitch ~300 ms, a static frame under reduced motion. |
| **Troublemaker** | The Leak | Smug equaliser; wants every gradient flattened. | Defeated (never destroyed) by membranes, pumps and skin. | Translucent, drippy, always half-dissolved into the background. |
| **Troublemaker** | The Drain | Tax collector of energy; bills every reaction and pockets the heat. | Kept in check by efficient power, insulation and countercurrent tricks. | Accountant silhouette with a ledger; warm infrared shimmer. |
| **Troublemaker** | Spore | Cheerful, chatty, mutates its look every visit. | Drives the arms race in Chapter VIII; never wins outright, never fully goes away. | Small, round, cartoon-cute with shifting colour patches; never realistic or gross. |
| **Troublemaker** | The Grinder | Selection-pressure coach with a stopwatch: "Faster. Cheaper. Or gone." | The neutral judge behind every crisis; respects results only. | Track-coach tracksuit, whistle, stopwatch; carved-stone face. |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr>
<th><p><strong>CHARLIE'S ENTRANCE AND MARGULIS</strong></p>
<p>Charlie is deliberately held back to <strong>Chapter III</strong>, where inheritance and selection make his arrival land; Chapters I–II belong to Mira, Pip and the troublemakers. <strong>Lynn Margulis</strong> is proposed as the star of Chapter IV (a fully drawn historical lead, not a hologram), so her fight for endosymbiosis gets its own spotlight.</p></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

## 2.1 Model-sheet generation prompts

Each prompt produces one turnaround sheet. All share the suffix: *anime/game-cinematic painted style, clean neutral light-grey background, full body, four views left to right: front, three-quarter, side profile, back; consistent proportions; teen-appropriate; no text, no labels, no logos, no watermarks.*

| **Character** | **Prompt body (append the shared suffix)** |
|----|----|
| **Avram (14)** | Pass both canonical refs (refs/avram-arena-drums.png and refs/avram-bunk-stretch.png from albucur/physics-workshop). Same face, hair and build as the refs; 14-year-old boy, confident grin, wearing a sand-coloured Tidewell field vest over a dark tee, cargo shorts, water shoes, a teal-glowing wrist tablet; relaxed athletic stance. |
| **Mira (~17)** | 17-year-old girl, sharp expressive brows, unimpressed deadpan expression, olive field jacket over a plain grey tee, dark trousers, boots, holding a softly glowing tablet. Second row on the same sheet: examiner variant with glasses low on the nose, hair pinned up, clipboard, stern look. Never romantic or glamorised. |
| **Pip Osmo (~19)** | 19-year-old lanky intern in an oversized white lab coat with rolled sleeves, chest-high rubber waders, sticky notes stuck to sleeves and clipboard, slightly messy hair, cheerful distracted smile, a sample jar in one hand. |
| **Charlie (Darwin's Hologram)** | Gentle elderly Victorian naturalist with a long white beard, bald crown, heavy brow, stooped posture, dark frock coat, holding a magnifying glass; rendered as a soft teal hologram with faint scan lines. Historical-only sheet: do NOT pass the Avram refs. |
| **The Leak** | Semi-transparent humanoid made of slowly dripping water, smug half-lidded face, body edges blurring into mist; teal-grey tones; cartoon, not frightening. |
| **The Drain** | Thin figure in an old-fashioned accountant's vest and visor, carrying a ledger, faint orange heat shimmer rising from it; sly expression; cartoon. |
| **Spore** | Small round cheerful creature the size of a football, soft fuzzy surface with colour patches, big friendly eyes, tiny stubby limbs; three colour variants on one sheet; cute, never realistic or gross. |
| **The Grinder** | Broad, stern coach in a dark tracksuit, whistle around the neck, stopwatch in hand, face like carved stone; standing with arms crossed. |

# 3. Chapter Map & Lesson Breakdown

Nine chapters plus a Finale take The Organism from a leaky bubble to a thinking animal. Each chapter is one survival crisis, one organ system and one SYSTEM ONLINE card; the STACK LINK column names the *Build the Suit* chapter (or *Matter Kitchen* recap) it builds on.

*Table 2. Chapter overview (BtS = Build the Suit, MK = Matter Kitchen)*

| **No.** | **Working Title** | **Survival Crisis** | **Anchor People** | **Unlock** | **STACK LINK** |
|----|----|----|----|----|----|
| **I** | The Leaky Bubble | Insides diffuse into the sea; water rushes in and bursts the cell. | Hooke, Leeuwenhoek | MEMBRANE | BtS III (Pascal, pressure); MK polarity recap |
| **II** | Power Plant | Everything costs energy and The Drain takes a cut. | Lavoisier, Pasteur, Peter Mitchell | POWER (ATP) | BtS IV (Joule, Carnot); BtS V (Volta's pile) |
| **III** | The Recipe and the Editor | Copies decay; a recipe that cannot be copied dies with the cell. | Darwin & Wallace, Mendel, Franklin, Watson & Crick, McClintock | GENOME | BtS III (Young, interference) |
| **IV** | The Merger | Bacteria hit an energy-per-gene wall and cannot grow complex. | Lynn Margulis | PARTNERS | BtS V (batteries in parallel); BtS IV (efficiency) |
| **V** | Too Big to Breathe | Diffusion cannot supply the middle of a bigger body. | Galileo, William Harvey | PLUMBING | BtS II (Galileo, square-cube); BtS IV (random walk) |
| **VI** | Crawling Out | Land means no buoyancy, drying out and a new way to breathe. | Mary Anning; Neil Shubin (BONUS:) | FRAME | BtS I (Archimedes, ballast) |
| **VII** | Running Hot | Cold slows chemistry; heat leaks through the surface. | Claude Bernard, Max Kleiber | THERMOSTAT | BtS IV (Heat Management) |
| **VIII** | The Arms Race | Spore keeps changing faster than defences can. | Jenner, Pasteur, Fleming, Leigh Van Valen | DEFENCES | MK lock-and-key binding; BtS IV (statistics) |
| **IX** | Thinking Meat | A big body needs fast signals; plain wires leak. | Galvani, Ramón y Cajal & Golgi, Hodgkin & Huxley | NERVES | BtS V (frog legs, Ohm, cables) |
| **Finale** | Keep It Alive | Every system at once, under every stress. | Full cast | VIABLE ✓ organism | All of the above |

## 3.1 Chapter-by-chapter breakdown

Lesson codes follow the *Build the Suit* convention (chapter.lesson). STRETCH lessons are harder and stay on the required path, matching the house rule; if playtesting shows one is too hard, it can move to the booster shelf (Section 4.1).

### Chapter I · The Leaky Bubble

The Organism begins as a droplet of useful chemistry in a tide pool, and The Leak wants it evenly spread across the ocean. Avram has to build a wall that lets the right things through.

<table>
<colgroup>
<col style="width: 14%" />
<col style="width: 19%" />
<col style="width: 28%" />
<col style="width: 21%" />
<col style="width: 16%" />
</colgroup>
<thead>
<tr>
<th><strong>Lesson</strong></th>
<th><strong>Crisis / Hook</strong></th>
<th><strong>Mechanism Derived</strong></th>
<th><strong>Anchor Drama</strong></th>
<th><strong>MUTATION LOG</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><p><strong>I.1</strong></p>
<p><strong>Oil and Water</strong></p></td>
<td>The Organism's insides drift away; The Leak grins.</td>
<td>Hydrophobic self-assembly: lipid tails hide from water, so bilayers form with no blueprint.</td>
<td>Hooke peers at cork and names "cells" for monks' rooms.</td>
<td>v1.1 Wall added. Wall does not have doors.</td>
</tr>
<tr>
<td><p><strong>I.2</strong></p>
<p><strong>Bigger Is Not Better</strong></p></td>
<td>A bigger bubble starves in the middle.</td>
<td>Surface-to-volume: area grows as r², volume as r³; cells stay small or fold.</td>
<td>Leeuwenhoek's homemade lenses reveal "animalcules" and the Royal Society doubts him.</td>
<td>v1.2 Shrunk self. Feels great.</td>
</tr>
<tr>
<td><p><strong>I.3</strong></p>
<p><strong>The Water Rush</strong></p></td>
<td>Pip moves the cell into fresh water; it swells and pops.</td>
<td>Osmosis as water moving down its own concentration gradient; osmotic pressure; pumps and walls as fixes.</td>
<td>Leeuwenhoek keeps sending letters; the doubters eventually look for themselves.</td>
<td>v1.3 Stopped exploding. Mostly.</td>
</tr>
</tbody>
</table>

**SPECIMEN DRAWER:** **Cold case: The Cork Monk Rooms.** Hooke's word "cell" is filed with a note: why are cells the size they are? Payoff in Chapter V when the diffusion wall explains it.

### Chapter II · Power Plant

Keeping the wall, pumps and chemistry running costs energy, and The Drain bills every step. Avram must turn food into usable power without burning the lab down.

<table>
<colgroup>
<col style="width: 14%" />
<col style="width: 19%" />
<col style="width: 28%" />
<col style="width: 21%" />
<col style="width: 16%" />
</colgroup>
<thead>
<tr>
<th><strong>Lesson</strong></th>
<th><strong>Crisis / Hook</strong></th>
<th><strong>Mechanism Derived</strong></th>
<th><strong>Anchor Drama</strong></th>
<th><strong>MUTATION LOG</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><p><strong>II.1</strong></p>
<p><strong>Slow Fire</strong></p></td>
<td>Sugar burns in a flash; The Organism needs the same energy in small change.</td>
<td>Respiration as slow, stepwise combustion; energy released in many small transfers.</td>
<td>Lavoisier shows breathing is burning, measured with a guinea pig and ice.</td>
<td>v2.1 Stopped trying to eat fire.</td>
</tr>
<tr>
<td><p><strong>II.2</strong></p>
<p><strong>The Energy Coin</strong></p></td>
<td>Every job needs paying in the same currency.</td>
<td>ATP as a rechargeable coin: making and spending it, coupling uphill reactions to downhill ones.</td>
<td>Pasteur's fermentation fights: is life chemistry or something more?</td>
<td>v2.2 Now accepts one currency only.</td>
</tr>
<tr>
<td><p><strong>II.3</strong></p>
<p><strong>The Proton Dam</strong></p></td>
<td>Food energy cannot be stored as heat; The Drain takes it all.</td>
<td>Chemiosmosis: pumping protons builds a gradient across a membrane; ATP synthase is a turbine.</td>
<td>Peter Mitchell, mocked for years, runs his own lab in a Cornish house and wins.</td>
<td>v2.3 Built a dam. Turbine spins.</td>
</tr>
<tr>
<td><p><strong>II.4</strong></p>
<p><strong>Running on Empty (STRETCH)</strong></p></td>
<td>Oxygen runs out mid-chase.</td>
<td>Fermentation as a backup: fast, wasteful, and why muscles burn.</td>
<td>Pasteur finds yeast change behaviour with and without air.</td>
<td>v2.4 Backup generator installed. Smells like bread.</td>
</tr>
</tbody>
</table>

**SPECIMEN DRAWER:** **Mitchell's Cornish Lab.** A file on Glynn House, the private lab where chemiosmosis was defended. Cross-link: Chapter IV, where the dam turns out to belong to former bacteria.

### Chapter III · The Recipe and the Editor

A cell that cannot copy its recipe dies with it. Avram builds a copy machine, discovers that errors are both the danger and the engine, and meets Charlie.

<table>
<colgroup>
<col style="width: 14%" />
<col style="width: 19%" />
<col style="width: 28%" />
<col style="width: 21%" />
<col style="width: 16%" />
</colgroup>
<thead>
<tr>
<th><strong>Lesson</strong></th>
<th><strong>Crisis / Hook</strong></th>
<th><strong>Mechanism Derived</strong></th>
<th><strong>Anchor Drama</strong></th>
<th><strong>MUTATION LOG</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><p><strong>III.1</strong></p>
<p><strong>Copy or Die</strong></p></td>
<td>Each copy of the recipe gets a little worse until The Organism fails.</td>
<td>Error catastrophe: copy fidelity versus recipe length; why proofreading matters.</td>
<td>Charlie's entrance: Darwin and Wallace reach selection independently and share the stage.</td>
<td>v3.1 Copies itself. Badly.</td>
</tr>
<tr>
<td><p><strong>III.2</strong></p>
<p><strong>Packets, Not Paint</strong></p></td>
<td>Blended traits would wash out every useful change.</td>
<td>Discrete inheritance: genes as packets, dominant and recessive, ratios from crosses.</td>
<td>Mendel's pea counts are ignored for 35 years.</td>
<td>v3.2 Traits no longer blend into beige.</td>
</tr>
<tr>
<td><p><strong>III.3</strong></p>
<p><strong>Photo 51</strong></p></td>
<td>Nobody can see the shape of the recipe molecule.</td>
<td>X-ray diffraction as wave interference; a cross pattern means a helix; base pairing explains copying.</td>
<td>Rosalind Franklin's data, Watson and Crick's model, and a credit dispute told fairly.</td>
<td>v3.3 Recipe is a twisted ladder. Copies both rails.</td>
</tr>
<tr>
<td><p><strong>III.4</strong></p>
<p><strong>Jumping Genes (STRETCH)</strong></p></td>
<td>Maize kernels show patterns no fixed recipe can make.</td>
<td>Transposable elements: genomes rearrange themselves; regulation as an editor.</td>
<td>Barbara McClintock, decades early, finally gets the Nobel at 81.</td>
<td>v3.4 Recipe edits itself. Concerning.</td>
</tr>
</tbody>
</table>

**SPECIMEN DRAWER:** **Charlie's Beetle Jar.** A collecting jar with a note about the time Darwin popped a beetle in his mouth to free a hand. Payoff in the Finale's UNFINISHED BLUEPRINTS card on the origin of life.

### Chapter IV · The Merger

The Organism is stuck: bigger, more complex cells need more power per gene than any bacterium can make. The answer is a hostile takeover that turned into a partnership.

<table>
<colgroup>
<col style="width: 14%" />
<col style="width: 19%" />
<col style="width: 28%" />
<col style="width: 21%" />
<col style="width: 16%" />
</colgroup>
<thead>
<tr>
<th><strong>Lesson</strong></th>
<th><strong>Crisis / Hook</strong></th>
<th><strong>Mechanism Derived</strong></th>
<th><strong>Anchor Drama</strong></th>
<th><strong>MUTATION LOG</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><p><strong>IV.1</strong></p>
<p><strong>The Energy-per-Gene Wall</strong></p></td>
<td>Adding genes costs power The Organism cannot generate.</td>
<td>Power scales with membrane area; complexity needs more membrane, so bacteria stay small.</td>
<td>Margulis's paper is rejected about fifteen times.</td>
<td>v4.1 Hit a ceiling. Literally.</td>
</tr>
<tr>
<td><p><strong>IV.2</strong></p>
<p><strong>Swallowed, Not Digested</strong></p></td>
<td>A predator cell eats a bacterium and something odd happens.</td>
<td>Endosymbiosis: mitochondria as kept bacteria; evidence from their own DNA, double membranes and division.</td>
<td>Margulis versus the textbook consensus; the evidence wins.</td>
<td>v4.2 Gained a lodger. Lodger pays rent in ATP.</td>
</tr>
<tr>
<td><p><strong>IV.3</strong></p>
<p><strong>Solar Partners</strong></p></td>
<td>The Organism wants to live on light.</td>
<td>Chloroplasts as captured photosynthesisers; two partnerships, one cell.</td>
<td>Margulis extends the idea and is proven right on chloroplasts.</td>
<td>v4.3 Solar panels added. Came pre-installed with bacteria.</td>
</tr>
</tbody>
</table>

**SPECIMEN DRAWER:** **The Fifteen Rejections.** Margulis's rejection pile filed as a cold case: which parts of her bigger claims are still argued about? Cross-link to Chapter II's Proton Dam.

### Chapter V · Too Big to Breathe

A multicellular Organism grows past a millimetre and its centre suffocates. Diffusion is too slow, so Avram has to invent plumbing.

<table>
<colgroup>
<col style="width: 14%" />
<col style="width: 19%" />
<col style="width: 28%" />
<col style="width: 21%" />
<col style="width: 16%" />
</colgroup>
<thead>
<tr>
<th><strong>Lesson</strong></th>
<th><strong>Crisis / Hook</strong></th>
<th><strong>Mechanism Derived</strong></th>
<th><strong>Anchor Drama</strong></th>
<th><strong>MUTATION LOG</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><p><strong>V.1</strong></p>
<p><strong>The Square-Cube Wall</strong></p></td>
<td>Doubling size quadruples surface but octuples volume.</td>
<td>Galileo's square-cube law applied to living bodies; why giants need thick bones and folded surfaces.</td>
<td>Galileo's <em>Two New Sciences</em> argument about giant bones.</td>
<td>v5.1 Grew. Regrets it.</td>
</tr>
<tr>
<td><p><strong>V.2</strong></p>
<p><strong>Diffusion Is a Drunk Walk</strong></p></td>
<td>Oxygen takes seconds to cross a cell and hours to cross a finger.</td>
<td>Diffusion time grows as distance squared, t ∝ x²; anything beyond ~1 mm needs bulk flow.</td>
<td>Leeuwenhoek's cold case reopens: cell size explained.</td>
<td>v5.2 Stopped waiting for oxygen to walk.</td>
</tr>
<tr>
<td><p><strong>V.3</strong></p>
<p><strong>Gills</strong></p></td>
<td>Water holds little oxygen; The Organism needs to grab more.</td>
<td>Surface area plus countercurrent exchange; why gills are feathery and flow runs opposite.</td>
<td>Pip installs the gills backwards; Mira lets the data speak.</td>
<td>v5.3 Gills fitted. Pip fitted them twice.</td>
</tr>
<tr>
<td><p><strong>V.4</strong></p>
<p><strong>The Pump and the Pipes</strong></p></td>
<td>Blood sloshes but does not circulate.</td>
<td>Hearts as pumps, closed circulation, pressure and flow, why capillaries are thin.</td>
<td>William Harvey measures blood volume and topples a 1,400-year-old theory.</td>
<td>v5.4 Now has plumbing. And a pulse.</td>
</tr>
</tbody>
</table>

**SPECIMEN DRAWER:** **Harvey's Arithmetic.** Harvey's estimate of blood pumped per hour versus the weight of the body. It closes Chapter I's Cork Monk Rooms cold case.

### Chapter VI · Crawling Out

The Organism climbs onto the beach. Air is rich in oxygen but it dries everything out, and nothing holds you up anymore.

<table>
<colgroup>
<col style="width: 14%" />
<col style="width: 19%" />
<col style="width: 28%" />
<col style="width: 21%" />
<col style="width: 16%" />
</colgroup>
<thead>
<tr>
<th><strong>Lesson</strong></th>
<th><strong>Crisis / Hook</strong></th>
<th><strong>Mechanism Derived</strong></th>
<th><strong>Anchor Drama</strong></th>
<th><strong>MUTATION LOG</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><p><strong>VI.1</strong></p>
<p><strong>Losing the Float</strong></p></td>
<td>On land, weight is no longer cancelled by buoyancy.</td>
<td>Buoyancy loss; skeleton as a lever and column system; why limbs sit under the body.</td>
<td>Mary Anning digs marine reptiles from Lyme Regis cliffs and gets little credit.</td>
<td>v6.1 Installed scaffolding. Wobbly.</td>
</tr>
<tr>
<td><p><strong>VI.2</strong></p>
<p><strong>Air Is Better, Except</strong></p></td>
<td>Air holds about 30 times more oxygen than water, but it dries surfaces.</td>
<td>Air versus water O₂, lungs as internal moist surfaces, waterproof skin.</td>
<td>BONUS: Neil Shubin's team finds <em>Tiktaalik</em> by predicting which rock to search.</td>
<td>v6.2 Breathes air. Stopped drying out. Mostly.</td>
</tr>
<tr>
<td><p><strong>VI.3</strong></p>
<p><strong>The Portable Pond</strong></p></td>
<td>Eggs laid on land shrivel.</td>
<td>The amniotic egg: shell, membranes and stored water as a private pond.</td>
<td>Anning's finds help prove extinction is real.</td>
<td>v6.3 Packed its own pond for the kids.</td>
</tr>
</tbody>
</table>

**SPECIMEN DRAWER:** **Anning's Ichthyosaur.** Her first big find, filed with what the cliff layers implied about deep time. Cross-link to Charlie (Chapter III).

### Chapter VII · Running Hot

Cold slows every reaction, so The Organism decides to run warm. The Drain is delighted: heat pours out through every square centimetre.

<table>
<colgroup>
<col style="width: 14%" />
<col style="width: 19%" />
<col style="width: 28%" />
<col style="width: 21%" />
<col style="width: 16%" />
</colgroup>
<thead>
<tr>
<th><strong>Lesson</strong></th>
<th><strong>Crisis / Hook</strong></th>
<th><strong>Mechanism Derived</strong></th>
<th><strong>Anchor Drama</strong></th>
<th><strong>MUTATION LOG</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><p><strong>VII.1</strong></p>
<p><strong>Warm Chemistry</strong></p></td>
<td>At dawn the cold Organism is too slow to escape The Grinder.</td>
<td>Reaction rates rise with temperature; endothermy as a fixed operating point; homeostasis.</td>
<td>Claude Bernard's "internal environment".</td>
<td>v7.1 Set thermostat. Bill pending.</td>
</tr>
<tr>
<td><p><strong>VII.2</strong></p>
<p><strong>Mice Burn Faster</strong></p></td>
<td>A small warm animal must eat constantly.</td>
<td>Metabolic rate scales as M<sup>3/4</sup> (Kleiber), not with surface or mass alone; heat loss versus heat production.</td>
<td>Max Kleiber's cattle-and-mice data in 1930s California.</td>
<td>v7.2 Eats more. Complains less.</td>
</tr>
<tr>
<td><p><strong>VII.3</strong></p>
<p><strong>Heat Exchangers and Four Chambers</strong></p></td>
<td>Feet freeze and blood mixes.</td>
<td>Countercurrent heat exchange; the four-chamber heart separates high-pressure body flow from low-pressure lungs.</td>
<td>Pip mixes the two circuits; Mira concedes his insulation idea.</td>
<td>v7.3 Four chambers. Warm toes.</td>
</tr>
</tbody>
</table>

**SPECIMEN DRAWER:** **Kleiber's Mouse-to-Elephant Line.** One straight line on a log plot from mouse to elephant. Payoff in the Finale's UNFINISHED BLUEPRINTS card on why we age.

### Chapter VIII · The Arms Race

Spore arrives, cheerful and constantly changing. The Organism needs defences that can tell self from not-self and learn, without attacking itself.

<table>
<colgroup>
<col style="width: 14%" />
<col style="width: 19%" />
<col style="width: 28%" />
<col style="width: 21%" />
<col style="width: 16%" />
</colgroup>
<thead>
<tr>
<th><strong>Lesson</strong></th>
<th><strong>Crisis / Hook</strong></th>
<th><strong>Mechanism Derived</strong></th>
<th><strong>Anchor Drama</strong></th>
<th><strong>MUTATION LOG</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><p><strong>VIII.1</strong></p>
<p><strong>Walls and Alarms</strong></p></td>
<td>Spore gets in; something must notice.</td>
<td>Barriers and innate defences: pattern recognition, inflammation as an alarm.</td>
<td>Jenner notices that milkmaids who had cowpox escaped smallpox.</td>
<td>v8.1 Alarm installed. Very loud.</td>
</tr>
<tr>
<td><p><strong>VIII.2</strong></p>
<p><strong>Self or Not-Self</strong></p></td>
<td>Defenders attack Spore and occasionally The Organism.</td>
<td>Molecular shape recognition; random receptor generation with self-reactive cells removed; autoimmunity as the cost.</td>
<td>Pasteur's chicken-cholera accident leads to attenuated vaccines (history only).</td>
<td>v8.2 Stopped punching itself. Mostly.</td>
</tr>
<tr>
<td><p><strong>VIII.3</strong></p>
<p><strong>Memory</strong></p></td>
<td>The second attack is as bad as the first.</td>
<td>Adaptive memory: clonal expansion and faster second responses; vaccination as a rehearsal.</td>
<td>Jenner's work spreads worldwide; smallpox is eventually eradicated.</td>
<td>v8.3 Remembers faces. Holds grudges.</td>
</tr>
<tr>
<td><p><strong>VIII.4</strong></p>
<p><strong>The Red Queen (STRETCH)</strong></p></td>
<td>Every defence gets beaten eventually.</td>
<td>Coevolution: running to stay in place; Fleming's penicillin and why resistance evolves.</td>
<td>Fleming's mouldy dish; Leigh Van Valen's Red Queen paper.</td>
<td>v8.4 Running. Still here.</td>
</tr>
</tbody>
</table>

**SPECIMEN DRAWER:** **Fleming's Mouldy Plate.** The famous dish, filed with his warning about resistance in his Nobel lecture. Cross-link to Chapter III (mutation as engine).

### Chapter IX · Thinking Meat

The Organism is big, warm and defended, but slow to react. It needs signals that travel fast and far without fading.

<table>
<colgroup>
<col style="width: 14%" />
<col style="width: 19%" />
<col style="width: 28%" />
<col style="width: 21%" />
<col style="width: 16%" />
</colgroup>
<thead>
<tr>
<th><strong>Lesson</strong></th>
<th><strong>Crisis / Hook</strong></th>
<th><strong>Mechanism Derived</strong></th>
<th><strong>Anchor Drama</strong></th>
<th><strong>MUTATION LOG</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><p><strong>IX.1</strong></p>
<p><strong>Frog Legs Again</strong></p></td>
<td>A twitch travels; what carries it?</td>
<td>Bioelectricity: ion gradients make a voltage across the membrane.</td>
<td>Galvani's frog legs and his argument with Volta.</td>
<td>v9.1 Has electricity. Twitchy.</td>
</tr>
<tr>
<td><p><strong>IX.2</strong></p>
<p><strong>The Leaky Cable</strong></p></td>
<td>A signal on a wet wire fades within millimetres.</td>
<td>Cable leakage, resistance and the need for regeneration; ion pumps as battery chargers.</td>
<td>Ramón y Cajal and Golgi share a Nobel and disagree on stage.</td>
<td>v9.2 Signal fades. Annoying.</td>
</tr>
<tr>
<td><p><strong>IX.3</strong></p>
<p><strong>The Spike</strong></p></td>
<td>The message must arrive at full strength every time.</td>
<td>Action potentials: voltage-gated sodium and potassium channels, all-or-nothing firing; Nernst potentials.</td>
<td>Hodgkin and Huxley measure the squid giant axon.</td>
<td>v9.3 Fires on all or nothing.</td>
</tr>
<tr>
<td><p><strong>IX.4</strong></p>
<p><strong>Myelin and the 20% Tax</strong></p></td>
<td>Faster signals need either fat wires or something clever; brains are expensive.</td>
<td>Myelin insulation and jumping conduction; the brain's ~20% energy budget.</td>
<td>Wartime pause and return of Hodgkin and Huxley's work; a Nobel in 1963.</td>
<td>v9.4 Thinks fast. Eats a fifth of lunch.</td>
</tr>
</tbody>
</table>

**SPECIMEN DRAWER:** **The Squid Axon.** A file on why a giant nerve made the measurements possible. Payoff in the Finale's UNFINISHED BLUEPRINTS card on how a brain makes a mind.

### Finale · Keep It Alive

All nine systems run together under every stress at once. The Finale has three parts:

| **Part** | **What happens** |
|----|----|
| **KILL ONE SYSTEM** | A cascade predictor: Mira switches off one organ system and Avram predicts what fails next, and in what order. Three undo tokens let him retract a wrong prediction. |
| **ALL-UP TEST** | An all-chapters checkride drawing from every chapter's MIRA ASKS pool. |
| **UNFINISHED BLUEPRINTS** | All BONUS: cards on open questions: the origin of life, why we age, how a brain makes a mind, and the minimum genome. Each pays off a cold case from the SPECIMEN DRAWER. |
| **Cameo (optional)** | BONUS: one short Vera/suit cameo from *Build the Suit*, if approved (Question 6). |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr>
<th><p><strong>9 CHAPTERS OR 8? RECOMMENDATION: KEEP 9</strong></p>
<p>Merging VIII (defences) and IX (nerves) would save roughly four lessons of art and scripting. It would also cram two unrelated mechanisms (molecular recognition and electrical signalling) into one chapter, break the one-crisis-per-chapter rhythm and overload one checkride pool. <strong>Recommendation: keep 9 chapters plus the Finale.</strong> If budget gets tight, the cheaper cut is dropping STRETCH lesson VIII.4 to the booster shelf.</p></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

# 4. Interactive Toys & Field Trials Plan

Each chapter has one signature Toy (the lesson-level Toys reuse it with different goals). Every Toy has a goal Avram can fail, a par to beat, and a **Break-One-Rule** switch that turns off one law of nature so he can watch the system collapse. Each Toy pairs with a Field Trial: a 3–5 minute applied challenge in a new Tidewell setting, with zero multiple choice.

*Table 3. Signature Toys and Field Trials*

| **Toy** | **Fail-able Goal & Par** | **Break-One-Rule Switch** | **Paired Field Trial (3–5 min)** |
|----|----|----|----|
| **BUBBLE BUILDER** | Keep the cell intact for 60 s across salinity shifts; par: fewest pumps used. | Turn off the hydrophobic effect: lipids stop self-assembling. | Tide-pool evaporation: keep a cell alive while the pool gets saltier. |
| **PROTON DAM** | Make 100 ATP from one sugar budget; par: highest efficiency. | Make the membrane leak protons. | Power the reef lights at night from a mat of cells. |
| **COPY MACHINE** | Copy a recipe ten generations without failure; par: longest recipe kept. | Turn off proofreading. | Trace an inherited trait across a family of tank fish. |
| **MERGER LAB** | Grow the most complex cell on a fixed energy budget; par: most genes powered. | Kick the partners out. | Design a coral-and-algae partnership that survives a heat wave. |
| **GROW THE BLOB** | Grow the biggest body whose centre still gets oxygen; par: largest size. | Turn off the pump (diffusion only). | Size a gill for a sluggish versus a fast reef fish. |
| **BEACH LANDING** | Get The Organism across the beach to the next pool; par: least water lost. | Turn off the skeleton (buoyancy only). | Plan a nest that keeps eggs from drying on the savanna deck. |
| **THERMOSTAT** | Hold 37 °C through a day–night cycle; par: least food burned. | Remove countercurrent exchange. | Keep a small mammal warm through a cold night on the savanna deck. |
| **FORTRESS** | Stop three Spore waves without self-damage; par: lowest friendly fire. | Turn off self-tolerance. | Explain to a worried visitor why a second exposure is milder (diagram-based, no MC). |
| **SIGNAL RACE** | Get a signal head to tail in time; par: fastest with least energy. | Remove the myelin. | Time a reflex chain for a diving reef predator. |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr>
<th><p><strong>DECISION: FIELD TRIALS FROM CHAPTER I</strong></p>
<p><em>Build the Suit</em> added Field Tests from Chapter II onward, which left Chapter I with a different tab set. <strong>Recommendation: build Field Trials from Chapter I</strong> so every lesson has the same tabs and there is no retrofit debt later.</p></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

## 4.1 Booster shelf for STRETCH lessons

STRETCH lessons stay required by default. If playtesting shows one is too hard, it moves to an optional shelf without losing content. Proposed name: **Field Upgrades** (alternative: **Side Evolutions**). Weapon-style names are avoided. The label is a single constant, so renaming it later is one edit.

# 5. MIRA ASKS Checkride Architecture

MIRA ASKS is the biology version of VERA ASKS: an independent, no-scratch-pad test per chapter run by Mira in her examiner look. Each run is one dive into a Tidewell zone; right answers keep The Organism thriving, wrong answers stress it, and the run never ends early. There is no timer.

*Table 4. Checkride tier ladder (draw/pass mirrors VERA ASKS)*

| **Tier** | **Zone & Conditions** | **What it tests** | **Draw / Pass** | **Unlock** |
|----|----|----|----|----|
| **1 · Tide Pool** | 0 m, 25 °C, shifting salinity | Recognition and direct application of the chapter's mechanism. | 5 drawn, pass 4 | Open once all chapter lessons are done |
| **2 · Reef** | 30 m, about 4 atm, cooler and dimmer | Combining two ideas or iterating a calculation. | 4 drawn, pass 3 | Clear Tide Pool |
| **3 · Savanna** | 35 °C, dry air, strong sun | Creative construction plus limits: where the mechanism breaks. | 3 drawn, pass 2 | Clear Reef; clearing certifies VIABLE ✓ |
| **4 · Deep Vent (CLOAKED)** | 2,500 m, 250 atm, 350 °C black smoker | Mira argues back (argue): defend a design against her retort. | 3 drawn of 4, pass 2 | Appears only after a perfect Savanna run |

## 5.1 Animated splash (2.5 s, pure HTML/Canvas)

- The Organism of the current chapter dives (or crawls, from Chapter VI on) into the chosen zone. The water darkens with depth, pressure rings tighten around it and a temperature gauge rises; on Deep Vent a black-smoker plume billows up behind it.

- Drawn entirely in Canvas with no video files; total length 2.5 s.

- SKIP → button, plus tap, Space, Enter or Esc to skip at any time.

- prefers-reduced-motion: a single still frame of the zone, no animation.

## 5.2 Formats, economy and randomisation

| **Element** | **Rule** |
|----|----|
| **Formats** | tools (pick your tools), commit (commit, then see), bug (find Pip's bug), plan (order the steps), mc (multiple choice with exactly four traps), argue (Deep Vent only). |
| **The four MC traps** | Close-but-wrong; true but irrelevant; a special case or hidden assumption passed off as the general rule; goofy and Mira-dismissive. |
| **Economy** | 100 fuel per run; one hint per question costs 25 fuel and caps that question's credit at half. Hint lines are sarcastic. |
| **Numbers** | Seeded RNG (same seed replays the same run); every numeric item recomputed over 200 seeds (no NaN or infinity, plausible magnitudes, correct unit). Answers need a number plus a unit from a picker with distractors. |
| **Heavy-math flag** | heavy: 1 plus a heavyNote in the item data only, never shown to Avram. Surfaced in a Heavy-Math Quick Index in the review PDFs. |
| **Expected hot spots** | Logs and doubling time; drug half-lives; pH; M<sup>3/4</sup> scaling; diffusion distance ∝ √t; Hardy–Weinberg quadratics; Nernst logs. |

## 5.3 Day-1 M1 engineering commitments

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr>
<th><p><strong>BUILT IN FROM THE FIRST COMMIT, NOT RETROFITTED</strong></p>
<blockquote>
<p><strong>•</strong> Offline vendored KaTeX with the mhchem extension for chemical equations; zero CDN calls.</p>
<p><strong>•</strong> tests/verify_answers.py: a sympy answer-key gate that recomputes every stored answer before release.</p>
<p><strong>•</strong> Strict badge audit (every SYSTEM ONLINE and VIABLE ✓ stamp traceable to a real completion).</p>
<p><strong>•</strong> ?from= return links so LAB CARDS opened from MIRA ASKS return to the checkride.</p>
<p><strong>•</strong> A --banner-h CSS variable so the top banner never covers content.</p>
<p><strong>•</strong> SHOW ANSWERS and PLUG THEM IN review modes for the owner.</p>
<p><strong>•</strong> Four-viewport Playwright QA (iPad landscape, iPad portrait, small tablet, desktop).</p>
<p><strong>•</strong> Dual art backups (repo plus persistent store) and clean-clone releases.</p>
</blockquote></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

# 6. Anchor Text, Repository & Hosting Plan

## 6.1 Anchor-text recommendation

Unlike *Build the Suit*, which follows one book chapter by chapter, *Keep It Alive* works best with **no single book as its spine**: the crisis-driven order cuts across any one author's structure. Two reference sources are proposed:

- **Neil Shubin,** *Your Inner Fish*: reference source for Chapters V–VII (body plan, crawling out, running hot).

- **Nick Lane,** *The Vital Question*: background for Chapters II and IV (proton gradients, the energy-per-gene wall, endosymbiosis).

Both are paraphrased only, never quoted at length (the repo is public). Material from these sources that goes beyond the core lesson uses the BONUS: cue alone, as an internal marker.

## 6.2 Repository & hosting

| **Item** | **Value** |
|----|----|
| **Repository** | https://github.com/albucur/keep-it-alive (public) |
| **Live site** | https://albucur.github.io/keep-it-alive/index.html (GitHub Pages from main, root folder) |
| **Jekyll** | .nojekyll at the root |
| **Offline cache name** | kia-vN (bumped every release) |
| **Build label** | KIA_BUILD |
| **Save key** | kia.v1 (local storage, versioned) |
| **Publishing** | Owner approves before anything goes to main; no tokens or passwords in any file. |

# 7. Open Questions for Approval (Reply by Number)

Reply with the question number and your choice, or say **"use defaults"** to accept every default below. Nothing is scripted, drawn or coded until these are settled.

| **\#** | **Question** | **Recommendation** | **Default if you say "use defaults"** |
|----|----|----|----|
| **1** | Hub artifact: one evolving creature, or a multi-organism biodome? | Single evolving creature (The Organism). | Single evolving creature |
| **2** | Ghost guide: Charlie (Darwin) or Lynn Margulis? | Charlie (Darwin) as the hologram guide, introduced in Ch III; Margulis as the Ch IV star. | Charlie from Ch III; Margulis stars in Ch IV |
| **3** | Anchor book: none as spine, *Your Inner Fish*, or another? | None as spine; Shubin as the Ch V–VII source (Lane as Ch II and IV background). | No spine; Shubin for Ch V–VII |
| **4** | Chapter count: 9 chapters + Finale, or merge VIII and IX for 8 + Finale? | 9 chapters + Finale. | 9 + Finale |
| **5** | Checkride tier ladder: Tide Pool → Reef → Savanna → Deep Vent, or an alternative (e.g. Petri Dish → Pond → Rainforest → Mars Colony)? | Tide Pool → Reef → Savanna → Deep Vent. | Tide Pool → Reef → Savanna → Deep Vent |
| **6** | *Build the Suit* crossover cameo in the Finale? | One BONUS: cameo only. | One BONUS: cameo |
| **7** | Repo slug: albucur/keep-it-alive (public, GitHub Pages)? | Yes. | albucur/keep-it-alive |
| **8** | Field Trials from Chapter I? | Yes; build from Ch I to avoid retrofit debt. | Yes, from Ch I |
| **9** | Booster shelf name (if a STRETCH lesson moves off the required path)? | "Field Upgrades". | Field Upgrades |
| **10** | Avram art references: reuse refs/avram-arena-drums.png and refs/avram-bunk-stretch.png from albucur/physics-workshop? | Yes. | Reuse both refs |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr>
<th><p><strong>WHAT HAPPENS AFTER APPROVAL</strong></p>
<p>M1 starts with the repo scaffold (engine, offline cache, tests, THE TANK hub) and the eight model sheets, then Chapter I end to end. Content is written one chapter at a time, each reviewed before the next begins.</p></th>
</tr>
</thead>
<tbody>
</tbody>
</table>
