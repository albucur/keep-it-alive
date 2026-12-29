/* Keep It Alive · III.3 · FIELD TRIAL (window.KIA_FIELD_III3). Plug the Leak. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Plug the Leak bench');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* 30% proton leak out of 30 ATP -> 21 ATP; 48 protons at 4 H+/ATP -> 12 ATP; high O2 + heat + 0 ATP -> leak */
  var WANT_UNCOUPLED = 21, WANT_TURB = 12;
  var tries = 0, diag = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="f3-u">ATP WITH 30% LEAK</label><input id="f3-u" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="f3-t">ATP FROM 48 H⁺</label><input id="f3-t" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>FAULT DIAGNOSIS</label><div class="seg"><button type="button" data-d="leak">LEAKY WALL</button><button type="button" data-d="o2">NO O₂</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-d]').forEach(function (b) { b.onclick = function () { diag = b.getAttribute('data-d'); sync(); }; });
  function sync() {
    c.querySelectorAll('[data-d]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-d') === diag ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('PLUG THE LEAK', 320, 44, '#f2b84b', 18, 'center');
    txt('1. Intact yield is 30 ATP/glucose. If 30% of H⁺ leak,', 40, 108, '#eaf4f4', 16);
    txt('   how many ATP/glucose remain?', 40, 136, '#93aeb6', 16);
    txt('2. At 4 H⁺ per ATP, how many ATP come from 48 H⁺?', 40, 198, '#eaf4f4', 16);
    txt('3. Bay B shows HIGH O₂ uptake, EXTRA HEAT, near-zero ATP.', 40, 260, '#eaf4f4', 16);
    txt('   Diagnosis: ' + (diag ? diag.toUpperCase() : '—'), 40, 290, '#3fe0cf', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#f3-u').value = '21'; c.querySelector('#f3-t').value = '12'; diag = 'leak'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#f3-u').value), g2 = parseFloat(c.querySelector('#f3-t').value);
    var ok1 = isFinite(g1) && Math.abs(g1 - WANT_UNCOUPLED) <= 0.5;
    var ok2 = isFinite(g2) && Math.abs(g2 - WANT_TURB) <= 0.5;
    var ok3 = diag === 'leak';
    var n = (ok1 ? 1 : 0) + (ok2 ? 1 : 0) + (ok3 ? 1 : 0);
    var stars = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(stars, R, n === 3 ? 'Dam verified: 30×0.70 = 21 ATP, 48/4 = 12 ATP, and high O₂ + heat + 0 ATP is a leaky inner membrane.' : 'Check: 30×0.70 = 21 ATP; 48÷4 = 12 ATP; high O₂ + heat + 0 ATP = leaky wall.', 'Uncouplers drain protons as heat while the ETC keeps burning O₂.');
    sync();
  }
  window.KIA_FIELD_III3 = { solve: function () { solve(true); }, wantUncoupled: WANT_UNCOUPLED, wantTurb: WANT_TURB };
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.field = { hook: 'KIA_FIELD_III3', answer: '21 ATP; 12 ATP; leaky inner membrane.' };
  sync();
})();
