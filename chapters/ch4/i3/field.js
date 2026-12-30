/* Keep It Alive · IV.3 · FIELD TRIAL (window.KIA_FIELD_IV3). Limiting Factors Trace. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Limiting Factors Trace');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* Plateau at 14 bubbles/min for 15 min -> 210 bubbles; limiting factor = CO2 */
  var WANT_TOT = 210, WANT_PER = 14;
  var tries = 0, limAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="i3f-r">PLATEAU RATE (/min)</label><input id="i3f-r" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="i3f-t">TOTAL IN 15 MIN</label><input id="i3f-t" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>LIMITING FACTOR</label><div class="seg"><button type="button" data-lf="co2">LOW CO₂</button><button type="button" data-lf="light">LIGHT</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';
  c.querySelectorAll('[data-lf]').forEach(function (b) { b.onclick = function () { limAns = b.getAttribute('data-lf'); sync(); }; });
  function sync() { c.querySelectorAll('[data-lf]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lf') === limAns ? 'true' : 'false'); }); draw(); }
  function draw() {
    bg();
    txt('LIMITING FACTORS TRACE', 320, 44, '#f2b84b', 18, 'center');
    txt('Lamp doubled (500 → 1000 lx), temp 25 °C, CO₂ 0.02%:', 40, 102, '#eaf4f4', 16);
    txt('Output stayed flat at 14 O₂ bubbles/min.', 40, 130, '#3fe0cf', 16);
    txt('1. Plateau rate (bubbles/min):', 40, 188, '#93aeb6', 16);
    txt('2. Total bubbles in 15 min at plateau:', 40, 232, '#93aeb6', 16);
    txt('3. Active limiting factor on the flat plateau:', 40, 286, '#eaf4f4', 16);
    txt('   Selection: ' + (limAns ? limAns.toUpperCase() : '—'), 40, 316, '#3fe0cf', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#i3f-r').value = '14'; c.querySelector('#i3f-t').value = '210'; limAns = 'co2'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#i3f-r').value), g2 = parseFloat(c.querySelector('#i3f-t').value);
    var n = (isFinite(g1) && Math.abs(g1 - WANT_PER) <= 0.5 ? 1 : 0) + (isFinite(g2) && Math.abs(g2 - WANT_TOT) <= 2 ? 1 : 0) + (limAns === 'co2' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Trace verified: 14/min plateau, 210 bubbles in 15 min, bottleneck = low CO₂.' : 'Check: 14/min; 14×15 = 210; doubling light had no effect, so CO₂ is limiting.', 'A flat plateau while light increases means light is no longer limiting.');
    sync();
  }
  window.KIA_FIELD_IV3 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_IV3', answer: '14/min; 210 bubbles; Low CO₂.' };
  sync();
})();
