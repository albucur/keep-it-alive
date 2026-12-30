/* Keep It Alive · VIII.3 · FIELD TRIAL (window.KIA_FIELD_VIII3). Cell Postal Service. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Compartmentalisation pH difference and Palade secretory pathway');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  var tries = 0, rtAns = null, plAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="m3f-ph">ΔpH (CYTOSOL 7.2 − LYSO 4.8)</label><input id="m3f-ph" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>PALADE EXPORT ROUTE</label><div class="seg"><button type="button" data-rt="ok">ER → GOLGI → VES</button><button type="button" data-rt="bad">LYSO → NUC</button></div></div>' +
    '<div class="ctrl-row"><label>PLANT-ONLY EXTRAS</label><div class="seg"><button type="button" data-pl="plant">WALL+CHLORO+VAC</button><button type="button" data-pl="mito">MITO+RIBO</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-rt]').forEach(function (b) { b.onclick = function () { rtAns = b.getAttribute('data-rt'); sync(); }; });
  c.querySelectorAll('[data-pl]').forEach(function (b) { b.onclick = function () { plAns = b.getAttribute('data-pl'); sync(); }; });
  function sync() {
    c.querySelectorAll('[data-rt]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-rt') === rtAns ? 'true' : 'false'); });
    c.querySelectorAll('[data-pl]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-pl') === plAns ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('CELL POSTAL SERVICE & COMPARTMENTS', 320, 44, '#5be08c', 18, 'center');
    txt('1. Cytosol is pH 7.2; lysosome lumen is pH 4.8. Compute ΔpH:', 36, 114, '#eaf4f4', 16);
    txt('2. Palade (1974 Nobel) secretory protein export order:', 36, 184, '#eaf4f4', 16);
    txt('   Selection: ' + (rtAns === 'ok' ? 'ROUGH ER → GOLGI → VESICLES' : rtAns ? 'LYSO → NUC' : '—'), 36, 214, '#3fe0cf', 16);
    txt('3. Structures found in plant cells but NOT animal cells:', 36, 278, '#eaf4f4', 16);
    txt('   Selection: ' + (plAns === 'plant' ? 'WALL + CHLOROPLASTS + VACUOLE' : plAns ? 'MITO + RIBO' : '—'), 36, 308, '#f2b84b', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#m3f-ph').value = '2.4'; rtAns = 'ok'; plAns = 'plant'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#m3f-ph').value);
    var n = (isFinite(g1) && Math.abs(g1 - 2.4) <= 0.05 ? 1 : 0) + (rtAns === 'ok' ? 1 : 0) + (plAns === 'plant' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: ΔpH = 2.4, Rough ER → Golgi → Vesicles, Wall + Chloroplasts + Vacuole!' : 'Check: 7.2 − 4.8 = 2.4; ER → Golgi → Vesicles; Wall + Chloroplasts + Vacuole.', 'Compartments isolate local chemistry.');
    sync();
  }
  window.KIA_FIELD_VIII3 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_VIII3', answer: '2.4; Rough ER → Golgi → Vesicles; Wall + Chloroplasts + Vacuole.' };
  sync();
})();
