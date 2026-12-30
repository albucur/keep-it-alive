/* Keep It Alive · VI.1 · One Becomes Two — dedicated story panels (v2.12). */
window.KIA_STORY = [
 { n: 1, id: "VI.1 P01", img: "../../../assets/art/ch06/ch06-s1-p01.webp", set: "LAB",
   alt: "Night watch in the microscopy room: the Organism needs repair and growth while the monitor reads REPAIR: WAITING · NEW CELLS: 0.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · MICROSCOPY ROOM. STATUS: REPAIR: WAITING · NEW CELLS: 0." },
     { w: "a", who: "{P}", x: "", t: "The Organism needs to patch a tear and grow — one cell has to become two without losing a single gene." },
     { w: "v", who: "MIRA", x: "", t: "Easy to say. Hard to do cleanly with a full chromosome library." }
   ] },
 { n: 2, id: "VI.1 P02", img: "../../../assets/art/ch06/ch06-s1-p02.webp", set: "LAB",
   alt: "Pip suggests just splitting a cell roughly in half while Mira shows a failed daughter missing key chromosomes.",
   lines: [
     { w: "f", who: "PIP", x: "gesturing a rough chop", t: "Just pinch the cell down the middle! Each half gets roughly half the stuff — close enough!" },
     { w: "v", who: "MIRA", x: "", t: "Look at the bench monitor, Pip. A daughter missing even one chromosome stalls and dies. ‘Close enough’ is fatal." }
   ] },
 { n: 3, id: "VI.1 P03", img: "../../../assets/art/ch06/ch06-s1-p03.webp", set: "LAB",
   alt: "Hologram of mitosis stages: DNA copies in S phase, chromosomes condense, line up at the metaphase equator, sister chromatids pull apart, and two identical nuclei form.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "First copy the entire DNA in S phase. Then condense the threads, line every chromosome up at the equator, and pull identical sister chromatids to opposite poles." },
     { w: "a", who: "{P}", x: "", t: "Line change in hockey — every skater leaving the ice has to be replaced exactly!" },
     { w: "v", who: "MIRA", x: "", t: "Exactly. Not roughly." }
   ] },
 { n: 4, id: "VI.1 P04", img: "../../../assets/art/ch06/ch06-s1-p04.webp", set: "HISTORY",
   alt: "1882 Kiel laboratory: Walther Flemming sketching aniline-stained salamander-larva chromosomes through a brass microscope.",
   lines: [
     { w: "n", who: "NARRATOR", x: "KIEL · 1882", t: "Walther Flemming stained thin salamander-larva fins with aniline dyes, drew the dividing nuclear threads, and named the process mitosis — Greek for thread." }
   ] },
 { n: 5, id: "VI.1 P05", img: "../../../assets/art/ch06/ch06-s1-p05.webp", set: "HISTORY",
   alt: "1855 Berlin pathology desk: Rudolf Virchow’s cellular pathology plates inscribed with omnis cellula e cellula.",
   lines: [
     { w: "n", who: "NARRATOR", x: "BERLIN · 1855", t: "Rudolf Virchow popularised “omnis cellula e cellula” — every cell comes from a cell — placing division at the centre of all growth and repair." }
   ] },
 { n: 6, id: "VI.1 P06", img: "../../../assets/art/ch06/ch06-s1-p06.webp", set: "LAB",
   alt: "{P} and Mira stand ready at the root-tip squash bench with onion root tips, stain, glass slides, and microscope.",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Stain the root tip, squash it gently, spot every stage, and measure the mitotic index." },
     { w: "v", who: "MIRA", x: "", t: "Don’t over-squash and burst the cells — and scan the whole meristem, not just the edge." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
