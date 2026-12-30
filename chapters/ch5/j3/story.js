/* Keep It Alive · V.3 · Reading the Recipe — dedicated story panels (v2.11). */
window.KIA_STORY = [
 { n: 1, id: "V.3 P01", img: "../../../assets/art/ch05/ch05-s3-p01.webp", set: "LAB",
   alt: "Molecular bay night watch: DNA copies cleanly at 99% fidelity, yet the protein output gauge still reads zero.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · MOLECULAR BAY. STATUS: DNA COPIES: CLEAN · PROTEIN OUTPUT: 0." },
     { w: "a", who: "{P}", x: "", t: "The playbook is copied — why aren’t any enzymes coming off the line?" },
     { w: "v", who: "MIRA", x: "", t: "A recipe nobody reads feeds nobody. Now we translate four DNA letters into twenty amino acids." }
   ] },
 { n: 2, id: "V.3 P02", img: "../../../assets/art/ch05/ch05-s3-p02.webp", set: "LAB",
   alt: "Pip holds up four coloured tiles claiming one letter per amino acid while Mira points at twenty empty amino-acid slots.",
   lines: [
     { w: "f", who: "PIP", x: "holding four base tiles", t: "One letter, one amino acid! Easy!" },
     { w: "a", who: "{P}", x: "", t: "Four letters only name four amino acids, Pip. Even two-letter pairs only give 4² = 16 — still short of twenty!" },
     { w: "v", who: "MIRA", x: "", t: "Three letters give 4³ = 64 codons. Enough for all twenty amino acids, stop signals, and spare synonyms." }
   ] },
 { n: 3, id: "V.3 P03", img: "../../../assets/art/ch05/ch05-s3-p03.webp", set: "LAB",
   alt: "Hologram of transcription and translation: DNA opens to transcribe mRNA, which feeds through a ribosome as clover-shaped tRNA carriers deliver amino-acid beads.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Step one — transcription: copy one DNA gene into single-stranded messenger RNA (replacing T with U)." },
     { w: "a", who: "{P}", x: "", t: "Step two — translation: the ribosome reads mRNA three letters at a time, and clover-shaped tRNAs snap in the matching amino acids!" },
     { w: "v", who: "MIRA", x: "", t: "And because there are no spaces between codons, starting one letter off scrambles the entire reading frame." }
   ] },
 { n: 4, id: "V.3 P04", img: "../../../assets/art/ch05/ch05-s3-p04.webp", set: "HISTORY",
   alt: "1941 Stanford laboratory: Beadle and Tatum’s rows of Neurospora bread-mould culture tubes tested across nutrient media.",
   lines: [
     { w: "n", who: "NARRATOR", x: "STANFORD · 1941", t: "George Beadle and Edward Tatum X-rayed bread mould Neurospora and showed each mutation knocked out a single specific enzyme — linking genes directly to proteins." },
     { w: "v", who: "MIRA", x: "", t: "One gene, one polypeptide — the bridge from DNA to Chapter II’s enzymes." }
   ] },
 { n: 5, id: "V.3 P05", img: "../../../assets/art/ch05/ch05-s3-p05.webp", set: "HISTORY",
   alt: "1961 molecular biology bench: Crick, Brenner, and Nirenberg’s phage plates and 20-tube cell-free translation rack.",
   lines: [
     { w: "n", who: "NARRATOR", x: "1961 · CAMBRIDGE & NIH", t: "Francis Crick and Sydney Brenner proved with +1/+2/+3 viral mutations that the code is read in triplets. The same year, Nirenberg and Matthaei fed ribosomes poly-U RNA and got pure phenylalanine: UUU = Phe." }
   ] },
 { n: 6, id: "V.3 P06", img: "../../../assets/art/ch05/ch05-s3-p06.webp", set: "LAB",
   alt: "{P} and Mira stand ready at the Codon Wheel Decoder bench with sequence strips, ribosome model, and amino-acid beads.",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Three letters a word, and a code with synonyms — like cracking a save-file cipher." },
     { w: "v", who: "MIRA", x: "", t: "Transcribe the strand, decode the protein, and see what one inserted base does to the reading frame." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
