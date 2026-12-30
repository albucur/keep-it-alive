/* Keep It Alive · V.1 · FIELD TRIAL (window.KIA_FIELD_V1). The Blender Audit. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Hershey-Chase blender audit and Avery enzyme tubes');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* 340 / 400 = 85% 32P in pellet; blocking enzyme = DNase; carrier = DNA */
  var WANT_PCT = 85;
  var tries = 0, enzAns = null, carAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="j1f-pct">³²P IN PELLET (%)</label><input id="j1f-pct" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>STOPS TRANSFORMATION</label><div class="seg"><button type="button" data-ez="protease">PROTEASE</button><button type="button" data-ez="rnase">RNASE</button><button type="button" data-ez="dnase">DNASE</button></div></div>' +
    '<div class="ctrl-row"><label>HEREDITARY CARRIER</label><div class="seg"><button type="button" data-ca="dna">DNA</button><button type="button" data-ca="protein">PROTEIN</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-ez]').forEach(function (b) { b.onclick = function () { enzAns = b.getAttribute('data-ez'); sync(); }; });
  c.querySelectorAll('[data-ca]').forEach(function (b) { b.onclick = function () { carAns = b.getAttribute('data-ca'); sync(); }; });

  function sync() {
    c.querySelectorAll('[data-ez]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-ez') === enzAns ? 'true' : 'false'); });
    c.querySelectorAll('[data-ca]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-ca') === carAns ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('THE BLENDER AUDIT', 320, 44, '#f2b84b', 18, 'center');
    txt('1. ³²P counts: 340 in pellet · 60 in supernatant (400 total)', 36, 108, '#eaf4f4', 16);
    txt('   Percentage of ³²P inside bacterial pellet:', 36, 136, '#93aeb6', 16);
    txt('2. Avery tubes: Protease (+) · RNase (+) · DNase (−)', 36, 198, '#eaf4f4', 16);
    txt('   Enzyme blocking transformation: ' + (enzAns ? enzAns.toUpperCase() : '—'), 36, 228, '#3fe0cf', 16);
    txt('3. Molecule carrying the hereditary recipe:', 36, 290, '#eaf4f4', 16);
    txt('   Selection: ' + (carAns ? carAns.toUpperCase() : '—'), 36, 320, '#5be08c', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#j1f-pct').value = '85'; enzAns = 'dnase'; carAns = 'dna'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#j1f-pct').value);
    var n = (isFinite(g1) && Math.abs(g1 - WANT_PCT) <= 0.5 ? 1 : 0) + (enzAns === 'dnase' ? 1 : 0) + (carAns === 'dna' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: 85% ³²P entered cells, DNase alone halts transformation, DNA is the carrier.' : 'Check: 340/400 × 100 = 85%; DNase blocks transformation; DNA carries heredity.', 'Divide pellet counts by total counts (340/400).');
    sync();
  }
  window.KIA_FIELD_V1 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_V1', answer: '85%; DNase; DNA.' };
  sync();
})();
