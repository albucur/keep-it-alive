/* Keep It Alive · V.2 · Photo 51 and the Copy — dedicated story panels (v2.11). */
window.KIA_STORY = [
 { n: 1, id: "V.2 P01", img: "../../../assets/art/ch05/ch05-s2-p01.webp", set: "LAB",
   alt: "Night watch molecular bay: copy fidelity reads 71% while Mira illuminates the X-shaped diffraction pattern on the light box.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · MOLECULAR BAY. STATUS: COPY FIDELITY: 71%." },
     { w: "a", who: "{P}", x: "", t: "DNA carries the recipe — so what shape lets a molecule copy itself cleanly every time?" },
     { w: "v", who: "MIRA", x: "", t: "Look at the X-shaped cross on the light box. That shadow told the whole story." }
   ] },
 { n: 2, id: "V.2 P02", img: "../../../assets/art/ch05/ch05-s2-p02.webp", set: "LAB",
   alt: "Pip claims DNA must be a single ribbon copied whole while Mira shines a laser through a helical spring projecting an X-cross.",
   lines: [
     { w: "f", who: "PIP", x: "sketching a single ribbon", t: "Just one straight ribbon! Copy the whole thing side-by-side and keep the old one untouched!" },
     { w: "v", who: "MIRA", x: "", t: "Shine a laser at a helical spring — instant X-cross. Now check Erwin Chargaff’s numbers: %A always equals %T, and %G always equals %C." }
   ] },
 { n: 3, id: "V.2 P03", img: "../../../assets/art/ch05/ch05-s2-p03.webp", set: "LAB",
   alt: "Hologram of an upright coral DNA double helix unzipping into two strands, each templating a new complementary teal partner strand.",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Two interlocking strands! Unzip it, and each half rebuilds its mirror partner — A pairs with T, G pairs with C." },
     { w: "v", who: "MIRA", x: "", t: "Semi-conservative replication. Two daughter helices, each keeping one old strand and one brand-new strand. That’s why the copy remembers." }
   ] },
 { n: 4, id: "V.2 P04", img: "../../../assets/art/ch05/ch05-s2-p04.webp", set: "HISTORY",
   alt: "1953 Cavendish Laboratory, Cambridge: tall brass-and-tin double helix model standing beside X-ray diffraction prints.",
   lines: [
     { w: "n", who: "NARRATOR", x: "LONDON & CAMBRIDGE · 1952–1953", t: "Rosalind Franklin and Raymond Gosling captured Photo 51 in 1952. Using her diffraction dimensions and Chargaff’s base ratios, James Watson and Francis Crick assembled the double-helix model in 1953." },
     { w: "v", who: "MIRA", x: "", t: "Franklin’s photo was shown to Watson without her knowledge, and she died in 1958 before the 1962 Nobel Prize." }
   ] },
 { n: 5, id: "V.2 P05", img: "../../../assets/art/ch05/ch05-s2-p05.webp", set: "HISTORY",
   alt: "1958 Caltech lab: Meselson and Stahl’s ultracentrifuge tubes showing heavy, hybrid, and light nitrogen DNA density bands across generations.",
   lines: [
     { w: "n", who: "NARRATOR", x: "CALTECH · 1958", t: "Matthew Meselson and Franklin Stahl grew bacteria in heavy ¹⁵N, switched them to light ¹⁴N, and spun the DNA in density gradients." },
     { w: "a", who: "{P}", x: "", t: "Generation 1 gave one hybrid band; Generation 2 gave half hybrid and half light — proving semi-conservative copying!" }
   ] },
 { n: 6, id: "V.2 P06", img: "../../../assets/art/ch05/ch05-s2-p06.webp", set: "LAB",
   alt: "{P} and Mira stand at the laser-helix diffraction rig and Meselson–Stahl density-band centrifuge bench.",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Like two interlocking drum parts that cue each other." },
     { w: "v", who: "MIRA", x: "", t: "Run the diffraction rig and density tubes — rule out conservative and dispersive copying from the bands." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
