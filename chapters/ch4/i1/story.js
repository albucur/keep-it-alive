/* Keep It Alive · IV.1 · Where Does the Tree Come From? — dedicated story panels (v2.10). */
window.KIA_STORY = [
 { n: 1, id: "IV.1 P01", img: "../../../assets/art/ch04/ch04-s1-p01.webp", set: "LAB",
   alt: "Empty food-store shelves in the sunlit kelp bay as Pip proudly brings a terracotta pot of soil and Mira raises an eyebrow.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · KELP BAY · MIDDAY. STATUS: STORES: 0 · LIGHT: EVERYWHERE." },
     { w: "f", who: "PIP", x: "carrying a pot of dirt", t: "Easy fix! Plants eat soil — that’s why roots are in it. Dump this in and we’ll grow lunch." },
     { w: "v", who: "MIRA", x: "", t: "Before you dump dirt into my tank, check what a five-year willow actually weighed." }
   ] },
 { n: 2, id: "IV.1 P02", img: "../../../assets/art/ch04/ch04-s1-p02.webp", set: "LAB",
   alt: "{P} and Mira inspect a potted willow beside a brass balance comparing its massive growth against the nearly unchanged soil mass.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Five years of watering. The willow gained 164 pounds of solid wood. The dried soil lost barely two ounces." },
     { w: "a", who: "{P}", x: "", t: "Two ounces?! That’s less than a tenth of a percent. So the tree didn’t eat the dirt at all." },
     { w: "v", who: "MIRA", x: "", t: "Soil gives minerals and holds water. Something invisible built the wood." }
   ] },
 { n: 3, id: "IV.1 P03", img: "../../../assets/art/ch04/ch04-s1-p03.webp", set: "LAB",
   alt: "Hologram of a leaf cross-section showing chloroplasts crowded in the tall upper palisade cells, spongy air spaces below, and CO₂ entering stomata.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Slice a leaf thin enough to see through. Look where the green chloroplasts pack tightest — right under the sunlit top." },
     { w: "a", who: "{P}", x: "", t: "And underneath are wide air spaces connected to tiny pores. It’s a carbon-catching factory!" },
     { w: "v", who: "MIRA", x: "", t: "Photosynthesis: light energy fixes carbon dioxide from the air into organic mass." }
   ] },
 { n: 4, id: "IV.1 P04", img: "../../../assets/art/ch04/ch04-s1-p04.webp", set: "HISTORY",
   alt: "1640s courtyard: Jan Baptist van Helmont weighing a large potted willow beside dried soil on a heavy brass balance.",
   lines: [
     { w: "n", who: "NARRATOR", x: "BRUSSELS · PUBLISHED 1648", t: "Jan Baptist van Helmont weighed 200 pounds of oven-dried soil, grew a 5-pound willow for five years, and weighed both again." },
     { w: "n", who: "NARRATOR", x: "", t: "He ruled out soil-eating forever — and guessed water made all the wood, because nobody yet knew air contained carbon dioxide." }
   ] },
 { n: 5, id: "IV.1 P05", img: "../../../assets/art/ch04/ch04-s1-p05.webp", set: "HISTORY",
   alt: "1860s laboratory bench: Julius Sachs examining an iodine-stained leaf under a brass microscope, revealing dark starch grains inside chloroplasts.",
   lines: [
     { w: "n", who: "NARRATOR", x: "GERMANY · 1860s", t: "Two centuries later, Julius Sachs stained sunlit leaves with iodine and watched dark starch grains appear directly inside the chloroplasts." },
     { w: "v", who: "MIRA", x: "", t: "Starch is the footprint. Where light hits chloroplasts, carbon from air becomes food." }
   ] },
 { n: 6, id: "IV.1 P06", img: "../../../assets/art/ch04/ch04-s1-p06.webp", set: "LAB",
   alt: "{P} and Mira stand ready at the wet-lab microscope with fresh leaf sections, razor, pith support, and slides.",
   lines: [
     { w: "a", who: "{P}", x: "", t: "So a tree is mostly air, rebuilt with sunlight — like crafting a base out of invisible resources." },
     { w: "v", who: "MIRA", x: "", t: "Mostly air and water. Cut a clean leaf section on the microscope and count where the chloroplasts live." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
