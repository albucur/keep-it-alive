/* Keep It Alive · I.1 · FIELD TRIAL · DETERGENT DRIFT (window.KIA_FIELD_I1). Zero multiple choice: drag feeds and filters, run the waves. */
(function () {
  'use strict';
  var C = KIACH.cfg, Dr = KIA_DRAW, el = KIACH.el;
  function P2(tails, a0) { var v = tails * (0.0274 + 0.0269 * 16), lc = 0.15 + 0.1265 * 16; return v / (a0 * lc); }
  var P_DET = 0.30, FEEDS = { std: { name: 'STANDARD HEAD', a0: 0.70, P: P2(2, 0.70) }, small: { name: 'SMALL HEAD', a0: 0.55, P: P2(2, 0.55) } };
  var WAVES = [0.20, 0.40, 0.60], CUT = 0.10, LIMIT = 0.50;
  var S = { feed: null, filters: [0, 0, 0], ran: false, res: null, wave: -1, f: 0 };
  function xEff(i) { return Math.max(0, WAVES[i] - CUT * S.filters[i]); }
  function pmix(i) { if (!S.feed) return P_DET; var x = xEff(i); return x * P_DET + (1 - x) * FEEDS[S.feed].P; }
  function result() {
    var held = WAVES.map(function (w, i) { return pmix(i) > LIMIT; }), all = held.every(Boolean) && !!S.feed, tot = S.filters.reduce(function (a, b) { return a + b; }, 0);
    var stars = all ? (tot <= 1 ? 3 : tot <= 3 ? 2 : 1) : 0;
    return { held: held, P: WAVES.map(function (w, i) { return pmix(i); }), x: WAVES.map(function (w, i) { return xEff(i); }), filters: tot, stars: stars, feed: S.feed };
  }
  var R = KIACH.fieldShell({ fx: 'exp' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Reef intake pipe feeding a culture of cells; detergent waves arrive from the left');
  var c = el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML = '<div class="ctrl-lbl">1 · DRAG A LIPID FEED INTO THE INTAKE</div><div class="ctrl-row" data-feeds></div><div class="drop-zone" data-intake>INTAKE · drop a feed here</div>' +
    '<div class="ctrl-lbl" style="margin-top:.8rem">2 · DRAG FILTERS ONTO THE WAVE PIPES</div><div class="ctrl-row"><span data-filter>▥ FILTER (−0.10 detergent)</span></div><div data-pipes></div>' +
    '<div class="ctrl-row" style="margin-top:.6rem"><button type="button" class="btn teal" data-run>RUN THE WAVES</button><button type="button" class="btn ghost" data-reset>RESET</button></div>';
  var feeds = c.querySelector('[data-feeds]'), intake = c.querySelector('[data-intake]'), pipes = c.querySelector('[data-pipes]');
  Object.keys(FEEDS).forEach(function (k) { var b = el('span', '', '⬢ ' + FEEDS[k].name + ' · a₀ ' + FEEDS[k].a0.toFixed(2)); b.setAttribute('data-feed', k); feeds.appendChild(b); KIACH.dragDrop(b, function () { return [intake]; }, function () { setFeed(k); }); });
  WAVES.forEach(function (w, i) {
    var z = el('div', 'drop-zone'); z.setAttribute('data-pipe', i); z.style.marginTop = '.35rem'; z.style.justifyContent = 'space-between';
    z.innerHTML = '<span>WAVE ' + (i + 1) + ' · ' + Math.round(w * 100) + '% detergent</span><span class="stepper"><button type="button" class="btn ghost small" data-minus="' + i + '" aria-label="Remove a filter from wave ' + (i + 1) + '">−</button><output data-fc="' + i + '">0</output><button type="button" class="btn ghost small" data-plus="' + i + '" aria-label="Add a filter to wave ' + (i + 1) + '">+</button></span>';
    pipes.appendChild(z);
  });
  KIACH.dragDrop(c.querySelector('[data-filter]'), function () { return [].slice.call(pipes.querySelectorAll('[data-pipe]')); }, function (z) { if (z) addFilter(+z.getAttribute('data-pipe'), 1); });
  pipes.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.hasAttribute('data-plus')) addFilter(+b.getAttribute('data-plus'), 1); if (b.hasAttribute('data-minus')) addFilter(+b.getAttribute('data-minus'), -1); });
  c.querySelector('[data-run]').onclick = function () { runUI(); };
  c.querySelector('[data-reset]').onclick = function () { S.feed = null; S.filters = [0, 0, 0]; S.ran = false; S.wave = -1; R.res.hidden = true; sync(); };
  function setFeed(k) { S.feed = k; S.ran = false; sync(); }
  function addFilter(i, d) { S.filters[i] = Math.max(0, Math.min(6, S.filters[i] + d)); S.ran = false; sync(); }
  function sync() {
    intake.textContent = S.feed ? 'INTAKE · ' + FEEDS[S.feed].name + ' feed loaded' : 'INTAKE · drop a feed here';
    intake.classList.toggle('over', !!S.feed);
    S.filters.forEach(function (n, i) { pipes.querySelector('[data-fc="' + i + '"]').textContent = n; });
    draw();
  }
  var anim = null;
  function runUI() {
    if (anim) return; if (!S.feed) { intake.classList.add('over'); KIACH.toast('Load a lipid feed first.'); return; }
    var t0 = performance.now(), dur = 3600;
    function step(now) { var f = Math.min(1, (now - t0) / dur); S.wave = Math.min(2, Math.floor(f * 3)); S.f = f; draw(); if (f < 1) anim = requestAnimationFrame(step); else { anim = null; finish(); } }
    anim = requestAnimationFrame(step);
  }
  function finish() {
    var r = result(); S.ran = true; S.res = r; S.wave = 3; draw();
    var lines = r.P.map(function (p, i) { return 'Wave ' + (i + 1) + ': x = ' + r.x[i].toFixed(2) + ' → P<sub>mix</sub> = ' + p.toFixed(3) + (r.held[i] ? ' ✔' : ' ✘ micelles'); }).join('<br>');
    KIACH.fieldDone(r.stars, R, lines + '<br>Filters used: ' + r.filters + '.', 'Game simplification: real mixed walls do not average packing exactly linearly; we use P<sub>mix</sub> = x·P<sub>det</sub> + (1 − x)·P<sub>lipid</sub> with P<sub>det</sub> = 0.30.');
    return r;
  }
  function draw() {
    var x = cv.ctx, W = cv.W, H = cv.H, t = performance.now() / 1000;
    Dr.water(x, W, H, t);
    x.fillStyle = '#6b7f87'; x.fillRect(0, 150, 360, 34); x.fillStyle = '#90a4ab'; x.fillRect(0, 150, 360, 6);
    for (var i = 0; i < 3; i++) for (var k = 0; k < S.filters[i]; k++) { x.fillStyle = '#FBBF24'; x.fillRect(60 + i * 100 + k * 12, 144, 9, 46); }
    for (var j = 0; j < 3; j++) Dr.label(x, 'W' + (j + 1), 72 + j * 100, 140, '#cfe9e4');
    var live = S.wave >= 0 && S.wave < 3 ? S.wave : (S.ran ? 2 : -1);
    var P = live >= 0 ? pmix(live) : (S.feed ? FEEDS[S.feed].P : 0.6), ok = P > LIMIT;
    if (live >= 0) for (var d = 0; d < 26; d++) { var px = ((t * 120 + d * 37) % 360), py = 158 + (d % 4) * 6; Dr.lipid(x, px, py, 0, 8, 1, 2.6); }
    var cx = 500, cy = 190;
    for (var q = 0; q < 7; q++) { var a = q * 0.9, rr = q ? 70 : 0; Dr.organism(x, cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 30, { wallColor: ok ? '#D97706' : '#fca5a5', grey: !ok && S.wave >= 0, t: t, n: 6 }); }
    Dr.label(x, 'WALL METER', 380, 330); Dr.bar(x, 380, 340, 240, 14, (P - 0.2) / 0.7, ok ? '#10B981' : '#E8735A', (LIMIT - 0.2) / 0.7);
    Dr.label(x, 'P = ' + P.toFixed(3) + (ok ? '  SHEET' : '  MICELLE'), 380, 376, ok ? '#6ee7b7' : '#fca5a5');
    Dr.label(x, 'FEED: ' + (S.feed ? FEEDS[S.feed].name : '—'), 16, 26);
    if (S.wave >= 0 && S.wave < 3) Dr.label(x, 'WAVE ' + (S.wave + 1) + ' · ' + Math.round(WAVES[S.wave] * 100) + '% DETERGENT', 16, 46, '#FBBF24');
  }
  sync();
  window.KIA_FIELD_I1 = {
    setFeed: setFeed, setFilters: function (a) { S.filters = a.slice(0, 3).map(function (n) { return Math.max(0, n | 0); }); sync(); },
    pmix: pmix, result: result, run: function () { return finish(); },
    solve: function () { setFeed('small'); S.filters = [0, 0, 1]; sync(); return finish(); },
    constants: { P_DET: P_DET, FEEDS: FEEDS, WAVES: WAVES, CUT: CUT, LIMIT: LIMIT }
  };
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.field = { hook: 'KIA_FIELD_I1', answer: 'Small-head feed (a₀ = 0.55 nm², P = 0.766): x_max = (0.766 − 0.50)/(0.766 − 0.30) = 0.571, so only wave 3 (0.60) needs one filter → ★★★. Standard feed needs 1 + 3 filters (x_max = 0.337) → ★.' };
})();
