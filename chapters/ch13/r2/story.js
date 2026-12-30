window.KIA_STORY = [
 { n: 1, id: "XIII.2 P01", img: "../../../assets/art/ch13/ch13-s2-p01.webp", set: "LAB",
   alt: "Savanna deck at night: glossy violet featureless Spore returns and hovers near the wary translucent Organism while {P} and Mira watch closely.",
   overlay: "<svg viewBox=\"0 0 460 52\" width=\"100%\" style=\"display:block;max-height:60px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Status: second exposure\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"44\" rx=\"8\" fill=\"#1a1409\" stroke=\"#f2b84b\" stroke-width=\"2\"/><text x=\"20\" y=\"32\" fill=\"#f2b84b\" font-size=\"16\">STATUS · SECOND EXPOSURE</text></svg>",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "ONE WEEK LATER. SPORE RETURNS — BUT THE ORGANISM RECOVERS IN A FRACTION OF THE TIME." },
     { w: "a", who: "{P}", x: "", t: "How do defenders recognise invaders without attacking the body, and why was round two milder?" }
   ] },
 { n: 2, id: "XIII.2 P02", img: "../../../assets/art/ch13/ch13-s2-p02.webp", set: "LAB",
   alt: "Pip resets a row of plain glass tubes while {P} points at small and large sculptural antibody clusters and Mira raises an eyebrow.",
   lines: [
     { w: "f", who: "PIP", x: "resetting tubes", t: "Every infection hits just as hard! The body starts from scratch every single time." },
     { w: "a", who: "{P}", x: "", t: "Then why was the second round over so fast?" }
   ] },
 { n: 3, id: "XIII.2 P03", img: "../../../assets/art/ch13/ch13-s2-p03.webp", set: "LAB",
   alt: "{P} and Mira study a teal hologram of lymphocytes, clonal selection into a cluster, and calm memory cells.",
   overlay: "<svg viewBox=\"0 0 460 112\" width=\"100%\" style=\"display:block;max-height:124px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Clonal selection, memory, and antibody curve\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"104\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#3fe0cf\" font-size=\"16\">CLONAL SELECTION: match → multiply + memory</text><text x=\"20\" y=\"60\" fill=\"#f2b84b\" font-size=\"16\">1ST EXPOSURE: slow lag (~7d), modest peak</text><text x=\"20\" y=\"90\" fill=\"#5be08c\" font-size=\"16\">2ND EXPOSURE: fast (~2d), 10× higher peak</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Lymphocytes carry specific receptors. Matching an antigen triggers clonal selection — effectors plus memory cells. Vaccines train that memory safely without the disease." }
   ] },
 { n: 4, id: "XIII.2 P04", img: "../../../assets/art/ch13/ch13-s2-p04.webp", set: "HISTORY",
   alt: "1796 English country surgery: Edward Jenner stands beside eight-year-old James Phipps while milkmaid Sarah Nelmes shows her hand.",
   lines: [
     { w: "n", who: "HISTORY · 1796", x: "Edward Jenner", t: "Jenner inoculated James Phipps with milder cowpox material from Sarah Nelmes; later smallpox exposure caused no illness — launching vaccination (from Latin vacca, cow)." }
   ] },
 { n: 5, id: "XIII.2 P05", img: "../../../assets/art/ch13/ch13-s2-p05.webp", set: "HISTORY",
   alt: "1950s Melbourne laboratory: Macfarlane Burnet at a desk with microscope and sketches of rounded lymphocytes.",
   lines: [
     { w: "n", who: "HISTORY · 1950s", x: "Macfarlane Burnet", t: "Burnet formulated clonal selection theory: pre-existing matching lymphocytes multiply, while self-reactive clones are deleted to prevent autoimmune attack (1960 Nobel Prize)." }
   ] },
 { n: 6, id: "XIII.2 P06", img: "../../../assets/art/ch13/ch13-s2-p06.webp", set: "LAB",
   alt: "Biosafety bench payoff with sculptural antibody and antigen models; {P} smiles and Mira holds her blank teal tablet with a rare faint approving look.",
   overlay: "<svg viewBox=\"0 0 460 76\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Named terms: adaptive immunity, antigen, antibody, clonal selection, memory, vaccination\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"68\" rx=\"8\" fill=\"#081d26\" stroke=\"#5be08c\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#5be08c\" font-size=\"16\">ADAPTIVE · ANTIGEN · ANTIBODY</text><text x=\"20\" y=\"56\" fill=\"#3fe0cf\" font-size=\"16\">CLONAL SELECTION · MEMORY · VACCINE</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Remembering an opponent’s moves from the last game." },
     { w: "v", who: "MIRA", x: "", t: "The second time, it already knows the play." }
   ] }
];
KIACH.mountStory(window.KIA_STORY);
