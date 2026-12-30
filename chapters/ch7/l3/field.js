/* Keep It Alive · VII.3 · FIELD TRIAL (window.KIA_FIELD_VII3). Pedigree Detective. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Pedigree carrier risk and elimination rules');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* Aa x Aa -> 25% affected; father->son rules out X-linked; unaffected parents -> affected child = recessive */
  var WANT_RISK = 25;
  var tries = 0, f2sAns = null, skipAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="l3f-rk">CARRIER × CARRIER RISK (%)</label><input id="l3f-rk" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>FATHER → SON RULES OUT</label><div class="seg"><button type="button" data-fs="xlink">X-LINKED</button><button type="button" data-fs="auto">AUTOSOMAL</button></div></div>' +
    '<div class="ctrl-row"><label>SKIPPED GEN PROVES</label><div class="seg"><button type="button" data-sk="rec">RECESSIVE</button><button type="button" data-sk="dom">DOMINANT</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-fs]').forEach(function (b) { b.onclick = function () { f2sAns = b.getAttribute('data-fs'); sync(); }; });
  c.querySelectorAll('[data-sk]').forEach(function (b) { b.onclick = function () { skipAns = b.getAttribute('data-sk'); sync(); }; });
  function sync() {
    c.querySelectorAll('[data-fs]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-fs') === f2sAns ? 'true' : 'false'); });
    c.querySelectorAll('[data-sk]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-sk') === skipAns ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('PEDIGREE DETECTIVE AUDIT', 320, 44, '#f2b84b', 18, 'center');
    txt('1. Two unaffected carrier parents (Aa × Aa) have a child.', 36, 108, '#eaf4f4', 16);
    txt('   Probability (%) the child is affected (aa):', 36, 136, '#93aeb6', 16);
    txt('2. An affected father passes a trait directly to his son.', 36, 198, '#eaf4f4', 16);
    txt('   Which mode is ruled out? ' + (f2sAns ? f2sAns.toUpperCase() : '—'), 36, 228, '#3fe0cf', 16);
    txt('3. Two unaffected parents have an affected daughter:', 36, 288, '#eaf4f4', 16);
    txt('   Proven pattern: ' + (skipAns ? skipAns.toUpperCase() : '—'), 36, 318, '#5be08c', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#l3f-rk').value = '25'; f2sAns = 'xlink'; skipAns = 'rec'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#l3f-rk').value);
    var n = (isFinite(g1) && Math.abs(g1 - WANT_RISK) <= 0.5 ? 1 : 0) + (f2sAns === 'xlink' ? 1 : 0) + (skipAns === 'rec' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: 25% risk, father→son rules out X-linked, skipped gen proves recessive.' : 'Check: Aa×Aa = 25% aa; fathers give Y to sons so X-linked is ruled out; skipped = recessive.', 'Fathers never pass an X chromosome to sons.');
    sync();
  }
  window.KIA_FIELD_VII3 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_VII3', answer: '25%; X-linked; Recessive.' };
  sync();
})();
