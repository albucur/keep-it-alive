/* Keep It Alive · Chapter V · MIRA ASKS (The Code and the Copy) · 28 items.
   Difficulty tiers: 1 Tide Pool (8), 2 Reef (8), 3 Savanna Deck (6), 4 Deep Vent (6). */
(function () {
  'use strict';

  var items = [
    // ===== TIER 1 · TIDE POOL (8) =====
    { id: 'c5-t1-01', tier: 1, lesson: 'j1', kind: 'mc',
      q: 'In Avery, MacLeod & McCarty’s (1944) experiment, which enzyme alone stopped bacterial transformation?',
      opts: ['DNase (destroys DNA)', 'Protease (destroys protein)', 'RNase (destroys RNA)', 'Amylase (destroys starch)'],
      a: 0, why: 'Destroying proteins or RNA left transformation intact; only destroying DNA with DNase stopped it.' },

    { id: 'c5-t1-02', tier: 1, lesson: 'j1', kind: 'mc',
      q: 'In the 1952 Hershey–Chase blender experiment, which radioactive label entered the bacterial pellet to direct new phages?',
      opts: ['³²P (labelled DNA)', '³⁵S (labelled protein coat)', '¹⁴C (labelled glucose)', '¹⁸O (labelled water)'],
      a: 0, why: '³²P-labelled DNA entered the bacteria; ³⁵S-labelled protein coats stayed outside in the supernatant.' },

    { id: 'c5-t1-03', tier: 1, lesson: 'j1', kind: 'mc',
      q: 'During strawberry DNA extraction, what is the main job of adding dish detergent?',
      opts: ['Dissolve lipid cell and nuclear membranes to release DNA', 'Convert DNA into protein', 'Break covalent sugar–phosphate bonds', 'Heat the ethanol layer'],
      a: 0, why: 'Detergent disrupts phospholipid bilayers so DNA can spill out into the buffer.' },

    { id: 'c5-t1-04', tier: 1, lesson: 'j2', kind: 'mc',
      q: 'According to Chargaff’s rules for double-stranded DNA, which base always pairs with Adenine (A) and which with Guanine (G)?',
      opts: ['A pairs with T; G pairs with C', 'A pairs with G; T pairs with C', 'A pairs with C; G pairs with T', 'A pairs with U; G pairs with T'],
      a: 0, why: 'In double-stranded DNA, A pairs with T (%A = %T) and G pairs with C (%G = %C).' },

    { id: 'c5-t1-05', tier: 1, lesson: 'j2', kind: 'mc',
      q: 'What did the crisp X-shaped cross in Rosalind Franklin and Raymond Gosling’s Photo 51 reveal about DNA?',
      opts: ['DNA has a helical structure', 'DNA is a flat square sheet', 'DNA is made of amino acids', 'DNA contains sulfur bridges'],
      a: 0, why: 'X-ray diffraction through a helix produces the classic X-shaped cross seen in Photo 51.' },

    { id: 'c5-t1-06', tier: 1, lesson: 'j3', kind: 'mc',
      q: 'During transcription from a DNA template to mRNA, which RNA base replaces Thymine (T)?',
      opts: ['Uracil (U)', 'Guanine (G)', 'Cytosine (C)', 'Adenine (A)'],
      a: 0, why: 'RNA uses Uracil (U) instead of Thymine (T), so template DNA A pairs with mRNA U.' },

    { id: 'c5-t1-07', tier: 1, lesson: 'j3', kind: 'mc',
      q: 'Which cellular machine reads mRNA codons three bases at a time and links amino acids into a protein?',
      opts: ['Ribosome', 'Lysosome', 'Golgi vesicle', 'Vacuole'],
      a: 0, why: 'Ribosomes translate mRNA triplets into polypeptide chains with the help of tRNA carriers.' },

    { id: 'c5-t1-08', tier: 1, lesson: 'j4', kind: 'mc',
      q: 'Why do a muscle cell and a skin cell in the same organism look and act so differently?',
      opts: ['They carry the same DNA, but switch different sets of genes ON and OFF', 'They carry completely unrelated genomes', 'Skin cells have no DNA', 'Muscle cells use proteins instead of DNA for heredity'],
      a: 0, why: 'Differentiated cells share the same DNA roster; gene regulation flips different switches.' },

    // ===== TIER 2 · REEF (8) =====
    { id: 'c5-t2-01', tier: 2, lesson: 'j2', kind: 'num',
      gen: function (R) {
        var a = [18, 20, 22, 24, 26, 28, 30, 32][Math.floor(R.next() * 8)];
        var g = (100 - 2 * a) / 2;
        return {
          q: 'A double-stranded DNA sample contains ' + a + '% Adenine (A). By Chargaff’s rules, what percentage is Guanine (G)?',
          a: g, tol: 0.2, unit: '%',
          why: '%T = %A = ' + a + '%, leaving ' + (100 - 2 * a) + '% split equally between G and C → ' + g + '% G.'
        };
      } },

    { id: 'c5-t2-02', tier: 2, lesson: 'j3', kind: 'num',
      gen: function (R) {
        var aa = [15, 20, 25, 30, 35, 40, 45, 50][Math.floor(R.next() * 8)];
        var bases = aa * 3;
        return {
          q: 'An mRNA coding sequence (excluding the stop codon) is ' + bases + ' bases long. How many amino acids does it encode?',
          a: aa, tol: 0.2, unit: 'amino acids',
          why: 'Each amino acid is specified by one 3-base codon: ' + bases + ' ÷ 3 = ' + aa + ' amino acids.'
        };
      } },

    { id: 'c5-t2-03', tier: 2, lesson: 'j1', kind: 'num',
      gen: function (R) {
        var pel = [300, 320, 340, 360][Math.floor(R.next() * 4)];
        var tot = 400;
        var pct = (pel / tot) * 100;
        return {
          q: 'In a Hershey–Chase centrifuge run, ' + pel + ' of ' + tot + ' total ³²P counts are found in the bacterial pellet. What percentage of ³²P entered the bacteria?',
          a: pct, tol: 0.5, unit: '%',
          why: '(' + pel + ' ÷ ' + tot + ') × 100 = ' + pct + '%.'
        };
      } },

    { id: 'c5-t2-04', tier: 2, lesson: 'j2', kind: 'mc',
      q: 'In Meselson & Stahl’s (1958) experiment, after shifting ¹⁵N bacteria to ¹⁴N medium for ONE generation, what density band appeared?',
      opts: ['A single intermediate (hybrid ¹⁵N/¹⁴N) band', 'Two separate bands: one heavy and one light', 'Only a light ¹⁴N band', 'No DNA band at all'],
      a: 0, why: 'One single hybrid band at Generation 1 immediately ruled out conservative replication.' },

    { id: 'c5-t2-05', tier: 2, lesson: 'j3', kind: 'mc',
      q: 'Why must the genetic code use at least 3 bases per codon rather than 2?',
      opts: ['4² = 16 pairs cannot encode 20 amino acids, whereas 4³ = 64 triplets can', 'Ribosomes can only bind odd numbers of phosphates', 'RNA only has 3 kinds of bases', '2-letter codons cannot contain Uracil'],
      a: 0, why: 'With 4 bases, 2-base words give only 16 combinations (< 20 amino acids); 3-base codons give 64.' },

    { id: 'c5-t2-06', tier: 2, lesson: 'j3', kind: 'mc',
      q: 'What did Nirenberg & Matthaei (1961) discover by feeding cell-free ribosomes synthetic poly-U RNA (UUUUUU…)?',
      opts: ['The codon UUU specifies phenylalanine (Phe)', 'RNA cannot be translated outside a nucleus', 'UUU is a universal stop codon', 'Proteins can copy themselves without RNA'],
      a: 0, why: 'Poly-U produced chains of pure phenylalanine, cracking the very first codon: UUU = Phe.' },

    { id: 'c5-t2-07', tier: 2, lesson: 'j4', kind: 'mc',
      q: 'In a normal bacterial lac operon, under which sugar condition is lactose-enzyme transcription turned strongly ON?',
      opts: ['Lactose PRESENT and Glucose ABSENT', 'Lactose ABSENT and Glucose PRESENT', 'Both sugars ABSENT', 'Whenever the cell is cold'],
      a: 0, why: 'Lactose lifts the repressor; absence of preferred glucose allows high activation.' },

    { id: 'c5-t2-08', tier: 2, lesson: 'j4', kind: 'mc',
      q: 'A single base change turns codon UUU into UUC, and both codons still specify phenylalanine. What kind of mutation is this?',
      opts: ['Silent mutation', 'Nonsense mutation', 'Frameshift mutation', 'Translocation'],
      a: 0, why: 'Because the genetic code is redundant, UUU → UUC leaves the amino acid unchanged (silent).' },

    // ===== TIER 3 · SAVANNA DECK (6) =====
    { id: 'c5-t3-01', tier: 3, lesson: 'j2', kind: 'num',
      gen: function (R) {
        var g = [2, 3, 4][Math.floor(R.next() * 3)];
        var hybPct = 100 / Math.pow(2, g - 1);
        return {
          q: 'Heavy ¹⁵N DNA replicates semi-conservatively in light ¹⁴N medium for ' + g + ' generations. What percentage of the daughter double helices are hybrid (¹⁵N/¹⁴N)?',
          a: hybPct, tol: 0.5, unit: '%',
          why: 'The 2 original heavy strands always stay in 2 hybrid helices out of 2^' + g + ' = ' + Math.pow(2, g) + ' total → ' + hybPct + '%.'
        };
      } },

    { id: 'c5-t3-02', tier: 3, lesson: 'j2', kind: 'mc',
      q: 'Which Meselson & Stahl result at Generation 2 ruled out the dispersive copying model?',
      opts: ['Two distinct bands (50% hybrid + 50% light) instead of one uniform lighter band', 'One heavy band only', 'Three equally spaced bands', 'Disappearance of all DNA'],
      a: 0, why: 'Dispersive copying predicts one single intermediate band at Gen 2; seeing both hybrid and light bands ruled it out.' },

    { id: 'c5-t3-03', tier: 3, lesson: 'j3', kind: 'mc',
      q: 'How did Crick & Brenner (1961) prove with viral mutations that codons are 3 bases long?',
      opts: ['+1 or +2 base insertions broke the gene, whereas +3 insertions restored the reading frame and function', 'They weighed individual codons on a balance', 'They stained ribosomes with iodine', 'They showed +2 insertions restored function'],
      a: 0, why: 'Only multiples of three (+3 or −3) restored the downstream reading frame, proving a triplet code.' },

    { id: 'c5-t3-04', tier: 3, lesson: 'j3', kind: 'mc',
      q: 'A DNA template strand reads 3′-TAC-AAA-GGA-5′. What is the complementary 5′→3′ mRNA transcript?',
      opts: ['5′-AUG-UUU-CCU-3′', '5′-ATG-TTT-CCT-3′', '5′-TAC-AAA-GGA-3′', '5′-UAC-AAA-GGA-3′'],
      a: 0, why: 'Antiparallel RNA base-pairing: T→A, A→U, C→G, G→C gives 5′-AUG-UUU-CCU-3′.' },

    { id: 'c5-t3-05', tier: 3, lesson: 'j4', kind: 'num',
      gen: function (R) {
        var enz = [8, 10, 12, 15][Math.floor(R.next() * 4)];
        var rate = [100, 150, 200][Math.floor(R.next() * 3)];
        var saved = enz * rate;
        return {
          q: 'Switching OFF ' + enz + ' unneeded enzymes saves ' + rate + ' ATP/min per enzyme. How much ATP per minute does the operon switch save in total?',
          a: saved, tol: 1, unit: 'ATP/min',
          why: enz + ' × ' + rate + ' = ' + saved + ' ATP/min saved.'
        };
      } },

    { id: 'c5-t3-06', tier: 3, lesson: 'j4', kind: 'mc',
      q: 'If a mutation breaks the lac repressor protein so it can no longer bind the operator, what happens when NO lactose is present?',
      opts: ['The lac operon stays constitutively ON and wastes ATP', 'The lac operon is permanently locked OFF', 'DNA stops replicating', 'Glucose turns into lactose'],
      a: 0, why: 'Without a working repressor on the operator, RNA polymerase transcribes the lactose genes nonstop.' },

    // ===== TIER 4 · DEEP VENT (6) =====
    { id: 'c5-t4-01', tier: 4, lesson: 'j1', kind: 'mc',
      q: 'Why was Hershey & Chase’s 1952 phage experiment more decisive for skeptics than Avery’s 1944 experiment alone?',
      opts: ['It directly tracked ³²P DNA entering intact cells while ³⁵S protein stayed outside, answering doubts about trace protein contamination', 'It did not use bacteria', 'It proved RNA is the hereditary molecule in phages', 'It used X-ray crystallography'],
      a: 0, why: 'Skeptics wondered if Avery’s purified DNA still held trace protein; Hershey–Chase physically separated protein coats outside the cell.' },

    { id: 'c5-t4-02', tier: 4, lesson: 'j2', kind: 'num',
      gen: function (R) {
        var turns = [5, 8, 10, 12, 15][Math.floor(R.next() * 5)];
        var len = +(turns * 3.4).toFixed(1);
        return {
          q: 'B-DNA completes one full helical turn every 10 base pairs with a pitch of 3.4 nm. How long (in nm) is a stretch of ' + (turns * 10) + ' base pairs?',
          a: len, tol: 0.2, unit: 'nm',
          why: (turns * 10) + ' bp ÷ 10 bp/turn = ' + turns + ' turns × 3.4 nm/turn = ' + len + ' nm.'
        };
      } },

    { id: 'c5-t4-03', tier: 4, lesson: 'j3', kind: 'mc',
      q: 'Why is a single-base insertion near the start of a gene usually far more damaging than a single-base substitution near the end?',
      opts: ['An early +1 insertion shifts the reading frame for every downstream codon and often triggers a premature stop', 'Insertions delete the cell membrane', 'Substitutions cannot happen in DNA', 'Ribosomes skip the first 50 codons'],
      a: 0, why: 'Because codons are read without spaces, an early frameshift scrambles nearly the entire protein.' },

    { id: 'c5-t4-04', tier: 4, lesson: 'j3', kind: 'mc',
      q: 'In Beadle & Tatum’s (1941) Neurospora experiments, a mutant mould grew only when supplied with Compound C, not A or B. What did that show?',
      opts: ['The mutation knocked out the specific enzyme converting B → C', 'Neurospora does not use enzymes', 'Compound A is toxic to DNA', 'Every gene makes every enzyme'],
      a: 0, why: 'Bypassing the blocked step with downstream product C pinpointed the single broken enzyme.' },

    { id: 'c5-t4-05', tier: 4, lesson: 'j4', kind: 'mc',
      q: 'What did Barbara McClintock discover by studying speckled purple-and-gold maize kernels in the 1940s–1950s?',
      opts: ['Mobile genetic elements (‘jumping genes’) that move in the genome and regulate nearby genes', 'That maize lacks chromosomes', 'That chlorophyll is made of DNA', 'That mutations never change colour'],
      a: 0, why: 'McClintock discovered transposons that jump and switch pigment genes on or off during kernel development (1983 Nobel Prize).' },

    { id: 'c5-t4-06', tier: 4, lesson: 'j4', kind: 'mc',
      q: 'A bacterium has a mutation that changes one codon inside a gene from CAA (Gln) to UAA (STOP) halfway through. What is this mutation called?',
      opts: ['Nonsense mutation (premature stop, truncated protein)', 'Silent mutation', 'Beneficial operon switch', 'Semi-conservative replication'],
      a: 0, why: 'Changing an amino-acid codon into a stop codon (UAA, UAG, UGA) is a nonsense mutation that truncates the polypeptide.' }
  ];

  window.KIA_RIDE_DATA = {
    ch: 5,
    part: 'THE CODE AND THE COPY',
    items: items,
    homeLine: 'DNA carries the recipe, copies semi-conservatively, reads in triplets, and switches on demand.',
    certLine: 'Chapter V — The Code and the Copy — certified ✓ STABLE.',
    perfectLine: 'Every base paired, every frame aligned, every switch sharp. The Organism’s daughters are clean.',
    topLine: '“Copied, read, switched. Now it can have daughters that work.”',
    pipLine: '“Fine — four boring letters CAN hold the whole playbook. I’m still checking the next tank!”'
  };
})();
