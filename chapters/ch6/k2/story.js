/* Keep It Alive · VI.2 · Checkpoints — dedicated story panels (v2.12). */
window.KIA_STORY = [
 { n: 1, id: "VI.2 P01", img: "../../../assets/art/ch06/ch06-s2-p01.webp", set: "LAB",
   alt: "Night watch microscopy room: alert console reads DAMAGED CELLS DIVIDING: 7 as irregular dividing cells appear on screen.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · MICROSCOPY ROOM. STATUS: DAMAGED CELLS DIVIDING: 7." },
     { w: "a", who: "{P}", x: "", t: "Wait — seven cells with broken DNA are dividing anyway! Shouldn’t they stop and repair?" },
     { w: "v", who: "MIRA", x: "", t: "Only if their checkpoints are working." }
   ] },
 { n: 2, id: "VI.2 P02", img: "../../../assets/art/ch06/ch06-s2-p02.webp", set: "LAB",
   alt: "Pip argues faster division is always better while Mira compares a calm normal slide against runaway dividing tissue.",
   lines: [
     { w: "f", who: "PIP", x: "tapping the counter", t: "Cells should divide whenever they can! Faster growth is always better!" },
     { w: "v", who: "MIRA", x: "", t: "Compare normal tissue to runaway tissue. Normal cells pause at gates. Runaway cells blow past every red light." }
   ] },
 { n: 3, id: "VI.2 P03", img: "../../../assets/art/ch06/ch06-s2-p03.webp", set: "LAB",
   alt: "Hologram of the cell-cycle ring showing G1, G2, and M checkpoints driven by rising and falling cyclins, with repair or apoptosis exit routes.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Three gates — G1 checks size and DNA damage, G2 checks DNA copying, M checks spindle attachment. Cyclin proteins rise and fall to drive each gate." },
     { w: "a", who: "{P}", x: "", t: "Like a drummer checking the count before the next bar, or the whole song drifts! If a cell can’t fix the damage, it triggers apoptosis." },
     { w: "v", who: "MIRA", x: "", t: "When those checks break, damaged cells keep dividing — that’s cancer." }
   ] },
 { n: 4, id: "VI.2 P04", img: "../../../assets/art/ch06/ch06-s2-p04.webp", set: "HISTORY",
   alt: "1914 Würzburg marine bench: Theodor Boveri studying sea-urchin eggs and chromosome sets.",
   lines: [
     { w: "n", who: "NARRATOR", x: "WÜRZBURG · 1914", t: "Studying sea-urchin eggs, Theodor Boveri discovered that abnormal chromosome sets wreck development — and proposed decades ahead of his time that chromosome errors drive cancer." }
   ] },
 { n: 5, id: "VI.2 P05", img: "../../../assets/art/ch06/ch06-s2-p05.webp", set: "HISTORY",
   alt: "1980s Woods Hole & yeast labs: Hartwell, Nurse, and Hunt’s cyclin-oscillation gel and checkpoint mutant plates.",
   lines: [
     { w: "n", who: "NARRATOR", x: "1970s–1980s · NOBEL 2001", t: "Leland Hartwell and Paul Nurse mapped the checkpoint genes, while Tim Hunt discovered cyclins rising and falling in sea-urchin eggs — earning the 2001 Nobel Prize." }
   ] },
 { n: 6, id: "VI.2 P06", img: "../../../assets/art/ch06/ch06-s2-p06.webp", set: "LAB",
   alt: "{P} and Mira stand at the Checkpoint Inspector console with the cell-cycle ring and tissue monitor.",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Let’s test each checkpoint switch under DNA damage and see what happens when a gate fails." },
     { w: "v", who: "MIRA", x: "", t: "Cells that skip the count don’t stop on their own." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
