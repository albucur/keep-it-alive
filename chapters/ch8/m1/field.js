/* Keep It Alive · VIII.1 · FIELD TRIAL (window.KIA_FIELD_VIII1). Graticule & Scale. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Graticule calibration and micrograph magnification problem');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  var tries = 0, ceilAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="m1f-w">CELL WIDTH (µm, 8 × 2.5)</label><input id="m1f-w" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="m1f-m">MAGNIFICATION (×, 40 mm / 20 µm)</label><input id="m1f-m" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>WHY BACTERIA HIT CEILING</label><div class="seg"><button type="button" data-ce="sav">SA:V DROPS</button><button type="button" data-ce="lazy">LAZY</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-ce]').forEach(function (b) { b.onclick = function () { ceilAns = b.getAttribute('data-ce'); sync(); }; });
  function sync() { c.querySelectorAll('[data-ce]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-ce') === ceilAns ? 'true' : 'false'); }); draw(); }
  function draw() {
    bg();
    txt('GRATICULE & MAGNIFICATION AUDIT', 320, 44, '#f2b84b', 18, 'center');
    txt('1. Cell spans 8 graticule units (1 unit = 2.5 µm):', 36, 108, '#eaf4f4', 16);
    txt('   Actual width (µm):', 36, 136, '#93aeb6', 16);
    txt('2. Image = 40 mm; actual = 20 µm (1 mm = 1,000 µm):', 36, 198, '#eaf4f4', 16);
    txt('   Magnification M = I / A:', 36, 226, '#93aeb6', 16);
    txt('3. Why do bacteria hit a complexity ceiling?', 36, 288, '#eaf4f4', 16);
    txt('   Selection: ' + (ceilAns ? ceilAns.toUpperCase() : '—'), 36, 318, '#3fe0cf', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#m1f-w').value = '20'; c.querySelector('#m1f-m').value = '2000'; ceilAns = 'sav'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#m1f-w').value), g2 = parseFloat(c.querySelector('#m1f-m').value);
    var n = (isFinite(g1) && Math.abs(g1 - 20) <= 0.1 ? 1 : 0) + (isFinite(g2) && Math.abs(g2 - 2000) <= 5 ? 1 : 0) + (ceilAns === 'sav' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: 20 µm, 2,000×, and outer-membrane SA:V limits energy/gene!' : 'Check: 8×2.5 = 20 µm; 40,000/20 = 2,000×; SA:V drops.', 'Convert mm to µm (×1,000) before dividing.');
    sync();
  }
  window.KIA_FIELD_VIII1 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_VIII1', answer: '20 µm; 2,000×; SA:V drops.' };
  sync();
})();
