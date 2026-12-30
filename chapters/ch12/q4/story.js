window.KIA_STORY = [
 { n: 1, id: "XII.4 P01", img: "../../../assets/art/ch12/ch12-s4-p01.webp", set: "LAB",
   alt: "The Organism wanders aimlessly between dry sunlit sand and cool damp shelter while {P} and Mira watch the choice monitor.",
   overlay: "<svg viewBox=\"0 0 460 76\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Status alert: decisions random\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"68\" rx=\"8\" fill=\"#1a0d12\" stroke=\"#ff6b6b\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#ff6b6b\" font-size=\"16\"><tspan x=\"20\" dy=\"0\">STATUS · DECISIONS: RANDOM</tspan><tspan x=\"20\" dy=\"24\">(NO SHELTER)</tspan></text></svg>",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "FAST SIGNALS ARE WIRED — NOW THE ORGANISM MUST DECIDE WHERE TO GO AND WHEN." },
     { w: "a", who: "{P}", x: "", t: "It has nerves and senses, yet it’s wandering at random! How do animals pick shelter and keep time?" },
     { w: "v", who: "MIRA", x: "", t: "Built-in wiring, learned filtering, and an internal clock." }
   ] },
 { n: 2, id: "XII.4 P02", img: "../../../assets/art/ch12/ch12-s4-p02.webp", set: "LAB",
   alt: "Pip waves off the choice chamber claiming animals just wander randomly while {P} points at woodlice clustered on the damp side.",
   lines: [
     { w: "f", who: "PIP", x: "shrugging", t: "Animals just wander around randomly and end up wherever!" },
     { w: "a", who: "{P}", x: "pointing at the choice chamber", t: "Then why are ten out of twelve woodlice packed onto the damp side?" }
   ] },
 { n: 3, id: "XII.4 P03", img: "../../../assets/art/ch12/ch12-s4-p03.webp", set: "LAB",
   alt: "{P} and Mira inspect a teal hologram of a habituation drop curve beside a 24-hour circadian rhythm wave.",
   overlay: "<svg viewBox=\"0 0 460 118\" width=\"100%\" style=\"display:block;max-height:132px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Habituation curve and 24-hour circadian rhythm\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"110\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"20\" y=\"28\" fill=\"#3fe0cf\" font-size=\"16\">HABITUATION &amp; CIRCADIAN CLOCK</text><text x=\"20\" y=\"54\" fill=\"#5be08c\" font-size=\"16\">HABITUATION: IGNORE REPEATED HARMLESS CUES</text><text x=\"20\" y=\"78\" fill=\"#f2b84b\" font-size=\"16\">NOVEL CUE STILL FIRES (NOT MUSCLE FATIGUE)</text><text x=\"20\" y=\"102\" fill=\"#eaf4f4\" font-size=\"16\">INTERNAL CLOCK: ~24 h EVEN IN TOTAL DARK</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Innate behaviours fire on sign stimuli; learned plasticity rewrites circuits; habituation filters harmless repeats; and circadian clocks keep ~24-hour rhythms even without sunrise." }
   ] },
 { n: 4, id: "XII.4 P04", img: "../../../assets/art/ch12/ch12-s4-p04.webp", set: "HISTORY",
   alt: "1950s North Sea dunes: Niko Tinbergen tests herring-gull chicks pecking a red spot on a bill model.",
   lines: [
     { w: "n", who: "HISTORY · 1950s", x: "Niko Tinbergen", t: "Niko Tinbergen proved herring-gull chicks instinctively peck at a red spot on the parent’s yellow bill — a pre-wired sign stimulus (shared 1973 Nobel Prize)." }
   ] },
 { n: 5, id: "XII.4 P05", img: "../../../assets/art/ch12/ch12-s4-p05.webp", set: "HISTORY",
   alt: "1962 Scarasson cave: Michel Siffre logs his sleep-wake rhythm underground with no clocks or daylight.",
   lines: [
     { w: "n", who: "HISTORY · 1962 & 1964", x: "Michel Siffre & W. D. Hamilton", t: "Michel Siffre lived two months underground without clocks and kept an internal ~24-hour rhythm. Two years later, W. D. Hamilton explained how kin selection evolves helping relatives." }
   ] },
 { n: 6, id: "XII.4 P06", img: "../../../assets/art/ch12/ch12-s4-p06.webp", set: "LAB",
   alt: "{P} smiles beside the damp-side woodlice chamber while Mira logs Chapter XII’s completion on her tablet.",
   overlay: "<svg viewBox=\"0 0 460 76\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Named terms: innate behaviour, learned behaviour, habituation, circadian rhythm\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"68\" rx=\"8\" fill=\"#081d26\" stroke=\"#5be08c\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#5be08c\" font-size=\"16\">INNATE · LEARNED BEHAVIOUR</text><text x=\"20\" y=\"56\" fill=\"#3fe0cf\" font-size=\"16\">HABITUATION · CIRCADIAN RHYTHM</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Learned plays versus instinctive reactions, and reading an opponent over time!" },
     { w: "v", who: "MIRA", x: "", t: "Behaviour is biology too. Chapter XII is stable — open MIRA ASKS." }
   ] }
];
KIACH.mountStory(window.KIA_STORY);
