window.KIA_STORY = [
 { n: 1, id: "XII.2 P01", img: "../../../assets/art/ch12/ch12-s2-p01.webp", set: "LAB",
   alt: "A glowing neural pulse stops at a microscopic synaptic gap on the monitor while {P} and Mira inspect the break.",
   overlay: "<svg viewBox=\"0 0 460 76\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Status alert: handoff failing\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"68\" rx=\"8\" fill=\"#1a0d12\" stroke=\"#ff6b6b\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#ff6b6b\" font-size=\"16\"><tspan x=\"20\" dy=\"0\">STATUS · HANDOFF: FAILING</tspan><tspan x=\"20\" dy=\"24\">(SYNAPTIC GAP)</tspan></text></svg>",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "THE ACTION POTENTIAL REACHES THE AXON TIP — AND MEETS A 20-NANOMETRE GAP." },
     { w: "a", who: "{P}", x: "", t: "The two neurones don’t even touch! How does the signal cross the gap?" },
     { w: "v", who: "MIRA", x: "", t: "Switch languages: electricity inside the cell, chemistry across the cleft." }
   ] },
 { n: 2, id: "XII.2 P02", img: "../../../assets/art/ch12/ch12-s2-p02.webp", set: "LAB",
   alt: "Pip holds two wires close together expecting a spark to jump across while {P} and Mira shake their heads.",
   lines: [
     { w: "f", who: "PIP", x: "holding two leads", t: "It’s electricity! The spark just arcs straight across the gap!" },
     { w: "v", who: "MIRA", x: "", t: "If sparks simply jumped, every neurone would be a dumb wire instead of a decision gate." }
   ] },
 { n: 3, id: "XII.2 P03", img: "../../../assets/art/ch12/ch12-s2-p03.webp", set: "LAB",
   alt: "{P} and Mira examine a teal hologram of a chemical synapse with vesicles, receptors, and excitatory vs inhibitory summation.",
   overlay: "<svg viewBox=\"0 0 460 118\" width=\"100%\" style=\"display:block;max-height:132px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Synaptic summation of excitatory and inhibitory inputs\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"110\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"20\" y=\"28\" fill=\"#3fe0cf\" font-size=\"16\">SYNAPSE &amp; SUMMATION GATE</text><text x=\"20\" y=\"54\" fill=\"#5be08c\" font-size=\"16\">EXCITATORY (+EPSP): PUSHES TOWARD −55 mV</text><text x=\"20\" y=\"78\" fill=\"#ff6b6b\" font-size=\"16\">INHIBITORY (−IPSP): PULLS AWAY FROM −55 mV</text><text x=\"20\" y=\"102\" fill=\"#f2b84b\" font-size=\"16\">FIRES ONLY IF ∑(EPSP + IPSP) ≥ THRESHOLD</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Vesicles release neurotransmitter across the cleft. Excitatory (+EPSP) and inhibitory (−IPSP) inputs add together — the next neurone fires only if the sum crosses −55 mV." }
   ] },
 { n: 4, id: "XII.2 P04", img: "../../../assets/art/ch12/ch12-s2-p04.webp", set: "HISTORY",
   alt: "1921 Graz at night: Otto Loewi transfers bathing fluid between two frog-heart chambers.",
   lines: [
     { w: "n", who: "HISTORY · 1921", x: "Otto Loewi (Graz)", t: "After dreaming the experiment twice on Easter weekend, Otto Loewi slowed one frog heart via its vagus nerve, transferred its fluid to a second heart, and slowed that heart too — proving chemical transmission." }
   ] },
 { n: 5, id: "XII.2 P05", img: "../../../assets/art/ch12/ch12-s2-p05.webp", set: "HISTORY",
   alt: "1897: Charles Sherrington at his desk sketching reflex arcs and naming the synapse.",
   lines: [
     { w: "n", who: "HISTORY · 1897", x: "Charles Sherrington", t: "Sherrington named the “synapse” decades before electron microscopes could photograph the cleft, showing how reflexes sum “go” and “stop” signals." }
   ] },
 { n: 6, id: "XII.2 P06", img: "../../../assets/art/ch12/ch12-s2-p06.webp", set: "LAB",
   alt: "{P} taps out drum-cue timing at the bench while Mira logs the green summation trace on her tablet.",
   overlay: "<svg viewBox=\"0 0 460 76\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Named terms: synapse, neurotransmitter, summation\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"68\" rx=\"8\" fill=\"#081d26\" stroke=\"#5be08c\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#5be08c\" font-size=\"16\">SYNAPSE · NEUROTRANSMITTER</text><text x=\"20\" y=\"56\" fill=\"#3fe0cf\" font-size=\"16\">EXCITATORY · INHIBITORY · SUMMATION</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Like a drum section waiting for cues — you only come in when enough go-cues line up over the stop-cues!" },
     { w: "v", who: "MIRA", x: "", t: "Every synapse is a tiny voting booth." }
   ] }
];
KIACH.mountStory(window.KIA_STORY);
