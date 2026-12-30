/* Keep It Alive · VII.4 · FIELD TRIAL (window.KIA_FIELD_VII4). ABO & Polygenic. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'ABO blood-group cross and polygenic step count audit');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* k=4 additive genes -> 2k+1 = 9 classes; AB x O -> A or B only; pink x pink -> 1:2:1 (red & white return) */
  var WANT_CLS = 9;
  var tries = 0, aboAns = null, pinkAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="l4f-k">CLASSES FOR k=4 (2k+1)</label><input id="l4f-k" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>TYPE AB × TYPE O KIDS</label><div class="seg"><button type="button" data-ab="aorb">A OR B ONLY</button><button type="button" data-ab="abo">AB OR O ONLY</button></div></div>' +
    '<div class="ctrl-row"><label>PINK × PINK F₂ PROVES</label><div class="seg"><button type="button" data-pk="packets">DISCRETE PACKETS</button><button type="button" data-pk="paint">PAINT BLENDING</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-ab]').forEach(function (b) { b.onclick = function () { aboAns = b.getAttribute('data-ab'); sync(); }; });
  c.querySelectorAll('[data-pk]').forEach(function (b) { b.onclick = function () { pinkAns = b.getAttribute('data-pk'); sync(); }; });
  function sync() {
    c.querySelectorAll('[data-ab]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-ab') === aboAns ? 'true' : 'false'); });
    c.querySelectorAll('[data-pk]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-pk') === pinkAns ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('ABO & POLYGENIC AUDIT', 320, 44, '#f2b84b', 18, 'center');
    txt('1. A polygenic trait is controlled by k = 4 additive genes.', 36, 108, '#eaf4f4', 16);
    txt('   How many discrete phenotype classes (2k + 1) exist?', 36, 136, '#93aeb6', 16);
    txt('2. Type AB parent (IᴬIᴮ) × Type O parent (ii):', 36, 198, '#eaf4f4', 16);
    txt('   Possible blood groups of children: ' + (aboAns ? (aboAns === 'aorb' ? 'A OR B ONLY' : 'AB OR O ONLY') : '—'), 36, 228, '#3fe0cf', 16);
    txt('3. Crossing two pink flowers (CᴿCᵂ) recovers pure red & white:', 36, 288, '#eaf4f4', 16);
    txt('   Proves: ' + (pinkAns ? (pinkAns === 'packets' ? 'DISCRETE PACKETS' : 'PAINT BLENDING') : '—'), 36, 318, '#5be08c', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#l4f-k').value = '9'; aboAns = 'aorb'; pinkAns = 'packets'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#l4f-k').value);
    var n = (isFinite(g1) && Math.abs(g1 - WANT_CLS) <= 0.2 ? 1 : 0) + (aboAns === 'aorb' ? 1 : 0) + (pinkAns === 'packets' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: 2(4)+1 = 9 classes, AB×O gives only A or B, and F₂ red/white proves discrete packets.' : 'Check: 2(4)+1 = 9; Iᴬi (A) or Iᴮi (B) only; discrete packets.', 'Each parent contributes one allele: Iᴬ or Iᴮ paired with i.');
    sync();
  }
  window.KIA_FIELD_VII4 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_VII4', answer: '9; A or B only; Discrete packets.' };
  sync();
})();
