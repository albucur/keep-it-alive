/* Keep It Alive · I.3 · FIELD TRIAL · STORM, THEN SUN (window.KIA_FIELD_I3). Timeline drag-and-drop; salt is conserved: C = osmoles / volume. */
(function () {
  'use strict';
  var C = KIACH.cfg, Dr = KIA_DRAW, el = KIACH.el;
  var V0 = 1000, OSM0 = 1000, RAIN_H = 9, RAIN = 600, BRINE_C = 3.0, BLOCK = 50, EVAP = 75, SUN0 = 12, END = 18, START = 6, DT = 0.05;
  var CIN = 1.00, TEAR = Math.pow(1.04, 1.5), LO = CIN / TEAR, HI = CIN / 0.90, KA = 0.02 * 4 * Math.PI * 25, PUMP = 1.5, PUMP_HOURS = 1;
  var S = { brine: {}, canopy: null, pumps: 0, move: false, trace: [], res: null };
  function cLow(p) { return CIN - p * PUMP / KA; }
  function simulate() {
    var V = V0, osm = OSM0, used = 0, trace = [], fail = null, moved = false, h = START, applied = {};
    for (var t = START; t <= END + 1e-9; t = Math.round((t + DT) * 1000) / 1000) {
      var hr = Math.floor(t + 1e-9);
      if (!applied[hr] && Math.abs(t - hr) < 1e-9) {
        applied[hr] = 1;
        if (hr === RAIN_H) V += RAIN;
        var b = S.brine[hr] || 0; V += b * BLOCK; osm += b * BLOCK * BRINE_C;
      }
      var c = osm / V; trace.push({ t: t, c: c, V: V });
      if (!fail && !moved) {
        if (c < LO - 1e-9) { if (S.pumps > 0 && c >= cLow(S.pumps) && used < PUMP_HOURS - 1e-9) used += DT; else fail = { t: t, why: c < cLow(S.pumps) || !S.pumps ? 'cells tore: outside ' + c.toFixed(3) + ' osmol/L is below the tear limit 0.943' : 'pumps ran out of credit after ' + PUMP_HOURS + ' h' }; }
        else if (c > HI + 1e-9) fail = { t: t, why: 'cells shrivelled: outside ' + c.toFixed(3) + ' osmol/L is above 1.111' };
        if (fail && S.move) { moved = true; fail.moved = true; }
      }
      if (t >= SUN0 && t < END) { var rate = (S.canopy != null && t >= S.canopy) ? EVAP / 2 : EVAP; V -= rate * DT; }
    }
    var brineL = Object.keys(S.brine).reduce(function (s, k) { return s + S.brine[k] * BLOCK; }, 0);
    var survived = !fail || moved;
    var allAtStorm = brineL === 250 && (S.brine[RAIN_H] || 0) === 5;
    var stars = !survived ? 0 : moved ? 1 : (brineL <= 250 ? (allAtStorm && S.canopy != null && S.canopy <= 13 && used === 0 ? 3 : 2) : 1);
    return { survived: survived, moved: moved, fail: fail, brineL: brineL, pumpHours: used, canopy: S.canopy, stars: stars, trace: trace, cAfterRain: trace.filter(function (p) { return p.t === RAIN_H; }).pop().c };
  }
  var R = KIACH.fieldShell({ fx: 'exp' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'A day at the outer tide pools: rain at 09:00, sun from noon; the graph tracks pool salinity against the safe band');
  var c = el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML = '<div class="ctrl-lbl">DRAG ONTO THE TIMELINE</div><div class="ctrl-row"><span data-brine>▣ BRINE 50 L · 3.0 osmol/L</span><span data-canopy>☂ SHADE CANOPY</span></div>' +
    '<div data-slots style="display:grid;grid-template-columns:repeat(auto-fill,minmax(4.6rem,1fr));gap:.35rem;margin-top:.5rem"></div>' +
    '<div class="ctrl-row" style="margin-top:.6rem"><label>PUMPS/TRAY</label><span class="stepper"><button type="button" class="btn ghost small" data-p="-1" aria-label="Fewer pumps">−</button><output data-o="p">0</output><button type="button" class="btn ghost small" data-p="1" aria-label="More pumps">+</button></span></div>' +
    '<label class="switch" style="color:var(--amber)"><input type="checkbox" data-move> <span>ARM EMERGENCY MOVE TO REEF TANK (costs a star)</span></label>' +
    '<p class="readout" data-sum></p><div class="ctrl-row"><button type="button" class="btn teal" data-run>RUN THE DAY</button><button type="button" class="btn ghost" data-reset>RESET</button></div>';
  var slots = c.querySelector('[data-slots]');
  for (var h = START; h < END; h++) { var z = el('div', 'drop-zone'); z.setAttribute('data-h', h); z.style.flexDirection = 'column'; z.style.minHeight = '64px'; slots.appendChild(z); }
  function zones() { return [].slice.call(slots.querySelectorAll('[data-h]')); }
  KIACH.dragDrop(c.querySelector('[data-brine]'), zones, function (z) { if (z) { var hh = +z.getAttribute('data-h'); S.brine[hh] = Math.min(8, (S.brine[hh] || 0) + 1); sync(); } });
  KIACH.dragDrop(c.querySelector('[data-canopy]'), zones, function (z) { if (z) { var hh = +z.getAttribute('data-h'); if (hh < SUN0) { KIACH.toast('The canopy only matters once the sun is up (from 12:00).'); return; } S.canopy = hh; sync(); } });
  slots.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var hh = +b.getAttribute('data-hh'); if (b.hasAttribute('data-rb')) { S.brine[hh] = Math.max(0, (S.brine[hh] || 0) - 1); } if (b.hasAttribute('data-rc')) S.canopy = null; sync(); });
  c.querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () { S.pumps = Math.max(0, Math.min(4, S.pumps + (+b.getAttribute('data-p')))); sync(); }; });
  c.querySelector('[data-move]').onchange = function () { S.move = this.checked; sync(); };
  c.querySelector('[data-run]').onclick = function () { runUI(); };
  c.querySelector('[data-reset]').onclick = function () { S.brine = {}; S.canopy = null; S.pumps = 0; S.move = false; c.querySelector('[data-move]').checked = false; R.res.hidden = true; prog = 1; sync(); };
  function sync() {
    zones().forEach(function (z) {
      var hh = +z.getAttribute('data-h'), b = S.brine[hh] || 0, lab = (hh < 10 ? '0' : '') + hh + ':00' + (hh === RAIN_H ? ' ⛈' : hh >= SUN0 ? ' ☀' : '');
      var hhtml = '<span>' + lab + '</span>';
      if (b) hhtml += '<button type="button" class="btn ghost small" data-rb data-hh="' + hh + '" aria-label="Remove a brine block at ' + lab + '">▣×' + b + '</button>';
      if (S.canopy === hh) hhtml += '<button type="button" class="btn ghost small" data-rc data-hh="' + hh + '" aria-label="Remove the canopy">☂</button>';
      z.innerHTML = hhtml;
    });
    c.querySelector('[data-o="p"]').textContent = S.pumps;
    var r = simulate(); S.res = r;
    c.querySelector('[data-sum]').textContent = 'Brine ' + r.brineL + ' L · canopy ' + (S.canopy != null ? S.canopy + ':00' : 'none') + ' · after the rain: ' + r.cAfterRain.toFixed(3) + ' osmol/L (safe 0.943–1.111)';
    draw();
  }
  var prog = 1, anim = null;
  function runUI() { if (anim) return; var t0 = performance.now(); (function f(now) { prog = Math.min(1, (now - t0) / 3000); draw(); if (prog < 1) anim = requestAnimationFrame(f); else { anim = null; finish(); } })(t0); }
  function finish() {
    var r = simulate(); S.res = r; prog = 1; draw();
    var summary = r.survived ? (r.moved ? 'Saved by the emergency move at ' + r.fail.t.toFixed(2) + ' h (' + r.fail.why + ').' : 'The tray made it to sunset.') : 'Failed at ' + fmtH(r.fail.t) + ': ' + r.fail.why + '.';
    summary += '<br>Brine used: ' + r.brineL + ' L (par 250 L) · canopy ' + (r.canopy != null ? r.canopy + ':00' : 'never') + ' · pump credit used ' + r.pumpHours.toFixed(2) + ' h.';
    KIACH.fieldDone(r.stars, R, summary, 'Game simplification: the pool mixes instantly, the cells sit at ideal equilibrium with the pool (V/V₀ = C<sub>in</sub>/C<sub>out</sub>), rain is pure water and evaporation removes water only.');
    return r;
  }
  function fmtH(t) { var hh = Math.floor(t), mm = Math.round((t - hh) * 60); return (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm; }
  function draw() {
    var x = cv.ctx, W = cv.W, H = cv.H, r = S.res || simulate(), tr = r.trace, t = performance.now() / 1000;
    var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f6c77a'); g.addColorStop(0.5, '#e9a55d'); g.addColorStop(1, '#0c2630'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    var gx = 50, gy = 40, gw = 560, gh = 210, X = function (tt) { return gx + (tt - START) / (END - START) * gw; }, Y = function (cc) { return gy + gh - (cc - 0.5) / 0.8 * gh; };
    x.fillStyle = 'rgba(3, 15, 20,.55)'; x.fillRect(gx, gy, gw, gh);
    x.fillStyle = 'rgba(16,185,129,.25)'; x.fillRect(gx, Y(HI), gw, Y(LO) - Y(HI));
    Dr.label(x, '1.111', gx - 4, Y(HI) + 4, '#cfe9ea', 'right'); Dr.label(x, '0.943', gx - 4, Y(LO) + 4, '#cfe9ea', 'right');
    for (var hh = START; hh <= END; hh += 3) Dr.label(x, hh + ':00', X(hh), gy + gh + 16, '#eaf4f4', 'center');
    var n = Math.max(2, Math.round(tr.length * prog));
    x.strokeStyle = '#FBBF24'; x.lineWidth = 3; x.beginPath();
    for (var i = 0; i < n; i++) { var p = tr[i], px = X(p.t), py = Y(Math.max(0.5, Math.min(1.3, p.c))); i ? x.lineTo(px, py) : x.moveTo(px, py); }
    x.stroke();
    var cur = tr[n - 1]; Dr.label(x, 'C = ' + cur.c.toFixed(3) + ' osmol/L · pool ' + Math.round(cur.V) + ' L', gx + 6, gy + 18);
    var lvl = Math.max(0.2, Math.min(1, cur.V / 2000)); x.fillStyle = '#1b6f7d'; x.fillRect(gx, H - 30 - lvl * 90, gw, lvl * 90); x.fillStyle = '#c9b48a'; x.fillRect(0, H - 30, W, 30);
    var ok = cur.c >= LO - 1e-9 && cur.c <= HI + 1e-9;
    for (var k = 0; k < 6; k++) Dr.organism(x, gx + 60 + k * 90, H - 60, 16 * Math.cbrt(Math.max(0.85, Math.min(1.08, CIN / cur.c))), { t: t, n: 4, core: ok ? '#178f86' : '#991b1b' });
    if (cur.t >= RAIN_H && cur.t < RAIN_H + 1) for (var d = 0; d < 30; d++) { x.strokeStyle = 'rgba(200,230,255,.8)'; x.beginPath(); var rx = (d * 23 + t * 200) % W, ry = (d * 47 + t * 400) % 200; x.moveTo(rx, ry); x.lineTo(rx - 3, ry + 10); x.stroke(); }
    if (S.canopy != null) { x.fillStyle = 'rgba(3, 15, 20,.6)'; x.fillRect(X(S.canopy), gy - 10, X(END) - X(S.canopy), 8); Dr.label(x, 'CANOPY', X(S.canopy) + 4, gy - 14, '#0c2630'); }
  }
  sync();
  window.KIA_FIELD_I3 = {
    setBrine: function (m) { S.brine = Object.assign({}, m); sync(); }, setCanopy: function (h) { S.canopy = h; sync(); }, setPumps: function (p) { S.pumps = p; sync(); }, setMove: function (on) { S.move = !!on; sync(); },
    simulate: simulate, run: function () { return finish(); },
    solve: function () { S.brine = {}; S.brine[RAIN_H] = 5; S.canopy = 13; S.pumps = 0; S.move = false; sync(); return finish(); },
    constants: { V0: V0, OSM0: OSM0, RAIN: RAIN, BRINE_C: BRINE_C, BLOCK: BLOCK, EVAP: EVAP, LO: LO, HI: HI }
  };
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.field = { hook: 'KIA_FIELD_I3', answer: 'Five brine blocks (250 L) at 09:00 with the storm: (1000 + 3·250)/(1600 + 250) = 0.946 ≥ 0.943. Canopy up at 13:00: evaporation 75 + 5·37.5 = 262.5 L ≤ 275 L → ★★★ (no pumps, no move).' };
})();
