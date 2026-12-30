/* Keep It Alive · Chapter IX · MIRA ASKS — 28 items (8 Tide Pool, 8 Reef, 6 Savanna Deck, 6 Deep Vent). */
window.KIA_RIDE_DATA = {
  ch: 9,
  part: 'CHAPTER IX · THE TREE OF LIFE',
  homeLine: 'The Tree of Life certified — selection, drift, clades, three domains & body plans are ✓ STABLE.',
  certLine: 'IX · THE TREE OF LIFE ✓ STABLE',
  perfectLine: 'Every branch, every domain, every kingdom — 100% locked in.',
  topLine: 'Chapter IX Rounds · Selection, Drift, Speciation, Domains & Body Plans',
  pipLine: 'Fine — mushrooms aren’t plants, and dolphins aren’t sharks!',
  items: [
    // ── TIDE POOL (8) ───────────────────────────────────────────────────────────────────
    { id:'n-tp1', tier:'tide', lesson:'n1', card:'natural-selection', kind:'mc',
      q:'What must already exist in a population for natural selection to shift a trait over generations?',
      opts:['Heritable variation in that trait','Conscious choice by individuals to mutate','A perfectly constant environment with zero deaths','Zero reproduction'], a:0,
      why:'Selection acts on pre-existing heritable variation; organisms do not mutate on purpose.' },
    { id:'n-tp2', tier:'tide', lesson:'n1', card:'genetic-drift', kind:'mc',
      q:'Where is genetic drift (random allele frequency change by chance alone) strongest?',
      opts:['In very small populations','In infinitely large populations','Only in plants','Only when selection is 100%'], a:0,
      why:'Random sampling variance scales inversely with population size N.' },
    { id:'n-tp3', tier:'tide', lesson:'n1', card:'hardy-weinberg', kind:'mc',
      q:'In Hardy–Weinberg equilibrium (p² + 2pq + q² = 1), which term represents heterozygote carriers?',
      opts:['2pq','p²','q²','p + q'], a:0,
      why:'Heterozygotes (Aa) occur at frequency 2pq under random mating.' },
    { id:'n-tp4', tier:'tide', lesson:'n2', card:'cladistics', kind:'mc',
      q:'What should you use to group organisms into clades on a phylogenetic tree?',
      opts:['Shared derived characters and DNA sequences','Overall body outline and colour','Habitat depth alone','Alphabetical common names'], a:0,
      why:'Cladistics uses shared derived characters (synapomorphies) and molecular sequences, avoiding convergent-looks traps.' },
    { id:'n-tp5', tier:'tide', lesson:'n2', card:'speciation', kind:'mc',
      q:'What happens first when a physical barrier divides one interbreeding population into two?',
      opts:['Gene flow between the two groups drops to zero','Both groups stop mutating','Both groups merge into bacteria','DNA becomes circular'], a:0,
      why:'Cutting gene flow lets selection and drift push the two populations along separate evolutionary paths.' },
    { id:'n-tp6', tier:'tide', lesson:'n3', card:'three-domains', kind:'mc',
      q:'What are the three domains of cellular life established by Woese and Fox (1977)?',
      opts:['Bacteria, Archaea, and Eukarya','Plants, Animals, and Rocks','Fungi, Viruses, and Protists','Fish, Birds, and Mammals'], a:0,
      why:'16S/18S rRNA sequencing divides all cellular life into Bacteria, Archaea, and Eukarya.' },
    { id:'n-tp7', tier:'tide', lesson:'n3', card:'biogenesis', kind:'mc',
      q:'What did Pasteur’s swan-neck flask experiment (1860s) prove?',
      opts:['Microbes in broth come from airborne dust/microbes, not spontaneous generation','Air destroys all life','Boiling creates bacteria','Glass turns into fungi'], a:0,
      why:'Air entered freely while dust stayed trapped in the curved neck; broth stayed sterile until tilted.' },
    { id:'n-tp8', tier:'tide', lesson:'n4', card:'nutrition-modes', kind:'mc',
      q:'How do fungi obtain nutrients?',
      opts:['They secrete digestive enzymes outside their body and absorb the broken-down nutrients','They photosynthesise using chlorophyll','They swallow prey into a stomach','They convert nitrogen gas directly into glass'], a:0,
      why:'Fungi are absorptive heterotrophs with chitin cell walls.' },

    // ── REEF (8) ────────────────────────────────────────────────────────────────────────
    { id:'n-rf1', tier:'reef', lesson:'n1', card:'hist-wallace-darwin', kind:'mc',
      q:'Who independently deduced natural selection in 1858 in the Malay Archipelago and had his paper read jointly with Darwin’s?',
      opts:['Alfred Russel Wallace','Carl Linnaeus','George Palade','Gregor Mendel'], a:0,
      why:'Wallace’s 1858 essay prompted the joint Linnean Society reading on 1 July 1858.' },
    { id:'n-rf2', tier:'reef', lesson:'n1', card:'natural-selection', kind:'mc',
      q:'In Kettlewell’s 1950s peppered-moth field tests, why did dark moths survive better in soot-darkened woods?',
      opts:['They were better camouflaged from predatory birds on dark bark','Soot painted their wings permanently','Dark moths chose to stop flying','Light moths turned into archaea'], a:0,
      why:'Visual predation selected for dark-winged variants on darkened bark and pale variants on clean lichen bark.' },
    { id:'n-rf3', tier:'reef', lesson:'n2', card:'speciation', kind:'mc',
      q:'What did Peter and Rosemary Grant measure on Daphne Major right after the 1977 Galápagos drought?',
      opts:['Surviving medium ground finches had deeper beaks on average to crack hard seeds','Finches lost their feathers','Finches turned into fish','Beak depth shrank to zero'], a:0,
      why:'Because they measured the population before the drought, the Grants documented natural selection in real time.' },
    { id:'n-rf4', tier:'reef', lesson:'n2', card:'cladistics', kind:'mc',
      q:'Sharks and dolphins both have streamlined bodies and dorsal fins, yet sit far apart on the vertebrate tree. Why?',
      opts:['Convergent evolution shaped similar traits independently for swimming','Dolphins evolved from sharks last century','Sharks produce milk','DNA sequencing cannot read marine animals'], a:0,
      why:'Similar aquatic pressures produce convergent body shapes despite distant ancestry.' },
    { id:'n-rf5', tier:'reef', lesson:'n3', card:'hist-woese-fox', kind:'mc',
      q:'Which conserved molecule did Carl Woese and George Fox compare in 1977 to discover Archaea?',
      opts:['Ribosomal RNA (16S rRNA)','Chlorophyll b','Cellulose fibres','Haemoglobin'], a:0,
      why:'Slowly evolving rRNA sequences revealed Archaea as a distinct third domain.' },
    { id:'n-rf6', tier:'reef', lesson:'n3', card:'three-domains', kind:'mc',
      q:'In a pond-water survey, why do transparent ciliates disappear if you open the light diaphragm to maximum glare?',
      opts:['Excess light washes out low-contrast transparent cells','Light instantly evaporates glass slides','Ciliates turn into bacteria','Magnification drops to 1×'], a:0,
      why:'Closing the condenser diaphragm slightly increases contrast for unstained live microbes.' },
    { id:'n-rf7', tier:'reef', lesson:'n4', card:'dep-mushrooms-plants', kind:'mc',
      q:'DNA phylogenies place Fungi as the closest sister kingdom to which group?',
      opts:['Animals','Plants','Cyanobacteria','Diatoms'], a:0,
      why:'Both Fungi and Animals belong to the Opisthokonta clade — mushrooms are closer kin to you than to oak trees.' },
    { id:'n-rf8', tier:'reef', lesson:'n4', card:'body-plans', kind:'mc',
      q:'Which body symmetry pairs most closely with active forward movement and a front head (cephalisation)?',
      opts:['Bilateral symmetry','Radial symmetry','Asymmetry','Spherical symmetry'], a:0,
      why:'Bilateral animals concentrate sensory organs at the anterior end that meets the environment first.' },

    // ── SAVANNA DECK (6, parametric with R.next()) ──────────────────────────────────────
    { id:'n-sv1', tier:'savanna', lesson:'n1', card:'hardy-weinberg', kind:'num',
      gen: function(R){
        var q = [0.1, 0.2, 0.3, 0.4][Math.floor(R.next()*4)];
        var p = Number((1 - q).toFixed(2));
        var ans = Number((2 * p * q).toFixed(2));
        return {
          q:'In a Hardy–Weinberg population, the recessive allele frequency is q = ' + q + '. Calculate the heterozygote carrier frequency (2pq).',
          a: ans, tol: 0.01, unit:'',
          why:'p = 1 − ' + q + ' = ' + p + '; 2pq = 2 × ' + p + ' × ' + q + ' = ' + ans + '.'
        };
      } },
    { id:'n-sv2', tier:'savanna', lesson:'n1', card:'hardy-weinberg', kind:'num',
      gen: function(R){
        var q = [0.1, 0.2, 0.3, 0.5][Math.floor(R.next()*4)];
        var q2 = Number((q * q).toFixed(2));
        return {
          q:'In a Hardy–Weinberg population, ' + Math.round(q2 * 100) + '% of individuals show the recessive phenotype (q² = ' + q2 + '). What is the recessive allele frequency q?',
          a: q, tol: 0.01, unit:'',
          why:'q = √(' + q2 + ') = ' + q + '.'
        };
      } },
    { id:'n-sv3', tier:'savanna', lesson:'n1', card:'hardy-weinberg', kind:'num',
      gen: function(R){
        var p = [0.6, 0.7, 0.8, 0.9][Math.floor(R.next()*4)];
        var ans = Number((p * p).toFixed(2));
        return {
          q:'If the dominant allele frequency is p = ' + p + ' at Hardy–Weinberg equilibrium, what fraction of the population is homozygous dominant (p²)?',
          a: ans, tol: 0.01, unit:'',
          why:'p² = ' + p + '² = ' + ans + '.'
        };
      } },
    { id:'n-sv4', tier:'savanna', lesson:'n1', card:'genetic-drift', kind:'num',
      gen: function(R){
        var n = [10, 20, 50][Math.floor(R.next()*3)];
        var alleles = 2 * n;
        return {
          q:'A diploid population has N = ' + n + ' individuals. How many total allele copies (2N) are in its gene pool for one autosomal locus?',
          a: alleles, tol: 0.1, unit:'alleles',
          why:'Each diploid individual carries 2 copies: 2 × ' + n + ' = ' + alleles + ' alleles.'
        };
      } },
    { id:'n-sv5', tier:'savanna', lesson:'n1', card:'natural-selection', kind:'num',
      gen: function(R){
        var dark = 12 + Math.floor(R.next()*9) * 10; // 12..92
        var total = 200;
        var pct = Number(((dark / total) * 100).toFixed(1));
        return {
          q:'In a moth trap sample of ' + total + ' moths, ' + dark + ' are dark-winged. What percentage of the sample is dark-winged?',
          a: pct, tol: 0.2, unit:'%',
          why: dark + ' / ' + total + ' × 100 = ' + pct + '%.'
        };
      } },
    { id:'n-sv6', tier:'savanna', lesson:'n2', card:'cladistics', kind:'num',
      gen: function(R){
        var diff = [2, 4, 6, 8][Math.floor(R.next()*4)];
        var total = 100;
        var sim = total - diff;
        return {
          q:'Two species differ at ' + diff + ' positions in a ' + total + '-base conserved rRNA segment. What is their sequence identity (%)?',
          a: sim, tol: 0.1, unit:'%',
          why:'(' + total + ' − ' + diff + ') / ' + total + ' = ' + sim + '%.'
        };
      } },

    // ── DEEP VENT (6) ───────────────────────────────────────────────────────────────────
    { id:'n-dv1', tier:'deep', lesson:'n1', card:'hardy-weinberg', kind:'mc',
      q:'A student argues: “Because allele A is dominant, it will automatically replace recessive allele a in a large population.” How did Hardy and Weinberg refute this?',
      opts:['Dominance affects phenotype, not allele transmission — without selection, drift, or gene flow, p and q remain constant','Recessive alleles always replace dominant ones','Dominant alleles vanish in meiosis','Hardy–Weinberg applies only to bacteria'], a:0,
      why:'Random Mendelian segregation preserves allele frequencies unless an evolutionary force acts.' },
    { id:'n-dv2', tier:'deep', lesson:'n1', card:'genetic-drift', kind:'mc',
      q:'A rare island bird drops to N = 8 survivors after a storm. Why might a neutral or mildly harmful allele suddenly become fixed in that population?',
      opts:['Severe bottleneck amplifies genetic drift so random sampling overwhelms weak selection','Storms rewrite DNA directly','Hardy–Weinberg forces fixation in small groups','Birds stop using ribosomes'], a:0,
      why:'In tiny bottlenecks, drift variance p(1−p)/(2N) is huge and can fix alleles regardless of fitness.' },
    { id:'n-dv3', tier:'deep', lesson:'n2', card:'cladistics', kind:'mc',
      q:'If you rotate two sister branches around a single node on a cladogram, how does the evolutionary relationship change?',
      opts:['It does not change at all — only the branching order of nodes matters','The older species becomes younger','The clade disappears','DNA sequences invert'], a:0,
      why:'Cladogram nodes swivel freely like a hanging mobile; kinship is determined by shared common ancestors.' },
    { id:'n-dv4', tier:'deep', lesson:'n3', card:'three-domains', kind:'mc',
      q:'Archaea lack a nucleus just like Bacteria, yet molecular trees branch Archaea closer to Eukarya. What does this tell us about “prokaryote”?',
      opts:['“Prokaryote” describes a shared ancestral cell grade, not a single monophyletic clade','Archaea are plants','Bacteria evolved from mammals','Nuclei are made of chitin'], a:0,
      why:'Bacteria and Archaea share the ancestral no-nucleus state, while Archaea + Eukarya share derived molecular machinery.' },
    { id:'n-dv5', tier:'deep', lesson:'n3', card:'biogenesis', kind:'mc',
      q:'Why did Spallanzani’s 1765 sealed-flask experiment fail to convince all critics of spontaneous generation, while Pasteur’s 1860s swan-neck flask succeeded?',
      opts:['Critics claimed sealing damaged the air; Pasteur kept air open while trapping only dust in the curved neck','Pasteur used salt water instead of broth','Spallanzani forgot to boil his flasks','Pasteur added antibiotics'], a:0,
      why:'Pasteur’s curved glass isolated a single variable — airborne dust/microbes — while allowing free gas exchange.' },
    { id:'n-dv6', tier:'deep', lesson:'n4', card:'nutrition-modes', kind:'mc',
      q:'Pulling in Chapter VIII (The Merger): why do Plants have chloroplasts while Fungi and Animals do not?',
      opts:['The ancestral eukaryote gained mitochondria first; only the plant/algal lineage later acquired cyanobacterial chloroplasts','Fungi lost their chloroplasts when they moved underground yesterday','Animals never acquired mitochondria','Chloroplasts evolved from chitin cell walls'], a:0,
      why:'Mitochondrial endosymbiosis occurred once at the base of Eukarya; plastid endosymbiosis occurred later in the plant/algal branch.' }
  ]
};
