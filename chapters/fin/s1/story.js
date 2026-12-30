window.KIA_STORY = [
 { n: 1, id: "F.1 P01", img: "../../../assets/art/fin/fin-s1-p01.webp", set: "LAB",
   alt: "Tank bench at night: a crowded culture jar thick with growth beside a crashed cloudy jar while {P} and Mira inspect the console.",
   overlay: "<svg viewBox=\"0 0 460 52\" width=\"100%\" style=\"display:block;max-height:60px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Status: population swinging\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"44\" rx=\"8\" fill=\"#1a0d12\" stroke=\"#ff6b6b\" stroke-width=\"2\"/><text x=\"20\" y=\"32\" fill=\"#ff6b6b\" font-size=\"16\">STATUS · POPULATION: SWINGING</text></svg>",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME. THE ORGANISM IS COMPLETE, BUT A TANK POPULATION BOOMS AND CRASHES." },
     { w: "a", who: "{P}", x: "", t: "Why do populations grow so fast and then level off — and how do we count what we can’t see all of?" }
   ] },
 { n: 2, id: "F.1 P02", img: "../../../assets/art/fin/fin-s1-p02.webp", set: "LAB",
   alt: "Pip pours food into an already packed jar insisting populations grow forever while {P} points at the crowded rim and Mira looks unimpressed.",
   lines: [
     { w: "f", who: "PIP", x: "pouring food", t: "Populations grow forever as long as there’s food somewhere!" },
     { w: "v", who: "MIRA", x: "", t: "Somewhere runs out, Pip." }
   ] },
 { n: 3, id: "F.1 P03", img: "../../../assets/art/fin/fin-s1-p03.webp", set: "LAB",
   alt: "{P} and Mira study a teal hologram of a tank filling with organisms until growth slows at carrying capacity K.",
   overlay: "<svg viewBox=\"0 0 460 112\" width=\"100%\" style=\"display:block;max-height:124px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Logistic growth curve, carrying capacity K, and Lincoln index\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"104\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#3fe0cf\" font-size=\"16\">EXPONENTIAL → LOGISTIC S-CURVE (K)</text><text x=\"20\" y=\"60\" fill=\"#f2b84b\" font-size=\"16\">LIMITING RESOURCES SET CARRYING CAPACITY</text><text x=\"20\" y=\"90\" fill=\"#5be08c\" font-size=\"16\">LINCOLN INDEX: N ≈ (M × C) / R</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Abundant resources give exponential growth; limiting space, food, or waste bends it into a logistic curve at carrying capacity K. Mark–release–recapture estimates hidden numbers." }
   ] },
 { n: 4, id: "F.1 P04", img: "../../../assets/art/fin/fin-s1-p04.webp", set: "HISTORY",
   alt: "Early-1930s Moscow laboratory: Georgy Gause stands at the culture shelf holding up two Paramecium tubes to compare, one cloudy and one nearly clear.",
   lines: [
     { w: "n", who: "HISTORY · 1932–1934", x: "Georgy Gause", t: "Growing Paramecium species alone and together in Moscow, Gause proved that two species competing for the exact same limiting niche cannot coexist indefinitely." }
   ] },
 { n: 5, id: "F.1 P05", img: "../../../assets/art/fin/fin-s1-p05.webp", set: "HISTORY",
   alt: "1838 Brussels study: Pierre François Verhulst writes at a wooden desk by window light.",
   lines: [
     { w: "n", who: "HISTORY · 1838", x: "Pierre François Verhulst", t: "Verhulst formulated the logistic equation — describing how population growth slows smoothly as numbers approach carrying capacity." }
   ] },
 { n: 6, id: "F.1 P06", img: "../../../assets/art/fin/fin-s1-p06.webp", set: "LAB",
   alt: "Tank bench payoff with steady culture jars; {P} smiles and Mira holds her blank teal tablet with a rare faint approving look.",
   overlay: "<svg viewBox=\"0 0 460 76\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Named terms: exponential growth, carrying capacity, logistic growth, competition, Lincoln index\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"68\" rx=\"8\" fill=\"#081d26\" stroke=\"#5be08c\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#5be08c\" font-size=\"16\">EXPONENTIAL · LOGISTIC · CARRYING CAPACITY</text><text x=\"20\" y=\"56\" fill=\"#3fe0cf\" font-size=\"16\">COMPETITION · LINCOLN INDEX</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Roster size is limited by ice time." },
     { w: "v", who: "MIRA", x: "", t: "Limits always arrive." }
   ] }
];
KIACH.mountStory(window.KIA_STORY);
