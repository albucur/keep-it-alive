/* Keep It Alive · X.1 · FIELD TRIAL (window.KIA_FIELD_X1). Square-Cube Audit. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, '3 cm agar cube surface area, volume, and SA:V calculation');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  var tries = 0;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="o1f-sa">SURFACE AREA (cm², 6 × 3²)</label><input id="o1f-sa" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="o1f-v">VOLUME (cm³, 3³)</label><input id="o1f-v" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="o1f-r">SA:V RATIO (cm⁻¹, SA / V)</label><input id="o1f-r" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  function draw() {
    bg();
    txt('SQUARE-CUBE AUDIT · 3 cm AGAR CUBE', 320, 44, '#f2b84b', 18, 'center');
    txt('For a cube of side length L = 3 cm:', 36, 112, '#eaf4f4', 16);
    txt('1. Surface area SA = 6 × L² (cm²):', 36, 168, '#3fe0cf', 16);
    txt('2. Volume V = L³ (cm³):', 36, 224, '#3fe0cf', 16);
    txt('3. Ratio SA:V = 6 / L (cm⁻¹):', 36, 280, '#5be08c', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#o1f-sa').value = '54'; c.querySelector('#o1f-v').value = '27'; c.querySelector('#o1f-r').value = '2'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#o1f-sa').value), g2 = parseFloat(c.querySelector('#o1f-v').value), g3 = parseFloat(c.querySelector('#o1f-r').value);
    var n = (Math.abs(g1 - 54) <= 0.1 ? 1 : 0) + (Math.abs(g2 - 27) <= 0.1 ? 1 : 0) + (Math.abs(g3 - 2) <= 0.05 ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: SA = 54 cm², V = 27 cm³, SA:V = 2 cm⁻¹!' : 'Check: 6×9 = 54; 3³ = 27; 54/27 = 2.', 'Use SA = 6L² and V = L³.');
    draw();
  }
  window.KIA_FIELD_X1 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_X1', answer: '54 cm²; 27 cm³; 2 cm⁻¹.' };
  draw();
})();
