/* Keep It Alive · Chapter VI · MIRA ASKS (Splitting and Shuffling) · 28 items.
   Difficulty tiers: 1 Tide Pool (8), 2 Reef (8), 3 Savanna Deck (6), 4 Deep Vent (6). */
(function () {
  'use strict';

  var items = [
    // ===== TIER 1 · TIDE POOL (8) =====
    { id: 'c6-t1-01', tier: 1, lesson: 'k1', kind: 'mc',
      q: 'During which phase of the cell cycle is the cell’s DNA copied before mitosis begins?',
      opts: ['S phase of interphase', 'Metaphase', 'Telophase', 'Cytokinesis'],
      a: 0, why: 'DNA replication takes place in S (synthesis) phase of interphase before mitosis starts.' },

    { id: 'c6-t1-02', tier: 1, lesson: 'k1', kind: 'mc',
      q: 'In which stage of mitosis do condensed chromosomes line up single-file along the cell’s equator?',
      opts: ['Metaphase', 'Prophase', 'Anaphase', 'Interphase'],
      a: 0, why: 'Metaphase lines every chromosome up at the equator so sister chromatids split evenly.' },

    { id: 'c6-t1-03', tier: 1, lesson: 'k1', kind: 'mc',
      q: 'What happens during anaphase of mitosis?',
      opts: ['Sister chromatids are pulled apart to opposite poles of the cell', 'DNA is replicated for the first time', 'Homologous chromosomes swap segments', 'The nuclear envelope reforms'],
      a: 0, why: 'Spindle fibres shorten in anaphase, pulling identical sister chromatids to opposite poles.' },

    { id: 'c6-t1-04', tier: 1, lesson: 'k1', kind: 'mc',
      q: 'Who stained salamander-larva tissues with aniline dyes in 1882 and named the process mitosis?',
      opts: ['Walther Flemming', 'Gregor Mendel', 'Louis Pasteur', 'Jan van Helmont'],
      a: 0, why: 'Walther Flemming published his landmark 1882 drawings of nuclear threads and named mitosis.' },

    { id: 'c6-t1-05', tier: 1, lesson: 'k2', kind: 'mc',
      q: 'Which family of proteins rises and falls in rhythm to drive the cell cycle through its checkpoints?',
      opts: ['Cyclins', 'Amylases', 'Haemoglobins', 'Collagen fibres'],
      a: 0, why: 'Tim Hunt discovered cyclins in sea-urchin eggs; cyclin–CDK complexes gate cell-cycle transitions.' },

    { id: 'c6-t1-06', tier: 1, lesson: 'k2', kind: 'mc',
      q: 'If a cell’s DNA damage cannot be repaired at a checkpoint, what orderly fail-safe prevents it from dividing?',
      opts: ['Apoptosis (programmed cell death)', 'Faster mitosis', 'Photosynthesis', 'Meiosis II'],
      a: 0, why: 'Apoptosis safely dismantles irreparably damaged cells so mutations are not passed on.' },

    { id: 'c6-t1-07', tier: 1, lesson: 'k3', kind: 'mc',
      q: 'A diploid body cell has 2n = 16 chromosomes. After meiosis, how many chromosomes does each gamete carry?',
      opts: ['8 (haploid, n)', '16 (diploid, 2n)', '32 (tetraploid, 4n)', '4'],
      a: 0, why: 'Meiosis halves the chromosome number from 2n = 16 to n = 8.' },

    { id: 'c6-t1-08', tier: 1, lesson: 'k3', kind: 'mc',
      q: 'During which stage of meiosis does crossing over (exchange of matching segments between homologous chromosomes) occur?',
      opts: ['Prophase I', 'Metaphase II', 'Anaphase II', 'Telophase II'],
      a: 0, why: 'Homologous chromosomes pair up and exchange matching segments at chiasmata in Prophase I.' },

    // ===== TIER 2 · REEF (8) =====
    { id: 'c6-t2-01', tier: 2, lesson: 'k1', kind: 'num',
      gen: function (R) {
        var tot = [100, 200, 250][Math.floor(R.next() * 3)];
        var pct = [16, 20, 24, 28, 32][Math.floor(R.next() * 5)];
        var div = (tot * pct) / 100;
        return {
          q: 'In an onion root-tip squash, ' + div + ' cells out of ' + tot + ' counted show visible chromosomes (P+M+A+T). What is the mitotic index (as a percentage)?',
          a: pct, tol: 0.5, unit: '%',
          why: 'MI = (' + div + ' ÷ ' + tot + ') × 100 = ' + pct + '%.'
        };
      } },

    { id: 'c6-t2-02', tier: 2, lesson: 'k1', kind: 'num',
      gen: function (R) {
        var cyc = [20, 24, 30][Math.floor(R.next() * 3)];
        var cnt = [10, 15, 20][Math.floor(R.next() * 3)];
        var tot = 200;
        var dur = +((cnt / tot) * cyc).toFixed(2);
        return {
          q: 'A root-tip cell cycle lasts ' + cyc + ' hours. In a sample of ' + tot + ' cells, ' + cnt + ' are in prophase. Estimate the duration of prophase (in hours).',
          a: dur, tol: 0.1, unit: 'h',
          why: '(' + cnt + ' ÷ ' + tot + ') × ' + cyc + ' h = ' + dur + ' h.'
        };
      } },

    { id: 'c6-t2-03', tier: 2, lesson: 'k2', kind: 'num',
      gen: function (R) {
        var d = [4, 5, 6, 7][Math.floor(R.next() * 4)];
        var cells = Math.pow(2, d);
        return {
          q: 'A single checkpoint-deficient cell divides unchecked through ' + d + ' complete rounds of mitosis. How many cells are present after ' + d + ' doublings?',
          a: cells, tol: 0.5, unit: 'cells',
          why: 'Each mitosis doubles the count: 2^' + d + ' = ' + cells + ' cells.'
        };
      } },

    { id: 'c6-t2-04', tier: 2, lesson: 'k3', kind: 'num',
      gen: function (R) {
        var n = [3, 4, 5, 6, 7][Math.floor(R.next() * 5)];
        var combos = Math.pow(2, n);
        return {
          q: 'An organism has n = ' + n + ' homologous chromosome pairs (2n = ' + (2 * n) + '). Ignoring crossing over, how many genetically different gametes can independent assortment alone produce?',
          a: combos, tol: 0.5, unit: 'gametes',
          why: 'Independent assortment produces 2^n = 2^' + n + ' = ' + combos + ' combinations.'
        };
      } },

    { id: 'c6-t2-05', tier: 2, lesson: 'k1', kind: 'mc',
      q: 'Why does counting only cells along the outer edge of an onion root tip distort the mitotic index?',
      opts: ['Active division is concentrated in the apical meristem, so the edge underestimates the true meristem mitotic index', 'Outer cells have no chromosomes', 'Stain only works on animal cells', 'Mitosis never occurs in plants'],
      a: 0, why: 'Cell division occurs mainly in the meristem zone just behind the root cap; biased edge sampling lowers MI.' },

    { id: 'c6-t2-06', tier: 2, lesson: 'k2', kind: 'mc',
      q: 'What does the M (spindle) checkpoint verify before allowing anaphase to begin?',
      opts: ['Every chromosome is properly attached to spindle fibres from opposite poles', 'The cell has finished photosynthesis', 'Lactose is absent from the medium', 'All ribosomes have been destroyed'],
      a: 0, why: 'If any chromosome is unattached at Metaphase, the M checkpoint pauses anaphase to prevent unequal chromosome sets.' },

    { id: 'c6-t2-07', tier: 2, lesson: 'k3', kind: 'mc',
      q: 'What would happen to a sexually reproducing species if its gametes were made by mitosis instead of meiosis?',
      opts: ['Chromosome count would double every generation (2n → 4n → 8n…)', 'Chromosome count would stay constant', 'Chromosome count would drop to zero', 'Every gamete would lose its cell membrane'],
      a: 0, why: 'August Weismann proved halving is mandatory; fusing two 2n cells doubles chromosome count every generation.' },

    { id: 'c6-t2-08', tier: 2, lesson: 'k3', kind: 'mc',
      q: 'Why was the roundworm Ascaris ideal for Édouard van Beneden’s 1883 proof of meiotic halving?',
      opts: ['It has only 4 very large body chromosomes, making 4 → 2 halving easy to count under a light microscope', 'It reproduces without DNA', 'It has 500 tiny chromosomes', 'It glows in the dark'],
      a: 0, why: 'With just 4 large chromosomes in body cells, van Beneden clearly counted 2 in eggs and 2 in sperm.' },

    // ===== TIER 3 · SAVANNA DECK (6) =====
    { id: 'c6-t3-01', tier: 3, lesson: 'k2', kind: 'mc',
      q: 'A biopsy shows a very high mitotic index, irregular chromosome counts, and cells dividing despite severe DNA breaks. What is the best diagnosis?',
      opts: ['Broken cell-cycle checkpoints and failed apoptosis (uncontrolled tumour proliferation)', 'Normal healthy wound healing', 'Normal meiosis in skin tissue', 'Under-stained onion cells'],
      a: 0, why: 'Normal healing still pauses to repair DNA; dividing with broken DNA and abnormal chromosome counts signals lost checkpoints.' },

    { id: 'c6-t3-02', tier: 3, lesson: 'k2', kind: 'mc',
      q: 'You need damaged tissue to heal quickly WITHOUT becoming cancerous. Which design rule works?',
      opts: ['Keep G1, G2, and M checkpoints + apoptosis active while supplying growth signals only until the gap closes', 'Disable G1 and G2 checkpoints permanently for maximum speed', 'Skip S phase so divisions take half the time', 'Disable spindle fibres'],
      a: 0, why: 'Safe rapid repair uses growth signals with intact checkpoints and contact inhibition so damaged cells still pause or undergo apoptosis.' },

    { id: 'c6-t3-03', tier: 3, lesson: 'k1', kind: 'num',
      gen: function (R) {
        var n = [8, 12, 16, 20][Math.floor(R.next() * 4)];
        return {
          q: 'A diploid cell has 2n = ' + n + ' chromosomes before S phase. After completing mitosis and cytokinesis, how many chromosomes does EACH daughter cell contain?',
          a: n, tol: 0.2, unit: 'chromosomes',
          why: 'Mitosis preserves chromosome number: each identical daughter cell still has 2n = ' + n + ' chromosomes.'
        };
      } },

    { id: 'c6-t3-04', tier: 3, lesson: 'k3', kind: 'mc',
      q: 'How does crossing over in Prophase I increase genetic variation beyond independent assortment alone?',
      opts: ['It creates new combinations of alleles along the same chromosome, breaking up linked traits', 'It doubles the number of chromosomes in each gamete', 'It turns haploid cells into diploid cells', 'It copies DNA a second time between Meiosis I and II'],
      a: 0, why: 'Without crossing over, alleles on the same chromosome would always travel together; swapping segments creates recombinant chromatids.' },

    { id: 'c6-t3-05', tier: 3, lesson: 'k2', kind: 'mc',
      q: 'What did Theodor Boveri (1914) conclude from sea-urchin eggs fertilised by two sperm (producing abnormal chromosome sets)?',
      opts: ['Each chromosome carries distinct essential information, and abnormal chromosome sets can drive cancer', 'Chromosomes are interchangeable filler', 'Sea urchins do not undergo mitosis', 'DNA is made of protein'],
      a: 0, why: 'Boveri showed development fails without a complete chromosome set and linked abnormal chromosome sets to cancer.' },

    { id: 'c6-t3-06', tier: 3, lesson: 'k3', kind: 'num',
      gen: function (R) {
        var n = [2, 3, 4][Math.floor(R.next() * 3)];
        var z = Math.pow(4, n);
        return {
          q: 'Two parents of a species with n = ' + n + ' pairs each make 2^' + n + ' gamete types by independent assortment. How many distinct zygote combinations (2ⁿ × 2ⁿ) can random fertilisation produce?',
          a: z, tol: 0.5, unit: 'combinations',
          why: '2^' + n + ' × 2^' + n + ' = 4^' + n + ' = ' + z + ' zygote combinations (before crossing over!).'
        };
      } },

    // ===== TIER 4 · DEEP VENT (6) =====
    { id: 'c6-t4-01', tier: 4, lesson: 'k3', kind: 'mc',
      q: 'Mira argues: “Exact copying by mitosis is always superior — why risk shuffling a winning genome?” Best response?',
      opts: ['Concede for unchanging conditions, but refute for changing environments: clonal populations can all be wiped out together, whereas meiotic variation lets some offspring survive new threats', 'Agree completely; meiosis is just a copying error', 'Claim mitosis halves chromosomes too', 'Claim mutations only happen during mitosis'],
      a: 0, why: 'Cloning wins in a static tank, but genetic variation from meiosis is insurance against shifting environments and pathogens.' },

    { id: 'c6-t4-02', tier: 4, lesson: 'k3', kind: 'mc',
      q: 'Mira tests you: “Isn’t meiosis just mitosis run twice in a row?” How do you correct her?',
      opts: ['Refute: mitosis run twice includes two S phases and makes identical 2n cells; meiosis has ONE S phase, pairs homologs for crossing over, separates homologs in Meiosis I, and yields four varied haploid (n) cells', 'Agree: two mitoses produce four haploid gametes', 'Refute: meiosis has zero DNA replication', 'Agree: homologous chromosomes pair during mitosis too'],
      a: 0, why: 'Meiosis I is a reduction division separating homologous pairs after crossing over — fundamentally different from mitosis.' },

    { id: 'c6-t4-03', tier: 4, lesson: 'k2', kind: 'mc',
      q: 'A drug blocks cyclin breakdown right after metaphase. What happens to the dividing cell?',
      opts: ['It stalls and cannot cleanly exit mitosis into G1 because cyclin must fall to reset the cycle', 'It divides ten times faster', 'It immediately undergoes meiosis', 'It converts into a plant cell'],
      a: 0, why: 'Cyclins must both rise to trigger mitosis and be degraded afterward so the cell can complete exit and reset for G1.' },

    { id: 'c6-t4-04', tier: 4, lesson: 'k1', kind: 'mc',
      q: 'Why does Rudolf Virchow’s 1855 aphorism “omnis cellula e cellula” rule out spontaneous generation of new tissues?',
      opts: ['Every new cell arises strictly by division of a pre-existing cell, maintaining an unbroken chain of hereditary material', 'Cells crystallise out of salt water', 'Only bacteria have cells', 'Mitosis destroys DNA'],
      a: 0, why: 'Continuity of life means cells come only from dividing parent cells, carrying copied DNA forward.' },

    { id: 'c6-t4-05', tier: 4, lesson: 'k3', kind: 'mc',
      q: 'If nondisjunction fails to separate one homologous pair during Meiosis I in a 2n = 8 organism, what chromosome counts appear in the 4 resulting gametes?',
      opts: ['Two gametes with n+1 = 5 and two gametes with n−1 = 3', 'Four normal gametes with 4 each', 'Two gametes with 8 and two with 4', 'Four gametes with 0'],
      a: 0, why: 'Both homologs move to one pole in Meiosis I, so after Meiosis II two gametes gain an extra chromosome (n+1) and two miss one (n−1).' },

    { id: 'c6-t4-06', tier: 4, lesson: 'k2', kind: 'mc',
      q: 'Why does developing cancer usually require MULTIPLE mutations rather than a single typo in one gene?',
      opts: ['Cells have layered safeguards (multiple checkpoints, DNA repair pathways, and apoptosis), so several controls must fail before proliferation becomes truly uncontrolled', 'Cells only have one chromosome', 'DNA never mutates twice', 'Checkpoints only exist in sea urchins'],
      a: 0, why: 'Redundant tumour-suppressor checkpoints and apoptosis back each other up; cancer evolves when multiple brakes fail.' }
  ];

  window.KIA_RIDE_DATA = {
    ch: 6,
    part: 'SPLITTING AND SHUFFLING',
    items: items,
    homeLine: 'Mitosis keeps the recipe exact; checkpoints guard the count; meiosis halves and shuffles the deck.',
    certLine: 'Chapter VI — Splitting and Shuffling — certified ✓ STABLE.',
    perfectLine: 'Every chromatid accounted for, every gate armed, every deck cleanly shuffled.',
    topLine: '“Same dance, different ending. One keeps the recipe, one shuffles it.”',
    pipLine: '“Okay, okay — roughly half is NOT close enough. My sticky notes are right-side up now… mostly.”'
  };
})();
