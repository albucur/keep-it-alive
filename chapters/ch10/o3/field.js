/* Keep It Alive · X.3 · FIELD TRIAL (window.KIA_FIELD_X3). Harvey's Arithmetic. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Harvey cardiac output arithmetic and blood vessel structure');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  var tries = 0, capAns = null, vlvAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="o3f-q">OUTPUT Q (mL/min, 70 × 70)</label><input id="o3f-q" class="inp" type="text" inputmode="numeric" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>ONE-CELL-THICK VESSEL</label><div class="seg"><button type="button" data-cp="cap">CAPILLARY</button><button type="button" data-cp="art">ARTERY</button></div></div>' +
    '<div class="ctrl-row"><label>WHAT STOPS BACKFLOW</label><div class="seg"><button type="button" data-vl="valves">ONE-WAY VALVES</button><button type="button" data-vl="tides">TIDES</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-cp]').forEach(function (b) { b.onclick = function () { capAns = b.getAttribute('data-cp'); sync(); }; });
  c.querySelectorAll('[data-vl]').forEach(function (b) { b.onclick = function () { vlvAns = b.getAttribute('data-vl'); sync(); }; });
  function sync() {
    c.querySelectorAll('[data-cp]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-cp') === capAns ? 'true' : 'false'); });
    c.querySelectorAll('[data-vl]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-vl') === vlvAns ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('HARVEY’S ARITHMETIC & VESSELS', 320, 44, '#f2b84b', 18, 'center');
    txt('1. Heart rate = 70 bpm; stroke volume = 70 mL. Q (mL/min):', 36, 114, '#eaf4f4', 16);
    txt('2. Which blood vessel is one cell thick for fast diffusion?', 36, 184, '#eaf4f4', 16);
    txt('   Selection: ' + (capAns === 'cap' ? 'CAPILLARY' : capAns ? 'ARTERY' : '—'), 36, 214, '#3fe0cf', 16);
    txt('3. What keeps blood flowing in one direction?', 36, 278, '#eaf4f4', 16);
    txt('   Selection: ' + (vlvAns === 'valves' ? 'ONE-WAY VALVES' : vlvAns ? 'TIDES' : '—'), 36, 308, '#5be08c', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#o3f-q').value = '4900'; capAns = 'cap'; vlvAns = 'valves'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#o3f-q').value);
    var n = (Math.abs(g1 - 4900) <= 1 ? 1 : 0) + (capAns === 'cap' ? 1 : 0) + (vlvAns === 'valves' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: 4,900 mL/min (4.9 L/min), capillaries, and one-way valves!' : 'Check: 70×70 = 4,900 mL/min; Capillary; One-way valves.', 'Q = HR × SV.');
    sync();
  }
  window.KIA_FIELD_X3 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_X3', answer: '4,900 mL/min; Capillary; One-way valves.' };
  sync();
})();
