/* Keep It Alive · X.1 · The Square-Cube Wall — dedicated story panels + vector overlays (v2.16). */
window.KIA_STORY = [
 { n: 1, id: "X.1 P01", img: "../../../assets/art/ch10/ch10-s1-p01.webp", set: "LAB",
   alt: "{P} and Mira watch the larger translucent Organism in the tank develop a dark oxygen-starved centre.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL PHYSIOLOGY BENCH. STATUS: CENTRE: STARVING." },
     { w: "a", who: "{P}", x: "", t: "The Organism grew past a millimetre and its centre went dark! Why did diffusion suddenly stop reaching the middle?" },
     { w: "v", who: "MIRA", x: "", t: "Geometry just caught up with it." }
   ] },
 { n: 2, id: "X.1 P02", img: "../../../assets/art/ch10/ch10-s1-p02.webp", set: "LAB",
   alt: "Pip insists bigger simply means more of the same while Mira points at the darkening core.",
   lines: [
     { w: "f", who: "PIP", x: "waving at the tank", t: "Bigger just means more of the same! It’ll cope like the small ones!" },
     { w: "v", who: "MIRA", x: "", t: "More of the same — but not in the same proportions." }
   ] },
 { n: 3, id: "X.1 P03", img: "../../../assets/art/ch10/ch10-s1-p03.webp", set: "LAB",
   alt: "{P} and Mira compare a teal hologram of a small cube, a larger cube, and a folded frilled sheet.",
   overlay: "<svg viewBox=\"0 0 460 112\" width=\"100%\" style=\"display:block;max-height:126px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"SA:V graph and square-cube ratios\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"104\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"20\" y=\"26\" fill=\"#3fe0cf\" font-size=\"16\">SQUARE-CUBE RATIOS (SA:V = 6/L)</text><text x=\"20\" y=\"54\" fill=\"#5be08c\" font-size=\"16\">1 cm cube: SA=6  V=1  → SA:V = 6:1</text><text x=\"20\" y=\"78\" fill=\"#f2b84b\" font-size=\"16\">2 cm cube: SA=24 V=8  → SA:V = 3:1</text><text x=\"20\" y=\"100\" fill=\"#ff6b6b\" font-size=\"16\">4 cm cube: SA=96 V=64 → SA:V = 1.5:1</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Double linear size: surface grows 4× while volume grows 8×, so SA:V halves. Big bodies stay thin, fold surfaces, and build transport systems." }
   ] },
 { n: 4, id: "X.1 P04", img: "../../../assets/art/ch10/ch10-s1-p04.webp", set: "HISTORY",
   alt: "1638 Florence study: Galileo Galilei comparing slender and thick animal bone sketches in Two New Sciences.",
   lines: [
     { w: "n", who: "NARRATOR", x: "FLORENCE · 1638", t: "In Two New Sciences, Galileo showed that larger animals need proportionally thicker bones because weight grows faster than cross-sectional strength." }
   ] },
 { n: 5, id: "X.1 P05", img: "../../../assets/art/ch10/ch10-s1-p05.webp", set: "HISTORY",
   alt: "Archival cork micrograph from Chapter I paired with multicellular diffusion diagrams, closing the cork cold case.",
   lines: [
     { w: "n", who: "NARRATOR", x: "CORK COLD CASE · CLOSED", t: "Hooke’s tiny cork rooms from Chapter I are explained at last: single cells stay microscopic for the exact same square-cube reason big bodies need transport." }
   ] },
 { n: 6, id: "X.1 P06", img: "../../../assets/art/ch10/ch10-s1-p06.webp", set: "LAB",
   alt: "Cut magenta indicator agar cubes on the bench: small cubes purple throughout, large cubes with pale centres; {P} smiles.",
   overlay: "<svg viewBox=\"0 0 460 72\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Key terms: surface area to volume ratio, diffusion limitation\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"64\" rx=\"8\" fill=\"#081d26\" stroke=\"#f2b84b\" stroke-width=\"2\"/><text x=\"230\" y=\"30\" fill=\"#f2b84b\" font-size=\"16\" text-anchor=\"middle\">SURFACE AREA TO VOLUME RATIO</text><text x=\"230\" y=\"54\" fill=\"#3fe0cf\" font-size=\"16\" text-anchor=\"middle\">DIFFUSION LIMITATION · FOLDING</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Rink math from the tide pool — now for a whole body!" },
     { w: "v", who: "MIRA", x: "", t: "Same trap, bigger stakes. Cut the agar cubes and measure penetration." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
