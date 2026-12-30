/* Keep It Alive · VII.2 · Genes Ride Chromosomes — dedicated story panels + vector overlays (v2.13). */
window.KIA_STORY = [
 { n: 1, id: "VII.2 P01", img: "../../../assets/art/ch07/ch07-s2-p01.webp", set: "LAB",
   alt: "Night watch greenhouse: {P} and Mira examine tank-fish trait logs that break independent assortment.",
   overlay: "<svg viewBox=\"0 0 460 148\" width=\"100%\" style=\"display:block;max-height:190px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Vector genetics diagram\"><rect x=\"6\" y=\"6\" width=\"448\" height=\"136\" rx=\"8\" fill=\"#081d26\" stroke=\"#f2b84b\" stroke-width=\"2\"/><text x=\"16\" y=\"30\" fill=\"#f2b84b\" font-size=\"16\">TANK-FISH LOG · NOT INDEPENDENT</text><text x=\"16\" y=\"56\" fill=\"#eaf4f4\" font-size=\"16\"><tspan x=\"16\" dy=\"0\">Traits A+B travel together:</tspan><tspan x=\"16\" dy=\"24\">88% parental</tspan></text><text x=\"16\" y=\"104\" fill=\"#3fe0cf\" font-size=\"16\"><tspan x=\"16\" dy=\"0\">Trait C: 14 males affected</tspan><tspan x=\"16\" dy=\"24\">· 0 females</tspan></text></svg>",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · GREENHOUSE. STATUS: PATTERN: NOT INDEPENDENT." },
     { w: "a", who: "{P}", x: "", t: "Two tank-fish traits keep showing up together, and a third appears almost only in males. Mendel’s independent ratios don’t fit!" },
     { w: "v", who: "MIRA", x: "", t: "Rules have addresses. Let’s find where the traits physically live." }
   ] },
 { n: 2, id: "VII.2 P02", img: "../../../assets/art/ch07/ch07-s2-p02.webp", set: "LAB",
   alt: "Pip insists every trait assorts independently while Mira points at the skewed linked counts.",
   overlay: "<svg viewBox=\"0 0 460 96\" width=\"100%\" style=\"display:block;max-height:140px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Vector genetics diagram\"><rect x=\"6\" y=\"6\" width=\"448\" height=\"84\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"16\" y=\"30\" fill=\"#f2b84b\" font-size=\"16\">EXPECTED (9:3:3:1) vs OBSERVED</text><text x=\"16\" y=\"56\" fill=\"#93aeb6\" font-size=\"16\">Independent: 56% : 19% : 19% : 6%</text><text x=\"16\" y=\"80\" fill=\"#5be08c\" font-size=\"16\">Linked obs:  44% :  6% :  6% : 44%</text></svg>",
   lines: [
     { w: "f", who: "PIP", x: "tapping Mendel’s chart", t: "Every trait is inherited on its own, always! That’s the rule!" },
     { w: "v", who: "MIRA", x: "", t: "Only if the genes sit on different chromosomes. Look at the numbers — 88% stayed together." }
   ] },
 { n: 3, id: "VII.2 P03", img: "../../../assets/art/ch07/ch07-s2-p03.webp", set: "LAB",
   alt: "Mira and {P} study chromosome linkage and crossing over beside the fruit-fly vials.",
   overlay: "<svg viewBox=\"0 0 460 108\" width=\"100%\" style=\"display:block;max-height:140px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Vector genetics diagram\"><rect x=\"6\" y=\"6\" width=\"448\" height=\"96\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"16\" y=\"28\" fill=\"#f2b84b\" font-size=\"16\">LINKAGE MAP · CROSSING OVER = TRADE</text><line x1=\"28\" y1=\"58\" x2=\"392\" y2=\"58\" stroke=\"#3fe0cf\" stroke-width=\"6\"/><circle cx=\"70\" cy=\"58\" r=\"10\" fill=\"#f2b84b\"/><text x=\"70\" y=\"90\" fill=\"#eaf4f4\" font-size=\"16\" text-anchor=\"middle\">Gene A</text><circle cx=\"240\" cy=\"58\" r=\"10\" fill=\"#5be08c\"/><text x=\"240\" y=\"90\" fill=\"#eaf4f4\" font-size=\"16\" text-anchor=\"middle\">Gene B</text><text x=\"155\" y=\"46\" fill=\"#5be08c\" font-size=\"16\" text-anchor=\"middle\">12% RF = 12 cM</text><circle cx=\"355\" cy=\"58\" r=\"10\" fill=\"#ff6b6b\"/><text x=\"355\" y=\"90\" fill=\"#ff6b6b\" font-size=\"16\" text-anchor=\"middle\">X-link</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Genes on the same chromosome are linked — they travel together unless crossing over splits them. Recombination percentage measures their distance in map units." },
     { w: "a", who: "{P}", x: "", t: "Players on the same hockey line show up together in the stats — unless a trade splits them up!" },
     { w: "v", who: "MIRA", x: "", t: "Crossing over is the trade. And genes on the X chromosome follow sex." }
   ] },
 { n: 4, id: "VII.2 P04", img: "../../../assets/art/ch07/ch07-s2-p04.webp", set: "HISTORY",
   alt: "1902 cytology bench: Walter Sutton’s grasshopper chromosome drawings linking Mendel’s factors to chromosomes.",
   lines: [
     { w: "n", who: "NARRATOR", x: "1902 · SUTTON & BOVERI", t: "Walter Sutton (studying grasshoppers) and Theodor Boveri (sea urchins) independently recognised that chromosomes behave exactly like Mendel’s paired factors." }
   ] },
 { n: 5, id: "VII.2 P05", img: "../../../assets/art/ch07/ch07-s2-p05.webp", set: "HISTORY",
   alt: "1910–1913 Columbia Fly Room: Thomas Hunt Morgan’s milk bottles of Drosophila fruit flies and Alfred Sturtevant’s first chromosome map.",
   lines: [
     { w: "n", who: "NARRATOR", x: "NEW YORK · 1910–1913", t: "Thomas Hunt Morgan spotted one white-eyed male fruit fly and proved X-linked inheritance. His student Alfred Sturtevant used recombination rates to draw the first genetic map in 1913." }
   ] },
 { n: 6, id: "VII.2 P06", img: "../../../assets/art/ch07/ch07-s2-p06.webp", set: "LAB",
   alt: "{P} and Mira stand ready at the stereo microscope with fruit-fly vials and sorting brush.",
   overlay: "<svg viewBox=\"0 0 460 96\" width=\"100%\" style=\"display:block;max-height:140px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Vector genetics diagram\"><rect x=\"6\" y=\"6\" width=\"448\" height=\"84\" rx=\"8\" fill=\"#081d26\" stroke=\"#5be08c\" stroke-width=\"2\"/><text x=\"16\" y=\"30\" fill=\"#5be08c\" font-size=\"16\">FLY BENCH · RF (%) = MAP UNITS (cM)</text><text x=\"16\" y=\"56\" fill=\"#eaf4f4\" font-size=\"16\">Sort by Eye (Red/White), Wing, and Sex</text><text x=\"16\" y=\"80\" fill=\"#3fe0cf\" font-size=\"16\">RF = (Recombinants ÷ Total) × 100</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Time to sort flies by eye colour, wing shape, and sex — and map the linkage distance." },
     { w: "v", who: "MIRA", x: "", t: "Don’t mix up males and females or the sex-linked pattern disappears." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
