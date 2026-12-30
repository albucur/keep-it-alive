/* Keep It Alive · X.2 · FIELD TRIAL (window.KIA_FIELD_X2). Countercurrent Check. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Countercurrent gill exchange and moist internal alveoli audit');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  var tries = 0, whyAns = null, lngAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="o2f-c">CONCURRENT FLOW MAX CAP (%)</label><input id="o2f-c" class="inp" type="text" inputmode="numeric" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>WHY COUNTERCURRENT WINS</label><div class="seg"><button type="button" data-wy="grad">KEEPS ΔO₂ FULL LENGTH</button><button type="button" data-wy="warm">BOILS WATER</button></div></div>' +
    '<div class="ctrl-row"><label>WHY LAND LUNGS ARE INTERNAL</label><div class="seg"><button type="button" data-lg="moist">STAY MOIST</button><button type="button" data-lg="dark">NEED DARKNESS</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-wy]').forEach(function (b) { b.onclick = function () { whyAns = b.getAttribute('data-wy'); sync(); }; });
  c.querySelectorAll('[data-lg]').forEach(function (b) { b.onclick = function () { lngAns = b.getAttribute('data-lg'); sync(); }; });
  function sync() {
    c.querySelectorAll('[data-wy]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-wy') === whyAns ? 'true' : 'false'); });
    c.querySelectorAll('[data-lg]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lg') === lngAns ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('GAS EXCHANGE & COUNTERCURRENT AUDIT', 320, 44, '#3fe0cf', 18, 'center');
    txt('1. Hard % extraction cap for same-direction (concurrent) flow:', 36, 114, '#eaf4f4', 16);
    txt('2. Why does countercurrent extract ~80% O₂?', 36, 184, '#eaf4f4', 16);
    txt('   Selection: ' + (whyAns === 'grad' ? 'KEEPS ΔO₂ FULL LENGTH' : whyAns ? 'BOILS WATER' : '—'), 36, 214, '#5be08c', 16);
    txt('3. Why do land vertebrates keep alveoli inside the body?', 36, 278, '#eaf4f4', 16);
    txt('   Selection: ' + (lngAns === 'moist' ? 'STAY MOIST' : lngAns ? 'NEED DARKNESS' : '—'), 36, 308, '#f2b84b', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#o2f-c').value = '50'; whyAns = 'grad'; lngAns = 'moist'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#o2f-c').value);
    var n = (g1 === 50 ? 1 : 0) + (whyAns === 'grad' ? 1 : 0) + (lngAns === 'moist' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: 50% concurrent cap, full-length ΔO₂ gradient, internal moist alveoli!' : 'Check: 50% cap, keeps ΔO₂ full length, stay moist.', 'Gases must dissolve in water before diffusing.');
    sync();
  }
  window.KIA_FIELD_X2 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_X2', answer: '50%; Keeps ΔO₂ full length; Stay moist.' };
  sync();
})();
