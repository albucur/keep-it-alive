/* Keep It Alive · II.3 · FIELD TRIAL (window.KIA_FIELD_II3). Deterministic applied challenge. */
(function () {
  'use strict';
  var C = KIACH.cfg, K = KIA;
  var R = KIACH.fieldShell({ fx: 'log' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Field Trial bench');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);

  /* FEVER IN THE KELP BAY: same catalase model as the Wet Lab. Diagnose denaturation, reset to optimum. */
  function fT(T) { return Math.pow(2, (T - 25) / 10) / (1 + Math.exp((T - 52) / 3.5)); }
  function fP(p) { return Math.exp(-Math.pow(p - 7, 2) / (2 * 1.3 * 1.3)); }
  function rate(T, p) { return 40 * (40 / 60) * fT(T) * fP(p); }
  var S = { T: 68, p: 7, diag: null, samples: 0 };
  c.innerHTML = '<div class="ctrl-row"><label for="r3-T">BAY °C</label><input id="r3-T" type="range" min="0" max="80" step="1"><output data-o="T"></output></div>' +
    '<div class="ctrl-row"><label for="r3-p">BAY pH</label><input id="r3-p" type="range" min="2" max="12" step="0.5"><output data-o="p"></output></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal small" data-sample>SAMPLE RATE</button></div>' +
    '<div class="ctrl-row"><label>WHY DID IT FALL?</label><div class="seg wrapseg"><button type="button" data-d="denat">HEAT DENATURED THE ENZYME</button><button type="button" data-d="sub">RAN OUT OF SUBSTRATE</button><button type="button" data-d="cold">TOO COLD</button></div></div>' +
    '<div class="ctrl-row readout" data-read>Bay at 68 °C.</div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';
  c.querySelector('#r3-T').oninput = function () { S.T = +this.value; sync(); };
  c.querySelector('#r3-p').oninput = function () { S.p = +this.value; sync(); };
  c.querySelectorAll('[data-d]').forEach(function (b) { b.onclick = function () { S.diag = b.getAttribute('data-d'); sync(); }; });
  c.querySelector('[data-sample]').onclick = function () { S.samples++; c.querySelector('[data-read]').textContent = 'Sample at ' + S.T + ' °C, pH ' + S.p.toFixed(1) + ': ' + rate(S.T, S.p).toFixed(1) + ' cm³ O₂/min.'; draw(); };
  function sync() {
    c.querySelector('#r3-T').value = S.T; c.querySelector('#r3-p').value = S.p;
    c.querySelector('[data-o="T"]').textContent = S.T + ' °C'; c.querySelector('[data-o="p"]').textContent = S.p.toFixed(1);
    c.querySelectorAll('[data-d]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-d') === S.diag ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    var gx = 60, gy = 40, gw = 540, gh = 270;
    ctx.strokeStyle = '#93aeb6'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();
    ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 3; ctx.beginPath();
    for (var k = 0; k <= 80; k++) { var x = gx + k / 80 * gw, y = gy + gh - Math.min(1, rate(k, S.p) / 50) * gh; if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
    ctx.stroke();
    ctx.fillStyle = '#f2b84b'; ctx.beginPath(); ctx.arc(gx + S.T / 80 * gw, gy + gh - Math.min(1, rate(S.T, S.p) / 50) * gh, 8, 0, Math.PI * 2); ctx.fill();
    txt('RATE vs TEMPERATURE', gx, gy + gh + 30, '#93aeb6', 16);
    txt('0 °C', gx, gy + gh + 56, '#93aeb6', 16); txt('80 °C', gx + gw, gy + gh + 56, '#93aeb6', 16, 'right');
  }
  c.querySelector('[data-lock]').onclick = function () { finish(false); };
  function finish(auto) {
    if (auto) { S.diag = 'denat'; S.T = 48; S.p = 7; S.samples = 1; }
    var diag = S.diag === 'denat', opt = Math.abs(S.T - 48) <= 3 && Math.abs(S.p - 7) <= 0.5;
    var stars = !diag ? 0 : opt ? (S.samples <= 3 ? 3 : 2) : 1;
    KIACH.fieldDone(stars, R, (diag ? 'Diagnosis right: heat denatured the enzyme. ' : 'Not substrate: the curve falls because heat unfolds the enzyme. ') + (opt ? 'Bay reset near the optimum.' : 'Reset the bay to about 48 °C and pH 7.'), 'Rate now ' + rate(S.T, S.p).toFixed(1) + ' cm³ O₂/min.');
    sync();
  }
  window.KIA_FIELD_II3 = { rate: rate, solve: function () { finish(true); } };
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.field = { hook: 'KIA_FIELD_II3', answer: 'Heat denatured the enzyme (not substrate shortage). Reset to about 48 °C and pH 7.' };
  sync();

})();
