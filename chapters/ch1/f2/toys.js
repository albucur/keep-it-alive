/* Keep It Alive · I.2 · BUBBLE BUILDER · SIZE LIMIT (window.KIA_TOY_I2). Supply = J·A (through skin), demand = q·V (by insides). */
(function () {
  'use strict';
  var C = KIACH.cfg, K = KIA, Dr = KIA_DRAW, el = KIACH.el, PI = Math.PI;
  var E = { J: 40, q: 30, shape: 'sphere', r: 2, a: 2, L: 50, f: 1, n: 1, broken: false, red: 0, mission: 'M1', vol: null, rLock: null, misses: {}, swell: 0 };
  function A() { if (E.shape === 'thread') return 2 * PI * E.a * E.L; var base = 4 * PI * E.r * E.r * (E.shape === 'fold' ? E.f : 1); return base; }
  function V() { return E.shape === 'thread' ? PI * E.a * E.a * E.L : 4 / 3 * PI * Math.pow(E.r, 3); }
  function dr() { return E.n > 1 ? E.r / Math.cbrt(E.n) : E.r; }
  var BARRIER = 0.25; /* thickened membrane: diffusion barrier cuts the food flux to a quarter */
  function supplyOne() { var k = E.broken ? BARRIER : 1; if (E.n > 1) { var r = dr(); return k * E.J * 4 * PI * r * r; } return k * E.J * A(); }
  function demandOne() { if (E.n > 1) { var r = dr(); return E.q * 4 / 3 * PI * r * r * r; } return E.q * V(); }
  function fed() { return supplyOne() >= demandOne() * (1 - 1e-9); }
  function rmax() { return 3 * E.J / E.q; }
  function rmaxShown() { return (E.broken ? BARRIER : 1) * 3 * E.J / E.q; }
  var API = {
    seed: function () { return 1; },
    setParams: function (o) { if (o.J != null) E.J = +o.J; if (o.q != null) E.q = +o.q; sync(); return { J: E.J, q: E.q, rmax: rmax(), amax: 2 * E.J / E.q }; },
    setShape: function (kind, o) { E.shape = kind; o = o || {}; ['r', 'a', 'L', 'f'].forEach(function (k) { if (o[k] != null) E[k] = +o[k]; }); E.n = 1; constrain(); sync(); return API.state(); },
    supply: function () { return supplyOne() * E.n; }, demand: function () { return demandOne() * E.n; }, fed: fed,
    divide: function (n) { E.n = Math.max(1, n | 0); sync(); return { n: E.n, r: dr(), fed: fed() }; },
    breakRule: function (on) { E.broken = !!on; E.swell = 0; if (ui.sw) ui.sw.checked = E.broken; sync(); return E.broken; },
    state: function () { return { J: E.J, q: E.q, shape: E.shape, r: E.r, a: E.a, L: E.L, f: E.f, n: E.n, A: A(), V: V(), supply: API.supply(), demand: API.demand(), fed: fed(), rmax: rmax(), redFlashes: E.red, broken: E.broken, stars: K.les(C.id).toy.stars }; }
  };
  function constrain() {
    if (E.mission === 'M2' && E.vol) { if (E.shape === 'thread') E.L = E.vol / (PI * E.a * E.a); else E.r = Math.cbrt(3 * E.vol / (4 * PI)); }
    if (E.mission === 'M3') { E.shape = 'sphere'; E.r = 6; }
    if (E.mission === 'M4') { E.f = Math.min(E.f, 2); E.L = Math.min(E.L, 250); }
  }
  var ui = {}, refs = KIACH.toyShell({ fx: 'pow', onMission: function (id) { setMission(id); }, onBreak: function (on) { API.breakRule(on); if (on) refs.console('THICKENED MEMBRANE: food crosses too slowly. Supply falls behind demand; the largest fed radius drops to 3J/4q = ' + rmaxShown().toFixed(2) + ' µm.', 'bad'); else refs.console('Membrane healthy again. Food crosses at the normal rate.', 'good'); } });
  ui.sw = refs.breakInput;
  var cv = KIACH.canvas(refs.stage, 640, 440, 'THE TANK: the Organism grows; its rim glows where food enters and its core goes red when supply falls short');
  var c = refs.controls;
  c.innerHTML = '<div class="ctrl-row readout" data-jq></div>' +
    '<div class="ctrl-row" data-shapes><label>SHAPE</label><div class="seg"><button type="button" data-s="sphere">SPHERE</button><button type="button" data-s="thread">THREAD</button><button type="button" data-s="fold">FOLDED</button></div></div>' +
    '<div class="ctrl-row" data-rrow><label for="i2-r">RADIUS r</label><input id="i2-r" type="range" min="0.5" max="12" step="0.01"><output data-o="r"></output></div>' +
    '<div class="ctrl-row" data-frow><label for="i2-f">FOLD f</label><input id="i2-f" type="range" min="1" max="3" step="0.01"><output data-o="f"></output></div>' +
    '<div class="ctrl-row" data-arow><label for="i2-a">THREAD a</label><input id="i2-a" type="range" min="0.5" max="5" step="0.01"><output data-o="a"></output></div>' +
    '<div class="ctrl-row" data-lrow><label for="i2-l">LENGTH L</label><input id="i2-l" type="range" min="5" max="300" step="0.5"><output data-o="L"></output></div>' +
    '<div class="ctrl-row" data-nrow><label>DIVIDE n</label><span class="stepper"><button type="button" class="btn ghost small" data-n="-1" aria-label="Fewer daughters">−</button><output data-o="n">1</output><button type="button" class="btn ghost small" data-n="1" aria-label="More daughters">+</button></span><button type="button" class="btn amber" data-divide>DIVIDE</button></div>' +
    '<div class="ctrl-row readout" data-sd></div><div class="meter" data-meter><i></i><span class="mark" style="left:50%"></span></div>' +
    '<div class="ctrl-row" style="margin-top:.5rem"><button type="button" class="btn teal" data-lock>LOCK IN</button></div>';
  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  ui.r = $('#i2-r'); ui.f = $('#i2-f'); ui.a = $('#i2-a'); ui.L = $('#i2-l'); ui.nOut = $('[data-o="n"]');
  var pendingN = 1;
  c.querySelectorAll('[data-s]').forEach(function (b) { b.onclick = function () { E.shape = b.getAttribute('data-s'); E.n = 1; constrain(); sync(); }; });
  ui.r.oninput = function () { E.r = +ui.r.value; E.n = 1; constrain(); sync(); };
  ui.f.oninput = function () { E.f = +ui.f.value; constrain(); sync(); };
  ui.a.oninput = function () { E.a = +ui.a.value; constrain(); sync(); };
  ui.L.oninput = function () { E.L = +ui.L.value; constrain(); sync(); };
  c.querySelectorAll('[data-n]').forEach(function (b) { b.onclick = function () { pendingN = Math.max(1, Math.min(12, pendingN + (+b.getAttribute('data-n')))); ui.nOut.textContent = pendingN; }; });
  $('[data-divide]').onclick = function () { API.divide(pendingN); lockIn(); };
  $('[data-lock]').onclick = function () { lockIn(); };
  function setMission(id) {
    E.mission = id; E.red = 0; E.n = 1; pendingN = 1; ui.nOut.textContent = 1; E.J = 40; E.q = 30; E.vol = null; E.f = 1;
    if (id === 'M1') { E.shape = 'sphere'; E.r = 2; }
    if (id === 'M2') { E.vol = 1000; E.shape = 'sphere'; E.a = 2; }
    if (id === 'M3') { E.shape = 'sphere'; E.r = 6; }
    if (id === 'M4') { E.shape = 'sphere'; E.r = 3; E.a = 2; E.L = 100; }
    E.misses[id] = 0; constrain(); layout(); sync();
  }
  function layout() {
    var m = E.mission;
    $('[data-shapes]').hidden = m === 'M1' || m === 'M3';
    $('[data-rrow]').hidden = !(E.shape !== 'thread' && (m === 'M1' || m === 'M4'));
    $('[data-frow]').hidden = !(E.shape === 'fold' && (m === 'M2' || m === 'M4'));
    $('[data-arow]').hidden = !(E.shape === 'thread');
    $('[data-lrow]').hidden = !(E.shape === 'thread' && m === 'M4');
    $('[data-nrow]').hidden = m !== 'M3';
    var lk = document.querySelector('#toy-root [data-lock]'); if (lk) lk.hidden = m === 'M3';
    ui.f.max = m === 'M4' ? 2 : 3; ui.L.max = m === 'M4' ? 250 : 300;
  }
  function sync() {
    if (!ui.r) return; layout();
    ui.r.value = E.r; ui.f.value = E.f; ui.a.value = E.a; ui.L.value = Math.min(300, E.L);
    c.querySelectorAll('[data-s]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-s') === E.shape ? 'true' : 'false'); });
    $('[data-o="r"]').textContent = E.r.toFixed(2) + ' µm'; $('[data-o="f"]').textContent = E.f.toFixed(2) + '×'; $('[data-o="a"]').textContent = E.a.toFixed(2) + ' µm'; $('[data-o="L"]').textContent = E.L.toFixed(1) + ' µm';
    $('[data-jq]').innerHTML = 'J = ' + E.J + ' zmol µm⁻² s⁻¹ · q = ' + E.q + ' zmol µm⁻³ s⁻¹' + (E.vol ? ' · V locked at ' + E.vol + ' µm³' : '') + (E.mission === 'M4' ? ' · caps: f ≤ 2.0, L ≤ 250 µm' : '');
    var s = API.supply(), d = API.demand();
    $('[data-sd]').innerHTML = 'supply ' + Math.round(s).toLocaleString('en-US') + ' · demand ' + Math.round(d).toLocaleString('en-US') + ' zmol/s · V = ' + V().toFixed(1) + ' µm³' + (E.n > 1 ? ' · ' + E.n + ' daughters of r = ' + dr().toFixed(2) + ' µm' : '');
    var ratio = s / (s + d); $('[data-meter]').classList.toggle('bad', !fed()); $('[data-meter] i').style.width = (ratio * 100).toFixed(1) + '%';
    draw();
  }
  var flash = 0;
  function miss(msg) {
    E.red++; E.misses[E.mission] = (E.misses[E.mission] || 0) + 1; K.toyMission(C.id, E.mission, false); flash = 1;
    if (E.red >= 3) { refs.console(msg + '  Third red flash: attempt over. Reset and try again.', 'bad'); setTimeout(function () { setMission(E.mission); }, 900); }
    else refs.console(msg + '  (red flash ' + E.red + '/3)', 'bad');
  }
  function lockIn() {
    if (E.broken) { refs.console('The thickened-membrane fault is on: lock-ins do not count until the membrane is healthy again.', 'warn'); return API.state(); }
    var m = E.mission, ok = false, st = API.state();
    if (!fed()) { miss('Core red: supply ' + Math.round(st.supply) + ' < demand ' + Math.round(st.demand) + '. The middle is starving.'); return API.state(); }
    if (m === 'M1') { ok = E.shape === 'sphere' && E.r >= 0.97 * rmax(); if (!ok) refs.console('Fed, but there is room to grow. Find the edge (within 3% of it).', 'warn'); }
    if (m === 'M2') { ok = (E.shape === 'thread' || E.shape === 'fold') && Math.abs(V() - 1000) < 0.5; }
    if (m === 'M3') { ok = E.n === 4; if (!ok) { refs.console('All ' + E.n + ' daughters are fed, but that is not the fewest that works. Spend fewer splits.', 'warn'); E.misses.M3++; } }
    if (m === 'M4') { ok = V() >= 4000 && E.f <= 2 && (E.shape !== 'thread' || E.L <= 250); if (!ok) refs.console('Fed. Total volume ' + V().toFixed(0) + ' µm³; the APEX build needs ≥ 4,000 µm³.', 'warn'); }
    if (ok) {
      var first = !E.misses[m]; var tm = K.les(C.id).toy; tm.first = tm.first || {}; if (first) tm.first[m] = 1; K.save();
      refs.console('✔ ' + m + ' PASSED. ' + ({ M1: 'r = ' + E.r.toFixed(2) + ' µm against r_max = 3J/q = ' + rmax().toFixed(2) + ' µm.', M2: 'Same cargo, more outside per inside.', M3: '(6/4)³ = 3.375 → 4 daughters of r = ' + dr().toFixed(2) + ' µm.', M4: 'Total fed volume ' + V().toFixed(0) + ' µm³.' })[m] + (first ? ' First lock-in.' : ''), 'good');
      refs.pass(m); award();
    }
    return API.state();
  }
  function award() {
    var tm = K.les(C.id).toy; if (!(tm.m.M1 && tm.m.M2 && tm.m.M3)) return 0;
    var f = tm.first || {}, s = 1; if (f.M1 && f.M2 && f.M3) s = 2; if (s === 2 && tm.m.M4) s = 3;
    return KIACH.win(s, refs, s === 3 ? 'Biggest fed body. Charm slots: two, both well spent.' : s === 2 ? 'Every mission on the first lock-in. Try M4 · APEX for ★★★.' : 'Fed and alive. First-try lock-ins earn ★★.');
  }
  var t = 0, raf = null;
  function draw() {
    var x = cv.ctx, W = cv.W, H = cv.H; t += 0.016; Dr.water(x, W, H, t);
    x.strokeStyle = 'rgba(251,248,241,.55)'; x.lineWidth = 6; x.strokeRect(14, 14, W - 28, H - 28);
    var st = API.state(), ok = st.fed, sc = 15, cx = 300, cy = 215;
    if (E.broken) { x.fillStyle = 'rgba(194,65,12,.85)'; x.fillRect(0, 0, W, 30); Dr.label(x, 'THICKENED MEMBRANE · supply falls behind demand', W / 2, 20, '#eaf4f4', 'center'); }
    if (E.n > 1) {
      var r = dr() * sc, cols = Math.ceil(Math.sqrt(E.n)), gap = r * 2.3;
      for (var i = 0; i < E.n; i++) { var px = cx - (cols - 1) * gap / 2 + (i % cols) * gap, py = cy - (Math.ceil(E.n / cols) - 1) * gap / 2 + Math.floor(i / cols) * gap; Dr.organism(x, px, py, r, { core: ok ? '#178f86' : '#b91c1c', t: t, n: 6 }); }
    } else if (E.shape === 'thread') {
      var s2 = Math.min(sc, 560 / Math.max(E.L, 1)), len = E.L * s2, rad = Math.max(3, E.a * Math.min(sc, s2 * 4));
      var g = x.createLinearGradient(0, cy - rad, 0, cy + rad); g.addColorStop(0, ok ? '#7ff0dd' : '#ff8a85'); g.addColorStop(0.5, ok ? '#178f86' : '#b91c1c'); g.addColorStop(1, '#0b5f58');
      x.fillStyle = g; x.strokeStyle = '#D97706'; x.lineWidth = 3; x.beginPath(); x.moveTo(cx - len / 2, cy - rad); x.lineTo(cx + len / 2, cy - rad); x.arc(cx + len / 2, cy, rad, -PI / 2, PI / 2); x.lineTo(cx - len / 2, cy + rad); x.arc(cx - len / 2, cy, rad, PI / 2, 3 * PI / 2); x.fill(); x.stroke();
      Dr.label(x, 'L = ' + E.L.toFixed(1) + ' µm' + (s2 < sc ? ' (scaled)' : ''), cx, cy + rad + 22, '#cfe9ea', 'center');
    } else {
      var R = Math.min(190, E.r * sc), core = ok ? '#178f86' : (flash > 0 ? '#ef4444' : '#991b1b');
      Dr.organism(x, cx, cy, R, { core: core, t: t, wall: E.shape !== 'fold' });
      if (E.broken) { x.save(); x.strokeStyle = 'rgba(217,119,6,.55)'; x.lineWidth = Math.max(8, R * 0.16); x.beginPath(); x.arc(cx, cy, R + Math.max(4, R * 0.08), 0, 2 * PI); x.stroke(); x.strokeStyle = 'rgba(251,248,241,.35)'; x.lineWidth = 2; x.setLineDash([3, 5]); x.beginPath(); x.arc(cx, cy, R + Math.max(8, R * 0.17), 0, 2 * PI); x.stroke(); x.restore(); }
      if (E.shape === 'fold') { var pleats = Math.round(10 + E.f * 10); x.strokeStyle = '#D97706'; x.lineWidth = 3; x.beginPath(); for (var k = 0; k <= 360; k++) { var an = k / 360 * 2 * PI, rr2 = R + Math.sin(an * pleats) * (E.f - 1) * 6; var px2 = cx + Math.cos(an) * rr2, py2 = cy + Math.sin(an) * rr2; k ? x.lineTo(px2, py2) : x.moveTo(px2, py2); } x.stroke(); }
      if (E.mission === 'M1' || E.mission === 'M4') { x.setLineDash([6, 6]); x.strokeStyle = 'rgba(251,191,36,.7)'; x.lineWidth = 2; x.beginPath(); x.arc(cx, cy, rmaxShown() * sc, 0, 2 * PI); x.stroke(); x.setLineDash([]); }
    }
    Dr.label(x, ok ? 'FED' : 'STARVING', 30, 40, ok ? '#6fdc9e' : '#ff8a85');
    Dr.label(x, 'SUPPLY', 30, 64); Dr.bar(x, 100, 54, 180, 10, st.supply / Math.max(st.supply, st.demand), '#6fdc9e');
    Dr.label(x, 'DEMAND', 30, 84); Dr.bar(x, 100, 74, 180, 10, st.demand / Math.max(st.supply, st.demand), '#E8735A');
    if (flash > 0) { x.fillStyle = 'rgba(239,68,68,' + (flash * 0.35) + ')'; x.fillRect(0, 0, W, H); flash = Math.max(0, flash - 0.08); req(); }
  }
  function req() { if (!raf) raf = requestAnimationFrame(function () { raf = null; draw(); }); }
  window.addEventListener('kia:tab', function (e) { if (e.detail !== 'toy' && E.broken) { API.breakRule(false); } });
  var SOL = {
    M1: function () { E.shape = 'sphere'; E.r = 3.98; },
    M2: function () { E.shape = 'thread'; E.a = 2.5; constrain(); },
    M3: function () { E.n = 4; pendingN = 4; ui.nOut.textContent = 4; },
    M4: function () { E.shape = 'thread'; E.a = 2.65; E.L = 250; }
  };
  API.mission = function (id) { refs.pick(id); return E.mission; };
  API.lockIn = lockIn;
  API.solve = function (id) { API.breakRule(false); refs.pick(id); SOL[id](); sync(); return lockIn(); };
  API.fail = function (id) { API.breakRule(false); refs.pick(id || 'M1'); E.shape = 'sphere'; E.r = 6; sync(); return lockIn(); };
  window.KIA_TOY_I2 = API;
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.lesson = C.id;
  window.KIA_QZ.toy = { hook: 'KIA_TOY_I2', missions: [
    { id: 'M1', answer: 'r_max = 3J/q = 3·40/30 = 4.00 µm. Lock in a sphere between 3.88 and 4.00 µm.' },
    { id: 'M2', answer: 'V = 1,000 µm³: thread a = 2.5 µm (≤ a_max = 2.667) → L = 50.9 µm; or fold r = 6.20 µm with f ≥ 1.55.' },
    { id: 'M3', answer: 'n = ⌈(6/4)³⌉ = ⌈3.375⌉ = 4 daughters (r = 3.78 µm each).' },
    { id: 'M4', answer: 'BONUS: thread a = 2.65 µm, L = 250 µm → V = 5,515 µm³ (fed: a < 2.667) ≥ 4,000.' }
  ] };
  refs.pick('M1');
})();
