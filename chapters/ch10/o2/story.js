/* Keep It Alive · X.2 · Gills and Lungs — dedicated story panels + vector overlays (v2.16). */
window.KIA_STORY = [
 { n: 1, id: "X.2 P01", img: "../../../assets/art/ch10/ch10-s2-p01.webp", set: "LAB",
   alt: "{P} and Mira look worried beside the tank as the larger Organism glows weakly from low oxygen uptake.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL PHYSIOLOGY BENCH. STATUS: O₂ UPTAKE: LOW." },
     { w: "a", who: "{P}", x: "", t: "Water holds thirty times less oxygen than air! How do fish gills pull enough out to power an active body?" },
     { w: "v", who: "MIRA", x: "", t: "Huge folded surface — and the direction the water flows." }
   ] },
 { n: 2, id: "X.2 P02", img: "../../../assets/art/ch10/ch10-s2-p02.webp", set: "LAB",
   alt: "Pip argues flow direction does not matter while {P} prepares to test both directions on the gill bench.",
   lines: [
     { w: "f", who: "PIP", x: "sketching big flaps", t: "Gills just need to be big! Which way the water flows doesn’t matter!" },
     { w: "a", who: "{P}", x: "", t: "Then let’s run water both ways and measure the extraction!" }
   ] },
 { n: 3, id: "X.2 P03", img: "../../../assets/art/ch10/ch10-s2-p03.webp", set: "LAB",
   alt: "Hologram of feathery gill filaments with opposing teal water and amber blood streams.",
   overlay: "<svg viewBox=\"0 0 460 112\" width=\"100%\" style=\"display:block;max-height:126px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Countercurrent flow and O2 extraction readout\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"104\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"20\" y=\"26\" fill=\"#3fe0cf\" font-size=\"16\">COUNTERCURRENT FLOW (≈80% O₂)</text><text x=\"20\" y=\"54\" fill=\"#5be08c\" font-size=\"16\">Water →  100% ···· 70% ···· 40% ···· 15%</text><text x=\"20\" y=\"80\" fill=\"#f2b84b\" font-size=\"16\">Blood ←   80% ···· 55% ···· 25% ····  5%</text><text x=\"20\" y=\"102\" fill=\"#93aeb6\" font-size=\"16\">Gradient ΔO₂ stays positive end to end!</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "In countercurrent flow, water and blood run opposite so an O₂ gradient holds across the entire filament (~80% uptake). On land, lungs hide inside to stay moist." }
   ] },
 { n: 4, id: "X.2 P04", img: "../../../assets/art/ch10/ch10-s2-p04.webp", set: "HISTORY",
   alt: "1661 Bologna microscopy table: Marcello Malpighi examining capillary networks in a frog’s lung.",
   lines: [
     { w: "n", who: "NARRATOR", x: "BOLOGNA · 1661", t: "Marcello Malpighi saw the fine capillary web linking arteries and veins in a frog’s lung — and also spotted the breathing spiracles of insects." }
   ] },
 { n: 5, id: "X.2 P05", img: "../../../assets/art/ch10/ch10-s2-p05.webp", set: "HISTORY",
   alt: "20th-century fish physiology bench demonstrating countercurrent oxygen extraction across gill lamellae.",
   lines: [
     { w: "n", who: "NARRATOR", x: "RESPIRATORY PHYSIOLOGY", t: "Physiologists proved that opposing water and blood flow across fish gill lamellae extracts far more oxygen than same-direction flow ever can." }
   ] },
 { n: 6, id: "X.2 P06", img: "../../../assets/art/ch10/ch10-s2-p06.webp", set: "LAB",
   alt: "Preserved fish with lifted gill cover on the bench tray; {P} smiles as Mira holds her blank teal tablet.",
   overlay: "<svg viewBox=\"0 0 460 72\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Key terms: gas exchange surface, countercurrent exchange, alveoli\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"64\" rx=\"8\" fill=\"#081d26\" stroke=\"#f2b84b\" stroke-width=\"2\"/><text x=\"230\" y=\"30\" fill=\"#f2b84b\" font-size=\"16\" text-anchor=\"middle\">GAS EXCHANGE · COUNTERCURRENT</text><text x=\"230\" y=\"54\" fill=\"#3fe0cf\" font-size=\"16\" text-anchor=\"middle\">MOIST INTERNAL ALVEOLI</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "After a hard shift you’re breathing fast because demand spikes!" },
     { w: "v", who: "MIRA", x: "", t: "And the gill squeezes far more oxygen out of water than you’d expect." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
