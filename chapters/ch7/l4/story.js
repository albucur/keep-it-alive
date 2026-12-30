/* Keep It Alive · VII.4 · Beyond Simple Dominance — dedicated story panels + vector overlays (v2.13). */
window.KIA_STORY = [
 { n: 1, id: "VII.4 P01", img: "../../../assets/art/ch07/ch07-s4-p01.webp", set: "LAB",
   alt: "Night watch greenhouse: intermediate pink flowers and a smooth range of shore-plant heights on the bench.",
   overlay: "<svg viewBox=\"0 0 460 144\" width=\"100%\" style=\"display:block;max-height:190px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Vector genetics diagram\"><rect x=\"6\" y=\"6\" width=\"448\" height=\"132\" rx=\"8\" fill=\"#081d26\" stroke=\"#f2b84b\" stroke-width=\"2\"/><text x=\"16\" y=\"30\" fill=\"#f2b84b\" font-size=\"16\">RATIOS NOT 3:1 · TWO CLUES</text><text x=\"16\" y=\"56\" fill=\"#eaf4f4\" font-size=\"16\"><tspan x=\"16\" dy=\"0\">Red × White flowers →</tspan><tspan x=\"16\" dy=\"24\">100% Pink (1:2:1)</tspan></text><text x=\"16\" y=\"104\" fill=\"#3fe0cf\" font-size=\"16\"><tspan x=\"16\" dy=\"0\">Shore plant height →</tspan><tspan x=\"16\" dy=\"24\">smooth bell curve</tspan></text></svg>",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · GREENHOUSE. STATUS: RATIOS: NOT 3:1." },
     { w: "a", who: "{P}", x: "", t: "These flowers came out pink, and the shore plants form a smooth curve of heights — no 3:1 split anywhere!" },
     { w: "v", who: "MIRA", x: "", t: "Good catch. Watch how packets combine when dominance isn’t simple." }
   ] },
 { n: 2, id: "VII.4 P02", img: "../../../assets/art/ch07/ch07-s4-p02.webp", set: "LAB",
   alt: "Pip claims pink flowers prove Mendel was wrong and paint-blending wins after all.",
   lines: [
     { w: "f", who: "PIP", x: "holding a pink blossom triumphantly", t: "Aha! Pink flowers! Mendel was wrong — traits DO blend like paint!" },
     { w: "v", who: "MIRA", x: "", t: "Cross two pink flowers, Pip. Pure red and pure white pop right back out in 1:2:1. Packets never blended." }
   ] },
 { n: 3, id: "VII.4 P03", img: "../../../assets/art/ch07/ch07-s4-p03.webp", set: "LAB",
   alt: "Mira and {P} compare incomplete dominance, codominance, multiple ABO alleles, and polygenic height curves.",
   overlay: "<svg viewBox=\"0 0 460 114\" width=\"100%\" style=\"display:block;max-height:140px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Vector genetics diagram\"><rect x=\"6\" y=\"6\" width=\"448\" height=\"102\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"16\" y=\"28\" fill=\"#f2b84b\" font-size=\"16\">FOUR NON-MENDELIAN MODES</text><text x=\"16\" y=\"52\" fill=\"#eaf4f4\" font-size=\"16\">1. Incomplete: Pink (CᴿCᵂ) → F₂ 1:2:1</text><text x=\"16\" y=\"74\" fill=\"#3fe0cf\" font-size=\"16\">2. Codominant + 3. Multiple: ABO (IᴬIᴮ)</text><text x=\"16\" y=\"96\" fill=\"#5be08c\" font-size=\"16\">4. Polygenic: k additive genes → bell</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Incomplete dominance gives an intermediate heterozygote; codominance expresses BOTH alleles (Type AB); multiple alleles give A, B, and O; polygenic traits stack many discrete genes into a bell curve." },
     { w: "a", who: "{P}", x: "", t: "Like a volleyball team — the team score looks smooth, but each player’s skill is still a separate packet!" },
     { w: "v", who: "MIRA", x: "", t: "Mendel’s rules bend. They don’t break." }
   ] },
 { n: 4, id: "VII.4 P04", img: "../../../assets/art/ch07/ch07-s4-p04.webp", set: "HISTORY",
   alt: "1901 Vienna laboratory: Karl Landsteiner inspecting agglutinated blood-typing plates.",
   lines: [
     { w: "n", who: "NARRATOR", x: "VIENNA · 1900–1901", t: "Karl Landsteiner discovered human ABO blood groups by watching which blood mixtures clumped — proving multiple alleles and codominance (1930 Nobel Prize)." }
   ] },
 { n: 5, id: "VII.4 P05", img: "../../../assets/art/ch07/ch07-s4-p05.webp", set: "HISTORY",
   alt: "1909 Swedish greenhouse bench: Herman Nilsson-Ehle sorting wheat kernels from white through pale pink to deep red.",
   lines: [
     { w: "n", who: "NARRATOR", x: "SWEDEN · 1909", t: "Herman Nilsson-Ehle crossed wheat kernels and proved that just three additive Mendelian genes create a smooth range of shades — rescuing particulate inheritance for continuous traits." }
   ] },
 { n: 6, id: "VII.4 P06", img: "../../../assets/art/ch07/ch07-s4-p06.webp", set: "LAB",
   alt: "Evening greenhouse: {P} and Mira stand ready at the blood-typing card and polygenic histogram bench.",
   overlay: "<svg viewBox=\"0 0 460 96\" width=\"100%\" style=\"display:block;max-height:140px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Vector genetics diagram\"><rect x=\"6\" y=\"6\" width=\"448\" height=\"84\" rx=\"8\" fill=\"#081d26\" stroke=\"#5be08c\" stroke-width=\"2\"/><text x=\"16\" y=\"30\" fill=\"#5be08c\" font-size=\"16\">BLOOD-TYPE &amp; POLYGENIC BENCH</text><text x=\"16\" y=\"56\" fill=\"#eaf4f4\" font-size=\"16\">Anti-A / Anti-B clumps → A, B, AB, or O</text><text x=\"16\" y=\"80\" fill=\"#3fe0cf\" font-size=\"16\">Raise gene count k → histogram smooths!</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Traits don’t blend like paint. They’re handed on in packets, and packets can hide." },
     { w: "a", who: "{P}", x: "", t: "Let’s run the Blood-Type Card Lab and dial up the polygenic height curve." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
