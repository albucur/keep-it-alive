/* Keep It Alive · II.2 · FIELD TRIAL (window.KIA_FIELD_II2). Deterministic applied challenge; zero multiple choice where a numeric or bench answer fits. */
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

  /* PANTRY AUDIT: four jars; run tests; assign molecule. Jars: 1 starch, 2 lipid, 3 glucose, 4 protein. */
  var JAR = { 1: 'starch', 2: 'lipid', 3: 'glucose', 4: 'protein' };
  function res(j, r, heat) { var m = JAR[j];
    if (r === 'iodine') return m === 'starch' ? 'BLUE-BLACK' : 'YELLOW-BROWN';
    if (r === 'benedict') return m === 'glucose' ? (heat ? 'BRICK-RED' : 'BLUE (NO HEAT)') : 'BLUE';
    if (r === 'biuret') return m === 'protein' ? 'VIOLET' : 'PALE BLUE';
    return m === 'lipid' ? 'CLOUDY WHITE' : 'CLEAR'; }
  var S = { jar: 1, reag: 'iodine', heat: true, seen: [], assign: {} };
  c.innerHTML = '<div class="ctrl-row"><label>JAR</label><div class="seg"><button type="button" data-j="1">1</button><button type="button" data-j="2">2</button><button type="button" data-j="3">3</button><button type="button" data-j="4">4</button></div></div>' +
    '<div class="ctrl-row"><label>TEST</label><div class="seg wrapseg"><button type="button" data-r="iodine">IODINE</button><button type="button" data-r="benedict">BENEDICT’S</button><button type="button" data-r="biuret">BIURET</button><button type="button" data-r="ethanol">ETHANOL</button></div></div>' +
    '<div class="ctrl-row"><label>HEAT</label><button type="button" class="btn ghost small" data-heat aria-pressed="true">HEAT: ON</button><button type="button" class="btn teal small" data-test>RUN TEST</button></div>' +
    '<div class="ctrl-row"><label>JAR HOLDS</label><div class="seg wrapseg"><button type="button" data-m="starch">STARCH</button><button type="button" data-m="glucose">GLUCOSE</button><button type="button" data-m="lipid">LIPID</button><button type="button" data-m="protein">PROTEIN</button></div><button type="button" class="btn ghost small" data-assign>ASSIGN</button></div>' +
    '<div class="ctrl-row readout" data-read>Run tests to identify the jars.</div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';
  function seg(a, v) { c.querySelectorAll('[' + a + ']').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute(a) === String(v) ? 'true' : 'false'); }); }
  c.querySelectorAll('[data-j]').forEach(function (b) { b.onclick = function () { S.jar = +b.getAttribute('data-j'); sync(); }; });
  c.querySelectorAll('[data-r]').forEach(function (b) { b.onclick = function () { S.reag = b.getAttribute('data-r'); sync(); }; });
  var pick = null;
  c.querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { pick = b.getAttribute('data-m'); seg('data-m', pick); }; });
  c.querySelector('[data-heat]').onclick = function () { S.heat = !S.heat; sync(); };
  c.querySelector('[data-test]').onclick = function () { var t = res(S.jar, S.reag, S.heat); S.seen.push('JAR ' + S.jar + ' + ' + S.reag.toUpperCase() + ': ' + t); c.querySelector('[data-read]').textContent = S.seen[S.seen.length - 1]; sync(); };
  c.querySelector('[data-assign]').onclick = function () { if (pick) { S.assign[S.jar] = pick; c.querySelector('[data-read]').textContent = 'JAR ' + S.jar + ' assigned: ' + pick.toUpperCase(); sync(); } };
  function sync() { seg('data-j', S.jar); seg('data-r', S.reag); c.querySelector('[data-heat]').textContent = 'HEAT: ' + (S.heat ? 'ON' : 'OFF'); draw(); }
  function draw() {
    bg();
    for (var j = 1; j <= 4; j++) { var x = 90 + (j - 1) * 150; ctx.fillStyle = 'rgba(200,230,235,.18)'; ctx.fillRect(x - 40, 80, 80, 200); ctx.strokeStyle = '#cfe9ea'; ctx.lineWidth = 3; ctx.strokeRect(x - 40, 80, 80, 200); txt('JAR ' + j, x, 310, '#93aeb6', 16, 'center'); txt(S.assign[j] ? S.assign[j].toUpperCase() : '?', x, 180, S.assign[j] ? '#3fe0cf' : '#eaf4f4', 16, 'center'); }
    txt(S.seen.length ? S.seen[S.seen.length - 1] : 'NO TESTS YET', 320, 40, '#eaf4f4', 16, 'center');
    txt('TESTS RUN: ' + S.seen.length, 320, 370, '#93aeb6', 16, 'center');
  }
  function score() { var n = [1, 2, 3, 4].filter(function (j) { return S.assign[j] === JAR[j]; }).length; return n === 4 ? 3 : n === 3 ? 2 : n >= 2 ? 1 : 0; }
  c.querySelector('[data-lock]').onclick = function () { var s = score(); KIACH.fieldDone(s, R, [1, 2, 3, 4].filter(function (j) { return S.assign[j] === JAR[j]; }).length + ' of 4 jars identified correctly.', 'Jar 1 starch (iodine blue-black), jar 2 lipid (cloudy emulsion), jar 3 glucose (Benedict’s brick-red with heat), jar 4 protein (Biuret violet).'); };
  window.KIA_FIELD_II2 = { res: res, solve: function () { S.assign = { 1: 'starch', 2: 'lipid', 3: 'glucose', 4: 'protein' }; sync(); c.querySelector('[data-lock]').click(); } };
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.field = { hook: 'KIA_FIELD_II2', answer: 'Jar 1 starch, jar 2 lipid, jar 3 glucose, jar 4 protein.' };
  sync();

})();
