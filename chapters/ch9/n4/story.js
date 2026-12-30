/* Keep It Alive · IX.4 · Fungi, Plants, Animals — dedicated story panels + vector overlays (v2.15). */
window.KIA_STORY = [
 { n: 1, id: "IX.4 P01", img: "../../../assets/art/ch09/ch09-s4-p01.webp", set: "LAB",
   alt: "{P} and Mira examine a bench piled with unsorted mushrooms, ferns, sponge, jellyfish jar, worm, and insects.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL SPECIMEN HALL. STATUS: SPECIMENS: UNSORTED." },
     { w: "a", who: "{P}", x: "", t: "Mushrooms, ferns, sponges, jellyfish, worms, insects — how do we sort all of these into the right branches?" },
     { w: "v", who: "MIRA", x: "", t: "Start with how each one gets its food and how its body plan fits that job." }
   ] },
 { n: 2, id: "IX.4 P02", img: "../../../assets/art/ch09/ch09-s4-p02.webp", set: "LAB",
   alt: "Pip holds up a mushroom insisting it is a plant while Charlie leans in with a gentle question.",
   lines: [
     { w: "f", who: "PIP", x: "holding up a mushroom", t: "Mushrooms are plants! They grow in the ground and don’t move!" },
     { w: "v", who: "CHARLIE", x: "leaning closer", t: "Does it make its own food from sunlight?" }
   ] },
 { n: 3, id: "IX.4 P03", img: "../../../assets/art/ch09/ch09-s4-p03.webp", set: "LAB",
   alt: "Luminous hologram comparing a green plant, a mushroom with spreading mycelium threads, and a small animal.",
   overlay: "<svg viewBox=\"0 0 460 118\" width=\"100%\" style=\"display:block;max-height:132px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Kingdom comparison table: Plants, Fungi, Animals\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"110\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"20\" y=\"30\" fill=\"#5be08c\" font-size=\"16\">PLANT:  Light → sugar · Cellulose wall</text><text x=\"20\" y=\"62\" fill=\"#f2b84b\" font-size=\"16\">FUNGI:  Digest outside → absorb · Chitin</text><text x=\"20\" y=\"94\" fill=\"#3fe0cf\" font-size=\"16\">ANIMAL: Ingest → digest inside · Motile</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Plants photosynthesise; fungi secrete enzymes and absorb nutrients externally; animals ingest food internally. And DNA puts fungi closer to animals than to plants." }
   ] },
 { n: 4, id: "IX.4 P04", img: "../../../assets/art/ch09/ch09-s4-p04.webp", set: "HISTORY",
   alt: "1735 Dutch garden study: Carl Linnaeus arranging pressed plants and pinned insects beside his taxonomy book.",
   lines: [
     { w: "n", who: "NARRATOR", x: "HOLLAND · 1735", t: "Carl Linnaeus created binomial naming (Genus species) and nested hierarchy, giving naturalists worldwide a common catalogue." }
   ] },
 { n: 5, id: "IX.4 P05", img: "../../../assets/art/ch09/ch09-s4-p05.webp", set: "HISTORY",
   alt: "1969 university office: Robert Whittaker comparing a mushroom, potted plant, animal jar, and microbe dish.",
   lines: [
     { w: "n", who: "NARRATOR", x: "NEW YORK · 1969", t: "Robert Whittaker separated Fungi into their own kingdom in 1969 based on nutrition mode — external digestion and absorption." }
   ] },
 { n: 6, id: "IX.4 P06", img: "../../../assets/art/ch09/ch09-s4-p06.webp", set: "LAB",
   alt: "Specimens neatly sorted on the bench; {P} smiles as Mira holds her blank teal tablet with a rare approving look.",
   overlay: "<svg viewBox=\"0 0 460 72\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Key terms: kingdoms, body plan, modes of nutrition\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"64\" rx=\"8\" fill=\"#081d26\" stroke=\"#f2b84b\" stroke-width=\"2\"/><text x=\"230\" y=\"30\" fill=\"#f2b84b\" font-size=\"16\" text-anchor=\"middle\">KINGDOMS · BODY PLAN</text><text x=\"230\" y=\"54\" fill=\"#5be08c\" font-size=\"16\" text-anchor=\"middle\">MODES OF NUTRITION</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Different positions, different body demands — symmetry, support, and feeding all lock together!" },
     { w: "v", who: "MIRA", x: "", t: "Sort by how they live, not only by how they look. Everything here is related." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
