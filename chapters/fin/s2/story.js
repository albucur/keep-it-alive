window.KIA_STORY = [
 { n: 1, id: "F.2 P01", img: "../../../assets/art/fin/fin-s2-p01.webp", set: "LAB",
   alt: "Planted tank at night with lights low: small fish hang listless near the surface as {P} and Mira check the dissolved-oxygen probe.",
   overlay: "<svg viewBox=\"0 0 460 52\" width=\"100%\" style=\"display:block;max-height:60px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Status: night oxygen low\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"44\" rx=\"8\" fill=\"#1a0d12\" stroke=\"#ff6b6b\" stroke-width=\"2\"/><text x=\"20\" y=\"32\" fill=\"#ff6b6b\" font-size=\"16\">STATUS · NIGHT O₂: LOW</text></svg>",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "PLANTED TANK, 02:30. OXYGEN DROPS SHARPLY IN THE DARK." },
     { w: "a", who: "{P}", x: "", t: "Why is energy lost at each step of a food chain while matter gets recycled?" }
   ] },
 { n: 2, id: "F.2 P02", img: "../../../assets/art/fin/fin-s2-p02.webp", set: "LAB",
   alt: "Kelp-forest deck at night: Pip traces a circle in the air claiming energy cycles like nutrients while {P} points toward the overhead lamps and Mira looks unimpressed.",
   overlay: "<svg viewBox=\"0 0 460 112\" width=\"100%\" style=\"display:block;max-height:124px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Nutrient and carbon cycle circle versus one-way energy flow\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"104\" rx=\"8\" fill=\"#081d26\" stroke=\"#f2b84b\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#5be08c\" font-size=\"16\">MATTER CYCLES: CO₂ → PLANTS → CONSUMERS</text><text x=\"20\" y=\"58\" fill=\"#5be08c\" font-size=\"16\">   ↺ DECOMPOSERS RETURN CO₂ &amp; MINERALS</text><text x=\"20\" y=\"90\" fill=\"#ff6b6b\" font-size=\"16\">ENERGY: ONE-WAY (LIGHT IN → HEAT LOST)</text></svg>",
   lines: [
     { w: "f", who: "PIP", x: "tracing a circle", t: "Energy cycles round and round like nutrients, so nothing is ever lost!" },
     { w: "v", who: "MIRA", x: "", t: "Then why does every zone need light, every single day?" }
   ] },
 { n: 3, id: "F.2 P03", img: "../../../assets/art/fin/fin-s2-p03.webp", set: "LAB",
   alt: "{P} and Mira study a teal hologram of a food web: producers, herbivores, predators, and decomposers.",
   overlay: "<svg viewBox=\"0 0 460 112\" width=\"100%\" style=\"display:block;max-height:124px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Trophic energy pyramid and day-night oxygen curve\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"104\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#3fe0cf\" font-size=\"16\">TROPHIC FLOW: ~10% PASSED · ~90% HEAT</text><text x=\"20\" y=\"60\" fill=\"#5be08c\" font-size=\"16\">DAY: photosynthesis &gt; respiration → O₂ ↑</text><text x=\"20\" y=\"90\" fill=\"#f2b84b\" font-size=\"16\">NIGHT: respiration only → O₂ ↓</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Producers capture light; at each trophic step ~90% is lost as heat and waste. Carbon and minerals cycle via decomposers — and at night, photosynthesis pauses while respiration keeps using O₂." }
   ] },
 { n: 4, id: "F.2 P04", img: "../../../assets/art/fin/fin-s2-p04.webp", set: "HISTORY",
   alt: "About 1941, Cedar Bog Lake, Minnesota: Raymond Lindeman sits at a wooden lakeside bench with water-sample jars and notebook.",
   lines: [
     { w: "n", who: "HISTORY · 1942", x: "Raymond Lindeman", t: "Mapping Cedar Bog Lake as energy flows between trophic levels, Lindeman founded ecosystem ecology — published in 1942 after initial rejection, months before he died at 26." }
   ] },
 { n: 5, id: "F.2 P05", img: "../../../assets/art/fin/fin-s2-p05.webp", set: "HISTORY",
   alt: "1997 British Columbia forest: Suzanne Simard kneels by birch and Douglas fir saplings examining fungal threads in forest soil.",
   lines: [
     { w: "n", who: "HISTORY · 1997", x: "Suzanne Simard", t: "Using carbon isotopes, Suzanne Simard traced carbon moving underground between paper birch and Douglas fir through shared mycorrhizal fungal networks." }
   ] },
 { n: 6, id: "F.2 P06", img: "../../../assets/art/fin/fin-s2-p06.webp", set: "LAB",
   alt: "Planted tank payoff with lights back on and healthy oxygen bubbles; {P} smiles and Mira looks faintly approving.",
   overlay: "<svg viewBox=\"0 0 460 76\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Named terms: food web, trophic levels, energy flow, nutrient cycles, decomposers\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"68\" rx=\"8\" fill=\"#081d26\" stroke=\"#5be08c\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#5be08c\" font-size=\"16\">FOOD WEB · TROPHIC LEVELS · ENERGY FLOW</text><text x=\"20\" y=\"56\" fill=\"#3fe0cf\" font-size=\"16\">NUTRIENT CYCLES · DECOMPOSERS</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Passing chains lose a little force every time, but the puck keeps moving one way." },
     { w: "v", who: "MIRA", x: "", t: "Energy flows through. Matter goes round." }
   ] }
];
KIACH.mountStory(window.KIA_STORY);
