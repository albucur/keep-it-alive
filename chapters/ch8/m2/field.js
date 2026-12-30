/* Keep It Alive · VIII.2 · FIELD TRIAL (window.KIA_FIELD_VIII2). Endosymbiosis Case. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Endosymbiosis evidence verification for mitochondria and chloroplasts');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  var tries = 0, ribAns = null, chlAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="m2f-m">MITOCHONDRION MEMBRANES</label><input id="m2f-m" class="inp" type="text" inputmode="numeric" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>MITO RIBOSOME SIZE</label><div class="seg"><button type="button" data-rb="70S">70S (BACT)</button><button type="button" data-rb="80S">80S (EUK)</button></div></div>' +
    '<div class="ctrl-row"><label>CHLOROPLAST ANCESTOR</label><div class="seg"><button type="button" data-ch="cyano">CYANOBACTERIA</button><button type="button" data-ch="virus">VIRUS</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-rb]').forEach(function (b) { b.onclick = function () { ribAns = b.getAttribute('data-rb'); sync(); }; });
  c.querySelectorAll('[data-ch]').forEach(function (b) { b.onclick = function () { chlAns = b.getAttribute('data-ch'); sync(); }; });
  function sync() {
    c.querySelectorAll('[data-rb]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-rb') === ribAns ? 'true' : 'false'); });
    c.querySelectorAll('[data-ch]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-ch') === chlAns ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('ENDOSYMBIOSIS EVIDENCE AUDIT', 320, 44, '#f2b84b', 18, 'center');
    txt('1. How many membranes surround a mitochondrion?', 36, 114, '#eaf4f4', 16);
    txt('2. Mitochondrial ribosome size (matches bacteria):', 36, 184, '#eaf4f4', 16);
    txt('   Selection: ' + (ribAns || '—'), 36, 214, '#3fe0cf', 16);
    txt('3. Ancient bacterial ancestor of chloroplasts:', 36, 278, '#eaf4f4', 16);
    txt('   Selection: ' + (chlAns ? chlAns.toUpperCase() : '—'), 36, 308, '#5be08c', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#m2f-m').value = '2'; ribAns = '70S'; chlAns = 'cyano'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#m2f-m').value);
    var n = (g1 === 2 ? 1 : 0) + (ribAns === '70S' ? 1 : 0) + (chlAns === 'cyano' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: 2 membranes, 70S bacterial ribosomes, cyanobacteria → chloroplasts!' : 'Check: 2 membranes, 70S ribosomes, cyanobacteria.', 'Review the five endosymbiosis clues.');
    sync();
  }
  window.KIA_FIELD_VIII2 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_VIII2', answer: '2 membranes; 70S; Cyanobacteria.' };
  sync();
})();
