/* Keep It Alive · ride-config.js · MIRA ASKS tuning: the ONE place to change tiers, draws, passes, reserves and hint cost. */
window.KIA_RIDE_CFG = {
  tiers: [
    { key: 'tide', art: 'assets/art/mira-asks/zone-tidepool.webp', name: 'Tide Pool', zone: '0 m · 25 °C · shifting salinity', tests: 'Recognition and direct application', draw: 5, pass: 4, unlock: 'Open once I.1–I.3 are done' },
    { key: 'reef', art: 'assets/art/mira-asks/zone-reef.webp', name: 'Reef', zone: '30 m · ≈ 4 atm · cooler, dimmer', tests: 'Combine two ideas or iterate', draw: 4, pass: 3, unlock: 'Clear Tide Pool' },
    { key: 'savanna', art: 'assets/art/mira-asks/zone-savanna.webp', name: 'Savanna Deck', zone: '35 °C · dry air · strong sun', tests: 'Creative construction plus limits', draw: 3, pass: 2, unlock: 'Clear Reef · certifies MEMBRANE VIABLE ✓', certifies: true },
    { key: 'vent', art: 'assets/art/mira-asks/zone-deepvent.webp', name: 'Deep Vent', zone: '2,500 m · 250 atm · 350 °C black smoker', tests: 'Mira argues back: defend or concede', draw: 3, pass: 2, unlock: 'Pass Savanna Deck', cloaked: true }
  ],
  fuelStart: 100, hintCost: 25, hintCredit: 0.5, tolDefault: 0.02, toolsExtra: 1,
  stem: 'Give units with every answer. A number without units is not an answer.',
  checklist: ['Read the situation; name the mechanism before any formula.', 'Work step by step on scratch paper.', 'Check the units and the size of the answer before you lock it in.'],
  splash: {
    tide: { depth: '0 m', pressure: '1.0 atm', temp: 25, light: 1.0, rings: 1, palette: ['#F5B76A', '#178f86'], motion: 'Sunlit caustics on sand; salinity needle wobbles 0.9–1.1 osmol/L; bubble bobs ±4 px.' },
    reef: { depth: '30 m', pressure: '≈ 4 atm', temp: 22, light: 0.6, rings: 3, palette: ['#178f86', '#0B4F5C'], motion: 'Bubble keeps its size while a decoy gas bubble shrinks to about a quarter.' },
    savanna: { depth: 'pool surface', pressure: '1.0 atm', temp: 35, light: 1.2, rings: 0, palette: ['#F59E0B', '#E8D3A8'], motion: 'Bubble drops into a sun-baked pan; heat shimmer; a salt ring creeps inward.' },
    vent: { depth: '2,500 m', pressure: '250 atm', temp: 350, light: 0.08, rings: 6, palette: ['#0c2630', '#EA580C'], motion: 'Screen nearly black; black-smoker plume; bubble unchanged; gauge pins hot.' }
  },
  durationMs: 2500
};
