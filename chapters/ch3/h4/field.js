/* Keep It Alive · III.4 · FIELD TRIAL (window.KIA_FIELD_III4). Chase Without Air. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Chase Without Air bench');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* 300 ATP aerobically -> 10 glucose; anaerobically -> 150 glucose; muscle product -> lactate */
  var WANT_AERO = 10, WANT_ANA = 150;
  var tries = 0, prod = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="f4-ae">AEROBIC GLUCOSE</label><input id="f4-ae" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="f4-an">ANAEROBIC GLUCOSE</label><input id="f4-an" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>MUSCLE PRODUCT</label><div class="seg"><button type="button" data-pr="lactate">LACTATE</button><button type="button" data-pr="ethanol">ETHANOL + CO₂</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-pr]').forEach(function (b) { b.onclick = function () { prod = b.getAttribute('data-pr'); sync(); }; });
  function sync() {
    c.querySelectorAll('[data-pr]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-pr') === prod ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('CHASE WITHOUT AIR', 320, 44, '#f2b84b', 18, 'center');
    txt('Sprint demand: 300 ATP.', 40, 108, '#eaf4f4', 16);
    txt('1. Glucose needed aerobically (30 ATP/glucose)?', 40, 150, '#93aeb6', 16);
    txt('2. Glucose needed anaerobically (2 ATP/glucose)?', 40, 206, '#93aeb6', 16);
    txt('3. What anaerobic end product builds up in animal muscle?', 40, 266, '#eaf4f4', 16);
    txt('   Selection: ' + (prod ? prod.toUpperCase() : '—'), 40, 296, '#3fe0cf', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#f4-ae').value = '10'; c.querySelector('#f4-an').value = '150'; prod = 'lactate'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#f4-ae').value), g2 = parseFloat(c.querySelector('#f4-an').value);
    var ok1 = isFinite(g1) && Math.abs(g1 - WANT_AERO) <= 0.2;
    var ok2 = isFinite(g2) && Math.abs(g2 - WANT_ANA) <= 1;
    var ok3 = prod === 'lactate';
    var n = (ok1 ? 1 : 0) + (ok2 ? 1 : 0) + (ok3 ? 1 : 0);
    var stars = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(stars, R, n === 3 ? 'Chase budgeted: 10 glucose aerobically vs 150 glucose anaerobically (15× more!), and animal muscle makes lactate.' : 'Check: 300/30 = 10 glucose; 300/2 = 150 glucose; animal muscle makes lactate (yeast makes ethanol + CO₂).', 'Anaerobic backup is 15× thirstier per ATP.');
    sync();
  }
  window.KIA_FIELD_III4 = { solve: function () { solve(true); }, wantAero: WANT_AERO, wantAna: WANT_ANA };
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.field = { hook: 'KIA_FIELD_III4', answer: '10 glucose; 150 glucose; lactate.' };
  sync();
})();
