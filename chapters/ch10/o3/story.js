/* Keep It Alive · X.3 · The Pump and the Pipes — dedicated story panels + vector overlays (v2.16). */
window.KIA_STORY = [
 { n: 1, id: "X.3 P01", img: "../../../assets/art/ch10/ch10-s3-p01.webp", set: "LAB",
   alt: "Heart specimen jar in front of the tank where the Organism glows unevenly from stalled blood flow.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL PHYSIOLOGY BENCH. STATUS: FLOW: STALLED." },
     { w: "a", who: "{P}", x: "", t: "Gills are picking up oxygen, yet blood is just sloshing back and forth without delivering! How do we drive one-way flow?" },
     { w: "v", who: "MIRA", x: "", t: "A muscular pump, one-way valves, and a closed loop of pipes." }
   ] },
 { n: 2, id: "X.3 P02", img: "../../../assets/art/ch10/ch10-s3-p02.webp", set: "LAB",
   alt: "Pip argues blood ebbs and flows like tides while Mira points at the heart’s one-way valves.",
   lines: [
     { w: "f", who: "PIP", x: "waving back and forth", t: "Blood ebbs and flows like tides — out and back in the same pipes!" },
     { w: "v", who: "MIRA", x: "", t: "Then why did evolution build one-way valves inside the heart and veins?" }
   ] },
 { n: 3, id: "X.3 P03", img: "../../../assets/art/ch10/ch10-s3-p03.webp", set: "LAB",
   alt: "Teal hologram of a heart joined to a closed loop of arteries, capillaries, and veins.",
   overlay: "<svg viewBox=\"0 0 460 96\" width=\"100%\" style=\"display:block;max-height:110px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Closed one-way circulation flow path\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"88\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"230\" y=\"30\" fill=\"#f2b84b\" font-size=\"16\" text-anchor=\"middle\">HEART (Valves) → ARTERIES (High P)</text><text x=\"230\" y=\"56\" fill=\"#3fe0cf\" font-size=\"16\" text-anchor=\"middle\">↓  CAPILLARIES (1-cell exchange)  ↑</text><text x=\"230\" y=\"82\" fill=\"#5be08c\" font-size=\"16\" text-anchor=\"middle\">← VEINS (Valves, return to Heart) ←</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Valves lock flow into one direction: thick arteries carry high-pressure blood out, one-cell-thick capillaries exchange gases and fuel, and valved veins return it." }
   ] },
 { n: 4, id: "X.3 P04", img: "../../../assets/art/ch10/ch10-s3-p04.webp", set: "HISTORY",
   alt: "1628 London study: William Harvey calculating cardiac output with quill and parchment for De Motu Cordis.",
   lines: [
     { w: "n", who: "NARRATOR", x: "LONDON · 1628", t: "In De Motu Cordis, William Harvey multiplied stroke volume by heartbeats in half an hour and proved the heart pumps far more blood than the body holds — blood must circulate." }
   ] },
 { n: 5, id: "X.3 P05", img: "../../../assets/art/ch10/ch10-s3-p05.webp", set: "HISTORY",
   alt: "1661 capillary micrograph closing Harvey’s predicted loop between arteries and veins.",
   lines: [
     { w: "n", who: "NARRATOR", x: "BOLOGNA · 1661", t: "Harvey predicted unseen links between arteries and veins; thirty-three years later, Malpighi’s microscope revealed the capillaries." }
   ] },
 { n: 6, id: "X.3 P06", img: "../../../assets/art/ch10/ch10-s3-p06.webp", set: "LAB",
   alt: "{P} checks wrist pulse beside the stethoscope and heart specimen jar as Mira holds her blank tablet.",
   overlay: "<svg viewBox=\"0 0 460 72\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Key terms: circulation, valves, arteries, veins, capillaries\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"64\" rx=\"8\" fill=\"#081d26\" stroke=\"#f2b84b\" stroke-width=\"2\"/><text x=\"230\" y=\"30\" fill=\"#f2b84b\" font-size=\"16\" text-anchor=\"middle\">CIRCULATION · ONE-WAY VALVES</text><text x=\"230\" y=\"54\" fill=\"#3fe0cf\" font-size=\"16\" text-anchor=\"middle\">ARTERIES · VEINS · CAPILLARIES</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Just like checking recovery heart rate between shifts!" },
     { w: "v", who: "MIRA", x: "", t: "Count it. Harvey did — with arithmetic." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
