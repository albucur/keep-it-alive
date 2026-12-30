/* Keep It Alive · IX.4 · FIELD TRIAL (window.KIA_FIELD_IX4). Kingdoms & Body Plans. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Whittaker kingdoms, fungal nutrition, and animal symmetry');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  var tries = 0, fedAns = null, symAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="n4f-k">WHITTAKER (1969) KINGDOMS</label><input id="n4f-k" class="inp" type="text" inputmode="numeric" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>HOW FUNGI FEED</label><div class="seg"><button type="button" data-fd="abs">EXTERNAL + ABSORB</button><button type="button" data-fd="pho">PHOTOSYNTHESIS</button></div></div>' +
    '<div class="ctrl-row"><label>JELLYFISH SYMMETRY</label><div class="seg"><button type="button" data-sy="rad">RADIAL</button><button type="button" data-sy="bil">BILATERAL</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-fd]').forEach(function (b) { b.onclick = function () { fedAns = b.getAttribute('data-fd'); sync(); }; });
  c.querySelectorAll('[data-sy]').forEach(function (b) { b.onclick = function () { symAns = b.getAttribute('data-sy'); sync(); }; });
  function sync() {
    c.querySelectorAll('[data-fd]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-fd') === fedAns ? 'true' : 'false'); });
    c.querySelectorAll('[data-sy]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-sy') === symAns ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('KINGDOMS & BODY PLANS AUDIT', 320, 44, '#5be08c', 18, 'center');
    txt('1. How many kingdoms did Robert Whittaker define in 1969?', 36, 114, '#eaf4f4', 16);
    txt('2. How do fungi obtain carbon and energy?', 36, 184, '#eaf4f4', 16);
    txt('   Selection: ' + (fedAns === 'abs' ? 'EXTERNAL DIGEST + ABSORB' : fedAns ? 'PHOTOSYNTHESIS' : '—'), 36, 214, '#f2b84b', 16);
    txt('3. Body symmetry of a floating jellyfish:', 36, 278, '#eaf4f4', 16);
    txt('   Selection: ' + (symAns === 'rad' ? 'RADIAL' : symAns ? 'BILATERAL' : '—'), 36, 308, '#3fe0cf', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#n4f-k').value = '5'; fedAns = 'abs'; symAns = 'rad'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#n4f-k').value);
    var n = (g1 === 5 ? 1 : 0) + (fedAns === 'abs' ? 1 : 0) + (symAns === 'rad' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: 5 kingdoms, external digestion + absorption, radial jellyfish symmetry!' : 'Check: 5 kingdoms, external + absorb, radial.', 'Sort by nutrition mode and body plan.');
    sync();
  }
  window.KIA_FIELD_IX4 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_IX4', answer: '5 kingdoms; External digest + absorb; Radial.' };
  sync();
})();
