/* Keep It Alive · III.1 · Slow Fire — dedicated story panels (v2.9). */
window.KIA_STORY = [
 { n: 1, id: "III.1 P01", img: "../../../assets/art/ch03/ch03-s1-p01.webp", set: "LAB",
   alt: "Deep-vent sub-bay night watch: The Drain stands with his ledger beside the Tank as the Organism's stalled membrane pumps flash red.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · DEEP-VENT SUB-BAY · NIGHT WATCH. ENERGY ACCOUNT: OVERDRAWN." },
     { w: "v", who: "MIRA", x: "", t: "Every membrane pump and enzyme we built in Chapter II just sent a bill." },
     { w: "a", who: "{P}", x: "", t: "Who’s the tall guy with the ledger?" },
     { w: "v", who: "MIRA", x: "", t: "The Drain. Every job costs energy, and he takes a cut at every step." }
   ] },
 { n: 2, id: "III.1 P02", img: "../../../assets/art/ch03/ch03-s1-p02.webp", set: "LAB",
   alt: "Pip sets a sugar cube alight on the bench in a bright orange flare that collapses to ash with zero work done.",
   lines: [
     { w: "f", who: "PIP", x: "holding a sugar cube", t: "Burning is burning! Set the sugar on fire inside and the cell gets all the energy at once." },
     { w: "n", who: "NARRATOR", x: "", t: "A bright orange flare. Three seconds later, ash. STATUS: HEAT WASTED · WORK DONE: 0." },
     { w: "v", who: "MIRA", x: "", t: "A flare warms the room and pays no bills. It cooks the cell before a single pump turns." }
   ] },
 { n: 3, id: "III.1 P03", img: "../../../assets/art/ch03/ch03-s1-p03.webp", set: "LAB",
   alt: "Hologram of stepwise oxidation: golden molecular energy spheres stepping down a controlled cascade instead of exploding in one flare.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "The cell starts with the same glucose and oxygen and ends with the same CO₂ and water — the exact same total energy." },
     { w: "a", who: "{P}", x: "", t: "Just dropped down a staircase instead of off a cliff, so enzymes can catch each step." },
     { w: "v", who: "MIRA", x: "", t: "Stepwise oxidation. Small, catchable drops — and still a heat tax to The Drain at every rung." }
   ] },
 { n: 4, id: "III.1 P04", img: "../../../assets/art/ch03/ch03-s1-p04.webp", set: "HISTORY",
   alt: "Winter 1782–83 Paris laboratory: Antoine Lavoisier and Pierre-Simon Laplace measure a live guinea pig’s heat in their nested ice calorimeter.",
   lines: [
     { w: "n", who: "NARRATOR", x: "PARIS · WINTER 1782–83", t: "Antoine Lavoisier and Pierre-Simon Laplace sealed a live guinea pig inside an ice calorimeter and weighed every drop of meltwater." },
     { w: "v", who: "MIRA", x: "", t: "Then they burned carbon until it produced the exact same mass of CO₂. The meltwater matched. Their verdict: “la respiration est donc une combustion.”" },
     { w: "a", who: "{P}", x: "", t: "So breathing is literally slow combustion — measured with melting ice." }
   ] },
 { n: 5, id: "III.1 P05", img: "../../../assets/art/ch03/ch03-s1-p05.webp", set: "HISTORY",
   alt: "1770s laboratory bench: Joseph Priestley’s glass bell jars holding a sprig of mint, a white mouse, and a candle stub.",
   lines: [
     { w: "n", who: "NARRATOR", x: "WILTSHIRE · 1770s", t: "A decade earlier, Joseph Priestley sealed a mouse and a lit candle under glass bell jars. Both ran out of good air — until he placed a living sprig of mint inside." },
     { w: "v", who: "MIRA", x: "", t: "Respiration consumes oxygen and releases CO₂. Priestley’s mint ran the reverse trade — a mystery we’ll crack in Chapter IV." }
   ] },
 { n: 6, id: "III.1 P06", img: "../../../assets/art/ch03/ch03-s1-p06.webp", set: "LAB",
   alt: "{P} and Mira stand ready at the copper ice calorimeter and germinating-seed respirometer on the wet-lab bench.",
   lines: [
     { w: "a", who: "{P}", x: "", t: "A long hockey shift burns energy steadily. Slow fire, not a flare." },
     { w: "v", who: "MIRA", x: "", t: "Prove it on the bench. Match the ice calorimeter per gram of CO₂, then check how fast warm seeds pull oxygen." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
