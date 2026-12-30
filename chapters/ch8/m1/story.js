/* Keep It Alive · VIII.1 · The Energy-per-Gene Wall — dedicated story panels (v2.14). */
window.KIA_STORY = [
 { n: 1, id: "VIII.1 P01", img: "../../../assets/art/ch08/ch08-s1-p01.webp", set: "LAB",
   alt: "Night watch in the electron-microscopy suite: the Organism tries to add 12 new genes while the energy gauge drops red.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · EM SUITE. STATUS: NEW GENES: 12 · ENERGY: INSUFFICIENT." },
     { w: "a", who: "{P}", x: "", t: "Every time the Organism tries to add new machinery, its ATP budget crashes! Why did bacteria stay small and simple for billions of years?" },
     { w: "v", who: "MIRA", x: "", t: "Nothing in evolution is lazy. Something physical is capping them." }
   ] },
 { n: 2, id: "VIII.1 P02", img: "../../../assets/art/ch08/ch08-s1-p02.webp", set: "LAB",
   alt: "Pip claims bacteria are simply lazy while Mira points at the surface-area-to-volume curve on the EM console.",
   lines: [
     { w: "f", who: "PIP", x: "leaning on the bench", t: "Bacteria are simple because they’re lazy! They just never bothered to get complicated!" },
     { w: "v", who: "MIRA", x: "", t: "Remember Chapter I’s surface-to-volume wall, Pip? Bacteria make ATP on their outer plasma membrane." }
   ] },
 { n: 3, id: "VIII.1 P03", img: "../../../assets/art/ch08/ch08-s1-p03.webp", set: "LAB",
   alt: "Hologram comparing a tiny bacterium with outer-membrane ATP synthesis to a larger cell whose outer membrane cannot power a bigger genome.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Grow a bacterium 10× wider and volume jumps 1,000× while outer membrane grows only 100×. Energy per gene plunges." },
     { w: "a", who: "{P}", x: "", t: "Small rink, not many plays! So how did complex life ever break the ceiling?" },
     { w: "v", who: "MIRA", x: "", t: "Not by growing alone. By partnering." }
   ] },
 { n: 4, id: "VIII.1 P04", img: "../../../assets/art/ch08/ch08-s1-p04.webp", set: "HISTORY",
   alt: "1967 desk: Lynn Margulis beside a stack of fifteen journal rejection letters and her published endosymbiosis paper.",
   lines: [
     { w: "n", who: "NARRATOR", x: "BOSTON · 1967", t: "Lynn Margulis submitted “On the Origin of Mitosing Cells” to at least fifteen journals before it was accepted — proposing that complex cells were born from bacterial partnerships." }
   ] },
 { n: 5, id: "VIII.1 P05", img: "../../../assets/art/ch08/ch08-s1-p05.webp", set: "HISTORY",
   alt: "2010 biophysics desk: Nick Lane and William Martin’s energy-per-gene comparison charts for prokaryotes vs eukaryotes.",
   lines: [
     { w: "n", who: "NARRATOR", x: "LONDON & DÜSSELDORF · 2010", t: "Nick Lane and William Martin calculated the energy budget: internalised mitochondria gave eukaryotes thousands of times more energy per gene than any bacterium." }
   ] },
 { n: 6, id: "VIII.1 P06", img: "../../../assets/art/ch08/ch08-s1-p06.webp", set: "LAB",
   alt: "{P} and Mira stand ready at the light and electron microscopy scale-comparison bench with eyepiece graticule and stage micrometer.",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Let’s calibrate the graticule against the stage micrometer, measure real bacteria vs eukaryotes, and check energy per gene." },
     { w: "v", who: "MIRA", x: "", t: "Skip calibration and your size measurements will be off by an order of magnitude." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
