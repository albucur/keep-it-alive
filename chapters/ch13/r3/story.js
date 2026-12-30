window.KIA_STORY = [
 { n: 1, id: "XIII.3 P01", img: "../../../assets/art/ch13/ch13-s3-p01.webp", set: "LAB",
   alt: "Savanna deck at night: glossy amber-gold spiky-edged featureless Spore sits beside the dull Organism and a dish of plain white antimicrobial disks while {P} and Mira look concerned.",
   overlay: "<svg viewBox=\"0 0 460 52\" width=\"100%\" style=\"display:block;max-height:60px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Status: resistance rising\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"44\" rx=\"8\" fill=\"#1a0d12\" stroke=\"#ff6b6b\" stroke-width=\"2\"/><text x=\"20\" y=\"32\" fill=\"#ff6b6b\" font-size=\"16\">STATUS · RESISTANCE: RISING</text></svg>",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "SPORE HAS SHIFTED AGAIN. A TREATMENT THAT CLEARED IT BEFORE NOW LEAVES SURVIVORS." },
     { w: "a", who: "{P}", x: "", t: "Why do some infections return in new forms, and why do antibiotics stop working?" }
   ] },
 { n: 2, id: "XIII.3 P02", img: "../../../assets/art/ch13/ch13-s3-p02.webp", set: "LAB",
   alt: "Pip tips a heap of plain white antimicrobial disks onto an agar plate while {P} points at a colony growing inside a clear zone on another plate and Mira looks unimpressed.",
   lines: [
     { w: "f", who: "PIP", x: "dumping disks", t: "Medicines always work if you use enough, and bacteria can’t fight back!" },
     { w: "v", who: "MIRA", x: "", t: "Bacteria don’t fight back, Pip. They evolve." }
   ] },
 { n: 3, id: "XIII.3 P03", img: "../../../assets/art/ch13/ch13-s3-p03.webp", set: "LAB",
   alt: "{P} and Mira study a teal hologram of three agar plates showing bacterial colonies progressively filling clear zones over generations.",
   overlay: "<svg viewBox=\"0 0 460 112\" width=\"100%\" style=\"display:block;max-height:124px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Selection for antibiotic resistance over generations\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"104\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#5be08c\" font-size=\"16\">GEN 1: wide clear zones (most susceptible)</text><text x=\"20\" y=\"60\" fill=\"#f2b84b\" font-size=\"16\">GEN 5: resistant mutants survive inside zone</text><text x=\"20\" y=\"90\" fill=\"#ff6b6b\" font-size=\"16\">GEN 10: selection shifts lawn to resistant</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Variation already exists. Antibiotics wipe out susceptible cells, leaving resistant survivors to multiply — natural selection. Pathogens also mutate surface antigens, so vaccines need updates." }
   ] },
 { n: 4, id: "XIII.3 P04", img: "../../../assets/art/ch13/ch13-s3-p04.webp", set: "HISTORY",
   alt: "1928 London laboratory: Alexander Fleming holds up an agar plate with bacterial colonies and a patch of blue-green mould surrounded by a clear ring.",
   lines: [
     { w: "n", who: "HISTORY · 1928", x: "Alexander Fleming", t: "Fleming noticed a contaminating blue-green mould clearing bacteria around it — leading to penicillin. He later warned that misuse would breed resistant strains." }
   ] },
 { n: 5, id: "XIII.3 P05", img: "../../../assets/art/ch13/ch13-s3-p05.webp", set: "HISTORY",
   alt: "1980s Perth paired scene: Robin Warren examines stomach-biopsy slides at a microscope while Barry Marshall holds a small beaker of cloudy broth.",
   lines: [
     { w: "n", who: "HISTORY · 1984", x: "Marshall & Warren", t: "When critics doubted bacteria could cause stomach gastritis, Barry Marshall drank a broth of Helicobacter pylori himself, developed gastritis, and proved the link (2005 Nobel Prize)." }
   ] },
 { n: 6, id: "XIII.3 P06", img: "../../../assets/art/ch13/ch13-s3-p06.webp", set: "LAB",
   alt: "Biosafety bench payoff: agar plates with clear zones and one resistant colony; teal-rose featureless Spore sits at the edge of the bench; {P} smiles and Mira looks faintly approving.",
   overlay: "<svg viewBox=\"0 0 460 76\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Named terms: antibiotic resistance, selection, antigenic change, infectious disease\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"68\" rx=\"8\" fill=\"#081d26\" stroke=\"#5be08c\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#5be08c\" font-size=\"16\">ANTIBIOTIC RESISTANCE · SELECTION</text><text x=\"20\" y=\"56\" fill=\"#3fe0cf\" font-size=\"16\">ANTIGENIC CHANGE · INFECTIOUS DISEASE</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Like opponents that adapt to your strategy, so you can’t run the same play forever." },
     { w: "v", who: "MIRA", x: "", t: "Use it wisely, or lose it. We win rounds. Never the whole war." }
   ] }
];
KIACH.mountStory(window.KIA_STORY);
