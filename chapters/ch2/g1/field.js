/* Keep It Alive · II.1 · FIELD TRIAL (window.KIA_FIELD_II1). Deterministic applied challenge; zero multiple choice where a numeric or bench answer fits. */
(function () {
  'use strict';
  var C = KIACH.cfg, K = KIA;
  var R = KIACH.fieldShell({ fx: 'log' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Field Trial bench');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  var tries = 0;

  /* RINK CHECK: choose the liquid that stays liquid under ice and dissolves salts; compute [H+] ratios from pH; call acidity. */
  var S = { liq: null, ph: 5.0, calls: {} };
  c.innerHTML = '<div class="ctrl-row"><label>POOL LIQUID</label><div class="seg"><button type="button" data-l="water">WATER</button><button type="button" data-l="oil">OIL</button><button type="button" data-l="alcohol">ALCOHOL</button></div></div>' +
    '<div class="ctrl-row"><label for="r1-ph">SAMPLE pH</label><input id="r1-ph" type="range" min="3" max="9" step="0.5"><output data-o="ph"></output></div>' +
    '<div class="ctrl-row"><label for="r1-r">[H⁺] vs pH 7, ×</label><input id="r1-r" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>ACIDIC?</label><div class="seg"><button type="button" data-a="yes">YES</button><button type="button" data-a="no">NO</button></div><button type="button" class="btn teal small" data-rec>RECORD</button></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';
  var phOut = c.querySelector('[data-o="ph"]');
  c.querySelectorAll('[data-l]').forEach(function (b) { b.onclick = function () { S.liq = b.getAttribute('data-l'); sync(); }; });
  c.querySelector('#r1-ph').oninput = function () { S.ph = +this.value; sync(); };
  var ans = null;
  c.querySelectorAll('[data-a]').forEach(function (b) { b.onclick = function () { ans = b.getAttribute('data-a'); sync(); }; });
  c.querySelector('[data-rec]').onclick = function () {
    var want = Math.pow(10, 7 - S.ph), got = parseFloat(c.querySelector('#r1-r').value);
    var okR = isFinite(got) && Math.abs(got - want) <= Math.max(0.05 * want, 0.01);
    var okA = ans === (S.ph < 7 ? 'yes' : 'no');
    S.calls[S.ph.toFixed(1)] = okR && okA; tries++;
    c.querySelector('[data-read]').textContent = 'pH ' + S.ph.toFixed(1) + ': [H⁺] is ' + (want >= 1 ? want.toFixed(want < 10 ? 1 : 0) : want.toPrecision(2)) + ' × the pH 7 value. ' + (okR && okA ? 'Recorded ✓' : 'Check: each pH step is ×10, and acidic means below 7.');
    sync();
  };
  function sync() {
    c.querySelectorAll('[data-l]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-l') === S.liq ? 'true' : 'false'); });
    c.querySelectorAll('[data-a]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-a') === ans ? 'true' : 'false'); });
    phOut.textContent = S.ph.toFixed(1);
    draw();
  }
  function draw() {
    bg();
    ctx.fillStyle = 'rgba(210,235,245,.85)'; ctx.fillRect(40, 40, 560, 50);
    ctx.fillStyle = S.liq === 'oil' ? 'rgba(242,184,75,.55)' : S.liq === 'alcohol' ? 'rgba(216,200,255,.45)' : 'rgba(80,170,200,.55)'; ctx.fillRect(40, 90, 560, 200);
    txt('ICE', 320, 72, '#061820', 18, 'center');
    txt(S.liq ? 'POOL: ' + S.liq.toUpperCase() : 'PICK THE POOL LIQUID', 320, 200, '#eaf4f4', 18, 'center');
    txt('RECORDED: ' + Object.keys(S.calls).filter(function (k) { return S.calls[k]; }).length + ' correct pH calls', 320, 350, '#3fe0cf', 18, 'center');
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { S.liq = 'water'; S.calls = { '5.0': true, '7.0': true, '8.0': true }; tries = 3; }
    var good = Object.keys(S.calls).filter(function (k) { return S.calls[k]; }).length;
    var stars = S.liq !== 'water' ? 0 : good >= 3 ? (tries <= 3 ? 3 : 2) : 1;
    KIACH.fieldDone(stars, R, S.liq === 'water' ? 'Water chosen: it stays liquid under the ice and dissolves the salts. ' + good + ' correct pH calls.' : 'Only water stays liquid just under ice and dissolves salts. Oil freezes too, and salts do not dissolve in it.', 'pH is a log scale: [H⁺] ratio = 10^(7 − pH).');
    sync();
  }
  window.KIA_FIELD_II1 = { solve: function () { solve(true); }, ratio: function (ph) { return Math.pow(10, 7 - ph); } };
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.field = { hook: 'KIA_FIELD_II1', answer: 'Water. [H⁺] vs pH 7: pH 5 → ×100, pH 6 → ×10, pH 8 → ×0.1. Acidic: pH below 7.' };
  sync();

})();
