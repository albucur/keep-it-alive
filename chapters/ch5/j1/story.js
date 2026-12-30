/* Keep It Alive · V.1 · What Carries the Recipe? — dedicated story panels (v2.11). */
window.KIA_STORY = [
 { n: 1, id: "V.1 P01", img: "../../../assets/art/ch05/ch05-s1-p01.webp", set: "LAB",
   alt: "Night watch in the molecular biology bay: the Organism’s fourth-generation daughters drift misshapen in the Tank while Mira studies the error console.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · MOLECULAR BAY · NIGHT WATCH. STATUS: GENERATION 4 · INHERITANCE: CORRUPTED." },
     { w: "a", who: "{P}", x: "", t: "The Organism divided, and its daughters came out scrambled. The playbook is fading every generation." },
     { w: "v", who: "MIRA", x: "", t: "Before we fix the copying machine, we have to know what molecule the playbook is written on." }
   ] },
 { n: 2, id: "V.1 P02", img: "../../../assets/art/ch05/ch05-s1-p02.webp", set: "LAB",
   alt: "Pip argues proteins carry heredity while Mira spools white stringy strawberry DNA onto a glass rod out of ice-cold ethanol.",
   lines: [
     { w: "f", who: "PIP", x: "pointing at a protein model", t: "Proteins do all the work — twenty amino acids! DNA only has four boring letters. Proteins MUST carry the recipe!" },
     { w: "v", who: "MIRA", x: "", t: "Most biologists bet the exact same way, Pip. Look at this white spool from mashed strawberries — don’t guess, test." }
   ] },
 { n: 3, id: "V.1 P03", img: "../../../assets/art/ch05/ch05-s1-p03.webp", set: "LAB",
   alt: "Hologram of three enzyme-elimination lanes: protease and RNase lanes still transform bacteria, while the DNase lane fails completely.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Remove one candidate at a time. Destroy proteins with protease — heredity still passes. Destroy RNA — still passes." },
     { w: "a", who: "{P}", x: "", t: "Destroy DNA with DNase — and transformation dies cold! Only DNA carries the instructions." },
     { w: "v", who: "MIRA", x: "", t: "Elimination plus isotope tracing. Follow the label." }
   ] },
 { n: 4, id: "V.1 P04", img: "../../../assets/art/ch05/ch05-s1-p04.webp", set: "HISTORY",
   alt: "1928 London pathology bench: Frederick Griffith’s culture flasks of rough and heat-killed smooth pneumococcus.",
   lines: [
     { w: "n", who: "NARRATOR", x: "LONDON · 1928", t: "Frederick Griffith mixed harmless live bacteria with heat-killed virulent bacteria — and watched the harmless strain transform into killers." },
     { w: "v", who: "MIRA", x: "", t: "Something chemical had crossed from dead cells to living ones and stayed inherited." }
   ] },
 { n: 5, id: "V.1 P05", img: "../../../assets/art/ch05/ch05-s1-p05.webp", set: "HISTORY",
   alt: "1944 Rockefeller Institute lab: Avery, MacLeod, and McCarty’s enzyme-treatment flasks isolating DNA as the transforming principle.",
   lines: [
     { w: "n", who: "NARRATOR", x: "NEW YORK · 1944 & 1952", t: "Oswald Avery, Colin MacLeod, and Maclyn McCarty proved the transforming principle was DNA. Eight years later, Alfred Hershey and Martha Chase labelled phage protein (³⁵S) and DNA (³²P) and used a kitchen blender." },
     { w: "v", who: "MIRA", x: "", t: "Only the ³²P DNA went inside the bacteria to build new phages. Most people bet on protein. The blender disagreed." }
   ] },
 { n: 6, id: "V.1 P06", img: "../../../assets/art/ch05/ch05-s1-p06.webp", set: "LAB",
   alt: "{P} and Mira stand ready at the DNA extraction bench with strawberries, salt-detergent buffer, filter funnel, and ice-cold ethanol.",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Follow the label — whatever gets inside and makes more of itself is the recipe. DNA it is." },
     { w: "v", who: "MIRA", x: "", t: "Pull a clean spool of DNA on the bench first: detergent breaks membranes, salt shields the strands, ice-cold ethanol brings it out." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
