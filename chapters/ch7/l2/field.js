/* Keep It Alive · VII.2 · FIELD TRIAL (window.KIA_FIELD_VII2). Linkage & Map Units. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Recombination frequency and X-linked carrier cross audit');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* 60 recombinants / 500 total = 12% RF = 12 cM; carrier XRXr x XRY -> 50% of sons affected */
  var WANT_RF = 12, WANT_CM = 12;
  var tries = 0, sonAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="l2f-rf">RECOMBINATION FREQ (%)</label><input id="l2f-rf" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="l2f-cm">MAP DISTANCE (cM)</label><input id="l2f-cm" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>XᴿXʳ × XᴿY AFFECTED SONS</label><div class="seg"><button type="button" data-sn="0">0%</button><button type="button" data-sn="50">50%</button><button type="button" data-sn="100">100%</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-sn]').forEach(function (b) { b.onclick = function () { sonAns = b.getAttribute('data-sn'); sync(); }; });
  function sync() { c.querySelectorAll('[data-sn]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-sn') === sonAns ? 'true' : 'false'); }); draw(); }
  function draw() {
    bg();
    txt('LINKAGE & MAP UNITS AUDIT', 320, 44, '#f2b84b', 18, 'center');
    txt('1. Test cross (N=500): 220 AB, 220 ab, 30 Ab, 30 aB.', 36, 108, '#eaf4f4', 16);
    txt('   Recombination frequency RF (%):', 36, 136, '#93aeb6', 16);
    txt('2. Genetic distance between Gene A and Gene B (in cM):', 36, 198, '#eaf4f4', 16);
    txt('   1% recombination = 1 map unit (cM):', 36, 226, '#93aeb6', 16);
    txt('3. Carrier mother (XᴿXʳ) × normal father (XᴿY):', 36, 288, '#eaf4f4', 16);
    txt('   % of SONS affected: ' + (sonAns ? sonAns + '%' : '—'), 36, 318, '#3fe0cf', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#l2f-rf').value = '12'; c.querySelector('#l2f-cm').value = '12'; sonAns = '50'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#l2f-rf').value), g2 = parseFloat(c.querySelector('#l2f-cm').value);
    var n = (isFinite(g1) && Math.abs(g1 - WANT_RF) <= 0.5 ? 1 : 0) + (isFinite(g2) && Math.abs(g2 - WANT_CM) <= 0.5 ? 1 : 0) + (sonAns === '50' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: RF = 12%, distance = 12 cM, 50% of sons affected.' : 'Check: (30+30)/500 × 100 = 12% = 12 cM; 50% of sons get Xʳ.', 'Add both recombinant classes (30 + 30) and divide by 500.');
    sync();
  }
  window.KIA_FIELD_VII2 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_VII2', answer: '12%; 12 cM; 50%.' };
  sync();
})();
