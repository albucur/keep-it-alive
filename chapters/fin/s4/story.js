window.KIA_STORY = [
 { n: 1, id: "F.4 P01", img: "../../../assets/art/fin/fin-s4-p01.webp", set: "LAB",
   alt: "Biodome control room at night: several zones wobble at once through the glass as {P} and Mira watch the console alerts.",
   overlay: "<svg viewBox=\"0 0 460 52\" width=\"100%\" style=\"display:block;max-height:60px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Status: cascade risk\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"44\" rx=\"8\" fill=\"#1a0d12\" stroke=\"#ff6b6b\" stroke-width=\"2\"/><text x=\"20\" y=\"32\" fill=\"#ff6b6b\" font-size=\"16\">STATUS · CASCADE RISK</text></svg>",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "BIODOME CONTROL ROOM, 04:00. OXYGEN, NUTRIENTS, A PREDATOR, AND A KIDNEY WOBBLE AT ONCE." },
     { w: "a", who: "{P}", x: "", t: "Every system at once! If one organ or web link fails, what fails next and in what order?" }
   ] },
 { n: 2, id: "F.4 P02", img: "../../../assets/art/fin/fin-s4-p02.webp", set: "LAB",
   alt: "Pip confidently turns one plain knob on the console while another zone’s glow wobbles and {P} and Mira watch.",
   lines: [
     { w: "f", who: "PIP", x: "turning one knob", t: "Fix one thing and everything else sorts itself out!" },
     { w: "v", who: "MIRA", x: "", t: "Everything is connected to something else. Show me the order." }
   ] },
 { n: 3, id: "F.4 P03", img: "../../../assets/art/fin/fin-s4-p03.webp", set: "LAB",
   alt: "{P} and Mira study a teal hologram of the whole Organism in side view, with a distinct glowing heart and other organs, while the biodome zones show through the curved glass.",
   overlay: "<svg viewBox=\"0 0 460 112\" width=\"100%\" style=\"display:block;max-height:124px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Cascade map across body systems and ecosystem web\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"104\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#3fe0cf\" font-size=\"16\">BODY: Lungs → Blood O₂ → ATP → Kidneys/Nerves</text><text x=\"20\" y=\"60\" fill=\"#f2b84b\" font-size=\"16\">WEB: Decomposers → Producers → O₂ → Consumers</text><text x=\"20\" y=\"90\" fill=\"#5be08c\" font-size=\"16\">FIX ROOT LINK → STABILISE FEEDBACK LOOP</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Cells depend on organs; organs depend on circulation and ATP; the Organism depends on the living web. Predict the cascade, then intervene at the root." }
   ] },
 { n: 4, id: "F.4 P04", img: "../../../assets/art/fin/fin-s4-p04.webp", set: "HISTORY",
   alt: "1953 Chicago laboratory: Stanley Miller and Harold Urey stand beside their glass spark-discharge apparatus.",
   lines: [
     { w: "n", who: "HISTORY · 1953", x: "Miller & Urey", t: "Passing electric sparks through simple early-atmosphere gases, Miller and Urey produced amino acids — showing life’s building blocks can arise from simple chemistry." }
   ] },
 { n: 5, id: "F.4 P05", img: "../../../assets/art/fin/fin-s4-p05.webp", set: "HISTORY",
   alt: "Quiet still life of a sealed glass flask, microscope, and unlabelled sketches: biology’s open frontiers.",
   lines: [
     { w: "n", who: "OPEN QUESTIONS", x: "Frontiers", t: "How lipid vesicles and early RNA first became living cells, why organisms age, how brains make minds, and what the smallest genome is — biology’s greatest invitations remain open." }
   ] },
 { n: 6, id: "F.4 P06", img: "../../../assets/art/fin/fin-s4-p06.webp", set: "LAB",
   alt: "Dawn payoff in the control room: all zones stable through the glass, the Organism thriving, and Mira giving her first full smile to {P}.",
   overlay: "<svg viewBox=\"0 0 460 76\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Dawn: systems thinking, interdependence, feedback across scales\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"68\" rx=\"8\" fill=\"#081d26\" stroke=\"#5be08c\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#5be08c\" font-size=\"16\">SYSTEMS THINKING · INTERDEPENDENCE</text><text x=\"20\" y=\"56\" fill=\"#f2b84b\" font-size=\"16\">FEEDBACK ACROSS SCALES · DAWN ✓ STABLE</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Whole team on the ice for the final minute." },
     { w: "v", who: "MIRA", x: "her first full smile", t: "Alive. And this time, it’s part of something that keeps it alive." }
   ] }
];
KIACH.mountStory(window.KIA_STORY);
