/* Keep It Alive · I.3 · BUBBLE BUILDER · WATER RUSH (window.KIA_TOY_I3). dV = (k·A·(C_in − C_out) − bailed)·dt, C_in = n_solute / V, fixed dt = 1/30 s. */
(function () {
  'use strict';
  var C = KIACH.cfg, K = KIA, Dr = KIA_DRAW, el = KIACH.el, PI = Math.PI;
  var DT = 1 / 30, R0 = 5.0, V0 = 4 / 3 * PI * Math.pow(R0, 3), CIN0 = 1.00, KW = 0.02, PUMP = 1.5, EPS = 0.04, TEAR = Math.pow(1 + EPS, 1.5), SHRIVEL = 0.90, RGAS = 8.314, T25 = 298.15;
  var E = { V: V0, n: CIN0 * V0, pumps: 0, wall: 0, sched: [{ t: 0, Cout: 1.0 }], t: 0, broken: false, torn: false, shriv: false, maxR: 1, minR: 1, Cout: 1.0, mission: 'M1', pred: [null, null, null], watched: false, leak: 0 };
  function coutAt(t) { var c = E.sched[0].Cout; E.sched.forEach(function (s) { if (t >= s.t) c = s.Cout; }); return c; }
  function area(V) { var r = Math.cbrt(3 * V / (4 * PI)); return 4 * PI * r * r; }
  function cin() { return E.n / E.V; }
  function step() {
    var co = coutAt(E.t); E.Cout = co;
    if (E.broken) { var ci = cin(); E.n += (co * E.V - E.n) * Math.min(1, DT / 2.5); E.leak = Math.min(1, E.leak + DT / 10); E.t += DT; return; }
    var Q = KW * area(E.V) * (cin() - co), out = 0;
    if (E.V >= V0 - 1e-9 && Q > 0) out = Math.min(E.pumps * PUMP, Q);
    if (E.wall > 0) { var need = Math.max(0, (cin() - co)) * 1000 * RGAS * T25; if (need <= E.wall && E.V >= V0 - 1e-9 && Q > out) out = Q; }
    E.V += (Q - out) * DT; E.t += DT;
    var r = E.V / V0; if (r > E.maxR) E.maxR = r; if (r < E.minR) E.minR = r;
    if (r > TEAR) E.torn = true; if (r < SHRIVEL) E.shriv = true;
  }
  function reset() { E.V = V0; E.n = CIN0 * V0; E.t = 0; E.torn = false; E.shriv = false; E.maxR = 1; E.minR = 1; E.leak = 0; }
  var API = {
    seed: function () { return 1; },
    setSchedule: function (s) { E.sched = s.slice().sort(function (a, b) { return a.t - b.t; }); E.Cout = coutAt(0); return E.sched; },
    addPump: function () { E.pumps = Math.min(8, E.pumps + 1); sync(); return E.pumps; }, removePump: function () { E.pumps = Math.max(0, E.pumps - 1); sync(); return E.pumps; },
    setPumps: function (n) { E.pumps = Math.max(0, Math.min(8, n | 0)); sync(); return E.pumps; },
    setWall: function (pa) { E.wall = Math.max(0, +pa || 0); return E.wall; },
    setInside: function (c) { E.n = c * E.V; return cin(); },
    reset: function () { reset(); sync(); },
    run: function (seconds) { var n = Math.round((seconds == null ? 60 : seconds) / DT); for (var i = 0; i < n && !E.torn; i++) step(); return API.state(); },
    volumeRatio: function () { return E.V / V0; }, areaStrain: function () { return Math.pow(E.V / V0, 2 / 3) - 1; }, torn: function () { return E.torn; }, shrivelled: function () { return E.shriv; },
    inflow: function (cout, V) { V = V || V0; return KW * area(V) * (E.n / V - cout); },
    breakRule: function (on) { E.broken = !!on; if (ui.sw) ui.sw.checked = E.broken; reset(); sync(); return E.broken; },
    state: function () { return { t: E.t, V: E.V, ratio: E.V / V0, strain: API.areaStrain(), Cin: cin(), Cout: E.Cout, pumps: E.pumps, torn: E.torn, shrivelled: E.shriv, maxRatio: E.maxR, minRatio: E.minR, broken: E.broken, stars: K.les(C.id).toy.stars }; },
    constants: { V0: V0, TEAR: TEAR, SHRIVEL: SHRIVEL, KW: KW, PUMP: PUMP, CIN0: CIN0 }
  };
  var ui = {}, refs = KIACH.toyShell({ fx: 'exp', onMission: function (id) { setMission(id); }, onBreak: function (on) { API.breakRule(on); refs.console(on ? 'LEAKY MEMBRANE: salt crosses freely. “No more water rush. Also no more you.”' : 'Membrane sealed again.', on ? 'bad' : 'good'); if (on) runUI(12, true); } });
  ui.sw = refs.breakInput;
  var cv = KIACH.canvas(refs.stage, 640, 440, 'The Organism in a beaker: water arrows show net flow; pumps pulse on the membrane; the gauge shows volume against the tear and shrivel lines');
  var c = refs.controls;
  c.innerHTML = '<div data-m1><div class="ctrl-lbl">COMMIT, THEN SEE · predict each beaker</div><div data-preds></div><div class="ctrl-row" style="margin-top:.4rem"><button type="button" class="btn teal" data-watch>WATCH</button></div></div>' +
    '<div data-m2 hidden><div class="ctrl-row"><label for="i3-c">OUTSIDE</label><input id="i3-c" type="range" min="0" max="2" step="0.01"><output data-o="c"></output></div><div class="ctrl-row"><button type="button" class="btn teal" data-lock2>LOCK IN</button></div></div>' +
    '<div data-m3 hidden><div class="ctrl-row readout">Outside drops to 0.20 osmol/L for 60 s.</div><div class="ctrl-row"><label>PUMPS</label><span class="stepper"><button type="button" class="btn ghost small" data-p="-1" aria-label="Remove a pump">−</button><output data-o="p">0</output><button type="button" class="btn ghost small" data-p="1" aria-label="Add a pump">+</button></span><label class="switch" style="color:var(--teal)"><input type="checkbox" data-sound> <span>BEAT</span></label></div><div class="ctrl-row"><button type="button" class="btn teal" data-run3>RUN 60 s</button></div></div>' +
    '<div data-m4 hidden><div class="ctrl-row readout">Wall instead of pumps: fresh water outside (0.00), inside 1.00 osmol/L, 25 °C. What pressure must the wall hold?</div><div class="ctrl-row"><input class="inp" data-pv type="number" inputmode="decimal" step="any" style="width:8rem" aria-label="Pressure value"><select class="inp" data-pu aria-label="Pressure unit"><option value="">unit…</option><option value="kPa">kPa</option><option value="MPa">MPa</option><option value="atm">atm</option><option value="Pa·L">Pa·L</option><option value="mol/L">mol/L</option></select><button type="button" class="btn teal" data-lock4>LOCK IN</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>';
  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); }; /* v2.2: action rows are docked outside the controls panel */
  var BEAK = [{ c: 0.00, name: 'FRESH 0.00' }, { c: 1.00, name: 'MATCHED 1.00' }, { c: 2.00, name: 'BRINE 2.00' }], TRUTH = ['swell', 'nothing', 'shrink'];
  BEAK.forEach(function (b, i) {
    var row = el('div', 'ctrl-row'); row.innerHTML = '<label>' + b.name + '</label><div class="seg" data-pred="' + i + '"><button type="button" data-v="swell">SWELL</button><button type="button" data-v="nothing">NOTHING</button><button type="button" data-v="shrink">SHRINK</button></div>';
    $('[data-preds]').appendChild(row);
  });
  c.querySelectorAll('[data-pred]').forEach(function (g) { g.querySelectorAll('button').forEach(function (b) { b.onclick = function () { var i = +g.getAttribute('data-pred'); E.pred[i] = b.getAttribute('data-v'); E.watched = false; sync(); }; }); });
  $('[data-watch]').onclick = function () { watch(); };
  ui.c = $('#i3-c'); ui.c.oninput = function () { E.Cout = +ui.c.value; API.setSchedule([{ t: 0, Cout: E.Cout }]); sync(); };
  $('[data-lock2]').onclick = function () { lock2(); };
  c.querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () { +b.getAttribute('data-p') > 0 ? API.addPump() : API.removePump(); }; });
  $('[data-run3]').onclick = function () { runUI(60); };
  $('[data-lock4]').onclick = function () { lock4(+$('[data-pv]').value, $('[data-pu]').value); };
  function setMission(id) {
    E.mission = id; reset(); E.watched = false;
    ['m1', 'm2', 'm3', 'm4'].forEach(function (k) { $('[data-' + k + ']').hidden = k !== id.toLowerCase(); });
    if (id === 'M2') { API.setSchedule([{ t: 0, Cout: 0.6 }]); ui.c.value = 0.6; }
    if (id === 'M3') { API.setSchedule([{ t: 0, Cout: 0.20 }]); }
    if (id === 'M4') { API.setSchedule([{ t: 0, Cout: 0.0 }]); }
    if (id === 'M1') { API.setSchedule([{ t: 0, Cout: 1.0 }]); }
    sync();
  }
  function sync() {
    if (!ui.c) return;
    c.querySelectorAll('[data-pred]').forEach(function (g) { var i = +g.getAttribute('data-pred'); g.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', E.pred[i] === b.getAttribute('data-v') ? 'true' : 'false'); }); });
    $('[data-o="c"]').textContent = (+ui.c.value).toFixed(2) + ' osmol/L'; $('[data-o="p"]').textContent = E.pumps;
    var Q = API.inflow(E.Cout, E.V);
    $('[data-read]').innerHTML = 'inside ' + cin().toFixed(3) + ' · outside ' + E.Cout.toFixed(2) + ' osmol/L · net water ' + (Q >= 0 ? 'IN ' : 'OUT ') + Math.abs(Q).toFixed(2) + ' fL/s · V/V₀ = ' + (E.V / V0).toFixed(4);
    draw();
  }
  function watch() {
    if (E.pred.some(function (p) { return !p; })) { refs.console('Commit first: pick swell, nothing or shrink for all three beakers.', 'warn'); return false; }
    E.watched = true; var ok = E.pred.every(function (p, i) { return p === TRUTH[i]; });
    animBeakers(0);
    refs.console(ok ? '✔ M1 PASSED. Fresh: water rushes in (swell). Matched: no net flow. Brine: water leaves (shrink).' : 'Watch again: ' + E.pred.map(function (p, i) { return BEAK[i].name + ' → you said ' + p + ', it does ' + TRUTH[i]; }).join(' · '), ok ? 'good' : 'bad');
    if (ok) { refs.pass('M1'); award(); } else K.toyMission(C.id, 'M1', false);
    return ok;
  }
  var beakT = -1, raf = null;
  function animBeakers(t0) { beakT = 0; var s = performance.now(); (function f(now) { beakT = Math.min(1, (now - s) / 2200); draw(); if (beakT < 1) requestAnimationFrame(f); })(s); }
  function lock2() {
    var co = E.Cout, ok = Math.abs(co - 1.0) <= 0.02 + 1e-9;
    refs.console(ok ? '✔ M2 PASSED. ' + co.toFixed(2) + ' osmol/L matches the inside: no net water flow.' : (co < 1 ? 'Still swelling: outside is fresher than inside.' : 'Shrinking: outside is saltier than inside.') + ' (±0.02 needed)', ok ? 'good' : 'bad');
    if (ok) { refs.pass('M2'); award(); } else K.toyMission(C.id, 'M2', false);
    return ok;
  }
  var anim = null, beat = 0, actx = null;
  function click() { if (!$('[data-sound]').checked) return; try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); var o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = 880; g.gain.value = 0.05; o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + 0.03); } catch (e) { } }
  function runUI(seconds, breakDemo) {
    if (anim) cancelAnimationFrame(anim); reset();
    var total = Math.round(seconds / DT), done = 0, t0 = performance.now(), dur = breakDemo ? 4000 : 3000, lastBeat = -1;
    function f(now) {
      var target = Math.min(total, Math.round(total * (now - t0) / dur));
      while (done < target && !E.torn) { step(); done++; }
      var b = Math.floor(E.t * 4); if (b !== lastBeat) { lastBeat = b; beat = 1; if (E.pumps) click(); }
      sync();
      if (done < total && !E.torn) anim = requestAnimationFrame(f); else { anim = null; if (!breakDemo) judge3(); }
    }
    anim = requestAnimationFrame(f);
  }
  function judge3() {
    if (E.broken) return null;
    var st = API.state(), ok = !st.torn && !st.shrivelled && st.maxRatio <= 1.01;
    var msg = st.torn ? 'TORN at t = ' + st.t.toFixed(1) + ' s: area strain passed 4%. Inflow ' + API.inflow(0.2, V0).toFixed(2) + ' fL/s beat ' + (E.pumps * PUMP).toFixed(1) + ' fL/s of pumping.' :
      st.maxRatio > 1.01 ? 'Survived, but swelled to +' + ((st.maxRatio - 1) * 100).toFixed(1) + '%: one hiccup from tearing. Bail at least the inflow.' : 'Held at V₀ for 60 s with ' + E.pumps + ' pumps.';
    refs.console((ok ? '✔ M3 PASSED. ' : '✘ ') + msg, ok ? 'good' : 'bad');
    if (ok) { var tm = K.les(C.id).toy; if (E.pumps === 4) { tm.par = 1; K.save(); } refs.pass('M3'); award(); } else K.toyMission(C.id, 'M3', false);
    return ok;
  }
  function lock4(v, u) {
    var pa = { kPa: 1e3, MPa: 1e6, atm: 101325 }[u], want = 1.00 * 1000 * RGAS * T25;
    if (!u) { refs.console('Units. A number without units is not an answer.', 'warn'); return false; }
    if (!pa) { refs.console(u + ' is not a pressure. Pressure is force per area: Pa, kPa, MPa or atm.', 'bad'); K.toyMission(C.id, 'M4', false); return false; }
    var got = v * pa, ok = Math.abs(got - want) / want <= 0.03;
    var hint = Math.abs(got * 1000 - want) / want <= 0.03 ? ' Off by 1,000: osmol/L must become mol/m³ (×1000).' : Math.abs(got - want * 25 / T25) / want <= 0.05 ? ' Kelvin, not Celsius.' : '';
    refs.console(ok ? '✔ M4 PASSED. Π = cRT = 1000 × 8.314 × 298.15 = 2.479 MPa ≈ 24.5 atm. That is why plants grow walls.' : '✘ Π = cRT with c in mol/m³ and T in kelvin.' + hint, ok ? 'good' : 'bad');
    if (ok) { refs.pass('M4'); award(); } else K.toyMission(C.id, 'M4', false);
    return ok;
  }
  function award() {
    var tm = K.les(C.id).toy; if (!(tm.m.M1 && tm.m.M2 && tm.m.M3)) return 0;
    var s = 1; if (tm.par) s = 2; if (s === 2 && tm.m.M4) s = 3;
    return KIACH.win(s, refs, s === 3 ? 'Pumps at par and the wall sized. The Organism stops exploding. Mostly.' : s === 2 ? 'At par: exactly the pumps the inflow needs. M4 · APEX for ★★★.' : 'Alive. Match the inflow with exactly 4 pumps for ★★.');
  }
  var tt = 0;
  function draw() {
    var x = cv.ctx, W = cv.W, H = cv.H; tt += 0.016; Dr.water(x, W, H, tt);
    if (E.mission === 'M1') {
      BEAK.forEach(function (b, i) {
        var bx = 110 + i * 210, by = 230; x.strokeStyle = 'rgba(251,248,241,.7)'; x.lineWidth = 3; x.strokeRect(bx - 80, by - 120, 160, 220);
        for (var s = 0; s < b.c * 14; s++) { x.fillStyle = '#E8735A'; x.beginPath(); x.arc(bx - 70 + (s * 37) % 140, by - 100 + (s * 53) % 190, 3.2, 0, 7); x.fill(); }
        var k = E.watched && beakT >= 0 ? beakT : 0, ratio = 1 + k * (i === 0 ? 0.06 : i === 2 ? -0.1 : 0);
        Dr.organism(x, bx, by, 46 * Math.cbrt(ratio), { t: tt, n: 8 }); Dr.label(x, b.name, bx, by + 120, '#eaf4f4', 'center');
        if (E.pred[i]) Dr.label(x, 'YOU: ' + E.pred[i].toUpperCase(), bx, by - 128, '#FBBF24', 'center');
      });
      return;
    }
    for (var s2 = 0; s2 < Math.round(E.Cout * 30); s2++) { x.fillStyle = '#E8735A'; x.beginPath(); x.arc(30 + (s2 * 71) % 560, 30 + (s2 * 43) % 360, 3.2, 0, 7); x.fill(); }
    var ratio = E.V / V0, R = 120 * Math.cbrt(Math.min(ratio, 1.2)), cx = 270, cy = 215;
    if (E.torn) { for (var g = 0; g < 40; g++) { var an = g * 0.7; x.fillStyle = g % 2 ? '#FBBF24' : '#3fe0cf'; x.beginPath(); x.arc(cx + Math.cos(an) * (R + g * 3), cy + Math.sin(an) * (R + g * 3), 3, 0, 7); x.fill(); } Dr.label(x, 'POP. (restored from backup)', cx, cy, '#ff8a85', 'center'); }
    else Dr.organism(x, cx, cy, R, { t: tt, grey: E.broken && E.leak > 0.5, wallColor: ratio > 1.04 ? '#ff8a85' : '#D97706' });
    var Q = API.inflow(E.Cout, E.V);
    if (!E.torn && Math.abs(Q) > 0.05) for (var a = 0; a < 8; a++) { var ang = a * PI / 4 + 0.3, dir = Q > 0 ? -1 : 1, rr = R + 26 + ((tt * 40 * dir) % 20 + 20) % 20; x.strokeStyle = '#a5f3fc'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr); x.lineTo(cx + Math.cos(ang) * (rr - 12 * -dir), cy + Math.sin(ang) * (rr - 12 * -dir)); x.stroke(); }
    beat = Math.max(0, beat - 0.12);
    for (var p = 0; p < E.pumps; p++) { var pa = -PI / 2 + p * (2 * PI / Math.max(E.pumps, 1)); x.fillStyle = 'rgba(16,185,129,' + (0.6 + beat * 0.4) + ')'; x.beginPath(); x.arc(cx + Math.cos(pa) * R, cy + Math.sin(pa) * R, 9 + beat * 5, 0, 7); x.fill(); }
    var gx = 560, gy0 = 60, gh = 320; x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(gx, gy0, 30, gh);
    var map = function (r) { return gy0 + gh - (r - 0.85) / 0.25 * gh; };
    x.fillStyle = ratio > TEAR || ratio < SHRIVEL ? '#ef4444' : '#6fdc9e'; var yv = map(Math.max(0.85, Math.min(1.1, ratio))); x.fillRect(gx, yv, 30, gy0 + gh - yv);
    x.fillStyle = '#ff8a85'; x.fillRect(gx - 6, map(TEAR), 42, 3); x.fillRect(gx - 6, map(SHRIVEL), 42, 3); x.fillStyle = '#eaf4f4'; x.fillRect(gx - 6, map(1), 42, 2);
    Dr.label(x, '+6% TEAR', gx + 15, map(TEAR) - 6, '#ff8a85', 'center'); Dr.label(x, '−10%', gx + 15, map(SHRIVEL) + 16, '#ff8a85', 'center');
    Dr.label(x, 't = ' + E.t.toFixed(1) + ' s', 16, 26); Dr.label(x, 'V/V₀ = ' + ratio.toFixed(3), 16, 46);
    if (E.broken) { x.fillStyle = 'rgba(194,65,12,.85)'; x.fillRect(0, H - 26, W, 26); Dr.label(x, 'SALT LEAKS THROUGH · contents match the sea in ~10 s', W / 2, H - 9, '#eaf4f4', 'center'); }
  }
  window.addEventListener('kia:tab', function (e) { if (e.detail !== 'toy' && E.broken) API.breakRule(false); });
  API.mission = function (id) { refs.pick(id); return E.mission; };
  API.predict = function (arr) { E.pred = arr.slice(0, 3); sync(); return E.pred; };
  API.watch = watch; API.lock2 = lock2; API.lock4 = lock4;
  API.setOutside = function (cval) { ui.c.value = cval; E.Cout = cval; API.setSchedule([{ t: 0, Cout: cval }]); sync(); };
  API.judge = function () { return judge3(); };
  API.solve = function (id) {
    API.breakRule(false); refs.pick(id);
    if (id === 'M1') { API.predict(['swell', 'nothing', 'shrink']); return watch(); }
    if (id === 'M2') { API.setOutside(1.00); return lock2(); }
    if (id === 'M3') { API.setPumps(4); reset(); API.run(60); sync(); return judge3(); }
    if (id === 'M4') { $('[data-pv]').value = '2479'; $('[data-pu]').value = 'kPa'; return lock4(2479, 'kPa'); }
  };
  API.fail = function () { API.breakRule(false); refs.pick('M3'); API.setPumps(2); reset(); API.run(60); sync(); return judge3(); };
  window.KIA_TOY_I3 = API;
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.lesson = C.id;
  window.KIA_QZ.toy = { hook: 'KIA_TOY_I3', missions: [
    { id: 'M1', answer: 'Fresh 0.00 → SWELL · matched 1.00 → NOTHING · brine 2.00 → SHRINK.' },
    { id: 'M2', answer: 'Outside = 1.00 osmol/L (±0.02).' },
    { id: 'M3', answer: 'Q = k·4πr²·ΔC = 0.02·314.16·0.80 = 5.027 fL/s → ⌈5.027/1.5⌉ = 4 pumps (par).' },
    { id: 'M4', answer: 'BONUS: Π = cRT = 1000 mol/m³ · 8.314 · 298.15 K = 2,479 kPa = 2.48 MPa ≈ 24.5 atm (±3%).' }
  ] };
  refs.pick('M1');
})();
