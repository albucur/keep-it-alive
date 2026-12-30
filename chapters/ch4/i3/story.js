/* Keep It Alive · IV.3 · Building Sugar — dedicated story panels (v2.10). */
window.KIA_STORY = [
 { n: 1, id: "IV.3 P01", img: "../../../assets/art/ch04/ch04-s3-p01.webp", set: "LAB",
   alt: "Kelp bay bench: sugar gauge reads zero while Pip reaches for a shaded leaf and Mira holds a silver foil stencil.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · KELP BAY. STATUS: O₂: ONLINE · SUGAR: 0." },
     { w: "f", who: "PIP", x: "pointing at a shaded plant", t: "A leaf is a leaf — sugar shows up everywhere inside it, light or not!" },
     { w: "v", who: "MIRA", x: "", t: "Destarch this plant in the dark, clip a silver foil stripe across one leaf, and let iodine settle the argument." }
   ] },
 { n: 2, id: "IV.3 P02", img: "../../../assets/art/ch04/ch04-s3-p02.webp", set: "LAB",
   alt: "{P} and Mira run the leaf starch test: boiling water bath, hot ethanol tube stripping green chlorophyll, and iodine dropper.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Boil briefly to soften, then warm ethanol strips out the green chlorophyll so we can actually see the stain." },
     { w: "a", who: "{P}", x: "", t: "If we skipped the ethanol, the green leaf would hide the iodine colour." },
     { w: "v", who: "MIRA", x: "", t: "Now rinse, spread it on the white tile, and drop iodine across the whole blade." }
   ] },
 { n: 3, id: "IV.3 P03", img: "../../../assets/art/ch04/ch04-s3-p03.webp", set: "LAB",
   alt: "Hologram of the chloroplast stroma: ATP and NADPH from the light reactions driving the Calvin cycle to fix CO₂ into sugar and starch.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "The light reactions don’t touch CO₂ directly. They charge ATP and NADPH — the battery." },
     { w: "a", who: "{P}", x: "", t: "And the light-independent Calvin cycle spends that battery to stitch CO₂ into sugar, then packs extra sugar into starch!" },
     { w: "v", who: "MIRA", x: "", t: "Take away light, CO₂, or warm enzyme speed, and whichever one is shortest caps the whole factory: limiting factors." }
   ] },
 { n: 4, id: "IV.3 P04", img: "../../../assets/art/ch04/ch04-s3-p04.webp", set: "HISTORY",
   alt: "1937 Cambridge bench: Robert Hill illuminating a flask of isolated green chloroplasts with iron salt, generating oxygen bubbles.",
   lines: [
     { w: "n", who: "NARRATOR", x: "CAMBRIDGE · 1937", t: "Robert Hill pulled intact chloroplasts out of leaf cells, added an iron-salt electron acceptor, and shone light on them — they still made oxygen with zero CO₂." },
     { w: "v", who: "MIRA", x: "", t: "He proved photosynthesis has two separable halves: light-driven water splitting, and carbon-fixing chemistry." }
   ] },
 { n: 5, id: "IV.3 P05", img: "../../../assets/art/ch04/ch04-s3-p05.webp", set: "HISTORY",
   alt: "1940s–50s Berkeley lab: Melvin Calvin and Andrew Benson’s flat glass lollipop vessel filled with green algae above paper chromatography.",
   lines: [
     { w: "n", who: "NARRATOR", x: "BERKELEY · 1940s–1950s", t: "Melvin Calvin and Andrew Benson pulsed radioactive ¹⁴CO₂ into green algae inside a flat glass ‘lollipop’, killed samples after seconds, and mapped the labelled spots." },
     { w: "a", who: "{P}", x: "", t: "They caught carbon mid-stride on its way from air into sugar." }
   ] },
 { n: 6, id: "IV.3 P06", img: "../../../assets/art/ch04/ch04-s3-p06.webp", set: "LAB",
   alt: "{P} grins holding the iodine-stained leaf — blue-black where sunlight hit and pale amber where the silver foil stencil blocked light — as the Organism glows warmer.",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Blue-black everywhere the sun hit, pale brown under the foil stripe! Light charges the battery; the battery builds sugar." },
     { w: "v", who: "MIRA", x: "", t: "Patch by patch. Run the Starch Test bench and avoid every classic lab trap." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
