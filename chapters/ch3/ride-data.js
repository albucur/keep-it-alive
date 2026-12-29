/* Keep It Alive · Chapter III · MIRA ASKS item pool (28 items) matching finalized Master Script, Chapter III.
   Same item schema as Chapters I & II: gen(R) draws seeded givens; ask.val(p) is the answer in the first unit of ask.units. */
(function () {
  'use strict';
  function F(v, d) { return Number(v).toFixed(d == null ? 2 : d); }
  var U = {
    g: [{ u: 'g', k: 1 }, { u: 'mg', k: 1000 }, { u: 'kg', k: 0.001 }, { u: 'min' }],
    atp: [{ u: 'ATP', k: 1 }, { u: 'glucose' }, { u: 'g' }, { u: 'min' }],
    glu: [{ u: 'glucose', k: 1 }, { u: 'ATP' }, { u: 'g' }, { u: 'min' }],
    umol: [{ u: 'µmol/L', k: 1 }, { u: 'mmol/L', k: 0.001 }, { u: 'RLU' }, { u: 'g' }],
    mm3m: [{ u: 'mm³/min', k: 1 }, { u: 'mm³/s', k: 1 / 60 }, { u: 'mm' }, { u: 'min' }],
    x: [{ u: '× (no unit)', k: 1 }, { u: 'ATP' }, { u: 'g' }, { u: 'min' }],
    pct: [{ u: '%', k: 1 }, { u: 'ATP' }, { u: 'g' }, { u: 'min' }],
    min: [{ u: 'min', k: 1 }, { u: 's', k: 60 }, { u: 'g' }, { u: 'ATP' }]
  };

  var items = [
  /* ===================== TIDE POOL (8 items, draw 5, pass 4) ===================== */
  { id: 'C3T1', tier: 'tide', fmt: 'mc', title: 'Why slow fire, not a flare', cards: ['stepwise-ox', 'resp-combustion'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'Burning a sugar cube and respiring the same sugar release the same total energy. Why can the cell use respiration but not a flame?'; },
    mira: 'Think about where the energy goes.',
    opts: [
      { t: 'Respiration releases energy in many small enzyme-guided steps that carriers can catch, instead of dumping it all as heat', ok: 1, trap: 'CORRECT' },
      { t: 'Respiration creates extra energy that burning destroys', trap: 'Total energy released is the same.' },
      { t: 'A flame makes no carbon dioxide', trap: 'Both produce CO₂ and H₂O.' },
      { t: 'Cells store heat inside their lipid bilayer', trap: 'DEPRECATED: heat spreads and cannot be aimed.' },
      { t: 'Oxygen is not used in respiration', trap: 'Aerobic respiration uses O₂ as final electron acceptor.' }
    ],
    sol: function () { return ['Stepwise oxidation lets carriers trap usable chemical energy at each drop.', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Same total drop, caught in small steps instead of lost as a heat flare.', wrong: 'Compare a single flare with stepwise electron transfer.', hint: 'What happens to energy released all at once?', snark: 'Slow fire.' },

  { id: 'C3T2', tier: 'tide', fmt: 'tools', title: 'Ice calorimeter match', cards: ['resp-combustion', 'hist-lavoisier'], heavy: 0,
    gen: function (R) { return { co2: R.int(3, 12), k: 27 }; },
    text: function (p) { return 'In Lavoisier’s ice calorimeter, slow combustion melts ' + p.k + ' g of ice per gram of CO₂ produced. A resting guinea pig breathes out ' + p.co2 + ' g of CO₂.'; },
    mira: 'How many grams of ice melt?',
    ask: { q: 'Ice melted:', val: function (p) { return p.co2 * p.k; }, units: U.g, wrong: function (p) { return [{ v: p.k / p.co2, why: 'Multiply meltwater per gram of CO₂ by the grams of CO₂.' }]; } },
    sol: function (p) { return ['meltwater = ' + p.co2 + ' × ' + p.k + ' = ' + (p.co2 * p.k) + ' g', 'Compare heat per gram of CO₂.']; },
    insight: 'Equal CO₂ means equal heat in slow combustion and respiration.', wrong: 'Multiply CO₂ mass by meltwater per gram.', hint: 'Multiply grams of CO₂ by 27 g/g.', snark: 'Check the ratio.' },

  { id: 'C3T3', tier: 'tide', fmt: 'tools', title: 'Read the luciferase trace', cards: ['atp-coin'], heavy: 0,
    gen: function (R) { return { atp: R.int(4, 25), slope: 12 }; },
    text: function (p) { var rlu = p.atp * p.slope; return 'A firefly luciferase luminometer gives ' + p.slope + ' RLU per µmol/L of ATP. A fresh extract reads ' + rlu + ' RLU.'; },
    mira: 'What is the ATP concentration?',
    ask: { q: 'ATP concentration:', val: function (p) { return p.atp; }, units: U.umol, wrong: function (p) { return [{ v: p.atp * p.slope * p.slope, why: 'Divide RLU by ' + p.slope + ' RLU per µmol/L.' }]; } },
    sol: function (p) { return ['[ATP] = ' + (p.atp * p.slope) + ' / ' + p.slope + ' = ' + p.atp + ' µmol/L', 'Luciferase glow scales linearly with [ATP].']; },
    insight: 'Luciferase glow is proportional to ATP when the enzyme is active.', wrong: 'Divide the meter reading by the slope.', hint: 'RLU ÷ 12.', snark: 'Linear meter.' },

  { id: 'C3T4', tier: 'tide', fmt: 'mc', title: 'Where protons pile up', cards: ['proton-grad', 'etc-chain'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'In a respiring mitochondrion, where does the electron transport chain pump protons (H⁺) to build the dam?'; },
    mira: 'Name the exact compartment.',
    opts: [
      { t: 'From the matrix across the inner membrane into the intermembrane space', ok: 1, trap: 'CORRECT' },
      { t: 'Out of the cell into the surrounding tank water', trap: 'The gradient is across the inner mitochondrial membrane.' },
      { t: 'Into the nucleus to unwind DNA', trap: 'Wrong organelle.' },
      { t: 'Equally on both sides so concentration stays flat', trap: 'A flat gradient cannot spin ATP synthase.' },
      { t: 'Into the lipid tails of the outer membrane', trap: 'Charged H⁺ ions do not sit in nonpolar tails.' }
    ],
    sol: function () { return ['ETC pumps move H⁺ from the matrix into the intermembrane space; they return through ATP synthase.', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Protons pile up in the intermembrane space, then flow back into the matrix through ATP synthase.', wrong: 'Check which membrane holds the pumps.', hint: 'Between the inner and outer membranes.', snark: 'Check the dam wall.' },

  { id: 'C3T5', tier: 'tide', fmt: 'mc', title: 'Why soda lime sits in a respirometer', cards: ['resp-combustion'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'A germinating-seed respirometer is run without soda lime. The liquid drop barely moves even though the seeds are respiring. Why?'; },
    mira: 'Count the gases on both sides of the equation.',
    opts: [
      { t: 'CO₂ breathed out replaces the volume of O₂ taken in, so total gas volume barely changes', ok: 1, trap: 'CORRECT' },
      { t: 'Soda lime feeds the seeds extra glucose', trap: 'Soda lime absorbs CO₂; it is not food.' },
      { t: 'Without soda lime the seeds freeze', trap: 'Temperature is unchanged.' },
      { t: 'Soda lime produces oxygen gas', trap: 'It absorbs CO₂, not makes O₂.' },
      { t: 'Capillary tubes only work in darkness', trap: 'Light is irrelevant to seed respiration.' }
    ],
    sol: function () { return ['1 mol O₂ in ≈ 1 mol CO₂ out; absorbing CO₂ makes the drop track O₂ uptake alone.', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Soda lime removes CO₂ so the drop movement measures O₂ consumption.', wrong: 'What gas replaces O₂ in the tube?', hint: 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O.', snark: 'Gas balance.' },

  { id: 'C3T6', tier: 'tide', fmt: 'mc', title: 'Boiled firefly extract', cards: ['atp-coin'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'Pip spikes boiled firefly extract with plenty of fresh ATP, and the luminometer stays dark. Why?'; },
    mira: 'Callback to Chapter II.',
    opts: [
      { t: 'Boiling denatured luciferase, so the enzyme can no longer catalyse the glow reaction', ok: 1, trap: 'CORRECT' },
      { t: 'ATP freezes at room temperature', trap: 'ATP is still intact.' },
      { t: 'Light cannot escape glass when water is warm', trap: 'Optics are unchanged.' },
      { t: 'Boiling turns ATP into glucose', trap: 'False.' },
      { t: 'ATP only works in living animals', trap: 'Unboiled cell-free extract glows brightly.' }
    ],
    sol: function () { return ['Luciferase is an enzyme; boiling unfolds its active site.', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'An ATP assay needs both ATP and intact luciferase enzyme.', wrong: 'What does boiling do to an enzyme?', hint: 'Remember catalase in II.3.', snark: 'Fold lost.' },

  { id: 'C3T7', tier: 'tide', fmt: 'mc', title: 'Coupled uphill job', cards: ['coupled-rxn', 'atp-coin'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'A membrane pump must push sodium ions uphill against their gradient. Heating the tray does not move a single ion. What lets the pump work?'; },
    mira: 'One mechanism.',
    opts: [
      { t: 'Coupling the pump directly to ATP hydrolysis (phosphorylation), so the downhill split pays for the uphill push', ok: 1, trap: 'CORRECT' },
      { t: 'Raising the temperature to 80 °C', trap: 'That denatures the pump.' },
      { t: 'Waiting for diffusion to reverse direction', trap: 'Net diffusion always goes downhill.' },
      { t: 'Adding oil to thicken the bilayer', trap: 'Does not pay the energy bill.' },
      { t: 'Removing all water from the tray', trap: 'Kills the cell.' }
    ],
    sol: function () { return ['ATP transfers a phosphate to the pump, changing its shape to push cargo uphill.', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Downhill ATP hydrolysis coupled to an enzyme pays for an uphill job.', wrong: 'Heat cannot be aimed at one pump.', hint: 'How does ATP pay?', snark: 'One coin.' },

  { id: 'C3T8', tier: 'tide', fmt: 'mc', title: 'End products without oxygen', cards: ['fermentation'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'When oxygen runs out, what end products do animal muscle cells and yeast cells make to recycle their electron carriers?'; },
    mira: 'Match each organism.',
    opts: [
      { t: 'Animal muscle makes lactate; yeast makes ethanol and carbon dioxide', ok: 1, trap: 'CORRECT' },
      { t: 'Both make oxygen and starch', trap: 'Neither makes O₂.' },
      { t: 'Animal muscle makes ethanol; yeast makes lactate', trap: 'Reversed.' },
      { t: 'Neither can make any ATP without oxygen', trap: 'Glycolysis still yields ~2 ATP per glucose.' },
      { t: 'Both make pure water only', trap: 'Incomplete oxidation leaves organic end products.' }
    ],
    sol: function () { return ['Muscle → lactate (+ 2 ATP); yeast → ethanol + CO₂ (+ 2 ATP).', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Both recycle carriers to keep glycolysis running, with different end products.', wrong: 'Think of bread dough vs burning legs.', hint: 'Which one inflates a balloon?', snark: 'Two backups.' },

  /* ===================== REEF (8 items, draw 4, pass 3) ===================== */
  { id: 'C3R1', tier: 'reef', fmt: 'tools', title: 'Aerobic vs anaerobic ATP yield', cards: ['fermentation', 'atp-synthase'], heavy: 0,
    gen: function (R) { return { g: R.int(4, 18) }; },
    text: function (p) { return 'Aerobic respiration yields about 30 ATP per glucose; anaerobic fermentation yields 2 ATP per glucose. How many more ATP molecules does ' + p.g + ' glucose yield aerobically than anaerobically?'; },
    mira: 'Compute the difference.',
    ask: { q: 'Extra ATP:', int: 1, val: function (p) { return p.g * 28; }, units: U.atp, wrong: function (p) { return [{ v: p.g * 30, why: 'Subtract the 2 ATP per glucose made anaerobically: (30 − 2) × ' + p.g + '.' }]; } },
    sol: function (p) { return ['aerobic = ' + (p.g * 30) + ' ATP; anaerobic = ' + (p.g * 2) + ' ATP', 'difference = ' + (p.g * 28) + ' ATP']; },
    insight: 'Aerobic respiration nets 28 more ATP per glucose (15× the anaerobic yield).', wrong: 'Compute both yields and subtract.', hint: '(30 − 2) × glucose.', snark: 'Count both.' },

  { id: 'C3R2', tier: 'reef', fmt: 'tools', title: 'Glucose cost without oxygen', cards: ['fermentation'], heavy: 0,
    gen: function (R) { var aero = R.int(3, 12); return { aero: aero, atp: aero * 30 }; },
    text: function (p) { return 'The Organism needs ' + p.atp + ' ATP during a sprint. Aerobically (30 ATP/glucose) that costs ' + p.aero + ' glucose. How many glucose molecules does it cost anaerobically (2 ATP/glucose)?'; },
    mira: 'Divide the ATP demand by 2.',
    ask: { q: 'Glucose needed:', int: 1, val: function (p) { return p.atp / 2; }, units: U.glu, wrong: function (p) { return [{ v: p.aero * 2, why: 'Anaerobic yield is 15× smaller, so it costs 15× more glucose.' }]; } },
    sol: function (p) { return ['glucose = ' + p.atp + ' / 2 = ' + (p.atp / 2) + ' glucose (15× the aerobic cost)', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Running without oxygen burns 15× as much sugar per ATP.', wrong: 'Total ATP divided by 2 ATP per glucose.', hint: 'p.atp ÷ 2.', snark: 'Thirsty backup.' },

  { id: 'C3R3', tier: 'reef', fmt: 'tools', title: 'Respirometer volume rate', cards: ['resp-combustion'], heavy: 1,
    gen: function (R) { return { d: R.int(12, 40), t: R.int(2, 5), r: 1 }; },
    text: function (p) { return 'In a seed respirometer with soda lime, the coloured drop moves ' + p.d + ' mm in ' + p.t + ' min along a capillary tube of radius ' + p.r + ' mm (cross-section πr² = 3.1416 mm²).'; },
    mira: 'Find the O₂ uptake rate in mm³/min.',
    ask: { q: 'O₂ uptake rate:', val: function (p) { return Math.PI * p.r * p.r * p.d / p.t; }, units: U.mm3m, tol: 0.03, wrong: function (p) { return [{ v: p.d / p.t, why: 'Multiply distance/min by tube cross-section πr² to get volume/min.' }]; } },
    sol: function (p) { var v = Math.PI * p.r * p.r * p.d / p.t; return ['V/t = π·r²·d / t = π·1²·' + p.d + ' / ' + p.t + ' = ' + F(v, 2) + ' mm³/min', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Cylinder volume is πr² × distance; divide by time for rate.', wrong: 'Convert distance to cylinder volume πr²d, then divide by minutes.', hint: 'π × 1² × distance ÷ time.', snark: 'Bore area.' },

  { id: 'C3R4', tier: 'reef', fmt: 'mc', title: 'Leaky membrane + low oxygen', cards: ['proton-grad', 'etc-chain', 'atp-synthase'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'A mitochondrion suffers both a leaky inner membrane and low oxygen at the same time. What happens to the proton gradient and ATP output?'; },
    mira: 'Trace both faults.',
    opts: [
      { t: 'Pumping stalls from low O₂ while leaks drain remaining protons, collapsing the gradient and ATP synthesis', ok: 1, trap: 'CORRECT' },
      { t: 'The two faults cancel out and ATP stays normal', trap: 'Both reduce the proton gradient.' },
      { t: 'Leaks spin ATP synthase backwards to make oxygen', trap: 'Leaks bypass ATP synthase.' },
      { t: 'Heat from the leak automatically recharges ADP to ATP', trap: 'DEPRECATED: heat cannot drive phosphorylation.' },
      { t: 'Low oxygen increases the proton gradient', trap: 'Low O₂ backs up the electron chain and stops pumping.' }
    ],
    sol: function () { return ['Low O₂ stops proton inflow; leaks accelerate proton outflow. The dam empties and turbines stop.', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Without inflow (O₂) and with outflow (leaks), the proton dam flattens immediately.', wrong: 'Both faults reduce the H⁺ gradient.', hint: 'What fills the dam, and what drains it?', snark: 'Double hit.' },

  { id: 'C3R5', tier: 'reef', fmt: 'tools', title: 'ATP per proton-dam turbine', cards: ['atp-synthase', 'proton-grad'], heavy: 0,
    gen: function (R) { var n = R.int(3, 8); return { h: n * 12, per: 4 }; },
    text: function (p) { return 'Suppose one ATP synthase needs ' + p.per + ' protons flowing back to make 1 ATP. If ' + p.h + ' protons flow through the turbine (with zero leaks), how many ATP are made?'; },
    mira: 'Divide protons by protons per ATP.',
    ask: { q: 'ATP made:', int: 1, val: function (p) { return p.h / p.per; }, units: U.atp, wrong: function (p) { return [{ v: p.h * p.per, why: 'Divide by ' + p.per + ', do not multiply.' }]; } },
    sol: function (p) { return ['ATP = ' + p.h + ' / ' + p.per + ' = ' + (p.h / p.per) + ' ATP', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Proton flow through ATP synthase sets the stoichiometric ATP yield.', wrong: 'Divide total protons by 4.', hint: 'Protons ÷ 4.', snark: 'Count the flow.' },

  { id: 'C3R6', tier: 'reef', fmt: 'tools', title: 'Uncoupler leak loss', cards: ['proton-grad', 'atp-synthase'], heavy: 0,
    gen: function (R) { var leak = R.pick([20, 30, 40, 50]); return { leak: leak, max: 30 }; },
    text: function (p) { return 'A chemical uncoupler pokes proton leaks so ' + p.leak + '% of pumped protons bypass ATP synthase as heat. If an intact mitochondrion makes ' + p.max + ' ATP per glucose, how many ATP per glucose are made now?'; },
    mira: 'Only the non-leaked fraction spins the turbines.',
    ask: { q: 'ATP per glucose:', val: function (p) { return p.max * (1 - p.leak / 100); }, units: U.atp, tol: 0.03, wrong: function (p) { return [{ v: p.max * p.leak / 100, why: 'That is the ATP lost, not the ATP remaining.' }]; } },
    sol: function (p) { return ['remaining fraction = ' + (100 - p.leak) + '% → ' + p.max + ' × ' + F(1 - p.leak / 100, 2) + ' = ' + F(p.max * (1 - p.leak / 100), 1) + ' ATP', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Protons that bypass ATP synthase release their energy as heat instead of ATP.', wrong: 'Take (100% − leak%) of 30 ATP.', hint: '30 × (1 − leak/100).', snark: 'Remaining, not lost.' },

  { id: 'C3R7', tier: 'reef', fmt: 'mc', title: 'Spaced review: boiled enzyme vs substrate', cards: ['atp-coin'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'Review from Chapter II: yeast fermentation slows down at 5 °C and stops completely at 75 °C. Why is 75 °C irreversible while 5 °C is reversible?'; },
    mira: 'Two different causes of slow rate.',
    opts: [
      { t: '5 °C slows collisions without unfolding enzymes; 75 °C denatures the enzymes permanently', ok: 1, trap: 'CORRECT' },
      { t: '5 °C destroys glucose permanently', trap: 'Glucose is intact at 5 °C.' },
      { t: '75 °C makes oxygen disappear from water permanently', trap: 'Yeast can ferment anaerobically; the enzymes themselves denatured.' },
      { t: 'Both temperatures denature enzymes equally', trap: 'Cooling does not denature typical yeast enzymes.' },
      { t: 'Yeast stops because glass expands at 75 °C', trap: 'Not the cause.' }
    ],
    sol: function () { return ['Cold = fewer collisions (reversible); high heat = denatured active sites (irreversible).', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Low kinetic energy is reversible; thermal denaturation destroys the folded pocket.', wrong: 'Recall the Enzyme Rate Rig in II.3.', hint: 'Cold vs denatured.', snark: 'Chapter II callback.' },

  { id: 'C3R8', tier: 'reef', fmt: 'tools', title: 'Aerobic-to-anaerobic ratio', cards: ['fermentation'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'Using 30 ATP per glucose aerobically and 2 ATP per glucose anaerobically, how many times more ATP per glucose does aerobic respiration deliver?'; },
    mira: 'Give the factor.',
    ask: { q: 'Factor:', int: 1, val: function () { return 15; }, units: U.x, wrong: function () { return [{ v: 28, why: 'Ratio is 30 ÷ 2, not 30 − 2.' }]; } },
    sol: function () { return ['30 / 2 = 15 ×', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Chemiosmosis multiplies the ATP yield per glucose by roughly 15×.', wrong: 'Divide 30 by 2.', hint: '30 ÷ 2.', snark: 'Ratio, not difference.' },

  /* ===================== SAVANNA DECK (6 items, draw 3, pass 2 — certifies STABLE) ===================== */
  { id: 'C3S1', tier: 'savanna', fmt: 'tools', title: 'Night chase sugar budget', cards: ['fermentation', 'atp-coin'], heavy: 1,
    gen: function (R) { var aeroAtp = R.int(3, 6) * 30, anaAtp = R.int(10, 25) * 2; return { aeroAtp: aeroAtp, anaAtp: anaAtp }; },
    text: function (p) { return 'During a chase, the Organism generates ' + p.aeroAtp + ' ATP aerobically (30 ATP/glucose) and ' + p.anaAtp + ' ATP anaerobically (2 ATP/glucose). How many total glucose molecules did the chase cost?'; },
    mira: 'Sum both stages.',
    ask: { q: 'Total glucose:', int: 1, val: function (p) { return p.aeroAtp / 30 + p.anaAtp / 2; }, units: U.glu, wrong: function (p) { return [{ v: (p.aeroAtp + p.anaAtp) / 30, why: 'The anaerobic portion costs 1 glucose per 2 ATP, not per 30 ATP.' }]; } },
    sol: function (p) { var g1 = p.aeroAtp / 30, g2 = p.anaAtp / 2; return ['aerobic = ' + g1 + ' glucose; anaerobic = ' + g2 + ' glucose', 'total = ' + (g1 + g2) + ' glucose']; },
    insight: 'Even a short anaerobic burst can dominate the sugar bill.', wrong: 'Divide aerobic ATP by 30 and anaerobic ATP by 2, then add.', hint: 'aero/30 + ana/2.', snark: 'Budget both.' },

  { id: 'C3S2', tier: 'savanna', fmt: 'mc', title: 'Diagnose the ATP crash', cards: ['etc-chain', 'proton-grad', 'fermentation'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'A mitochondrion has plenty of glucose-derived electrons and plenty of O₂, O₂ consumption is actually HIGHER than normal, the chamber gets unusually warm, yet ATP output drops near zero. What is the fault?'; },
    mira: 'Read every clue together.',
    opts: [
      { t: 'A leaky inner membrane (uncoupler) draining protons around ATP synthase as heat', ok: 1, trap: 'CORRECT' },
      { t: 'No oxygen reaching the electron transport chain', trap: 'O₂ consumption is higher than normal, not zero.' },
      { t: 'No substrate entering the cell', trap: 'Electrons and O₂ uptake are high.' },
      { t: 'The cell froze solid', trap: 'The chamber is warmer than normal.' },
      { t: 'Soda lime ran out', trap: 'Irrelevant to intracellular ATP.' }
    ],
    sol: function () { return ['High O₂ uptake + extra heat + near-zero ATP is the classic signature of an uncoupled (leaky) inner membrane.', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'When the proton dam leaks, the ETC runs flat-out burning O₂ and making heat, while ATP synthase gets no flow.', wrong: 'If O₂ uptake is high, the ETC is running — so where is the energy going?', hint: 'Extra heat + high O₂ + no ATP.', snark: 'Classic diagnosis.' },

  { id: 'C3S3', tier: 'savanna', fmt: 'mc', title: 'Diagnose the second crash', cards: ['etc-chain', 'fermentation'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'In a second chamber, O₂ uptake drops to zero, the proton gradient collapses, lactate begins to rise, and ATP falls to 2 per glucose. What failed?'; },
    mira: 'Compare with the leaky-membrane case.',
    opts: [
      { t: 'Oxygen supply (or the terminal ETC step) is blocked, forcing the cell onto anaerobic glycolysis', ok: 1, trap: 'CORRECT' },
      { t: 'An uncoupler is letting O₂ burn faster', trap: 'O₂ uptake dropped to zero.' },
      { t: 'ATP synthase doubled its speed', trap: 'ATP fell to 2 per glucose.' },
      { t: 'Glucose ran out completely', trap: 'Lactate is rising, so glycolysis is still burning glucose.' },
      { t: 'The cell switched to photosynthesis', trap: 'No light or chloroplasts here.' }
    ],
    sol: function () { return ['Zero O₂ uptake + rising lactate + 2 ATP/glucose = ETC backed up from lack of O₂; glycolysis running alone.', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Zero O₂ uptake with rising lactate points straight to oxygen lack, not a proton leak.', wrong: 'Look at O₂ uptake and lactate together.', hint: 'What makes lactate rise?', snark: 'Read the clues.' },

  { id: 'C3S4', tier: 'savanna', fmt: 'tools', title: 'Calorimeter fair comparison', cards: ['resp-combustion', 'hist-lavoisier'], heavy: 1,
    gen: function (R) { var m1 = R.int(2, 5), m2 = m1 + R.int(3, 6); return { m1: m1, m2: m2, ice1: m1 * 27, ice2: m2 * 27 }; },
    text: function (p) { return 'Pip compares a guinea pig (' + p.ice1 + ' g ice melted, ' + p.m1 + ' g CO₂) with burning carbon (' + p.ice2 + ' g ice melted, ' + p.m2 + ' g CO₂) and says carbon is hotter. What is the meltwater per gram of CO₂ for BOTH?'; },
    mira: 'Normalise per gram of CO₂.',
    ask: { q: 'Ice melted per g CO₂:', val: function () { return 27; }, units: U.g, wrong: function (p) { return [{ v: p.ice2 - p.ice1, why: 'Divide ice melted by grams of CO₂ for each run.' }]; } },
    sol: function (p) { return [p.ice1 + '/' + p.m1 + ' = 27 g/g; ' + p.ice2 + '/' + p.m2 + ' = 27 g/g — identical per gram of CO₂!', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Unmatched CO₂ masses fool raw totals; normalising per gram of CO₂ reveals the match.', wrong: 'Divide meltwater by CO₂ mass.', hint: 'ice ÷ CO₂.', snark: 'Control the variable.' },

  { id: 'C3S5', tier: 'savanna', fmt: 'tools', title: 'Efficiency of a leaky dam', cards: ['proton-grad', 'atp-synthase'], heavy: 0,
    gen: function (R) { var got = R.pick([18, 21, 24, 27]); return { got: got, max: 30 }; },
    text: function (p) { return 'A repaired mitochondrion produces ' + p.got + ' ATP per glucose out of a theoretical maximum of ' + p.max + ' ATP per glucose. What is its percentage efficiency?'; },
    mira: 'Give a percentage.',
    ask: { q: 'Efficiency:', val: function (p) { return p.got / p.max * 100; }, units: U.pct, tol: 0.02, wrong: function (p) { return [{ v: p.got / p.max, why: 'Multiply by 100 for percent.' }]; } },
    sol: function (p) { return [p.got + ' / ' + p.max + ' × 100 = ' + F(p.got / p.max * 100, 1) + '%', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Efficiency = actual ATP ÷ maximum ATP × 100%.', wrong: 'Divide actual by 30 and multiply by 100.', hint: '(got ÷ 30) × 100.', snark: 'Percent.' },

  { id: 'C3S6', tier: 'savanna', fmt: 'mc', title: 'Oxygen debt after a sprint', cards: ['fermentation'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'After a hard hockey shift, a player keeps breathing heavily on the bench even though they are sitting still. Why?'; },
    mira: 'Use Fletcher and Hopkins (1907).',
    opts: [
      { t: 'Extra oxygen is needed to oxidise accumulated lactate and restore ATP reserves (oxygen debt)', ok: 1, trap: 'CORRECT' },
      { t: 'Lungs cannot tell the player stopped skating', trap: 'Breathing rate is regulated by blood CO₂/pH and recovery demand.' },
      { t: 'The muscles are turning CO₂ back into glucose', trap: 'Animal cells do not photosynthesise.' },
      { t: 'Anaerobic respiration makes extra oxygen that must be breathed out', trap: 'Anaerobic respiration uses no O₂ and makes none.' },
      { t: 'Heat in the legs pulls air into the lungs', trap: 'Not a mechanism.' }
    ],
    sol: function () { return ['Fletcher & Hopkins showed lactate builds up in oxygen-short muscle and clears when oxygen returns.', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Anaerobic sprints borrow against oxygen; recovery breathing repays the lactate debt.', wrong: 'What happened to lactate when oxygen returned?', hint: 'Fletcher & Hopkins 1907.', snark: 'Bench recovery.' },

  /* ===================== DEEP VENT (6 items, draw 3, pass 2 — BONUS depth) ===================== */
  { id: 'C3V1', tier: 'vent', fmt: 'mc', title: 'Mira argues: “Is the proton gradient just stored heat?”', cards: ['proton-grad', 'dep-store-heat', 'atp-synthase'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'Mira pushes back: “A proton gradient is just concentrated thermal motion — stored heat by another name.” Defend or concede.'; },
    mira: 'Use membrane potential and leaks.',
    opts: [
      { t: 'Defend: a proton gradient is directional free energy (ΔpH + voltage) across an insulating wall; poking a leak turns it INTO useless heat and stops ATP synthesis', ok: 1, trap: 'CORRECT' },
      { t: 'Concede: warming the mitochondrion drives ATP synthase just as well', trap: 'DEPRECATED: uniform heat cannot drive directional rotation.' },
      { t: 'Concede: protons have no electric charge', trap: 'H⁺ carries +1 charge.' },
      { t: 'Defend: heat does not exist inside cells', trap: 'Cells produce heat, they just cannot use uniform heat to run pumps.' },
      { t: 'Concede: ATP synthase works without a membrane', trap: 'Requires a sealed membrane separating two concentrations.' }
    ],
    sol: function () { return ['A leak converts the ordered electrochemical gradient into disordered heat — proving the two are not equivalent.', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Ordered electrochemical gradient ≠ disordered thermal energy; an uncoupler proves the difference.', wrong: 'What happens when you poke a leak?', hint: 'Compare ordered gradient vs disordered heat.', snark: 'Good defence.' },

  { id: 'C3V2', tier: 'vent', fmt: 'mc', title: 'Mira argues: “Mitchell’s idea was unnecessary — why not make ATP directly from electrons?”', cards: ['hist-mitchell', 'atp-synthase', 'etc-chain'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'Mira asks: “Why go through the trouble of pumping protons across a membrane at all? Couldn’t an artificial vesicle with an imposed pH gradient test whether the gradient alone makes ATP?”'; },
    mira: 'Think of Jagendorf / Mitchell’s classic test.',
    opts: [
      { t: 'Yes: imposing an artificial proton gradient across vesicles containing ATP synthase produces ATP even with zero electron transport', ok: 1, trap: 'CORRECT' },
      { t: 'No: ATP synthase only works when connected by a copper wire to glucose', trap: 'No wire exists.' },
      { t: 'No: a pH gradient alone can never do mechanical work', trap: 'Proton flow physically turns the rotor.' },
      { t: 'Yes, but only if the vesicle is boiled first', trap: 'Boiling denatures ATP synthase.' },
      { t: 'No, because membranes are completely permeable to protons', trap: 'Phospholipid bilayers block H⁺ tightly.' }
    ],
    sol: function () { return ['An artificial H⁺ gradient drives ATP synthesis in the dark with no ETC — direct proof of chemiosmosis.', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Separating the gradient from the ETC proved protons — not a mystery chemical intermediate — drive ATP synthase.', wrong: 'What happens if you supply only a proton gradient to ATP synthase?', hint: 'Test the dam without the pumps.', snark: 'Mitchell smiles.' },

  { id: 'C3V3', tier: 'vent', fmt: 'mc', title: 'Mira argues: “If ATP is so great, why not store a year’s worth of ATP?”', cards: ['atp-coin'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'Mira asks: “If ATP pays every bill, why don’t cells stockpile kilograms of ATP instead of storing glucose and fat?”'; },
    mira: 'Think mass, stability, and turnover.',
    opts: [
      { t: 'ATP is heavy per unit energy and unstable in water; cells recycle a tiny pool thousands of times a day from compact fuels like glucose and lipid', ok: 1, trap: 'CORRECT' },
      { t: 'Cells actually store 40 kg of ATP in their bones', trap: 'A human body holds only ~50–100 g of ATP at any moment, recycled constantly.' },
      { t: 'ATP cannot be recharged from ADP', trap: 'ADP + Pᵢ is recharged continuously.' },
      { t: 'Glucose cannot be stored in cells', trap: 'Cells store glycogen/starch and triglycerides.' },
      { t: 'ATP is poisonous in any amount', trap: 'ATP is present in every living cell.' }
    ],
    sol: function () { return ['ATP is a rechargeable coin for instant turnover, not a bulk warehouse; fuels like glucose/fat store far more energy per gram.', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Coin vs vault: ATP is recycled thousands of times daily rather than stockpiled.', wrong: 'Compare cash in your pocket with a bank vault.', hint: 'Mass and stability.', snark: 'Turnover.' },

  { id: 'C3V4', tier: 'vent', fmt: 'tools', title: 'ATP turnover mass', cards: ['atp-coin'], heavy: 1,
    gen: function (R) { var pool = R.pick([50, 60, 80, 100]), cycles = R.pick([500, 800, 1000]); return { pool: pool, cycles: cycles }; },
    text: function (p) { return 'Suppose a body holds ' + p.pool + ' g of ATP at any instant and recycles each molecule ' + p.cycles + ' times in a day. How many grams of ATP are turned over in one day?'; },
    mira: 'Multiply pool mass by daily cycles.',
    ask: { q: 'Daily ATP turnover:', int: 1, val: function (p) { return p.pool * p.cycles; }, units: U.g, wrong: function (p) { return [{ v: p.pool + p.cycles, why: 'Multiply pool mass by cycles per day.' }]; } },
    sol: function (p) { return ['turnover = ' + p.pool + ' × ' + p.cycles + ' = ' + (p.pool * p.cycles) + ' g (≈ ' + F(p.pool * p.cycles / 1000, 1) + ' kg/day!)', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'Your body recycles roughly its own body weight in ATP every single day from a tiny pool.', wrong: 'Multiply pool (g) by cycles.', hint: 'pool × cycles.', snark: 'Heavy coin.' },

  { id: 'C3V5', tier: 'vent', fmt: 'mc', title: 'Why yeast switches down when air returns (Pasteur effect)', cards: ['fermentation', 'resp-combustion'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'Pasteur noticed that when air is bubbled into a fermenting yeast flask, glucose consumption DROPS sharply even though the yeast grows faster. Why?'; },
    mira: 'Compare ATP per glucose with and without air.',
    opts: [
      { t: 'With oxygen, each glucose yields ~15× more ATP (~30 vs 2), so yeast needs far less sugar to meet its ATP budget', ok: 1, trap: 'CORRECT' },
      { t: 'Oxygen kills yeast immediately', trap: 'Yeast grows faster with oxygen.' },
      { t: 'Oxygen turns ethanol back into sugar directly', trap: 'Not the reason sugar uptake drops.' },
      { t: 'Yeast stops making ATP when air is present', trap: 'ATP supply improves dramatically.' },
      { t: 'Air cools the flask to 0 °C', trap: 'Temperature is held constant.' }
    ],
    sol: function () { return ['30 ATP/glucose vs 2 ATP/glucose means far less glucose is needed for the same or greater growth.', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'The Pasteur effect is pure ATP arithmetic: 15× yield means far less sugar burned.', wrong: 'How much glucose does it take to make the same ATP aerobically?', hint: '30 vs 2.', snark: 'Pasteur’s sharp eye.' },

  { id: 'C3V6', tier: 'vent', fmt: 'mc', title: 'Why uncoupling is sometimes useful in nature', cards: ['proton-grad', 'dep-store-heat'], heavy: 0,
    gen: function () { return {}; },
    text: function () { return 'Brown fat cells in hibernating mammals intentionally express an uncoupling protein (UCP1) that lets protons leak across the inner mitochondrial membrane. Why is that adaptive here?'; },
    mira: 'What does a controlled proton leak produce?',
    opts: [
      { t: 'It deliberately converts the proton gradient into heat to warm the animal without shivering', ok: 1, trap: 'CORRECT' },
      { t: 'It doubles ATP production per glucose', trap: 'Uncoupling reduces ATP per glucose.' },
      { t: 'It turns brown fat into chlorophyll', trap: 'False.' },
      { t: 'It eliminates the need for oxygen', trap: 'Uncoupled mitochondria consume more O₂, not less.' },
      { t: 'It freezes the blood to save energy', trap: 'It warms the animal.' }
    ],
    sol: function () { return ['Controlled leaks trade ATP yield for rapid non-shivering heat generation.', 'Check the mechanism and units on the LIFE CODE card.']; },
    insight: 'When heat IS the goal (warming up from hibernation), a controlled proton leak is a feature, not a bug.', wrong: 'Where does the energy of leaked protons go?', hint: 'Leak → heat.', snark: 'Physics turned into a heater.' }
  ];
  window.KIA_RIDE_DATA = {
    ch: 3, part: 'POWER PLANT', items: items,
    homeLine: 'Every job bills in ATP. Balance the ledger.',
    certLine: 'POWER PLANT: STABLE. Paid in full. Barely. And only while there’s oxygen.',
    perfectLine: 'Savanna Deck passed. Something deep just showed up on the sonar.',
    topLine: 'Cleared the Deep Vent. The Drain closes his ledger.',
    pipLine: 'Pip Osmo: enthusiastic about burning sugar for heat. Check his arithmetic before the pumps stall.'
  };
})();
