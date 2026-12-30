/* Keep It Alive · Chapter X · MIRA ASKS — 28 items (8 Tide Pool, 8 Reef, 6 Savanna Deck, 6 Deep Vent). */
window.KIA_RIDE_DATA = {
  ch: 10,
  part: 'CHAPTER X · TOO BIG TO BREATHE',
  homeLine: 'Too Big to Breathe certified — SA:V folding, countercurrent gills, circulation & digestion are ✓ STABLE.',
  certLine: 'X · TOO BIG TO BREATHE ✓ STABLE',
  perfectLine: 'Every ratio, every gradient, every valve, every enzyme — 100% locked in.',
  topLine: 'Chapter X Rounds · Square-Cube Wall, Gills, Circulation & Digestion',
  pipLine: 'Okay, okay — chewing isn’t enough, and blood definitely doesn’t slosh like tides!',
  items: [
    // ── TIDE POOL (8) ───────────────────────────────────────────────────────────────────
    { id:'o-tp1', tier:'tide', lesson:'o1', card:'square-cube-law', kind:'mc',
      q:'If you double every side length of a cube, how do its surface area and volume change?',
      opts:['Surface area grows 4× and volume grows 8× (SA:V halves)','Both grow 2×','Surface area grows 8× and volume grows 4×','Both stay identical'], a:0,
      why:'Surface scales as L² (2²=4) while volume scales as L³ (2³=8), halving SA:V.' },
    { id:'o-tp2', tier:'tide', lesson:'o1', card:'surface-folding', kind:'mc',
      q:'How do gills, alveoli, and intestinal villi all overcome the square-cube diffusion limit?',
      opts:['They fold massive one-cell-thick exchange area into a compact volume','They eliminate the need for water','They turn diffusion into gravity','They stop cellular respiration'], a:0,
      why:'Maximising area A and minimising thickness d speeds Fick’s-law exchange.' },
    { id:'o-tp3', tier:'tide', lesson:'o2', card:'countercurrent-exchange', kind:'mc',
      q:'In fish gills, which direction does water flow relative to blood inside the lamellae?',
      opts:['Opposite direction (countercurrent)','Same direction (concurrent)','Circular around the tail','It does not flow at all'], a:0,
      why:'Countercurrent flow maintains an O₂ concentration gradient along the entire gill lamella.' },
    { id:'o-tp4', tier:'tide', lesson:'o2', card:'alveoli-lungs', kind:'mc',
      q:'Why do air-breathing vertebrates keep their lungs inside the chest instead of outside like fish gills?',
      opts:['Gas-exchange membranes must stay thin and moist, and would dry out in air','Lungs need complete darkness to absorb O₂','External lungs cannot connect to blood','Air has less oxygen than water'], a:0,
      why:'Oxygen must dissolve in a thin moisture film before diffusing across alveolar walls.' },
    { id:'o-tp5', tier:'tide', lesson:'o3', card:'circulation-loop', kind:'mc',
      q:'What stops blood from flowing backwards inside the heart and veins?',
      opts:['One-way valves','Gravity alone','Digestive enzymes','Starch granules'], a:0,
      why:'Heart and venous valves close against reverse pressure to enforce one-way circulation.' },
    { id:'o-tp6', tier:'tide', lesson:'o3', card:'vessels-capillaries', kind:'mc',
      q:'Which blood vessels have walls just one cell thick to allow rapid exchange of gases and nutrients?',
      opts:['Capillaries','Thick elastic arteries','Muscular veins','Tracheal tubes'], a:0,
      why:'Capillaries minimise diffusion distance d to a single endothelial cell layer.' },
    { id:'o-tp7', tier:'tide', lesson:'o4', card:'digestive-enzymes', kind:'mc',
      q:'Which digestive enzyme breaks starch down into smaller sugars at neutral pH (~7)?',
      opts:['Amylase','Pepsin','Lipase','ATP synthase'], a:0,
      why:'Amylase hydrolyses starch to maltose/sugars in the mouth and small intestine.' },
    { id:'o-tp8', tier:'tide', lesson:'o4', card:'villi-absorption', kind:'mc',
      q:'Where are most digested nutrients absorbed into the bloodstream?',
      opts:['Across the folded villi of the small intestine','Inside the oesophagus','Inside the trachea','Through the outer skin'], a:0,
      why:'Intestinal folds, villi, and microvilli create ~30–40 m² of one-cell-thick absorptive area.' },

    // ── REEF (8) ────────────────────────────────────────────────────────────────────────
    { id:'o-rf1', tier:'reef', lesson:'o1', card:'hist-galileo-1638', kind:'mc',
      q:'What did Galileo Galilei demonstrate in Two New Sciences (1638) about giant animals?',
      opts:['Weight grows as L³ while bone cross-section grows as L², so larger animals need proportionally thicker bones','Giants can scale up with identical proportions','Bones are made of cellulose','Diffusion speeds up in bigger bodies'], a:0,
      why:'Galileo gave the first quantitative statement of the square-cube scaling wall.' },
    { id:'o-rf2', tier:'reef', lesson:'o2', card:'countercurrent-exchange', kind:'mc',
      q:'Why does concurrent (same-direction) flow across a gill cap oxygen extraction at 50%?',
      opts:['Blood and water reach equal O₂ concentration halfway across, ending net diffusion','Water freezes at 50%','Blood stops moving in concurrent flow','Fish have no haemoglobin'], a:0,
      why:'Once blood O₂ equals water O₂, ΔC = 0 and diffusion halts.' },
    { id:'o-rf3', tier:'reef', lesson:'o2', card:'alveoli-lungs', kind:'mc',
      q:'Who observed the frog-lung capillary network in 1661 and also discovered insect breathing spiracles?',
      opts:['Marcello Malpighi','Carl Linnaeus','Gregor Mendel','Lynn Margulis'], a:0,
      why:'Malpighi’s microscope supplied the missing capillary link in Harvey’s circulation.' },
    { id:'o-rf4', tier:'reef', lesson:'o3', card:'hist-harvey-malpighi', kind:'mc',
      q:'How did William Harvey prove in 1628 that blood must circulate in a closed loop?',
      opts:['He multiplied stroke volume by heartbeats over 30 minutes and showed it far exceeded all blood in the body','He used an electron microscope','He injected radioactive iodine','He weighed a whale heart'], a:0,
      why:'Simple cardiac-output arithmetic (~147 L in 30 min vs ~5 L total blood) refuted ebb-and-flow.' },
    { id:'o-rf5', tier:'reef', lesson:'o3', card:'vessels-capillaries', kind:'mc',
      q:'Why do arteries leaving the heart have much thicker elastic and muscular walls than veins?',
      opts:['They withstand and smooth out high-pressure pulses pumped directly from the ventricles','They absorb food from the gut','They are only one cell thick','They carry air instead of blood'], a:0,
      why:'Arterial walls stretch during systole and recoil during diastole to keep high-pressure blood flowing.' },
    { id:'o-rf6', tier:'reef', lesson:'o4', card:'dep-chewing-enough', kind:'mc',
      q:'Pip grinds bread to a fine paste in a mortar and drops iodine on it. It turns dark blue-black. What does this prove?',
      opts:['Mechanical grinding does not break starch polymers into sugars — chemical enzymes are still required','Iodine turns blue-black with pure glucose','Chewing creates amylase from stone','Starch evaporated'], a:0,
      why:'Ground starch is still intact starch until amylase hydrolyses its glycosidic bonds.' },
    { id:'o-rf7', tier:'reef', lesson:'o4', card:'digestive-enzymes', kind:'mc',
      q:'What happens if you place stomach pepsin (optimum pH 2) into neutral pH 7 buffer with protein?',
      opts:['Pepsin activity drops nearly to zero because neutral pH alters its active site','Pepsin digests protein twice as fast','Pepsin turns into amylase','The protein turns into starch'], a:0,
      why:'Each digestive enzyme is tuned to the pH of its gut compartment.' },
    { id:'o-rf8', tier:'reef', lesson:'o4', card:'hist-spallanzani-beaumont', kind:'mc',
      q:'How did Lazzaro Spallanzani prove in the 1780s that stomach digestion is chemical rather than mere grinding?',
      opts:['He collected gastric juice from animals using sponges on threads and watched it dissolve meat outside the body','He built a blender','He sequenced 16S rRNA','He used swan-neck flasks'], a:0,
      why:'Gastric juice digested food chemically in glass vessels with zero mechanical grinding.' },

    // ── SAVANNA DECK (6, parametric with R.next()) ──────────────────────────────────────
    { id:'o-sv1', tier:'savanna', lesson:'o1', card:'square-cube-law', kind:'num',
      gen: function(R){
        var L = [2, 3, 4, 6][Math.floor(R.next()*4)];
        var ans = Number((6 / L).toFixed(2));
        return {
          q:'Calculate the surface-area-to-volume ratio (SA:V = 6 / L) of an agar cube with side length L = ' + L + ' cm.',
          a: ans, tol: 0.02, unit:'cm⁻¹',
          why:'6 / ' + L + ' = ' + ans + ' cm⁻¹.'
        };
      } },
    { id:'o-sv2', tier:'savanna', lesson:'o1', card:'square-cube-law', kind:'num',
      gen: function(R){
        var L = [2, 3, 4, 5][Math.floor(R.next()*4)];
        var sa = 6 * L * L;
        return {
          q:'What is the total surface area (in cm²) of a cube with side length L = ' + L + ' cm?',
          a: sa, tol: 0.1, unit:'cm²',
          why:'6 × ' + L + '² = ' + sa + ' cm².'
        };
      } },
    { id:'o-sv3', tier:'savanna', lesson:'o3', card:'circulation-loop', kind:'num',
      gen: function(R){
        var hr = [60, 70, 80, 100][Math.floor(R.next()*4)];
        var sv = [60, 70, 75][Math.floor(R.next()*3)];
        var q = hr * sv;
        return {
          q:'A heart beats at HR = ' + hr + ' bpm with stroke volume SV = ' + sv + ' mL/beat. Calculate cardiac output Q in mL/min.',
          a: q, tol: 1, unit:'mL/min',
          why: hr + ' × ' + sv + ' = ' + q + ' mL/min.'
        };
      } },
    { id:'o-sv4', tier:'savanna', lesson:'o3', card:'hist-harvey-malpighi', kind:'num',
      gen: function(R){
        var qL = [4, 5, 6][Math.floor(R.next()*3)];
        var mins = [15, 30, 60][Math.floor(R.next()*3)];
        var tot = qL * mins;
        return {
          q:'Following Harvey’s arithmetic: at a cardiac output of ' + qL + ' L/min, how many litres of blood does the heart pump in ' + mins + ' minutes?',
          a: tot, tol: 0.5, unit:'L',
          why: qL + ' L/min × ' + mins + ' min = ' + tot + ' L.'
        };
      } },
    { id:'o-sv5', tier:'savanna', lesson:'o2', card:'countercurrent-exchange', kind:'num',
      gen: function(R){
        var waterO2 = [8, 10, 12][Math.floor(R.next()*3)];
        var ext = Number((waterO2 * 0.8).toFixed(1));
        return {
          q:'Water entering a fish gill carries ' + waterO2 + ' mg/L of dissolved O₂. At 80% countercurrent extraction, how many mg/L of O₂ enter the blood?',
          a: ext, tol: 0.1, unit:'mg/L',
          why:'0.80 × ' + waterO2 + ' = ' + ext + ' mg/L.'
        };
      } },
    { id:'o-sv6', tier:'savanna', lesson:'o4', card:'villi-absorption', kind:'num',
      gen: function(R){
        var smooth = [0.4, 0.5, 0.6][Math.floor(R.next()*3)];
        var fold = 60;
        var area = Number((smooth * fold).toFixed(1));
        return {
          q:'A smooth gut tube would have ' + smooth + ' m² of area. If folds, villi, and microvilli multiply area by ' + fold + '×, what is the absorptive area (m²)?',
          a: area, tol: 0.2, unit:'m²',
          why: smooth + ' × ' + fold + ' = ' + area + ' m².'
        };
      } },

    // ── DEEP VENT (6) ───────────────────────────────────────────────────────────────────
    { id:'o-dv1', tier:'deep', lesson:'o1', card:'square-cube-law', kind:'mc',
      q:'A flatworm can grow several centimetres long yet has no lungs or heart. How does it survive without breaking the square-cube law?',
      opts:['Its paper-thin flattened body keeps every cell within a fraction of a millimetre of the outside surface','It does not use ATP','It breathes pure nitrogen','It has 100× thicker bones'], a:0,
      why:'Staying flat keeps diffusion distance d tiny even when length is large.' },
    { id:'o-dv2', tier:'deep', lesson:'o2', card:'countercurrent-exchange', kind:'mc',
      q:'Why does warm, stagnant pond water stress active fish much faster than cool, fast-moving stream water?',
      opts:['Warm water holds less dissolved O₂ while raising fish metabolic demand, and stagnant water slows gill flow','Warm water turns gills into alveoli','Cool water has zero oxygen','Fish cannot pump blood in warm water'], a:0,
      why:'O₂ solubility falls as water warms, right when ectothermic metabolic rate rises.' },
    { id:'o-dv3', tier:'deep', lesson:'o3', card:'circulation-loop', kind:'mc',
      q:'Mammals evolved a double circulatory circuit (right heart → lungs → left heart → body), whereas fish have a single circuit (heart → gills → body). What advantage does the double circuit give active land mammals?',
      opts:['The left ventricle re-pressurises oxygenated blood after the lungs, driving fast high-pressure delivery to body tissues','It eliminates capillaries','It removes all heart valves','It stops blood from returning to the heart'], a:0,
      why:'Passing through gill capillaries drops blood pressure; a second pump restores high pressure for high-metabolism endotherms.' },
    { id:'o-dv4', tier:'deep', lesson:'o3', card:'vessels-capillaries', kind:'mc',
      q:'Blood moves fastest in the aorta and slowest in the capillary beds — even though capillaries are the narrowest vessels. Why?',
      opts:['Millions of parallel capillaries have a vastly larger combined cross-sectional area than the aorta, slowing flow for diffusion','Capillaries have no blood pressure at all','Valves block capillary entry','Heart rate drops to zero in capillaries'], a:0,
      why:'By continuity (v = Q / A_total), huge combined capillary area slows velocity so gases and nutrients have time to exchange.' },
    { id:'o-dv5', tier:'deep', lesson:'o4', card:'digestive-enzymes', kind:'mc',
      q:'Why does the pancreas secrete bicarbonate (alkaline) into the small intestine right after acidic chyme leaves the stomach?',
      opts:['To neutralise stomach acid to pH ~7–8 so pancreatic amylase, trypsin, and lipase work at their optimum pH','To freeze food solid','To turn glucose back into starch','To destroy intestinal villi'], a:0,
      why:'Stomach pepsin works at pH 2, while small-intestine enzymes require neutral-to-slightly-alkaline pH.' },
    { id:'o-dv6', tier:'deep', lesson:'o4', card:'villi-absorption', kind:'mc',
      q:'Pulling in Chapter I & X: in coeliac disease, immune damage flattens intestinal villi. Which physical variable in Fick’s law drops directly, causing malabsorption?',
      opts:['Exchange surface area A drops sharply, cutting nutrient absorption rate across the gut wall','Gravitational acceleration changes','Iodine turns blue-black in blood','Heart valves vanish'], a:0,
      why:'Flattened villi drastically reduce absorptive area A, directly lowering nutrient uptake into capillaries.' }
  ]
};
