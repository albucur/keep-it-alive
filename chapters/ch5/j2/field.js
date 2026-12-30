/* Keep It Alive · V.2 · FIELD TRIAL (window.KIA_FIELD_V2). Chargaff & Bands. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Chargaff base-ratio calculator and Meselson-Stahl Gen 2 bands');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* %A = 22% -> %T = 22% -> %G+%C = 56% -> %G = 28%; Gen 2 hybrid = 50%; model = semi */
  var WANT_G = 28, WANT_HYB = 50;
  var tries = 0, modAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="j2f-g">GUANINE (%G)</label><input id="j2f-g" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="j2f-h">GEN 2 HYBRID (%)</label><input id="j2f-h" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>PROVEN MODEL</label><div class="seg"><button type="button" data-md="cons">CONSERVATIVE</button><button type="button" data-md="semi">SEMI-CONS</button><button type="button" data-md="disp">DISPERSIVE</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-md]').forEach(function (b) { b.onclick = function () { modAns = b.getAttribute('data-md'); sync(); }; });
  function sync() {
    c.querySelectorAll('[data-md]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-md') === modAns ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('CHARGAFF & BANDS', 320, 44, '#f2b84b', 18, 'center');
    txt('1. Double-stranded DNA sample has 22% Adenine (A).', 36, 108, '#eaf4f4', 16);
    txt('   Compute % Guanine (G) using Chargaff’s rules:', 36, 136, '#93aeb6', 16);
    txt('2. Heavy ¹⁵N DNA shifted to light ¹⁴N for 2 generations:', 36, 198, '#eaf4f4', 16);
    txt('   What % of daughter helices are hybrid (¹⁵N/¹⁴N)?', 36, 226, '#93aeb6', 16);
    txt('3. Copying model proven by Meselson & Stahl (1958):', 36, 288, '#eaf4f4', 16);
    txt('   Selection: ' + (modAns ? modAns.toUpperCase() : '—'), 36, 318, '#3fe0cf', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#j2f-g').value = '28'; c.querySelector('#j2f-h').value = '50'; modAns = 'semi'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#j2f-g').value), g2 = parseFloat(c.querySelector('#j2f-h').value);
    var n = (isFinite(g1) && Math.abs(g1 - WANT_G) <= 0.5 ? 1 : 0) + (isFinite(g2) && Math.abs(g2 - WANT_HYB) <= 0.5 ? 1 : 0) + (modAns === 'semi' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: %G = 28%, Gen 2 hybrid = 50%, semi-conservative replication.' : 'Check: %T=22% so %G=(100−44)/2=28%; Gen 2 = 50% hybrid; semi-conservative.', 'Remember %A = %T and %G = %C, summing to 100%.');
    sync();
  }
  window.KIA_FIELD_V2 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_V2', answer: '28%; 50%; Semi-conservative.' };
  sync();
})();
