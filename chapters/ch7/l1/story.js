/* Keep It Alive · VII.1 · Pea Counts — dedicated story panels + vector overlay (v2.13). */
window.KIA_STORY = [
 { n: 1, id: "VII.1 P01", img: "../../../assets/art/ch07/ch07-s1-p01.webp", set: "LAB",
   alt: "Night watch in the Tidewell greenhouse: {P} and Mira inspect the trait log reading PRESENT → ABSENT → 1 IN 4.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · GREENHOUSE BENCH. STATUS: TRAIT LOG: PRESENT → ABSENT → 1 IN 4." },
     { w: "a", who: "{P}", x: "", t: "The fresh-water wall trait skipped a whole generation, then came back in a quarter of the young! Traits aren’t supposed to skip." },
     { w: "v", who: "MIRA", x: "", t: "Good. Now we find out why." }
   ] },
 { n: 2, id: "VII.1 P02", img: "../../../assets/art/ch07/ch07-s1-p02.webp", set: "LAB",
   alt: "Pip claims traits blend like paint while Mira points at trays of purple and white pea blossoms.",
   lines: [
     { w: "f", who: "PIP", x: "stirring two paint pots", t: "Traits mix like paint! A good wall plus a normal wall makes a medium wall — after a few generations everything is medium!" },
     { w: "v", who: "MIRA", x: "", t: "If traits blended like paint, Pip, every useful change would wash out before it mattered. Let’s count instead of guessing." }
   ] },
 { n: 3, id: "VII.1 P03", img: "../../../assets/art/ch07/ch07-s1-p03.webp", set: "LAB",
   alt: "Purple and white pea blossoms on the greenhouse bench beside a Punnett square hologram.",
   overlay: "<svg viewBox=\"0 0 460 120\" width=\"100%\" style=\"display:block;max-height:140px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Vector genetics diagram\"><rect x=\"6\" y=\"6\" width=\"448\" height=\"108\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"16\" y=\"30\" fill=\"#f2b84b\" font-size=\"16\">F1 (Pp × Pp) → F2 PUNNETT 3:1</text><rect x=\"16\" y=\"42\" width=\"110\" height=\"30\" fill=\"#133746\" stroke=\"#3fe0cf\"/><text x=\"71\" y=\"62\" fill=\"#eaf4f4\" font-size=\"16\" text-anchor=\"middle\">PP (Purple)</text><rect x=\"132\" y=\"42\" width=\"110\" height=\"30\" fill=\"#133746\" stroke=\"#3fe0cf\"/><text x=\"187\" y=\"62\" fill=\"#eaf4f4\" font-size=\"16\" text-anchor=\"middle\">Pp (Purple)</text><rect x=\"16\" y=\"76\" width=\"110\" height=\"30\" fill=\"#133746\" stroke=\"#3fe0cf\"/><text x=\"71\" y=\"96\" fill=\"#eaf4f4\" font-size=\"16\" text-anchor=\"middle\">Pp (Purple)</text><rect x=\"132\" y=\"76\" width=\"110\" height=\"30\" fill=\"#2c2416\" stroke=\"#f2b84b\"/><text x=\"187\" y=\"96\" fill=\"#f2b84b\" font-size=\"16\" text-anchor=\"middle\">pp (White)</text><text x=\"260\" y=\"68\" fill=\"#5be08c\" font-size=\"16\">3 Purple : 1 White</text><text x=\"260\" y=\"94\" fill=\"#93aeb6\" font-size=\"16\">1 PP : 2 Pp : 1 pp</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Cross pure purple (PP) with white (pp) — every F₁ pea is purple (Pp). Cross two F₁s, and white returns right near 3:1." },
     { w: "a", who: "{P}", x: "", t: "Like drop rates in a game! Three in four, not a blend — two matching recessive packets (pp) bring it right back." },
     { w: "v", who: "MIRA", x: "", t: "Count enough offspring, and chance turns into a pattern." }
   ] },
 { n: 4, id: "VII.1 P04", img: "../../../assets/art/ch07/ch07-s1-p04.webp", set: "HISTORY",
   alt: "1860s Brno abbey garden: Gregor Mendel hand-pollinating pea blossoms with tweezers and recording tallies.",
   lines: [
     { w: "n", who: "NARRATOR", x: "BRNO · 1856–1866", t: "Gregor Mendel hand-pollinated roughly 28,000 pea plants, proving that traits pass on in discrete packets — alleles — governed by probability." }
   ] },
 { n: 5, id: "VII.1 P05", img: "../../../assets/art/ch07/ch07-s1-p05.webp", set: "HISTORY",
   alt: "1900 European botany desks: de Vries, Correns, and Tschermak rediscovering Mendel’s 1866 paper.",
   lines: [
     { w: "n", who: "NARRATOR", x: "EUROPE · 1900", t: "Mendel’s 1866 paper sat unread for thirty-four years until three botanists rediscovered the exact same 3:1 ratios independently in 1900." }
   ] },
 { n: 6, id: "VII.1 P06", img: "../../../assets/art/ch07/ch07-s1-p06.webp", set: "LAB",
   alt: "{P} and Mira stand ready at the corn-cob counting bench with purple-and-yellow ears and tally tablet.",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Let’s count real corn kernels, build the Punnett grid, and test small samples against big ones." },
     { w: "v", who: "MIRA", x: "", t: "Watch how noisy ten kernels look — and how fast two hundred lock onto 3:1." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
