/* Keep It Alive · VI.3 · FIELD TRIAL (window.KIA_FIELD_VI3). Half & Shuffled. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Meiosis halving and 2^n independent assortment audit');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* 2n = 12 -> gamete n = 6; 2^6 = 64 combinations; crossing over = Prophase I */
  var WANT_N = 6, WANT_COMBO = 64;
  var tries = 0, stgAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="k3f-n">GAMETE CHROMOSOMES (n)</label><input id="k3f-n" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="k3f-c">ASSORTMENT COMBOS (2ⁿ)</label><input id="k3f-c" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>CROSSING OVER STAGE</label><div class="seg"><button type="button" data-st="p1">PROPHASE I</button><button type="button" data-st="m2">METAPHASE II</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-st]').forEach(function (b) { b.onclick = function () { stgAns = b.getAttribute('data-st'); sync(); }; });
  function sync() { c.querySelectorAll('[data-st]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-st') === stgAns ? 'true' : 'false'); }); draw(); }
  function draw() {
    bg();
    txt('HALF & SHUFFLED AUDIT', 320, 44, '#f2b84b', 18, 'center');
    txt('1. Body cell has 2n = 12 chromosomes (6 homologous pairs).', 36, 108, '#eaf4f4', 16);
    txt('   How many chromosomes are in each gamete (n)?', 36, 136, '#93aeb6', 16);
    txt('2. Independent assortment alone produces 2ⁿ gamete types:', 36, 198, '#eaf4f4', 16);
    txt('   Compute 2⁶ for this organism:', 36, 226, '#93aeb6', 16);
    txt('3. When do homologous chromosomes swap segments?', 36, 288, '#eaf4f4', 16);
    txt('   Selection: ' + (stgAns ? (stgAns === 'p1' ? 'PROPHASE I' : 'METAPHASE II') : '—'), 36, 318, '#3fe0cf', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#k3f-n').value = '6'; c.querySelector('#k3f-c').value = '64'; stgAns = 'p1'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#k3f-n').value), g2 = parseFloat(c.querySelector('#k3f-c').value);
    var n = (isFinite(g1) && Math.abs(g1 - WANT_N) <= 0.2 ? 1 : 0) + (isFinite(g2) && Math.abs(g2 - WANT_COMBO) <= 0.5 ? 1 : 0) + (stgAns === 'p1' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: n = 6 chromosomes, 2⁶ = 64 combinations, crossing over in Prophase I.' : 'Check: 12/2 = 6; 2⁶ = 64; Prophase I.', 'Halve 2n to get n, then raise 2 to the nth power.');
    sync();
  }
  window.KIA_FIELD_VI3 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_VI3', answer: '6; 64; Prophase I.' };
  sync();
})();
