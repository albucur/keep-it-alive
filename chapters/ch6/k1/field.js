/* Keep It Alive · VI.1 · FIELD TRIAL (window.KIA_FIELD_VI1). Mitotic Index. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Mitotic index and metaphase duration audit');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* 50 dividing / 200 total = 25%; metaphase 10/200 * 24h = 1.2 h; purpose = exact copy per daughter */
  var WANT_MI = 25, WANT_META = 1.2;
  var tries = 0, purAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="k1f-mi">MITOTIC INDEX (%)</label><input id="k1f-mi" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="k1f-mt">METAPHASE TIME (h)</label><input id="k1f-mt" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>WHY ALIGN AT METAPHASE?</label><div class="seg"><button type="button" data-pr="exact">1 COPY EACH</button><button type="button" data-pr="random">RANDOM SPLIT</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-pr]').forEach(function (b) { b.onclick = function () { purAns = b.getAttribute('data-pr'); sync(); }; });
  function sync() { c.querySelectorAll('[data-pr]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-pr') === purAns ? 'true' : 'false'); }); draw(); }
  function draw() {
    bg();
    txt('MITOTIC INDEX AUDIT', 320, 44, '#f2b84b', 18, 'center');
    txt('1. Meristem count: 50 dividing out of 200 total cells.', 36, 108, '#eaf4f4', 16);
    txt('   Compute Mitotic Index (%):', 36, 136, '#93aeb6', 16);
    txt('2. Total cell cycle = 24 h; 10 of 200 cells are in metaphase.', 36, 198, '#eaf4f4', 16);
    txt('   Estimated metaphase duration (hours):', 36, 226, '#93aeb6', 16);
    txt('3. Why must chromosomes line up at the metaphase equator?', 36, 288, '#eaf4f4', 16);
    txt('   Selection: ' + (purAns ? (purAns === 'exact' ? '1 COPY EACH DAUGHTER' : 'RANDOM SPLIT') : '—'), 36, 318, '#3fe0cf', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#k1f-mi').value = '25'; c.querySelector('#k1f-mt').value = '1.2'; purAns = 'exact'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#k1f-mi').value), g2 = parseFloat(c.querySelector('#k1f-mt').value);
    var n = (isFinite(g1) && Math.abs(g1 - WANT_MI) <= 0.5 ? 1 : 0) + (isFinite(g2) && Math.abs(g2 - WANT_META) <= 0.1 ? 1 : 0) + (purAns === 'exact' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: MI = 25%, metaphase = 1.2 h, alignment ensures 1 copy per daughter.' : 'Check: (50/200)×100 = 25%; (10/200)×24 = 1.2 h; 1 copy each.', 'Duration = (stage count / total) × cycle length.');
    sync();
  }
  window.KIA_FIELD_VI1 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_VI1', answer: '25%; 1.2 h; 1 copy each.' };
  sync();
})();
