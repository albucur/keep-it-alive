/* Keep It Alive · V.3 · FIELD TRIAL (window.KIA_FIELD_V3). Frame Shift Alert. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Triplet codon capacity and frameshift triage');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* 4^3 = 64 codons; 90 bases / 3 = 30 amino acids; +1 insertion = frameshift */
  var WANT_COD = 64, WANT_AA = 30;
  var tries = 0, mutAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="j3f-c">3-LETTER CODONS (4³)</label><input id="j3f-c" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="j3f-a">AMINO ACIDS (90 BASES)</label><input id="j3f-a" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>+1 BASE INSERTION</label><div class="seg"><button type="button" data-mt="silent">SILENT</button><button type="button" data-mt="frameshift">FRAMESHIFT</button><button type="button" data-mt="none">NO EFFECT</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-mt]').forEach(function (b) { b.onclick = function () { mutAns = b.getAttribute('data-mt'); sync(); }; });
  function sync() {
    c.querySelectorAll('[data-mt]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-mt') === mutAns ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('FRAME SHIFT ALERT', 320, 44, '#f2b84b', 18, 'center');
    txt('1. Four RNA bases (A, U, G, C) read in non-overlapping triplets:', 36, 108, '#eaf4f4', 16);
    txt('   Total possible 3-letter codons (4³):', 36, 136, '#93aeb6', 16);
    txt('2. Coding mRNA strip is 90 bases long (excluding stop codon):', 36, 198, '#eaf4f4', 16);
    txt('   Number of amino acids encoded:', 36, 226, '#93aeb6', 16);
    txt('3. Effect of inserting 1 extra base early in the coding strip:', 36, 288, '#eaf4f4', 16);
    txt('   Selection: ' + (mutAns ? mutAns.toUpperCase() : '—'), 36, 318, '#3fe0cf', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#j3f-c').value = '64'; c.querySelector('#j3f-a').value = '30'; mutAns = 'frameshift'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#j3f-c').value), g2 = parseFloat(c.querySelector('#j3f-a').value);
    var n = (isFinite(g1) && Math.abs(g1 - WANT_COD) <= 0.5 ? 1 : 0) + (isFinite(g2) && Math.abs(g2 - WANT_AA) <= 0.5 ? 1 : 0) + (mutAns === 'frameshift' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: 64 codons, 30 amino acids, and a +1 insertion causes a frameshift.' : 'Check: 4³ = 64; 90/3 = 30 amino acids; +1 base causes a frameshift.', 'Divide coding base count by 3.');
    sync();
  }
  window.KIA_FIELD_V3 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_V3', answer: '64; 30; Frameshift.' };
  sync();
})();
