/* Keep It Alive · III.2 · FIELD TRIAL (window.KIA_FIELD_III2). Pay the Pump. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Pay the Pump bench');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* 540 RLU at 12 RLU/(umol/L) -> 45 umol/L; 180 pump cycles at 3 ions/ATP (1 ATP per cycle) -> 180 ATP; coupled ATP pays uphill */
  var WANT_ATP = 45, WANT_COINS = 180;
  var tries = 0, payAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="f2-atp">[ATP] (µmol/L)</label><input id="f2-atp" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="f2-c">ATP FOR 180 CYCLES</label><input id="f2-c" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>PAYS UPHILL?</label><div class="seg"><button type="button" data-p="atp">COUPLED ATP</button><button type="button" data-p="heat">ROOM HEAT</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () { payAns = b.getAttribute('data-p'); sync(); }; });
  function sync() {
    c.querySelectorAll('[data-p]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-p') === payAns ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('PAY THE PUMP', 320, 44, '#f2b84b', 18, 'center');
    txt('1. Luminometer reads 540 RLU (12 RLU per µmol/L ATP)', 40, 108, '#eaf4f4', 16);
    txt('   Find [ATP] in µmol/L.', 40, 136, '#93aeb6', 16);
    txt('2. Each pump cycle costs 1 ATP. How many ATP pay 180 cycles?', 40, 198, '#eaf4f4', 16);
    txt('3. Which pays an uphill ion pump?', 40, 266, '#eaf4f4', 16);
    txt('   Selection: ' + (payAns ? payAns.toUpperCase() : '—'), 40, 296, '#3fe0cf', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#f2-atp').value = '45'; c.querySelector('#f2-c').value = '180'; payAns = 'atp'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#f2-atp').value), g2 = parseFloat(c.querySelector('#f2-c').value);
    var ok1 = isFinite(g1) && Math.abs(g1 - WANT_ATP) <= 0.5;
    var ok2 = isFinite(g2) && Math.abs(g2 - WANT_COINS) <= 1;
    var ok3 = payAns === 'atp';
    var n = (ok1 ? 1 : 0) + (ok2 ? 1 : 0) + (ok3 ? 1 : 0);
    var stars = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(stars, R, n === 3 ? 'Pump paid: 540/12 = 45 µmol/L ATP, 180 ATP coins, coupled ATP hydrolysis drives uphill work.' : 'Check: 540 ÷ 12 = 45 µmol/L; 180 × 1 = 180 ATP; coupled ATP pays uphill.', 'Downhill ATP hydrolysis coupled to a pump pays for uphill transport.');
    sync();
  }
  window.KIA_FIELD_III2 = { solve: function () { solve(true); }, wantAtp: WANT_ATP, wantCoins: WANT_COINS };
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.field = { hook: 'KIA_FIELD_III2', answer: '45 µmol/L; 180 ATP; coupled ATP.' };
  sync();
})();
