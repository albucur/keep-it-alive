window.KIA_STORY = [
 { n: 1, id: "XI.4 P01", img: "../../../assets/art/ch11/ch11-s4-p01.webp", set: "LAB",
   alt: "Small translucent land vertebrate Organism lowers its head to a food dish with patchy teal glow while {P} and Mira watch concerned.",
   overlay: "<svg viewBox=\"0 0 460 76\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Status alert: coordination poor, blood glucose high\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"68\" rx=\"8\" fill=\"#1a0d12\" stroke=\"#ff6b6b\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#ff6b6b\" font-size=\"16\"><tspan x=\"20\" dy=\"0\">STATUS · COORDINATION: POOR</tspan><tspan x=\"20\" dy=\"24\">GLUCOSE: HIGH</tspan></text></svg>",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "SAVANNA DECK. POST-MEAL SUGAR FLOODS THE BLOOD AND STAYS HIGH." },
     { w: "a", who: "{P}", x: "", t: "Its organs are acting out of sync! How do distant cells coordinate when there’s no wire connecting them?" },
     { w: "v", who: "MIRA", x: "", t: "Chemical mail — slow, broad, and addressed by receptor shape." }
   ] },
 { n: 2, id: "XI.4 P02", img: "../../../assets/art/ch11/ch11-s4-p02.webp", set: "LAB",
   alt: "Close-up of grass seedlings leaning and curving strongly toward a warm lamp on the right.",
   lines: [
     { w: "f", who: "PIP", x: "off-bench", t: "All body messages travel along nerves — nothing else can send signals!" },
     { w: "v", who: "MIRA", x: "pointing at the seedling tray", t: "Then how does a plant bend toward light with no nerves at all?" }
   ] },
 { n: 3, id: "XI.4 P03", img: "../../../assets/art/ch11/ch11-s4-p03.webp", set: "LAB",
   alt: "Teal hologram of a branching blood vessel carrying glowing hormone messengers to target cells with matching receptors.",
   overlay: "<svg viewBox=\"0 0 460 118\" width=\"100%\" style=\"display:block;max-height:132px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Blood glucose negative-feedback curves: insulin lowers high glucose, glucagon raises low glucose\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"110\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"20\" y=\"28\" fill=\"#3fe0cf\" font-size=\"16\">BLOOD GLUCOSE NEGATIVE FEEDBACK (5 mM)</text><text x=\"20\" y=\"54\" fill=\"#5be08c\" font-size=\"16\">MEAL ↑ GLUCOSE → INSULIN → UPTAKE/GLYCOGEN ↓</text><text x=\"20\" y=\"78\" fill=\"#f2b84b\" font-size=\"16\">FAST ↓ GLUCOSE → GLUCAGON → RELEASE ↑</text><text x=\"20\" y=\"102\" fill=\"#eaf4f4\" font-size=\"16\">RECEPTOR SHAPE SELECTS TARGET CELLS ONLY</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Hormones ride the bloodstream everywhere, but only cells with matching receptors respond. Insulin lowers high glucose; glucagon raises low glucose." }
   ] },
 { n: 4, id: "XI.4 P04", img: "../../../assets/art/ch11/ch11-s4-p04.webp", set: "HISTORY",
   alt: "1921 Toronto lab: Frederick Banting and Charles Best at a bench with flasks, ice, and a calm resting dog.",
   lines: [
     { w: "n", who: "HISTORY · 1902 & 1921", x: "Bayliss, Starling, Banting & Best", t: "Bayliss and Starling discovered secretin (1902) and named hormones (1905). In 1921 Toronto, Banting and Best isolated insulin — transforming diabetes care forever." }
   ] },
 { n: 5, id: "XI.4 P05", img: "../../../assets/art/ch11/ch11-s4-p05.webp", set: "HISTORY",
   alt: "Paired historical view: Charles and Francis Darwin with capped seedlings (1880) and Frits Went with seedlings under a lamp (1928).",
   lines: [
     { w: "n", who: "HISTORY · 1880 & 1928", x: "Darwin, Darwin & Went", t: "Charles and Francis Darwin proved seedling tips sense light; Frits Went isolated auxin (1928), the hormone that elongates shaded cells so shoots bend toward light." }
   ] },
 { n: 6, id: "XI.4 P06", img: "../../../assets/art/ch11/ch11-s4-p06.webp", set: "LAB",
   alt: "Savanna deck payoff: seedling tray bending toward the lamp on the right beside a dish of teal-glowing quorum-sensing bacterial colonies.",
   overlay: "<svg viewBox=\"0 0 460 128\" width=\"100%\" style=\"display:block;max-height:142px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Seedlings bending toward light with arrow and named terms: hormone, receptor, feedback control, quorum sensing\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"120\" rx=\"8\" fill=\"#081d26\" stroke=\"#5be08c\" stroke-width=\"2\"/><path d=\"M 36 86 Q 42 46 84 36\" fill=\"none\" stroke=\"#5be08c\" stroke-width=\"4\"/><polygon points=\"84,30 98,36 84,44\" fill=\"#5be08c\"/><circle cx=\"114\" cy=\"34\" r=\"10\" fill=\"#f2b84b\"/><text x=\"136\" y=\"30\" fill=\"#f2b84b\" font-size=\"16\">SEEDLINGS BEND → LIGHT</text><text x=\"136\" y=\"54\" fill=\"#eaf4f4\" font-size=\"16\">AUXIN ELONGATES SHADED SIDE</text><text x=\"20\" y=\"88\" fill=\"#5be08c\" font-size=\"16\">HORMONE · RECEPTOR · FEEDBACK</text><text x=\"20\" y=\"112\" fill=\"#3fe0cf\" font-size=\"16\">QUORUM SENSING · PHOTOTROPISM</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Adrenaline before a big game, insulin after a meal, auxin bending seedlings toward the lamp, and bacteria glowing only when crowded!" },
     { w: "v", who: "MIRA", x: "", t: "Slow, but it reaches everywhere. Chapter XI is stable — ready for MIRA ASKS." }
   ] }
];
KIACH.mountStory(window.KIA_STORY);
