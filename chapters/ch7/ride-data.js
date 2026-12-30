/* Keep It Alive · Chapter VII · MIRA ASKS (Packets, Not Paint) · 28 items.
   Difficulty tiers: 1 Tide Pool (8), 2 Reef (8), 3 Savanna Deck (6), 4 Deep Vent (6). */
(function () {
  'use strict';

  var items = [
    // ===== TIER 1 · TIDE POOL (8) =====
    { id: 'c7-t1-01', tier: 1, lesson: 'l1', kind: 'mc',
      q: 'In a monohybrid cross between two heterozygotes (Pp × Pp) with complete dominance, what is the expected F₂ phenotype ratio?',
      opts: ['3 dominant : 1 recessive', '1 dominant : 1 recessive', '2 dominant : 1 recessive', 'All intermediate'],
      a: 0, why: 'Pp × Pp gives 1 PP : 2 Pp : 1 pp genotypes, producing a 3:1 dominant-to-recessive phenotype ratio.' },

    { id: 'c7-t1-02', tier: 1, lesson: 'l1', kind: 'mc',
      q: 'Why can a recessive trait skip a generation and then reappear intact in grandchildren?',
      opts: ['Heterozygous parents carry the recessive allele hidden behind a dominant allele without blending it', 'The trait disappears and mutates back randomly', 'Traits mix like paint and then unmix', 'Recessive alleles are stored in mitochondria'],
      a: 0, why: 'Discrete alleles stay intact inside heterozygotes (Pp) and reappear whenever two recessive alleles meet (pp).' },

    { id: 'c7-t1-03', tier: 1, lesson: 'l1', kind: 'mc',
      q: 'What is the expected offspring phenotype ratio of a test cross between a heterozygote (Pp) and a homozygous recessive (pp)?',
      opts: ['1 dominant : 1 recessive (50% : 50%)', '3 dominant : 1 recessive', '100% dominant', '100% recessive'],
      a: 0, why: 'Pp makes 50% P and 50% p gametes; paired with p from pp, half are Pp (dominant) and half are pp (recessive).' },

    { id: 'c7-t1-04', tier: 1, lesson: 'l2', kind: 'mc',
      q: 'Who spotted a single white-eyed male Drosophila fruit fly in 1910 and proved that eye colour is X-linked?',
      opts: ['Thomas Hunt Morgan', 'Gregor Mendel', 'Karl Landsteiner', 'Walther Flemming'],
      a: 0, why: 'Morgan’s Fly Room crosses with the white-eyed male directly linked a specific gene to the X chromosome.' },

    { id: 'c7-t1-05', tier: 1, lesson: 'l2', kind: 'mc',
      q: 'Why do X-linked recessive traits appear far more often in XY males than in XX females?',
      opts: ['Males carry only one X chromosome, so a single recessive allele is immediately expressed', 'Males have two X chromosomes', 'Females cannot inherit X chromosomes from their mothers', 'Y chromosomes always carry dominant eye genes'],
      a: 0, why: 'XY males are hemizygous for X-linked genes — they have no second X allele to mask a recessive copy.' },

    { id: 'c7-t1-06', tier: 1, lesson: 'l3', kind: 'mc',
      q: 'In standard pedigree charts, what do a shaded square and an unshaded circle represent?',
      opts: ['Affected male and unaffected female', 'Unaffected male and affected female', 'Carrier female and affected male', 'Two identical twins'],
      a: 0, why: 'Squares denote males, circles denote females, and shading marks affected individuals.' },

    { id: 'c7-t1-07', tier: 1, lesson: 'l4', kind: 'mc',
      q: 'A person with genotype IᴬIᴮ expresses BOTH A and B antigens on their red blood cells (Type AB). What inheritance pattern is this?',
      opts: ['Codominance (within a multiple-allele system)', 'Complete dominance', 'Paint-blending', 'X-linked recessive'],
      a: 0, why: 'Both Iᴬ and Iᴮ are fully expressed side by side in the heterozygote — classic codominance.' },

    { id: 'c7-t1-08', tier: 1, lesson: 'l4', kind: 'mc',
      q: 'Red snapdragons (CᴿCᴿ) crossed with white (CᵂCᵂ) produce 100% pink F₁ (CᴿCᵂ). Crossing two pink F₁ flowers gives what F₂ ratio?',
      opts: ['1 Red : 2 Pink : 1 White', '3 Red : 1 White', '100% Pink forever', '1 Red : 1 White'],
      a: 0, why: 'Incomplete dominance gives 1:2:1 in F₂ — recovering pure red and pure white proves alleles never blended.' },

    // ===== TIER 2 · REEF (8) =====
    { id: 'c7-t2-01', tier: 2, lesson: 'l2', kind: 'num',
      gen: function (R) {
        var tot = [200, 400, 500, 1000][Math.floor(R.next() * 4)];
        var rf = [8, 10, 12, 15, 18][Math.floor(R.next() * 5)];
        var rec = (tot * rf) / 100;
        return {
          q: 'In a linked test cross of ' + tot + ' fruit flies, ' + rec + ' offspring are recombinants. What is the distance between the two genes in map units (cM)?',
          a: rf, tol: 0.2, unit: 'cM',
          why: 'RF = (' + rec + ' ÷ ' + tot + ') × 100 = ' + rf + '% → ' + rf + ' map units (cM).'
        };
      } },

    { id: 'c7-t2-02', tier: 2, lesson: 'l1', kind: 'num',
      gen: function (R) {
        var n = [200, 400, 600, 800][Math.floor(R.next() * 4)];
        var expRec = n / 4;
        return {
          q: 'In a Pp × Pp cross producing ' + n + ' corn kernels, how many yellow (recessive pp) kernels are expected?',
          a: expRec, tol: 0.5, unit: 'kernels',
          why: 'Expected recessive share is 1/4: ' + n + ' ÷ 4 = ' + expRec + ' yellow kernels.'
        };
      } },

    { id: 'c7-t2-03', tier: 2, lesson: 'l1', kind: 'num',
      gen: function (R) {
        var d = [4, 8, 12][Math.floor(R.next() * 3)];
        var oP = 300 + d, oY = 100 - d;
        var chi = +((d * d) / 300 + (d * d) / 100).toFixed(2);
        return {
          q: 'For N = 400 (expected 300 Purple, 100 Yellow), you observe ' + oP + ' Purple and ' + oY + ' Yellow. Compute χ² = Σ(O−E)²/E (to 2 d.p.).',
          a: chi, tol: 0.03, unit: '',
          why: '(' + d + '² / 300) + (' + d + '² / 100) = ' + chi + '.'
        };
      } },

    { id: 'c7-t2-04', tier: 2, lesson: 'l4', kind: 'num',
      gen: function (R) {
        var k = [2, 3, 4, 5, 6][Math.floor(R.next() * 5)];
        var cls = 2 * k + 1;
        return {
          q: 'A polygenic plant-height trait is governed by k = ' + k + ' additive genes (two alleles each). How many discrete height classes (2k + 1) can appear?',
          a: cls, tol: 0.2, unit: 'classes',
          why: 'With k additive genes, an individual can carry 0 to 2k tall alleles → 2k + 1 = ' + cls + ' classes.'
        };
      } },

    { id: 'c7-t2-05', tier: 2, lesson: 'l3', kind: 'mc',
      q: 'In a pedigree, two unaffected parents have an affected daughter. Which inheritance pattern is confirmed?',
      opts: ['Autosomal recessive (both parents are heterozygous carriers)', 'Autosomal dominant', 'X-linked recessive', 'Y-linked'],
      a: 0, why: 'Unaffected parents rule out dominant; an unaffected father rules out X-linked recessive for an affected daughter.' },

    { id: 'c7-t2-06', tier: 2, lesson: 'l4', kind: 'mc',
      q: 'A Type AB parent (IᴬIᴮ) and a Type O parent (ii) have children. Which blood types are possible?',
      opts: ['Type A or Type B only', 'Type AB or Type O only', 'All four types (A, B, AB, O)', 'Type O only'],
      a: 0, why: 'Every child gets i from the O parent and either Iᴬ or Iᴮ from the AB parent → Iᴬi (A) or Iᴮi (B).' },

    { id: 'c7-t2-07', tier: 2, lesson: 'l2', kind: 'mc',
      q: 'How did Alfred Sturtevant (1913) construct the very first genetic map of a chromosome?',
      opts: ['By using recombination frequencies between linked gene pairs as linear distances along the chromosome', 'By sequencing DNA with PCR', 'By measuring X-ray diffraction crosses', 'By weighing isolated chromosomes'],
      a: 0, why: 'Higher recombination frequency means a greater physical distance between loci where crossing over can occur.' },

    { id: 'c7-t2-08', tier: 2, lesson: 'l4', kind: 'mc',
      q: 'A simulated blood-typing card clumps in the Anti-A well and stays smooth in the Anti-B well. What blood group is the sample?',
      opts: ['Type A', 'Type B', 'Type AB', 'Type O'],
      a: 0, why: 'Clumping with Anti-A alone shows A surface antigens are present and B antigens are absent → Type A.' },

    // ===== TIER 3 · SAVANNA DECK (6) =====
    { id: 'c7-t3-01', tier: 3, lesson: 'l1', kind: 'mc',
      q: 'A student crosses two purple peas, counts 12 seeds, gets 10 purple and 2 yellow (5:1), and declares Mendel wrong. Best diagnosis?',
      opts: ['Small-sample random noise — N = 12 fluctuates widely; count hundreds of seeds and check χ²', 'Traits are blending like paint', 'Peas do not have chromosomes', 'Yellow is actually dominant'],
      a: 0, why: 'Probabilities only converge cleanly at large sample sizes; 10:2 out of 12 has χ² = 0.44 (< 3.84) and easily fits 3:1.' },

    { id: 'c7-t3-02', tier: 3, lesson: 'l2', kind: 'mc',
      q: 'A dihybrid test cross (AaBb × aabb) produces 44% AB, 44% ab, 6% Ab, and 6% aB instead of 1:1:1:1. What is the diagnosis?',
      opts: ['Genes A and B are linked on the same chromosome, 12 map units (cM) apart', 'Genes A and B assort independently on separate chromosomes', 'Incomplete dominance', 'Polygenic inheritance'],
      a: 0, why: 'Excess parental types (88%) and 12% recombinants (6% + 6%) signal linkage at 12 cM.' },

    { id: 'c7-t3-03', tier: 3, lesson: 'l3', kind: 'mc',
      q: 'In a three-generation pedigree, an affected father passes a trait to BOTH his son and his daughter. Which mode is ruled out immediately?',
      opts: ['X-linked inheritance (fathers pass Y, never X, to sons)', 'Autosomal dominant', 'Autosomal inheritance', 'Polygenic inheritance'],
      a: 0, why: 'Father-to-son transmission is impossible for any X-linked trait because sons inherit their father’s Y chromosome.' },

    { id: 'c7-t3-04', tier: 3, lesson: 'l3', kind: 'mc',
      q: 'You want to breed biodome tank fish to keep a useful autosomal recessive wall trait (aa) while avoiding an X-linked recessive defect (Xᵈ). Best plan?',
      opts: ['Breed aa × aa fish screened to be free of Xᵈ (XᴰXᴰ females × XᴰY males)', 'Cross AA × AA fish', 'Ignore sex chromosomes and breed randomly', 'Mix paint-blended lines'],
      a: 0, why: 'aa × aa locks in 100% of the useful recessive wall trait, while selecting XᴰXᴰ and XᴰY parents eliminates Xᵈ.' },

    { id: 'c7-t3-05', tier: 3, lesson: 'l4', kind: 'mc',
      q: 'Why does a shore-plant population show a smooth bell-shaped height distribution instead of just tall and short spikes?',
      opts: ['Height is polygenic (many additive discrete genes plus environment), not a single Mendelian locus', 'Plants lack alleles', 'DNA blends during mitosis', 'Only dominant alleles exist in plants'],
      a: 0, why: 'Multiple additive Mendelian genes (Nilsson-Ehle 1909) plus environmental variation generate continuous bell curves.' },

    { id: 'c7-t3-06', tier: 3, lesson: 'l1', kind: 'num',
      gen: function (R) {
        var n = [160, 320, 480][Math.floor(R.next() * 3)];
        var dblRec = n / 16;
        return {
          q: 'In an unlinked dihybrid cross (AaBb × AaBb) yielding ' + n + ' offspring (9:3:3:1 ratio), how many double-recessive (aabb) individuals are expected?',
          a: dblRec, tol: 0.5, unit: 'offspring',
          why: 'In a 9:3:3:1 ratio, aabb is 1/16 of the total: ' + n + ' ÷ 16 = ' + dblRec + '.'
        };
      } },

    // ===== TIER 4 · DEEP VENT (6) =====
    { id: 'c7-t4-01', tier: 4, lesson: 'l4', kind: 'mc',
      q: 'Mira argues: “Smooth continuous traits like human height and wheat shade prove blending inheritance was right after all.” Best response?',
      opts: ['Refute using polygenic inheritance (Nilsson-Ehle 1909): many discrete Mendelian genes adding together produce a smooth bell curve while keeping every underlying allele intact', 'Concede: continuous traits must blend like paint', 'Claim height has no genetic basis at all', 'Claim polygenic traits violate meiosis'],
      a: 0, why: 'Additive discrete loci produce continuous phenotypes without ever blending or diluting individual alleles.' },

    { id: 'c7-t4-02', tier: 4, lesson: 'l1', kind: 'mc',
      q: 'Mira tests you: “A dominant allele masks a recessive one, so dominant alleles must automatically be the most common alleles in any population.” Defend or refute?',
      opts: ['Refute: dominance describes how alleles interact in a heterozygote, NOT population frequency — recessive alleles (like Type O blood or five fingers) can be far more common', 'Defend: dominant alleles always reach 75% in every population', 'Defend: recessive alleles are always deleted during meiosis', 'Refute: dominant alleles only exist in peas'],
      a: 0, why: 'Dominance is a physiological relationship in heterozygotes; allele frequency depends on selection, drift, and history (Chapter IX).' },

    { id: 'c7-t4-03', tier: 4, lesson: 'l2', kind: 'mc',
      q: 'Why can the observed recombination frequency between two genes on the SAME chromosome never reliably exceed 50%?',
      opts: ['Even with multiple crossovers between very distant loci, half of chromatids end up parental and half recombinant — identical to independent assortment', 'Crossing over only happens once per organism', 'Chromosomes break if RF passes 50%', 'Genes cannot sit far apart'],
      a: 0, why: 'Double crossovers restore parental combinations, capping observable two-point RF at 50%.' },

    { id: 'c7-t4-04', tier: 4, lesson: 'l3', kind: 'mc',
      q: 'Why did Archibald Garrod’s 1902 study of alkaptonuria pedigrees become a turning point in biology?',
      opts: ['It connected Mendel’s abstract recessive inheritance pattern directly to a missing metabolic enzyme in human biochemistry', 'It proved humans have no chromosomes', 'It invented blood transfusions', 'It disproved DNA replication'],
      a: 0, why: 'Garrod coined “inborn errors of metabolism,” foreshadowing Beadle & Tatum’s one-gene-one-enzyme bridge (Chapter V).' },

    { id: 'c7-t4-05', tier: 4, lesson: 'l1', kind: 'mc',
      q: 'Why did Darwin’s 1859 theory of natural selection desperately need Mendel’s 1866 particulate inheritance?',
      opts: ['Under blending inheritance, any helpful new variant would halve every generation and vanish before selection could amplify it; discrete alleles preserve variation', 'Darwin did not believe traits were inherited', 'Mendel proved species never change', 'Blending makes mutations happen too fast'],
      a: 0, why: 'Particulate alleles preserve rare beneficial mutations intact so natural selection can raise their frequency over generations.' },

    { id: 'c7-t4-06', tier: 4, lesson: 'l4', kind: 'mc',
      q: 'A Type A father and a Type B mother have a Type O child. What must BOTH parents’ genotypes be?',
      opts: ['Father Iᴬi and Mother Iᴮi', 'Father IᴬIᴬ and Mother IᴮIᴮ', 'Father IᴬIᴮ and Mother ii', 'Impossible — Type O cannot come from A and B parents'],
      a: 0, why: 'A Type O child (ii) must receive one recessive i allele from each parent, proving both parents are heterozygous.' }
  ];

  window.KIA_RIDE_DATA = {
    ch: 7,
    part: 'PACKETS, NOT PAINT',
    items: items,
    homeLine: 'Traits travel in discrete packets that can hide, ride chromosomes together, and combine beyond 3:1.',
    certLine: 'Chapter VII — Packets, Not Paint — certified ✓ STABLE.',
    perfectLine: 'Every Punnett grid, map unit, pedigree, and blood card verified. Not a drop of paint in sight.',
    topLine: '“Traits don’t blend like paint. They’re handed on in packets, and packets can hide.”',
    pipLine: '“Fine! Even the pink flowers aren’t paint. Wait till you see what’s in the electron microscope next!”'
  };
})();
