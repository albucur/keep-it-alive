/* Keep It Alive · IV.2 · FIELD TRIAL (window.KIA_FIELD_IV2). Action Spectrum Bench. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Action Spectrum Bench');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* Pigment 36 mm / solvent 80 mm = 0.45; ET50 = 5 min -> rate 1/5 = 0.20 min^-1; O2 from H2O */
  var WANT_RF = 0.45, WANT_RATE = 0.20;
  var tries = 0, o2Ans = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="i2f-rf">CHLOROPHYLL a Rf</label><input id="i2f-rf" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="i2f-rt">RATE 1/ET₅₀ (min⁻¹)</label><input id="i2f-rt" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>SOURCE OF O₂</label><div class="seg"><button type="button" data-o2="h2o">WATER (H₂O)</button><button type="button" data-o2="co2">CO₂</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';
  c.querySelectorAll('[data-o2]').forEach(function (b) { b.onclick = function () { o2Ans = b.getAttribute('data-o2'); sync(); }; });
  function sync() { c.querySelectorAll('[data-o2]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-o2') === o2Ans ? 'true' : 'false'); }); draw(); }
  function draw() {
    bg();
    txt('ACTION SPECTRUM BENCH', 320, 44, '#f2b84b', 18, 'center');
    txt('1. Chromatogram: pigment 36 mm · solvent front 80 mm', 40, 108, '#eaf4f4', 16);
    txt('   Compute Rf = d_pigment / d_solvent:', 40, 136, '#93aeb6', 16);
    txt('2. Blue light leaf disks: ET₅₀ = 5 min', 40, 198, '#eaf4f4', 16);
    txt('   Relative rate = 1 / ET₅₀ (min⁻¹):', 40, 226, '#93aeb6', 16);
    txt('3. Ruben & Kamen (1941) ¹⁸O tracer — O₂ comes from:', 40, 288, '#eaf4f4', 16);
    txt('   Selection: ' + (o2Ans ? o2Ans.toUpperCase() : '—'), 40, 318, '#3fe0cf', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#i2f-rf').value = '0.45'; c.querySelector('#i2f-rt').value = '0.20'; o2Ans = 'h2o'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#i2f-rf').value), g2 = parseFloat(c.querySelector('#i2f-rt').value);
    var n = (isFinite(g1) && Math.abs(g1 - WANT_RF) <= 0.02 ? 1 : 0) + (isFinite(g2) && Math.abs(g2 - WANT_RATE) <= 0.02 ? 1 : 0) + (o2Ans === 'h2o' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Bench verified: Rf = 0.45, rate = 0.20 min⁻¹, O₂ split from water.' : 'Check: 36/80 = 0.45; 1/5 = 0.20 min⁻¹; O₂ comes from H₂O.', 'Rf has no unit and lies between 0 and 1.');
    sync();
  }
  window.KIA_FIELD_IV2 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_IV2', answer: '0.45; 0.20 min⁻¹; Water (H₂O).' };
  sync();
})();
