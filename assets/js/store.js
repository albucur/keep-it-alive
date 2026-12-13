/* Keep It Alive · store.js · progress model (localStorage kia.v1, kia.ui.v1, kia.scmode) */
(function () {
  'use strict';
  var KEY = 'kia.v1', UI = 'kia.ui.v1', SC = 'kia.scmode', SHADOW = 'kia.shadow.v1';
  var REQ = ['f1', 'f2', 'f3'];
  var LESSONS = { f1: { code: 'I.1', title: 'Oil and Water', sub: 'LIPID WALL' }, f2: { code: 'I.2', title: 'Bigger Is Not Better', sub: 'SIZE GOVERNOR' }, f3: { code: 'I.3', title: 'The Water Rush', sub: 'WATER BAILER' } };
  var TIERS = ['tide', 'reef', 'savanna', 'vent'];
  function blank() {
    var s = { v: 1, les: {}, ride: {}, viable: 0, deckSeen: {}, t: 0 };
    REQ.forEach(function (id) { s.les[id] = { story: 0, read: 0, toy: { m: {}, runs: 0, miss: 0, stars: 0 }, field: { stars: 0, runs: 0 }, done: 0, filed: {} }; });
    TIERS.forEach(function (t) { s.ride[t] = { runs: 0, best: 0, cleared: 0, perfect: 0 }; });
    return s;
  }
  function fix(s) {
    var b = blank();
    if (!s || typeof s !== 'object') return b;
    s.v = 1; s.les = s.les || {}; s.ride = s.ride || {}; s.deckSeen = s.deckSeen || {};
    REQ.forEach(function (id) {
      var l = s.les[id] = s.les[id] || b.les[id];
      l.toy = l.toy || b.les[id].toy; l.toy.m = l.toy.m || {}; l.field = l.field || b.les[id].field; l.filed = l.filed || {};
      ['story', 'read', 'done'].forEach(function (k) { l[k] = +l[k] || 0; });
    });
    TIERS.forEach(function (t) { s.ride[t] = s.ride[t] || b.ride[t]; });
    s.viable = +s.viable || 0;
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
    REQ: REQ, LESSONS: LESSONS, TIERS: TIERS, KEY: KEY,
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
      var i = REQ.indexOf(id); return i <= 0 || KIA.lessonDone(REQ[i - 1]);
    },
    chapterDone: function () { return REQ.every(function (id) { return state.les[id].done; }); },
    unlockedCards: function (id) { return !!mode() || KIA.lessonDone(id); },
    markDone: function (id) { var l = state.les[id]; if (!l.done) { l.done = 1; save(); return true; } return false; },
    storyAt: function (id, i, n) { var l = state.les[id]; if (i > l.story) l.story = i; if (i >= n - 1) l.read = 1; save(); },
    toyMission: function (id, m, ok) { var t = state.les[id].toy; if (ok) { if (!t.m[m]) t.m[m] = 1; } else { t.miss = (t.miss || 0) + 1; } save(); },
    toyRun: function (id) { state.les[id].toy.runs++; save(); return state.les[id].toy.runs; },
    toyStars: function (id, n) { var t = state.les[id].toy; if (n > t.stars) t.stars = n; save(); },
    fieldStars: function (id, n) { var f = state.les[id].field; f.runs++; if (n > f.stars) f.stars = n; save(); },
    file: function (id, card) { state.les[id].filed[card] = 1; save(); },
    stars: function () { var n = 0; REQ.forEach(function (id) { n += state.les[id].toy.stars + state.les[id].field.stars; }); return n; },
    ride: function (t) { return state.ride[t]; },
    rideResult: function (t, score, cleared, perfect) {
      var r = state.ride[t]; r.runs++; if (score > r.best) r.best = score; if (cleared) r.cleared = 1; if (perfect) r.perfect = 1;
      if (t === 'savanna' && cleared) state.viable = 1;
      save();
    },
    tierOpen: function (t) {
      if (mode()) return true;
      if (t === 'tide') return KIA.chapterDone();
      if (t === 'reef') return !!state.ride.tide.cleared;
      if (t === 'savanna') return !!state.ride.reef.cleared;
      if (t === 'vent') return !!state.ride.savanna.perfect;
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
