/* Keep It Alive · I.2 · FIELD TRIAL · THE PLANKTON GRANT (window.KIA_FIELD_I2). Drag-build three cells; zero multiple choice. */
(function () {
  'use strict';
  var C = KIACH.cfg, Dr = KIA_DRAW, el = KIACH.el, PI = Math.PI;
  var J = 40, Q = 30, PORT = 250, FMAX = 2.0, BRIEFS = [{ id: 'A', vmin: 200 }, { id: 'B', vmin: 1000 }, { id: 'C', vmin: 4000 }];
  var PAR = Q * (200 + 1000 + 4000) / J; /* least fed membrane area = q·V/J for each brief: 3,900 µm² */
  var S = { cur: 0, d: [{ shape: 'sphere', r: 2, f: 1, a: 2, L: 40 }, { shape: 'sphere', r: 3, f: 1, a: 2, L: 60 }, { shape: 'sphere', r: 4, f: 1, a: 2, L: 120 }] };
  function vol(d) { return d.shape === 'thread' ? PI * d.a * d.a * d.L : 4 / 3 * PI * Math.pow(d.r, 3); }
  function area(d) { return d.shape === 'thread' ? 2 * PI * d.a * d.L : d.f * 4 * PI * d.r * d.r; }
  function check(i) {
    var d = S.d[i], b = BRIEFS[i], V = vol(d), Ar = area(d), fed = J * Ar >= Q * V * (1 - 1e-9);
    var fits = d.shape === 'thread' ? d.L <= PORT : 2 * d.r <= PORT, slim = d.shape !== 'thread' || d.L >= 10 * d.a, foldOk = d.shape === 'thread' || d.f <= FMAX + 1e-9;
    var ok = fed && V >= b.vmin && fits && slim && foldOk;
    var why = !fed ? 'starving (supply < demand)' : V < b.vmin ? 'too small (V < ' + b.vmin + ' µm³)' : !fits ? 'too long for the 250 µm port' : !slim ? 'too stubby to count as a thread (needs L ≥ 10a)' : !foldOk ? 'fold over 2.0' : 'meets the brief';
    return { ok: ok, V: V, A: Ar, fed: fed, why: why };
  }
  function result() {
    var cs = BRIEFS.map(function (b, i) { return check(i); }), all = cs.every(function (x) { return x.ok; }), tot = cs.reduce(function (s, x) { return s + x.A; }, 0);
    var stars = all ? (tot <= 1.05 * PAR ? 3 : tot <= 1.15 * PAR ? 2 : 1) : 0;
    return { checks: cs, all: all, area: tot, par: PAR, ratio: tot / PAR, stars: stars };
  }
  var R = KIACH.fieldShell({ fx: 'pow' });
  var cv = KIACH.canvas(R.stage, 640, 420, 'Design bench: drag the orange handles to set radius and length; the bar shows supply against demand');
  var c = el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML = '<div class="ctrl-row"><label>BRIEF</label><div class="seg" data-briefs></div></div><p class="readout" data-brief></p>' +
    '<div class="ctrl-row"><label>BUILD</label><div class="seg"><button type="button" data-s="sphere">SPHERE</button><button type="button" data-s="thread">THREAD</button></div></div>' +
    '<div class="ctrl-row" data-sp><label for="f2-r">RADIUS r</label><input id="f2-r" type="range" min="0.5" max="10" step="0.01"><output data-o="r"></output></div>' +
    '<div class="ctrl-row" data-sp><label for="f2-f">FOLD DIAL</label><input id="f2-f" type="range" min="1" max="2" step="0.01"><output data-o="f"></output></div>' +
    '<div class="ctrl-row" data-th><label for="f2-a">RADIUS a</label><input id="f2-a" type="range" min="0.5" max="5" step="0.01"><output data-o="a"></output></div>' +
    '<div class="ctrl-row" data-th><label for="f2-l">LENGTH L</label><input id="f2-l" type="range" min="5" max="300" step="0.1"><output data-o="L"></output></div>' +
    '<div class="meter" data-meter><i></i><span class="mark" style="left:50%"></span></div><p class="readout" data-live style="margin-top:.4rem"></p>' +
    '<div data-sum class="readout"></div><div class="ctrl-row" style="margin-top:.5rem"><button type="button" class="btn teal" data-cert>SUBMIT ALL THREE</button></div>';
  var $ = function (s) { return c.querySelector(s); };
  BRIEFS.forEach(function (b, i) { var bt = el('button', '', 'BRIEF ' + b.id); bt.type = 'button'; bt.setAttribute('data-b', i); bt.onclick = function () { S.cur = i; sync(); }; $('[data-briefs]').appendChild(bt); });
  c.querySelectorAll('[data-s]').forEach(function (b) { b.onclick = function () { S.d[S.cur].shape = b.getAttribute('data-s'); sync(); }; });
  [['#f2-r', 'r'], ['#f2-f', 'f'], ['#f2-a', 'a'], ['#f2-l', 'L']].forEach(function (p) { $(p[0]).oninput = function () { S.d[S.cur][p[1]] = +this.value; sync(); }; });
  $('[data-cert]').onclick = function () { finish(); };
  function sync() {
    var d = S.d[S.cur], b = BRIEFS[S.cur], k = check(S.cur);
    c.querySelectorAll('[data-b]').forEach(function (x) { x.setAttribute('aria-pressed', +x.getAttribute('data-b') === S.cur ? 'true' : 'false'); });
    c.querySelectorAll('[data-s]').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-s') === d.shape ? 'true' : 'false'); });
    c.querySelectorAll('[data-sp]').forEach(function (x) { x.hidden = d.shape !== 'sphere'; }); c.querySelectorAll('[data-th]').forEach(function (x) { x.hidden = d.shape !== 'thread'; });
    $('#f2-r').value = d.r; $('#f2-f').value = d.f; $('#f2-a').value = d.a; $('#f2-l').value = d.L;
    $('[data-o="r"]').textContent = d.r.toFixed(2) + ' µm'; $('[data-o="f"]').textContent = d.f.toFixed(2) + '×'; $('[data-o="a"]').textContent = d.a.toFixed(2) + ' µm'; $('[data-o="L"]').textContent = d.L.toFixed(1) + ' µm';
    $('[data-brief]').textContent = 'Brief ' + b.id + ': V ≥ ' + b.vmin.toLocaleString('en-US') + ' µm³, fed at J = 40, q = 30, fits the 250 µm port.';
    var sup = J * k.A, dem = Q * k.V; $('[data-meter]').classList.toggle('bad', !k.fed); $('[data-meter] i').style.width = (100 * sup / (sup + dem)).toFixed(1) + '%';
    $('[data-live]').textContent = 'V = ' + k.V.toFixed(1) + ' µm³ · membrane ' + k.A.toFixed(1) + ' µm² · ' + k.why;
    $('[data-sum]').innerHTML = BRIEFS.map(function (bb, i) { var kk = check(i); return (kk.ok ? '✔ ' : '✘ ') + bb.id + ': ' + kk.A.toFixed(0) + ' µm²'; }).join(' · ');
    draw();
  }
  var drag = null, H0 = { x: 0, y: 0 }, H1 = { x: 0, y: 0 };
  cv.cv.addEventListener('pointerdown', function (e) { var p = cv.pt(e); var d0 = Math.hypot(p.x - H0.x, p.y - H0.y), d1 = Math.hypot(p.x - H1.x, p.y - H1.y); if (Math.min(d0, d1) < 34) { drag = d0 <= d1 ? 0 : 1; cv.cv.setPointerCapture(e.pointerId); } });
  cv.cv.addEventListener('pointermove', function (e) {
    if (drag == null) return; var p = cv.pt(e), d = S.d[S.cur];
    if (d.shape === 'sphere') { if (drag === 0) d.r = clamp((p.x - 300) / 18, 0.5, 10); else d.f = clamp(1 + (380 - p.y) / 120, 1, 2); }
    else { var sc = Math.min(18, 520 / Math.max(d.L, 40)); if (drag === 0) d.a = clamp((210 - p.y) / Math.max(sc * 2, 8), 0.5, 5); else d.L = clamp((p.x - 60) / sc, 5, 300); }
    d.r = Math.round(d.r * 100) / 100; d.f = Math.round(d.f * 100) / 100; d.a = Math.round(d.a * 100) / 100; d.L = Math.round(d.L * 10) / 10; sync();
  });
  cv.cv.addEventListener('pointerup', function () { drag = null; }); cv.cv.addEventListener('pointercancel', function () { drag = null; });
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function draw() {
    var x = cv.ctx, W = cv.W, H = cv.H, d = S.d[S.cur], k = check(S.cur), t = performance.now() / 1000;
    Dr.water(x, W, H, t);
    x.strokeStyle = 'rgba(251,248,241,.6)'; x.setLineDash([8, 6]); x.lineWidth = 2; x.strokeRect(40, 60, 560, 300); x.setLineDash([]);
    Dr.label(x, 'DISPLAY PORT · 250 µm', 44, 54, '#cfe9ea');
    if (d.shape === 'sphere') {
      var R = d.r * 18; Dr.organism(x, 300, 210, R, { core: k.fed ? '#178f86' : '#991b1b', t: t });
      if (d.f > 1) { var pl = Math.round(10 + d.f * 10); x.strokeStyle = '#D97706'; x.lineWidth = 2.5; x.beginPath(); for (var i = 0; i <= 360; i++) { var an = i / 360 * 2 * PI, rr = R + Math.sin(an * pl) * (d.f - 1) * 6; i ? x.lineTo(300 + Math.cos(an) * rr, 210 + Math.sin(an) * rr) : x.moveTo(300 + rr, 210); } x.stroke(); }
      H0 = { x: 300 + R, y: 210 }; H1 = { x: 560, y: 380 - (d.f - 1) * 120 };
      x.strokeStyle = 'rgba(255,255,255,.4)'; x.beginPath(); x.moveTo(560, 380); x.lineTo(560, 260); x.stroke(); Dr.label(x, 'FOLD', 572, 380 - (d.f - 1) * 120 + 4, '#cfe9ea');
    } else {
      var sc = Math.min(18, 520 / Math.max(d.L, 40)), len = d.L * sc, rad = Math.max(3, d.a * Math.max(sc * 2, 8));
      x.fillStyle = k.fed ? '#178f86' : '#991b1b'; x.strokeStyle = '#D97706'; x.lineWidth = 3; x.beginPath(); x.rect(60, 210 - rad, len, rad * 2); x.fill(); x.stroke();
      H0 = { x: 60 + len / 2, y: 210 - rad }; H1 = { x: 60 + len, y: 210 };
      if (sc < 18) Dr.label(x, 'thickness exaggerated for view', 60, 390, '#cfe9ea');
    }
    [H0, H1].forEach(function (h) { x.fillStyle = '#D97706'; x.strokeStyle = '#eaf4f4'; x.lineWidth = 3; x.beginPath(); x.arc(h.x, h.y, 12, 0, 7); x.fill(); x.stroke(); });
    Dr.label(x, 'BRIEF ' + BRIEFS[S.cur].id + ' · ' + (k.ok ? 'MEETS BRIEF' : k.why.toUpperCase()), 16, 26, k.ok ? '#6fdc9e' : '#ff8a85');
  }
  function finish() {
    var r = result();
    var lines = r.checks.map(function (k, i) { return 'Brief ' + BRIEFS[i].id + ': V = ' + k.V.toFixed(0) + ' µm³, membrane ' + k.A.toFixed(0) + ' µm² · ' + k.why; }).join('<br>');
    KIACH.fieldDone(r.stars, R, lines + '<br>Total membrane ' + r.area.toFixed(0) + ' µm² vs par ' + PAR.toFixed(0) + ' µm² (' + ((r.ratio - 1) * 100).toFixed(1) + '% over).', 'Game simplification: thread ends are ignored (A ≈ 2πaL, fair only when L ≫ a, so threads must be at least 10a long) and J, q are uniform everywhere.');
    return r;
  }
  sync();
  window.KIA_FIELD_I2 = {
    set: function (i, o) { for (var k in o) S.d[i][k] = o[k]; S.cur = i; sync(); }, result: result, run: function () { return finish(); }, check: check, PAR: PAR,
    solve: function () { S.d[0] = { shape: 'sphere', r: 3.63, f: 1, a: 2, L: 40 }; S.d[1] = { shape: 'sphere', r: 6.21, f: 1.56, a: 2, L: 60 }; S.d[2] = { shape: 'thread', r: 4, f: 1, a: 2.66, L: 180 }; sync(); return finish(); }
  };
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.field = { hook: 'KIA_FIELD_I2', answer: 'A: sphere r = 3.63 µm (V = 200 µm³, fed since r < 4). B: sphere r = 6.21 µm folded f = 1.56 (≥ r/r_max = 1.55). C: thread a = 2.66 µm (< a_max 2.667), L = 180 µm (V = 4,001 µm³, fits 250). Total ≈ 3,930 µm² vs par 3,900 → ★★★.' };
})();
