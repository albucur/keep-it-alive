/* Keep It Alive · VII.1 · FIELD TRIAL (window.KIA_FIELD_VII1). Punnett & Chi-Square. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Punnett expected counts and chi-square test');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* N=400, Pp x Pp -> E_purple=300, E_yellow=100; Obs 308 P, 92 Y -> chi2 = 64/300 + 64/100 = 0.2133 + 0.64 = 0.85; fits 3:1 */
  var WANT_EY = 100, WANT_CHI = 0.85;
  var tries = 0, fitAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="l1f-ey">EXPECTED YELLOW (of 400)</label><input id="l1f-ey" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="l1f-ch">CHI-SQUARE χ² (2 d.p.)</label><input id="l1f-ch" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>FITS 3:1? (crit 3.84)</label><div class="seg"><button type="button" data-ft="yes">YES (FITS)</button><button type="button" data-ft="no">NO (REJECT)</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-ft]').forEach(function (b) { b.onclick = function () { fitAns = b.getAttribute('data-ft'); sync(); }; });
  function sync() { c.querySelectorAll('[data-ft]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-ft') === fitAns ? 'true' : 'false'); }); draw(); }
  function draw() {
    bg();
    txt('PUNNETT & CHI-SQUARE AUDIT', 320, 44, '#f2b84b', 18, 'center');
    txt('1. Pp × Pp cob (N = 400): Observed 308 Purple, 92 Yellow.', 36, 108, '#eaf4f4', 16);
    txt('   Expected Yellow count (1/4 of 400):', 36, 136, '#93aeb6', 16);
    txt('2. Compute χ² = (308−300)²/300 + (92−100)²/100:', 36, 198, '#eaf4f4', 16);
    txt('   Value to 2 decimal places:', 36, 226, '#93aeb6', 16);
    txt('3. Critical value (df=1, p=0.05) = 3.84. Does cob fit 3:1?', 36, 288, '#eaf4f4', 16);
    txt('   Selection: ' + (fitAns ? fitAns.toUpperCase() : '—'), 36, 318, '#3fe0cf', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#l1f-ey').value = '100'; c.querySelector('#l1f-ch').value = '0.85'; fitAns = 'yes'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#l1f-ey').value), g2 = parseFloat(c.querySelector('#l1f-ch').value);
    var n = (isFinite(g1) && Math.abs(g1 - WANT_EY) <= 0.5 ? 1 : 0) + (isFinite(g2) && Math.abs(g2 - WANT_CHI) <= 0.03 ? 1 : 0) + (fitAns === 'yes' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: E_yellow = 100, χ² = 0.85 (< 3.84), cob fits 3:1!' : 'Check: 400/4 = 100; 64/300 + 64/100 = 0.85 < 3.84 → YES.', 'Remember χ² = Σ(O−E)²/E.');
    sync();
  }
  window.KIA_FIELD_VII1 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_VII1', answer: '100; 0.85; Yes (fits 3:1).' };
  sync();
})();
