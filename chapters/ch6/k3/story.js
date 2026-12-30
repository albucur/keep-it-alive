/* Keep It Alive · VI.3 · Shuffle the Deck — dedicated story panels (v2.12). */
window.KIA_STORY = [
 { n: 1, id: "VI.3 P01", img: "../../../assets/art/ch06/ch06-s3-p01.webp", set: "LAB",
   alt: "Night watch microscopy room: identical clone colonies struggle in a shifting tank while the status reads VARIATION: NONE · RISK: HIGH.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · MICROSCOPY ROOM. STATUS: VARIATION: NONE · RISK: HIGH." },
     { w: "a", who: "{P}", x: "", t: "Mitosis makes perfect copies — so why did the whole clone batch tank when the water shifted?" },
     { w: "v", who: "MIRA", x: "", t: "Exact copies win in steady water and all fail together when conditions change. Offspring need to vary without scrambling the recipe." }
   ] },
 { n: 2, id: "VI.3 P02", img: "../../../assets/art/ch06/ch06-s3-p02.webp", set: "LAB",
   alt: "Pip claims sex cells just divide by mitosis and fuse while Mira’s display flashes chromosomes doubling 4 → 8 → 16 → 32.",
   lines: [
     { w: "f", who: "PIP", x: "smashing two cards together", t: "Easy! Sex cells divide like normal cells, then join up!" },
     { w: "v", who: "MIRA", x: "", t: "Do the arithmetic, Pip. Join two 2n cells and you get 4n, then 8n, then 16n — the genome would explode every generation." }
   ] },
 { n: 3, id: "VI.3 P03", img: "../../../assets/art/ch06/ch06-s3-p03.webp", set: "LAB",
   alt: "Hologram of meiosis: homologous chromosomes pair and swap segments (crossing over), assort independently, and divide twice into four varied haploid gametes.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Meiosis copies DNA once and divides twice: Meiosis I pairs homologous chromosomes, swaps matching segments (crossing over), and deals them randomly (independent assortment). Meiosis II separates chromatids into four varied haploid gametes." },
     { w: "a", who: "{P}", x: "", t: "Shuffle before the new round, then deal half the deck!" },
     { w: "v", who: "MIRA", x: "", t: "Half, shuffled. That’s the trick." }
   ] },
 { n: 4, id: "VI.3 P04", img: "../../../assets/art/ch06/ch06-s3-p04.webp", set: "HISTORY",
   alt: "1880s Freiburg study: August Weismann’s chromosome-halving diagrams beside an open notebook.",
   lines: [
     { w: "n", who: "NARRATOR", x: "FREIBURG · 1880s", t: "Before anyone clearly saw meiosis under a lens, August Weismann deduced on paper that gametes must halve their chromosome number." }
   ] },
 { n: 5, id: "VI.3 P05", img: "../../../assets/art/ch06/ch06-s3-p05.webp", set: "HISTORY",
   alt: "1883 Liège microscope bench: Édouard van Beneden counting the four large chromosomes of roundworm Ascaris halving to two.",
   lines: [
     { w: "n", who: "NARRATOR", x: "LIÈGE · 1883", t: "Édouard van Beneden confirmed Weismann’s prediction in the roundworm Ascaris, watching four body chromosomes halve to two in eggs and sperm." }
   ] },
 { n: 6, id: "VI.3 P06", img: "../../../assets/art/ch06/ch06-s3-p06.webp", set: "LAB",
   alt: "{P} and Mira at the meiosis microscope and coin-flip assortment bench; paired mitosis and meiosis screens glow behind them.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Same dance, different ending. One keeps the recipe, one shuffles it." },
     { w: "a", who: "{P}", x: "", t: "Let’s run the Meiosis Slides & Coin Flips bench and watch the combinations climb." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
