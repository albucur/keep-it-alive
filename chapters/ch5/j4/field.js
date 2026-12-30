/* Keep It Alive · V.4 · FIELD TRIAL (window.KIA_FIELD_V4). Operon Line Changes. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Operon ATP savings and cell specialisation check');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* 12 idle enzymes * 150 ATP/min = 1800 ATP/min saved; broken repressor = always-on; diff cells = switches */
  var WANT_ATP = 1800;
  var tries = 0, repAns = null, difAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="j4f-atp">ATP SAVED / MIN</label><input id="j4f-atp" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>BROKEN REPRESSOR</label><div class="seg"><button type="button" data-rp="on">ALWAYS ON</button><button type="button" data-rp="off">ALWAYS OFF</button></div></div>' +
    '<div class="ctrl-row"><label>CELL SPECIALISATION</label><div class="seg"><button type="button" data-df="switches">SAME DNA, DIFF SWITCHES</button><button type="button" data-df="diffdna">DIFFERENT DNA</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-rp]').forEach(function (b) { b.onclick = function () { repAns = b.getAttribute('data-rp'); sync(); }; });
  c.querySelectorAll('[data-df]').forEach(function (b) { b.onclick = function () { difAns = b.getAttribute('data-df'); sync(); }; });
  function sync() {
    c.querySelectorAll('[data-rp]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-rp') === repAns ? 'true' : 'false'); });
    c.querySelectorAll('[data-df]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-df') === difAns ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('OPERON LINE CHANGES', 320, 44, '#f2b84b', 18, 'center');
    txt('1. Switching off 12 idle enzymes (150 ATP/min each):', 36, 108, '#eaf4f4', 16);
    txt('   Total ATP saved per minute:', 36, 136, '#93aeb6', 16);
    txt('2. If the lac repressor protein is broken (cannot bind):', 36, 198, '#eaf4f4', 16);
    txt('   Operon state without lactose: ' + (repAns ? repAns.toUpperCase() : '—'), 36, 228, '#3fe0cf', 16);
    txt('3. Why do muscle cells and skin cells look different?', 36, 288, '#eaf4f4', 16);
    txt('   Selection: ' + (difAns ? (difAns === 'switches' ? 'SAME DNA, DIFF SWITCHES' : 'DIFFERENT DNA') : '—'), 36, 318, '#5be08c', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#j4f-atp').value = '1800'; repAns = 'on'; difAns = 'switches'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#j4f-atp').value);
    var n = (isFinite(g1) && Math.abs(g1 - WANT_ATP) <= 1 ? 1 : 0) + (repAns === 'on' ? 1 : 0) + (difAns === 'switches' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: 1,800 ATP/min saved; broken repressor stays ON; same DNA with different active switches.' : 'Check: 12 × 150 = 1800 ATP/min; broken repressor = always ON; same DNA, different switches.', 'Multiply 12 enzymes by 150 ATP/min.');
    sync();
  }
  window.KIA_FIELD_V4 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_V4', answer: '1800 ATP/min; Always ON; Same DNA, different switches.' };
  sync();
})();
