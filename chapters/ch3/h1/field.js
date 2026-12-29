/* Keep It Alive · III.1 · FIELD TRIAL (window.KIA_FIELD_III1). Night Watch Ledger. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Night Watch Ledger bench');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* Deterministic problem: 216 g ice melted for 8 g CO2 -> 27 g/g; capillary radius 1 mm moves 30 mm in 3 min -> 31.42 mm3/min; soda lime absorbs CO2 */
  var WANT_RATIO = 27.0, WANT_RATE = Math.PI * 1 * 1 * 30 / 3;
  var tries = 0, trapAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="f1-rat">ICE / g CO₂ (g/g)</label><input id="f1-rat" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="f1-vol">O₂ RATE (mm³/min)</label><input id="f1-vol" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>SODA LIME ROLE</label><div class="seg"><button type="button" data-sl="co2">ABSORBS CO₂</button><button type="button" data-sl="o2">MAKES O₂</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-sl]').forEach(function (b) { b.onclick = function () { trapAns = b.getAttribute('data-sl'); sync(); }; });
  function sync() {
    c.querySelectorAll('[data-sl]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-sl') === trapAns ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('NIGHT WATCH LEDGER', 320, 44, '#f2b84b', 18, 'center');
    txt('1. Calorimeter log: 216 g ice melted for 8 g CO₂', 40, 108, '#eaf4f4', 16);
    txt('   Find meltwater per gram of CO₂.', 40, 136, '#93aeb6', 16);
    txt('2. Respirometer (r = 1 mm): drop moves 30 mm in 3 min', 40, 198, '#eaf4f4', 16);
    txt('   Volume rate = π·r²·d / t  (mm³/min)', 40, 226, '#93aeb6', 16);
    txt('3. Why does soda lime sit inside the tube?', 40, 288, '#eaf4f4', 16);
    txt('   Selection: ' + (trapAns ? trapAns.toUpperCase() : '—'), 40, 318, '#3fe0cf', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#f1-rat').value = '27'; c.querySelector('#f1-vol').value = WANT_RATE.toFixed(2); trapAns = 'co2'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#f1-rat').value), g2 = parseFloat(c.querySelector('#f1-vol').value);
    var ok1 = isFinite(g1) && Math.abs(g1 - WANT_RATIO) <= 0.5;
    var ok2 = isFinite(g2) && Math.abs(g2 - WANT_RATE) <= 1.0;
    var ok3 = trapAns === 'co2';
    var n = (ok1 ? 1 : 0) + (ok2 ? 1 : 0) + (ok3 ? 1 : 0);
    var stars = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(stars, R, n === 3 ? 'Ledger verified: 27 g/g CO₂, 31.42 mm³/min O₂ uptake, and soda lime absorbs CO₂.' : 'Check: 216/8 = 27 g/g; π·1²·30/3 = 31.42 mm³/min; soda lime absorbs CO₂.', 'Compare heat per gram of CO₂, and convert capillary distance to volume with πr².');
    sync();
  }
  window.KIA_FIELD_III1 = { solve: function () { solve(true); }, wantRatio: WANT_RATIO, wantRate: WANT_RATE };
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.field = { hook: 'KIA_FIELD_III1', answer: '27 g/g CO₂; 31.42 mm³/min; soda lime absorbs CO₂.' };
  sync();
})();
