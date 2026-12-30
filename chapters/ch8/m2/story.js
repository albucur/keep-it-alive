/* Keep It Alive · VIII.2 · Swallowed, Not Digested — dedicated story panels (v2.14). */
window.KIA_STORY = [
 { n: 1, id: "VIII.2 P01", img: "../../../assets/art/ch08/ch08-s2-p01.webp", set: "LAB",
   alt: "Night watch EM suite: a larger host cell has engulfed an aerobic bacterium, and the monitor reads GUEST: PRESENT · GUEST: DIVIDING.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · EM SUITE. STATUS: GUEST: PRESENT · GUEST: DIVIDING." },
     { w: "a", who: "{P}", x: "", t: "The host cell swallowed an oxygen-breathing bacterium — and it’s STILL alive and dividing inside!" },
     { w: "v", who: "MIRA", x: "", t: "Now look at the clues it left behind." }
   ] },
 { n: 2, id: "VIII.2 P02", img: "../../../assets/art/ch08/ch08-s2-p02.webp", set: "LAB",
   alt: "Pip insists anything swallowed gets digested while {P} points at the dividing double-membraned guest.",
   lines: [
     { w: "f", who: "PIP", x: "tapping the EM screen", t: "Anything swallowed gets digested! That’s the whole point of swallowing!" },
     { w: "a", who: "{P}", x: "", t: "Then why is it dividing on its own and pumping out ATP for the host?" }
   ] },
 { n: 3, id: "VIII.2 P03", img: "../../../assets/art/ch08/ch08-s2-p03.webp", set: "LAB",
   alt: "Hologram of a mitochondrion showing its double membrane, circular bacterial DNA, 70S ribosomes, and binary fission.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Count the independent clues: double membrane, circular naked DNA, bacterial 70S ribosomes, division by binary fission, and bacterial rRNA sequences. Chloroplasts show the exact same pattern." },
     { w: "a", who: "{P}", x: "", t: "A trade that brings in a player who ends up part of the team!" },
     { w: "v", who: "MIRA", x: "", t: "Endosymbiosis. Every cell in your body carries their descendants." }
   ] },
 { n: 4, id: "VIII.2 P04", img: "../../../assets/art/ch08/ch08-s2-p04.webp", set: "HISTORY",
   alt: "1905 Russian botany desk: Konstantin Mereschkowski’s early sketches proposing chloroplasts descended from symbiotic microbes.",
   lines: [
     { w: "n", who: "NARRATOR", x: "KAZAN · 1905", t: "Konstantin Mereschkowski proposed in 1905 that plant chloroplasts came from free-living photosynthetic microbes — an idea far ahead of its time." }
   ] },
 { n: 5, id: "VIII.2 P05", img: "../../../assets/art/ch08/ch08-s2-p05.webp", set: "HISTORY",
   alt: "1970s molecular lab: sequencing gels matching mitochondrial and chloroplast rRNA directly to bacteria.",
   lines: [
     { w: "n", who: "NARRATOR", x: "1970s · MOLECULAR PROOF", t: "When biologists sequenced mitochondrial and chloroplast ribosomal RNA, the sequences landed squarely inside bacteria — vindicating Lynn Margulis." }
   ] },
 { n: 6, id: "VIII.2 P06", img: "../../../assets/art/ch08/ch08-s2-p06.webp", set: "LAB",
   alt: "{P} and Mira stand ready at the endosymbiosis evidence-sorting table beside side-by-side micrographs.",
   lines: [
     { w: "a", who: "{P}", x: "", t: "One clue is weak; five independent clues lock the case." },
     { w: "v", who: "MIRA", x: "", t: "Sort the evidence cards and build the case strength to 100%." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
