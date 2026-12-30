window.KIA_STORY = [
 { n: 1, id: "XI.3 P01", img: "../../../assets/art/ch11/ch11-s3-p01.webp", set: "LAB",
   alt: "Cold night on the savanna deck under lanterns: the Organism shivers on the sand while {P} hugs his arms and Mira watches.",
   overlay: "<svg viewBox=\"0 0 460 76\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Status alert: body temperature drifting\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"68\" rx=\"8\" fill=\"#1a0d12\" stroke=\"#ff6b6b\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#ff6b6b\" font-size=\"16\"><tspan x=\"20\" dy=\"0\">STATUS · BODY TEMP: DRIFTING</tspan><tspan x=\"20\" dy=\"24\">(COLD NIGHT)</tspan></text></svg>",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "SAVANNA DECK AT NIGHT. AIR TEMPERATURE PLUMMETS; ENZYMES SLOW DOWN." },
     { w: "a", who: "{P}", x: "hugging his arms", t: "It’s freezing out here! How does a land body hold 37 °C when the air swings from freezing nights to scorching afternoons?" },
     { w: "v", who: "MIRA", x: "", t: "Measure the drift, compare against a set point, and push back." }
   ] },
 { n: 2, id: "XI.3 P02", img: "../../../assets/art/ch11/ch11-s3-p02.webp", set: "LAB",
   alt: "Pip gestures beside insulated warm-water tubes with thermometers while {P} folds his arms and Mira looks unimpressed.",
   lines: [
     { w: "f", who: "PIP", x: "arms spread wide", t: "Warm-blooded just means always hot, no matter what happens outside!" },
     { w: "a", who: "{P}", x: "", t: "Then why do I shiver on the hockey bench between shifts when the rink gets cold?" }
   ] },
 { n: 3, id: "XI.3 P03", img: "../../../assets/art/ch11/ch11-s3-p03.webp", set: "LAB",
   alt: "Teal hologram of the small land vertebrate showing skin-to-core temperature loop and metabolic scaling.",
   overlay: "<svg viewBox=\"0 0 460 118\" width=\"100%\" style=\"display:block;max-height:132px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Negative feedback loop and Kleiber metabolic scaling graph\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"110\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"20\" y=\"28\" fill=\"#3fe0cf\" font-size=\"16\">NEGATIVE-FEEDBACK LOOP (SET POINT 37 °C)</text><text x=\"20\" y=\"54\" fill=\"#5be08c\" font-size=\"16\">RECEPTOR (SKIN) → HYPOTHALAMUS → EFFECTOR</text><text x=\"20\" y=\"78\" fill=\"#f2b84b\" font-size=\"16\">COLD: SHIVER &amp; CONSTRICT · HOT: SWEAT &amp; DILATE</text><text x=\"20\" y=\"102\" fill=\"#eaf4f4\" font-size=\"16\">KLEIBER SCALING: BMR ∝ M^0.75 (SMALL = FAST)</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Negative feedback: skin and core receptors report drift to the hypothalamus, which fires effectors to oppose it. Small endotherms have huge SA:V, so their metabolic rate scales as M^0.75." }
   ] },
 { n: 4, id: "XI.3 P04", img: "../../../assets/art/ch11/ch11-s3-p04.webp", set: "HISTORY",
   alt: "Paired historical view: Claude Bernard in his lab and Walter Cannon beside a calm cat in a warm box.",
   lines: [
     { w: "n", who: "HISTORY · 19th–20th CENTURY", x: "Bernard & Cannon", t: "Claude Bernard mapped the stable internal environment; Walter Cannon coined “homeostasis” and showed how negative feedback actively corrects every drift." }
   ] },
 { n: 5, id: "XI.3 P05", img: "../../../assets/art/ch11/ch11-s3-p05.webp", set: "HISTORY",
   alt: "1932: Max Kleiber stands between a rat in a glass respiration chamber and a calm cow.",
   lines: [
     { w: "n", who: "HISTORY · 1932", x: "Max Kleiber", t: "Plotting mammals from rats to cattle, Max Kleiber showed basal metabolic rate rises with body mass to the 0.75 power — so small warm-blooded animals burn far more energy per kilogram." }
   ] },
 { n: 6, id: "XI.3 P06", img: "../../../assets/art/ch11/ch11-s3-p06.webp", set: "LAB",
   alt: "{P} smiles beside insulated warm-water tubes wrapped in wool, felt, foil, and twine while Mira logs the payoff.",
   overlay: "<svg viewBox=\"0 0 460 76\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Named terms: negative feedback, set point, thermoregulation\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"68\" rx=\"8\" fill=\"#081d26\" stroke=\"#5be08c\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#5be08c\" font-size=\"16\">NEGATIVE FEEDBACK · SET POINT</text><text x=\"20\" y=\"56\" fill=\"#3fe0cf\" font-size=\"16\">THERMOREGULATION · KLEIBER SCALING</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Cold rink, warm body, and a jacket on the bench — insulation slows heat leak while feedback holds 37 °C!" },
     { w: "v", who: "MIRA", x: "", t: "Steady doesn’t mean still. It means correcting, constantly." }
   ] }
];
KIACH.mountStory(window.KIA_STORY);
