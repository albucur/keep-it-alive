/* Keep It Alive · IV.1 · FIELD TRIAL (window.KIA_FIELD_IV1). Willow Carbon Audit. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Willow Carbon Audit bench');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* 2 oz = 0.125 lb; 0.125 / 164 * 100 = 0.08%; palisade 42 / spongy 14 = 3 */
  var WANT_PCT = 0.08, WANT_RAT = 3.0;
  var tries = 0, srcAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="i1f-pct">SOIL LOSS % OF GAIN</label><input id="i1f-pct" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="i1f-rat">PALISADE : SPONGY</label><input id="i1f-rat" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>CARBON SOURCE</label><div class="seg"><button type="button" data-cs="co2">AIR CO₂</button><button type="button" data-cs="soil">SOIL</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';
  c.querySelectorAll('[data-cs]').forEach(function (b) { b.onclick = function () { srcAns = b.getAttribute('data-cs'); sync(); }; });
  function sync() { c.querySelectorAll('[data-cs]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-cs') === srcAns ? 'true' : 'false'); }); draw(); }
  function draw() {
    bg();
    txt('WILLOW CARBON AUDIT', 320, 44, '#f2b84b', 18, 'center');
    txt('1. Willow +164 lb · Soil −0.125 lb (2 oz)', 40, 108, '#eaf4f4', 16);
    txt('   Soil loss as % of tree gain (2 d.p.):', 40, 136, '#93aeb6', 16);
    txt('2. Chloroplasts: Palisade 42/cell · Spongy 14/cell', 40, 198, '#eaf4f4', 16);
    txt('   Palisade-to-spongy ratio:', 40, 226, '#93aeb6', 16);
    txt('3. Primary source of dry organic carbon:', 40, 288, '#eaf4f4', 16);
    txt('   Selection: ' + (srcAns ? srcAns.toUpperCase() : '—'), 40, 318, '#3fe0cf', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#i1f-pct').value = '0.08'; c.querySelector('#i1f-rat').value = '3'; srcAns = 'co2'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#i1f-pct').value), g2 = parseFloat(c.querySelector('#i1f-rat').value);
    var n = (isFinite(g1) && Math.abs(g1 - WANT_PCT) <= 0.02 ? 1 : 0) + (isFinite(g2) && Math.abs(g2 - WANT_RAT) <= 0.2 ? 1 : 0) + (srcAns === 'co2' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Audit verified: 0.08% soil loss, 3× palisade density, carbon from atmospheric CO₂.' : 'Check: (0.125/164)×100 = 0.08%; 42/14 = 3; air CO₂.', 'Convert 2 oz to 0.125 lb first.');
    sync();
  }
  window.KIA_FIELD_IV1 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_IV1', answer: '0.08%; 3; Air CO₂.' };
  sync();
})();
