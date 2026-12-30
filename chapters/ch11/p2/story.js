window.KIA_STORY = [
 { n: 1, id: "XI.2 P01", img: "../../../assets/art/ch11/ch11-s2-p01.webp", set: "LAB",
   alt: "Dehydrated, wrinkled Organism beside a bone-dry cracked dish on the savanna deck while {P} and Mira look concerned.",
   overlay: "<svg viewBox=\"0 0 460 52\" width=\"100%\" style=\"display:block;max-height:60px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Status alert: water loss high, waste rising\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"44\" rx=\"8\" fill=\"#1a0d12\" stroke=\"#ff6b6b\" stroke-width=\"2\"/><text x=\"20\" y=\"32\" fill=\"#ff6b6b\" font-size=\"16\">STATUS · WATER LOSS: HIGH · WASTE: RISING</text></svg>",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "SAVANNA DECK. DRY AIR DRAINS WATER WHILE NITROGEN WASTE BUILDS." },
     { w: "a", who: "{P}", x: "", t: "It’s drying out fast! How do you flush toxic waste out of blood without losing all your water?" },
     { w: "v", who: "MIRA", x: "", t: "Filter first, then take almost everything good back." }
   ] },
 { n: 2, id: "XI.2 P02", img: "../../../assets/art/ch11/ch11-s2-p02.webp", set: "LAB",
   alt: "Pip tips a tray so water pours off beside the lengthwise kidney specimen while {P} and Mira look unimpressed.",
   lines: [
     { w: "f", who: "PIP", x: "tipping the tray", t: "Just flush the whole tank out with the waste — clean slate!" },
     { w: "v", who: "MIRA", x: "", t: "A terrestrial kidney filters 180 litres a day. Flush it all and you’re dust in ten minutes." }
   ] },
 { n: 3, id: "XI.2 P03", img: "../../../assets/art/ch11/ch11-s2-p03.webp", set: "LAB",
   alt: "{P} and Mira study a teal hologram of a kidney cross-section and its long hairpin Loop of Henle.",
   overlay: "<svg viewBox=\"0 0 460 118\" width=\"100%\" style=\"display:block;max-height:132px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Nephron flow, selective reabsorption and calibration curve\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"110\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"20\" y=\"28\" fill=\"#3fe0cf\" font-size=\"16\">NEPHRON FLOW &amp; CALIBRATION CURVE</text><text x=\"20\" y=\"54\" fill=\"#5be08c\" font-size=\"16\">1. GLOMERULUS: PRESSURE FILTRATION</text><text x=\"20\" y=\"78\" fill=\"#f2b84b\" font-size=\"16\">2. PCT: 100% GLUCOSE REABSORBED</text><text x=\"20\" y=\"102\" fill=\"#eaf4f4\" font-size=\"16\">3. LOOP OF HENLE + ADH → H₂O SAVED</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Pressure filtration pushes small solutes into the nephron; selective reabsorption reclaims 100% of glucose, and the Loop of Henle plus ADH reclaim water." }
   ] },
 { n: 4, id: "XI.2 P04", img: "../../../assets/art/ch11/ch11-s2-p04.webp", set: "HISTORY",
   alt: "1840s Paris: Claude Bernard compares clear and cloudy sample dishes beside calm rabbits.",
   lines: [
     { w: "n", who: "HISTORY · 1840s", x: "Paris", t: "Claude Bernard noticed fasting market rabbits passed clear, acidic urine instead of cloudy plant-eater urine — proving waste is a direct record of internal metabolism." }
   ] },
 { n: 5, id: "XI.2 P05", img: "../../../assets/art/ch11/ch11-s2-p05.webp", set: "HISTORY",
   alt: "Paired historical view: Claude Bernard in Paris and Walter Cannon beside his recording drum.",
   lines: [
     { w: "n", who: "HISTORY · 1865 & 1926", x: "Internal Environment", t: "Bernard named the stable internal fluid bathing every cell (milieu intérieur); Walter Cannon later coined “homeostasis” for the active feedback that holds it steady." }
   ] },
 { n: 6, id: "XI.2 P06", img: "../../../assets/art/ch11/ch11-s2-p06.webp", set: "LAB",
   alt: "{P} smiles beside the kidney specimen and a row of urine tubes deepening from pale to amber while Mira logs the result.",
   overlay: "<svg viewBox=\"0 0 460 76\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Named terms: excretion, osmoregulation, nephron, selective reabsorption\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"68\" rx=\"8\" fill=\"#081d26\" stroke=\"#5be08c\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#5be08c\" font-size=\"16\">EXCRETION · OSMOREGULATION</text><text x=\"20\" y=\"56\" fill=\"#3fe0cf\" font-size=\"16\">NEPHRON · SELECTIVE REABSORPTION</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Just like hydration and electrolytes after a hockey game — when you’re low on water, ADH concentrates the output!" },
     { w: "v", who: "MIRA", x: "", t: "Keep the water, keep the glucose, dump only the waste." }
   ] }
];
KIACH.mountStory(window.KIA_STORY);
