/* Keep It Alive · store.js · progress model (localStorage kia.v1, kia.ui.v1, kia.scmode) */
(function () {
  'use strict';
  var KEY = 'kia.v1', UI = 'kia.ui.v1', SC = 'kia.scmode', SHADOW = 'kia.shadow.v1';
  var REQ = ['f1', 'f2', 'f3'];
  var REQ2 = ['g1', 'g2', 'g3', 'g4']; /* Chapter II · The Chemical Workshop (v2.5) */
  var REQ3 = ['h1', 'h2', 'h3', 'h4']; /* Chapter III · Power Plant (v2.8) */
  var REQ4 = ['i1', 'i2', 'i3', 'i4']; /* Chapter IV · Catching Light (v2.10) */
  var REQ5 = ['j1', 'j2', 'j3', 'j4']; /* Chapter V · The Code and the Copy (v2.11) */
  var REQ6 = ['k1', 'k2', 'k3']; /* Chapter VI · Splitting and Shuffling (v2.12) */
  var REQ7 = ['l1', 'l2', 'l3', 'l4']; /* Chapter VII · Packets, Not Paint (v2.13) */
  var REQ8 = ['m1', 'm2', 'm3']; /* Chapter VIII · The Merger (v2.14) */
  var REQ9 = ['n1', 'n2', 'n3', 'n4']; /* Chapter IX · The Tree of Life (v2.15) */
  var REQ10 = ['o1', 'o2', 'o3', 'o4']; /* Chapter X · Too Big to Breathe (v2.16) */
  var REQ11 = ['p1', 'p2', 'p3', 'p4']; /* Chapter XI · Out of Water & Holding Steady (v2.17) */
  var REQ12 = ['q1', 'q2', 'q3', 'q4']; /* Chapter XII · Fast Signals (v2.18) */
  var REQ13 = ['r1', 'r2', 'r3']; /* Chapter XIII · The Arms Race (v2.19) */
  var REQ14 = ['s1', 's2', 's3', 's4']; /* Finale · Keep It Alive: The Living Web (v2.20) */
  var ALL = REQ.concat(REQ2, REQ3, REQ4, REQ5, REQ6, REQ7, REQ8, REQ9, REQ10, REQ11, REQ12, REQ13, REQ14);
  var LESSONS = { f1: { code: 'I.1', title: 'Oil and Water', sub: 'LIPID WALL' }, f2: { code: 'I.2', title: 'Bigger Is Not Better', sub: 'SIZE GOVERNOR' }, f3: { code: 'I.3', title: 'The Water Rush', sub: 'WATER BAILER' },
    g1: { code: 'II.1', title: 'The Strange Liquid', sub: 'WATER KIT' }, g2: { code: 'II.2', title: 'Four Kinds of Brick', sub: 'BUILDING BLOCKS' },
    g3: { code: 'II.3', title: 'The Catalyst Bench', sub: 'ENZYMES' }, g4: { code: 'II.4', title: 'Doors and Gates', sub: 'MEMBRANE DOORS' },
    h1: { code: 'III.1', title: 'Slow Fire', sub: 'CALORIMETER' }, h2: { code: 'III.2', title: 'The Energy Coin', sub: 'ATP BUDGET' },
    h3: { code: 'III.3', title: 'The Proton Dam', sub: 'CHEMIOSMOSIS' }, h4: { code: 'III.4', title: 'Running on Empty', sub: 'FERMENTATION' },
    i1: { code: 'IV.1', title: 'Where Does the Tree Come From?', sub: 'CARBON FIXATION' }, i2: { code: 'IV.2', title: 'Splitting Water', sub: 'LIGHT REACTIONS' },
    i3: { code: 'IV.3', title: 'Building Sugar', sub: 'STARCH & CALVIN' }, i4: { code: 'IV.4', title: 'Plumbing Without a Pump', sub: 'TRANSPIRATION' },
    j1: { code: 'V.1', title: 'What Carries the Recipe?', sub: 'DNA CARRIER' }, j2: { code: 'V.2', title: 'Photo 51 and the Copy', sub: 'DOUBLE HELIX' },
    j3: { code: 'V.3', title: 'Reading the Recipe', sub: 'CODON DECODER' }, j4: { code: 'V.4', title: 'Switches and Typos', sub: 'GENE SWITCHES' },
    k1: { code: 'VI.1', title: 'One Becomes Two', sub: 'MITOSIS' }, k2: { code: 'VI.2', title: 'Checkpoints', sub: 'CYCLINS & CANCER' },
    k3: { code: 'VI.3', title: 'Shuffle the Deck', sub: 'MEIOSIS' },
    l1: { code: 'VII.1', title: 'Pea Counts', sub: 'MENDEL & PUNNETT' }, l2: { code: 'VII.2', title: 'Genes Ride Chromosomes', sub: 'LINKAGE & SEX' },
    l3: { code: 'VII.3', title: 'Family Trees', sub: 'PEDIGREES' }, l4: { code: 'VII.4', title: 'Beyond Simple Dominance', sub: 'NON-MENDELIAN' },
    m1: { code: 'VIII.1', title: 'The Energy-per-Gene Wall', sub: 'SCALE & ENERGY' }, m2: { code: 'VIII.2', title: 'Swallowed, Not Digested', sub: 'ENDOSYMBIOSIS' },
    m3: { code: 'VIII.3', title: 'Tour Inside the Cell', sub: 'ORGANELLES' },
    n1: { code: 'IX.1', title: 'The Grinder’s Ledger', sub: 'SELECTION & DRIFT' }, n2: { code: 'IX.2', title: 'Splitting Lineages', sub: 'SPECIATION & CLADES' },
    n3: { code: 'IX.3', title: 'Three Domains and the Small', sub: 'DOMAINS & BIOGENESIS' }, n4: { code: 'IX.4', title: 'Fungi, Plants, Animals', sub: 'NUTRITION & BODY PLANS' },
    o1: { code: 'X.1', title: 'The Square-Cube Wall', sub: 'SA:V & DIFFUSION' }, o2: { code: 'X.2', title: 'Gills and Lungs', sub: 'COUNTERCURRENT & ALVEOLI' },
    o3: { code: 'X.3', title: 'The Pump and the Pipes', sub: 'CIRCULATION & VALVES' }, o4: { code: 'X.4', title: 'Breaking Food Down', sub: 'ENZYMES & VILLI' } };
  var TIERS = ['tide', 'reef', 'savanna', 'vent'];
  function blank() {
    var s = { v: 1, les: {}, ride: {}, viable: 0, ride2: {}, viable2: 0, ride3: {}, viable3: 0, ride4: {}, viable4: 0, ride5: {}, viable5: 0, ride6: {}, viable6: 0, ride7: {}, viable7: 0, ride8: {}, viable8: 0, ride9: {}, viable9: 0, ride10: {}, viable10: 0, ride11: {}, viable11: 0, ride12: {}, viable12: 0, ride13: {}, viable13: 0, ride14: {}, viable14: 0, deckSeen: {}, t: 0 };
    ALL.forEach(function (id) { s.les[id] = { story: 0, read: 0, toy: { m: {}, runs: 0, miss: 0, stars: 0 }, field: { stars: 0, runs: 0 }, done: 0, filed: {} }; });
    TIERS.forEach(function (t) { s.ride[t] = { runs: 0, best: 0, cleared: 0, perfect: 0 }; s.ride2[t] = { runs: 0, best: 0, cleared: 0, perfect: 0 }; s.ride3[t] = { runs: 0, best: 0, cleared: 0, perfect: 0 }; s.ride4[t] = { runs: 0, best: 0, cleared: 0, perfect: 0 }; s.ride5[t] = { runs: 0, best: 0, cleared: 0, perfect: 0 }; s.ride6[t] = { runs: 0, best: 0, cleared: 0, perfect: 0 }; s.ride7[t] = { runs: 0, best: 0, cleared: 0, perfect: 0 }; s.ride8[t] = { runs: 0, best: 0, cleared: 0, perfect: 0 }; s.ride9[t] = { runs: 0, best: 0, cleared: 0, perfect: 0 }; s.ride10[t] = { runs: 0, best: 0, cleared: 0, perfect: 0 }; s.ride11[t] = { runs: 0, best: 0, cleared: 0, perfect: 0 }; s.ride12[t] = { runs: 0, best: 0, cleared: 0, perfect: 0 }; s.ride13[t] = { runs: 0, best: 0, cleared: 0, perfect: 0 }; s.ride14[t] = { runs: 0, best: 0, cleared: 0, perfect: 0 }; });
    return s;
  }
  function fix(s) {
    var b = blank();
    if (!s || typeof s !== 'object') return b;
    s.v = 1; s.les = s.les || {}; s.ride = s.ride || {}; s.ride2 = s.ride2 || {}; s.ride3 = s.ride3 || {}; s.ride4 = s.ride4 || {}; s.ride5 = s.ride5 || {}; s.ride6 = s.ride6 || {}; s.ride7 = s.ride7 || {}; s.ride8 = s.ride8 || {}; s.ride9 = s.ride9 || {}; s.ride10 = s.ride10 || {}; s.ride11 = s.ride11 || {}; s.ride12 = s.ride12 || {}; s.ride13 = s.ride13 || {}; s.ride14 = s.ride14 || {}; s.deckSeen = s.deckSeen || {};
    ALL.forEach(function (id) {
      var l = s.les[id] = s.les[id] || b.les[id];
      l.toy = l.toy || b.les[id].toy; l.toy.m = l.toy.m || {}; l.field = l.field || b.les[id].field; l.filed = l.filed || {};
      ['story', 'read', 'done'].forEach(function (k) { l[k] = +l[k] || 0; });
    });
    TIERS.forEach(function (t) { s.ride[t] = s.ride[t] || b.ride[t]; s.ride2[t] = s.ride2[t] || b.ride2[t]; s.ride3[t] = s.ride3[t] || b.ride3[t]; s.ride4[t] = s.ride4[t] || b.ride4[t]; s.ride5[t] = s.ride5[t] || b.ride5[t]; s.ride6[t] = s.ride6[t] || b.ride6[t]; s.ride7[t] = s.ride7[t] || b.ride7[t]; s.ride8[t] = s.ride8[t] || b.ride8[t]; s.ride9[t] = s.ride9[t] || b.ride9[t]; s.ride10[t] = s.ride10[t] || b.ride10[t]; s.ride11[t] = s.ride11[t] || b.ride11[t]; s.ride12[t] = s.ride12[t] || b.ride12[t]; s.ride13[t] = s.ride13[t] || b.ride13[t]; s.ride14[t] = s.ride14[t] || b.ride14[t]; });
    s.viable = +s.viable || 0; s.viable2 = +s.viable2 || 0; s.viable3 = +s.viable3 || 0; s.viable4 = +s.viable4 || 0; s.viable5 = +s.viable5 || 0;
    return s;
  }
  function readJSON(store, k) { try { var raw = store.getItem(k); return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }
  function writeJSON(store, k, v) { try { store.setItem(k, JSON.stringify(v)); } catch (e) { } }
  var readOnly = false;
  try { readOnly = !!sessionStorage.getItem('kia.mode'); } catch (e) { }
  var state = fix(readOnly ? (readJSON(sessionStorage, SHADOW) || readJSON(localStorage, KEY)) : readJSON(localStorage, KEY));
  function emit() { try { window.dispatchEvent(new CustomEvent('kia:change')); } catch (e) { } }
  function save() {
    state.t = Date.now();
    if (readOnly) writeJSON(sessionStorage, SHADOW, state); else writeJSON(localStorage, KEY, state);
    emit();
  }
  function mode() { try { return sessionStorage.getItem('kia.mode') || ''; } catch (e) { return ''; } }
  var KIA = {
    REQ: REQ, REQ2: REQ2, REQ3: REQ3, REQ4: REQ4, REQ5: REQ5, REQ6: REQ6, REQ7: REQ7, REQ8: REQ8, REQ9: REQ9, REQ10: REQ10, REQ11: REQ11, REQ12: REQ12, ALL: ALL, LESSONS: LESSONS, TIERS: TIERS, KEY: KEY,
    get state() { return state; },
    blank: blank, fix: fix, save: save,
    get readOnly() { return readOnly; },
    setReadOnly: function (on) {
      readOnly = !!on;
      if (on) { writeJSON(sessionStorage, SHADOW, state); } else { try { sessionStorage.removeItem(SHADOW); } catch (e) { } state = fix(readJSON(localStorage, KEY)); }
      emit();
    },
    mode: mode,
    preview: function () { return !!mode(); },
    les: function (id) { return state.les[id]; },
    lessonDone: function (id) { return !!(state.les[id] && state.les[id].done); },
    lessonOpen: function (id) {
      if (mode()) return true;
      var i = REQ.indexOf(id); if (i >= 0) return i <= 0 || KIA.lessonDone(REQ[i - 1]);
      var j = REQ2.indexOf(id); if (j >= 0) return j === 0 ? KIA.chapterDone() : KIA.lessonDone(REQ2[j - 1]);
      var k = REQ3.indexOf(id); if (k >= 0) return k === 0 ? KIA.chapter2Done() : KIA.lessonDone(REQ3[k - 1]);
      var m = REQ4.indexOf(id); if (m >= 0) return m === 0 ? KIA.chapter3Done() : KIA.lessonDone(REQ4[m - 1]);
      var n = REQ5.indexOf(id); if (n >= 0) return n === 0 ? KIA.chapter4Done() : KIA.lessonDone(REQ5[n - 1]);
      var p = REQ6.indexOf(id); if (p >= 0) return p === 0 ? KIA.chapter5Done() : KIA.lessonDone(REQ6[p - 1]);
      var q = REQ7.indexOf(id); if (q >= 0) return q === 0 ? KIA.chapter6Done() : KIA.lessonDone(REQ7[q - 1]);
      var r8 = REQ8.indexOf(id); if (r8 >= 0) return r8 === 0 ? KIA.chapter7Done() : KIA.lessonDone(REQ8[r8 - 1]);
      var r9 = REQ9.indexOf(id); if (r9 >= 0) return r9 === 0 ? KIA.chapter8Done() : KIA.lessonDone(REQ9[r9 - 1]);
      var r10 = REQ10.indexOf(id); if (r10 >= 0) return r10 === 0 ? KIA.chapter9Done() : KIA.lessonDone(REQ10[r10 - 1]);
      var r11 = REQ11.indexOf(id); if (r11 >= 0) return r11 === 0 ? KIA.chapter10Done() : KIA.lessonDone(REQ11[r11 - 1]);
      var r12 = REQ12.indexOf(id); if (r12 >= 0) return r12 === 0 ? KIA.chapter11Done() : KIA.lessonDone(REQ12[r12 - 1]);
      var r13 = REQ13.indexOf(id); if (r13 >= 0) return r13 === 0 ? KIA.chapter12Done() : KIA.lessonDone(REQ13[r13 - 1]);
      var r14 = REQ14.indexOf(id); if (r14 < 0) return false;
      return r14 === 0 ? KIA.chapter13Done() : KIA.lessonDone(REQ14[r14 - 1]);
    },
    chapterDone: function () { return REQ.every(function (id) { return state.les[id].done; }); },
    chapter2Open: function () { return !!mode() || KIA.chapterDone(); },
    chapter2Done: function () { return REQ2.every(function (id) { return state.les[id].done; }); },
    chapter3Open: function () { return !!mode() || KIA.chapter2Done(); },
    chapter3Done: function () { return REQ3.every(function (id) { return state.les[id].done; }); },
    chapter4Open: function () { return !!mode() || KIA.chapter3Done(); },
    chapter4Done: function () { return REQ4.every(function (id) { return state.les[id].done; }); },
    chapter5Open: function () { return !!mode() || KIA.chapter4Done(); },
    chapter5Done: function () { return REQ5.every(function (id) { return state.les[id].done; }); },
    chapter6Open: function () { return !!mode() || KIA.chapter5Done(); },
    chapter6Done: function () { return REQ6.every(function (id) { return state.les[id].done; }); },
    chapter7Open: function () { return !!mode() || KIA.chapter6Done(); },
    chapter7Done: function () { return REQ7.every(function (id) { return state.les[id].done; }); },
    chapter8Open: function () { return !!mode() || KIA.chapter7Done(); },
    chapter8Done: function () { return REQ8.every(function (id) { return state.les[id].done; }); },
    chapter9Open: function () { return !!mode() || KIA.chapter8Done(); },
    chapter9Done: function () { return REQ9.every(function (id) { return state.les[id].done; }); },
    chapter10Open: function () { return !!mode() || KIA.chapter9Done(); },
    chapter10Done: function () { return REQ10.every(function (id) { return state.les[id].done; }); },
    chapter11Open: function () { return preview || KIA.chapter10Done(); },
    chapter11Done: function () { return REQ11.every(function (id) { return state.les[id].done; }); },
    chapter12Open: function () { return preview || KIA.chapter11Done(); },
    chapter12Done: function () { return REQ12.every(function (id) { return state.les[id].done; }); },
    chapter13Open: function () { return preview || KIA.chapter12Done(); },
    chapter13Done: function () { return REQ13.every(function (id) { return state.les[id].done; }); },
    chapter14Open: function () { return preview || KIA.chapter13Done(); },
    chapter14Done: function () { return REQ14.every(function (id) { return state.les[id].done; }); },
    unlockedCards: function (id) { return !!mode() || KIA.lessonDone(id); },
    markDone: function (id) { var l = state.les[id]; if (!l.done) { l.done = 1; save(); return true; } return false; },
    storyAt: function (id, i, n) { var l = state.les[id]; if (i > l.story) l.story = i; if (i >= n - 1) l.read = 1; save(); },
    toyMission: function (id, m, ok) { var t = state.les[id].toy; if (ok) { if (!t.m[m]) t.m[m] = 1; } else { t.miss = (t.miss || 0) + 1; } save(); },
    toyRun: function (id) { state.les[id].toy.runs++; save(); return state.les[id].toy.runs; },
    toyStars: function (id, n) { var t = state.les[id].toy; if (n > t.stars) t.stars = n; save(); },
    fieldStars: function (id, n) { var f = state.les[id].field; f.runs++; if (n > f.stars) f.stars = n; save(); },
    file: function (id, card) { state.les[id].filed[card] = 1; save(); },
    stars: function () { var n = 0; ALL.forEach(function (id) { n += state.les[id].toy.stars + state.les[id].field.stars; }); return n; },
    ride: function (t) { return state.ride[t]; },
    rideOf: function (ch) { return ch === 14 ? state.ride14 : ch === 13 ? state.ride13 : ch === 12 ? state.ride12 : ch === 11 ? state.ride11 : ch === 10 ? state.ride10 : ch === 9 ? state.ride9 : ch === 8 ? state.ride8 : ch === 7 ? state.ride7 : ch === 6 ? state.ride6 : ch === 5 ? state.ride5 : ch === 4 ? state.ride4 : ch === 3 ? state.ride3 : ch === 2 ? state.ride2 : state.ride; },
    viableOf: function (ch) { return ch === 14 ? !!state.viable14 : ch === 13 ? !!state.viable13 : ch === 12 ? !!state.viable12 : ch === 11 ? !!state.viable11 : ch === 10 ? !!state.viable10 : ch === 9 ? !!state.viable9 : ch === 8 ? !!state.viable8 : ch === 7 ? !!state.viable7 : ch === 6 ? !!state.viable6 : ch === 5 ? !!state.viable5 : ch === 4 ? !!state.viable4 : ch === 3 ? !!state.viable3 : ch === 2 ? !!state.viable2 : !!state.viable; },
    rideResult: function (t, score, cleared, perfect, ch) {
      if (ch === 14) {
        var r14 = state.ride14[t]; r14.runs++; if (score > r14.best) r14.best = score; if (cleared) r14.cleared = 1; if (perfect) r14.perfect = 1;
        if (t === 'savanna' && cleared) state.viable14 = 1;
        save(); return;
      }
      if (ch === 13) {
        var r13 = state.ride13[t]; r13.runs++; if (score > r13.best) r13.best = score; if (cleared) r13.cleared = 1; if (perfect) r13.perfect = 1;
        if (t === 'savanna' && cleared) state.viable13 = 1;
        save(); return;
      }
      if (ch === 12) {
        var r12 = state.ride12[t]; r12.runs++; if (score > r12.best) r12.best = score; if (cleared) r12.cleared = 1; if (perfect) r12.perfect = 1;
        if (t === 'savanna' && cleared) state.viable12 = 1;
        save(); return;
      }
      if (ch === 11) {
        var r11 = state.ride11[t]; r11.runs++; if (score > r11.best) r11.best = score; if (cleared) r11.cleared = 1; if (perfect) r11.perfect = 1;
        if (t === 'savanna' && cleared) state.viable11 = 1;
        save(); return;
      }
      if (ch === 10) {
        var r10 = state.ride10[t]; r10.runs++; if (score > r10.best) r10.best = score; if (cleared) r10.cleared = 1; if (perfect) r10.perfect = 1;
        if (t === 'savanna' && cleared) state.viable10 = 1;
        save(); return;
      }
      if (ch === 9) {
        var r9 = state.ride9[t]; r9.runs++; if (score > r9.best) r9.best = score; if (cleared) r9.cleared = 1; if (perfect) r9.perfect = 1;
        if (t === 'savanna' && cleared) state.viable9 = 1;
        save(); return;
      }
      if (ch === 8) {
        var r8 = state.ride8[t]; r8.runs++; if (score > r8.best) r8.best = score; if (cleared) r8.cleared = 1; if (perfect) r8.perfect = 1;
        if (t === 'savanna' && cleared) state.viable8 = 1;
        save(); return;
      }
      if (ch === 7) {
        var r7 = state.ride7[t]; r7.runs++; if (score > r7.best) r7.best = score; if (cleared) r7.cleared = 1; if (perfect) r7.perfect = 1;
        if (t === 'savanna' && cleared) state.viable7 = 1;
        save(); return;
      }
      if (ch === 6) {
        var r6 = state.ride6[t]; r6.runs++; if (score > r6.best) r6.best = score; if (cleared) r6.cleared = 1; if (perfect) r6.perfect = 1;
        if (t === 'savanna' && cleared) state.viable6 = 1;
        save(); return;
      }
      if (ch === 5) {
        var r5 = state.ride5[t]; r5.runs++; if (score > r5.best) r5.best = score; if (cleared) r5.cleared = 1; if (perfect) r5.perfect = 1;
        if (t === 'savanna' && cleared) state.viable5 = 1;
        save(); return;
      }
      if (ch === 4) {
        var r4 = state.ride4[t]; r4.runs++; if (score > r4.best) r4.best = score; if (cleared) r4.cleared = 1; if (perfect) r4.perfect = 1;
        if (t === 'savanna' && cleared) state.viable4 = 1;
        save(); return;
      }
      if (ch === 3) {
        var r3 = state.ride3[t]; r3.runs++; if (score > r3.best) r3.best = score; if (cleared) r3.cleared = 1; if (perfect) r3.perfect = 1;
        if (t === 'savanna' && cleared) state.viable3 = 1;
        save(); return;
      }
      if (ch === 2) {
        var r2 = state.ride2[t]; r2.runs++; if (score > r2.best) r2.best = score; if (cleared) r2.cleared = 1; if (perfect) r2.perfect = 1;
        if (t === 'savanna' && cleared) state.viable2 = 1;
        save(); return;
      }
      var r = state.ride[t]; r.runs++; if (score > r.best) r.best = score; if (cleared) r.cleared = 1; if (perfect) r.perfect = 1;
      if (t === 'savanna' && cleared) state.viable = 1;
      save();
    },
    tierOpen: function (t, ch) {
      if (mode()) return true;
      if (ch === 10) {
        if (t === 'tide') return KIA.chapter10Done();
        if (t === 'reef') return !!state.ride10.tide.cleared;
        if (t === 'savanna') return !!state.ride10.reef.cleared;
        if (t === 'vent') return !!state.ride10.savanna.cleared;
        return false;
      }
      if (ch === 9) {
        if (t === 'tide') return KIA.chapter9Done();
        if (t === 'reef') return !!state.ride9.tide.cleared;
        if (t === 'savanna') return !!state.ride9.reef.cleared;
        if (t === 'vent') return !!state.ride9.savanna.cleared;
        return false;
      }
      if (ch === 8) {
        if (t === 'tide') return KIA.chapter8Done();
        if (t === 'reef') return !!state.ride8.tide.cleared;
        if (t === 'savanna') return !!state.ride8.reef.cleared;
        if (t === 'vent') return !!state.ride8.savanna.cleared;
        return false;
      }
      if (ch === 5) {
        if (t === 'tide') return KIA.chapter5Done();
        if (t === 'reef') return !!state.ride5.tide.cleared;
        if (t === 'savanna') return !!state.ride5.reef.cleared;
        if (t === 'vent') return !!state.ride5.savanna.cleared;
        return false;
      }
      if (ch === 4) {
        if (t === 'tide') return KIA.chapter4Done();
        if (t === 'reef') return !!state.ride4.tide.cleared;
        if (t === 'savanna') return !!state.ride4.reef.cleared;
        if (t === 'vent') return !!state.ride4.savanna.cleared;
        return false;
      }
      if (ch === 3) {
        if (t === 'tide') return KIA.chapter3Done();
        if (t === 'reef') return !!state.ride3.tide.cleared;
        if (t === 'savanna') return !!state.ride3.reef.cleared;
        if (t === 'vent') return !!state.ride3.savanna.cleared;
        return false;
      }
      if (ch === 2) {
        if (t === 'tide') return KIA.chapter2Done();
        if (t === 'reef') return !!state.ride2.tide.cleared;
        if (t === 'savanna') return !!state.ride2.reef.cleared;
        if (t === 'vent') return !!state.ride2.savanna.cleared;
        return false;
      }
      if (t === 'tide') return KIA.chapterDone();
      if (t === 'reef') return !!state.ride.tide.cleared;
      if (t === 'savanna') return !!state.ride.reef.cleared;
      if (t === 'vent') return !!state.ride.savanna.cleared;
      return false;
    },
    replace: function (s) { state = fix(s); save(); },
    reset: function () { state = blank(); save(); },
    ui: function (k, v) { var u = readJSON(localStorage, UI) || {}; if (arguments.length < 2) return u[k]; u[k] = v; writeJSON(localStorage, UI, u); return v; },
    scmode: function (v) { try { if (v) { localStorage.setItem(SC, v); return v; } return localStorage.getItem(SC) || 'lite'; } catch (e) { return 'lite'; } },
    root: function () { var r = document.documentElement.getAttribute('data-root'); return r == null ? '' : r; }
  };
  window.KIA = KIA;
})();
