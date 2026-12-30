/* Keep It Alive · IX.1 · FIELD TRIAL (window.KIA_FIELD_IX1). Hardy-Weinberg Audit. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Hardy-Weinberg allele and carrier frequency calculation');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  var tries = 0;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="n1f-q">RECESSIVE ALLELE q (√0.04)</label><input id="n1f-q" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="n1f-p">DOMINANT ALLELE p (1 − q)</label><input id="n1f-p" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="n1f-h">CARRIERS 2pq</label><input id="n1f-h" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  function draw() {
    bg();
    txt('HARDY–WEINBERG BASELINE AUDIT', 320, 44, '#f2b84b', 18, 'center');
    txt('In a large moth population at equilibrium:', 36, 104, '#eaf4f4', 16);
    txt('4% show the recessive pale phenotype (q² = 0.04).', 36, 134, '#3fe0cf', 16);
    txt('1. Compute recessive allele frequency q = √(q²).', 36, 194, '#eaf4f4', 16);
    txt('2. Compute dominant allele frequency p = 1 − q.', 36, 240, '#eaf4f4', 16);
    txt('3. Compute heterozygote carrier frequency 2pq.', 36, 286, '#eaf4f4', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#n1f-q').value = '0.2'; c.querySelector('#n1f-p').value = '0.8'; c.querySelector('#n1f-h').value = '0.32'; }
    tries++;
    var gq = parseFloat(c.querySelector('#n1f-q').value), gp = parseFloat(c.querySelector('#n1f-p').value), gh = parseFloat(c.querySelector('#n1f-h').value);
    var n = (isFinite(gq) && Math.abs(gq - 0.2) <= 0.01 ? 1 : 0) + (isFinite(gp) && Math.abs(gp - 0.8) <= 0.01 ? 1 : 0) + (isFinite(gh) && Math.abs(gh - 0.32) <= 0.01 ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: q = 0.2, p = 0.8, carriers 2pq = 0.32 (32%)!' : 'Check: √0.04 = 0.2; 1 − 0.2 = 0.8; 2(0.8)(0.2) = 0.32.', 'Use p + q = 1 and p² + 2pq + q² = 1.');
    draw();
  }
  window.KIA_FIELD_IX1 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_IX1', answer: 'q = 0.2; p = 0.8; 2pq = 0.32.' };
  draw();
})();
