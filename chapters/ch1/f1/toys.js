/* Keep It Alive · I.1 · BUBBLE BUILDER · SELF-ASSEMBLY (window.KIA_TOY_I1). Deterministic: fixed dt = 1/30 s, seeded mulberry32, no Math.random, no Date. */
(function () {
  'use strict';
  var C = KIACH.cfg, K = KIA, Dr = KIA_DRAW, el = KIACH.el;
  var DT = 1 / 30, CARGO_R = 10, APEX_R = 50, TH = { none: 3, sheet: 12, vesicle: 600 };
  function tanford(tails, n) { return { v: tails * (0.0274 + 0.0269 * n), lc: 0.15 + 0.1265 * n }; }
  function band(P) { return P <= 1 / 3 ? 'micelle' : P <= 0.5 ? 'cylinder' : P <= 1 ? 'bilayer' : 'inverted'; }
  function need(r, a0) { return 2 * 4 * Math.PI * r * r / a0; }
  var E = { seed: 1, rng: KIACH.rng(1), tails: 2, n: 16, a0: 0.70, count: 0, broken: false, t: 0, retained: 1, runs: 0, m3runs: 0, apex: false, last: null };
  function geo() { var g = tanford(E.tails, E.n); g.P = g.v / (E.a0 * g.lc); return g; }
  function structure() {
    if (E.broken) return { kind: 'none', th: 3, closed: false };
    if (E.count <= 0) return { kind: 'none', th: TH.none, closed: false };
    var s = band(geo().P);
    if (s !== 'bilayer') return { kind: s, th: TH.none, closed: false };
    var closed = E.count >= need(E.apex ? APEX_R : CARGO_R, E.a0) - 1e-9;
    return { kind: closed ? 'vesicle' : 'sheet', th: closed ? TH.vesicle : TH.sheet, closed: closed };
  }
  var API = {
    seed: function (n) { E.seed = n == null ? 1 : n; E.rng = KIACH.rng(E.seed); return E.seed; },
    setLipid: function (o) { if (o.tails != null) E.tails = o.tails === 1 ? 1 : 2; if (o.n != null) E.n = Math.max(12, Math.min(20, Math.round(o.n))); if (o.a0 != null) E.a0 = Math.max(0.5, Math.min(0.9, +o.a0)); sync(); var g = geo(); return { v: g.v, lc: g.lc, P: g.P }; },
    shape: function () { return band(geo().P); },
    drop: function (count) { E.count += Math.max(0, Math.round(count)); E.t = 0; E.retained = 1; sync(); return E.count; },
    setCount: function (count) { E.count = Math.max(0, Math.round(count)); E.t = 0; E.retained = 1; sync(); return E.count; },
    clear: function () { E.count = 0; E.t = 0; E.retained = 1; sync(); },
    run: function (seconds) { var s = structure(), steps = Math.round((seconds == null ? 60 : seconds) / DT); for (var i = 0; i < steps; i++) { E.t += DT; } E.retained = Math.pow(0.5, E.t / s.th); E.last = s; return API.state(); },
    breakRule: function (on) { E.broken = !!on; if (ui.sw) ui.sw.checked = E.broken; return E.broken; },
    apex: function (on) { E.apex = !!on; return E.apex; },
    need: function (r, a0) { return need(r == null ? (E.apex ? APEX_R : CARGO_R) : r, a0 == null ? E.a0 : a0); },
    state: function () { var g = geo(), s = structure(); return { P: g.P, v: g.v, lc: g.lc, shape: band(g.P), structure: s.kind, closed: s.closed, retained: E.retained, t: E.t, lipidsUsed: E.count, runs: E.runs, broken: E.broken, stars: K.les(C.id).toy.stars }; }
  };
  /* ---------------- UI ---------------- */
  var ui = {}, refs, anim = null, frameT = 0, mission = 'M1';
  refs = KIACH.toyShell({ fx: 'exp', onMission: function (id) { mission = id; E.apex = id === 'M4'; E.m3runs = 0; API.clear(); layout(); }, onBreak: function (on) { API.breakRule(on); if (on) { refs.console('SOLVENT IN THE TRAY: tails are comfortable anywhere now. So the wall lets go.', 'bad'); } else refs.console('Tray rinsed. Clean seawater: the tails hide again.', 'good'); draw(); } });
  ui.sw = refs.breakInput;
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Tide-pool tray: lipids assemble around the Organism\u2019s cargo while The Leak tries to spread it');
  var c = refs.controls;
  c.innerHTML = '<div class="ctrl-lbl" style="margin-bottom:.3rem">LIPID SHELF</div>' +
    '<div class="ctrl-row"><label>TAILS</label><div class="seg" data-tails><button type="button" data-v="1">1 TAIL</button><button type="button" data-v="2">2 TAILS</button></div></div>' +
    '<div class="ctrl-row"><label for="i1-n">TAIL n</label><input id="i1-n" type="range" min="12" max="20" step="1"><output data-o="n"></output></div>' +
    '<div class="ctrl-row"><label for="i1-a">HEAD a₀</label><input id="i1-a" type="range" min="0.50" max="0.90" step="0.01"><output data-o="a"></output></div>' +
    '<div class="ctrl-row readout" data-geo></div>' +
    '<div data-batch><div class="ctrl-row"><label for="i1-b">BATCH</label><input id="i1-b" type="range" min="100" max="5000" step="100" value="1000"><output data-o="b"></output></div>' +
    '<div class="ctrl-row"><span data-jar>⬤ DRAG BATCH JAR INTO TRAY</span></div></div>' +
    '<div data-exact hidden><div class="ctrl-row"><label for="i1-x">LIPIDS</label><input id="i1-x" class="inp" type="number" inputmode="numeric" min="0" step="10" style="width:9rem"></div>' +
    '<div class="ctrl-row stepper"><button type="button" class="btn ghost small" data-d="-1000">−1k</button><button type="button" class="btn ghost small" data-d="-100">−100</button><button type="button" class="btn ghost small" data-d="100">+100</button><button type="button" class="btn ghost small" data-d="1000">+1k</button></div></div>' +
    '<div class="ctrl-row readout" data-tray></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>RUN 60 s</button><button type="button" class="btn ghost" data-clear>CLEAR TRAY</button></div>';
  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  ui.n = $('#i1-n'); ui.a = $('#i1-a'); ui.b = $('#i1-b'); ui.x = $('#i1-x');
  c.querySelectorAll('[data-tails] button').forEach(function (b) { b.onclick = function () { API.setLipid({ tails: +b.getAttribute('data-v') }); }; });
  ui.n.oninput = function () { API.setLipid({ n: +ui.n.value }); };
  ui.a.oninput = function () { API.setLipid({ a0: +ui.a.value }); };
  ui.b.oninput = sync;
  ui.x.oninput = function () { API.setCount(+ui.x.value || 0); };
  c.querySelectorAll('[data-d]').forEach(function (b) { b.onclick = function () { API.setCount(Math.max(0, E.count + (+b.getAttribute('data-d')))); }; });
  KIACH.dragDrop($('[data-jar]'), function () { return [refs.stage]; }, function () { API.drop(+ui.b.value); refs.console('Dropped ' + (+ui.b.value).toLocaleString('en-US') + ' lipids into the tray.'); draw(); });
  $('[data-run]').onclick = function () { runUI(); };
  $('[data-clear]').onclick = function () { API.clear(); refs.console('Tray cleared.'); draw(); };
  function layout() { $('[data-batch]').hidden = E.apex; $('[data-exact]').hidden = !E.apex; sync(); }
  function sync() {
    if (!ui.n) return;
    ui.n.value = E.n; ui.a.value = E.a0.toFixed(2); if (document.activeElement !== ui.x) ui.x.value = E.count;
    c.querySelectorAll('[data-tails] button').forEach(function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-v') === E.tails ? 'true' : 'false'); });
    var g = geo(), showP = refs.passed('M2') || K.preview();
    c.querySelector('[data-o="n"]').textContent = E.n + ' C'; c.querySelector('[data-o="a"]').textContent = E.a0.toFixed(2) + ' nm²'; c.querySelector('[data-o="b"]').textContent = (+ui.b.value).toLocaleString('en-US');
    c.querySelector('[data-geo]').innerHTML = 'v = ' + g.v.toFixed(4) + ' nm³ · l<sub>c</sub> = ' + g.lc.toFixed(3) + ' nm · ' + (showP ? '<b>P = ' + g.P.toFixed(3) + '</b>' : 'P = ? (named after M2)');
    c.querySelector('[data-tray]').textContent = 'In tray: ' + E.count.toLocaleString('en-US') + ' lipids · cargo radius ' + (E.apex ? APEX_R : CARGO_R) + ' nm';
    draw();
  }
  function runUI() {
    if (anim) return;
    E.runs = K.toyRun(C.id); if (mission === 'M3') E.m3runs++;
    var s = structure(), t0 = performance.now(), dur = 2400;
    E.t = 0; E.retained = 1;
    function step(now) {
      var f = Math.min(1, (now - t0) / dur); E.t = 60 * f; E.retained = Math.pow(0.5, E.t / s.th); E.last = s; draw(f);
      if (f < 1) anim = requestAnimationFrame(step); else { anim = null; API.run(0); E.t = 60; E.retained = Math.pow(0.5, 60 / s.th); evaluate(); draw(1); }
    }
    anim = requestAnimationFrame(step);
  }
  function evaluate() {
    var st = API.state(), s = E.last || structure(), pct = (st.retained * 100).toFixed(1) + '%';
    if (E.broken) { refs.console('SOLVENT IN THE TRAY: tails are comfortable anywhere now. So the wall lets go. Retention ' + pct + ' (never counts).', 'bad'); return st; }
    var msg = { micelle: 'Micelles: tails hidden, but no room inside. Cargo kept: ' + pct + '.', cylinder: 'Rod micelles: tails hidden, still no cargo space. Kept: ' + pct + '.', sheet: 'A sheet. With edges. Edges are where water touches tails. Kept: ' + pct + ' (needs ≈ ' + Math.ceil(need(E.apex ? APEX_R : CARGO_R, E.a0)).toLocaleString('en-US') + ' lipids to close).', vesicle: 'Closed vesicle. No edges, no leak. Kept: ' + pct + '.', inverted: 'Inverted: heads hide inside. Wrong way round for a wall in water. Kept: ' + pct + '.', none: 'No wall. The Leak says thanks. Kept: ' + pct + '.' }[s.kind];
    var ok = false;
    if (mission === 'M1') ok = s.kind === 'micelle' || s.kind === 'cylinder' || s.kind === 'sheet' || s.kind === 'vesicle';
    if (mission === 'M2') ok = s.kind === 'sheet' || s.kind === 'vesicle';
    if (mission === 'M3') ok = st.retained >= 0.9;
    if (mission === 'M4') ok = s.kind === 'vesicle' && E.count <= 1.05 * need(APEX_R, E.a0);
    if (mission === 'M4' && s.kind === 'vesicle' && !ok) msg += ' Closed, but ' + E.count.toLocaleString('en-US') + ' is more than 5% over par. Charm slots are limited. Spend them well.';
    refs.console(msg + (ok ? '  ✔ ' + mission + ' PASSED' : '  ✘ ' + mission + ' not yet'), ok ? 'good' : 'bad');
    if (ok) {
      refs.pass(mission);
      if (mission === 'M3') { var tm = K.les(C.id).toy; tm.m3fast = Math.max(tm.m3fast || 0, E.m3runs <= 3 ? 1 : 0); K.save(); }
      if (mission === 'M2') sync();
      award();
    }
    return st;
  }
  function award() {
    var tm = K.les(C.id).toy; if (!tm.m.M3) return 0;
    var s = 1; if (tm.m3fast) s = 2; if (s === 2 && tm.m.M4) s = 3;
    return KIACH.win(s, refs, s === 3 ? 'Fewest lipids, closed wall. Charm slots spent well.' : s === 2 ? 'Closed in three runs or fewer. For ★★★ try M4 · APEX.' : 'It holds. Close it in ≤ 3 runs for ★★.');
  }
  /* ---------------- drawing ---------------- */
  function draw(f) {
    var x = cv.ctx, W = cv.W, H = cv.H, s = (anim || f != null) ? (E.last || structure()) : structure(), cx = 300, cy = 215, R = 92;
    frameT += 0.016; f = f == null ? 0 : f;
    Dr.water(x, W, H, frameT, E.broken);
    x.strokeStyle = 'rgba(251,248,241,.5)'; x.lineWidth = 3; x.beginPath(); x.ellipse(cx, H - 48, 250, 22, 0, 0, Math.PI); x.stroke();
    var lost = 1 - E.retained;
    Dr.leak(x, 566, 200, 1, frameT, lost); /* outward diffusion plume + gradient arrows */
    // cargo specks
    for (var i = 0; i < 40; i++) {
      var a = i * 2.39996, rr = 62 * Math.sqrt((i + 0.5) / 40), px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr;
      var escaped = (i / 40) < lost; if (escaped) { var k = Math.min(1, lost * 1.3); px = px + (560 - px) * k * (0.6 + (i % 5) * 0.08); py = py + (Math.sin(i) * 120) * k; }
      x.fillStyle = i % 3 === 0 ? '#E8735A' : i % 3 === 1 ? '#3fe0cf' : '#FBBF24'; x.globalAlpha = escaped ? 0.55 : 1; x.beginPath(); x.arc(px, py, 4, 0, 6.3); x.fill();
    }
    x.globalAlpha = 1;
    var tails = E.tails, len = 9 + (E.n - 12) * 0.6, head = 3 + (E.a0 - 0.5) * 6, asm = Math.min(1, (f || 0) / 0.3 + (anim ? 0 : 1));
    if (E.count > 0) {
      if (E.broken) {
        for (var j = 0; j < 70; j++) { var rx = 60 + (j * 73) % 480, ry = 60 + (j * 41) % 300; Dr.lipid(x, rx, ry, j, len, tails, head, true); }
      } else if (s.kind === 'micelle' || s.kind === 'cylinder' || s.kind === 'inverted') {
        var centers = [[120, 110], [470, 120], [130, 330], [460, 335], [300, 70]];
        centers.forEach(function (ct, q) {
          var n = s.kind === 'cylinder' ? 16 : 12;
          for (var m = 0; m < n; m++) {
            var ang = m / n * 6.283, ox = s.kind === 'cylinder' ? (m - n / 2) * 4 : 0;
            var hx = ct[0] + ox * (s.kind === 'cylinder' ? 1 : 0) + Math.cos(ang) * (s.kind === 'cylinder' ? 0 : 20), hy = ct[1] + Math.sin(ang) * 20;
            if (s.kind === 'cylinder') { hx = ct[0] + ox; hy = ct[1] + (m % 2 ? -18 : 18); ang = m % 2 ? Math.PI / 2 : -Math.PI / 2; }
            var inward = s.kind === 'inverted' ? ang : ang + Math.PI;
            if (s.kind === 'inverted') { hx = ct[0] + Math.cos(ang) * 8; hy = ct[1] + Math.sin(ang) * 8; }
            Dr.lipid(x, hx, hy, inward, len * 0.9, tails, head);
          }
        });
      } else if (s.kind === 'sheet' || s.kind === 'vesicle') {
        var frac = s.closed ? 1 : Math.min(0.85, E.count / need(E.apex ? APEX_R : CARGO_R, E.a0)), gap = (1 - frac) * Math.PI;
        var N = 64, start = -Math.PI / 2 + gap, span = 2 * Math.PI - 2 * gap;
        for (var q2 = 0; q2 < N; q2++) {
          var an = start + span * q2 / (N - 1), ro = R + 12, ri = R - 12;
          Dr.lipid(x, cx + Math.cos(an) * ro, cy + Math.sin(an) * ro, an + Math.PI, 10, tails, head);
          Dr.lipid(x, cx + Math.cos(an) * ri, cy + Math.sin(an) * ri, an, 10, tails, head);
        }
        if (!s.closed) { x.strokeStyle = '#ff8a85'; x.lineWidth = 3; x.setLineDash([5, 4]); x.beginPath(); x.arc(cx, cy, R, -Math.PI / 2 - gap, -Math.PI / 2 + gap); x.stroke(); x.setLineDash([]); Dr.label(x, 'EDGES LEAK', cx, cy - R - 26, '#ff8a85', 'center'); }
      }
    }
    // HUD
    Dr.label(x, 't = ' + E.t.toFixed(1) + ' s', 16, 26); Dr.label(x, 'KEPT ' + (E.retained * 100).toFixed(1) + '%', 16, 46, E.retained >= 0.9 ? '#6fdc9e' : '#ff8a85');
    Dr.bar(x, 16, 56, 170, 10, E.retained, E.retained >= 0.9 ? '#6fdc9e' : '#E8735A', 0.9);
    Dr.label(x, (E.broken ? 'FAULT' : (s.kind === 'none' ? 'NO WALL' : s.kind.toUpperCase())), W - 16, 26, E.broken ? '#ff8a85' : '#3fe0cf', 'right');
    if (E.broken) { x.fillStyle = 'rgba(194,65,12,.85)'; x.fillRect(0, H - 26, W, 26); Dr.label(x, 'SOLVENT IN THE TRAY: tails are comfortable anywhere now. So the wall lets go.', W / 2, H - 9, '#eaf4f4', 'center'); }
  }
  window.addEventListener('kia:tab', function (e) { if (e.detail !== 'toy' && E.broken) { API.breakRule(false); refs.console('Rule switch reset.'); draw(); } });
  window.addEventListener('resize', function () { draw(); });
  /* ---------------- hooks for Professor Mode + tests ---------------- */
  var SOL = {
    M1: function () { API.setLipid({ tails: 1, n: 16, a0: 0.70 }); API.setCount(1000); },
    M2: function () { API.setLipid({ tails: 2, n: 16, a0: 0.70 }); API.setCount(1000); },
    M3: function () { API.setLipid({ tails: 2, n: 16, a0: 0.70 }); API.setCount(4000); },
    M4: function () { API.setLipid({ tails: 2, n: 16, a0: 0.70 }); API.setCount(Math.ceil(need(APEX_R, 0.70))); }
  };
  API.mission = function (id) { refs.pick(id); return mission; };
  API.solve = function (id) { API.breakRule(false); refs.pick(id); E.m3runs = 0; SOL[id](); E.runs = K.toyRun(C.id); if (id === 'M3') E.m3runs = 1; API.run(60); var st = evaluate(); draw(1); return st; };
  API.fail = function (id) { API.breakRule(false); refs.pick(id || 'M3'); API.setLipid({ tails: 2, n: 16, a0: 0.70 }); API.setCount(1000); API.run(60); var st = evaluate(); draw(1); return st; };
  API.runUI = runUI;
  window.KIA_TOY_I1 = API;
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.lesson = C.id;
  window.KIA_QZ.toy = { hook: 'KIA_TOY_I1', missions: [
    { id: 'M1', answer: 'One tail, n = 16, a₀ = 0.70 nm² → P = 0.301 → micelle. Drop any batch, RUN.' },
    { id: 'M2', answer: 'Two tails, n = 16, a₀ = 0.70 nm² → P = 0.602 → bilayer sheet. Drop 1,000, RUN.' },
    { id: 'M3', answer: 'Two tails, a₀ = 0.70; close the vesicle: N ≥ 2·4π(10 nm)²/0.70 = 3,590 lipids. Drop 4,000, RUN → 93.3% kept.' },
    { id: 'M4', answer: 'BONUS: r = 50 nm, a₀ = 0.70 nm² → par N = 2·4π·50²/0.70 = 89,760; enter 89,760 (≤ 94,248 passes).' }
  ] };
  refs.pick('M1'); layout();
})();
