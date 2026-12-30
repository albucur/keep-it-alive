/* Keep It Alive · IX.1 · The Grinder’s Ledger — dedicated story panels + vector overlays (v2.15). */
window.KIA_STORY = [
 { n: 1, id: "IX.1 P01", img: "../../../assets/art/ch09/ch09-s1-p01.webp", set: "LAB",
   alt: "Specimen hall tank: fish lineages are shifting over 20 generations as The Grinder stands beside a closed dark ledger.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL SPECIMEN HALL. STATUS: POPULATION: SHIFTING · GENERATIONS: 20." },
     { w: "a", who: "{P}", x: "", t: "Conditions in the tank changed, and half the lineages shrank while others spread — why do populations shift over generations?" },
     { w: "v", who: "MIRA", x: "", t: "The Grinder keeps the ledger. Let’s check whether skill or luck is moving the numbers." }
   ] },
 { n: 2, id: "IX.1 P02", img: "../../../assets/art/ch09/ch09-s1-p02.webp", set: "LAB",
   alt: "Pip argues struggling fish decide to change while Charlie’s teal hologram gently asks the question behind the question.",
   lines: [
     { w: "f", who: "PIP", x: "tapping the tank glass", t: "The ones that struggle just decide to change, and pass that change on!" },
     { w: "v", who: "CHARLIE", x: "teal hologram flickering", t: "Did they change because they needed to — or did the ones that already fit leave more offspring?" }
   ] },
 { n: 3, id: "IX.1 P03", img: "../../../assets/art/ch09/ch09-s1-p03.webp", set: "LAB",
   alt: "{P} and Mira study a teal hologram of pale and dark moths on bark beside selection vs drift curves.",
   overlay: "<svg viewBox=\"0 0 460 112\" width=\"100%\" style=\"display:block;max-height:126px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Selection vs drift curves and Hardy-Weinberg baseline\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"104\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"20\" y=\"26\" fill=\"#3fe0cf\" font-size=\"16\">SELECTION vs DRIFT · H-W BASELINE</text><line x1=\"24\" y1=\"64\" x2=\"436\" y2=\"64\" stroke=\"#93aeb6\" stroke-width=\"2\" stroke-dasharray=\"6,4\"/><text x=\"432\" y=\"58\" fill=\"#93aeb6\" font-size=\"16\" text-anchor=\"end\">H-W: p+q=1</text><path d=\"M24,84 Q140,70 250,46 T436,28\" fill=\"none\" stroke=\"#5be08c\" stroke-width=\"3\"/><text x=\"34\" y=\"48\" fill=\"#5be08c\" font-size=\"16\">Selection</text><path d=\"M24,64 L96,42 L168,86 L244,50 L328,92 L436,74\" fill=\"none\" stroke=\"#f2b84b\" stroke-width=\"2.5\"/><text x=\"290\" y=\"98\" fill=\"#f2b84b\" font-size=\"16\">Small-N Drift</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Variation already exists and is inherited. Fit variants leave more offspring — that’s natural selection. In small populations, chance alone swings allele frequencies — genetic drift. Hardy–Weinberg is the no-change baseline." }
   ] },
 { n: 4, id: "IX.1 P04", img: "../../../assets/art/ch09/ch09-s1-p04.webp", set: "HISTORY",
   alt: "1858 Malay Archipelago desk: Alfred Russel Wallace writing his natural selection essay while recovering from fever.",
   lines: [
     { w: "n", who: "NARRATOR", x: "MALAY ARCHIPELAGO · 1858", t: "Alfred Russel Wallace deduced natural selection during a fever and mailed his essay to Charles Darwin; their papers were read jointly on 1 July 1858." }
   ] },
 { n: 5, id: "IX.1 P05", img: "../../../assets/art/ch09/ch09-s1-p05.webp", set: "HISTORY",
   alt: "1908 study and 1950s moth trays: Hardy–Weinberg algebra and Kettlewell’s peppered-moth field data.",
   lines: [
     { w: "n", who: "NARRATOR", x: "1908 & 1950s", t: "Hardy and Weinberg established the equilibrium baseline (p² + 2pq + q² = 1), and Kettlewell’s peppered moths showed natural selection shifting frequencies in the wild." }
   ] },
 { n: 6, id: "IX.1 P06", img: "../../../assets/art/ch09/ch09-s1-p06.webp", set: "LAB",
   alt: "{P} smiles beside moth specimen trays as Mira holds her glowing teal tablet.",
   overlay: "<svg viewBox=\"0 0 460 72\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Key terms: natural selection, genetic drift, allele frequency\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"64\" rx=\"8\" fill=\"#081d26\" stroke=\"#f2b84b\" stroke-width=\"2\"/><text x=\"230\" y=\"30\" fill=\"#f2b84b\" font-size=\"16\" text-anchor=\"middle\">NATURAL SELECTION · GENETIC DRIFT</text><text x=\"230\" y=\"54\" fill=\"#3fe0cf\" font-size=\"16\" text-anchor=\"middle\">ALLELE FREQUENCY (p + q = 1)</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Teams that adapt survive the playoffs — but in a tiny league, luck swings things too!" },
     { w: "v", who: "MIRA", x: "", t: "Luck is a force as well. Open the bead bags and measure both." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
