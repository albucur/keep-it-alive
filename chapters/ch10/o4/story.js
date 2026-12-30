/* Keep It Alive · X.4 · Breaking Food Down — dedicated story panels + vector overlays (v2.16). */
window.KIA_STORY = [
 { n: 1, id: "X.4 P01", img: "../../../assets/art/ch10/ch10-s4-p01.webp", set: "LAB",
   alt: "Dish of food on the bench beside the large translucent Organism glowing dimly from low nutrient absorption.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL PHYSIOLOGY BENCH. STATUS: NUTRIENTS ABSORBED: LOW." },
     { w: "a", who: "{P}", x: "", t: "The Organism is eating, yet nutrients aren’t reaching its blood! Why can’t cells absorb food right away?" },
     { w: "v", who: "MIRA", x: "", t: "Starch and protein molecules are way too big to cross a membrane." }
   ] },
 { n: 2, id: "X.4 P02", img: "../../../assets/art/ch10/ch10-s4-p02.webp", set: "LAB",
   alt: "Pip grinds food in a stone mortar beside starch tubes and a white iodine spot tile while {P} looks doubtful.",
   overlay: "<svg viewBox=\"0 0 460 72\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Iodine spot-tile colour results\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"64\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><circle cx=\"34\" cy=\"36\" r=\"14\" fill=\"#1b2a58\" stroke=\"#eaf4f4\" stroke-width=\"2\"/><text x=\"58\" y=\"42\" fill=\"#eaf4f4\" font-size=\"16\">Starch: Blue-Black</text><circle cx=\"264\" cy=\"36\" r=\"14\" fill=\"#c98524\" stroke=\"#eaf4f4\" stroke-width=\"2\"/><text x=\"288\" y=\"42\" fill=\"#f2b84b\" font-size=\"16\">Digested: Amber</text></svg>",
   lines: [
     { w: "f", who: "PIP", x: "pounding the mortar", t: "Chewing is enough! Grinding food up makes it usable!" },
     { w: "a", who: "{P}", x: "", t: "Ground-up starch is still starch — look at the iodine spot tile, it’s still blue-black!" }
   ] },
 { n: 3, id: "X.4 P03", img: "../../../assets/art/ch10/ch10-s4-p03.webp", set: "LAB",
   alt: "Teal hologram slab of finger-like intestinal villi with glowing nutrient specks.",
   overlay: "<svg viewBox=\"0 0 460 112\" width=\"100%\" style=\"display:block;max-height:126px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Digestive enzyme pH optimum curves\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"104\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"20\" y=\"26\" fill=\"#3fe0cf\" font-size=\"16\">ENZYME pH OPTIMA</text><path d=\"M36,92 Q90,26 144,92\" fill=\"none\" stroke=\"#ff6b6b\" stroke-width=\"3\"/><text x=\"90\" y=\"54\" fill=\"#ff6b6b\" font-size=\"16\" text-anchor=\"middle\">Pepsin pH 2</text><path d=\"M210,92 Q290,26 370,92\" fill=\"none\" stroke=\"#5be08c\" stroke-width=\"3\"/><text x=\"290\" y=\"54\" fill=\"#5be08c\" font-size=\"16\" text-anchor=\"middle\">Amylase pH 7</text><text x=\"230\" y=\"102\" fill=\"#93aeb6\" font-size=\"16\" text-anchor=\"middle\">Wrong pH denatures active site!</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Enzymes cut polymers into monomers: amylase (pH 7) cuts starch to sugars, pepsin (pH 2) cuts proteins, lipases cut fats — then folded villi absorb them into capillaries." }
   ] },
 { n: 4, id: "X.4 P04", img: "../../../assets/art/ch10/ch10-s4-p04.webp", set: "HISTORY",
   alt: "1780s Pavia bench: Lazzaro Spallanzani testing gastric juice collected on tiny sponges with threads.",
   lines: [
     { w: "n", who: "NARRATOR", x: "PAVIA · 1780s", t: "Lazzaro Spallanzani collected gastric juice from animals using tiny sponges on threads and proved digestion is chemical breakdown, not merely grinding." }
   ] },
 { n: 5, id: "X.4 P05", img: "../../../assets/art/ch10/ch10-s4-p05.webp", set: "HISTORY",
   alt: "19th-century medical notebooks of William Beaumont’s gastric observations and Ivan Pavlov’s digestive physiology lab.",
   lines: [
     { w: "n", who: "NARRATOR", x: "1820s–1904 · BEAUMONT & PAVLOV", t: "William Beaumont observed stomach digestion directly through Alexis St Martin’s healed fistula, and Ivan Pavlov mapped neural control of digestive secretions (1904 Nobel)." }
   ] },
 { n: 6, id: "X.4 P06", img: "../../../assets/art/ch10/ch10-s4-p06.webp", set: "LAB",
   alt: "{P} smiles beside the microscope and glass vessels as Mira gives a rare faint approving look.",
   overlay: "<svg viewBox=\"0 0 460 72\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Key terms: digestion, digestive enzymes, absorption, villi\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"64\" rx=\"8\" fill=\"#081d26\" stroke=\"#f2b84b\" stroke-width=\"2\"/><text x=\"230\" y=\"30\" fill=\"#f2b84b\" font-size=\"16\" text-anchor=\"middle\">DIGESTION · DIGESTIVE ENZYMES</text><text x=\"230\" y=\"54\" fill=\"#5be08c\" font-size=\"16\" text-anchor=\"middle\">ABSORPTION · INTESTINAL VILLI</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Eating before a game only helps once enzymes break it down and villi absorb it!" },
     { w: "v", who: "MIRA", x: "", t: "Food only counts once it’s small enough to cross. Big bodies build around diffusion." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
