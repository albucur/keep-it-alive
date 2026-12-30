window.KIA_STORY = [
 { n: 1, id: "XIII.1 P01", img: "../../../assets/art/ch13/ch13-s1-p01.webp", set: "LAB",
   alt: "Close-up of the translucent Organism’s flank at night: a faint glossy greenish, faceless Spore seeps into a small scrape, while {P} and Mira stand blurred behind.",
   overlay: "<svg viewBox=\"0 0 460 76\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Status alert: breach, alarm off, skin barrier broken\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"68\" rx=\"8\" fill=\"#1a0d12\" stroke=\"#ff6b6b\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#ff6b6b\" font-size=\"16\">STATUS · BREACH · ALARM: OFF</text><text x=\"20\" y=\"56\" fill=\"#eaf4f4\" font-size=\"16\">SKIN BARRIER BROKEN → INVADER ENTERS</text></svg>",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "SAVANNA DECK AT NIGHT. SPORE SLIPS THROUGH A SMALL PALE SCUFF ON THE ORGANISM’S SKIN." },
     { w: "a", who: "{P}", x: "", t: "Invaders got in! What stops them first, and how does the body even notice?" },
     { w: "v", who: "MIRA", x: "", t: "First line: physical and chemical walls. Second: a fast local alarm." }
   ] },
 { n: 2, id: "XIII.1 P02", img: "../../../assets/art/ch13/ch13-s1-p02.webp", set: "LAB",
   alt: "Pip wraps clear cling film loosely around a model limb while {P} points at a stained blood-smear slide under the microscope and Mira looks unimpressed.",
   lines: [
     { w: "f", who: "PIP", x: "wrapping cling film", t: "Skin is just wrapping, like cling film! Tape it shut and we’re fine." },
     { w: "v", who: "MIRA", x: "", t: "Wrapping doesn’t fight back, Pip. Look under the microscope." }
   ] },
 { n: 3, id: "XIII.1 P03", img: "../../../assets/art/ch13/ch13-s1-p03.webp", set: "LAB",
   alt: "{P} and Mira study a teal hologram of a layered skin barrier and defender cells engulfing invading shapes below a breach.",
   overlay: "<svg viewBox=\"0 0 460 112\" width=\"100%\" style=\"display:block;max-height:124px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Barriers, inflammation, and phagocytosis model\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"104\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#3fe0cf\" font-size=\"16\">1. BARRIERS: skin · mucus/cilia · tears · acid</text><text x=\"20\" y=\"60\" fill=\"#f2b84b\" font-size=\"16\">2. INFLAMMATION: histamine → wide vessels</text><text x=\"20\" y=\"90\" fill=\"#5be08c\" font-size=\"16\">3. PHAGOCYTOSIS: white cells engulf &amp; digest</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Damaged cells release chemical alarms; blood flow surges, the area warms and swells, and phagocytes engulf invaders. Fast, general, no memory." }
   ] },
 { n: 4, id: "XIII.1 P04", img: "../../../assets/art/ch13/ch13-s1-p04.webp", set: "HISTORY",
   alt: "1882 Messina seaside laboratory: Élie Metchnikoff bends over a brass microscope inspecting transparent starfish larvae beside a tiny thorn.",
   lines: [
     { w: "n", who: "HISTORY · 1882", x: "Élie Metchnikoff", t: "In Messina, Metchnikoff pushed tiny thorns into transparent starfish larvae and watched mobile cells swarm and engulf them — discovering phagocytosis (1908 Nobel Prize)." }
   ] },
 { n: 5, id: "XIII.1 P05", img: "../../../assets/art/ch13/ch13-s1-p05.webp", set: "HISTORY",
   alt: "1860s Paris laboratory: Louis Pasteur inspects curved swan-neck glass flasks with clear and cloudy broth.",
   lines: [
     { w: "n", who: "HISTORY · 1860s", x: "Louis Pasteur", t: "Pasteur’s swan-neck flasks proved microbes arrive from the environment rather than appearing spontaneously — grounding germ theory and immune defence." }
   ] },
 { n: 6, id: "XIII.1 P06", img: "../../../assets/art/ch13/ch13-s1-p06.webp", set: "LAB",
   alt: "Biosafety bench payoff with stained blood-smear slide under microscope; {P} smiles and Mira holds her blank teal tablet with a rare faint approving look.",
   overlay: "<svg viewBox=\"0 0 460 76\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Named terms: barriers, inflammation, phagocytosis, innate immunity\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"68\" rx=\"8\" fill=\"#081d26\" stroke=\"#5be08c\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#5be08c\" font-size=\"16\">BARRIERS · INFLAMMATION</text><text x=\"20\" y=\"56\" fill=\"#3fe0cf\" font-size=\"16\">PHAGOCYTOSIS · INNATE IMMUNITY</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Defenders blocking the zone entry before anything gets to the net." },
     { w: "v", who: "MIRA", x: "", t: "First line. Fast, general, and it doesn’t remember." }
   ] }
];
KIACH.mountStory(window.KIA_STORY);
