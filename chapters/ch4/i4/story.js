/* Keep It Alive · IV.4 · Plumbing Without a Pump — dedicated story panels (v2.10). */
window.KIA_STORY = [
 { n: 1, id: "IV.4 P01", img: "../../../assets/art/ch04/ch04-s4-p01.webp", set: "LAB",
   alt: "Sunlit savanna deck: tall saplings droop at their upper crowns while Pip crouches by the roots with a hand pump.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · SAVANNA DECK. STATUS: TOP LEAVES WILTING · PUMP: NONE." },
     { w: "f", who: "PIP", x: "crouching by the roots", t: "The roots must have a heart-like pump pushing water up! Let me boost the root pressure!" },
     { w: "v", who: "MIRA", x: "", t: "Cut the roots off completely and put the shoot in a potometer. Watch what happens." }
   ] },
 { n: 2, id: "IV.4 P02", img: "../../../assets/art/ch04/ch04-s4-p02.webp", set: "LAB",
   alt: "A rootless leafy shoot clamped into a glass potometer pulls an air bubble briskly along the horizontal capillary tube under a brass fan.",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Zero roots — and the air bubble in the capillary tube is racing forward under the fan!" },
     { w: "v", who: "MIRA", x: "", t: "Because the engine isn’t at the bottom. It’s evaporation at the top." },
     { w: "f", who: "PIP", x: "", t: "Wait — water is being PULLED up from the leaves?" }
   ] },
 { n: 3, id: "IV.4 P03", img: "../../../assets/art/ch04/ch04-s4-p03.webp", set: "LAB",
   alt: "Hologram of cohesion–tension: a continuous hydrogen-bonded water column climbing dead xylem tubes as water vapour exits open lower stomata.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Cohesion–tension. As water evaporates through open stomata, hydrogen bonds pull the entire continuous column up dead xylem tubes — zero ATP spent." },
     { w: "a", who: "{P}", x: "", t: "Like drinking through a long straw on the hockey bench — the pull comes from the top!" },
     { w: "v", who: "MIRA", x: "", t: "And here is the catch: open stomata let CO₂ in for sugar, but leak water vapour out. Every land plant lives on that trade-off." }
   ] },
 { n: 4, id: "IV.4 P04", img: "../../../assets/art/ch04/ch04-s4-p04.webp", set: "HISTORY",
   alt: "1880 sunlit window: Charles and Francis Darwin observing oat seedlings bending toward the window while a foil-capped tip grows straight up.",
   lines: [
     { w: "n", who: "NARRATOR", x: "DOWN HOUSE · 1880", t: "While Henry Dixon and John Joly solved cohesion–tension (1894–95), Charles and Francis Darwin asked how shoots steer toward light." },
     { w: "v", who: "MIRA", x: "", t: "Cover the very tip of a seedling and it stops bending. The tip senses light; the cells lower down do the turning." }
   ] },
 { n: 5, id: "IV.4 P05", img: "../../../assets/art/ch04/ch04-s4-p05.webp", set: "HISTORY",
   alt: "1928 laboratory bench: Frits Went placing a tiny agar cube off-centre on a decapitated oat coleoptile tip, making it curve.",
   lines: [
     { w: "n", who: "NARRATOR", x: "UTRECHT · 1928", t: "Frits Went caught the tip’s signal inside a tiny block of agar and set it off-centre on a headless shoot — the shoot bent away from the block." },
     { w: "a", who: "{P}", x: "", t: "A chemical messenger — auxin — telling the shaded side to grow longer so the plant aims its leaves at the sun." }
   ] },
 { n: 6, id: "IV.4 P06", img: "../../../assets/art/ch04/ch04-s4-p06.webp", set: "LAB",
   alt: "Dusk over the kelp tank: potometer on the bench, {P} sips through a tall glass straw, and Mira allows a rare subtle half-smile.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "It eats light. Indirectly, expensively, brilliantly — and pulls water to the roof without a single moving part." },
     { w: "a", who: "{P}", x: "", t: "Let’s run the potometer and peel the leaf epidermis to count the stomata." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
