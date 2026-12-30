/* Keep It Alive · VII.3 · Family Trees — dedicated story panels + vector overlays (v2.13). */
window.KIA_STORY = [
 { n: 1, id: "VII.3 P01", img: "../../../assets/art/ch07/ch07-s3-p01.webp", set: "LAB",
   alt: "Night watch greenhouse: {P} and Mira review three-generation biodome animal records on a clipboard.",
   overlay: "<svg data-nofit=\"1\" viewBox=\"0 0 460 146\" width=\"100%\" style=\"display:block;max-height:160px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Vector genetics diagram\"><rect x=\"6\" y=\"6\" width=\"448\" height=\"134\" rx=\"8\" fill=\"#081d26\" stroke=\"#f2b84b\" stroke-width=\"2\"/><text x=\"16\" y=\"28\" fill=\"#f2b84b\" font-size=\"16\">3-GENERATION TANK-FISH PEDIGREE</text><rect x=\"44\" y=\"40\" width=\"22\" height=\"22\" fill=\"#081d26\" stroke=\"#eaf4f4\" stroke-width=\"2\"/><line x1=\"66\" y1=\"51\" x2=\"100\" y2=\"51\" stroke=\"#eaf4f4\" stroke-width=\"2\"/><circle cx=\"111\" cy=\"51\" r=\"11\" fill=\"#081d26\" stroke=\"#eaf4f4\" stroke-width=\"2\"/><line x1=\"83\" y1=\"51\" x2=\"83\" y2=\"82\" stroke=\"#eaf4f4\" stroke-width=\"2\"/><rect x=\"72\" y=\"82\" width=\"22\" height=\"22\" fill=\"#f2b84b\" stroke=\"#f2b84b\" stroke-width=\"2\"/><text x=\"150\" y=\"52\" fill=\"#eaf4f4\" font-size=\"16\"><tspan x=\"150\" dy=\"0\">□ Male   ○ Female</tspan><tspan x=\"150\" dy=\"24\">■ Affected</tspan></text><text x=\"150\" y=\"104\" fill=\"#3fe0cf\" font-size=\"16\"><tspan x=\"150\" dy=\"0\">Unaffected parents →</tspan><tspan x=\"150\" dy=\"24\">affected child</tspan></text></svg>",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · GREENHOUSE. STATUS: RECORDS: THREE GENERATIONS · PATTERN: UNKNOWN." },
     { w: "a", who: "{P}", x: "", t: "We can’t run test crosses on the biodome’s rare fish — we only have three generations of family records!" },
     { w: "v", who: "MIRA", x: "", t: "Then we read the family tree." }
   ] },
 { n: 2, id: "VII.3 P02", img: "../../../assets/art/ch07/ch07-s3-p02.webp", set: "LAB",
   alt: "Pip dismisses skipped generations as random while {P} points at repeating family clusters.",
   overlay: "<svg viewBox=\"0 0 460 96\" width=\"100%\" style=\"display:block;max-height:140px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Vector genetics diagram\"><rect x=\"6\" y=\"6\" width=\"448\" height=\"84\" rx=\"8\" fill=\"#081d26\" stroke=\"#ff6b6b\" stroke-width=\"2\"/><text x=\"16\" y=\"30\" fill=\"#ff6b6b\" font-size=\"16\">RULE OF CONTRADICTION</text><text x=\"16\" y=\"56\" fill=\"#eaf4f4\" font-size=\"16\">Skipped generation → NOT Dominant!</text><text x=\"16\" y=\"80\" fill=\"#3fe0cf\" font-size=\"16\">Father → Son pass → NOT X-linked!</text></svg>",
   lines: [
     { w: "f", who: "PIP", x: "shrugging at the clipboard", t: "If a trait skips a generation, it’s just random luck!" },
     { w: "a", who: "{P}", x: "", t: "Random doesn’t keep popping back up in the exact same branches, Pip." }
   ] },
 { n: 3, id: "VII.3 P03", img: "../../../assets/art/ch07/ch07-s3-p03.webp", set: "LAB",
   alt: "Mira explains autosomal recessive, autosomal dominant, and X-linked recessive pedigree elimination rules.",
   overlay: "<svg viewBox=\"0 0 460 108\" width=\"100%\" style=\"display:block;max-height:140px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Vector genetics diagram\"><rect x=\"6\" y=\"6\" width=\"448\" height=\"96\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><text x=\"16\" y=\"28\" fill=\"#f2b84b\" font-size=\"16\">THREE PEDIGREE SIGNATURES</text><text x=\"16\" y=\"52\" fill=\"#5be08c\" font-size=\"16\">Autosomal Recessive: skips gens (Aa×Aa)</text><text x=\"16\" y=\"74\" fill=\"#3fe0cf\" font-size=\"16\">Autosomal Dominant: every generation</text><text x=\"16\" y=\"96\" fill=\"#f2b84b\" font-size=\"16\">X-linked Recessive: mostly males</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Test each hypothesis against every parent–child link. Unaffected parents with an affected child rule out dominant. Father-to-son transmission rules out X-linked." },
     { w: "a", who: "{P}", x: "", t: "Detective work with squares and circles!" },
     { w: "v", who: "MIRA", x: "", t: "And the suspect is whichever pattern survives every generation without one contradiction." }
   ] },
 { n: 4, id: "VII.3 P04", img: "../../../assets/art/ch07/ch07-s3-p04.webp", set: "HISTORY",
   alt: "1902 London hospital study: Archibald Garrod examining family pedigrees of alkaptonuria.",
   lines: [
     { w: "n", who: "NARRATOR", x: "LONDON · 1902", t: "Archibald Garrod traced alkaptonuria across human families as a recessive trait — linking genes directly to biochemical enzyme steps." }
   ] },
 { n: 5, id: "VII.3 P05", img: "../../../assets/art/ch07/ch07-s3-p05.webp", set: "HISTORY",
   alt: "19th-century European royal pedigree chart tracing X-linked haemophilia from Queen Victoria.",
   lines: [
     { w: "n", who: "NARRATOR", x: "EUROPE · 1800s–1900s", t: "Pedigrees descended from Queen Victoria mapped haemophilia across royal houses as an X-linked recessive trait carried by mothers and expressed mainly in sons." }
   ] },
 { n: 6, id: "VII.3 P06", img: "../../../assets/art/ch07/ch07-s3-p06.webp", set: "LAB",
   alt: "{P} and Mira stand ready at the pedigree clipboard bench with coloured markers.",
   overlay: "<svg viewBox=\"0 0 460 96\" width=\"100%\" style=\"display:block;max-height:140px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Vector genetics diagram\"><rect x=\"6\" y=\"6\" width=\"448\" height=\"84\" rx=\"8\" fill=\"#081d26\" stroke=\"#5be08c\" stroke-width=\"2\"/><text x=\"16\" y=\"30\" fill=\"#5be08c\" font-size=\"16\">PEDIGREE PUZZLE BENCH</text><text x=\"16\" y=\"56\" fill=\"#eaf4f4\" font-size=\"16\">Test each pattern; red flash = ruled out.</text><text x=\"16\" y=\"80\" fill=\"#3fe0cf\" font-size=\"16\">Surviving pattern fits every generation.</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Let’s crack the biodome pedigree cases and flag every contradiction." },
     { w: "v", who: "MIRA", x: "", t: "One red contradiction eliminates a pattern on the spot." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
