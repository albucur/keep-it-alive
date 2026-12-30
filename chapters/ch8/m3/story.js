/* Keep It Alive · VIII.3 · Tour Inside the Cell — dedicated story panels + cell-comparison overlay (v2.14). */
window.KIA_STORY = [
 { n: 1, id: "VIII.3 P01", img: "../../../assets/art/ch08/ch08-s3-p01.webp", set: "LAB",
   alt: "Night watch EM suite: ATP is abundant now, yet conflicting chemical reactions collide inside the uncompartmentalised cell.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · EM SUITE. STATUS: ATP: ABUNDANT · JOBS: COLLIDING." },
     { w: "a", who: "{P}", x: "", t: "Energy is solved — so why are digestive enzymes chewing up the cell’s own brand-new proteins?" },
     { w: "v", who: "MIRA", x: "", t: "Try running a recycling centre in the middle of a kitchen. Now it needs compartments." }
   ] },
 { n: 2, id: "VIII.3 P02", img: "../../../assets/art/ch08/ch08-s3-p02.webp", set: "LAB",
   alt: "Pip claims compartments are just passive rooms while Mira shows acidic lysosomes separated from neutral protein factories.",
   lines: [
     { w: "f", who: "PIP", x: "sketching empty boxes", t: "Compartments are just rooms! Walls don’t change what happens inside!" },
     { w: "v", who: "MIRA", x: "", t: "Membrane walls maintain local pH, concentrate enzymes, and route cargo — pH 4.8 inside a lysosome right next to pH 7.2 cytosol." }
   ] },
 { n: 3, id: "VIII.3 P03", img: "../../../assets/art/ch08/ch08-s3-p03.webp", set: "LAB",
   alt: "Hologram of eukaryotic organelles by job: nucleus, rough ER, Golgi, vesicles, lysosomes, mitochondria, chloroplasts, cytoskeleton.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Tour by job: nucleus guards DNA; ribosomes & rough ER build proteins; Golgi sorts and ships; lysosomes recycle; mitochondria burn fuel; chloroplasts catch light; cytoskeleton moves cargo." },
     { w: "a", who: "{P}", x: "", t: "Like a drum kit — each drum has its own job, and together it’s one groove!" },
     { w: "v", who: "MIRA", x: "", t: "With a nucleus keeping the score." }
   ] },
 { n: 4, id: "VIII.3 P04", img: "../../../assets/art/ch08/ch08-s3-p04.webp", set: "HISTORY",
   alt: "1838–1839 German microscopy desks: Matthias Schleiden and Theodor Schwann formulating cell theory.",
   lines: [
     { w: "n", who: "NARRATOR", x: "JENA & BERLIN · 1838–1839", t: "Matthias Schleiden and Theodor Schwann established cell theory: all plants and animals are built of cells, the basic unit of life." }
   ] },
 { n: 5, id: "VIII.3 P05", img: "../../../assets/art/ch08/ch08-s3-p05.webp", set: "HISTORY",
   alt: "1950s Rockefeller electron microscopy lab: George Palade tracing secretory proteins from rough ER through Golgi to vesicles.",
   lines: [
     { w: "n", who: "NARRATOR", x: "NEW YORK · 1950s (NOBEL 1974)", t: "George Palade used electron microscopy to map the cell’s postal service — from rough ER to Golgi to secretory vesicles." }
   ] },
 { n: 6, id: "VIII.3 P06", img: "../../../assets/art/ch08/ch08-s3-p06.webp", set: "LAB",
   alt: "{P} and Mira stand ready at the cheek-and-onion staining bench.",
   overlay: "<svg data-nofit=\"1\" viewBox=\"0 0 460 146\" width=\"100%\" style=\"display:block;max-height:166px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Cell comparison monitor: Animal vs Plant Eukaryote\"><rect x=\"4\" y=\"4\" width=\"220\" height=\"138\" rx=\"10\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"114\" y=\"26\" fill=\"#3fe0cf\" font-size=\"16\" text-anchor=\"middle\">ANIMAL CELL</text><circle cx=\"58\" cy=\"56\" r=\"20\" fill=\"#183f52\" stroke=\"#f2b84b\" stroke-width=\"2\"/><text x=\"58\" y=\"62\" fill=\"#f2b84b\" font-size=\"16\" text-anchor=\"middle\">Nuc</text><ellipse cx=\"152\" cy=\"52\" rx=\"34\" ry=\"14\" fill=\"#2d1d16\" stroke=\"#ff6b6b\" stroke-width=\"2\"/><text x=\"152\" y=\"58\" fill=\"#eaf4f4\" font-size=\"16\" text-anchor=\"middle\">Mito</text><text x=\"114\" y=\"102\" fill=\"#93aeb6\" font-size=\"16\" text-anchor=\"middle\"><tspan x=\"114\" dy=\"0\">ER · Golgi</tspan><tspan x=\"114\" dy=\"22\">· Lyso</tspan></text><rect x=\"236\" y=\"4\" width=\"220\" height=\"138\" rx=\"6\" fill=\"#081d26\" stroke=\"#5be08c\" stroke-width=\"3\"/><text x=\"346\" y=\"26\" fill=\"#5be08c\" font-size=\"16\" text-anchor=\"middle\">PLANT CELL</text><circle cx=\"286\" cy=\"56\" r=\"20\" fill=\"#183f52\" stroke=\"#f2b84b\" stroke-width=\"2\"/><text x=\"286\" y=\"62\" fill=\"#f2b84b\" font-size=\"16\" text-anchor=\"middle\">Nuc</text><ellipse cx=\"380\" cy=\"52\" rx=\"36\" ry=\"14\" fill=\"#103624\" stroke=\"#5be08c\" stroke-width=\"2\"/><text x=\"380\" y=\"58\" fill=\"#5be08c\" font-size=\"16\" text-anchor=\"middle\">Chloro</text><text x=\"346\" y=\"102\" fill=\"#93aeb6\" font-size=\"16\" text-anchor=\"middle\"><tspan x=\"346\" dy=\"0\">Wall · Mito</tspan><tspan x=\"346\" dy=\"22\">· Vac</tspan></text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "It didn’t invent a power plant. It moved in with one — and built a city of compartments." },
     { w: "a", who: "{P}", x: "", t: "Let’s stain cheek and onion cells without air bubbles and compare animal and plant compartments!" }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
