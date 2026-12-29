/* Keep It Alive · II.3 · ENZYME RATE RIG (window.KIA_TOY_II3). Catalase model:
   rate = k · E · S/(S + Km) · Q10^((T − 25)/10) · f_denat(T) · f_pH(pH) · inhibitor, oxygen collected over 60 s.
   f_denat = 1/(1 + exp((T − 52)/3.5)); f_pH = exp(−(pH − 7)²/(2·1.3²)). Deterministic. */
(function () {
  'use strict';
  var C = KIACH.cfg, K = KIA;
  var KM = 20, Q10 = 2;
  function fT(T) { return Math.pow(Q10, (T - 25) / 10) / (1 + Math.exp((T - 52) / 3.5)); }
  function fP(p) { return Math.exp(-Math.pow(p - 7, 2) / (2 * 1.3 * 1.3)); }
  function rate(o) { if (o.boiled) return 0; return 40 * o.enz * (o.sub / (o.sub + KM)) * fT(o.temp) * fP(o.ph) * (o.inhib ? 0.25 : 1); }
  function optimumT() { var best = 0, bt = 0; for (var T = 0; T <= 80; T += 0.1) { var v = fT(T); if (v > best) { best = v; bt = T; } } return Math.round(bt * 10) / 10; }
  var OPT_T = optimumT();
  var E = { mission: 'M1', temp: 20, ph: 7, enz: 1, sub: 40, inhib: false, boiled: false, runs: [], t: 0, anim: null, wrong: 0 };
  var refs = KIACH.toyShell({ fx: 'exp', onMission: function (id) { setMission(id); }, onBreak: function (on) { E.boiled = on; sync(); refs.console(on ? 'BOILED ENZYME: fold lost, pocket gone. No foam at any temperature.' : 'Fresh catalase back on the bench.', on ? 'bad' : 'good'); } });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'ENZYME RATE RIG: potato catalase in hydrogen peroxide, foam column, oxygen syringe and a live rate graph');
  var ctx = cv.ctx;
  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label for="g3-T">TEMP °C</label><input id="g3-T" type="range" min="0" max="80" step="1"><output data-o="T"></output></div>' +
    '<div class="ctrl-row"><label for="g3-p">pH</label><input id="g3-p" type="range" min="2" max="12" step="0.5"><output data-o="p"></output></div>' +
    '<div class="ctrl-row"><label for="g3-e">ENZYME</label><input id="g3-e" type="range" min="0.25" max="2" step="0.25"><output data-o="e"></output></div>' +
    '<div class="ctrl-row"><label for="g3-s">SUBSTRATE</label><input id="g3-s" type="range" min="0" max="200" step="5"><output data-o="s"></output></div>' +
    '<div class="ctrl-row"><label>EXTRAS</label><button type="button" class="btn ghost small" data-inhib aria-pressed="false">INHIBITOR: OFF</button><button type="button" class="btn ghost small" data-boil aria-pressed="false">BOIL</button></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>RUN 60 s</button><button type="button" class="btn amber" data-lock>LOCK IN</button><button type="button" class="btn ghost" data-clear>CLEAR GRAPH</button></div>';
  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  [['g3-T', 'temp'], ['g3-p', 'ph'], ['g3-e', 'enz'], ['g3-s', 'sub']].forEach(function (p) { $('#' + p[0]).oninput = function () { E[p[1]] = +this.value; sync(); }; });
  $('[data-inhib]').onclick = function () { E.inhib = !E.inhib; sync(); };
  $('[data-boil]').onclick = function () { E.boiled = !E.boiled; refs.breakInput.checked = E.boiled; sync(); };
  function cur() { return { temp: E.temp, ph: E.ph, enz: E.enz, sub: E.sub, inhib: E.inhib, boiled: E.boiled }; }
  function sync() {
    $('#g3-T').value = E.temp; $('#g3-p').value = E.ph; $('#g3-e').value = E.enz; $('#g3-s').value = E.sub;
    $('[data-o="T"]').textContent = E.temp + ' °C'; $('[data-o="p"]').textContent = E.ph.toFixed(1); $('[data-o="e"]').textContent = '×' + E.enz.toFixed(2); $('[data-o="s"]').textContent = E.sub + ' mmol/L';
    $('[data-inhib]').textContent = 'INHIBITOR: ' + (E.inhib ? 'ON' : 'OFF'); $('[data-inhib]').setAttribute('aria-pressed', E.inhib ? 'true' : 'false');
    $('[data-boil]').setAttribute('aria-pressed', E.boiled ? 'true' : 'false'); $('[data-boil]').textContent = E.boiled ? 'BOILED' : 'BOIL';
    var r = rate(cur());
    $('[data-read]').textContent = 'Live rate ' + r.toFixed(1) + ' cm³ O₂ / min · ' + E.runs.length + ' runs recorded' + (E.boiled ? ' · BOILED' : '') + (E.inhib ? ' · INHIBITED' : '');
    draw();
  }
  $('[data-run]').onclick = function () {
    var o = cur(), r = rate(o); o.rate = r; o.mission = E.mission; E.runs.push(o); E.anim = 0;
    K.toyRun(C.id);
    refs.console('RUN at ' + o.temp + ' °C, pH ' + o.ph.toFixed(1) + ': ' + r.toFixed(1) + ' cm³ O₂/min' + (o.boiled ? ' (boiled: fold lost, pocket gone)' : '') + '.', r > 0.5 ? 'good' : 'bad');
    sync();
  };
  $('[data-clear]').onclick = function () { E.runs = []; sync(); };
  function setMission(id) { E.mission = id; sync(); }
  function fail(msg) { E.wrong++; K.toyMission(C.id, E.mission, false); refs.console(msg, 'bad'); }
  function finish() { if (refs.passed('M1')) { var st = refs.passed('M4') && refs.passed('M2') && refs.passed('M3') ? 3 : (refs.passed('M2') && refs.passed('M3')) ? 2 : 1; KIACH.win(st, refs, 'Enzyme rate rig complete: an optimum with a fall-off on both sides, and a fold that heat, pH and inhibitors can spoil.'); } }
  function lockIn() {
    var m = E.mission, R = E.runs;
    if (m === 'M1') {
      if (R.some(function (x) { return !x.boiled && Math.abs(x.temp - OPT_T) <= 3 && Math.abs(x.ph - 7) <= 0.5; })) { refs.pass('M1'); refs.console('Optimum found near ' + OPT_T + ' °C. Above it, denaturation wins over faster collisions.', 'good'); }
      else return fail('Record a run within 3 °C of the optimum (near ' + OPT_T + ' °C) at pH 7.');
    } else if (m === 'M2') {
      var lo = R.some(function (x) { return x.temp <= OPT_T - 15 && !x.boiled; }), hi = R.some(function (x) { return x.temp >= OPT_T + 15; });
      if (lo && hi) { refs.pass('M2'); refs.console('Both sides fall: cold slows collisions; heat past the optimum denatures the fold.', 'good'); } else return fail('Record one run at least 15 °C below the optimum and one at least 15 °C above.');
    } else if (m === 'M3') {
      if (R.some(function (x) { return Math.abs(x.ph - 7) <= 0.5 && !x.boiled && Math.abs(x.temp - OPT_T) <= 6; })) { refs.pass('M3'); refs.console('pH optimum near 7. Away from it, charges that hold the fold change.', 'good'); } else return fail('Record a run within 0.5 of pH 7, near the temperature optimum.');
    } else if (m === 'M4') {
      var sat = R.some(function (x) { return x.sub >= 120 && !x.inhib; }), inh = R.some(function (x) { return x.inhib; });
      if (sat && inh) { refs.pass('M4'); refs.console('Saturation: past about 120 mmol/L every active site is busy. The inhibitor cuts the rate to a quarter even at the optimum.', 'good'); } else return fail('Record a run at 120 mmol/L substrate or more, and one with the inhibitor on.');
    }
    finish();
  }
  $('[data-lock]').onclick = lockIn;

  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    var r = rate(cur()), foam = Math.min(200, r * 4.2);
    if (E.anim != null && E.anim < 1) { E.anim = Math.min(1, E.anim + 0.03); foam *= E.anim; }
    ctx.strokeStyle = '#cfe9ea'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(48, 60); ctx.lineTo(48, 340); ctx.arc(80, 340, 32, Math.PI, 0, true); ctx.lineTo(112, 60); ctx.stroke();
    ctx.fillStyle = 'rgba(200,230,235,.25)'; ctx.fillRect(51, 250, 58, 110);
    ctx.fillStyle = E.boiled ? '#8a8f86' : '#d9c27a'; ctx.beginPath(); ctx.ellipse(80, 350, 20, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(240,248,248,.88)'; ctx.fillRect(51, 250 - foam, 58, foam);
    for (var i = 0; i < Math.floor(foam / 8); i++) { ctx.strokeStyle = 'rgba(120,170,180,.6)'; ctx.beginPath(); ctx.arc(58 + (i * 13) % 46, 246 - (i * 9) % Math.max(1, foam), 4, 0, Math.PI * 2); ctx.stroke(); }
    ctx.strokeStyle = '#93aeb6'; ctx.lineWidth = 1; for (var y = 60; y <= 250; y += 19) { ctx.beginPath(); ctx.moveTo(112, y); ctx.lineTo(120, y); ctx.stroke(); }
    txt('FOAM', 80, 400, '#93aeb6', 16, 'center');
    var gx = 170, gy = 50, gw = 380;
    /* Leave room for two label rows and the math-tools button, including enlarged canvas lettering. */
    ctx.font = '700 16px "Plex Mono", monospace';
    var afs = parseFloat((ctx.font.match(/[0-9.]+px/) || ['16'])[0]);
    var cr = cv.cv.getBoundingClientRect(), fxb = refs.stage.querySelector('.fx-btn');
    if (fxb && cr.width) {
      var fr = fxb.getBoundingClientRect();
      if (fr.width) gw = Math.min(gw, (fr.left - cr.left) * 640 / cr.width - gx - ctx.measureText('80').width / 2 - 12);
    }
    var tickOff = Math.ceil(afs + 8), titleOff = tickOff + Math.ceil(afs + 10);
    var gh = Math.min(320, 432 - titleOff - gy);
    ctx.strokeStyle = '#93aeb6'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();
    var byPH = E.mission === 'M3';
    function X(v) { return byPH ? gx + (v - 2) / 10 * gw : gx + v / 80 * gw; }
    function Y(v) { return gy + gh - Math.min(1, v / 60) * gh; }
    ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 3; ctx.beginPath();
    for (var k = 0; k <= 100; k++) {
      var o = cur();
      if (byPH) o.ph = 2 + k / 10; else o.temp = k * 0.8;
      var px = X(byPH ? o.ph : o.temp), py = Y(rate(o));
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    E.runs.forEach(function (q) { ctx.fillStyle = q.inhib || q.boiled ? '#f2a3c0' : '#f2b84b'; ctx.beginPath(); ctx.arc(X(byPH ? q.ph : q.temp), Y(q.rate), 6, 0, Math.PI * 2); ctx.fill(); });
    ctx.fillStyle = '#eaf4f4'; ctx.beginPath(); ctx.arc(X(byPH ? E.ph : E.temp), Y(r), 7, 0, Math.PI * 2); ctx.fill();
    txt('RATE (cm³ O₂/min)', gx + 6, gy - 12, '#93aeb6', 16);
    txt(byPH ? 'pH 2 → 12' : 'TEMP 0 → 80 °C', gx + gw / 2, gy + gh + titleOff, '#93aeb6', 16, 'center');
    (byPH ? [2, 4, 6, 7, 8, 10, 12] : [0, 20, 40, 60, 80]).forEach(function (v) { txt(String(v), X(v), gy + gh + tickOff, '#93aeb6', 16, 'center'); });
  }
  (function loop() { E.t += 1 / 30; if (E.anim != null && E.anim < 1) draw(); requestAnimationFrame(loop); })();
  window.KIA_TOY_II3 = { rate: rate, optimumT: OPT_T, model: { KM: KM, Q10: Q10 }, state: function () { var o = cur(); o.rate = rate(o); o.runs = E.runs.length; return o; },
    solve: function (id) {
      refs.pick(id); E.boiled = false;
      function run(o) { for (var k in o) E[k] = o[k]; var q = cur(); q.rate = rate(q); E.runs.push(q); }
      if (id === 'M1') run({ temp: Math.round(OPT_T), ph: 7, inhib: false });
      if (id === 'M2') { run({ temp: 10, ph: 7 }); run({ temp: 70, ph: 7 }); }
      if (id === 'M3') run({ temp: Math.round(OPT_T), ph: 7 });
      if (id === 'M4') { run({ sub: 150, inhib: false }); run({ inhib: true }); }
      sync(); lockIn();
    } };
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.toy = { hook: 'KIA_TOY_II3', missions: [
    { id: 'M1', answer: 'Optimum near ' + OPT_T + ' °C at pH 7.' },
    { id: 'M2', answer: 'Runs at least 15 °C below and at least 15 °C above the optimum are both slower.' },
    { id: 'M3', answer: 'pH optimum near 7.' },
    { id: 'M4', answer: 'Substrate of 120 mmol/L or more saturates the active sites; the inhibitor cuts the rate to 25%.' }] };
  refs.pick('M1');
})();
