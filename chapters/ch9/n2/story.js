/* Keep It Alive · IX.2 · Splitting Lineages — dedicated story panels + vector overlays (v2.15). */
window.KIA_STORY = [
 { n: 1, id: "IX.2 P01", img: "../../../assets/art/ch09/ch09-s2-p01.webp", set: "LAB",
   alt: "Divided tank with round golden-orange fish on the left and slender silvery fish on the right; {P} and Mira look puzzled.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL SPECIMEN HALL. STATUS: POPULATIONS: DIVERGING." },
     { w: "a", who: "{P}", x: "", t: "Months after we added the divider, the two fish groups won’t even interbreed anymore. How does one species become two?" },
     { w: "v", who: "MIRA", x: "", t: "Cut gene flow, wait under different pressures, and watch the branches split." }
   ] },
 { n: 2, id: "IX.2 P02", img: "../../../assets/art/ch09/ch09-s2-p02.webp", set: "LAB",
   alt: "Pip argues lookalike animals must be close relatives while Charlie asks whether dolphins and sharks are cousins.",
   lines: [
     { w: "f", who: "PIP", x: "pointing at two streamlined silhouettes", t: "If two animals look alike, they’re close relatives; if they look different, they’re not!" },
     { w: "v", who: "CHARLIE", x: "smiling gently", t: "Dolphins and sharks look remarkably alike. Are they cousins?" }
   ] },
 { n: 3, id: "IX.2 P03", img: "../../../assets/art/ch09/ch09-s2-p03.webp", set: "LAB",
   alt: "Teal branching-tree hologram glowing above fossil slabs on the specimen hall bench.",
   overlay: "<svg viewBox=\"0 0 460 116\" width=\"100%\" style=\"display:block;max-height:130px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Cladogram builder and shared derived feature matrix\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"108\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><line x1=\"32\" y1=\"96\" x2=\"210\" y2=\"28\" stroke=\"#3fe0cf\" stroke-width=\"3\"/><line x1=\"74\" y1=\"80\" x2=\"110\" y2=\"96\" stroke=\"#3fe0cf\" stroke-width=\"2.5\"/><line x1=\"120\" y1=\"62\" x2=\"160\" y2=\"96\" stroke=\"#3fe0cf\" stroke-width=\"2.5\"/><line x1=\"166\" y1=\"45\" x2=\"210\" y2=\"96\" stroke=\"#3fe0cf\" stroke-width=\"2.5\"/><text x=\"24\" y=\"26\" fill=\"#f2b84b\" font-size=\"16\">CLADOGRAM</text><text x=\"236\" y=\"32\" fill=\"#eaf4f4\" font-size=\"16\">Fish ···· [Backbone]</text><text x=\"236\" y=\"58\" fill=\"#eaf4f4\" font-size=\"16\">Amph ··· [+4 Limbs]</text><text x=\"236\" y=\"84\" fill=\"#5be08c\" font-size=\"16\">Bird/Mam [+Amniote]</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Never sort by costume. Read evolutionary kinship from shared derived characters and DNA sequences — each branch point is a common ancestor." }
   ] },
 { n: 4, id: "IX.2 P04", img: "../../../assets/art/ch09/ch09-s2-p04.webp", set: "HISTORY",
   alt: "1837 London study: Darwin’s open notebook showing a branching species tree.",
   lines: [
     { w: "n", who: "NARRATOR", x: "LONDON · 1837", t: "In a pocket notebook in 1837, Charles Darwin sketched a branching tree of species headed by two small words: “I think.”" }
   ] },
 { n: 5, id: "IX.2 P05", img: "../../../assets/art/ch09/ch09-s2-p05.webp", set: "HISTORY",
   alt: "Galápagos field camp on Daphne Major: Peter and Rosemary Grant measuring medium ground finch beaks after the 1977 drought.",
   lines: [
     { w: "n", who: "NARRATOR", x: "GALÁPAGOS · 1973 ONWARD", t: "Peter and Rosemary Grant tracked Darwin’s finches on Daphne Major — after the 1977 drought, surviving finches had deeper beaks on average." }
   ] },
 { n: 6, id: "IX.2 P06", img: "../../../assets/art/ch09/ch09-s2-p06.webp", set: "LAB",
   alt: "{P} smiles beside fossil slabs and vertebrate skeletons as Mira holds her glowing teal tablet.",
   overlay: "<svg viewBox=\"0 0 460 72\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Key terms: speciation, phylogeny, clade, shared derived character\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"64\" rx=\"8\" fill=\"#081d26\" stroke=\"#f2b84b\" stroke-width=\"2\"/><text x=\"230\" y=\"30\" fill=\"#f2b84b\" font-size=\"16\" text-anchor=\"middle\">SPECIATION · PHYLOGENY · CLADE</text><text x=\"230\" y=\"54\" fill=\"#3fe0cf\" font-size=\"16\" text-anchor=\"middle\">SHARED DERIVED CHARACTER</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Like skill trees — branches split, and later upgrades sit on earlier ones!" },
     { w: "v", who: "MIRA", x: "", t: "Read the branches, not the costume. Build the cladogram." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
