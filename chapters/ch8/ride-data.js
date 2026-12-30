/* Keep It Alive · Chapter VIII · MIRA ASKS — 28 items (8 Tide Pool, 8 Reef, 6 Savanna Deck, 6 Deep Vent). */
window.KIA_RIDE_DATA = {
  ch: 8,
  part: 'CHAPTER VIII · THE MERGER',
  homeLine: 'The Merger certified — endosymbiosis and eukaryotic compartments are ✓ STABLE.',
  certLine: 'VIII · THE MERGER ✓ STABLE',
  perfectLine: 'Every Shift, every clue, every compartment — 100% locked in.',
  topLine: 'Chapter VIII Rounds · Energy-per-Gene, Endosymbiosis & Organelles',
  pipLine: 'Okay, okay — bacteria aren’t lazy, and compartments aren’t just empty rooms!',
  items: [
    // ── TIDE POOL (8) ───────────────────────────────────────────────────────────────────
    { id:'m-tp1', tier:'tide', lesson:'m1', card:'energy-per-gene', kind:'mc',
      q:'Where do bacteria (prokaryotes) generate ATP by oxidative phosphorylation?',
      opts:['Across their outer plasma membrane','Inside a membrane-bound nucleus','Inside chloroplasts','Inside lysosomes'], a:0,
      why:'Prokaryotes lack mitochondria, so ATP synthesis runs across their outer plasma membrane.' },
    { id:'m-tp2', tier:'tide', lesson:'m1', card:'surface-revisited', kind:'mc',
      q:'If a spherical bacterium grows 10× wider in radius, its surface-area-to-volume ratio (SA:V):',
      opts:['Drops by 10×','Increases by 10×','Stays identical','Increases by 1,000×'], a:0,
      why:'Surface area scales as r² (100×) while volume scales as r³ (1,000×), so SA:V drops 10×.' },
    { id:'m-tp3', tier:'tide', lesson:'m1', card:'dep-lazy-bacteria', kind:'mc',
      q:'Pip says bacteria stayed small because they are “lazy.” What actually caps prokaryotic complexity?',
      opts:['An energy-per-gene ceiling from outer-membrane SA:V limits','A lack of ribosomes','Inability to copy DNA','Absence of carbon'], a:0,
      why:'Bacteria are biophysically optimised for small size; outer-membrane SA:V caps their energy per gene.' },
    { id:'m-tp4', tier:'tide', lesson:'m2', card:'endosymbiosis', kind:'mc',
      q:'What is endosymbiosis?',
      opts:['An ancient host cell engulfing a bacterium that survived inside and became an organelle','Digesting prey inside a lysosome','Copying DNA in S phase','Exchanging segments during meiosis'], a:0,
      why:'Endosymbiosis is the partnership in which engulfed bacteria became mitochondria and chloroplasts.' },
    { id:'m-tp5', tier:'tide', lesson:'m2', card:'mito-evidence', kind:'mc',
      q:'How many membranes surround a mitochondrion?',
      opts:['2 (inner bacterial + outer engulfment membrane)','1','3','0'], a:0,
      why:'The inner membrane derives from the bacterium and the outer membrane from the host engulfment vacuole.' },
    { id:'m-tp6', tier:'tide', lesson:'m2', card:'chloro-origins', kind:'mc',
      q:'Chloroplasts descend from which ancient bacterial group?',
      opts:['Photosynthetic cyanobacteria','Aerobic alpha-proteobacteria','Fungal spores','Viruses'], a:0,
      why:'A eukaryotic ancestor engulfed a photosynthetic cyanobacterium, giving rise to plant and algal chloroplasts.' },
    { id:'m-tp7', tier:'tide', lesson:'m3', card:'organelles-job', kind:'mc',
      q:'Which organelle modifies, sorts, and packages proteins into vesicles for shipping?',
      opts:['Golgi apparatus','Lysosome','Cell wall','Nucleolus'], a:0,
      why:'The Golgi apparatus is the cell’s sorting and shipping hub in Palade’s secretory pathway.' },
    { id:'m-tp8', tier:'tide', lesson:'m3', card:'cell-theory', kind:'mc',
      q:'Which core statement belongs to classical cell theory (Schleiden, Schwann, Virchow)?',
      opts:['All living things are made of cells, and all cells arise from pre-existing cells','Only animals are made of cells','Cells spontaneously crystallise from water','Mitochondria are found in bacteria'], a:0,
      why:'Cell theory unites all life as cellular and arising from pre-existing cells.' },

    // ── REEF (8) ────────────────────────────────────────────────────────────────────────
    { id:'m-rf1', tier:'reef', lesson:'m1', card:'energy-per-gene', kind:'mc',
      q:'How did internalised mitochondria break the prokaryotic energy-per-gene ceiling?',
      opts:['Thousands of folded inner cristae multiplied ATP-making membrane area inside the cell','They eliminated the need for ATP','They shrank the eukaryotic genome to 10 genes','They stopped osmosis'], a:0,
      why:'Internal mitochondria decouple ATP-making membrane area from the outer plasma membrane.' },
    { id:'m-rf2', tier:'reef', lesson:'m1', card:'hist-margulis', kind:'mc',
      q:'Who championed modern endosymbiosis theory in 1967 after at least 15 journal rejections?',
      opts:['Lynn Margulis','Gregor Mendel','Rosalind Franklin','Melvin Calvin'], a:0,
      why:'Lynn Margulis published “On the Origin of Mitosing Cells” in 1967, later confirmed by rRNA sequencing.' },
    { id:'m-rf3', tier:'reef', lesson:'m2', card:'mito-evidence', kind:'mc',
      q:'Which combination lists THREE independent lines of evidence for mitochondrial bacterial ancestry?',
      opts:['Double membrane, circular DNA, and 70S bacterial ribosomes','Cell wall, chlorophyll, and 80S ribosomes','Single membrane, linear chromosomes, and mitosis','Vacuole, Golgi, and nuclear pores'], a:0,
      why:'Mitochondria have double membranes, circular naked DNA, 70S ribosomes, binary fission, and bacterial rRNA.' },
    { id:'m-rf4', tier:'reef', lesson:'m2', card:'chloro-origins', kind:'mc',
      q:'Who proposed in 1905 that plant chloroplasts originated as symbiotic photosynthetic microbes?',
      opts:['Konstantin Mereschkowski','George Palade','Theodor Schwann','Thomas Hunt Morgan'], a:0,
      why:'Russian biologist Konstantin Mereschkowski proposed plastid symbiosis in 1905.' },
    { id:'m-rf5', tier:'reef', lesson:'m3', card:'compartmentalisation', kind:'mc',
      q:'Why must a cell keep lysosomal enzymes (active at pH ~4.8) inside a membrane-bound compartment?',
      opts:['So acidic digestive enzymes do not chew up cytosolic proteins at neutral pH ~7.2','Because lysosomes need sunlight','To block ATP from entering the cell','Because membranes have no lipids'], a:0,
      why:'Compartmentalisation isolates incompatible local chemical environments inside the same cell.' },
    { id:'m-rf6', tier:'reef', lesson:'m3', card:'organelles-job', kind:'mc',
      q:'George Palade (1974 Nobel) mapped protein export in which exact sequence?',
      opts:['Rough ER → Golgi apparatus → Secretory vesicles','Golgi → Nucleus → Ribosomes','Lysosome → Chloroplast → ER','Mitochondria → Vacuole → Golgi'], a:0,
      why:'Secretory proteins are made on rough ER, sorted in the Golgi, and exported via secretory vesicles.' },
    { id:'m-rf7', tier:'reef', lesson:'m3', card:'organelles-job', kind:'mc',
      q:'Which structures are present in plant eukaryotic cells but absent in animal eukaryotic cells?',
      opts:['Cell wall, chloroplasts, and large central vacuole','Mitochondria and nucleus','Ribosomes and plasma membrane','Rough ER and Golgi apparatus'], a:0,
      why:'Both share nucleus, ER, Golgi, and mitochondria; plants add cell wall, chloroplasts, and large central vacuole.' },
    { id:'m-rf8', tier:'reef', lesson:'m3', card:'organelles-job', kind:'mc',
      q:'In a light-microscopy wet mount, why do you lower the coverslip at a 45° angle instead of dropping it flat?',
      opts:['To prevent dark-rimmed air bubbles that mimic cells','To double magnification','To dissolve the cell wall','To turn 70S ribosomes into 80S'], a:0,
      why:'Angled placement lets air escape smoothly instead of trapping dark-rimmed bubbles.' },

    // ── SAVANNA DECK (6, parametric with R.next()) ──────────────────────────────────────
    { id:'m-sv1', tier:'savanna', lesson:'m1', card:'surface-revisited', kind:'num',
      gen: function(R){
        var units = 4 + Math.floor(R.next()*9); // 4..12
        var ans = units * 2.5;
        return {
          q:'At 400×, 1 calibrated eyepiece graticule unit = 2.5 µm. A eukaryotic cell spans ' + units + ' units. What is its actual diameter in µm?',
          a: ans, tol: 0.1, unit:'µm',
          why: units + ' × 2.5 µm = ' + ans + ' µm.'
        };
      } },
    { id:'m-sv2', tier:'savanna', lesson:'m1', card:'surface-revisited', kind:'num',
      gen: function(R){
        var actual = [10, 20, 25, 40][Math.floor(R.next()*4)];
        var imgMm = [20, 40, 50, 80][Math.floor(R.next()*4)];
        var ans = (imgMm * 1000) / actual;
        return {
          q:'A micrograph image of a cell is ' + imgMm + ' mm wide, and the actual cell is ' + actual + ' µm wide. Calculate the magnification (M = I / A, 1 mm = 1,000 µm).',
          a: ans, tol: 1, unit:'×',
          why: imgMm + ' mm = ' + (imgMm*1000) + ' µm; ' + (imgMm*1000) + ' / ' + actual + ' = ' + ans + '×.'
        };
      } },
    { id:'m-sv3', tier:'savanna', lesson:'m1', card:'energy-per-gene', kind:'num',
      gen: function(R){
        var r = [2, 3, 5, 6][Math.floor(R.next()*4)];
        var ans = Number((3 / r).toFixed(2));
        return {
          q:'For a spherical cell of radius r = ' + r + ' µm, compute SA:V = 3 / r (in µm⁻¹, round to 2 decimals).',
          a: ans, tol: 0.02, unit:'µm⁻¹',
          why: '3 / ' + r + ' = ' + ans + ' µm⁻¹.'
        };
      } },
    { id:'m-sv4', tier:'savanna', lesson:'m3', card:'compartmentalisation', kind:'num',
      gen: function(R){
        var lyso = [4.5, 4.8, 5.0][Math.floor(R.next()*3)];
        var ans = Number((7.2 - lyso).toFixed(1));
        return {
          q:'Cytosol is maintained at pH 7.2 while a lysosome lumen is at pH ' + lyso + '. What is the pH difference (ΔpH)?',
          a: ans, tol: 0.05, unit:'pH',
          why: '7.2 − ' + lyso + ' = ' + ans + ' pH units.'
        };
      } },
    { id:'m-sv5', tier:'savanna', lesson:'m2', card:'mito-evidence', kind:'num',
      gen: function(R){
        var k = 2 + Math.floor(R.next()*4); // 2..5
        var ans = k * 20;
        return {
          q:'Each of the 5 independent endosymbiosis clues contributes 20% to the Evidence Table case strength. If ' + k + ' clues are verified, what is the case strength (%)?',
          a: ans, tol: 0.1, unit:'%',
          why: k + ' × 20% = ' + ans + '%.'
        };
      } },
    { id:'m-sv6', tier:'savanna', lesson:'m1', card:'energy-per-gene', kind:'num',
      gen: function(R){
        var scale = [2, 5, 10][Math.floor(R.next()*3)];
        var ans = scale * scale * scale;
        return {
          q:'If a spherical cell increases its radius by a factor of ' + scale + '×, by what factor does its volume increase?',
          a: ans, tol: 0.1, unit:'×',
          why: 'Volume scales with r³: ' + scale + '³ = ' + ans + '×.'
        };
      } },

    // ── DEEP VENT (6) ───────────────────────────────────────────────────────────────────
    { id:'m-dv1', tier:'deep', lesson:'m2', card:'chloro-origins', kind:'mc',
      q:'Plant cells carry BOTH mitochondria AND chloroplasts. What does this tell us about the order of endosymbiotic events?',
      opts:['Mitochondria were acquired first in the common eukaryotic ancestor; chloroplasts were acquired later in the plant/algal lineage','Chloroplasts were acquired first by all animals and later lost','Both came from viruses simultaneously','Plants do not have mitochondria'], a:0,
      why:'All eukaryotes (animals, fungi, plants) descend from the mitochondrial merger; plants later added chloroplasts.' },
    { id:'m-dv2', tier:'deep', lesson:'m2', card:'mito-evidence', kind:'mc',
      q:'Many ancestral mitochondrial genes migrated to the host nucleus over evolutionary time, yet mitochondria kept a small circular genome. Why does Lane & Martin’s hypothesis say those local genes stayed?',
      opts:['Rapid local redox control of electron-transport proteins inside each mitochondrion','Because nuclear pores block all DNA','Because mitochondria cannot import any proteins','By pure accident with no function'], a:0,
      why:'Keeping core ETC genes locally lets each mitochondrion adjust its own membrane potential on the spot.' },
    { id:'m-dv3', tier:'deep', lesson:'m1', card:'energy-per-gene', kind:'mc',
      q:'Why is a bacterium with 4,000 genes NOT “inferior” to a eukaryote with 20,000 genes?',
      opts:['Bacteria are streamlined for fast reproduction and metabolic versatility; eukaryotes traded speed for huge energy-per-gene complexity','Bacteria have more mitochondria','Eukaryotes cannot divide','Prokaryotes have larger SA:V only when they are 1 mm wide'], a:0,
      why:'Prokaryotes dominate Earth by speed and metabolic diversity; eukaryotes unlocked multicellularity via endosymbiotic power.' },
    { id:'m-dv4', tier:'deep', lesson:'m3', card:'compartmentalisation', kind:'mc',
      q:'If a mutation breaks the proton pumps (V-ATPases) in a cell’s lysosomal membranes, what fails first?',
      opts:['Acid hydrolases lose their low-pH (~4.8) environment and stop digesting cellular waste','Photosynthesis speeds up','DNA turns circular','The cell wall thickens'], a:0,
      why:'Lysosomal enzymes require acidic pH maintained by membrane proton pumps.' },
    { id:'m-dv5', tier:'deep', lesson:'m3', card:'organelles-job', kind:'mc',
      q:'A pancreatic cell secretes huge amounts of digestive protein enzymes. Which two organelles will be especially abundant in its electron micrograph?',
      opts:['Rough ER and Golgi apparatus','Chloroplasts and central vacuole','Cell wall and pili','Flagella and plasmid'], a:0,
      why:'High-volume protein secretion requires dense rough ER for synthesis and extensive Golgi for packaging.' },
    { id:'m-dv6', tier:'deep', lesson:'m2', card:'mito-evidence', kind:'mc',
      q:'Certain antibiotics (like chloramphenicol) target bacterial 70S ribosomes. Why can high doses also stress human mitochondria?',
      opts:['Because human mitochondria still use bacterial-style 70S ribosomes from their endosymbiotic ancestry','Because human cytosol uses 70S ribosomes','Because antibiotics dissolve nuclei','Because mitochondria have cell walls'], a:0,
      why:'Mitochondrial 70S ribosomes closely resemble bacterial ribosomes — a clinical reminder of endosymbiosis!' }
  ]
};
