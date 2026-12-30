/* Keep It Alive · Chapter IV · MIRA ASKS item pool (28 items) matching Master Script, Chapter IV. */
(function () {
  'use strict';
  function F(v, d) { return Number(v).toFixed(d == null ? 2 : d); }
  var U = {
    rf: [{ u: 'no unit', k: 1 }, { u: 'mm' }, { u: '%' }, { u: 'min' }],
    mm3m: [{ u: 'mm³/min', k: 1 }, { u: 'mm³/s', k: 1 / 60 }, { u: 'mm' }, { u: 'min' }],
    invmm2: [{ u: 'mm⁻²', k: 1 }, { u: 'mm²' }, { u: 'pores' }, { u: 'min' }],
    invmin: [{ u: 'min⁻¹', k: 1 }, { u: 'min' }, { u: 'mm' }, { u: '%' }],
    bub: [{ u: 'bubbles', k: 1 }, { u: 'min' }, { u: 'mm' }, { u: '%' }],
    pct: [{ u: '%', k: 1 }, { u: 'lb' }, { u: 'oz' }, { u: 'g' }],
    x: [{ u: '× (no unit)', k: 1 }, { u: 'mm' }, { u: 'min' }, { u: '%' }]
  };

  var items = [
  /* ===================== TIDE POOL (8 items, draw 5, pass 4) ===================== */
  { id: 'C4T1', tier: 'tide', fmt: 'mc', title: 'Where a tree’s dry mass comes from', cards: ['plant-mass', 'hist-van-helmont', 'dep-eat-soil'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'Van Helmont’s willow gained 164 pounds while the dried soil lost only 2 ounces. Where does most of a plant’s dry organic mass actually come from?'; },
    mira: 'Think about what enters through the stomata.',
    opts: [
      { t: 'Carbon dioxide from the air, fixed into organic molecules using light energy', ok: 1, trap: 'CORRECT' },
      { t: 'Solid dirt particles absorbed through root hairs', trap: 'DEPRECATED: soil lost only ~0.08%.' },
      { t: 'Nitrogen gas split by chlorophyll', trap: 'Plants do not fix N₂ directly in chloroplasts.' },
      { t: 'Pure heat absorbed from the greenhouse glass', trap: 'Heat has no mass.' },
      { t: 'Oxygen gas breathed in by roots at night', trap: 'Respiration loses carbon as CO₂.' }
    ],
    sol: function () { return ['Atmospheric CO₂ supplies the carbon backbone of plant dry mass.']; } },

  { id: 'C4T2', tier: 'tide', fmt: 'tools', title: 'Chromatography Rf value', cards: ['pigments-rf'], heavy: 0,
    gen: function (R) { var front = [80, 100][Math.floor(R.next() * 2)]; var rf = [0.30, 0.45, 0.65, 0.90][Math.floor(R.next() * 4)]; var d = Math.round(front * rf); return { d: d, front: front, rf: d / front }; },
    text: function (p) { return 'On a leaf chromatogram, a pigment band travelled ' + p.d + ' mm from the origin while the solvent front travelled ' + p.front + ' mm. Compute its Rf value.'; },
    mira: 'Divide pigment distance by solvent-front distance.',
    ask: { label: 'Rf', units: U.rf, val: function (p) { return p.rf; }, tol: 0.02, dp: 2 },
    sol: function (p) { return ['Rf = ' + p.d + ' / ' + p.front + ' = ' + F(p.rf, 2) + ' (dimensionless).']; } },

  { id: 'C4T3', tier: 'tide', fmt: 'mc', title: 'Leaf-disk flotation by light colour', cards: ['action-spectrum', 'pigments-rf'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'Vacuum-sunk spinach leaf disks are placed under equal-intensity blue, green, and red lamps. Under which colour do they rise SLOWEST?'; },
    mira: 'Remember why leaves look green to your eyes.',
    opts: [
      { t: 'Green light — chlorophyll reflects and transmits most green wavelengths', ok: 1, trap: 'CORRECT' },
      { t: 'Blue light — chlorophyll rejects short wavelengths', trap: 'Chlorophyll absorbs strongly in blue (~430–450 nm).' },
      { t: 'Red light — red photons cannot excite chlorophyll', trap: 'Chlorophyll absorbs strongly in red (~650–680 nm).' },
      { t: 'All three colours give identical flotation times', trap: 'Action spectrum peaks in blue & red, dips in green.' },
      { t: 'Disks only rise in total darkness', trap: 'Light is required to produce O₂ bubbles.' }
    ],
    sol: function () { return ['Green light drives photosynthesis slowest because chlorophyll reflects green and absorbs red and blue.']; } },

  { id: 'C4T4', tier: 'tide', fmt: 'mc', title: 'Interpreting a foil-stencil starch test', cards: ['carbon-fixation'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'A destarched plant has a foil stripe clipped to one leaf, sits in bright sun for 6 hours, is boiled in ethanol, and stained with iodine. What appears?'; },
    mira: 'Where did light reach the chloroplasts?',
    opts: [
      { t: 'Exposed blade turns blue-black (starch); foil-covered stripe stays amber-brown', ok: 1, trap: 'CORRECT' },
      { t: 'Only the foil-covered stripe turns blue-black', trap: 'No light under foil means no new starch.' },
      { t: 'The entire leaf stays bright green', trap: 'Warm ethanol stripped out chlorophyll.' },
      { t: 'The whole leaf turns blue-black uniformly', trap: 'That happens only if you forgot to destarch.' },
      { t: 'Iodine turns bright red where starch is absent', trap: 'Iodine is yellow-brown without starch, blue-black with starch.' }
    ],
    sol: function () { return ['Only sunlit tissue fixed carbon into starch (blue-black); shaded tissue stayed amber-brown.']; } },

  { id: 'C4T5', tier: 'tide', fmt: 'mc', title: 'Palisade mesophyll location', cards: ['leaf-structure'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'Under the microscope, why are chloroplasts packed most densely in the palisade mesophyll near the upper surface of a leaf?'; },
    mira: 'Follow the incoming photons.',
    opts: [
      { t: 'To intercept incoming sunlight before it is scattered or wasted deeper in the leaf', ok: 1, trap: 'CORRECT' },
      { t: 'To block CO₂ from reaching the upper epidermis', trap: 'CO₂ enters mainly from lower stomata through spongy air spaces.' },
      { t: 'Because xylem tubes only exist in the upper cuticle', trap: 'Xylem runs in vascular bundles (veins).' },
      { t: 'To keep the leaf heavy enough not to blow away', trap: 'Chloroplast placement optimizes light capture.' },
      { t: 'Because lower cells have no membranes', trap: 'All living plant cells have membranes.' }
    ],
    sol: function () { return ['Tall, tightly packed upper palisade cells maximize light absorption.']; } },

  { id: 'C4T6', tier: 'tide', fmt: 'mc', title: 'Why hot ethanol before iodine', cards: ['carbon-fixation'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'In the leaf starch test, why is the leaf warmed in ethanol before adding iodine solution?'; },
    mira: 'Think about colour contrast.',
    opts: [
      { t: 'To dissolve and remove green chlorophyll so the blue-black iodine colour is clearly visible', ok: 1, trap: 'CORRECT' },
      { t: 'To convert starch into cellulose', trap: 'Ethanol removes pigment, not starch.' },
      { t: 'To add extra glucose to the leaf', trap: 'Ethanol is a solvent here.' },
      { t: 'To open the stomata for CO₂', trap: 'The leaf is already killed by boiling water.' },
      { t: 'To make the leaf float in air', trap: 'Not the reason.' }
    ],
    sol: function () { return ['Chlorophyll dissolves in warm ethanol, leaving a pale blade where blue-black starch stains cleanly.']; } },

  { id: 'C4T7', tier: 'tide', fmt: 'mc', title: 'What drives xylem water transport', cards: ['cohesion-tension'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'A rootless leafy shoot sealed into a potometer still pulls water briskly up its stem under a fan. What powers that upward flow?'; },
    mira: 'Where is the pull coming from?',
    opts: [
      { t: 'Evaporation from leaf air spaces pulling a continuous hydrogen-bonded water column under tension', ok: 1, trap: 'CORRECT' },
      { t: 'A hidden muscular pump inside the cut stem', trap: 'Xylem vessels are dead hollow tubes.' },
      { t: 'ATP-driven active transport of water by dead xylem walls', trap: 'Dead xylem spends zero ATP.' },
      { t: 'Gravity pulling water upward toward the roof', trap: 'Gravity pulls downward.' },
      { t: 'Root pressure from the missing roots', trap: 'The roots were cut off.' }
    ],
    sol: function () { return ['Cohesion–tension pulls water up xylem powered by solar evaporation at the leaves.']; } },

  { id: 'C4T8', tier: 'tide', fmt: 'mc', title: 'Ingenhousz’s dark-jar result', cards: ['hist-ingenhousz', 'photolysis'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'Jan Ingenhousz (1779) placed green pondweed in darkness. What happened to the oxygen bubbles and the surrounding air?'; },
    mira: 'Remember Chapter III: plants still have mitochondria.',
    opts: [
      { t: 'Oxygen bubbles stopped, and the plant consumed O₂ and released CO₂ by respiring', ok: 1, trap: 'CORRECT' },
      { t: 'Oxygen bubbles sped up to compensate for no light', trap: 'Photolysis requires light.' },
      { t: 'All gas exchange stopped completely', trap: 'Cellular respiration runs day and night.' },
      { t: 'Roots began releasing oxygen instead', trap: 'Only green tissues in light release O₂.' },
      { t: 'The plant turned its own starch into sunlight', trap: 'Plants respire starch for ATP, not sunlight.' }
    ],
    sol: function () { return ['Without light, photolysis stops while respiration continues, causing net O₂ uptake.']; } },

  /* ===================== REEF (8 seeded items, draw 4, pass 3) ===================== */
  { id: 'C4R1', tier: 'reef', fmt: 'tools', title: 'Potometer water uptake rate', cards: ['cohesion-tension'], heavy: 1,
    gen: function (R) { var dx = 12 + Math.floor(R.next() * 25); var dt = 2 + Math.floor(R.next() * 5); return { dx: dx, dt: dt, q: Math.PI * 1 * 1 * dx / dt }; },
    text: function (p) { return 'In a bubble potometer with capillary inner radius r = 1 mm, the air bubble moves ' + p.dx + ' mm in ' + p.dt + ' min. Compute the water uptake rate Q = π·r²·Δx / Δt in mm³/min.'; },
    mira: 'Cylinder volume is π·r²·Δx, then divide by time.',
    ask: { label: 'Q', units: U.mm3m, val: function (p) { return p.q; }, tol: 0.5, dp: 2 },
    sol: function (p) { return ['Q = π × 1² × ' + p.dx + ' / ' + p.dt + ' = ' + F(p.q, 2) + ' mm³/min.']; } },

  { id: 'C4R2', tier: 'reef', fmt: 'tools', title: 'Stomatal density from a peel', cards: ['stomata-tradeoff'], heavy: 1,
    gen: function (R) { var n = 20 + Math.floor(R.next() * 41); var a = [0.20, 0.25, 0.50][Math.floor(R.next() * 3)]; return { n: n, a: a, rho: n / a }; },
    text: function (p) { return 'You count ' + p.n + ' stomata inside a lower-epidermis microscope field of area ' + F(p.a, 2) + ' mm². Compute stomatal density in mm⁻².'; },
    mira: 'Density = count / area.',
    ask: { label: 'Density', units: U.invmm2, val: function (p) { return p.rho; }, tol: 2, dp: 1 },
    sol: function (p) { return ['ρ = ' + p.n + ' / ' + F(p.a, 2) + ' = ' + F(p.rho, 1) + ' mm⁻².']; } },

  { id: 'C4R3', tier: 'reef', fmt: 'tools', title: 'Leaf-disk flotation rate (1 / ET₅₀)', cards: ['action-spectrum'], heavy: 1,
    gen: function (R) { var et = [4, 5, 8, 10, 20][Math.floor(R.next() * 5)]; return { et: et, rate: 1 / et }; },
    text: function (p) { return 'Under red light, half of the vacuum-sunk leaf disks float in ET₅₀ = ' + p.et + ' min. Compute the relative photosynthetic rate 1 / ET₅₀ in min⁻¹.'; },
    mira: 'Take the reciprocal of ET₅₀.',
    ask: { label: 'Rate', units: U.invmin, val: function (p) { return p.rate; }, tol: 0.01, dp: 2 },
    sol: function (p) { return ['Rate = 1 / ' + p.et + ' = ' + F(p.rate, 2) + ' min⁻¹.']; } },

  { id: 'C4R4', tier: 'reef', fmt: 'tools', title: 'Total O₂ bubbles at a plateau', cards: ['limiting-factors'], heavy: 1,
    gen: function (R) { var r = 8 + Math.floor(R.next() * 15); var t = 5 + Math.floor(R.next() * 16); return { r: r, t: t, tot: r * t }; },
    text: function (p) { return 'At a CO₂-limited plateau, sunlit pondweed releases ' + p.r + ' O₂ bubbles per minute. How many bubbles does it release in ' + p.t + ' minutes?'; },
    mira: 'Multiply rate by elapsed time.',
    ask: { label: 'Total bubbles', units: U.bub, val: function (p) { return p.tot; }, tol: 0.5, dp: 0 },
    sol: function (p) { return [p.r + ' × ' + p.t + ' = ' + p.tot + ' bubbles.']; } },

  { id: 'C4R5', tier: 'reef', fmt: 'tools', title: 'Palisade-to-spongy chloroplast ratio', cards: ['leaf-structure'], heavy: 1,
    gen: function (R) { var sp = 10 + Math.floor(R.next() * 8); var k = [2, 3, 4][Math.floor(R.next() * 3)]; return { pal: sp * k, sp: sp, k: k }; },
    text: function (p) { return 'A sharp leaf section shows ' + p.pal + ' chloroplasts per palisade cell and ' + p.sp + ' per spongy cell. How many times denser is the palisade layer?'; },
    mira: 'Divide palisade count by spongy count.',
    ask: { label: 'Ratio', units: U.x, val: function (p) { return p.k; }, tol: 0.05, dp: 1 },
    sol: function (p) { return [p.pal + ' / ' + p.sp + ' = ' + p.k + '×.']; } },

  { id: 'C4R6', tier: 'reef', fmt: 'tools', title: 'Pigment travel from Rf', cards: ['pigments-rf'], heavy: 1,
    gen: function (R) { var front = [60, 80, 100][Math.floor(R.next() * 3)]; var rf = [0.40, 0.50, 0.65, 0.85][Math.floor(R.next() * 4)]; return { front: front, rf: rf, d: front * rf }; },
    text: function (p) { return 'A carotenoid pigment has Rf = ' + F(p.rf, 2) + '. If the solvent front travels ' + p.front + ' mm, how far (in mm) did the pigment band travel?'; },
    mira: 'Rearrange Rf = d / front.',
    ask: { label: 'Distance', units: [{ u: 'mm', k: 1 }, { u: 'cm', k: 0.1 }, { u: 'no unit' }, { u: 'min' }], val: function (p) { return p.d; }, tol: 0.5, dp: 1 },
    sol: function (p) { return ['d = ' + F(p.rf, 2) + ' × ' + p.front + ' = ' + F(p.d, 1) + ' mm.']; } },

  { id: 'C4R7', tier: 'reef', fmt: 'mc', title: 'Plateau under bright light & low CO₂', cards: ['limiting-factors'], heavy: 1,
    gen: function () { return {}; },
    text: function () { return 'You raise light intensity from 400 to 1,200 lux at 25 °C with CO₂ held at 0.01%, and O₂ output stays completely flat. Why?'; },
    mira: 'Check which input is in shortest supply.',
    opts: [
      { t: 'CO₂ concentration has become the limiting factor, capping the Calvin cycle despite extra light', ok: 1, trap: 'CORRECT' },
      { t: 'Chlorophyll stops absorbing light above 400 lux', trap: 'Light is still absorbed; carbon fixation is bottlenecked.' },
      { t: 'Water disappears from the kelp tank at 1,200 lux', trap: 'Aquatics sit in water.' },
      { t: 'Oxygen gas blocks sunlight from entering water', trap: 'Not the cause of the plateau.' },
      { t: 'Photosynthesis stops completely at 25 °C', trap: '25 °C is well within optimal enzyme temperature.' }
    ],
    sol: function () { return ['Once light is abundant, scarce CO₂ caps the overall rate until CO₂ is raised.']; } },

  { id: 'C4R8', tier: 'reef', fmt: 'tools', title: 'Humidity drop in transpiration', cards: ['cohesion-tension', 'stomata-tradeoff'], heavy: 1,
    gen: function (R) { var open = 16 + Math.floor(R.next() * 17); var bag = open * 0.25; return { open: open, bag: bag }; },
    text: function (p) { return 'A leafy shoot pulls its potometer bubble at ' + p.open + ' mm/min in dry breeze. Placing a humid bag over the shoot cuts transpiration to 25% of the open rate. What is the new bubble speed in mm/min?'; },
    mira: 'Multiply the open speed by 0.25.',
    ask: { label: 'Speed', units: [{ u: 'mm/min', k: 1 }, { u: 'mm' }, { u: 'min' }, { u: '%' }], val: function (p) { return p.bag; }, tol: 0.2, dp: 2 },
    sol: function (p) { return ['0.25 × ' + p.open + ' = ' + F(p.bag, 2) + ' mm/min.']; } },

  /* ===================== SAVANNA DECK (6 items, draw 3, pass 2) ===================== */
  { id: 'C4S1', tier: 'savanna', fmt: 'mc', title: 'Design a dry-savanna leaf', cards: ['stomata-tradeoff', 'leaf-structure'], heavy: 1,
    gen: function () { return {}; },
    text: function () { return 'Design a leaf for the hot, dry, windy Savanna Deck that still fixes carbon without wilting. Which layout works best?'; },
    mira: 'Balance CO₂ intake against water vapour loss.',
    opts: [
      { t: 'Thick waxy cuticle, stomata concentrated on the shaded lower epidermis, and guard cells that close under severe drought', ok: 1, trap: 'CORRECT' },
      { t: 'No cuticle and maximum open stomata on the sun-baked upper surface', trap: 'Massive water loss and rapid wilting.' },
      { t: 'Permanently sealed stomata with zero pores anywhere', trap: 'Zero CO₂ enters — the plant starves.' },
      { t: 'Remove all xylem vessels so water cannot leave', trap: 'Leaves would desiccate immediately.' },
      { t: 'Replace chlorophyll with plain water to stay cool', trap: 'No light absorption means no photosynthesis.' }
    ],
    sol: function () { return ['A thick cuticle plus shaded, regulated lower stomata minimizes water loss while permitting CO₂ entry.']; } },

  { id: 'C4S2', tier: 'savanna', fmt: 'mc', title: 'Diagnose a failed chromatogram', cards: ['pigments-rf'], heavy: 1,
    gen: function () { return {}; },
    text: function () { return 'Pip runs leaf chromatography and gets a blank strip while the solvent in the bottom of the jar turns bright green. What went wrong?'; },
    mira: 'Check the origin line height.',
    opts: [
      { t: 'The solvent level started above the pigment origin spot, washing the extract straight into the jar', ok: 1, trap: 'CORRECT' },
      { t: 'The leaf had no chlorophyll', trap: 'The solvent itself turned bright green!' },
      { t: 'He used paper instead of metal', trap: 'Paper chromatography uses paper.' },
      { t: 'He ran it in daylight instead of pitch dark', trap: 'Daylight does not wash spots off the origin.' },
      { t: 'Chlorophyll cannot dissolve in organic solvents', trap: 'It dissolved right into the jar.' }
    ],
    sol: function () { return ['Always keep the pencil origin line above the solvent surface.']; } },

  { id: 'C4S3', tier: 'savanna', fmt: 'mc', title: 'Diagnose an all-blue-black stencil leaf', cards: ['carbon-fixation'], heavy: 1,
    gen: function () { return {}; },
    text: function () { return 'After a foil-stencil starch test, both the sunlit blade AND the foil-covered stripe turn dark blue-black with iodine. What step was skipped?'; },
    mira: 'Where could starch under the foil have come from?',
    opts: [
      { t: 'Destarching the plant in the dark for 24–48 h beforehand, so old starch remained under the foil', ok: 1, trap: 'CORRECT' },
      { t: 'Adding iodine', trap: 'Blue-black proves iodine was added.' },
      { t: 'Boiling in ethanol', trap: 'Skipping ethanol leaves it green, not clean blue-black.' },
      { t: 'Putting the plant in sunlight', trap: 'Even without sun, pre-existing starch explains the foil stripe.' },
      { t: 'Watering the soil with sugar', trap: 'Roots do not pump starch up to leaves.' }
    ],
    sol: function () { return ['Without dark destarching, pre-existing starch stays in shaded areas and ruins the control.']; } },

  { id: 'C4S4', tier: 'savanna', fmt: 'mc', title: 'Diagnose a stalled potometer', cards: ['cohesion-tension'], heavy: 1,
    gen: function () { return {}; },
    text: function () { return 'Under a strong fan and bright lamp, your potometer bubble suddenly stops moving at 0.0 mm/min. What is the most likely fault?'; },
    mira: 'What does cohesion–tension require inside the tubing?',
    opts: [
      { t: 'An air leak at the stem seal broke the continuous water column (cavitation)', ok: 1, trap: 'CORRECT' },
      { t: 'The fan blew too much CO₂ into the leaves', trap: 'Wind increases transpiration, not zero.' },
      { t: 'Bright light closed all the stomata immediately', trap: 'Light normally opens stomata.' },
      { t: 'Water molecules lost their hydrogen bonds in the breeze', trap: 'Water retains H-bonds.' },
      { t: 'The shoot ran out of roots', trap: 'Rootless shoots still pull water if sealed airtight.' }
    ],
    sol: function () { return ['An airtight underwater seal is essential so air cannot snap the continuous water column.']; } },

  { id: 'C4S5', tier: 'savanna', fmt: 'mc', title: 'Diagnose low sugar in a warm bright bay', cards: ['limiting-factors'], heavy: 1,
    gen: function () { return {}; },
    text: function () { return 'A kelp bay sits at 25 °C under intense lamps, yet starch accumulation is minimal. Bubbling extra CO₂ into the water immediately triples the rate. What was the diagnosis?'; },
    mira: 'Look at which intervention broke the plateau.',
    opts: [
      { t: 'CO₂ was the limiting factor; raising it unlocked the Calvin cycle', ok: 1, trap: 'CORRECT' },
      { t: 'Light intensity was too low', trap: 'Light was already intense and unchanged.' },
      { t: 'Temperature had denatured RuBisCO', trap: 'Denatured enzymes would not triple when CO₂ is added.' },
      { t: 'The plants lacked chlorophyll', trap: 'Adding CO₂ does not create chlorophyll.' },
      { t: 'Oxygen had poisoned the lamps', trap: 'Lamps are unaffected by O₂.' }
    ],
    sol: function () { return ['When only adding CO₂ raises the rate, CO₂ was the active limiting factor.']; } },

  { id: 'C4S6', tier: 'savanna', fmt: 'mc', title: 'Upper-peel sampling error', cards: ['stomata-tradeoff'], heavy: 1,
    gen: function () { return {}; },
    text: function () { return 'Pip peels only the UPPER epidermis of a broad land leaf, counts 12 stomata/mm², and concludes the plant can barely exchange gases. What is the flaw?'; },
    mira: 'Check both sides of the leaf.',
    opts: [
      { t: 'Most broad land leaves place the vast majority of their stomata on the shaded lower epidermis', ok: 1, trap: 'CORRECT' },
      { t: 'Stomata only exist in roots', trap: 'Stomata are leaf epidermis pores.' },
      { t: 'CO₂ diffuses through solid waxy cuticle instead', trap: 'Cuticle is waterproof and largely gas-tight.' },
      { t: '12 stomata/mm² is actually zero', trap: 'It is low, not zero, and unrepresentative of the lower side.' },
      { t: 'Microscopes cannot see stomata', trap: 'Light microscopes resolve stomata easily.' }
    ],
    sol: function () { return ['Always sample both upper and lower epidermis before estimating total gas-exchange capacity.']; } },

  /* ===================== DEEP VENT (6 items, draw 3, pass 2) ===================== */
  { id: 'C4D1', tier: 'vent', fmt: 'mc', title: 'Mira challenges: “O₂ comes from CO₂”', cards: ['photolysis', 'dep-o2-from-co2'], heavy: 1,
    gen: function () { return {}; },
    text: function () { return 'Mira argues: “CO₂ already has two oxygen atoms — obviously photosynthesis splits CO₂ to release O₂.” How do you respond with experimental evidence?'; },
    mira: 'Cite Ruben & Kamen (1941) and Robert Hill (1937).',
    opts: [
      { t: 'Refute: Ruben & Kamen’s ¹⁸O tracer gave ¹⁸O₂ ONLY from H₂¹⁸O (not C¹⁸O₂), and Hill’s chloroplasts made O₂ with zero CO₂', ok: 1, trap: 'CORRECT' },
      { t: 'Concede: CO₂ has two O atoms so it must be the source', trap: 'DEPRECATED assumption.' },
      { t: 'Refute: plants never use CO₂ at all', trap: 'CO₂ supplies the carbon for sugar.' },
      { t: 'Refute: oxygen is created from pure sunlight photons', trap: 'Mass is conserved; O₂ comes from H₂O.' },
      { t: 'Concede: water only cools the leaf', trap: 'Water is the electron and O₂ donor.' }
    ],
    sol: function () { return ['Isotopic ¹⁸O labelling and the Hill reaction both prove O₂ originates from splitting water.']; } },

  { id: 'C4D2', tier: 'vent', fmt: 'mc', title: 'Mira challenges: “More light always means more sugar”', cards: ['limiting-factors', 'carbon-fixation'], heavy: 1,
    gen: function () { return {}; },
    text: function () { return 'Mira argues: “Double the lamps, double the sugar — always.” Defend, refine, or refute using limiting factors and enzyme physics.'; },
    mira: 'What happens once light saturates the system, or heat climbs too high?',
    opts: [
      { t: 'Refute: rate rises only while light is limiting; once CO₂ or enzyme speed bottlenecks the Calvin cycle it plateaus, and excess heat denatures enzymes', ok: 1, trap: 'CORRECT' },
      { t: 'Defend: photosynthetic rate is strictly linear to infinity', trap: 'Violates limiting-factor saturation.' },
      { t: 'Refute: light is never needed for sugar production', trap: 'Light charges ATP & NADPH.' },
      { t: 'Defend: plants automatically create extra CO₂ when light doubles', trap: 'External CO₂ supply is independent of lamps.' },
      { t: 'Refute: red light stops working above 100 lux', trap: 'Red light remains effective.' }
    ],
    sol: function () { return ['Photosynthesis is capped by the scarcest limiting factor (CO₂, temperature) and crashes if heat denatures enzymes.']; } },

  { id: 'C4D3', tier: 'vent', fmt: 'mc', title: 'Linking Chapter III & Chapter IV turbines', cards: ['photolysis', 'carbon-fixation'], heavy: 1,
    gen: function () { return {}; },
    text: function () { return 'How does a chloroplast’s thylakoid membrane reuse the exact same core power-plant invention you built in Chapter III’s mitochondrion?'; },
    mira: 'Think Peter Mitchell and chemiosmosis.',
    opts: [
      { t: 'Light-driven electron transport builds a proton gradient across the thylakoid membrane to spin ATP synthase', ok: 1, trap: 'CORRECT' },
      { t: 'It burns glucose in a flame inside the leaf', trap: 'No flames in cells.' },
      { t: 'It pumps water upward using ATP synthase', trap: 'Xylem uses passive cohesion–tension.' },
      { t: 'It replaces all membranes with solid starch', trap: 'Membranes are required to hold a proton gradient.' },
      { t: 'It uses fermentation instead of oxygen', trap: 'Chloroplasts release O₂ via photolysis.' }
    ],
    sol: function () { return ['Both mitochondria and chloroplasts use chemiosmotic proton gradients across tight membranes to spin ATP synthase.']; } },

  { id: 'C4D4', tier: 'vent', fmt: 'mc', title: 'Why Darwin & Went matter for catching light', cards: ['leaf-structure'], heavy: 1,
    gen: function () { return {}; },
    text: function () { return 'Why is auxin-driven phototropism (Darwin 1880; Went 1928) essential to the survival crisis of Chapter IV?'; },
    mira: 'A rooted plant cannot walk to the window.',
    opts: [
      { t: 'Rooted plants cannot move away from shade; sensing light at the tip and elongating the shaded side aims leaves into sunlight', ok: 1, trap: 'CORRECT' },
      { t: 'Auxin replaces chlorophyll in red light', trap: 'Auxin is a growth hormone, not a photosynthetic pigment.' },
      { t: 'Auxin pumps water up xylem tubes', trap: 'Cohesion–tension pulls xylem water.' },
      { t: 'Auxin forces roots to eat soil faster', trap: 'Plants do not eat soil.' },
      { t: 'Phototropism only works in total darkness', trap: 'It responds to directional light.' }
    ],
    sol: function () { return ['Auxin redistributes to the shaded flank, elongating those cells so the shoot bends toward light.']; } },

  { id: 'C4D5', tier: 'vent', fmt: 'mc', title: 'Net gas exchange over 24 hours', cards: ['hist-ingenhousz', 'plant-mass'], heavy: 1,
    gen: function () { return {}; },
    text: function () { return 'For the kelp tank to gain net biomass over a full 24-hour day–night cycle, what must hold true?'; },
    mira: 'Compare daytime photosynthesis against 24-hour respiration.',
    opts: [
      { t: 'Total daytime carbon fixed by photosynthesis must exceed total 24-hour carbon lost by cellular respiration', ok: 1, trap: 'CORRECT' },
      { t: 'Respiration must drop to zero at night', trap: 'Living plant cells respire 24/7.' },
      { t: 'Photosynthesis must run faster at night than at noon', trap: 'Photosynthesis stops in darkness.' },
      { t: 'The kelp must absorb solid soil equal to its weight', trap: 'DEPRECATED.' },
      { t: 'Stomata must remain permanently shut all day', trap: 'Closed stomata block CO₂.' }
    ],
    sol: function () { return ['Net growth requires gross daytime photosynthesis > 24-hour respiration (above the compensation point).']; } },

  { id: 'C4D6', tier: 'vent', fmt: 'mc', title: 'Why dead xylem beats living pipes', cards: ['cohesion-tension'], heavy: 1,
    gen: function () { return {}; },
    text: function () { return 'Why is it an engineering advantage — not a flaw — that mature xylem vessels are dead, hollow, lignin-reinforced tubes?'; },
    mira: 'Think about negative pressure and flow resistance.',
    opts: [
      { t: 'Hollow tubes remove cell contents that would block flow, lignin resists collapse under tension, and zero ATP is spent moving water', ok: 1, trap: 'CORRECT' },
      { t: 'Dead tubes actively pump water faster using mitochondria', trap: 'Dead tubes have no mitochondria.' },
      { t: 'Lignin turns water directly into glucose', trap: 'Lignin is structural wall reinforcement.' },
      { t: 'Dead vessels perform photolysis in the dark', trap: 'They have no chloroplasts.' },
      { t: 'Hollow tubes prevent hydrogen bonds from forming', trap: 'Cohesion relies on hydrogen bonds.' }
    ],
    sol: function () { return ['Dead, lignified hollow pipes minimize resistance, withstand negative pressure, and cost zero metabolic ATP.']; } }
  ];

  window.KIA_RIDE_DATA = {
    ch: 4, part: 'CATCHING LIGHT', items: items,
    homeLine: 'Food stores are empty. Prove the Organism can eat light.',
    certLine: 'CATCHING LIGHT: STABLE. Indirectly, expensively, brilliantly.',
    perfectLine: 'Savanna Deck passed. Something deep just showed up on the sonar.',
    topLine: 'Cleared the Deep Vent. Oxygen rises from the kelp tank.',
    pipLine: 'Pip Osmo: convinced plants eat dirt and love green lamps. Check his bench controls.'
  };
})();
