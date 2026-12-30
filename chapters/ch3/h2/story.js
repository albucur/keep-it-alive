/* Keep It Alive · III.2 · The Energy Coin — dedicated story panels (v2.9). */
window.KIA_STORY = [
 { n: 1, id: "III.2 P01", img: "../../../assets/art/ch03/ch03-s2-p01.webp", set: "LAB",
   alt: "Pip aims a heat lamp at the wet-lab tray while Mira watches the stalled uphill pumps and The Drain rejects heat as payment.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · WET LAB BENCH. STATUS: PAYMENT REJECTED: HEAT." },
     { w: "f", who: "PIP", x: "aiming a heat lamp", t: "Energy is energy! Warm the tray up and the pumps will build everything." },
     { w: "v", who: "MIRA", x: "", t: "Try it. The thermometer rises, The Drain shakes his head, and the uphill pump doesn’t budge a millimetre." }
   ] },
 { n: 2, id: "III.2 P02", img: "../../../assets/art/ch03/ch03-s2-p02.webp", set: "LAB",
   alt: "Mira pipettes a single drop of ATP into a vial of firefly luciferase extract as it bursts into golden-amber light while {P} watches.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Now watch what happens when we pipette one drop of ATP into firefly luciferase extract." },
     { w: "a", who: "{P}", x: "", t: "It lit up instantly! No heat lamp, no flame — just chemical glow." },
     { w: "v", who: "MIRA", x: "", t: "Same molecule that powers a firefly’s tail powers every pump and muscle in the Tank." }
   ] },
 { n: 3, id: "III.2 P03", img: "../../../assets/art/ch03/ch03-s2-p03.webp", set: "LAB",
   alt: "Hologram of ATP-ADP reaction coupling: ATP passes a glowing phosphate bead to an uphill membrane pump, driving it forward.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Splitting off ATP’s third phosphate is a downhill reaction. Hand that phosphate directly to a pump — phosphorylation — and the downhill step pays for the uphill job." },
     { w: "a", who: "{P}", x: "", t: "It’s a rechargeable game credit. Earn it from food, spend it on anything, recharge ADP back to ATP." },
     { w: "v", who: "MIRA", x: "", t: "Coupled reactions. One coin, every job." }
   ] },
 { n: 4, id: "III.2 P04", img: "../../../assets/art/ch03/ch03-s2-p04.webp", set: "HISTORY",
   alt: "1929 biochemistry bench with glass flasks, muscle extract, and a brass analytical balance commemorating the independent discovery of ATP.",
   lines: [
     { w: "n", who: "NARRATOR", x: "1929 · GERMANY & USA", t: "In 1929 Karl Lohmann in Germany, and Cyrus Fiske and Yellapragada SubbaRow in the United States, independently isolated ATP from muscle extract." },
     { w: "v", who: "MIRA", x: "", t: "At first nobody realised how big the find was — it looked like just another phosphorus compound in muscle." }
   ] },
 { n: 5, id: "III.2 P05", img: "../../../assets/art/ch03/ch03-s2-p05.webp", set: "HISTORY",
   alt: "1941 study desk: Fritz Lipmann working beside unmarked glass flasks, formulating the universal energy-carrier role of ATP.",
   lines: [
     { w: "n", who: "NARRATOR", x: "1941", t: "Twelve years later, Fritz Lipmann connected the dots: ATP is the cell’s universal energy carrier, linking energy-releasing metabolism to every energy-requiring job." },
     { w: "n", who: "NARRATOR", x: "", t: "His insight earned the 1953 Nobel Prize in Physiology or Medicine." }
   ] },
 { n: 6, id: "III.2 P06", img: "../../../assets/art/ch03/ch03-s2-p06.webp", set: "LAB",
   alt: "{P} and Mira stand ready at the luminometer beside glowing assay vials while Pip holds a dark tube of boiled extract.",
   lines: [
     { w: "f", who: "PIP", x: "holding a dark tube", t: "Wait — I boiled this sample to sterilise it and now it won’t glow even with ATP!" },
     { w: "v", who: "MIRA", x: "", t: "Denatured enzyme, Pip. Step up to the luminometer, {P} — measure the glow, test heat against ATP coupling, and log Pip’s boiled tube." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
