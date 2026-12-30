window.KIA_STORY = [
 { n: 1, id: "XII.1 P01", img: "../../../assets/art/ch12/ch12-s1-p01.webp", set: "LAB",
   alt: "A predator shadow sweeps across the savanna deck while the Organism reacts too slowly; {P} and Mira watch the neuro monitor.",
   overlay: "<svg viewBox=\"0 0 460 76\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Status alert: signal delay high\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"68\" rx=\"8\" fill=\"#1a0d12\" stroke=\"#ff6b6b\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#ff6b6b\" font-size=\"16\"><tspan x=\"20\" dy=\"0\">STATUS · SIGNAL DELAY: HIGH</tspan><tspan x=\"20\" dy=\"24\">(TOO SLOW)</tspan></text></svg>",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL NEURO LAB. A SHADOW CROSSES THE DECK; HORMONES ARRIVE SECONDS TOO LATE." },
     { w: "a", who: "{P}", x: "", t: "Danger moves in milliseconds! What carries a signal fast enough to dodge a shadow?" },
     { w: "v", who: "MIRA", x: "", t: "Electricity across living membranes — digital, fast, and all or nothing." }
   ] },
 { n: 2, id: "XII.1 P02", img: "../../../assets/art/ch12/ch12-s1-p02.webp", set: "LAB",
   alt: "Pip holds up rubber tubing insisting nerves carry fluid like pipes while {P} points at the oscilloscope spark.",
   lines: [
     { w: "f", who: "PIP", x: "waving tubing", t: "Nerves carry fluid like tiny pipes, and the fluid inflates muscles!" },
     { w: "a", who: "{P}", x: "", t: "A tiny spark makes a frog leg twitch in milliseconds. Fluid doesn’t spark." }
   ] },
 { n: 3, id: "XII.1 P03", img: "../../../assets/art/ch12/ch12-s1-p03.webp", set: "LAB",
   alt: "{P} and Mira study a teal hologram of a neurone axon with voltage-gated ion channels and an action-potential spike.",
   overlay: "<svg viewBox=\"0 0 460 118\" width=\"100%\" style=\"display:block;max-height:132px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Action potential spike model, threshold and ion flow\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"110\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"20\" y=\"28\" fill=\"#3fe0cf\" font-size=\"16\">ACTION POTENTIAL · ALL-OR-NOTHING</text><text x=\"20\" y=\"54\" fill=\"#f2b84b\" font-size=\"16\">REST −70 mV → THRESHOLD −55 mV</text><text x=\"20\" y=\"78\" fill=\"#5be08c\" font-size=\"16\">Na⁺ IN → +40 mV SPIKE · K⁺ OUT → RESET</text><text x=\"20\" y=\"102\" fill=\"#eaf4f4\" font-size=\"16\">MYELIN: JUMPS NODE-TO-NODE (~100 m/s)</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Cross −55 mV threshold and Na⁺ channels fly open to +40 mV; K⁺ channels reset it. Stronger stimuli fire MORE OFTEN, never taller spikes — and myelin jumps signals node-to-node." }
   ] },
 { n: 4, id: "XII.1 P04", img: "../../../assets/art/ch12/ch12-s1-p04.webp", set: "HISTORY",
   alt: "1780s Bologna: Luigi Galvani and Alessandro Volta debate twitching frog legs beside an electrostatic machine and voltaic pile.",
   lines: [
     { w: "n", who: "HISTORY · 1780s–1800", x: "Galvani & Volta", t: "Galvani’s sparks made frog legs twitch; Volta doubted animal electricity and invented the first battery. Their rivalry launched electrophysiology." }
   ] },
 { n: 5, id: "XII.1 P05", img: "../../../assets/art/ch12/ch12-s1-p05.webp", set: "HISTORY",
   alt: "1952 Plymouth lab: Alan Hodgkin and Andrew Huxley thread microelectrodes into a squid giant axon beside an oscilloscope.",
   lines: [
     { w: "n", who: "HISTORY · 1952", x: "Hodgkin & Huxley", t: "Measuring ion flows inside the squid giant axon, Hodgkin and Huxley cracked the Na⁺/K⁺ mechanism of the action potential (1963 Nobel Prize)." }
   ] },
 { n: 6, id: "XII.1 P06", img: "../../../assets/art/ch12/ch12-s1-p06.webp", set: "LAB",
   alt: "{P} catches a dropped ruler at the bench while Mira logs crisp green action-potential spikes on her tablet.",
   overlay: "<svg viewBox=\"0 0 460 76\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Named terms: resting potential, action potential, threshold, myelin\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"68\" rx=\"8\" fill=\"#081d26\" stroke=\"#5be08c\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#5be08c\" font-size=\"16\">RESTING POTENTIAL · ACTION POTENTIAL</text><text x=\"20\" y=\"56\" fill=\"#3fe0cf\" font-size=\"16\">THRESHOLD (−55 mV) · MYELIN</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "catching the dropped ruler", t: "Goalie reaction time: see the shot, cross threshold, spike down myelinated axons, move!" },
     { w: "v", who: "MIRA", x: "", t: "All or nothing. No half spikes." }
   ] }
];
KIACH.mountStory(window.KIA_STORY);
