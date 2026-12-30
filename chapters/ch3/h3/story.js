/* Keep It Alive · III.3 · The Proton Dam — dedicated story panels (v2.9). */
window.KIA_STORY = [
 { n: 1, id: "III.3 P01", img: "../../../assets/art/ch03/ch03-s3-p01.webp", set: "LAB",
   alt: "Pip holds a steaming mug suggesting warm water as energy storage while Mira gestures at a flat membrane gradient hologram and The Drain watches.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · HOLOGRAM STAGE. STATUS: GRADIENT: FLAT." },
     { w: "f", who: "PIP", x: "holding a steaming mug", t: "Just store food energy as heat! Warm water holds tons of energy." },
     { w: "v", who: "MIRA", x: "", t: "Heat spreads randomly and can’t be aimed. The Drain loves heat. We need stored energy with direction." }
   ] },
 { n: 2, id: "III.3 P02", img: "../../../assets/art/ch03/ch03-s3-p02.webp", set: "LAB",
   alt: "{P} and Mira watch a hologram of electron transport pumps building a dense glowing cyan proton reservoir across the inner mitochondrial membrane.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Electrons pulled from food travel down the electron transport chain — ending at oxygen, the final acceptor." },
     { w: "a", who: "{P}", x: "", t: "And each step pumps positively charged protons across the inner membrane, piling them up on one side." },
     { w: "v", who: "MIRA", x: "", t: "A proton gradient across a tight membrane. You just built a hydroelectric dam." }
   ] },
 { n: 3, id: "III.3 P03", img: "../../../assets/art/ch03/ch03-s3-p03.webp", set: "LAB",
   alt: "{P} and Mira inspect a hologram of cyan protons streaming through a spinning golden ATP synthase rotary turbine, sparking new ATP.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Give those crowded protons one channel back across the wall: ATP synthase." },
     { w: "a", who: "{P}", x: "", t: "The flow literally spins the rotor! Build a dam, let the water run the turbine — except the water is protons." },
     { w: "v", who: "MIRA", x: "", t: "Chemiosmosis. Every turn snaps ADP and phosphate back into warm-gold ATP. Punch a leak in the wall, and the turbine stalls." }
   ] },
 { n: 4, id: "III.3 P04", img: "../../../assets/art/ch03/ch03-s3-p04.webp", set: "HISTORY",
   alt: "1960s Glynn House in Cornwall: Peter Mitchell and Jennifer Moyle working with glass electrodes and pH meters at their private lab bench.",
   lines: [
     { w: "n", who: "NARRATOR", x: "CORNWALL · 1963–1978", t: "Biochemists laughed when Peter Mitchell proposed a proton dam instead of a mystery high-energy chemical intermediate." },
     { w: "v", who: "MIRA", x: "", t: "He resigned from Edinburgh, restored Glynn House as a private laboratory with Jennifer Moyle, measured the pH jump across membranes, and won the 1978 Nobel Prize." }
   ] },
 { n: 5, id: "III.3 P05", img: "../../../assets/art/ch03/ch03-s3-p05.webp", set: "HISTORY",
   alt: "1990s structural biology bench: a brass rotary model of ATP synthase beside geometric X-ray crystal diffraction dots.",
   lines: [
     { w: "n", who: "NARRATOR", x: "1990s · BOYER & WALKER", t: "Decades later, Paul Boyer proposed the rotary binding-change mechanism and John Walker solved the atomic structure by X-ray crystallography." },
     { w: "a", who: "{P}", x: "", t: "It wasn’t just a metaphor — ATP synthase really is a spinning molecular motor." }
   ] },
 { n: 6, id: "III.3 P06", img: "../../../assets/art/ch03/ch03-s3-p06.webp", set: "LAB",
   alt: "{P} and Mira stand at the Proton Dam console as the Organism glows brighter emerald-teal in the Tank behind them.",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Pumps build the pressure, membrane holds the wall, oxygen keeps the chain moving, and the turbine mints ATP." },
     { w: "v", who: "MIRA", x: "", t: "Your console is live. Place the pumps, spin the turbines, and keep the wall leak-free." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
