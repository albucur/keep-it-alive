/* Keep It Alive · III.4 · Running on Empty — dedicated story panels (v2.9). */
window.KIA_STORY = [
 { n: 1, id: "III.4 P01", img: "../../../assets/art/ch03/ch03-s4-p01.webp", set: "LAB",
   alt: "Pip looks alarmed as oxygen dips low while Mira points calmly at a sealed yeast flask whose golden balloon is inflating and {P} watches.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · CHASE BAY. STATUS: O₂: LOW · ATP: FALLING." },
     { w: "f", who: "PIP", x: "panicking", t: "No oxygen, no energy — everything stops right now, right?!" },
     { w: "v", who: "MIRA", x: "", t: "Breathe, Pip. Look at the sealed yeast flask. Zero air, and the balloon is still inflating." }
   ] },
 { n: 2, id: "III.4 P02", img: "../../../assets/art/ch03/ch03-s4-p02.webp", set: "LAB",
   alt: "{P}, Mira, and Pip compare an open aerobic yeast flask beside a sealed anaerobic bell jar connected to a gas syringe.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Same yeast, same glucose. Open flask on the left has oxygen; sealed jar on the right has none." },
     { w: "a", who: "{P}", x: "", t: "The sealed jar still produces gas and keeps making ATP — just by burning through sugar way faster." },
     { w: "v", who: "MIRA", x: "", t: "Anaerobic glycolysis plus fermentation. It recycles the electron carriers so glycolysis can keep running without oxygen." }
   ] },
 { n: 3, id: "III.4 P03", img: "../../../assets/art/ch03/ch03-s4-p03.webp", set: "LAB",
   alt: "Split hologram comparing anaerobic backup glycolysis yielding 2 ATP per glucose against the full aerobic mitochondrion yielding about 30 ATP.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Compare the two columns. Without oxygen, the proton dam shuts down — glycolysis alone nets just 2 ATP per glucose." },
     { w: "a", who: "{P}", x: "", t: "With oxygen, the full mitochondrion pulls about 30 ATP from that same single glucose. Fifteen times more!" },
     { w: "v", who: "MIRA", x: "", t: "Fermentation is a thirsty backup generator. In yeast it makes ethanol and CO₂; in sprinting muscle it makes lactate." }
   ] },
 { n: 4, id: "III.4 P04", img: "../../../assets/art/ch03/ch03-s4-p04.webp", set: "HISTORY",
   alt: "1860s Paris laboratory: Louis Pasteur holds a curved swan-neck yeast flask toward daylight from a tall window.",
   lines: [
     { w: "n", who: "NARRATOR", x: "PARIS · 1850s–1860s", t: "Louis Pasteur proved that living yeast cells drive fermentation — and noticed they consume far less sugar per unit of growth when air is present." },
     { w: "n", who: "NARRATOR", x: "1897 · BUCHNER", t: "Later, Eduard Buchner crushed yeast into cell-free juice and showed it still fermented sugar — proving fermentation is chemistry run by enzymes." }
   ] },
 { n: 5, id: "III.4 P05", img: "../../../assets/art/ch03/ch03-s4-p05.webp", set: "HISTORY",
   alt: "1907 Cambridge physiology bench with brass kymograph and respiration glassware where Fletcher and Hopkins studied muscle lactic acid.",
   lines: [
     { w: "n", who: "NARRATOR", x: "CAMBRIDGE · 1907", t: "Walter Fletcher and Frederick Gowland Hopkins measured contracting muscle under low oxygen and found lactic acid building up rapidly." },
     { w: "v", who: "MIRA", x: "", t: "When oxygen returned, the lactic acid cleared. That’s the chemistry behind the burn at the end of a hard hockey shift." }
   ] },
 { n: 6, id: "III.4 P06", img: "../../../assets/art/ch03/ch03-s4-p06.webp", set: "LAB",
   alt: "Chapter III close: The Organism glows steady emerald-teal in the Tank, {P} grins, Mira shows a rare subtle half-smile, and The Drain frowns at his balanced ledger.",
   lines: [
     { w: "a", who: "{P}", x: "", t: "The backup generator buys minutes, not hours — 2 ATP per glucose instead of 30. And look at The Drain’s face." },
     { w: "v", who: "MIRA", x: "", t: "Ledger balanced. Run the Yeast Respirometer, prove the yield gap, and Chapter III’s power plant is yours." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
