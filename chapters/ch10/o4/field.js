/* Keep It Alive · X.4 · FIELD TRIAL (window.KIA_FIELD_X4). Enzyme & Villi Audit. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Digestive enzyme pH optima and intestinal villi audit');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  var tries = 0, amyAns = null, vilAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="o4f-p">PEPSIN OPTIMUM pH (STOMACH)</label><input id="o4f-p" class="inp" type="text" inputmode="numeric" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>AMYLASE BREAKS STARCH INTO</label><div class="seg"><button type="button" data-am="sug">SUGARS</button><button type="button" data-am="fat">FATS</button></div></div>' +
    '<div class="ctrl-row"><label>WHY INTESTINAL VILLI FOLD</label><div class="seg"><button type="button" data-vl="area">HUGE SURFACE AREA</button><button type="button" data-vl="grind">GRIND BONES</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-am]').forEach(function (b) { b.onclick = function () { amyAns = b.getAttribute('data-am'); sync(); }; });
  c.querySelectorAll('[data-vl]').forEach(function (b) { b.onclick = function () { vilAns = b.getAttribute('data-vl'); sync(); }; });
  function sync() {
    c.querySelectorAll('[data-am]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-am') === amyAns ? 'true' : 'false'); });
    c.querySelectorAll('[data-vl]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-vl') === vilAns ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('ENZYME OPTIMA & VILLI AUDIT', 320, 44, '#5be08c', 18, 'center');
    txt('1. Optimum pH of stomach protease (pepsin):', 36, 114, '#eaf4f4', 16);
    txt('2. Amylase hydrolyses starch into which smaller molecules?', 36, 184, '#eaf4f4', 16);
    txt('   Selection: ' + (amyAns === 'sug' ? 'SUGARS (MALTOSE/GLUCOSE)' : amyAns ? 'FATS' : '—'), 36, 214, '#3fe0cf', 16);
    txt('3. Why is the small intestine lined with folded villi?', 36, 278, '#eaf4f4', 16);
    txt('   Selection: ' + (vilAns === 'area' ? 'HUGE SURFACE AREA' : vilAns ? 'GRIND BONES' : '—'), 36, 308, '#f2b84b', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#o4f-p').value = '2'; amyAns = 'sug'; vilAns = 'area'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#o4f-p').value);
    var n = (Math.abs(g1 - 2) <= 0.5 ? 1 : 0) + (amyAns === 'sug' ? 1 : 0) + (vilAns === 'area' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: Pepsin pH 2, amylase → sugars, villi maximise absorptive surface area!' : 'Check: pH 2, sugars, huge surface area.', 'Enzymes cut polymers small enough to cross villi.');
    sync();
  }
  window.KIA_FIELD_X4 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_X4', answer: 'pH 2; Sugars; Huge surface area.' };
  sync();
})();
