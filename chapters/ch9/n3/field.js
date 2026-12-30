/* Keep It Alive · IX.3 · FIELD TRIAL (window.KIA_FIELD_IX3). Three Domains & Biogenesis. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Three domains rRNA check and Pasteur swan-neck flask prediction');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  var tries = 0, molAns = null, flkAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="n3f-d">NUMBER OF CELLULAR DOMAINS</label><input id="n3f-d" class="inp" type="text" inputmode="numeric" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>WOESE & FOX MOLECULE</label><div class="seg"><button type="button" data-mo="rrna">16S rRNA</button><button type="button" data-mo="lip">STARCH</button></div></div>' +
    '<div class="ctrl-row"><label>UPRIGHT SWAN-NECK BROTH</label><div class="seg"><button type="button" data-fl="clear">STAYS CLEAR</button><button type="button" data-fl="grow">GROWS INSTANTLY</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-mo]').forEach(function (b) { b.onclick = function () { molAns = b.getAttribute('data-mo'); sync(); }; });
  c.querySelectorAll('[data-fl]').forEach(function (b) { b.onclick = function () { flkAns = b.getAttribute('data-fl'); sync(); }; });
  function sync() {
    c.querySelectorAll('[data-mo]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-mo') === molAns ? 'true' : 'false'); });
    c.querySelectorAll('[data-fl]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-fl') === flkAns ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('THREE DOMAINS & BIOGENESIS AUDIT', 320, 44, '#3fe0cf', 18, 'center');
    txt('1. How many domains of cellular life did Woese & Fox define?', 36, 114, '#eaf4f4', 16);
    txt('2. Which conserved molecule revealed Archaea (1977)?', 36, 184, '#eaf4f4', 16);
    txt('   Selection: ' + (molAns === 'rrna' ? '16S rRNA' : molAns ? 'STARCH' : '—'), 36, 214, '#f2b84b', 16);
    txt('3. Boiled broth in an upright Pasteur swan-neck flask:', 36, 278, '#eaf4f4', 16);
    txt('   Selection: ' + (flkAns === 'clear' ? 'STAYS CLEAR' : flkAns ? 'GROWS INSTANTLY' : '—'), 36, 308, '#5be08c', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#n3f-d').value = '3'; molAns = 'rrna'; flkAns = 'clear'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#n3f-d').value);
    var n = (g1 === 3 ? 1 : 0) + (molAns === 'rrna' ? 1 : 0) + (flkAns === 'clear' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: 3 domains (Bacteria, Archaea, Eukarya), 16S rRNA, upright broth stays clear!' : 'Check: 3 domains, 16S rRNA, stays clear.', 'Dust and microbes stay trapped in the curved neck.');
    sync();
  }
  window.KIA_FIELD_IX3 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_IX3', answer: '3 domains; 16S rRNA; Stays clear.' };
  sync();
})();
