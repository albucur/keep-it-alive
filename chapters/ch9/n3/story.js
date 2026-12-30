/* Keep It Alive · IX.3 · Three Domains and the Small — dedicated story panels + vector overlays (v2.15). */
window.KIA_STORY = [
 { n: 1, id: "IX.3 P01", img: "../../../assets/art/ch09/ch09-s3-p01.webp", set: "LAB",
   alt: "Microscope station showing glowing unseen pond microbes; {P} leans in amazed while Mira watches.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL SPECIMEN HALL. STATUS: UNKNOWN ORGANISMS: MANY." },
     { w: "a", who: "{P}", x: "", t: "A single drop of pond water is packed with tiny swimmers and crawlers! Are they all just bacteria?" },
     { w: "v", who: "MIRA", x: "", t: "Not even close. Most of life is invisible — and much of it isn’t bacteria." }
   ] },
 { n: 2, id: "IX.3 P02", img: "../../../assets/art/ch09/ch09-s3-p02.webp", set: "LAB",
   alt: "Pip claims tiny microbes are all simple and identical while {P} points at hairy ciliates and crawling amoebae.",
   lines: [
     { w: "f", who: "PIP", x: "shrugging at the slide", t: "Tiny means simple, and tiny things are all basically the same!" },
     { w: "a", who: "{P}", x: "", t: "Then why is one swimming with fine hairs, another crawling like a blob, and another built like a glass boat?" }
   ] },
 { n: 3, id: "IX.3 P03", img: "../../../assets/art/ch09/ch09-s3-p03.webp", set: "LAB",
   alt: "Hologram of diverse microbe clusters — rods, archaeal shapes, and spiky protists — beside the three-domain tree.",
   overlay: "<svg viewBox=\"0 0 460 112\" width=\"100%\" style=\"display:block;max-height:126px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Three-domain tree of life: Bacteria, Archaea, Eukarya\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"104\" rx=\"8\" fill=\"#081d26\" stroke=\"#3fe0cf\" stroke-width=\"2\"/><line x1=\"60\" y1=\"88\" x2=\"180\" y2=\"88\" stroke=\"#93aeb6\" stroke-width=\"3\"/><line x1=\"180\" y1=\"88\" x2=\"290\" y2=\"32\" stroke=\"#3fe0cf\" stroke-width=\"3\"/><line x1=\"180\" y1=\"88\" x2=\"250\" y2=\"70\" stroke=\"#f2b84b\" stroke-width=\"3\"/><line x1=\"250\" y1=\"70\" x2=\"310\" y2=\"62\" stroke=\"#f2b84b\" stroke-width=\"3\"/><line x1=\"250\" y1=\"70\" x2=\"310\" y2=\"92\" stroke=\"#5be08c\" stroke-width=\"3\"/><text x=\"20\" y=\"94\" fill=\"#93aeb6\" font-size=\"16\">LUCA</text><text x=\"300\" y=\"36\" fill=\"#3fe0cf\" font-size=\"16\">BACTERIA</text><text x=\"320\" y=\"66\" fill=\"#f2b84b\" font-size=\"16\">ARCHAEA</text><text x=\"320\" y=\"96\" fill=\"#5be08c\" font-size=\"16\">EUKARYA</text></svg>",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Ribosomal RNA sequencing split cellular life into three domains: Bacteria, Archaea, and Eukarya. And every microbe came from pre-existing life — never spontaneously from broth." }
   ] },
 { n: 4, id: "IX.3 P04", img: "../../../assets/art/ch09/ch09-s3-p04.webp", set: "HISTORY",
   alt: "1977 molecular lab: Carl Woese and George Fox comparing ribosomal RNA patterns that revealed Archaea.",
   lines: [
     { w: "n", who: "NARRATOR", x: "ILLINOIS · 1977", t: "Comparing ribosomal RNA, Carl Woese and George Fox discovered that many microbes called bacteria were a separate third domain: the Archaea." }
   ] },
 { n: 5, id: "IX.3 P05", img: "../../../assets/art/ch09/ch09-s3-p05.webp", set: "HISTORY",
   alt: "1860s Paris bench: Louis Pasteur’s curved swan-neck flasks keeping boiled broth clear while trapping airborne dust.",
   lines: [
     { w: "n", who: "NARRATOR", x: "1668–1860s · REDI, SPALLANZANI & PASTEUR", t: "Redi’s gauze jars, Spallanzani’s sealed flasks, and Pasteur’s curved swan-neck flasks proved living organisms come only from other living organisms." }
   ] },
 { n: 6, id: "IX.3 P06", img: "../../../assets/art/ch09/ch09-s3-p06.webp", set: "LAB",
   alt: "{P} smiles at the microscope with pond-water jars beside Mira’s glowing teal tablet.",
   overlay: "<svg viewBox=\"0 0 460 72\" width=\"100%\" style=\"display:block;max-height:84px;font-family:'Plex Mono',monospace;font-weight:700\" role=\"img\" aria-label=\"Key terms: three domains, archaea, protists\"><rect x=\"4\" y=\"4\" width=\"452\" height=\"64\" rx=\"8\" fill=\"#081d26\" stroke=\"#f2b84b\" stroke-width=\"2\"/><text x=\"230\" y=\"30\" fill=\"#f2b84b\" font-size=\"16\" text-anchor=\"middle\">THREE DOMAINS · ARCHAEA · PROTISTS</text><text x=\"230\" y=\"54\" fill=\"#3fe0cf\" font-size=\"16\" text-anchor=\"middle\">BIOGENESIS (PASTEUR)</text></svg>",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Tiny hidden players keeping the rhythm of the whole ecosystem!" },
     { w: "v", who: "MIRA", x: "", t: "Dial down the light diaphragm so transparent protists don’t wash out, and run the pond-water survey." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
