/* Keep It Alive · VI.2 · FIELD TRIAL (window.KIA_FIELD_VI2). Runaway Division. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Unchecked division doubling and checkpoint mechanism audit');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* 1 cell -> 5 doublings = 2^5 = 32 cells; protein = cyclins; fail-safe = apoptosis */
  var WANT_CELLS = 32;
  var tries = 0, proAns = null, safeAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="k2f-c">CELLS AFTER 5 DOUBLINGS</label><input id="k2f-c" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>CYCLE-DRIVING PROTEINS</label><div class="seg"><button type="button" data-pr="cyclins">CYCLINS</button><button type="button" data-pr="amylases">AMYLASES</button></div></div>' +
    '<div class="ctrl-row"><label>UNFIXABLE DAMAGE EXIT</label><div class="seg"><button type="button" data-sf="apoptosis">APOPTOSIS</button><button type="button" data-sf="faster">DIVIDE FASTER</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-pr]').forEach(function (b) { b.onclick = function () { proAns = b.getAttribute('data-pr'); sync(); }; });
  c.querySelectorAll('[data-sf]').forEach(function (b) { b.onclick = function () { safeAns = b.getAttribute('data-sf'); sync(); }; });
  function sync() {
    c.querySelectorAll('[data-pr]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-pr') === proAns ? 'true' : 'false'); });
    c.querySelectorAll('[data-sf]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-sf') === safeAns ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('RUNAWAY DIVISION AUDIT', 320, 44, '#f2b84b', 18, 'center');
    txt('1. A checkpoint-broken cell divides 5 times (2⁵):', 36, 108, '#eaf4f4', 16);
    txt('   Total tumour cells formed from 1 starting cell:', 36, 136, '#93aeb6', 16);
    txt('2. Proteins that rise and fall to drive cell-cycle gates:', 36, 198, '#eaf4f4', 16);
    txt('   Selection: ' + (proAns ? proAns.toUpperCase() : '—'), 36, 228, '#3fe0cf', 16);
    txt('3. Orderly self-destruction when DNA cannot be repaired:', 36, 288, '#eaf4f4', 16);
    txt('   Selection: ' + (safeAns ? safeAns.toUpperCase() : '—'), 36, 318, '#5be08c', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#k2f-c').value = '32'; proAns = 'cyclins'; safeAns = 'apoptosis'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#k2f-c').value);
    var n = (isFinite(g1) && Math.abs(g1 - WANT_CELLS) <= 0.5 ? 1 : 0) + (proAns === 'cyclins' ? 1 : 0) + (safeAns === 'apoptosis' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: 2⁵ = 32 cells, cyclins drive the cycle, apoptosis clears unfixable damage.' : 'Check: 2⁵ = 32 cells; cyclins; apoptosis.', 'Compute 2×2×2×2×2.');
    sync();
  }
  window.KIA_FIELD_VI2 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_VI2', answer: '32; Cyclins; Apoptosis.' };
  sync();
})();
