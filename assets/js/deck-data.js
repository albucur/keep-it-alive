/* Keep It Alive · LIFE CODE cards (Chapters I–III) */
window.KIA_DECK_DATA = {
 "chapters": {
  "1": {
   "roman": "I",
   "title": "The Leaky Bubble",
   "lessons": [
    "f1",
    "f2",
    "f3"
   ]
  },
  "2": {
   "roman": "II",
   "title": "The Chemical Workshop",
   "lessons": [
    "g1",
    "g2",
    "g3",
    "g4"
   ]
  },
  "3": {
   "roman": "III",
   "title": "Power Plant",
   "lessons": [
    "h1",
    "h2",
    "h3",
    "h4"
   ]
  }
 },
 "cards": [
  {
   "id": "hydrophobic",
   "lesson": "f1",
   "code": "I.1",
   "kind": "MECHANISM",
   "title": "The Hydrophobic Effect",
   "plain": "Water molecules cling to each other with hydrogen bonds. A greasy (nonpolar) surface can't join in, so the water touching it is locked into a stiff cage. When greasy parts huddle together, less water is caged and the water gains freedom. That gain, not a repulsive force, pushes grease together.",
   "eq": "\\Delta G = \\Delta H - T\\,\\Delta S",
   "eqp": "ΔG = ΔH − T·ΔS (clustering frees water: ΔS &gt; 0, so ΔG &lt; 0)",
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
   "when": "1959 (Charles Tanford's book <i>The Hydrophobic Effect</i>, 1973)",
   "limits": "Needs liquid water. Near 25 °C the effect is mostly entropy; it weakens in the cold and changes character when hot.",
   "stack": "Build the Suit IV (Heat Management: free energy, entropy) · Matter Kitchen polarity recap",
   "bonus": "<span class=\"bonus-tag\">BONUS:</span> In 1773 Benjamin Franklin poured a teaspoon of oil on a pond on Clapham Common; it calmed about half an acre of water, a film one molecule thick.",
   "deep": "Transfer of a small hydrocarbon from oil into water at 25 °C: ΔH ≈ 0, ΔS strongly negative (caged water), so ΔG = ΔH − TΔS &gt; 0. Reverse it (tails cluster) and ΔG &lt; 0.",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "amphiphile",
   "lesson": "f1",
   "code": "I.1",
   "kind": "STRUCTURE",
   "title": "Two-Faced Molecules (Amphiphiles)",
   "plain": "A phospholipid has a head that loves water (charged or polar) and two greasy fatty-acid tails that hide from it. One molecule, two personalities: that split is what lets it build walls.",
   "eq": "v \\approx 0.0274 + 0.0269\\,n\\ \\text{nm}^3,\\quad l_c \\approx 0.15 + 0.1265\\,n\\ \\text{nm}",
   "eqp": "per tail: v ≈ 0.0274 + 0.0269·n nm³; l_c ≈ 0.15 + 0.1265·n nm",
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
   "deep": "Each CH₂ adds about 0.0269 nm³ and 0.1265 nm (the C–C bond projected on the chain axis); the end group adds the constants.",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "packing",
   "lesson": "f1",
   "code": "I.1",
   "kind": "LAW",
   "title": "The Packing Parameter (Shape Rule)",
   "plain": "Whether lipids make a ball, a tube or a sheet depends on their shape: how much tail volume sits under each head. Cone-shaped (one tail, big head) curves into a micelle; cylinder-shaped (two tails) lies flat in a bilayer.",
   "eq": "P = \\dfrac{v}{a_0\\,l_c}",
   "eqp": "P = v / (a₀ · l_c)",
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
   "who": "Jacob Israelachvili, D. John Mitchell &amp; Barry Ninham",
   "when": "1976",
   "limits": "A geometric estimate. a₀ shifts with salt, pH and temperature; mixtures behave roughly like an average.",
   "stack": "Build the Suit II (Galileo: geometry sets what a structure can do)",
   "bonus": "",
   "deep": "Bands: P ≤ 1/3 spherical micelle; 1/3–1/2 cylindrical micelle; 1/2–1 bilayer (vesicles); P &gt; 1 inverted phases. Each band is the condition that a cone, wedge or cylinder of that shape can tile the surface with no gaps.",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "bilayer",
   "lesson": "f1",
   "code": "I.1",
   "kind": "MECHANISM",
   "title": "Bilayers Close into Bubbles",
   "plain": "A flat bilayer still has edges where tails touch water. Curling up and closing removes every edge, so a sheet seals itself into a hollow sphere (a vesicle). Small tears heal the same way.",
   "eq": "N \\approx \\dfrac{2 \\cdot 4\\pi r^2}{a_0}",
   "eqp": "N ≈ 2 × 4πr² / a₀",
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
   "who": "Evert Gorter &amp; François Grendel",
   "when": "1925",
   "limits": "Thin-shell estimate: good when r is much larger than the 4–5 nm bilayer thickness (the inner layer is slightly smaller).",
   "stack": "Build the Suit II (scaling: area grows as r²)",
   "bonus": "<span class=\"bonus-tag\">BONUS:</span> Gorter and Grendel spread the lipids from red blood cells on water and found they covered about twice the cells' surface: two layers. Two of their errors happened to cancel; the answer survived anyway.",
   "deep": "Two leaflets, head surfaces at r and r − d: N = 4π[r² + (r − d)²]/a₀. With r = 50 nm, d = 4 nm, a₀ = 0.70 nm²: N ≈ 82,900, about 8% below the thin-shell value.",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "hooke-cells",
   "lesson": "f1",
   "code": "I.1",
   "kind": "HISTORY",
   "title": "Cells (Hooke, 1665)",
   "plain": "Robert Hooke's book <i>Micrographia</i> showed cork as rows of tiny boxes he called cells. He was seeing the empty walls of dead plant cells, the first time anyone named the unit life is built from.",
   "eq": "\\approx 1.2 \\times 10^{9}\\ \\text{cells per cubic inch}",
   "eqp": "≈ 1.2 × 10⁹ cells per cubic inch (Hooke's own count for cork)",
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
   "deep": "Hooke estimated about 60 cells along a tenth of an inch, so roughly 1,100 per inch and over a billion per cubic inch.",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "dep-repel",
   "lesson": "f1",
   "code": "I.1",
   "kind": "DEPRECATED",
   "title": "DEPRECATED · \"Oil and Water Repel Each Other\"",
   "plain": "The old story: oil and water push each other apart. In fact oil and water molecules attract each other slightly. Water simply attracts itself far more, and grease huddling frees caged water. Replaced by: The Hydrophobic Effect.",
   "eq": "E_{\\text{water–water}} > E_{\\text{oil–water}} > 0",
   "eqp": "E(water–water) &gt; E(oil–water) &gt; 0: both attractive; water–water wins",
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
   "deep": "If oil–water were truly repulsive, mixing would be strongly endothermic; measured ΔH of mixing small hydrocarbons into water at 25 °C is close to zero.",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "sav",
   "lesson": "f2",
   "code": "I.2",
   "kind": "LAW",
   "title": "Surface-to-Volume Ratio",
   "plain": "Everything a cell eats or dumps crosses its skin, but everything inside it needs feeding. Grow bigger and the skin falls behind the insides.",
   "eq": "\\dfrac{A}{V} = \\dfrac{4\\pi r^2}{\\tfrac{4}{3}\\pi r^3} = \\dfrac{3}{r}",
   "eqp": "A/V = 3/r (sphere); 6/L (cube of side L)",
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
   "who": "Galileo Galilei (square–cube law, <i>Two New Sciences</i>)",
   "when": "1638",
   "limits": "Smooth shapes. Folds, flattening and long thin shapes cheat the rule (see Fold, Flatten, Stretch).",
   "stack": "Build the Suit Ch II · Galileo (scaling)",
   "bonus": "",
   "deep": "Marginal version: dA/dV = 2/r for a sphere, so each extra µm³ of insides brings less and less new skin.",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "rmax",
   "lesson": "f2",
   "code": "I.2",
   "kind": "LAW",
   "title": "The Starvation Radius",
   "plain": "Supply comes in per square micrometre of skin; demand is per cubic micrometre of insides. Set them equal and there is a largest radius at which the cell can still feed itself.",
   "eq": "J \\cdot 4\\pi r^2 = q \\cdot \\tfrac{4}{3}\\pi r^3 \\;\\Rightarrow\\; r_{\\max} = \\dfrac{3J}{q}",
   "eqp": "J·4πr² = q·(4/3)πr³ → r_max = 3J/q",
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
   "who": "Derived in the Wet Lab; idea popularised by J. B. S. Haldane's essay \"On Being the Right Size\"",
   "when": "1926",
   "limits": "Assumes uniform demand and a fixed J; ignores how long food takes to reach the centre (that's Chapter V).",
   "stack": "Build the Suit Ch II · Galileo",
   "bonus": "<span class=\"bonus-tag\">BONUS:</span> Haldane's essay also explains why a mouse survives a fall that a horse does not; same square–cube logic.",
   "deep": "Supply/demand = 3J/(q·r): halves every time r doubles.",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "divide",
   "lesson": "f2",
   "code": "I.2",
   "kind": "MECHANISM",
   "title": "Divide to Survive",
   "plain": "Splitting one cell into equal daughters keeps the total volume but adds skin. Each daughter is smaller, so each is better fed.",
   "eq": "r_d = \\dfrac{r}{n^{1/3}},\\qquad n_{\\min} = \\left\\lceil \\left(\\dfrac{r}{r_{\\max}}\\right)^{3} \\right\\rceil",
   "eqp": "daughter radius r/n^(1/3); n_min = ⌈(r/r_max)³⌉; total area grows ×n^(1/3)",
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
   "deep": "Total area after splitting: n·4π(r/n^(1/3))² = n^(1/3)·4πr².",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "fold",
   "lesson": "f2",
   "code": "I.2",
   "kind": "MECHANISM",
   "title": "Fold, Flatten, Stretch",
   "plain": "If a cell must stay big, it can cheat geometry: fold its membrane (more skin per volume), flatten, or stretch into a long thin thread where no point is far from the surface.",
   "eq": "f \\ge \\dfrac{r}{r_{\\max}},\\qquad a_{\\max} = \\dfrac{2J}{q}",
   "eqp": "fold factor f ≥ r/r_max; thread radius a ≤ 2J/q",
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
   "bonus": "<span class=\"bonus-tag\">BONUS:</span> The gut lining folds and refolds its surface; its absorbing area is many times its smooth area.",
   "deep": "Thread: A/V = 2πaL/(πa²L) = 2/a, so J·2/a ≥ q gives a ≤ 2J/q.",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "animalcules",
   "lesson": "f2",
   "code": "I.2",
   "kind": "HISTORY",
   "title": "Animalcules (Leeuwenhoek, 1674–1676)",
   "plain": "A Delft cloth merchant with homemade single-bead lenses saw living single cells for the first time: protists in lake water (1674) and, in 1676, far smaller ones that were almost certainly bacteria.",
   "eq": "M \\approx \\dfrac{250\\ \\text{mm}}{f}",
   "eqp": "M ≈ 250 mm / f (simple magnifier)",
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
   "bonus": "<span class=\"bonus-tag\">BONUS:</span> He wrote around 190 letters to the Royal Society, all in Dutch, and was elected a Fellow in 1680.",
   "deep": "M = 250 mm/f assumes the image is viewed at the near point (25 cm).",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "dep-spontgen",
   "lesson": "f2",
   "code": "I.2",
   "kind": "DEPRECATED",
   "title": "DEPRECATED · Spontaneous Generation",
   "plain": "The old idea: life springs from mud, meat or grain on its own. Leeuwenhoek argued that weevils and fleas hatch from eggs; Francesco Redi had shown maggots come from fly eggs (1668). Replaced by: cells come only from cells.",
   "eq": "\\text{cell} \\rightarrow \\text{cell} + \\text{cell}",
   "eqp": "cell → cell + cell (never mud → cell)",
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
   "bonus": "<span class=\"bonus-tag\">BONUS:</span> Pasteur's swan-neck flasks (1859–1862) return in Chapter II.",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "osmosis",
   "lesson": "f3",
   "code": "I.3",
   "kind": "MECHANISM",
   "title": "Osmosis",
   "plain": "When a membrane lets water through but blocks dissolved stuff, water flows toward the side with more dissolved particles (less free water). It isn't pulled by salt; more free water simply hits and crosses from the dilute side.",
   "eq": "C_{\\text{out}} < C_{\\text{in}} \\;\\Rightarrow\\; \\text{water in (swell)}",
   "eqp": "C_out &lt; C_in → water in (swell); C_out &gt; C_in → water out (shrink)",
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
   "deep": "Equivalent statement: water moves down its own chemical-potential gradient, μ_w = μ_w° + RT ln x_w (water's mole fraction).",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "vanthoff",
   "lesson": "f3",
   "code": "I.3",
   "kind": "LAW",
   "title": "Osmotic Pressure",
   "plain": "The pressure you would have to apply on the salty side to stop the water rush. It depends only on how many dissolved particles there are and the temperature.",
   "eq": "\\Pi = i\\,c\\,R\\,T",
   "eqp": "Π = i·c·R·T",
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
   "deep": "From equal chemical potential of water on both sides: Π·V̄_w = −RT ln x_w ≈ RT·n_s/n_w, so Π ≈ cRT (uses ln(1 − x) ≈ −x for small x).",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "bvh",
   "lesson": "f3",
   "code": "I.3",
   "kind": "LAW",
   "title": "The Swell-or-Shrink Rule",
   "plain": "Particles trapped inside can't leave, so the cell gains or loses water until inside and outside match. Halve the outside concentration and the ideal cell doubles its volume.",
   "eq": "C_1 V_1 = C_2 V_2 \\;\\Rightarrow\\; V_2 = V_1 \\dfrac{C_1}{C_2}",
   "eqp": "C₁V₁ = C₂V₂ → V₂ = V₁ · C₁/C₂",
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
   "deep": "Equilibrium means C_in = C_out; with n trapped osmoles, C_in = n/V, so V = n/C_out.",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "lysis",
   "lesson": "f3",
   "code": "I.3",
   "kind": "NUMBER",
   "title": "Membrane Stretch Limit",
   "plain": "A bare lipid bilayer can stretch only about 3–5% in area before it tears. For a sphere that is only about 5–8% more volume: the Organism pops long before it reaches equilibrium.",
   "eq": "\\dfrac{V_{\\max}}{V_0} = (1+\\varepsilon)^{3/2}",
   "eqp": "V_max/V₀ = (1 + ε)^(3/2); ε = 0.04 → 1.061",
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
   "deep": "A ∝ V^(2/3) for a sphere, so V ∝ A^(3/2).",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "osmofix",
   "lesson": "f3",
   "code": "I.3",
   "kind": "MECHANISM",
   "title": "Three Fixes: Wall, Match, Bail",
   "plain": "Cells survive water rushes three ways: a stiff wall that holds the pressure (plants, bacteria), matching the outside salt (many sea creatures), or pumping water out nonstop (freshwater protists' contractile vacuoles). Pumping costs energy.",
   "eq": "Q_{\\text{in}} = k\\,A\\,\\Delta C,\\qquad n_{\\text{pumps}} = \\left\\lceil \\dfrac{Q_{\\text{in}}}{p} \\right\\rceil",
   "eqp": "Q_in = k·A·ΔC; pumps = ⌈Q_in / p⌉",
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
   "limits": "Initial inflow only: as the cell swells ΔC shrinks, so the Wet Lab steps it forward in time.",
   "stack": "Build the Suit IV (every pump is an engine that needs an energy supply)",
   "bonus": "<span class=\"bonus-tag\">BONUS:</span> A pumping vacuole in a pond protist can fill and empty every few seconds.",
   "deep": "Water flux J_w = L_p(ΔΠ − ΔP); a wall supplies ΔP so flux stops when ΔP = ΔΠ (turgor).",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "polarity",
   "lesson": "g1",
   "code": "II.1",
   "kind": "MECHANISM",
   "title": "Water’s Polarity",
   "plain": "A water molecule is bent (bond angle about 104.5°). Oxygen pulls the shared electrons harder than hydrogen, so the oxygen end is slightly negative and the hydrogen ends slightly positive. That lopsided charge lets water attract other polar molecules and ions.",
   "eq": "\\delta^{-}\\text{O}-\\text{H}^{\\delta+}",
   "eqp": "δ⁻ O–H δ⁺",
   "sym": [],
   "who": "Linus Pauling described the hydrogen bond in water",
   "when": "1930s",
   "limits": "Polarity is about partial charges, not full ions.",
   "stack": "Builds on Chapter I: the same polar water drives the hydrophobic effect.",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "hbonds",
   "lesson": "g1",
   "code": "II.1",
   "kind": "LAW",
   "title": "Hydrogen Bonds and Water’s Properties",
   "plain": "Each water molecule can form up to four hydrogen bonds with neighbours. This network gives water cohesion and surface tension, a high specific heat capacity (4.18 kJ/(kg·°C)), strong solvent power for salts and sugars, and a solid that is less dense than the liquid, so ice floats.",
   "eq": "c = 4.18\\ \\text{kJ kg}^{-1}\\,{}^\\circ\\text{C}^{-1}",
   "eqp": "c = 4.18 kJ kg⁻¹ °C⁻¹",
   "sym": [
    {
     "s": "c",
     "m": "specific heat capacity of water",
     "u": "kJ/(kg·°C)"
    }
   ],
   "who": "Latimer and Rodebush described hydrogen bonding",
   "when": "1920",
   "limits": "Hydrogen bonds are weak individually and break and reform constantly.",
   "stack": "Ice floating insulates ponds; high heat capacity buffers body temperature (Chapter XI).",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "ph",
   "lesson": "g1",
   "code": "II.1",
   "kind": "NUMBER",
   "title": "pH and the Log Scale",
   "plain": "pH = −log₁₀[H⁺]. Each step of 1 pH unit is a tenfold change in hydrogen-ion concentration. Below 7 is acidic, 7 is neutral, above 7 is alkaline.",
   "eq": "\\text{pH} = -\\log_{10}[\\text{H}^{+}]",
   "eqp": "pH = −log₁₀[H⁺]",
   "sym": [
    {
     "s": "[H⁺]",
     "m": "hydrogen-ion concentration",
     "u": "mol/L"
    }
   ],
   "who": "Søren Sørensen introduced the pH scale",
   "when": "1909, Carlsberg Laboratory",
   "limits": "Defined for dilute aqueous solutions near room temperature.",
   "stack": "Enzymes have a pH optimum (Shift II.3).",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "hist-water",
   "lesson": "g1",
   "code": "II.1",
   "kind": "HISTORY",
   "title": "HISTORY: Water Is a Compound",
   "plain": "Cavendish identified hydrogen as “inflammable air” (1766) and found that burning it produced water. Lavoisier repeated the work in 1783, concluded water is a compound of hydrogen and oxygen, and named hydrogen, “water-former”.",
   "eq": "",
   "eqp": "",
   "sym": [],
   "who": "Henry Cavendish; Antoine Lavoisier",
   "when": "1766–1783",
   "limits": "",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "dep-filler",
   "lesson": "g1",
   "code": "II.1",
   "kind": "DEPRECATED",
   "title": "DEPRECATED “Water is just filler”",
   "plain": "Water is not a passive background. Its polarity and hydrogen bonds set temperature stability, surfaces and solubility.",
   "eq": "",
   "eqp": "",
   "sym": [],
   "who": "",
   "when": "",
   "limits": "",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "macromol",
   "lesson": "g2",
   "code": "II.2",
   "kind": "STRUCTURE",
   "title": "The Four Macromolecules",
   "plain": "Carbohydrates (sugars, starch, cellulose) store energy and build structures. Lipids store energy densely and form membranes. Proteins fold into shapes that do jobs. Nucleic acids store and carry information as sequences.",
   "eq": "",
   "eqp": "",
   "sym": [],
   "who": "",
   "when": "",
   "limits": "Lipids are not true polymers, but they are built from smaller parts.",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "condhyd",
   "lesson": "g2",
   "code": "II.2",
   "kind": "MECHANISM",
   "title": "Condensation and Hydrolysis",
   "plain": "Condensation joins two monomers and releases a water molecule. Hydrolysis splits a bond by adding water. A polymer of n monomers is joined by n − 1 condensation reactions.",
   "eq": "n \\rightarrow n - 1\\ \\text{H}_{2}\\text{O}",
   "eqp": "n monomers → n − 1 water molecules released",
   "sym": [
    {
     "s": "n",
     "m": "number of monomers in the chain",
     "u": "no unit"
    }
   ],
   "who": "",
   "when": "",
   "limits": "",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "activation",
   "lesson": "g3",
   "code": "II.3",
   "kind": "MECHANISM",
   "title": "Enzymes Lower Activation Energy",
   "plain": "Every reaction must climb an energy hill, the activation energy, before it can proceed. An enzyme binds its substrate in the active site and offers a route over a lower hill, so more molecules react per second. The enzyme is not used up.",
   "eq": "E_a",
   "eqp": "Eₐ: activation energy",
   "sym": [
    {
     "s": "Eₐ",
     "m": "activation energy",
     "u": "kJ/mol"
    }
   ],
   "who": "",
   "when": "",
   "limits": "Enzymes speed up reactions that are possible; they do not change the products.",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "lockkey",
   "lesson": "g3",
   "code": "II.3",
   "kind": "STRUCTURE",
   "title": "Lock, Key and Induced Fit",
   "plain": "Fischer’s lock-and-key model (1894): the active site fits one substrate. Induced fit (Koshland, 1958): the enzyme flexes slightly around its substrate as it binds.",
   "eq": "",
   "eqp": "",
   "sym": [],
   "who": "Emil Fischer; Daniel Koshland",
   "when": "1894; 1958",
   "limits": "",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "denature",
   "lesson": "g3",
   "code": "II.3",
   "kind": "LAW",
   "title": "Temperature, pH and Denaturation",
   "plain": "Rate rises with temperature as molecules collide more often, up to an optimum. Beyond it, heat shakes the fold apart: denaturation. A pH away from the optimum changes charges that hold the shape. Denaturation is usually irreversible.",
   "eq": "Q_{10} \\approx 2",
   "eqp": "Q₁₀ ≈ 2 below the optimum",
   "sym": [],
   "who": "",
   "when": "",
   "limits": "Optimum values differ between enzymes.",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "hist-buchner",
   "lesson": "g3",
   "code": "II.3",
   "kind": "HISTORY",
   "title": "HISTORY: Buchner and Sumner",
   "plain": "Buchner (1897) showed cell-free yeast juice still ferments sugar. Sumner (1926) crystallised urease and showed it was a protein.",
   "eq": "",
   "eqp": "",
   "sym": [],
   "who": "Eduard Buchner; James Sumner",
   "when": "1897; 1926",
   "limits": "",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "dep-alive",
   "lesson": "g3",
   "code": "II.3",
   "kind": "DEPRECATED",
   "title": "DEPRECATED “Enzymes are alive”",
   "plain": "Enzymes are molecules, not living things. Cell-free extracts still catalyse reactions.",
   "eq": "",
   "eqp": "",
   "sym": [],
   "who": "",
   "when": "",
   "limits": "",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "selective",
   "lesson": "g4",
   "code": "II.4",
   "kind": "LAW",
   "title": "Selective Permeability",
   "plain": "The membrane lets some substances cross and not others. Small nonpolar molecules and gases cross the bilayer; ions and large polar molecules need proteins.",
   "eq": "",
   "eqp": "",
   "sym": [],
   "who": "",
   "when": "",
   "limits": "",
   "stack": "Builds on the Chapter I bilayer.",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "facilitated",
   "lesson": "g4",
   "code": "II.4",
   "kind": "MECHANISM",
   "title": "Facilitated Diffusion",
   "plain": "Channels and carriers let ions and sugars cross down their concentration gradient without energy from the cell. Carriers are specific and can saturate.",
   "eq": "",
   "eqp": "",
   "sym": [],
   "who": "",
   "when": "",
   "limits": "",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "active",
   "lesson": "g4",
   "code": "II.4",
   "kind": "MECHANISM",
   "title": "Active Transport",
   "plain": "Pumps move substances against their gradient using ATP. If ATP runs out, the pump stops and the cargo drifts back down its gradient.",
   "eq": "\\text{ATP} \\rightarrow \\text{ADP} + \\text{P}_{i}",
   "eqp": "ATP → ADP + Pᵢ",
   "sym": [],
   "who": "",
   "when": "",
   "limits": "",
   "stack": "The ATP bill is paid in Chapter III.",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "hist-mosaic",
   "lesson": "g4",
   "code": "II.4",
   "kind": "HISTORY",
   "title": "HISTORY: Fluid Mosaic",
   "plain": "Davson and Danielli (1935) proposed a protein sandwich. Singer and Nicolson (1972) proposed the fluid mosaic model: proteins floating in and through a fluid bilayer. Agre (1992) found aquaporins.",
   "eq": "",
   "eqp": "",
   "sym": [],
   "who": "Davson, Danielli, Singer, Nicolson, Agre",
   "when": "1935–1992",
   "limits": "",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "resp-combustion",
   "lesson": "h1",
   "code": "III.1",
   "kind": "MECHANISM",
   "title": "Respiration Is Slow Combustion",
   "plain": "Cellular respiration oxidises food with oxygen to carbon dioxide and water, releasing the same total energy per gram of CO₂ as burning — but slowly enough for cells to capture it.",
   "eq": "\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\,\\text{O}_2 \\rightarrow 6\\,\\text{CO}_2 + 6\\,\\text{H}_2\\text{O} + \\text{usable energy}",
   "eqp": "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + usable energy",
   "sym": [],
   "who": "",
   "when": "",
   "limits": "Compare heat per unit CO₂, not raw totals.",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "stepwise-ox",
   "lesson": "h1",
   "code": "III.1",
   "kind": "MECHANISM",
   "title": "Stepwise Oxidation",
   "plain": "Burning dumps all the energy as a brief flare of heat. Cells strip electrons off food in many small enzyme-guided steps so carriers can catch the energy instead of losing it all to heat.",
   "eq": "",
   "eqp": "",
   "sym": [],
   "who": "",
   "when": "",
   "limits": "",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "hist-lavoisier",
   "lesson": "h1",
   "code": "III.1",
   "kind": "HISTORY",
   "title": "HISTORY: Lavoisier and Laplace",
   "plain": "In winter 1782–83 Lavoisier and Laplace put a live guinea pig in an ice calorimeter, measured its meltwater and CO₂, and matched both to burning carbon: respiration is slow combustion.",
   "eq": "",
   "eqp": "",
   "sym": [],
   "who": "Lavoisier, Laplace, Priestley",
   "when": "1770s–1783",
   "limits": "",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "atp-coin",
   "lesson": "h2",
   "code": "III.2",
   "kind": "MECHANISM",
   "title": "ATP, the Energy Coin",
   "plain": "ATP (adenosine triphosphate) is the cell’s rechargeable energy carrier. Splitting off its outer phosphate releases usable chemical energy; respiration recharges ADP + Pᵢ back to ATP.",
   "eq": "\\text{ATP} + \\text{H}_2\\text{O} \\rightleftharpoons \\text{ADP} + \\text{P}_i + \\text{usable energy}",
   "eqp": "ATP + H₂O ⇌ ADP + Pᵢ + usable energy",
   "sym": [],
   "who": "Lohmann, Fiske & SubbaRow (1929); Lipmann (1941)",
   "when": "1929–1941",
   "limits": "ATP is a short-term carrier, not bulk storage.",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "coupled-rxn",
   "lesson": "h2",
   "code": "III.2",
   "kind": "MECHANISM",
   "title": "Coupled Reactions",
   "plain": "Cells pay for an uphill job (pumping, building, movement) by physically coupling it to a downhill reaction — usually ATP hydrolysis — through an enzyme or pump. Heat alone cannot drive it.",
   "eq": "",
   "eqp": "",
   "sym": [],
   "who": "",
   "when": "",
   "limits": "",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "etc-chain",
   "lesson": "h3",
   "code": "III.3",
   "kind": "MECHANISM",
   "title": "Electron Transport Chain",
   "plain": "Carriers in the inner mitochondrial membrane pass high-energy electrons from food down to oxygen, using the drop at each step to pump protons (H⁺) into the intermembrane space.",
   "eq": "",
   "eqp": "",
   "sym": [],
   "who": "",
   "when": "",
   "limits": "Without oxygen as the final electron acceptor, the chain backs up and pumping stops.",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "proton-grad",
   "lesson": "h3",
   "code": "III.3",
   "kind": "MECHANISM",
   "title": "Proton Gradient",
   "plain": "Pumping H⁺ across a tight inner membrane stores energy as both a concentration difference (ΔpH) and an electrical voltage across the membrane — the proton-motive force.",
   "eq": "",
   "eqp": "",
   "sym": [],
   "who": "",
   "when": "",
   "limits": "A leaky membrane lets protons slip back without doing work, dumping the energy as heat.",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "atp-synthase",
   "lesson": "h3",
   "code": "III.3",
   "kind": "MECHANISM",
   "title": "ATP Synthase and Chemiosmosis",
   "plain": "Protons flow back down their gradient through ATP synthase, a rotary molecular turbine that mechanically presses ADP and Pᵢ together to make ATP.",
   "eq": "",
   "eqp": "",
   "sym": [],
   "who": "Peter Mitchell (1961); Paul Boyer & John Walker (1997)",
   "when": "1961–1997",
   "limits": "",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "hist-mitchell",
   "lesson": "h3",
   "code": "III.3",
   "kind": "HISTORY",
   "title": "HISTORY: Mitchell",
   "plain": "Peter Mitchell proposed chemiosmosis in 1961 against heavy opposition, left Edinburgh in 1963, and tested his proton-dam idea in a private lab at Glynn House in Cornwall with Jennifer Moyle. Nobel Prize 1978.",
   "eq": "",
   "eqp": "",
   "sym": [],
   "who": "Peter Mitchell & Jennifer Moyle",
   "when": "1961–1978",
   "limits": "",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "dep-store-heat",
   "lesson": "h3",
   "code": "III.3",
   "kind": "DEPRECATED",
   "title": "DEPRECATED: \"Store energy as heat\"",
   "plain": "Retired idea: warming a cell does not power pumps or building. Heat spreads everywhere and cannot be aimed at one bond; cells store usable energy in chemical bonds and membrane gradients.",
   "eq": "",
   "eqp": "",
   "sym": [],
   "who": "",
   "when": "",
   "limits": "",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
   "id": "fermentation",
   "lesson": "h4",
   "code": "III.4",
   "kind": "MECHANISM",
   "title": "Fermentation and Anaerobic Respiration",
   "plain": "Without oxygen, cells recycle electron carriers by passing electrons to pyruvate, making lactate (animals) or ethanol + CO₂ (yeast). Only glycolysis runs: ~2 ATP per glucose instead of ~30.",
   "eq": "\\text{glucose} \\rightarrow 2\\,\\text{lactate} + 2\\,\\text{ATP} \\quad(\\text{or } 2\\,\\text{ethanol} + 2\\,\\text{CO}_2 + 2\\,\\text{ATP})",
   "eqp": "glucose → 2 lactate + 2 ATP (or 2 ethanol + 2 CO₂ + 2 ATP)",
   "sym": [],
   "who": "Louis Pasteur (1850s–60s); Eduard Buchner (1897); Fletcher & Hopkins (1907)",
   "when": "1850s–1907",
   "limits": "Fast backup power, ~15× less ATP per glucose than aerobic respiration.",
   "stack": "",
   "bonus": "",
   "deep": "",
   "badge": "SCALAR",
   "vec": 0
  },
  {
    "id": "plant-mass",
    "lesson": "i1",
    "code": "IV.1",
    "kind": "CONCEPT",
    "title": "Where Plant Mass Comes From",
    "plain": "Most of a plant’s dry mass is carbon fixed from atmospheric CO₂ using light energy — not eaten from soil.",
    "eq": "6\\,\\text{CO}_2 + 6\\,\\text{H}_2\\text{O} \\xrightarrow{\\text{light}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\,\\text{O}_2",
    "eqp": "6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂ (light)",
    "sym": [
      {
        "s": "CO₂",
        "m": "carbon source from air",
        "u": "gas"
      },
      {
        "s": "H₂O",
        "m": "electron & hydrogen source",
        "u": "liquid"
      }
    ],
    "who": "Van Helmont (1648), Sachs (1860s)",
    "when": "1648–1860s",
    "limits": "Soil supplies water and mineral ions (a tiny fraction of dry mass), not bulk organic carbon.",
    "stack": "Chapter IV · Catching Light",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Roughly 45% of dry wood mass is carbon pulled from the air.",
    "deep": "Net dry-mass gain equals gross carbon fixed minus respiratory CO₂ lost.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "leaf-structure",
    "lesson": "i1",
    "code": "IV.1",
    "kind": "CONCEPT",
    "title": "Leaf Structure",
    "plain": "A leaf is an optical and gas-exchange sandwich: waxy cuticle, upper epidermis, chloroplast-packed palisade mesophyll near the lit top, airy spongy mesophyll, and lower stomata.",
    "eq": "\\text{Palisade} > \\text{Spongy} \\gg \\text{Epidermis (chloroplasts)}",
    "eqp": "Palisade mesophyll holds the highest chloroplast density near the lit upper face",
    "sym": [
      {
        "s": "Palisade",
        "m": "tall upper cells packed with chloroplasts",
        "u": "layer"
      },
      {
        "s": "Stomata",
        "m": "adjustable pores flanked by guard cells",
        "u": "pores"
      }
    ],
    "who": "Plant anatomy tradition",
    "when": "19th c.",
    "limits": "A thick freehand section blurs the layers; a thin wet mount shows air spaces clearly.",
    "stack": "Chapter IV · Leaf Section Microscope",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Sun leaves often grow two palisade layers; shade leaves stay thinner.",
    "deep": "Internal air spaces give CO₂ a huge moist surface area to dissolve into mesophyll cells.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "hist-van-helmont",
    "lesson": "i1",
    "code": "IV.1",
    "kind": "HISTORY",
    "title": "Van Helmont’s Willow (1648)",
    "plain": "Five years of careful weighing proved a willow gained ~164 lb while the dry soil lost ~2 oz — disproving soil-eating, though air’s CO₂ was still unknown.",
    "eq": "\\Delta m_{\\text{tree}} \\approx 164\\ \\text{lb},\\quad \\Delta m_{\\text{soil}} \\approx -2\\ \\text{oz}",
    "eqp": "Tree +164 lb vs soil −2 oz over 5 years",
    "sym": [
      {
        "s": "Δm",
        "m": "mass change",
        "u": "lb / oz"
      }
    ],
    "who": "Jan Baptist van Helmont",
    "when": "1648 (published)",
    "limits": "Soil loss was ~0.08% of tree gain; water + CO₂ explained the rest.",
    "stack": "Specimen Drawer · IV.1",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Sachs (1860s) later stained chloroplasts with iodine to show starch forms right inside lit chloroplasts.",
    "deep": "Good measurement can rule out a wrong hypothesis even before the true mechanism is discovered.",
    "badge": "HISTORY",
    "vec": 0
  },
  {
    "id": "dep-eat-soil",
    "lesson": "i1",
    "code": "IV.1",
    "kind": "DEPRECATED",
    "title": "DEPRECATED: “Plants eat soil”",
    "plain": "Pip’s assumption fails van Helmont’s balance: soil provides mineral ions and anchors water, while atmospheric CO₂ supplies the carbon skeleton of the plant.",
    "eq": "\\text{Dry mass} \\neq \\text{soil eaten}",
    "eqp": "Soil supplies minerals, not bulk dry mass",
    "sym": [
      {
        "s": "CO₂",
        "m": "primary carbon source",
        "u": "air"
      }
    ],
    "who": "Refuted by van Helmont (1648)",
    "when": "1648",
    "limits": "Hydroponic crops grow full-sized with zero soil when given water, mineral ions, light, and air.",
    "stack": "Chapter IV · IV.1",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Mineral ions like nitrate and magnesium are still essential for proteins and chlorophyll.",
    "deep": "Replaced by carbon fixation from atmospheric CO₂.",
    "badge": "DEPRECATED",
    "vec": 0
  },
  {
    "id": "pigments-rf",
    "lesson": "i2",
    "code": "IV.2",
    "kind": "CONCEPT",
    "title": "Chlorophyll and Pigments",
    "plain": "Leaves contain multiple pigments (chlorophyll a, chlorophyll b, carotenoids, xanthophylls) separable by chromatography and identified by retention factor Rf.",
    "eq": "R_f = \\dfrac{d_{\\text{pigment}}}{d_{\\text{solvent}}}",
    "eqp": "Rf = pigment travel / solvent front travel",
    "sym": [
      {
        "s": "Rf",
        "m": "retention factor (0 to 1)",
        "u": "no unit"
      },
      {
        "s": "d",
        "m": "distance from origin line",
        "u": "mm"
      }
    ],
    "who": "Mikhail Tsvet (1903)",
    "when": "1903",
    "limits": "Origin line must stay above the solvent level or the spot washes directly into the jar.",
    "stack": "Chapter IV · Chromatography",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Carotenoids absorb blue-green wavelengths chlorophyll misses and protect against excess light.",
    "deep": "More non-polar pigments travel further in non-polar organic solvents (higher Rf).",
    "badge": "SCALAR",
    "vec": 0
  },
  {
    "id": "action-spectrum",
    "lesson": "i2",
    "code": "IV.2",
    "kind": "CONCEPT",
    "title": "Absorption and Action Spectra",
    "plain": "Chlorophyll absorbs strongly in blue (~430–450 nm) and red (~650–680 nm) and reflects green (~520–560 nm); the photosynthetic rate (action spectrum) tracks those peaks.",
    "eq": "\\text{Rate}(\\lambda) \\propto \\text{Absorption}(\\lambda)",
    "eqp": "Photosynthesis peaks in red and blue light, dips in green",
    "sym": [
      {
        "s": "λ",
        "m": "wavelength of light",
        "u": "nm"
      }
    ],
    "who": "Theodor Engelmann (1882)",
    "when": "1882",
    "limits": "Accessory pigments broaden the action spectrum slightly beyond pure chlorophyll a.",
    "stack": "Chapter IV · IV.2",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Engelmann used oxygen-seeking bacteria on Spirogyra as living microscopic oxygen meters.",
    "deep": "Green leaves look green mainly because green wavelengths are reflected or transmitted rather than absorbed.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "photolysis",
    "lesson": "i2",
    "code": "IV.2",
    "kind": "CONCEPT",
    "title": "Light-Dependent Reactions & Photolysis",
    "plain": "In thylakoid membranes, light excites chlorophyll electrons, splits water (photolysis) to release O₂, and charges ATP and NADPH for sugar building.",
    "eq": "2\\,\\text{H}_2\\text{O} \\xrightarrow{\\text{light}} \\text{O}_2 + 4\\,\\text{H}^+ + 4\\,e^-",
    "eqp": "2 H₂O → O₂ + 4 H⁺ + 4 e⁻ (photolysis)",
    "sym": [
      {
        "s": "O₂",
        "m": "oxygen gas released",
        "u": "from water"
      }
    ],
    "who": "Hill (1937), Ruben & Kamen (1941)",
    "when": "1937–1941",
    "limits": "Requires light; stops immediately in darkness while respiration continues.",
    "stack": "Chapter IV · IV.2",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Thylakoid membranes also build a proton gradient to spin ATP synthase — the same turbine as Chapter III.",
    "deep": "Isotopic ¹⁸O labelling proved O₂ originates exclusively from H₂O.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "hist-ingenhousz",
    "lesson": "i2",
    "code": "IV.2",
    "kind": "HISTORY",
    "title": "Ingenhousz & Sunlight (1779)",
    "plain": "Jan Ingenhousz showed that only green plant parts release oxygen bubbles, and only in sunlight; in darkness plants consume oxygen just like animals.",
    "eq": "\\text{Light} \\Rightarrow \\text{O}_2\\uparrow,\\quad \\text{Dark} \\Rightarrow \\text{CO}_2\\uparrow",
    "eqp": "Green tissue + light → O₂; dark → respiration only",
    "sym": [
      {
        "s": "O₂",
        "m": "oxygen bubbles",
        "u": "gas"
      }
    ],
    "who": "Jan Ingenhousz",
    "when": "1779",
    "limits": "Explained why Priestley’s mint-in-a-jar only worked by a sunlit window.",
    "stack": "Specimen Drawer · IV.2",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Ingenhousz ran over 500 experiments in a single summer in England.",
    "deep": "Net gas exchange flips from O₂ release in bright light to O₂ uptake in darkness.",
    "badge": "HISTORY",
    "vec": 0
  },
  {
    "id": "dep-o2-from-co2",
    "lesson": "i2",
    "code": "IV.2",
    "kind": "DEPRECATED",
    "title": "DEPRECATED: “Oxygen comes from CO₂”",
    "plain": "Ruben and Kamen (1941) fed plants H₂¹⁸O vs C¹⁸O₂: heavy ¹⁸O₂ appeared ONLY when water was labelled, proving O₂ comes from splitting water.",
    "eq": "\\text{H}_2\\text{}^{18}\\text{O} \\to \\text{}^{18}\\text{O}_2",
    "eqp": "H₂¹⁸O → ¹⁸O₂; C¹⁸O₂ → sugar/water, not O₂",
    "sym": [
      {
        "s": "¹⁸O",
        "m": "heavy oxygen isotope tracer",
        "u": "isotope"
      }
    ],
    "who": "Ruben & Kamen (1941)",
    "when": "1941",
    "limits": "Oxygen atoms from CO₂ end up in carbohydrate and newly formed water.",
    "stack": "Chapter IV · IV.2",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Robert Hill (1937) also got isolated chloroplasts to make O₂ with zero CO₂ present.",
    "deep": "Replaced by photolysis of water in the light-dependent reactions.",
    "badge": "DEPRECATED",
    "vec": 0
  },
  {
    "id": "carbon-fixation",
    "lesson": "i3",
    "code": "IV.3",
    "kind": "CONCEPT",
    "title": "Carbon Fixation & Starch Storage",
    "plain": "In the chloroplast stroma, the Calvin cycle uses ATP and NADPH from the light reactions to fix CO₂ into triose sugars, stored as iodine-stainable starch.",
    "eq": "\\text{CO}_2 + \\text{ATP} + \\text{NADPH} \\to \\text{sugar} \\to \\text{starch}",
    "eqp": "CO₂ + ATP + NADPH → sugar → starch (blue-black with iodine)",
    "sym": [
      {
        "s": "Starch",
        "m": "insoluble storage polymer",
        "u": "blue-black in I₂"
      }
    ],
    "who": "Calvin & Benson (1940s–50s)",
    "when": "1940s–1950s",
    "limits": "Destarching in darkness (24–48 h) and boiling ethanol chlorophyll removal are required for a clean leaf starch test.",
    "stack": "Chapter IV · IV.3",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Called ‘light-independent’ because light isn’t directly absorbed, though it still stalls in the dark once ATP/NADPH run out.",
    "deep": "RuBisCO fixes CO₂ onto a 5-carbon RuBP acceptor to start the cycle.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "limiting-factors",
    "lesson": "i3",
    "code": "IV.3",
    "kind": "CONCEPT",
    "title": "Limiting Factors",
    "plain": "Photosynthetic rate is capped by whichever single requirement — light intensity, CO₂ concentration, or temperature — is in shortest supply.",
    "eq": "\\text{Rate} = \\min(f_{\\text{light}},\\, f_{\\text{CO}_2},\\, f_T)",
    "eqp": "Rate plateaus when another factor becomes limiting",
    "sym": [
      {
        "s": "f",
        "m": "factor-limited rate",
        "u": "O₂/min"
      }
    ],
    "who": "Frederick Blackman (1905)",
    "when": "1905",
    "limits": "Extreme heat (>40–45 °C) denatures photosynthetic enzymes and crashes rate rather than plateauing.",
    "stack": "Chapter IV · IV.3",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Commercial greenhouses pump in extra CO₂ on sunny days because CO₂ becomes the bottleneck.",
    "deep": "Increasing a non-limiting factor produces a flat plateau until the bottleneck is raised.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "cohesion-tension",
    "lesson": "i4",
    "code": "IV.4",
    "kind": "CONCEPT",
    "title": "Transpiration & Cohesion–Tension",
    "plain": "Evaporation from leaf air spaces pulls a continuous hydrogen-bonded water column up dead xylem tubes under negative pressure — plumbing with zero mechanical pump.",
    "eq": "Q = \\dfrac{\\pi r^2 \\Delta x}{\\Delta t}",
    "eqp": "Water uptake rate Q = π r² Δx / Δt (potometer)",
    "sym": [
      {
        "s": "Q",
        "m": "volume uptake rate",
        "u": "mm³/min"
      },
      {
        "s": "Δx",
        "m": "bubble travel distance",
        "u": "mm"
      },
      {
        "s": "r",
        "m": "capillary inner radius",
        "u": "mm"
      }
    ],
    "who": "Henry Dixon & John Joly (1894–95)",
    "when": "1894–1895",
    "limits": "An air leak in the tubing breaks the continuous water column (cavitation) and stalls the potometer.",
    "stack": "Chapter IV · IV.4",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Transpiration is powered by the sun’s heat evaporating water — zero ATP spent by xylem.",
    "deep": "Cohesion (water–water H-bonds) and adhesion (water–xylem wall) sustain tens of metres of tension.",
    "badge": "SCALAR",
    "vec": 0
  },
  {
    "id": "stomata-tradeoff",
    "lesson": "i4",
    "code": "IV.4",
    "kind": "CONCEPT",
    "title": "Stomata & the Water Trade-off",
    "plain": "Open stomata let CO₂ diffuse in for photosynthesis but inevitably lose water vapour; guard cells open and close the pores to balance carbon gain against wilting.",
    "eq": "\\rho_{\\text{stomata}} = \\dfrac{N}{A}",
    "eqp": "Stomatal density = count / field area (mm⁻²)",
    "sym": [
      {
        "s": "N",
        "m": "stomata counted",
        "u": "pores"
      },
      {
        "s": "A",
        "m": "microscope field area",
        "u": "mm²"
      }
    ],
    "who": "Plant physiology",
    "when": "19th–20th c.",
    "limits": "Many land leaves place far more stomata on the shaded lower epidermis to cut water loss.",
    "stack": "Chapter IV · IV.4",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Wind and low humidity steepen the vapour gradient and speed up transpiration; a humid bag slows it.",
    "deep": "Dry-habitat (savanna/xerophyte) leaves combine thick cuticles, sunken lower stomata, and regulated closure.",
    "badge": "SCALAR",
    "vec": 0
  },
  {
    "id": "dna-carrier",
    "lesson": "j1",
    "code": "V.1",
    "kind": "CONCEPT",
    "title": "DNA Carries the Recipe",
    "plain": "DNA — not protein — is the hereditary molecule passed from parent cell to daughter cell, proven by transformation and bacteriophage labelling.",
    "eq": "\\text{DNase} \\Rightarrow \\text{no transformation};\\quad \\text{}^{32}\\text{P (DNA)} \\to \\text{inside cell}",
    "eqp": "Destroying DNA halts transformation; ³²P DNA enters host",
    "sym": [
      {
        "s": "³²P",
        "m": "radioactive phosphorus in DNA",
        "u": "label"
      },
      {
        "s": "³⁵S",
        "m": "radioactive sulfur in protein",
        "u": "label"
      }
    ],
    "who": "Griffith (1928), Avery (1944), Hershey–Chase (1952)",
    "when": "1928–1952",
    "limits": "Some viruses use RNA genomes, but all cellular life stores its hereditary recipe in DNA.",
    "stack": "Chapter V · V.1",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Cold ethanol precipitates DNA out of salt-detergent extract as visible white strands.",
    "deep": "Detergent lyses lipid membranes; salt shields negative phosphate backbones so strands clump in cold ethanol.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "hist-hershey-chase",
    "lesson": "j1",
    "code": "V.1",
    "kind": "HISTORY",
    "title": "Hershey & Chase (1952)",
    "plain": "Using ³⁵S-labelled phage protein and ³²P-labelled phage DNA plus a kitchen blender, they proved phage DNA enters bacteria to build new phages.",
    "eq": "\\text{}^{35}\\text{S (protein)} \\to \\text{outside},\\quad \\text{}^{32}\\text{P (DNA)} \\to \\text{pellet}",
    "eqp": "³⁵S stays in supernatant; ³²P enters bacterial pellet",
    "sym": [
      {
        "s": "Pellet",
        "m": "infected bacteria",
        "u": "centrifuge"
      }
    ],
    "who": "Alfred Hershey & Martha Chase",
    "when": "1952",
    "limits": "Confirmed Avery, MacLeod and McCarty’s 1944 biochemical proof.",
    "stack": "Specimen Drawer · V.1",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> They literally used a Waring kitchen blender to shear phage coats off bacteria.",
    "deep": "Independent biochemical (Avery) and physical-tracer (Hershey–Chase) evidence together settled the carrier question.",
    "badge": "HISTORY",
    "vec": 0
  },
  {
    "id": "dep-protein-heredity",
    "lesson": "j1",
    "code": "V.1",
    "kind": "DEPRECATED",
    "title": "DEPRECATED: “Proteins carry heredity”",
    "plain": "Pip’s bet failed because destroying proteins with protease left transformation intact, and ³⁵S-labelled phage coats stayed outside the cell.",
    "eq": "\\text{Protease} \\not\\Rightarrow \\text{loss of heredity}",
    "eqp": "Proteins execute jobs; DNA carries the hereditary recipe",
    "sym": [
      {
        "s": "Protease",
        "m": "protein-digesting enzyme",
        "u": "enzyme"
      }
    ],
    "who": "Refuted 1944–1952",
    "when": "1944–1952",
    "limits": "Proteins are the cell’s enzymes and machines, built FROM the DNA recipe.",
    "stack": "Chapter V · V.1",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> DNA’s 4-letter alphabet seemed ‘too simple’ until sequence order was appreciated.",
    "deep": "Replaced by DNA as hereditary material.",
    "badge": "DEPRECATED",
    "vec": 0
  },
  {
    "id": "double-helix",
    "lesson": "j2",
    "code": "V.2",
    "kind": "CONCEPT",
    "title": "Double Helix & Base Pairing",
    "plain": "DNA is two antiparallel sugar-phosphate strands twisted into a double helix, joined by complementary hydrogen-bonded base pairs: A with T, G with C.",
    "eq": "\\%A = \\%T,\\quad \\%G = \\%C,\\quad \\%A + \\%T + \\%G + \\%C = 100\\%",
    "eqp": "%A = %T and %G = %C (Chargaff’s rules)",
    "sym": [
      {
        "s": "A–T",
        "m": "2 hydrogen bonds",
        "u": "pair"
      },
      {
        "s": "G–C",
        "m": "3 hydrogen bonds",
        "u": "pair"
      }
    ],
    "who": "Chargaff (1949), Franklin (1952), Watson & Crick (1953)",
    "when": "1949–1953",
    "limits": "Base pairing applies strictly to double-stranded DNA; single-stranded RNA replaces T with U.",
    "stack": "Chapter V · V.2",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Knowing just one base percentage in dsDNA determines all four percentages.",
    "deep": "Purine (A, G) pairs with pyrimidine (T, C) to keep the helix diameter constant (~2 nm).",
    "badge": "SCALAR",
    "vec": 0
  },
  {
    "id": "semi-cons",
    "lesson": "j2",
    "code": "V.2",
    "kind": "CONCEPT",
    "title": "Semi-Conservative Replication",
    "plain": "Each DNA helix unzips and each old strand templates a new complementary partner, so every daughter helix keeps one old strand and one new strand.",
    "eq": "\\text{Gen 1: } 100\\%\\text{ hybrid},\\quad \\text{Gen 2: } 50\\%\\text{ hybrid} + 50\\%\\text{ light}",
    "eqp": "After 15N→14N switch: Gen 1 = 100% hybrid; Gen 2 = 50% hybrid, 50% light",
    "sym": [
      {
        "s": "Gen n",
        "m": "generations after switch",
        "u": "count"
      }
    ],
    "who": "Matthew Meselson & Franklin Stahl",
    "when": "1958",
    "limits": "Ruled out conservative (Gen 1 would have heavy + light) and dispersive (Gen 2 would stay 1 band).",
    "stack": "Chapter V · V.2",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> At generation n ≥ 1, fraction hybrid = 2 / 2ⁿ = 1 / 2ⁿ⁻¹.",
    "deep": "CsCl equilibrium density-gradient centrifugation resolved ¹⁵N/¹⁵N, ¹⁵N/¹⁴N, and ¹⁴N/¹⁴N DNA bands.",
    "badge": "SCALAR",
    "vec": 0
  },
  {
    "id": "hist-photo51",
    "lesson": "j2",
    "code": "V.2",
    "kind": "HISTORY",
    "title": "Franklin & Photo 51 (1952)",
    "plain": "Rosalind Franklin and Raymond Gosling’s X-ray diffraction Photo 51 showed a clear X-cross proving DNA is helical with phosphates facing outward.",
    "eq": "P = 3.4\\ \\text{nm/turn},\\quad 10\\ \\text{bp/turn}",
    "eqp": "Helix pitch 3.4 nm (~10 base pairs per turn)",
    "sym": [
      {
        "s": "P",
        "m": "helical pitch",
        "u": "nm"
      }
    ],
    "who": "Rosalind Franklin & Raymond Gosling",
    "when": "1952",
    "limits": "Photo 51 was shown to Watson without Franklin’s knowledge; she died in 1958 before the 1962 Nobel.",
    "stack": "Specimen Drawer · V.2",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> A laser shone at a helical spring projects the exact same X-shaped diffraction cross.",
    "deep": "X-angle gives helical tilt; layer-line spacing gives repeat pitch.",
    "badge": "HISTORY",
    "vec": 0
  },
  {
    "id": "transcription",
    "lesson": "j3",
    "code": "V.3",
    "kind": "CONCEPT",
    "title": "Transcription (DNA → mRNA)",
    "plain": "RNA polymerase reads one DNA template strand and builds a complementary single-stranded messenger RNA copy, substituting uracil (U) for thymine (T).",
    "eq": "\\text{DNA: } 3'\\text{-TAC-5'} \\longrightarrow \\text{mRNA: } 5'\\text{-AUG-3'}",
    "eqp": "DNA template A→U, T→A, C→G, G→C in mRNA",
    "sym": [
      {
        "s": "mRNA",
        "m": "messenger RNA transcript",
        "u": "strand"
      }
    ],
    "who": "Central Dogma (Crick, 1958)",
    "when": "1958–1961",
    "limits": "DNA stays protected as the master archive; many mRNA copies can be transcribed from one gene.",
    "stack": "Chapter V · V.3",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Eukaryotes also splice out non-coding introns before mRNA reaches ribosomes.",
    "deep": "Template strand is read 3′→5′ so mRNA grows 5′→3′.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "translation-codon",
    "lesson": "j3",
    "code": "V.3",
    "kind": "CONCEPT",
    "title": "Translation & the Triplet Codon",
    "plain": "Ribosomes read mRNA in 3-base codons; tRNA anticodons deliver matching amino acids. Four bases in threes give 4³ = 64 codons — enough for 20 amino acids plus spares and stops.",
    "eq": "4^1 = 4 < 20,\\quad 4^2 = 16 < 20,\\quad 4^3 = 64 \\ge 20",
    "eqp": "Triplet code gives 4³ = 64 codons for 20 amino acids (degenerate/synonymous)",
    "sym": [
      {
        "s": "64",
        "m": "triplet codons (61 sense + 3 stop)",
        "u": "codons"
      }
    ],
    "who": "Beadle & Tatum (1941), Nirenberg & Matthaei (1961)",
    "when": "1941–1961",
    "limits": "AUG starts translation (Met); UAA, UAG, UGA signal stop.",
    "stack": "Chapter V · V.3",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Redundancy (synonyms like UUU/UUC = Phe) buffers the cell against many third-base typos.",
    "deep": "The genetic code is nearly universal across all life on Earth.",
    "badge": "SCALAR",
    "vec": 0
  },
  {
    "id": "reading-frame",
    "lesson": "j3",
    "code": "V.3",
    "kind": "CONCEPT",
    "title": "Reading Frame",
    "plain": "Codons are read sequentially without spaces from a fixed start (AUG). Inserting or deleting 1 or 2 bases shifts the entire downstream reading frame.",
    "eq": "\\Delta n \\not\\equiv 0 \\pmod{3} \\Rightarrow \\text{frameshift}",
    "eqp": "Insert/delete 1 or 2 bases → frameshift; 3 bases → frame restored",
    "sym": [
      {
        "s": "Δn",
        "m": "bases inserted or deleted",
        "u": "bases"
      }
    ],
    "who": "Crick, Brenner et al. (1961)",
    "when": "1961",
    "limits": "An early frameshift typically scrambles every downstream amino acid and hits a premature stop.",
    "stack": "Chapter V · V.3",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Crick and Brenner proved the code is a triplet by showing +3 or −3 indels restored phage function.",
    "deep": "Non-overlapping, comma-free reading makes start-site alignment critical.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "gene-regulation",
    "lesson": "j4",
    "code": "V.4",
    "kind": "CONCEPT",
    "title": "Gene Regulation & Operons",
    "plain": "Every cell carries the same DNA recipe, yet switches genes ON or OFF to save energy and specialise. In bacteria, the lac operon turns ON only when lactose is present and glucose is low.",
    "eq": "\\text{Lac ON} \\iff \\text{Lactose present} \\land \\text{Glucose low}",
    "eqp": "lac operon: lactose removes repressor; low glucose boosts activation",
    "sym": [
      {
        "s": "Repressor",
        "m": "protein blocking RNA polymerase",
        "u": "switch"
      }
    ],
    "who": "François Jacob & Jacques Monod (1961)",
    "when": "1961",
    "limits": "A broken repressor leaves the operon permanently ON (constitutive), wasting ATP even without lactose.",
    "stack": "Chapter V · V.4",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Eukaryotes layer enhancers, transcription factors, and chromatin packing to differentiate tissues.",
    "deep": "Differentiation changes which genes are expressed, not the underlying DNA sequence.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "mutation-types",
    "lesson": "j4",
    "code": "V.4",
    "kind": "CONCEPT",
    "title": "Mutation Types",
    "plain": "Sequence typos include silent substitutions (same amino acid), missense (different amino acid), nonsense (early stop), and frameshift indels; mutations can be neutral, harmful, or beneficial.",
    "eq": "\\text{Silent} \\to \\text{same aa},\\quad \\text{Missense} \\to \\text{new aa},\\quad \\text{Nonsense} \\to \\text{STOP}",
    "eqp": "Substitution (silent/missense/nonsense) vs indel (frameshift)",
    "sym": [
      {
        "s": "Indel",
        "m": "insertion or deletion",
        "u": "mutation"
      }
    ],
    "who": "McClintock (1940s–50s), molecular genetics",
    "when": "1940s–present",
    "limits": "A mutation in a regulatory switch alters WHEN/HOW MUCH protein is made rather than its amino acid sequence.",
    "stack": "Chapter V · V.4",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Barbara McClintock discovered mobile ‘jumping genes’ (transposons) in speckled maize kernels.",
    "deep": "Mutations are the raw variation on which natural selection acts (Chapter IX).",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "cell-cycle",
    "lesson": "k1",
    "code": "VI.1",
    "kind": "CONCEPT",
    "title": "Cell Cycle",
    "plain": "A cell grows in G1, copies its entire DNA in S phase, checks and prepares in G2, then divides its nucleus (mitosis) and cytoplasm (cytokinesis) in M phase.",
    "eq": "\\text{Interphase }(G_1 + S + G_2) \\longrightarrow \\text{M phase (Mitosis + Cytokinesis)}",
    "eqp": "G1 → S (DNA copy) → G2 → M (Mitosis + Cytokinesis)",
    "sym": [
      {
        "s": "S",
        "m": "DNA synthesis phase",
        "u": "phase"
      }
    ],
    "who": "Howard & Pelc (1953)",
    "when": "1953",
    "limits": "Mitosis is NOT most of a cell’s life — cells spend ~85–95% of the cycle in interphase.",
    "stack": "Chapter VI · VI.1",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Non-dividing cells such as mature neurons can exit into G0.",
    "deep": "Copying DNA before dividing guarantees each daughter gets a complete genome.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "mitosis-stages",
    "lesson": "k1",
    "code": "VI.1",
    "kind": "MECHANISM",
    "title": "Mitosis Stages",
    "plain": "Chromosomes condense (Prophase), line up single-file at the equator (Metaphase), sister chromatids are pulled to opposite poles (Anaphase), and two identical nuclei re-form (Telophase).",
    "eq": "2n \\xrightarrow{\\text{S phase}} 2n\\text{ (chromatids)} \\xrightarrow{\\text{PMAT}} 2n + 2n",
    "eqp": "Prophase → Metaphase → Anaphase → Telophase (2n → 2n + 2n)",
    "sym": [
      {
        "s": "2n",
        "m": "diploid chromosome count",
        "u": "chromosomes"
      }
    ],
    "who": "Walther Flemming",
    "when": "1882",
    "limits": "Lining up at metaphase is not decorative — it ensures each daughter receives one exact copy of every chromosome.",
    "stack": "Chapter VI · VI.1",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Plant cells build a cell plate during cytokinesis rather than pinching a cleavage furrow.",
    "deep": "Exact distribution keeps tissues genetically uniform during growth and repair.",
    "badge": "MECHANISM",
    "vec": 0
  },
  {
    "id": "mitotic-index",
    "lesson": "k1",
    "code": "VI.1",
    "kind": "FORMULA",
    "title": "Mitotic Index",
    "plain": "The mitotic index is the fraction (or percentage) of cells in a tissue sample showing visible dividing chromosomes (P+M+A+T). Stage duration scales with its share of counted cells.",
    "eq": "\\text{MI} = \\frac{N_{\\text{dividing}}}{N_{\\text{total}}},\\quad t_{\\text{stage}} = \\frac{N_{\\text{stage}}}{N_{\\text{total}}} \\times T_{\\text{cycle}}",
    "eqp": "MI = dividing cells / total cells; stage time = (stage share) × cycle time",
    "sym": [
      {
        "s": "MI",
        "m": "mitotic index",
        "u": "ratio or %"
      }
    ],
    "who": "Cytology & AQA Practical 2",
    "when": "20th century",
    "limits": "Counting only the outer edge of a root tip biases MI low — sample representative fields across the meristem.",
    "stack": "Chapter VI · VI.1",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Pathologists use mitotic index to help grade tumour proliferation rates.",
    "deep": "A snapshot of many cells at once reveals how long each stage takes.",
    "badge": "SCALAR",
    "vec": 0
  },
  {
    "id": "checkpoints-cyclins",
    "lesson": "k2",
    "code": "VI.2",
    "kind": "MECHANISM",
    "title": "Checkpoints and Cyclins",
    "plain": "Rising and falling cyclin proteins activate CDK enzymes to drive the cell past three main checkpoints: G1 (size & DNA damage), G2 (complete DNA copy), and M (spindle attachment).",
    "eq": "\\text{Cyclin} + \\text{CDK} \\longrightarrow \\text{Active Checkpoint Complex}",
    "eqp": "Cyclin + CDK → gate transition (G1, G2, M checkpoints)",
    "sym": [
      {
        "s": "CDK",
        "m": "cyclin-dependent kinase",
        "u": "enzyme"
      }
    ],
    "who": "Hartwell, Nurse & Hunt",
    "when": "1970s–1980s (Nobel 2001)",
    "limits": "If DNA damage cannot be fixed at a checkpoint, the cell triggers apoptosis rather than dividing.",
    "stack": "Chapter VI · VI.2",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Tim Hunt named cyclins in 1982 after seeing their levels cycle in sea-urchin eggs.",
    "deep": "Cyclins must be degraded after mitosis so the cell can reset into G1.",
    "badge": "MECHANISM",
    "vec": 0
  },
  {
    "id": "cancer-division",
    "lesson": "k2",
    "code": "VI.2",
    "kind": "CONCEPT",
    "title": "Cancer as Uncontrolled Division",
    "plain": "Cancer develops when mutations disable cell-cycle checkpoints and apoptosis, allowing damaged cells to divide without stopping and accumulate chromosome errors.",
    "eq": "\\text{Lost Checkpoints} + \\text{DNA Damage} \\longrightarrow \\text{Uncontrolled Proliferation (Tumour)}",
    "eqp": "Broken checkpoints + failed apoptosis → uncontrolled division (tumour)",
    "sym": [
      {
        "s": "2^d",
        "m": "cell count after d doublings",
        "u": "cells"
      }
    ],
    "who": "Theodor Boveri (1914)",
    "when": "1914–present",
    "limits": "Multiple redundant safeguards normally back each other up, so cancer usually requires several accumulated mutations.",
    "stack": "Chapter VI · VI.2",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Normal cells also obey contact inhibition; cancer cells pile up instead of stopping.",
    "deep": "Boveri’s 1914 sea-urchin egg experiments linked abnormal chromosome sets to cancer.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "meiosis-halving",
    "lesson": "k3",
    "code": "VI.3",
    "kind": "MECHANISM",
    "title": "Meiosis and Halving",
    "plain": "Meiosis copies DNA once and divides twice: Meiosis I separates homologous pairs (2n → n) and Meiosis II separates sister chromatids, producing four varied haploid gametes.",
    "eq": "2n \\xrightarrow{\\text{Meiosis I}} n \\xrightarrow{\\text{Meiosis II}} 4 \\times n \\quad (n + n \\to 2n)",
    "eqp": "2n → Meiosis I → n → Meiosis II → 4 haploid gametes; fertilisation restores 2n",
    "sym": [
      {
        "s": "n",
        "m": "haploid chromosome count",
        "u": "chromosomes"
      }
    ],
    "who": "Weismann & van Beneden",
    "when": "1880s",
    "limits": "Without meiotic halving, fertilisation would double chromosome count every generation (2n → 4n → 8n).",
    "stack": "Chapter VI · VI.3",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Nondisjunction in Meiosis I yields gametes with n+1 and n−1 chromosomes.",
    "deep": "Meiosis is NOT mitosis twice — it has one S phase and pairs homologous chromosomes.",
    "badge": "MECHANISM",
    "vec": 0
  },
  {
    "id": "crossing-over",
    "lesson": "k3",
    "code": "VI.3",
    "kind": "MECHANISM",
    "title": "Crossing Over",
    "plain": "During Prophase I of meiosis, paired homologous chromosomes exchange matching DNA segments at chiasmata, creating recombinant chromatids with new allele combinations.",
    "eq": "\\text{Homologous Pair (Prophase I)} \\xrightarrow{\\text{Chiasmata}} \\text{Recombinant Chromatids}",
    "eqp": "Homologs pair in Prophase I → swap matching segments → recombinant chromatids",
    "sym": [
      {
        "s": "P\\text{ I}",
        "m": "Prophase I",
        "u": "stage"
      }
    ],
    "who": "Janssens (1909), Morgan (1911)",
    "when": "1909–1911",
    "limits": "Crossing over swaps matching segments between homologous chromosomes — it does not randomly delete genes.",
    "stack": "Chapter VI · VI.3",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Recombination frequency between genes lets geneticists map chromosome positions (Chapter VII).",
    "deep": "Crossing over breaks up linked alleles along the same chromosome.",
    "badge": "MECHANISM",
    "vec": 0
  },
  {
    "id": "indep-assortment",
    "lesson": "k3",
    "code": "VI.3",
    "kind": "FORMULA",
    "title": "Independent Assortment",
    "plain": "At Metaphase I, each homologous chromosome pair aligns independently of every other pair, creating 2^n possible maternal/paternal combinations per gamete.",
    "eq": "\\text{Gamete Types} = 2^n,\\quad \\text{Zygote Types} = 2^n \\times 2^n = 4^n",
    "eqp": "Gamete combinations = 2^n; random fertilisation = 4^n (before crossing over)",
    "sym": [
      {
        "s": "n",
        "m": "haploid number of chromosome pairs",
        "u": "pairs"
      }
    ],
    "who": "Mendel (1866), Sutton & Boveri (1902)",
    "when": "1866–1902",
    "limits": "In humans (n = 23), independent assortment alone gives 2^23 ≈ 8.4 million gamete types even before crossing over.",
    "stack": "Chapter VI · VI.3",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Variation is biological insurance when tank or environmental conditions shift.",
    "deep": "Random orientation at Metaphase I shuffles whole chromosomes like dealing a deck.",
    "badge": "SCALAR",
    "vec": 0
  },
  {
    "id": "hist-flemming",
    "lesson": "k1",
    "code": "VI.1",
    "kind": "HISTORY",
    "title": "HISTORY: Flemming and Virchow",
    "plain": "Rudolf Virchow popularised “omnis cellula e cellula” (every cell from a cell, 1855), and Walther Flemming used aniline dyes on salamander-larva fins to draw and name mitosis (1882).",
    "eq": "",
    "eqp": "",
    "sym": [],
    "who": "Rudolf Virchow (1855); Walther Flemming (1882)",
    "when": "1855–1882",
    "limits": "Robert Remak and others stated cell continuity before Virchow popularised the Latin phrase.",
    "stack": "Chapter VI · VI.1",
    "bonus": "",
    "deep": "",
    "badge": "SCALAR",
    "vec": 0
  },
  {
    "id": "hist-weismann",
    "lesson": "k3",
    "code": "VI.3",
    "kind": "HISTORY",
    "title": "HISTORY: Weismann and van Beneden",
    "plain": "August Weismann predicted on paper that gametes must halve chromosomes to avoid generational doubling; Édouard van Beneden confirmed it in 1883 in the roundworm Ascaris (4 → 2).",
    "eq": "",
    "eqp": "",
    "sym": [],
    "who": "August Weismann (1880s); Édouard van Beneden (1883)",
    "when": "1880s",
    "limits": "Ascaris had only four large chromosomes, making the halving count crystal clear.",
    "stack": "Chapter VI · VI.3",
    "bonus": "",
    "deep": "",
    "badge": "SCALAR",
    "vec": 0
  },
  {
    "id": "alleles-dominance",
    "lesson": "l1",
    "code": "VII.1",
    "kind": "CONCEPT",
    "title": "Alleles and Dominance",
    "plain": "Genes come in discrete versions called alleles. Diploid organisms carry two copies (genotype: AA, Aa, or aa); a dominant allele (A) masks a recessive allele (a) in the phenotype.",
    "eq": "AA,\\; Aa \\to \\text{Dominant phenotype};\\qquad aa \\to \\text{Recessive phenotype}",
    "eqp": "AA and Aa show dominant phenotype; only aa shows recessive phenotype",
    "sym": [
      {
        "s": "Aa",
        "m": "heterozygous carrier genotype",
        "u": "genotype"
      }
    ],
    "who": "Gregor Mendel (1866)",
    "when": "1866",
    "limits": "A dominant allele is NOT automatically the most common or healthiest allele in a population.",
    "stack": "Chapter VII · VII.1",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Recessive alleles can hide in heterozygotes for generations without losing potency.",
    "deep": "Discrete inheritance preserves new mutations instead of diluting them.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "punnett-prob",
    "lesson": "l1",
    "code": "VII.1",
    "kind": "FORMULA",
    "title": "Punnett Squares and Probability",
    "plain": "A Punnett square lists each parent’s haploid gametes along the axes to compute offspring genotype and phenotype probabilities (Aa × Aa → 1 AA : 2 Aa : 1 aa, giving a 3:1 phenotype ratio).",
    "eq": "Aa \\times Aa \\longrightarrow \\tfrac{1}{4}AA : \\tfrac{2}{4}Aa : \\tfrac{1}{4}aa \\; (3:1),\\quad \\chi^2 = \\sum \\frac{(O - E)^2}{E}",
    "eqp": "Aa × Aa → 1:2:1 genotypes, 3:1 phenotypes; χ² = Σ(O−E)²/E",
    "sym": [
      {
        "s": "\\chi^2",
        "m": "chi-square goodness-of-fit statistic",
        "u": "dimensionless"
      }
    ],
    "who": "Reginald Punnett (1905)",
    "when": "1905",
    "limits": "Small samples fluctuate widely around 3:1; large counts settle close to expected probabilities.",
    "stack": "Chapter VII · VII.1",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> If χ² is below the critical value (3.84 for df=1, p=0.05), deviations fit chance.",
    "deep": "Mendelian ratios are probabilities of independent gamete draws.",
    "badge": "SCALAR",
    "vec": 0
  },
  {
    "id": "chromosome-theory",
    "lesson": "l2",
    "code": "VII.2",
    "kind": "CONCEPT",
    "title": "Chromosome Theory of Inheritance",
    "plain": "Mendel’s hereditary factors (genes) physically sit at specific loci on chromosomes, whose pairing and separation during meiosis explain Mendel’s laws.",
    "eq": "\\text{Homologous Chromosomes (Meiosis)} \\Longleftrightarrow \\text{Mendel’s Segregating Alleles}",
    "eqp": "Genes occupy physical loci on chromosomes that segregate in meiosis",
    "sym": [
      {
        "s": "\\text{locus}",
        "m": "physical gene position on a chromosome",
        "u": "position"
      }
    ],
    "who": "Walter Sutton & Theodor Boveri (1902)",
    "when": "1902",
    "limits": "Genes on DIFFERENT chromosomes assort independently; genes close together on the SAME chromosome are linked.",
    "stack": "Chapter VII · VII.2",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Sutton traced chromosome pairs in the lubber grasshopper Brachystola magna.",
    "deep": "Linking cytology (Chapter VI) to genetics (Chapter VII) unified biology.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "linkage-recomb",
    "lesson": "l2",
    "code": "VII.2",
    "kind": "FORMULA",
    "title": "Linkage and Recombination",
    "plain": "Genes on the same chromosome tend to be inherited together (linked) unless crossing over separates them. Recombination frequency (%) equals genetic map distance in map units (cM).",
    "eq": "\\text{RF (\\%)} = \\frac{\\text{Recombinant Offspring}}{\\text{Total Offspring}} \\times 100 = \\text{Distance (map units / cM)}",
    "eqp": "Recombination frequency (%) = (recombinants / total) × 100 = map units (cM)",
    "sym": [
      {
        "s": "\\text{cM}",
        "m": "centimorgan / map unit (1% RF)",
        "u": "map units"
      }
    ],
    "who": "Alfred Sturtevant (1913)",
    "when": "1913",
    "limits": "Unlinked genes (or genes very far apart on one chromosome) cap out at 50% recombination.",
    "stack": "Chapter VII · VII.2",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Sturtevant drew the first chromosome map as an undergraduate in Morgan’s Fly Room.",
    "deep": "The farther apart two loci sit, the more likely crossing over falls between them.",
    "badge": "SCALAR",
    "vec": 0
  },
  {
    "id": "sex-linkage",
    "lesson": "l2",
    "code": "VII.2",
    "kind": "MECHANISM",
    "title": "Sex Linkage",
    "plain": "Genes on the X chromosome follow sex inheritance: XY males carry only one X copy (hemizygous), so a single recessive X-linked allele shows in males, while XX females can be unaffected carriers.",
    "eq": "X^R X^r \\times X^R Y \\longrightarrow \\tfrac{1}{2}\\text{ sons } X^r Y\\text{ (affected)},\\; 0\\text{ daughters affected}",
    "eqp": "Carrier mother (X^R X^r) × normal father (X^R Y) → 50% of sons affected, 50% of daughters carriers",
    "sym": [
      {
        "s": "X^r Y",
        "m": "hemizygous affected male",
        "u": "genotype"
      }
    ],
    "who": "Thomas Hunt Morgan (1910)",
    "when": "1910",
    "limits": "An affected father (X^r Y) passes his X^r to ALL daughters and NEVER to his sons (who get his Y).",
    "stack": "Chapter VII · VII.2",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Red–green colour blindness and haemophilia A are classic human X-linked recessive traits.",
    "deep": "Morgan’s white-eyed male fruit fly gave the first direct proof of sex-linked genes.",
    "badge": "MECHANISM",
    "vec": 0
  },
  {
    "id": "pedigree-patterns",
    "lesson": "l3",
    "code": "VII.3",
    "kind": "CONCEPT",
    "title": "Pedigree Patterns",
    "plain": "Pedigrees map traits across generations (squares = males, circles = females, shaded = affected). One contradiction rules out a hypothesis: unaffected parents having an affected child proves recessive.",
    "eq": "\\text{Unaffected parents} \\to \\text{Affected child} \\implies \\text{Recessive (both parents carriers)}",
    "eqp": "Skipped generation → recessive; every generation → dominant; mostly males via carrier mothers → X-linked recessive",
    "sym": [
      {
        "s": "\\square / \\bigcirc",
        "m": "male / female pedigree symbols",
        "u": "symbol"
      }
    ],
    "who": "Archibald Garrod (1902)",
    "when": "1902",
    "limits": "A single father-to-son transmission immediately rules out X-linked inheritance.",
    "stack": "Chapter VII · VII.3",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Garrod linked inherited alkaptonuria to a missing metabolic enzyme step.",
    "deep": "Pedigree analysis solves inheritance by elimination when experimental crosses are impossible.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "incomp-codom",
    "lesson": "l4",
    "code": "VII.4",
    "kind": "CONCEPT",
    "title": "Incomplete Dominance and Codominance",
    "plain": "In incomplete dominance, heterozygotes show an intermediate phenotype (red × white → pink, F₂ 1:2:1). In codominance, BOTH alleles are expressed fully side by side (AB blood type).",
    "eq": "C^R C^W \\to \\text{Pink (incomplete)};\\qquad I^A I^B \\to \\text{Type AB (codominant)}",
    "eqp": "Incomplete dominance: intermediate heterozygote (1:2:1); Codominance: both alleles expressed",
    "sym": [
      {
        "s": "1:2:1",
        "m": "F₂ phenotype ratio in incomplete dominance",
        "u": "ratio"
      }
    ],
    "who": "Carl Correns (1900); Karl Landsteiner (1901)",
    "when": "1900–1901",
    "limits": "Crossing two pink flowers recovers pure red and pure white — proving the alleles did NOT blend like paint!",
    "stack": "Chapter VII · VII.4",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Sickle-cell heterozygotes (Hb^A Hb^S) show codominance at the molecular level.",
    "deep": "Non-3:1 ratios still obey discrete particulate inheritance.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "multiple-alleles",
    "lesson": "l4",
    "code": "VII.4",
    "kind": "CONCEPT",
    "title": "Multiple Alleles (ABO)",
    "plain": "A population can carry more than two alleles for a single gene — such as human ABO blood groups (Iᴬ, Iᴮ, i) — even though any individual diploid person carries only two copies.",
    "eq": "I^A I^A,\\, I^A i \\to \\text{A};\\quad I^B I^B,\\, I^B i \\to \\text{B};\\quad I^A I^B \\to \\text{AB};\\quad ii \\to \\text{O}",
    "eqp": "Three alleles (I^A, I^B, i) produce four blood phenotypes: A, B, AB, and O",
    "sym": [
      {
        "s": "I^A, I^B, i",
        "m": "human ABO alleles",
        "u": "alleles"
      }
    ],
    "who": "Karl Landsteiner (1900–1901)",
    "when": "1900–1901",
    "limits": "An AB parent (I^A I^B) and an O parent (ii) can only have Type A or Type B children — never AB or O.",
    "stack": "Chapter VII · VII.4",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Anti-A and anti-B antibodies clump red cells carrying the matching surface antigen.",
    "deep": "Multiple alleles expand phenotype diversity at a single locus.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "polygenic-trait",
    "lesson": "l4",
    "code": "VII.4",
    "kind": "CONCEPT",
    "title": "Polygenic Inheritance",
    "plain": "Many traits — like plant height, human stature, or wheat kernel shade — are shaped by multiple additive genes plus environment, producing a smooth bell-shaped continuous distribution.",
    "eq": "k\\text{ additive genes} \\longrightarrow 2k + 1\\text{ discrete steps} \\approx \\text{Bell Curve}",
    "eqp": "Many discrete additive genes combine to produce a smooth continuous range",
    "sym": [
      {
        "s": "k",
        "m": "number of additive gene loci",
        "u": "loci"
      }
    ],
    "who": "Herman Nilsson-Ehle (1909)",
    "when": "1909",
    "limits": "Continuous variation does NOT prove blending inheritance — each underlying gene is still a discrete packet.",
    "stack": "Chapter VII · VII.4",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Nilsson-Ehle resolved the continuous-vs-Mendelian debate using red-to-white wheat kernels.",
    "deep": "Additive packets bridge Mendel’s discrete laws to Darwin’s continuous variation.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "hist-mendel",
    "lesson": "l1",
    "code": "VII.1",
    "kind": "HISTORY",
    "title": "HISTORY: Mendel and 1900",
    "plain": "Gregor Mendel published his 28,000-plant pea crosses in 1866; his work sat unread until Hugo de Vries, Carl Correns, and Erich von Tschermak independently rediscovered it in 1900.",
    "eq": "",
    "eqp": "",
    "sym": [],
    "who": "Gregor Mendel (1866); de Vries, Correns, Tschermak (1900)",
    "when": "1866 & 1900",
    "limits": "Mendel chose traits with clear dominance on separate chromosomes (or far apart), making the laws clean.",
    "stack": "Chapter VII · VII.1",
    "bonus": "",
    "deep": "",
    "badge": "SCALAR",
    "vec": 0
  },
  {
    "id": "hist-morgan",
    "lesson": "l2",
    "code": "VII.2",
    "kind": "HISTORY",
    "title": "HISTORY: Morgan and Sturtevant",
    "plain": "Thomas Hunt Morgan’s 1910 white-eyed fruit fly proved sex linkage on the X chromosome; his student Alfred Sturtevant turned recombination counts into the first genetic map in 1913.",
    "eq": "",
    "eqp": "",
    "sym": [],
    "who": "Thomas Hunt Morgan (1910); Alfred Sturtevant (1913)",
    "when": "1910–1913",
    "limits": "Morgan won the 1933 Nobel Prize for establishing the role of chromosomes in heredity.",
    "stack": "Chapter VII · VII.2",
    "bonus": "",
    "deep": "",
    "badge": "SCALAR",
    "vec": 0
  },
  {
    "id": "dep-blending",
    "lesson": "l1",
    "code": "VII.1",
    "kind": "DEPRECATED",
    "title": "DEPRECATED: “Traits blend like paint”",
    "plain": "If traits blended permanently like mixing paint, every useful new variation would halve each generation and wash out before natural selection could act. Instead, discrete alleles stay intact and can reappear.",
    "eq": "",
    "eqp": "",
    "sym": [],
    "who": "Disproved by Mendel (1866) & Nilsson-Ehle (1909)",
    "when": "1866–1909",
    "limits": "Even pink snapdragons (incomplete dominance) recover pure red and white in F₂ — proving no paint-blending occurs.",
    "stack": "Chapter VII · VII.1",
    "bonus": "",
    "deep": "",
    "badge": "DEPRECATED",
    "vec": 0
  },
  {
    "id": "energy-per-gene",
    "lesson": "m1",
    "code": "VIII.1",
    "kind": "CONCEPT",
    "title": "Energy-per-Gene Limit",
    "plain": "Prokaryotes generate ATP across their outer plasma membrane. Growing larger shrinks surface-area-to-volume ratio, capping the energy available per gene and holding bacteria small and lean.",
    "eq": "\\text{Energy per Gene} \\propto \\frac{\\text{Respiring Membrane Area}}{\\text{Genome Size (Genes)}}",
    "eqp": "Prokaryotic ATP supply scales with outer membrane area, capping genome complexity",
    "sym": [
      {
        "s": "SA:V",
        "m": "surface-area-to-volume ratio",
        "u": "µm⁻¹"
      }
    ],
    "who": "Nick Lane & William Martin",
    "when": "2010",
    "limits": "Internalising hundreds of mitochondria broke the outer-surface bottleneck, giving eukaryotes orders of magnitude more energy per gene.",
    "stack": "Chapter VIII · VIII.1",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Eukaryotes can support ~20,000+ genes and specialised tissues thanks to internalised power plants.",
    "deep": "Complexity required an energy breakthrough, not just time.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "surface-revisited",
    "lesson": "m1",
    "code": "VIII.1",
    "kind": "FORMULA",
    "title": "Surface Limits Revisited & Microscopy Scale",
    "plain": "Calibrating an eyepiece graticule against a stage micrometer gives actual cell size, and Magnification = Image size ÷ Actual size (same units; 1 mm = 1,000 µm).",
    "eq": "M = \\frac{I}{A},\\qquad 1\\text{ mm} = 1000\\,\\mu\\text{m}",
    "eqp": "Magnification = Image size / Actual size (convert to matching units first)",
    "sym": [
      {
        "s": "\\mu\\text{m}",
        "m": "micrometre (10⁻⁶ m)",
        "u": "length"
      }
    ],
    "who": "Microscopy & Lane–Martin",
    "when": "19th–21st c.",
    "limits": "Skipping graticule calibration at each objective magnification produces size errors by 4× to 100×.",
    "stack": "Chapter VIII · VIII.1",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Typical bacteria are 1–5 µm wide; eukaryotic cells are 10–100 µm (1,000× larger in volume).",
    "deep": "Revisits Chapter I’s SA:V law at the evolutionary boundary between prokaryotes and eukaryotes.",
    "badge": "SCALAR",
    "vec": 0
  },
  {
    "id": "endosymbiosis",
    "lesson": "m2",
    "code": "VIII.2",
    "kind": "MECHANISM",
    "title": "Endosymbiosis",
    "plain": "Eukaryotes originated when an ancestral host cell engulfed an aerobic bacterium without digesting it, forming a permanent partnership in which the guest became the mitochondrion.",
    "eq": "\\text{Host Cell} + \\text{Aerobic Bacterium} \\xrightarrow{\\text{Endosymbiosis}} \\text{Eukaryote with Mitochondria}",
    "eqp": "Ancestral host + engulfed aerobic bacterium → eukaryotic cell with mitochondria",
    "sym": [
      {
        "s": "\\text{Symbiosis}",
        "m": "living together for mutual benefit",
        "u": "mechanism"
      }
    ],
    "who": "Konstantin Mereschkowski (1905); Lynn Margulis (1967)",
    "when": "1905 & 1967",
    "limits": "Over time many bacterial genes moved to the host nucleus, making the partnership irreversible.",
    "stack": "Chapter VIII · VIII.2",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Serial endosymbiosis explains why eukaryotes gained mitochondria first, then plant ancestors gained chloroplasts.",
    "deep": "Evolution innovates by merging teams, not only by slow solo mutation.",
    "badge": "MECHANISM",
    "vec": 0
  },
  {
    "id": "mito-evidence",
    "lesson": "m2",
    "code": "VIII.2",
    "kind": "CONCEPT",
    "title": "Evidence for Mitochondrial Origins",
    "plain": "Five independent lines of evidence prove mitochondria descend from bacteria: (1) double membrane, (2) circular naked DNA, (3) bacteria-like 70S ribosomes, (4) binary fission division, and (5) bacterium-sized ~1–2 µm scale.",
    "eq": "\\text{Double Membrane} + \\text{Circular DNA} + \\text{70S Ribosomes} + \\text{Binary Fission}",
    "eqp": "Double membrane + circular DNA + 70S ribosomes + binary fission + bacterial DNA sequence",
    "sym": [
      {
        "s": "70\\text{S}",
        "m": "prokaryotic-type ribosome size",
        "u": "Svedberg"
      }
    ],
    "who": "Lynn Margulis & molecular phylogeneticists",
    "when": "1967–1970s",
    "limits": "One clue alone is weak; independent structural AND molecular lines converging make the case airtight.",
    "stack": "Chapter VIII · VIII.2",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Mitochondrial ribosomal RNA sequences cluster directly inside alpha-proteobacteria.",
    "deep": "Strong scientific theories stand on multiple independent lines of evidence.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "chloro-origins",
    "lesson": "m2",
    "code": "VIII.2",
    "kind": "CONCEPT",
    "title": "Chloroplast Origins",
    "plain": "In the ancestor of plants and algae, a second endosymbiotic merger engulfed a photosynthetic cyanobacterium, giving rise to chloroplasts (which also retain double membranes, circular DNA, and 70S ribosomes).",
    "eq": "\\text{Mitochondria-bearing Eukaryote} + \\text{Cyanobacterium} \\longrightarrow \\text{Plant / Algal Lineage}",
    "eqp": "Eukaryote + engulfed photosynthetic cyanobacterium → chloroplasts",
    "sym": [
      {
        "s": "\\text{Chl}",
        "m": "chloroplast organelle",
        "u": "organelle"
      }
    ],
    "who": "Mereschkowski (1905); Margulis (1967)",
    "when": "1905–1967",
    "limits": "All plants have BOTH mitochondria AND chloroplasts — chloroplasts make sugars; mitochondria burn them for ATP day and night.",
    "stack": "Chapter VIII · VIII.2",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Secondary endosymbiosis even gave kelp and diatoms four-membrane plastids!",
    "deep": "Two mergers built the entire green biosphere.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "organelles-job",
    "lesson": "m3",
    "code": "VIII.3",
    "kind": "CONCEPT",
    "title": "Organelles by Job",
    "plain": "Nucleus protects DNA; ribosomes build proteins; rough ER & Golgi fold, tag, and ship them; lysosomes digest waste; mitochondria release ATP; chloroplasts fix light; vacuoles store; cytoskeleton moves cargo.",
    "eq": "\\text{DNA (Nucleus)} \\to \\text{Ribosome / Rough ER} \\to \\text{Golgi} \\to \\text{Vesicle Export}",
    "eqp": "Nucleus → Rough ER → Golgi → Vesicles (Palade’s secretory pathway)",
    "sym": [
      {
        "s": "\\text{ER}",
        "m": "endoplasmic reticulum",
        "u": "organelle"
      }
    ],
    "who": "George Palade (1974 Nobel)",
    "when": "1940s–1950s",
    "limits": "Plant cells add a rigid cellulose cell wall, chloroplasts, and a large central vacuole not found in animal cells.",
    "stack": "Chapter VIII · VIII.3",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Smooth ER synthesises lipids and detoxifies drugs without studded ribosomes.",
    "deep": "Learn organelles by the job each solves, not as a memorised list.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "compartmentalisation",
    "lesson": "m3",
    "code": "VIII.3",
    "kind": "MECHANISM",
    "title": "Compartmentalisation",
    "plain": "Internal membrane-bound compartments let incompatible chemical environments — such as pH 4.8 digestive enzymes inside lysosomes and pH 7.2 protein synthesis in the cytosol — run safely side by side.",
    "eq": "\\text{Membrane Walls} \\implies \\text{Local pH, Enzyme Concentration, and Dedicated Proton Gradients}",
    "eqp": "Internal membranes isolate conflicting reactions and concentrate enzymes",
    "sym": [
      {
        "s": "\\Delta\\text{pH}",
        "m": "isolated compartment acidity",
        "u": "pH units"
      }
    ],
    "who": "Cell biology & Palade",
    "when": "20th century",
    "limits": "Organelles are not passive rooms — their membranes actively create gradients, fold area, and gate traffic.",
    "stack": "Chapter VIII · VIII.3",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Folded cristae and thylakoids pack huge membrane area inside tiny volumes.",
    "deep": "Compartmentalisation turns one crowded kitchen into a coordinated factory.",
    "badge": "MECHANISM",
    "vec": 0
  },
  {
    "id": "cell-theory",
    "lesson": "m3",
    "code": "VIII.3",
    "kind": "CONCEPT",
    "title": "Cell Theory",
    "plain": "All living organisms are made of one or more cells; the cell is the basic unit of life; and every new cell arises from a pre-existing cell.",
    "eq": "\\text{All Life} = \\text{Cells};\\quad \\text{Basic Unit} = \\text{Cell};\\quad \\text{Cell} \\leftarrow \\text{Pre-existing Cell}",
    "eqp": "1. All organisms are cells  2. Basic unit of life  3. All cells come from pre-existing cells",
    "sym": [
      {
        "s": "\\text{Cell}",
        "m": "fundamental unit of structure and function",
        "u": "unit"
      }
    ],
    "who": "Schleiden (1838), Schwann (1839), Virchow (1855)",
    "when": "1838–1855",
    "limits": "Schleiden originally thought cells crystallised around nuclei (wrong), yet his core claim that all plants are cellular held.",
    "stack": "Chapter VIII · VIII.3",
    "bonus": "<span class=\"bonus-tag\">BONUS:</span> Striated muscle fibres and giant fungal hyphae stretch the classic one-nucleus-per-cell picture.",
    "deep": "Unifies bacteria, plants, fungi, and animals under one shared architecture.",
    "badge": "CONCEPT",
    "vec": 0
  },
  {
    "id": "hist-margulis",
    "lesson": "m1",
    "code": "VIII.1",
    "kind": "HISTORY",
    "title": "HISTORY: Lynn Margulis",
    "plain": "After at least fifteen journal rejections, Lynn Margulis published her 1967 endosymbiosis paper — transforming biology by proving eukaryotes evolved through bacterial merger.",
    "eq": "",
    "eqp": "",
    "sym": [],
    "who": "Lynn Margulis",
    "when": "1967",
    "limits": "Her theory waited over a decade until DNA/rRNA sequencing confirmed mitochondrial and chloroplast ancestry.",
    "stack": "Chapter VIII · VIII.1",
    "bonus": "",
    "deep": "",
    "badge": "SCALAR",
    "vec": 0
  },
  {
    "id": "dep-lazy-bacteria",
    "lesson": "m1",
    "code": "VIII.1",
    "kind": "DEPRECATED",
    "title": "DEPRECATED: “Bacteria are simple because they’re lazy”",
    "plain": "Bacteria are extraordinarily optimised, not lazy. Outer-membrane SA:V limits cap their energy per gene, favouring fast, compact genomes until endosymbiosis broke the ceiling.",
    "eq": "",
    "eqp": "",
    "sym": [],
    "who": "Disproved by biophysics (Lane & Martin 2010)",
    "when": "2010",
    "limits": "Prokaryotes still dominate Earth in biomass, metabolic diversity, and extreme habitats.",
    "stack": "Chapter VIII · VIII.1",
    "bonus": "",
    "deep": "",
    "badge": "DEPRECATED",
    "vec": 0
  },
 {
  id: 'natural-selection', lesson: 'n1', code: 'IX.1', kind: 'MECHANISM',
  title: 'Natural Selection',
  plain: 'Heritable variation already exists in a population; individuals whose traits fit current conditions leave more offspring, shifting allele frequencies over generations.',
  eq: 'p_{t+1} = \\frac{p_t^2 w_{AA} + p_t q_t w_{Aa}}{\\bar{w}}',
  eqp: 'Next-generation allele frequency weights each genotype by relative survival and reproduction (fitness w).',
  sym: [{ s: 'p, q', t: 'allele frequencies' }, { s: 'w', t: 'relative fitness' }],
  who: 'Darwin & Wallace (1858); Kettlewell (1950s); P. & R. Grant (1973+)',
  when: 'Any population with heritable variation and differential reproductive success.',
  limits: 'Acts on existing heritable variation — organisms do not mutate on purpose because they need a trait.',
  stack: ['genetic-drift', 'hardy-weinberg', 'speciation'],
  bonus: 'Directional, stabilising, and disruptive selection reshape trait distributions in distinct ways.',
  deep: 'Kettlewell’s peppered moths and the Grants’ 1977 Galápagos drought finches measured selection directly in the wild.',
  badge: 'IX.1', vec: 'graph'
 },
 {
  id: 'genetic-drift', lesson: 'n1', code: 'IX.1', kind: 'MECHANISM',
  title: 'Genetic Drift',
  plain: 'Random sampling of alleles from generation to generation shifts allele frequencies by chance alone — strongest in small populations.',
  eq: '\\sigma_p = \\sqrt{\\frac{p(1-p)}{2N}}',
  eqp: 'Sampling standard deviation per generation shrinks as diploid population size N grows.',
  sym: [{ s: 'N', t: 'diploid population size' }, { s: 'σ_p', t: 'one-generation drift spread' }],
  who: 'Sewall Wright (1930s)',
  when: 'Small populations, bottlenecks, and founder events.',
  limits: 'Drift is blind to fitness and can fix neutral or even mildly harmful alleles in tiny populations.',
  stack: ['natural-selection', 'hardy-weinberg'],
  bonus: 'At N = 10, alleles drift rapidly to 0 or 1; at N = 10,000, frequencies stay steady without selection.',
  deep: 'Comparing small vs large bead bags demonstrates why luck swings small leagues far more than large ones.',
  badge: 'IX.1', vec: 'graph'
 },
 {
  id: 'hardy-weinberg', lesson: 'n1', code: 'IX.1', kind: 'LAW',
  title: 'Hardy–Weinberg Equilibrium',
  plain: 'In a large, randomly mating population with no selection, mutation, or migration, allele and genotype frequencies remain constant.',
  eq: 'p + q = 1,\\quad p^2 + 2pq + q^2 = 1',
  eqp: 'Dominant homozygotes (p²), heterozygotes (2pq), and recessive homozygotes (q²) sum to 1.',
  sym: [{ s: 'p, q', t: 'allele frequencies' }, { s: '2pq', t: 'carrier frequency' }],
  who: 'G. H. Hardy & Wilhelm Weinberg (1908)',
  when: 'Null baseline for testing whether evolution (selection, drift, gene flow) is acting on a locus.',
  limits: 'Requires large N, random mating, no selection, no mutation, and no migration.',
  stack: ['natural-selection', 'genetic-drift'],
  bonus: 'If q² = 0.04 (4% recessive phenotype), then q = 0.2, p = 0.8, and carriers 2pq = 0.32 (32%).',
  deep: 'Hardy answered Reginald Punnett’s cricket-match question: dominant alleles do not automatically take over.',
  badge: 'IX.1', vec: 'eq'
 },
 {
  id: 'speciation', lesson: 'n2', code: 'IX.2', kind: 'MECHANISM',
  title: 'Speciation & Reproductive Isolation',
  plain: 'When populations separate and accumulate genetic differences through selection and drift, they can diverge until they no longer interbreed.',
  eq: '\\text{Gene flow} \\to 0 \\implies \\text{Divergence} \\implies \\text{Isolation}',
  eqp: 'Cutting gene flow lets two lineages evolve independently into distinct species.',
  sym: [{ s: 'Allopatric', t: 'geographic barrier' }, { s: 'Sympatric', t: 'ecological split' }],
  who: 'Ernst Mayr; Peter & Rosemary Grant',
  when: 'Physical barriers, niche splits, or mating-signal shifts separate populations.',
  limits: 'The biological species concept does not apply directly to asexual bacteria or fossils.',
  stack: ['natural-selection', 'cladistics'],
  bonus: 'Prezygotic barriers (timing, song, habitat) stop mating; postzygotic barriers reduce hybrid fertility.',
  deep: 'Even a tank divider or an island strait can begin reproductive divergence over generations.',
  badge: 'IX.2', vec: 'tree'
 },
 {
  id: 'cladistics', lesson: 'n2', code: 'IX.2', kind: 'STRUCTURE',
  title: 'Cladograms & Shared Derived Characters',
  plain: 'Phylogenetic trees group organisms into clades by shared derived characters (synapomorphies) and DNA sequences — not superficial looks.',
  eq: '\\text{Clade} = \\text{Ancestor} + \\text{All Descendants}',
  eqp: 'A monophyletic clade includes a common ancestor and every lineage branching from it.',
  sym: [{ s: 'Node', t: 'common ancestor' }, { s: 'Synapomorphy', t: 'shared derived trait' }],
  who: 'Charles Darwin (1837); Willi Hennig (1950s)',
  when: 'Reconstructing evolutionary history from morphology and molecular sequences.',
  limits: 'Convergent evolution (sharks vs dolphins) fools overall-similarity grouping; check derived traits and DNA.',
  stack: ['speciation', 'three-domains'],
  bonus: 'Rotating branches around a node does not change evolutionary relationships in a cladogram.',
  deep: 'Birds share derived traits and DNA with theropod dinosaurs, placing them inside the reptile clade.',
  badge: 'IX.2', vec: 'tree'
 },
 {
  id: 'three-domains', lesson: 'n3', code: 'IX.3', kind: 'STRUCTURE',
  title: 'Three Domains of Life',
  plain: 'Ribosomal RNA sequencing divides all cellular life into three domains: Bacteria, Archaea, and Eukarya.',
  eq: '\\text{LUCA} \\to \\{\\text{Bacteria},\\; \\text{Archaea} + \\text{Eukarya}\\}',
  eqp: 'Archaea are prokaryotic in shape yet share closer molecular kinship with Eukarya than with Bacteria.',
  sym: [{ s: '16S rRNA', t: 'conserved molecular clock' }, { s: 'LUCA', t: 'last universal common ancestor' }],
  who: 'Carl Woese & George Fox (1977)',
  when: 'Classifying deep evolutionary lineages across all living organisms.',
  limits: 'Viruses lack ribosomes and sit outside the cellular three-domain tree.',
  stack: ['cladistics', 'endosymbiosis'],
  bonus: 'Archaea have ether-linked membrane lipids and lack bacterial peptidoglycan cell walls.',
  deep: 'Most of Earth’s biodiversity is microbial — including bacteria, archaea, and diverse eukaryotic protists.',
  badge: 'IX.3', vec: 'tree'
 },
 {
  id: 'biogenesis', lesson: 'n3', code: 'IX.3', kind: 'LAW',
  title: 'Biogenesis (No Spontaneous Generation)',
  plain: 'Living organisms come only from pre-existing living organisms — never spontaneously from meat or sterile broth.',
  eq: '\\text{Sterile broth} + \\text{dust-free air} \\implies 0\\text{ growth}',
  eqp: 'Pasteur’s swan-neck flask admitted air while trapping airborne microbes in the curved neck.',
  sym: [{ s: 'Control', t: 'upright swan-neck stays clear' }, { s: 'Tilted', t: 'dust triggers growth' }],
  who: 'Francesco Redi (1668); Lazzaro Spallanzani (1765); Louis Pasteur (1860s)',
  when: 'Sterile technique, food preservation, and microbiology.',
  limits: 'Describes modern life on Earth; the original abiogenesis of the first cells occurred billions of years ago.',
  stack: ['cell-theory', 'three-domains'],
  bonus: 'Redi disproved spontaneous maggots on meat; Pasteur disproved spontaneous microbes in broth.',
  deep: 'Good experimental design isolates one variable — Pasteur kept air open while blocking only dust.',
  badge: 'IX.3', vec: 'lab'
 },
 {
  id: 'nutrition-modes', lesson: 'n4', code: 'IX.4', kind: 'STRUCTURE',
  title: 'Modes of Nutrition: Plants, Fungi, Animals',
  plain: 'Plants photosynthesise (autotrophs), fungi secrete enzymes and absorb digested nutrients outside their bodies (absorptive heterotrophs), and animals ingest food and digest it internally.',
  eq: '\\text{Plants: light} \\mid \\text{Fungi: external digest + absorb} \\mid \\text{Animals: ingest}',
  eqp: 'Sorting kingdoms by how they obtain energy and carbon reveals real evolutionary boundaries.',
  sym: [{ s: 'Plants', t: 'cellulose wall, light' }, { s: 'Fungi', t: 'chitin wall, absorb' }],
  who: 'Robert Whittaker (1969)',
  when: 'Distinguishing eukaryotic kingdoms and ecological roles.',
  limits: 'Some protists mix modes (mixotrophs) and sit outside the three multicellular kingdoms.',
  stack: ['body-plans', 'dep-mushrooms-plants'],
  bonus: 'Molecular phylogenies show fungi are closer evolutionary relatives of animals than of plants.',
  deep: 'Fungal hyphae weave into mycelium, giving huge surface area for external enzymatic digestion.',
  badge: 'IX.4', vec: 'cell'
 },
 {
  id: 'body-plans', lesson: 'n4', code: 'IX.4', kind: 'STRUCTURE',
  title: 'Body Plans & Symmetry',
  plain: 'An organism’s body plan — symmetry, tissue layers, support, and movement — fits its lifestyle and way of feeding.',
  eq: '\\text{Asymmetry (sponge)} \\mid \\text{Radial (jellyfish)} \\mid \\text{Bilateral (worm/insect/vertebrate)}',
  eqp: 'Radial symmetry suits floating or sessile hunters; bilateral symmetry pairs with a front head and active movement.',
  sym: [{ s: 'Radial', t: 'floating or sessile' }, { s: 'Bilateral', t: 'active forward motion' }],
  who: 'Carl Linnaeus (1735); Comparative Anatomists',
  when: 'Linking anatomy to habitat, feeding, and evolutionary branching.',
  limits: 'Echinoderms (sea stars) have bilateral larvae that metamorphose into radial adults.',
  stack: ['nutrition-modes', 'cladistics'],
  bonus: 'Support systems vary by niche: cellulose walls (plants), chitin exoskeletons (insects), internal skeletons (vertebrates).',
  deep: 'Form follows function under natural selection — different ecological positions demand different body plans.',
  badge: 'IX.4', vec: 'cell'
 },
 {
  id: 'hist-wallace-darwin', lesson: 'n1', code: 'IX.1', kind: 'HISTORY',
  title: '1858 · Wallace & Darwin at the Linnean Society',
  plain: 'Alfred Russel Wallace deduced natural selection during a fever in the Malay Archipelago and sent his essay to Darwin; their papers were read jointly on 1 July 1858.',
  eq: '1858\\text{ Joint Reading} \\to 1859\\text{ Origin of Species}',
  eqp: 'Independent discovery by two naturalists working on opposite sides of the world.',
  sym: [{ s: '1858', t: 'joint Linnean Society reading' }, { s: '1859', t: 'Origin of Species' }],
  who: 'Alfred Russel Wallace & Charles Darwin (1858)',
  when: 'Birth of modern evolutionary biology.',
  limits: 'Neither knew Mendel’s genetics yet; the Modern Synthesis united selection with genetics in the 1930s–40s.',
  stack: ['natural-selection', 'hardy-weinberg'],
  bonus: 'Darwin’s 1837 notebook already held his famous “I think” branching tree.',
  deep: 'Field biogeography (Galápagos and Malay Archipelago) gave both men the pattern of branching descent.',
  badge: 'IX.1', vec: 'hist'
 },
 {
  id: 'hist-woese-fox', lesson: 'n3', code: 'IX.3', kind: 'HISTORY',
  title: '1977 · Woese & Fox Discover Archaea',
  plain: 'By comparing ribosomal RNA sequences, Carl Woese and George Fox discovered that many “bacteria” belong to a separate third domain of life: Archaea.',
  eq: '2\\text{ Empires} \\to 3\\text{ Domains (Bacteria, Archaea, Eukarya)}',
  eqp: 'Molecular sequencing overturned century-old morphology-only classification.',
  sym: [{ s: '16S rRNA', t: 'revealed Archaea' }, { s: '1977', t: 'three-domain tree' }],
  who: 'Carl Woese & George Fox (1977)',
  when: 'Molecular phylogeny revolution.',
  limits: 'Initially resisted by traditional microbiologists until whole-genome sequencing confirmed it.',
  stack: ['three-domains', 'cladistics'],
  bonus: 'Archaea live not only in hot vents and salt lakes, but also in ordinary soils, oceans, and animal guts.',
  deep: 'Microscopy alone couldn’t separate Archaea from Bacteria — reading the RNA code did.',
  badge: 'IX.3', vec: 'hist'
 },
 {
  id: 'dep-mushrooms-plants', lesson: 'n4', code: 'IX.4', kind: 'DEPRECATED',
  title: 'DEPRECATED · “Mushrooms Are Plants”',
  plain: 'Growing in soil without walking does not make a fungus a plant: fungi lack chlorophyll, have chitin walls, digest food externally, and are closer relatives of animals than of plants.',
  eq: '\\text{Fungi} \\neq \\text{Plants}\\;\\;(\\text{sister clade to Animals})',
  eqp: 'Superficial lifestyle misled early botany; nutrition and DNA separate fungi completely.',
  sym: [{ s: 'Chitin', t: 'fungal cell wall' }, { s: 'Sister clade', t: 'Fungi + Animals' }],
  who: 'Pip’s Shift IX.4 misconception (refuted by Whittaker 1969 & DNA phylogeny)',
  when: 'Whenever someone sorts organisms by surface appearance instead of nutrition and ancestry.',
  limits: 'Both plants and fungi are eukaryotes, so they share a distant ancestor — just not a recent one.',
  stack: ['nutrition-modes', 'cladistics'],
  bonus: 'Also deprecated in IX.1–IX.3: organisms do not decide to evolve on purpose, lookalikes aren’t always close kin, and tiny microbes are not all the same.',
  deep: 'Sort by how organisms live and by shared derived DNA, not by costume.',
  badge: 'IX.4', vec: 'warn'
 },
 {
  id: 'square-cube-law', lesson: 'o1', code: 'X.1', kind: 'LAW',
  title: 'Square-Cube Law & Diffusion Limit',
  plain: 'Doubling linear size multiplies surface area by 4 (L²) and volume by 8 (L³), halving SA:V — so big bodies cannot rely on diffusion alone.',
  eq: '\\frac{SA}{V} = \\frac{6}{L}\\quad (\\text{cube of side } L)',
  eqp: 'As side length L grows, surface-area-to-volume ratio shrinks inversely with L.',
  sym: [{ s: 'SA', t: 'surface area (scales as L²)' }, { s: 'V', t: 'volume (scales as L³)' }],
  who: 'Galileo Galilei (1638)',
  when: 'Any multicellular organism growing past ~1 mm thick.',
  limits: 'Flatworms stay thin to bypass volume; bulky animals fold surfaces and add circulatory pumps.',
  stack: ['surface-revisited', 'countercurrent-exchange', 'circulation-loop'],
  bonus: 'Closes Chapter I’s cork cold case: cells stay small for the exact same geometric reason.',
  deep: 'Diffusion time scales with distance squared (t ∝ x²), making core oxygen delivery impossibly slow past ~1 mm.',
  badge: 'X.1', vec: 'graph'
 },
 {
  id: 'surface-folding', lesson: 'o1', code: 'X.1', kind: 'STRUCTURE',
  title: 'Folded Exchange Surfaces',
  plain: 'Gills, alveoli, and intestinal villi pack huge thin exchange area into a compact body volume.',
  eq: 'J \\propto \\frac{A \\cdot \\Delta C}{d}',
  eqp: 'Fick’s law: exchange rate rises with area A and gradient ΔC, and falls with thickness d.',
  sym: [{ s: 'A', t: 'folded exchange area' }, { s: 'd', t: 'diffusion distance (1 cell thick)' }],
  who: 'Adolf Fick (1855)',
  when: 'Gas exchange in gills/lungs and nutrient uptake in the small intestine.',
  limits: 'Large thin surfaces are fragile and lose water in air — hence internal lungs and gill covers.',
  stack: ['square-cube-law', 'countercurrent-exchange', 'villi-absorption'],
  bonus: 'Human lungs pack roughly a tennis court (~70 m²) of alveolar area inside the chest.',
  deep: 'Every efficient biological exchanger maximises A, minimises d, and maintains ΔC with blood flow.',
  badge: 'X.1', vec: 'cell'
 },
 {
  id: 'countercurrent-exchange', lesson: 'o2', code: 'X.2', kind: 'MECHANISM',
  title: 'Countercurrent Exchange in Fish Gills',
  plain: 'Water flows across gill lamellae in the opposite direction to blood, keeping an O₂ concentration gradient along the entire length.',
  eq: '\\text{Countercurrent} \\approx 80\\%\\;O_2\\;\\text{vs}\\;\\text{Concurrent} \\le 50\\%',
  eqp: 'Opposing flow lets blood leave nearly equilibrated with incoming O₂-rich water.',
  sym: [{ s: 'ΔC', t: 'maintained along full lamella' }, { s: '80%', t: 'typical gill O₂ extraction' }],
  who: 'Comparative Respiratory Physiologists',
  when: 'Aquatic gas exchange where dissolved O₂ is scarce (~30× lower than in air).',
  limits: 'Concurrent (same-direction) flow plateaus at 50% equilibrium and wastes half the oxygen.',
  stack: ['surface-folding', 'alveoli-lungs'],
  bonus: 'Countercurrent heat exchangers also keep penguin feet and tuna muscles warm.',
  deep: 'Water holds ~7–10 mg/L O₂ at 20 °C — far less than air — making countercurrent essential for active fish.',
  badge: 'X.2', vec: 'graph'
 },
 {
  id: 'alveoli-lungs', lesson: 'o2', code: 'X.2', kind: 'STRUCTURE',
  title: 'Internal Moist Lungs & Alveoli',
  plain: 'Air-breathing vertebrates keep gas-exchange surfaces inside the body as millions of moist, one-cell-thick alveoli.',
  eq: '\\text{Ventilation} + \\text{Perfusion} \\implies \\text{Steep } \\Delta P_{O_2}',
  eqp: 'Breathing refreshes alveolar air while capillary blood carries O₂ away, sustaining diffusion.',
  sym: [{ s: 'Alveoli', t: 'tiny moist air sacs' }, { s: 'Surfactant', t: 'prevents alveolar collapse' }],
  who: 'Marcello Malpighi (1661)',
  when: 'Terrestrial respiration where exposed gills would collapse and desiccate.',
  limits: 'Gases must dissolve in a thin moisture film before diffusing across alveolar membranes.',
  stack: ['countercurrent-exchange', 'circulation-loop'],
  bonus: 'Insects use branching tracheal tubes opening at spiracles — also observed by Malpighi in 1661.',
  deep: 'Internalisation trades a slight ventilation cost for protection against drying out on land.',
  badge: 'X.2', vec: 'cell'
 },
 {
  id: 'circulation-loop', lesson: 'o3', code: 'X.3', kind: 'MECHANISM',
  title: 'Closed One-Way Circulation & Valves',
  plain: 'Sequential heart chamber contractions and one-way valves drive blood continuously around a closed loop of vessels.',
  eq: 'Q = \\text{HR} \\times \\text{SV}',
  eqp: 'Cardiac output Q equals heart rate (beats/min) times stroke volume (mL/beat).',
  sym: [{ s: 'HR', t: 'heart rate (bpm)' }, { s: 'SV', t: 'stroke volume (mL/beat)' }],
  who: 'William Harvey (1628)',
  when: 'Bulk transport of O₂, CO₂, nutrients, hormones, and heat across large bodies.',
  limits: 'Fish use a single circuit (heart → gills → body); mammals use a double circuit (pulmonary + systemic) for high pressure.',
  stack: ['vessels-capillaries', 'hist-harvey-malpighi'],
  bonus: 'At 70 bpm × 70 mL/beat, the human heart pumps ~4.9 L/min — nearly your entire blood volume every minute!',
  deep: 'Valves in the heart and veins prevent backflow so muscular pumping never sloshes backwards.',
  badge: 'X.3', vec: 'eq'
 },
 {
  id: 'vessels-capillaries', lesson: 'o3', code: 'X.3', kind: 'STRUCTURE',
  title: 'Arteries, Veins & Capillaries',
  plain: 'Thick elastic arteries carry high-pressure blood away from the heart, one-cell-thick capillaries exchange gases and nutrients, and valved veins return blood.',
  eq: '\\text{Heart} \\to \\text{Arteries} \\to \\text{Capillaries} \\to \\text{Veins} \\to \\text{Heart}',
  eqp: 'Each vessel wall matches its mechanical pressure and exchange job.',
  sym: [{ s: 'Artery', t: 'thick muscular wall, high pressure' }, { s: 'Capillary', t: '1 cell thick, slow flow for exchange' }],
  who: 'Marcello Malpighi (1661)',
  when: 'Connecting bulk flow to cellular diffusion everywhere in the body.',
  limits: 'Total capillary cross-section is huge, slowing blood so diffusion has time to finish.',
  stack: ['circulation-loop', 'surface-folding'],
  bonus: 'Red blood cells squeeze through capillaries single-file, cutting diffusion distance to micrometres.',
  deep: 'Skeletal muscle contractions squeeze valved leg veins to help push low-pressure blood back uphill.',
  badge: 'X.3', vec: 'cell'
 },
 {
  id: 'digestive-enzymes', lesson: 'o4', code: 'X.4', kind: 'MECHANISM',
  title: 'Chemical Digestion & Enzyme Optima',
  plain: 'Digestive enzymes hydrolyse large polymers into absorbable monomers: amylase (starch → sugars), proteases (proteins → amino acids), lipases (fats → fatty acids + glycerol).',
  eq: '\\text{Starch} \\xrightarrow{\\text{amylase, pH } 7} \\text{Maltose} \\mid \\text{Protein} \\xrightarrow{\\text{pepsin, pH } 2} \\text{Peptides}',
  eqp: 'Each digestive enzyme works fastest at its optimum temperature and local gut pH.',
  sym: [{ s: 'Amylase', t: 'starch → sugars (neutral pH)' }, { s: 'Pepsin', t: 'protein → peptides (pH ~2)' }],
  who: 'Lazzaro Spallanzani (1780s); William Beaumont (1820s–30s)',
  when: 'Breaking insoluble food polymers down small enough to cross cell membranes.',
  limits: 'Wrong pH or excessive heat denatures the active site and halts hydrolysis.',
  stack: ['villi-absorption', 'dep-chewing-enough'],
  bonus: 'Iodine turns blue-black with starch and stays amber-brown once amylase breaks starch down.',
  deep: 'Mechanical chewing increases surface area so chemical enzymes can attack food far faster.',
  badge: 'X.4', vec: 'lab'
 },
 {
  id: 'villi-absorption', lesson: 'o4', code: 'X.4', kind: 'STRUCTURE',
  title: 'Intestinal Villi & Nutrient Absorption',
  plain: 'The small intestine is lined with finger-like villi and microvilli — one cell thick with rich capillary beds — maximising nutrient absorption into blood.',
  eq: '\\text{Folds} \\times \\text{Villi} \\times \\text{Microvilli} \\implies \\sim 30\\text{–}40\\text{ m}^2',
  eqp: 'Nested folding multiplies absorptive area by hundreds of times.',
  sym: [{ s: 'Villi', t: 'finger-like mucosal projections' }, { s: 'Capillary bed', t: 'maintains steep gradient' }],
  who: 'Comparative Anatomists; Ivan Pavlov (1904 Nobel)',
  when: 'Transferring digested sugars, amino acids, and lipids into circulation.',
  limits: 'Damage that flattens villi sharply cuts absorption even when food intake is normal.',
  stack: ['digestive-enzymes', 'surface-folding', 'vessels-capillaries'],
  bonus: 'Lacteals inside each villus absorb digested fats into the lymphatic system.',
  deep: 'Villi follow Fick’s law just like gills and alveoli: huge area, tiny thickness, fast blood clearance.',
  badge: 'X.4', vec: 'cell'
 },
 {
  id: 'hist-galileo-1638', lesson: 'o1', code: 'X.1', kind: 'HISTORY',
  title: '1638 · Galileo’s Square-Cube Bones',
  plain: 'In Two New Sciences, Galileo proved that scaling an animal up makes weight grow faster than bone strength — the first quantitative statement of the square-cube wall.',
  eq: '\\text{Weight} \\propto L^3,\\quad \\text{Strength} \\propto L^2',
  eqp: 'Geometry itself sets hard engineering limits on living bodies.',
  sym: [{ s: 'L²', t: 'cross-section & surface' }, { s: 'L³', t: 'volume & mass' }],
  who: 'Galileo Galilei (1638)',
  when: 'Birth of biomechanics and biological scaling laws.',
  limits: 'Applies equally to bone strength, heat loss, and oxygen diffusion.',
  stack: ['square-cube-law'],
  bonus: 'Explains why elephants have pillar-like legs while ants look spindly.',
  deep: 'Physics constrains evolution: natural selection works within geometry, never around it.',
  badge: 'X.1', vec: 'hist'
 },
 {
  id: 'hist-harvey-malpighi', lesson: 'o3', code: 'X.3', kind: 'HISTORY',
  title: '1628–1661 · Harvey & Malpighi Prove Circulation',
  plain: 'William Harvey used heart-output arithmetic (1628) to prove blood circulates in a closed loop; Marcello Malpighi found the missing capillaries in frog lung (1661).',
  eq: '70\\text{ mL} \\times 70\\text{ min}^{-1} \\times 30\\text{ min} = 147\\text{ L} \\gg 5\\text{ L}',
  eqp: 'Pumping 147 L in 30 minutes is impossible unless the same ~5 L of blood circulates continuously.',
  sym: [{ s: '1628', t: 'Harvey’s De Motu Cordis' }, { s: '1661', t: 'Malpighi sees capillaries' }],
  who: 'William Harvey (1628) & Marcello Malpighi (1661)',
  when: 'Overturning Galenic ebb-and-flow blood theory.',
  limits: 'Harvey faced harsh criticism until microscopy revealed Malpighi’s capillaries 33 years later.',
  stack: ['circulation-loop', 'vessels-capillaries'],
  bonus: 'A textbook triumph of quantitative prediction confirmed by a new instrument.',
  deep: 'Always check the numbers — arithmetic alone exposed a 1,400-year-old misconception.',
  badge: 'X.3', vec: 'hist'
 },
 {
  id: 'hist-spallanzani-beaumont', lesson: 'o4', code: 'X.4', kind: 'HISTORY',
  title: '1780s–1904 · Spallanzani, Beaumont & Pavlov',
  plain: 'Spallanzani extracted gastric juice with sponges on threads, Beaumont watched digestion through Alexis St Martin’s fistula, and Pavlov mapped neural control of gut secretions.',
  eq: '\\text{Mechanical grinding} + \\text{Chemical enzymes} \\implies \\text{Absorption}',
  eqp: 'Three centuries of direct experiments turned digestion from guesswork into biochemistry.',
  sym: [{ s: '1780s', t: 'Spallanzani’s gastric juice' }, { s: '1904', t: 'Pavlov’s Nobel Prize' }],
  who: 'L. Spallanzani; W. Beaumont & A. St Martin; I. Pavlov',
  when: 'Founding of digestive physiology.',
  limits: 'Spallanzani used sponges on strings in crows — never on himself.',
  stack: ['digestive-enzymes', 'villi-absorption'],
  bonus: 'Beaumont’s 1833 book recorded over 200 direct observations of stomach digestion.',
  deep: 'Direct observation beat centuries of armchair speculation about stomach “heat” or grinding alone.',
  badge: 'X.4', vec: 'hist'
 },
 {
  id: 'dep-chewing-enough', lesson: 'o4', code: 'X.4', kind: 'DEPRECATED',
  title: 'DEPRECATED · “Chewing Alone Makes Food Usable”',
  plain: 'Grinding food increases surface area, but ground-up starch is still starch — too huge to cross cell membranes until digestive enzymes hydrolyse it into small monomers.',
  eq: '\\text{Ground starch} \\neq \\text{Glucose (absorbable)}',
  eqp: 'Mechanical breakdown assists enzymes; it never replaces chemical hydrolysis.',
  sym: [{ s: 'Mechanical', t: 'chewing increases area' }, { s: 'Chemical', t: 'enzymes break bonds' }],
  who: 'Pip’s Shift X.4 misconception (refuted by Spallanzani 1780s)',
  when: 'Whenever physical chopping is confused with molecular digestion.',
  limits: 'Also deprecated in X.1–X.3: bigger bodies do not scale proportionally, gill flow direction matters hugely, and blood does not ebb and flow like tides.',
  stack: ['digestive-enzymes', 'villi-absorption'],
  bonus: 'Test with iodine: ground starch still turns iodine blue-black until amylase breaks it down!',
  deep: 'Food only counts once enzymes cut polymers small enough to cross intestinal villi.',
  badge: 'X.4', vec: 'warn'
 },
 {
  id: 'skeleton-support', lesson: 'p1', code: 'XI.1', kind: 'STRUCTURE',
  title: 'Skeleton and Support',
  plain: 'On land, air offers almost no buoyancy. Internal or external skeletons resist gravity, protect organs, and provide rigid attachment points for muscles.',
  eq: 'F_{\\text{support}} \\ge m g',
  eqp: 'Skeleton bears body weight mg on land where water buoyancy is gone.',
  sym: [{ s: 'mg', t: 'body weight' }, { s: 'skeleton', t: 'rigid frame & anchor' }],
  who: 'Comparative vertebrate anatomy',
  when: 'Any terrestrial organism supporting weight out of water.',
  limits: 'Exoskeletons must be moulted to grow; endoskeletons grow internally with living bone tissue.',
  stack: ['levers-joints', 'antagonistic-muscles'],
  bonus: 'Bone is living tissue that remodels along lines of mechanical stress.',
  deep: 'Tiktaalik’s robust ribs and fin-wrist bones mark the evolutionary bridge to terrestrial support.',
  badge: 'XI.1', vec: 'law'
 },
 {
  id: 'levers-joints', lesson: 'p1', code: 'XI.1', kind: 'LAW',
  title: 'Levers and Joints',
  plain: 'Bones act as rigid levers pivoting at synovial joints (fulcrums); muscle force (effort) overcomes load weight to generate speed or force.',
  eq: 'F_{\\text{effort}} \\cdot d_{\\text{effort}} = F_{\\text{load}} \\cdot d_{\\text{load}}',
  eqp: 'Torque balance around a joint fulcrum: effort × effort arm = load × load arm.',
  sym: [{ s: 'F', t: 'force (N)' }, { s: 'd', t: 'lever arm from fulcrum' }],
  who: 'Giovanni Borelli (1680) · Biomechanics',
  when: 'Limb flexion, extension, and joint motion.',
  limits: 'Most human limbs are third-class levers: muscles pull harder than the load to gain wide, fast tip movement.',
  stack: ['skeleton-support', 'antagonistic-muscles'],
  bonus: 'A small biceps shortening near the elbow swings the hand through a much larger arc.',
  deep: 'Cartilage and synovial fluid cut friction at the fulcrum so joints survive decades of cycles.',
  badge: 'XI.1', vec: 'law'
 },
 {
  id: 'antagonistic-muscles', lesson: 'p1', code: 'XI.1', kind: 'MECHANISM',
  title: 'Antagonistic Muscles',
  plain: 'Muscles can ONLY pull (contract) — they can never push. Therefore skeletal muscles work in opposing antagonistic pairs (flexor and extensor) across every joint.',
  eq: '\\text{Flexor contracts (pulls)} \\;\\&\\; \\text{Extensor relaxes} \\iff \\text{Joint bends}',
  eqp: 'One muscle pulls the joint closed; its opposing partner pulls it back open.',
  sym: [{ s: 'flexor', t: 'bends joint' }, { s: 'extensor', t: 'straightens joint' }],
  who: 'Classical & modern myology',
  when: 'Every reversible limb movement, such as biceps vs triceps or skating stride.',
  limits: 'Without an opposing partner (or elastic recoil), a bent joint stays stuck.',
  stack: ['sliding-filament', 'levers-joints'],
  bonus: 'Repeated maximum contractions deplete local ATP and accumulate fatigue, dropping grip force.',
  deep: 'Reciprocal inhibition in the spinal cord relaxes the antagonist while the agonist fires.',
  badge: 'XI.1', vec: 'mech'
 },
 {
  id: 'sliding-filament', lesson: 'p1', code: 'XI.1', kind: 'MECHANISM',
  title: 'Sliding Filament Theory',
  plain: 'Inside striated muscle sarcomeres, myosin heads bind actin filaments and pull them inward using ATP hydrolysis — filaments slide past each other without shortening themselves.',
  eq: '\\text{Myosin} + \\text{Actin} + \\text{ATP} \\xrightarrow{\\text{Ca}^{2+}} \\text{Sarcomere shortens}',
  eqp: 'ATP-powered myosin cross-bridges ratchet actin filaments toward the sarcomere centre.',
  sym: [{ s: 'Actin/Myosin', t: 'sliding protein filaments' }, { s: 'ATP', t: 'powers cross-bridge release' }],
  who: 'Hugh Huxley & Andrew Huxley (1954)',
  when: 'Every skeletal muscle contraction.',
  limits: 'Without ATP, myosin heads stay locked to actin (rigor).',
  stack: ['antagonistic-muscles'],
  bonus: 'Calcium ions (Ca²⁺) uncover binding sites on actin so contraction starts on cue.',
  deep: 'Light and dark bands under the microscope are overlapping actin and myosin arrays.',
  badge: 'XI.1', vec: 'mech'
 },
 {
  id: 'kidney-filtration', lesson: 'p2', code: 'XI.2', kind: 'MECHANISM',
  title: 'Kidney Filtration & Selective Reabsorption',
  plain: 'Blood enters the glomerulus under pressure, filtering water, urea, salts, and glucose into the nephron. The proximal tubule selectively reabsorbs 100% of glucose and needed solutes back into blood.',
  eq: '\\text{Excretion} = \\text{Filtration} - \\text{Reabsorption} + \\text{Secretion}',
  eqp: 'Healthy urine contains waste (urea) and excess water/salts, but zero glucose.',
  sym: [{ s: 'Glomerulus', t: 'pressure ultrafiltration' }, { s: 'PCT', t: '100% glucose reabsorption' }],
  who: 'William Bowman (1842) & Claude Bernard',
  when: 'Continuous blood cleansing and fluid balance in terrestrial vertebrates.',
  limits: 'If blood glucose exceeds transporter capacity (as in diabetes), glucose spills into urine.',
  stack: ['loop-of-henle', 'blood-glucose-control'],
  bonus: 'Colorimetric dilution calibration curves measure unknown solute concentrations in urine samples.',
  deep: 'Your kidneys filter roughly 180 L of plasma per day and reabsorb ~99% of that water.',
  badge: 'XI.2', vec: 'mech'
 },
 {
  id: 'loop-of-henle', lesson: 'p2', code: 'XI.2', kind: 'MECHANISM',
  title: 'Loop of Henle & Osmoregulation',
  plain: 'The hairpin Loop of Henle builds a steep salt gradient in the kidney medulla; ADH makes the collecting duct permeable to water so dehydrated bodies produce small, concentrated urine.',
  eq: '\\text{Low water} \\to \\uparrow\\text{ADH} \\to \\uparrow\\text{H}_2\\text{O reabsorption} \\to \\text{concentrated urine}',
  eqp: 'ADH opens aquaporins in the collecting duct to conserve water on land.',
  sym: [{ s: 'ADH', t: 'antidiuretic hormone' }, { s: 'Medulla', t: 'hypertonic salt gradient' }],
  who: 'Werner Kuhn & Hans Wirz (1951 · countercurrent multiplier)',
  when: 'Holding water balance across dry land environments.',
  limits: 'Desert mammals evolve extra-long Loops of Henle to concentrate urine far beyond humans.',
  stack: ['kidney-filtration', 'thermoregulation-feedback'],
  bonus: 'Urine colour deepens from pale to amber as ADH conserves water.',
  deep: 'Countercurrent multiplication uses the same opposing-flow physics as fish gills, now for salt and water.',
  badge: 'XI.2', vec: 'mech'
 },
 {
  id: 'thermoregulation-feedback', lesson: 'p3', code: 'XI.3', kind: 'LAW',
  title: 'Thermoregulation & Negative Feedback',
  plain: 'Homeostasis holds internal temperature near a set point (~37 °C) via negative feedback: receptors detect drift, the hypothalamus compares it to the set point, and effectors oppose the change.',
  eq: '\\text{Drift } (\\Delta T) \\to \\text{Receptor} \\to \\text{Control Centre} \\to \\text{Effector } (-\\Delta T)',
  eqp: 'Negative feedback always pushes a drifting variable back toward its set point.',
  sym: [{ s: 'Set point', t: 'target ~37 °C' }, { s: 'Effector', t: 'shiver, sweat, vasodilation/constriction' }],
  who: 'Claude Bernard (1865) & Walter Cannon (1926)',
  when: 'Endotherms holding steady body temperature across hot days and cold nights.',
  limits: 'If feedback is broken or overwhelmed by extreme heat/cold, core temperature runs away.',
  stack: ['metabolic-scaling', 'blood-glucose-control'],
  bonus: 'Countercurrent heat exchangers in legs and flippers keep warm arterial blood from losing heat to cold feet.',
  deep: 'Steady does not mean static — it means dynamic correction around a narrow band.',
  badge: 'XI.3', vec: 'law'
 },
 {
  id: 'metabolic-scaling', lesson: 'p3', code: 'XI.3', kind: 'LAW',
  title: 'Metabolic Scaling (Kleiber’s Law)',
  plain: 'Across mammals from mice to cattle, basal metabolic rate scales roughly with body mass to the 0.75 power — so small endotherms have high SA:V, lose heat fast, and burn far more energy per kilogram.',
  eq: 'BMR \\propto M^{0.75} \\implies \\frac{BMR}{M} \\propto M^{-0.25}',
  eqp: 'Per-kilogram energy demand falls as body mass increases.',
  sym: [{ s: 'BMR', t: 'basal metabolic rate' }, { s: 'M^{0.75}', t: 'three-quarter scaling law' }],
  who: 'Max Kleiber (1932)',
  when: 'Comparing energy and food budgets of small vs large warm-blooded animals.',
  limits: 'Empirical power law; individual species vary with insulation, posture, and activity.',
  stack: ['thermoregulation-feedback', 'square-cube-law'],
  bonus: 'A shrew eats roughly its own body weight daily just to hold core temperature.',
  deep: 'Branching vascular networks help explain why metabolic scaling sits near 0.75 rather than 0.67.',
  badge: 'XI.3', vec: 'law'
 },
 {
  id: 'hormones-receptors', lesson: 'p4', code: 'XI.4', kind: 'MECHANISM',
  title: 'Hormones and Target Receptors',
  plain: 'Endocrine glands secrete hormones into the bloodstream; they travel everywhere but act only on target cells carrying matching shape-specific receptor proteins.',
  eq: '\\text{Gland} \\xrightarrow{\\text{blood}} \\text{Hormone} + \\text{Matching Receptor} \\to \\text{Cell Response}',
  eqp: 'Blood carries the broadcast; complementary receptor shape selects the recipient.',
  sym: [{ s: 'Hormone', t: 'blood-borne chemical signal' }, { s: 'Receptor', t: 'target-specific binding protein' }],
  who: 'William Bayliss & Ernest Starling (1902–1905)',
  when: 'Slow, sustained, body-wide coordination (metabolism, growth, stress, reproduction).',
  limits: 'Mismatched or missing receptors produce zero response even when hormone levels are high.',
  stack: ['blood-glucose-control', 'quorum-sensing'],
  bonus: 'Plants coordinate growth without nerves or blood using chemical hormones like auxin.',
  deep: 'Peptide hormones bind surface receptors; lipid-soluble steroid hormones cross membranes to bind inside.',
  badge: 'XI.4', vec: 'mech'
 },
 {
  id: 'blood-glucose-control', lesson: 'p4', code: 'XI.4', kind: 'MECHANISM',
  title: 'Blood Glucose Negative Feedback',
  plain: 'After a meal, rising blood glucose triggers pancreatic insulin (cells take up glucose & store glycogen). During fasting, glucagon triggers glycogen breakdown to raise blood glucose back to set point.',
  eq: '\\uparrow\\text{Glucose} \\to \\text{Insulin} \\to \\downarrow\\text{Glucose} \\quad | \\quad \\downarrow\\text{Glucose} \\to \\text{Glucagon} \\to \\uparrow\\text{Glucose}',
  eqp: 'Antagonistic hormones insulin and glucagon bracket blood glucose around ~5 mM.',
  sym: [{ s: 'Insulin', t: 'lowers blood glucose' }, { s: 'Glucagon', t: 'raises blood glucose' }],
  who: 'Frederick Banting, Charles Best, Macleod & Collip (1921)',
  when: 'Every meal, fast, and workout.',
  limits: 'Type 1 diabetes lacks insulin; Type 2 involves reduced receptor sensitivity.',
  stack: ['hormones-receptors', 'thermoregulation-feedback'],
  bonus: 'High blood glucose spills past kidney reabsorption, giving a classic diagnostic clue in urine.',
  deep: 'Both insulin and glucagon come from pancreatic islets (beta and alpha cells respectively).',
  badge: 'XI.4', vec: 'mech'
 },
 {
  id: 'quorum-sensing', lesson: 'p4', code: 'XI.4', kind: 'CONCEPT',
  title: 'Quorum Sensing & Plant Auxin',
  plain: 'Cells signal without nerves: bacteria release autoinducer molecules and trigger group behaviours (like bioluminescence) only at high density, while plant auxin redistributes to the shaded side so shoots bend toward light.',
  eq: '[\\text{Autoinducer}] > \\text{Threshold} \\to \\text{Group Gene Switch}',
  eqp: 'Density-dependent bacterial signalling and hormone-driven phototropism.',
  sym: [{ s: 'Quorum', t: 'threshold cell density' }, { s: 'Auxin', t: 'elongates shaded stem cells' }],
  who: 'Charles & Francis Darwin (1880), Frits Went (1928), Bonnie Bassler',
  when: 'Bacterial biofilms/glowing colonies and plant shoots tracking light.',
  limits: 'Covering the seedling tip blocks light detection and stops phototropic bending.',
  stack: ['hormones-receptors'],
  bonus: 'Aliivibrio fischeri bacteria glow inside bobtail squid light organs only when packed densely.',
  deep: 'Auxin loosens cell walls on the shaded side, making those cells elongate faster and curving the shoot toward light.',
  badge: 'XI.4', vec: 'law'
 },
 {
  id: 'hist-anning', lesson: 'p1', code: 'XI.1', kind: 'HISTORY',
  title: 'Early 1800s · Mary Anning & Tiktaalik',
  plain: 'At age twelve, Mary Anning and her brother Joseph uncovered the first identified ichthyosaur at Lyme Regis, proving extinction is real; in 2004 Neil Shubin’s team found Tiktaalik, the fin-to-limb bridge onto land.',
  eq: '\\text{Lyme Regis (1811)} + \\text{Ellesmere Island (2004)} \\to \\text{Vertebrate Fossil Record}',
  eqp: 'Fossil skeletons document both extinction and the transition to land support.',
  sym: [{ s: 'Anning', t: 'marine-reptile fossils' }, { s: 'Tiktaalik', t: 'wrist-like fin & neck' }],
  who: 'Mary Anning (1811) & Neil Shubin’s team (2004–2006)',
  when: 'Foundations of palaeontology and tetrapod evolution.',
  limits: 'Fossilisation is rare and favours hard skeletons over soft tissues.',
  stack: ['skeleton-support'],
  bonus: 'Tiktaalik was predicted by looking specifically in 375-million-year-old freshwater rock strata.',
  deep: 'Anning’s discoveries reshaped geology despite being barred from London’s scientific societies in her lifetime.',
  badge: 'XI.1', vec: 'hist'
 },
 {
  id: 'hist-banting-best', lesson: 'p4', code: 'XI.4', kind: 'HISTORY',
  title: '1921 · Banting & Best Isolate Insulin',
  plain: 'Working in Toronto in 1921, Frederick Banting and Charles Best isolated pancreatic insulin (purified with J. B. Collip), turning fatal Type 1 diabetes into a treatable hormonal condition.',
  eq: '\\text{Pancreatic extract (1921)} \\to \\text{Purified Insulin} \\to \\text{Blood Glucose Restored}',
  eqp: 'First life-saving hormone replacement therapy in modern medicine.',
  sym: [{ s: '1921', t: 'Toronto insulin isolation' }, { s: '1923', t: 'Nobel Prize shared 4 ways' }],
  who: 'Frederick Banting, Charles Best, J. J. R. Macleod & J. B. Collip (1921)',
  when: 'Landmark breakthrough in endocrinology.',
  limits: 'Early animal-extracted insulin was later replaced by recombinant human insulin made by engineered bacteria.',
  stack: ['blood-glucose-control', 'hormones-receptors'],
  bonus: 'Banting split his 1923 Nobel money with Best, and Macleod split his with Collip.',
  deep: 'The patent for insulin was sold to the University of Toronto for $1 so patients could afford it.',
  badge: 'XI.4', vec: 'hist'
 },
 {
  id: 'resting-potential', lesson: 'q1', code: 'XII.1', kind: 'LAW',
  title: 'Resting Potential',
  plain: 'An unstimulated neurone maintains an electrical voltage of about −70 mV across its membrane (inside negative) using the Na⁺/K⁺ ATPase pump and selective K⁺ leak channels.',
  eq: 'V_{\\text{rest}} \\approx -70\\text{ mV} \\quad (3\\text{ Na}^+\\text{ out},\\; 2\\text{ K}^+\\text{ in})',
  eqp: 'Ion gradients charge the neurone membrane like a ready battery.',
  sym: [{ s: '-70 mV', t: 'resting membrane voltage' }, { s: 'Na+/K+', t: 'ATP-driven ion pump' }],
  who: 'Alan Hodgkin & Andrew Huxley (1952)',
  when: 'Every excitable neurone waiting for a stimulus.',
  limits: 'Flattening Na⁺/K⁺ gradients (e.g., ATP depletion or toxins) destroys excitability.',
  stack: ['action-potential', 'threshold-all-or-nothing'],
  bonus: 'The resting neurone burns ATP continuously just to stay ready to fire in a millisecond.',
  deep: 'Squid giant axons (~0.5 mm wide) let Hodgkin and Huxley thread microelectrodes directly inside.',
  badge: 'XII.1', vec: 'law'
 },
 {
  id: 'action-potential', lesson: 'q1', code: 'XII.1', kind: 'MECHANISM',
  title: 'Action Potential',
  plain: 'When membrane voltage crosses threshold (~−55 mV), voltage-gated Na⁺ channels fly open (depolarisation to +40 mV), then K⁺ channels open (repolarisation) to reset the spike.',
  eq: '-70\\text{ mV} \\xrightarrow{\\text{Na}^+\\text{ in}} +40\\text{ mV} \\xrightarrow{\\text{K}^+\\text{ out}} -70\\text{ mV}',
  eqp: 'A self-propagating ~1–2 ms wave of ion-channel opening down the axon.',
  sym: [{ s: 'Na+ in', t: 'depolarisation spike' }, { s: 'K+ out', t: 'repolarisation reset' }],
  who: 'Alan Hodgkin & Andrew Huxley (1952 · Nobel 1963)',
  when: 'Rapid electrical signalling along axons.',
  limits: 'The brief refractory period enforces one-way travel and caps maximum firing frequency.',
  stack: ['resting-potential', 'myelin-speed'],
  bonus: 'An action potential never fades with distance — it regenerates full amplitude at every node.',
  deep: 'Tetrodotoxin (pufferfish venom) blocks voltage-gated Na⁺ channels, halting action potentials.',
  badge: 'XII.1', vec: 'mech'
 },
 {
  id: 'threshold-all-or-nothing', lesson: 'q1', code: 'XII.1', kind: 'LAW',
  title: 'Threshold & All-or-Nothing Rule',
  plain: 'Below threshold (~−55 mV) no spike fires; above threshold every action potential has the exact same amplitude (+40 mV). Stronger stimuli are coded by higher firing FREQUENCY, never bigger spikes.',
  eq: 'V < V_{\\text{thresh}} \\Rightarrow 0 \\quad | \\quad V \\ge V_{\\text{thresh}} \\Rightarrow \\text{Full Spike (rate } \\propto \\text{intensity)}',
  eqp: 'No half spikes — stimulus intensity is encoded as spike frequency (Hz).',
  sym: [{ s: '-55 mV', t: 'firing threshold' }, { s: 'Hz', t: 'frequency codes strength' }],
  who: 'Edgar Adrian (1926 · Nobel 1932)',
  when: 'All axonal action potentials.',
  limits: 'Graded potentials exist on dendrites/receptors, but axonal spikes are strictly all-or-nothing.',
  stack: ['action-potential', 'summation'],
  bonus: 'Like digital 1s and 0s, all-or-nothing spikes resist noise over metre-long axons.',
  deep: 'Maximum firing rate is bounded by the absolute refractory period (~1 ms → ~500–1000 Hz max).',
  badge: 'XII.1', vec: 'law'
 },
 {
  id: 'myelin-speed', lesson: 'q1', code: 'XII.1', kind: 'STRUCTURE',
  title: 'Myelin and Saltatory Conduction',
  plain: 'Fatty myelin sheaths insulate axons, forcing action potentials to jump rapidly from node to node (Nodes of Ranvier) — boosting conduction speed up to ~120 m/s.',
  eq: 'v_{\\text{myelinated}} \\approx 100\\text{ m/s} \\gg v_{\\text{unmyelinated}} \\approx 1\\text{ m/s}',
  eqp: 'Saltatory conduction makes vertebrate nerves compact and blazingly fast.',
  sym: [{ s: 'Myelin', t: 'insulating sheath' }, { s: 'Nodes', t: 'saltatory jump points' }],
  who: 'Ichiji Tasaki & Andrew Huxley',
  when: 'Fast motor, sensory, and escape pathways in vertebrates.',
  limits: 'Demyelinating diseases (like MS) slow or block nerve conduction.',
  stack: ['action-potential', 'reflex-arc'],
  bonus: 'Without myelin, human motor nerves would need to be as thick as garden hoses to match the same speed.',
  deep: 'Schwann cells wrap peripheral axons; oligodendrocytes wrap CNS axons.',
  badge: 'XII.1', vec: 'law'
 },
 {
  id: 'synapse-neurotransmitters', lesson: 'q2', code: 'XII.2', kind: 'MECHANISM',
  title: 'Synapse and Neurotransmitters',
  plain: 'At a chemical synapse, an arriving spike opens Ca²⁺ channels so vesicles release neurotransmitter across the synaptic cleft; molecules bind postsynaptic receptors to open ion channels.',
  eq: '\\text{Spike} \\to \\text{Ca}^{2+}\\text{ in} \\to \\text{Neurotransmitter} \\xrightarrow{\\text{cleft}} \\text{Receptor}',
  eqp: 'Electrical → chemical → electrical handoff ensures one-way, tunable signalling.',
  sym: [{ s: 'Cleft', t: '~20 nm synaptic gap' }, { s: 'NT', t: 'chemical messenger (e.g., ACh)' }],
  who: 'Charles Sherrington (1897) & Otto Loewi (1921)',
  when: 'Junctions between neurones and at neuromuscular junctions.',
  limits: 'Blocking neurotransmitter release or receptors halts transmission across the gap.',
  stack: ['summation', 'hist-loewi'],
  bonus: 'Enzymes (like acetylcholinesterase) rapidly clear the cleft so the synapse can fire again cleanly.',
  deep: 'Chemical synapses add a ~0.5 ms delay, traded for massive computational flexibility.',
  badge: 'XII.2', vec: 'mech'
 },
 {
  id: 'summation', lesson: 'q2', code: 'XII.2', kind: 'MECHANISM',
  title: 'Excitatory, Inhibitory & Summation',
  plain: 'Postsynaptic neurones integrate incoming excitatory (+, EPSP) and inhibitory (−, IPSP) inputs across space and time; the cell fires an action potential only if the net sum crosses threshold.',
  eq: '\\sum \\text{EPSP} + \\sum \\text{IPSP} \\ge V_{\\text{thresh}} \\implies \\text{Fire}',
  eqp: 'Every neurone acts as a tiny decision gate summing “go” and “stop” cues.',
  sym: [{ s: 'EPSP (+)', t: 'depolarising push' }, { s: 'IPSP (−)', t: 'hyperpolarising brake' }],
  who: 'Charles Sherrington & John Eccles',
  when: 'Information processing across every brain and spinal circuit.',
  limits: 'Strong inhibition can silence a neurone even when excitatory inputs are active.',
  stack: ['synapse-neurotransmitters', 'threshold-all-or-nothing'],
  bonus: 'Like drummers waiting for aligned cues: one tap isn’t enough, but three aligned taps cross threshold.',
  deep: 'Spatial summation combines simultaneous synapses; temporal summation stacks rapid pulses from one synapse.',
  badge: 'XII.2', vec: 'mech'
 },
 {
  id: 'sensory-receptors', lesson: 'q3', code: 'XII.3', kind: 'STRUCTURE',
  title: 'Sensory Receptors (Transducers)',
  plain: 'Specialised sensory receptors convert specific physical or chemical stimuli (light, pressure, heat, sound, chemicals) into electrical nerve impulses.',
  eq: '\\text{Specific Stimulus} \\xrightarrow{\\text{Receptor}} \\text{Generator Potential} \\to \\text{Action Potentials}',
  eqp: 'Each receptor is tuned to one form of energy; the brain reads which wire fired.',
  sym: [{ s: 'Transducer', t: 'stimulus → voltage' }, { s: 'Specificity', t: 'Müller’s law of nerve energies' }],
  who: 'Johannes Peter Müller (1826)',
  when: 'Vision, hearing, touch, balance, pain, and chemoreception.',
  limits: 'Pressing on your closed eyeball triggers light flashes because optic-nerve impulses always read as light.',
  stack: ['blind-spot', 'reflex-arc'],
  bonus: 'Receptors adapt to constant unchanging stimuli (like clothes on your skin) so new changes stand out.',
  deep: 'Rod cells detect dim light; cone cells detect colour in bright light.',
  badge: 'XII.3', vec: 'law'
 },
 {
  id: 'blind-spot', lesson: 'q3', code: 'XII.3', kind: 'CONCEPT',
  title: 'The Blind Spot & Brain Editing',
  plain: 'Where the optic nerve exits the retina there are zero photoreceptors — creating a blind spot in each eye that your brain seamlessly fills in from surrounding context.',
  eq: '\\text{Optic Disc (0 rods/cones)} \\to \\text{Brain Interpolation}',
  eqp: 'You never see the hole in your visual field because your brain edits the picture live.',
  sym: [{ s: 'Optic disc', t: 'nerve exit, no receptors' }, { s: 'CNS fill', t: 'active visual editing' }],
  who: 'Edme Mariotte (1668)',
  when: 'Demonstrated with the classic cross-and-dot single-eye test.',
  limits: 'Both eyes open overlap fields so one eye covers the other’s blind spot.',
  stack: ['sensory-receptors'],
  bonus: 'Octopus and squid eyes wire the nerve BEHIND the retina, so cephalopods have no blind spot!',
  deep: 'Perception is active CNS reconstruction, not a passive camera feed.',
  badge: 'XII.3', vec: 'law'
 },
 {
  id: 'reflex-arc', lesson: 'q3', code: 'XII.3', kind: 'MECHANISM',
  title: 'Spinal Reflex Arc',
  plain: 'A reflex arc routes danger signals directly through the spinal cord (Receptor → Sensory neurone → Relay neurone → Motor neurone → Effector) for millisecond protection before conscious thought.',
  eq: '\\text{Receptor} \\to \\text{Sensory} \\to \\text{Spinal Relay} \\to \\text{Motor} \\to \\text{Muscle}',
  eqp: 'Short spinal loop beats conscious brain reaction time by hundreds of milliseconds.',
  sym: [{ s: 'Spinal cord', t: 'fast shortcut relay' }, { s: 'Effector', t: 'muscle jerks hand back' }],
  who: 'Charles Sherrington & Santiago Ramón y Cajal',
  when: 'Touching a hot lamp, knee-jerk stretch, pupil constriction.',
  limits: 'Breaking any link (receptor, sensory nerve, synapse, motor nerve, or muscle) abolishes the reflex.',
  stack: ['myelin-speed', 'sensory-receptors'],
  bonus: 'Your hand pulls off a hot lamp BEFORE the pain signal finishes reaching your conscious cortex.',
  deep: 'Cajal’s neuron doctrine proved the nervous system is built from discrete cells linked at synapses.',
  badge: 'XII.3', vec: 'mech'
 },
 {
  id: 'innate-learned-behaviour', lesson: 'q4', code: 'XII.4', kind: 'CONCEPT',
  title: 'Innate vs Learned Behaviour',
  plain: 'Innate behaviours are genetically wired and triggered automatically by sign stimuli (like gull chicks pecking a red bill spot); learned behaviours modify neural circuits through experience (plasticity).',
  eq: '\\text{Innate (sign stimulus)} \\quad \\text{vs} \\quad \\text{Learned (experience + plasticity)}',
  eqp: 'Survival combines pre-wired instincts with adaptable learned strategies.',
  sym: [{ s: 'Innate', t: 'built-in reflex/fixed pattern' }, { s: 'Learned', t: 'shaped by experience' }],
  who: 'Niko Tinbergen, Konrad Lorenz & Karl von Frisch (Nobel 1973)',
  when: 'Animal foraging, escape, choice-chamber taxes, and skilled play.',
  limits: 'Most complex animal behaviours blend innate wiring with learned fine-tuning.',
  stack: ['habituation', 'circadian-rhythm'],
  bonus: 'Woodlice gather in the damp side of a choice chamber via simple innate kinesis/taxis rules.',
  deep: 'W. D. Hamilton (1964) also showed how kin selection favours altruistic behaviour toward genetic relatives.',
  badge: 'XII.4', vec: 'law'
 },
 {
  id: 'habituation', lesson: 'q4', code: 'XII.4', kind: 'MECHANISM',
  title: 'Habituation',
  plain: 'Habituation is a simple form of learning where an animal reduces its response to a repeated, harmless stimulus — saving energy without fatiguing its muscles.',
  eq: '\\text{Repeated harmless cue} \\to \\downarrow\\text{Synaptic response (energy saved)}',
  eqp: 'Unlike muscle fatigue, a novel stimulus immediately restores full response.',
  sym: [{ s: 'Habituation', t: 'learned filtering' }, { s: '≠ Fatigue', t: 'new cue still fires' }],
  who: 'Eric Kandel (Aplysia gill-withdrawal · Nobel 2000)',
  when: 'Ignoring background noise, wind, or harmless taps.',
  limits: 'Distinct from sensory adaptation or muscular fatigue — it occurs at central synapses.',
  stack: ['innate-learned-behaviour', 'synapse-neurotransmitters'],
  bonus: 'A snail stops pulling its antennae in after repeated harmless taps, but still retracts for a new shadow.',
  deep: 'Habituation decreases Ca²⁺ influx at presynaptic terminals, releasing less neurotransmitter.',
  badge: 'XII.4', vec: 'mech'
 },
 {
  id: 'circadian-rhythm', lesson: 'q4', code: 'XII.4', kind: 'LAW',
  title: 'Circadian Rhythm (Internal Clock)',
  plain: 'Living organisms run endogenous ~24-hour biological clocks (controlled in mammals by the hypothalamus SCN and melatonin) that persist even in constant darkness without external cues.',
  eq: 'T_{\\text{free-running}} \\approx 24\\text{ h} \\quad (\\text{reset daily by light})',
  eqp: 'Internal clocks anticipate day/night cycles rather than merely reacting to sunrise.',
  sym: [{ s: '~24 h', t: 'endogenous period' }, { s: 'Light', t: 'daily synchroniser (zeitgeber)' }],
  who: 'Michel Siffre (1962 cave) & Hall, Rosbash, Young (Nobel 2017)',
  when: 'Sleep-wake cycles, hormone pulses, leaf movements, and foraging times.',
  limits: 'Without daily light cues, human free-running clocks drift slightly past 24 hours.',
  stack: ['innate-learned-behaviour'],
  bonus: 'Michel Siffre lived two months underground in 1962 with no clocks and kept a ~24.5-hour sleep rhythm.',
  deep: 'Molecular clock genes form a negative-feedback transcription loop inside individual cells.',
  badge: 'XII.4', vec: 'law'
 },
 {
  id: 'hist-loewi', lesson: 'q2', code: 'XII.2', kind: 'HISTORY',
  title: '1921 · Otto Loewi’s Two Frog Hearts',
  plain: 'Guided by a recurring Easter-night dream in 1921, Otto Loewi slowed one frog heart via its vagus nerve, transferred its bathing fluid to a second heart, and slowed that heart too — proving chemical neurotransmission.',
  eq: '\\text{Heart 1 (vagus)} \\xrightarrow{\\text{fluid (ACh)}} \\text{Heart 2 slows}',
  eqp: 'First direct proof that synapses communicate with chemical neurotransmitters.',
  sym: [{ s: '1921', t: 'Graz dream experiment' }, { s: 'ACh', t: 'first identified neurotransmitter' }],
  who: 'Otto Loewi (1921 · Nobel Prize 1936)',
  when: 'Founding proof of chemical synapses.',
  limits: 'Electrical gap-junction synapses also exist in some fast escape circuits, though chemical synapses dominate.',
  stack: ['synapse-neurotransmitters'],
  bonus: 'Loewi scribbled the design after his first dream, couldn’t decipher his handwriting, and waited for the second dream.',
  deep: 'He initially named the chemical “Vagusstoff” before it was identified as acetylcholine.',
  badge: 'XII.2', vec: 'hist'
 },
 {
  id: 'hist-galvani-volta', lesson: 'q1', code: 'XII.1', kind: 'HISTORY',
  title: '1780s–1800 · Galvani & Volta',
  plain: 'Luigi Galvani saw dead frog legs twitch from electrical sparks and proposed animal electricity; Alessandro Volta argued two metals made the current and invented the battery (1800).',
  eq: '\\text{Galvani (bioelectricity)} \\leftrightarrow \\text{Volta (battery)} \\to \\text{Electrophysiology}',
  eqp: 'Scientific disagreement sparked both modern battery technology and neuroscience.',
  sym: [{ s: 'Galvani', t: 'living nerve electricity' }, { s: 'Volta', t: 'voltaic pile (1800)' }],
  who: 'Luigi Galvani (1780s) & Alessandro Volta (1800)',
  when: 'Birth of bioelectricity.',
  limits: 'Neither knew about ion channels yet — that waited for Hodgkin & Huxley in 1952.',
  stack: ['resting-potential', 'action-potential'],
  bonus: 'The unit “volt” and the verb “galvanise” both come directly from this rivalry.',
  deep: 'Galvani later showed frog legs still twitched when cut nerve touched muscle with zero metal present.',
  badge: 'XII.1', vec: 'hist'
 },
 {
  id: 'dep-nerves-fluid', lesson: 'q1', code: 'XII.1', kind: 'DEPRECATED',
  title: 'DEPRECATED · “Nerves Carry Fluid Like Tiny Pipes”',
  plain: 'For centuries people imagined nerves were hollow tubes squirting “animal spirits” to inflate muscles. In reality, nerves are solid-core axons firing fast electrochemical action potentials.',
  eq: '\\cancel{\\text{Hollow fluid pipes}} \\longrightarrow \\text{Ion-channel action potentials}',
  eqp: 'Retired hydraulic nerve theory replaced by membrane electrochemistry.',
  sym: [{ s: 'FALSE', t: 'hollow fluid pipes' }, { s: 'TRUE', t: 'all-or-nothing electrical spikes' }],
  who: 'Galvani, Helmholtz & Hodgkin–Huxley overturned classical hydraulic nerve theory',
  when: 'Whenever Pip claims fluid pushes muscles.',
  limits: 'Axons do transport proteins slowly inside, but fast signals are electrical ion waves, not fluid pressure.',
  stack: ['action-potential', 'hist-galvani-volta'],
  bonus: 'Jan Swammerdam already tested this in the 1660s by showing a contracting frog muscle does not gain volume!',
  deep: 'Even today, reflexes fire in milliseconds because ion waves outpace fluid flow by orders of magnitude.',
  badge: 'XII.1', vec: 'warn'
 }
]
};
