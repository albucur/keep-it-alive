/* Keep It Alive · V.4 · Switches and Typos — dedicated story panels (v2.11). */
window.KIA_STORY = [
 { n: 1, id: "V.4 P01", img: "../../../assets/art/ch05/ch05-s4-p01.webp", set: "LAB",
   alt: "Molecular bay night watch: every daughter cell runs every gene at once as the ATP energy-waste bar spikes red.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · MOLECULAR BAY. STATUS: ENERGY WASTE: HIGH · SPECIALISATION: NONE." },
     { w: "v", who: "MIRA", x: "", t: "Every daughter is building every enzyme all the time — even digesting sugars that aren’t in the tank. The Drain is grinning." },
     { w: "a", who: "{P}", x: "", t: "We don’t need more genes. We need switches." }
   ] },
 { n: 2, id: "V.4 P02", img: "../../../assets/art/ch05/ch05-s4-p02.webp", set: "LAB",
   alt: "Pip holds two different notebooks assuming different cells carry different DNA while Mira compares identical DNA profiles from distinct tissues.",
   lines: [
     { w: "f", who: "PIP", x: "holding two different manuals", t: "Easy — muscle cells and leaf cells must carry totally different DNA recipes!" },
     { w: "v", who: "MIRA", x: "", t: "Check the sequence. Identical DNA in every cell. The difference is which switches are flipped ON." }
   ] },
 { n: 3, id: "V.4 P03", img: "../../../assets/art/ch05/ch05-s4-p03.webp", set: "LAB",
   alt: "Split hologram of the bacterial lac operon: without lactose the repressor blocks RNA polymerase (OFF); with lactose the repressor lifts and transcription runs (ON).",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Look at the lac operon. No lactose? A repressor protein sits on the DNA track and blocks RNA polymerase — zero ATP wasted." },
     { w: "a", who: "{P}", x: "", t: "Lactose arrives, pulls the repressor off, and the lactose-digesting enzymes switch ON — like hockey line changes! Same roster, different unit on the ice." },
     { w: "v", who: "MIRA", x: "", t: "And typos — mutations — aren’t always disasters. Some are silent, some break a switch, and a rare few invent a better play." }
   ] },
 { n: 4, id: "V.4 P04", img: "../../../assets/art/ch05/ch05-s4-p04.webp", set: "HISTORY",
   alt: "1961 Pasteur Institute, Paris: François Jacob and Jacques Monod’s agar plates and operon switch sketches.",
   lines: [
     { w: "n", who: "NARRATOR", x: "PARIS · 1961", t: "François Jacob and Jacques Monod mapped how E. coli flips its lactose-digesting genes on and off — the operon model of gene regulation (1965 Nobel Prize)." }
   ] },
 { n: 5, id: "V.4 P05", img: "../../../assets/art/ch05/ch05-s4-p05.webp", set: "HISTORY",
   alt: "Late-1940s Cold Spring Harbor sunny window bench: Barbara McClintock examining speckled purple-and-gold maize ears beside her microscope.",
   lines: [
     { w: "n", who: "NARRATOR", x: "COLD SPRING HARBOR · 1940s–1950s", t: "Studying speckled maize kernels, Barbara McClintock discovered mobile genetic elements — jumping genes — that move and switch nearby genes on or off." },
     { w: "v", who: "MIRA", x: "", t: "It took thirty-two years for the field to catch up and award her the 1983 Nobel Prize." }
   ] },
 { n: 6, id: "V.4 P06", img: "../../../assets/art/ch05/ch05-s4-p06.webp", set: "LAB",
   alt: "Dawn molecular bay: {P} grins beside the agar switch plates as the Organism’s daughter cells glow uniform and steady, and Mira offers a rare half-smile.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Copied, read, switched. Now it can have daughters that work." },
     { w: "a", who: "{P}", x: "", t: "Let’s test the Switch Plates and predict which colonies light up." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
