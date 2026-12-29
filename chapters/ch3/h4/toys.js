/* Keep It Alive · III.4 · YEAST RESPIROMETER (window.KIA_TOY_III4). Deterministic aerobic vs anaerobic yeast model. */
(function () {
  'use strict';
  var E = { mission: 'M1', o2: false, sugar: 6, temp: 30, runs: [], anim: 1, wrong: 0 };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { setMission(id); },
    onBreak: function (on) {
      E.o2 = on;
      sync();
      refs.console(on ? 'FLASK OPEN TO AIR: oxygen entered — yeast switched to aerobic respiration (30 ATP/glucose)!' : 'Flask sealed anaerobic again (2 ATP/glucose).', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'YEAST RESPIROMETER: yeast flask with balloon, gas syringe and ATP-per-glucose readout');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  function model(o) {
    if (o.sugar <= 0) return { gas: 0, atpPerGlu: 0, totalAtp: 0, denatured: false };
    if (o.temp >= 60) return { gas: 0, atpPerGlu: 0, totalAtp: 0, denatured: true };
    var tFactor = Math.exp(-Math.pow((o.temp - 35) / 16, 2));
    var gas = Math.round(o.sugar * tFactor * (o.o2 ? 9.0 : 6.0) * 10) / 10; /* cm3 CO2 in 10 min */
    var atpPerGlu = o.o2 ? 30 : 2;
    var totalAtp = Math.round(o.sugar * atpPerGlu * tFactor);
    return { gas: gas, atpPerGlu: atpPerGlu, totalAtp: totalAtp, denatured: false };
  }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>AIR / O₂</label><div class="seg"><button type="button" data-o2="0">ANAEROBIC (OFF)</button><button type="button" data-o2="1">AEROBIC (ON)</button></div></div>' +
    '<div class="ctrl-row"><label for="h4-s">SUGAR (g)</label><input id="h4-s" type="range" min="0" max="10" step="1"><output data-o="s"></output></div>' +
    '<div class="ctrl-row"><label for="h4-t">TEMP (°C)</label><input id="h4-t" type="range" min="10" max="70" step="5"><output data-o="t"></output></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>RUN FLASK</button><button type="button" class="btn amber" data-lock>LOCK IN</button><button type="button" class="btn ghost" data-clear>CLEAR</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  c.querySelectorAll('[data-o2]').forEach(function (b) { b.onclick = function () { E.o2 = b.getAttribute('data-o2') === '1'; refs.breakInput.checked = E.o2; sync(); }; });
  $('#h4-s').oninput = function () { E.sugar = +this.value; sync(); };
  $('#h4-t').oninput = function () { E.temp = +this.value; sync(); };

  function runFlask() {
    var m = model(E);
    E.runs.push({ o2: E.o2, sugar: E.sugar, temp: E.temp, gas: m.gas, atpPerGlu: m.atpPerGlu, denatured: m.denatured });
    if (E.runs.length > 8) E.runs.shift();
    E.anim = 0.05;
    KIA.toyRun(KIACH.cfg.id);
    if (E.sugar === 0) refs.console('No sugar in flask: 0 cm³ CO₂ and 0 ATP — no substrate to oxidise.', 'bad');
    else if (m.denatured) refs.console(E.temp + ' °C denatured yeast enzymes: fermentation halted (0 cm³ CO₂).', 'bad');
    else refs.console((E.o2 ? 'AEROBIC: ' : 'ANAEROBIC: ') + m.gas + ' cm³ CO₂ · ' + m.atpPerGlu + ' ATP/glucose' + (E.o2 ? '' : ' + ethanol'), 'good');
    sync();
  }
  $('[data-run]').onclick = runFlask;
  $('[data-clear]').onclick = function () { E.runs = []; refs.console('Log cleared.', 'info'); sync(); };
  $('[data-lock]').onclick = lockIn;

  function setMission(id) { E.mission = id; sync(); }

  function lockIn() {
    var ok = false, why = '';
    if (E.mission === 'M1') {
      ok = E.runs.some(function (r) { return !r.o2 && r.sugar >= 4 && r.gas > 15; });
      why = ok ? 'Confirmed: sealed anaerobic yeast still makes CO₂, ethanol, and 2 ATP/glucose!' : 'Run the flask with ANAEROBIC (OFF), SUGAR ≥ 4 g, and TEMP 25–40 °C, then LOCK IN.';
    } else if (E.mission === 'M2') {
      var hasAna = E.runs.some(function (r) { return !r.o2 && r.sugar >= 4 && !r.denatured; });
      var hasAer = E.runs.some(function (r) { return r.o2 && r.sugar >= 4 && !r.denatured; });
      ok = hasAna && hasAer;
      why = ok ? 'Yield gap proven: 30 ATP/glucose aerobically vs 2 ATP/glucose anaerobically (15× ratio)!' : 'Run the flask BOTH anaerobically (OFF) and aerobically (ON) with SUGAR ≥ 4 g.';
    } else if (E.mission === 'M3') {
      ok = E.runs.some(function (r) { return r.sugar === 0 && r.gas === 0; });
      why = ok ? 'Control confirmed: 0 g sugar gives 0 cm³ gas and 0 ATP.' : 'Set SUGAR to 0 g, click RUN FLASK, then LOCK IN.';
    } else if (E.mission === 'M4') {
      ok = E.runs.some(function (r) { return r.sugar >= 4 && r.temp >= 60 && r.denatured; });
      why = ok ? 'Thermal limit confirmed: at ≥60 °C yeast enzymes denature and gas drops to 0.' : 'With SUGAR ≥ 4 g, raise TEMP to 60+ °C, click RUN FLASK, then LOCK IN.';
    }
    if (ok) {
      refs.pass(E.mission);
      refs.console(why, 'good');
      if (refs.passed('M1')) {
        var st = refs.passed('M4') && refs.passed('M2') && refs.passed('M3') ? 3 : (refs.passed('M2') && refs.passed('M3')) ? 2 : 1;
        KIACH.win(st, refs, "Yeast Respirometer complete: anaerobic fermentation keeps running at 2 ATP/glucose, 15× thirstier than aerobic 30 ATP/glucose.");
      }
    } else {
      E.wrong++;
      KIA.toyMission(KIACH.cfg.id, E.mission, false);
      refs.console(why, 'bad');
    }
  }

  function sync() {
    c.querySelectorAll('[data-o2]').forEach(function (b) { b.setAttribute('aria-pressed', (b.getAttribute('data-o2') === '1') === E.o2 ? 'true' : 'false'); });
    $('#h4-s').value = E.sugar; $('#h4-t').value = E.temp;
    $('[data-o="s"]').textContent = E.sugar + ' g'; $('[data-o="t"]').textContent = E.temp + ' °C';
    var m = model(E);
    $('[data-read]').textContent = 'CO₂: ' + m.gas + ' cm³ · ' + m.atpPerGlu + ' ATP / GLUCOSE';
    draw();
  }

  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    if (E.anim < 1) E.anim = Math.min(1, E.anim + 0.05);
    var m = model(E), bRad = 20 + Math.min(55, m.gas * 0.7 * E.anim);
    /* Left: Yeast Flask + Balloon */
    txt(E.o2 ? 'AEROBIC FLASK (O₂ ON)' : 'SEALED FLASK (NO O₂)', 170, 34, E.o2 ? '#3fe0cf' : '#f2b84b', 16, 'center');
    /* Balloon */
    ctx.fillStyle = m.gas > 0 ? 'rgba(242,184,75,.72)' : 'rgba(147,174,182,.35)';
    ctx.beginPath(); ctx.ellipse(170, 145 - bRad * 0.4, bRad * 0.75, bRad, 0, 0, Math.PI * 2); ctx.fill();
    /* Flask */
    ctx.strokeStyle = '#cfe9ea'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(148, 175); ctx.lineTo(148, 220); ctx.lineTo(96, 350); ctx.lineTo(244, 350); ctx.lineTo(192, 220); ctx.lineTo(192, 175); ctx.stroke();
    ctx.fillStyle = 'rgba(242,184,75,.45)';
    ctx.beginPath(); ctx.moveTo(118, 295); ctx.lineTo(99, 347); ctx.lineTo(241, 347); ctx.lineTo(222, 295); ctx.closePath(); ctx.fill();
    txt('CO₂: ' + m.gas + ' cm³', 170, 388, '#eaf4f4', 16, 'center');

    /* Right: ATP Yield Bar Comparison (clear of bottom-right f button) */
    txt('ATP PER GLUCOSE', 455, 34, '#3fe0cf', 16, 'center');
    /* Anaerobic bar (2 ATP) */
    var hAna = 16, hAer = 210;
    ctx.fillStyle = !E.o2 ? '#f2b84b' : 'rgba(242,184,75,.35)';
    ctx.fillRect(365, 300 - hAna, 64, hAna);
    txt('2', 397, 276, '#f2b84b', 18, 'center');
    txt('NO O₂', 397, 330, '#eaf4f4', 16, 'center');
    /* Aerobic bar (30 ATP) */
    ctx.fillStyle = E.o2 ? '#3fe0cf' : 'rgba(63,224,207,.35)';
    ctx.fillRect(485, 300 - hAer, 64, hAer);
    txt('30', 517, 80, '#3fe0cf', 18, 'center');
    txt('WITH O₂', 517, 330, '#eaf4f4', 16, 'center');
    txt(m.denatured ? 'ENZYMES DENATURED' : E.sugar === 0 ? 'NO SUGAR' : (E.o2 ? '30 ATP · CO₂ + H₂O' : '2 ATP · ETHANOL + CO₂'), 455, 376, m.denatured || E.sugar === 0 ? '#f2a3c0' : '#6fdc9e', 16, 'center');
  }
  (function loop() { if (E.anim < 1) draw(); requestAnimationFrame(loop); })();

  window.KIA_TOY_III4 = {
    model: model,
    state: function () { var m = model(E); return { o2: E.o2, sugar: E.sugar, temp: E.temp, gas: m.gas, atpPerGlu: m.atpPerGlu, denatured: m.denatured }; },
    solve: function (id) {
      refs.pick(id);
      if (id === 'M1') { E.o2 = false; E.sugar = 6; E.temp = 35; runFlask(); }
      if (id === 'M2') { E.sugar = 6; E.temp = 35; E.o2 = false; runFlask(); E.o2 = true; runFlask(); }
      if (id === 'M3') { E.sugar = 0; E.temp = 35; runFlask(); }
      if (id === 'M4') { E.sugar = 6; E.temp = 65; runFlask(); }
      sync(); lockIn();
    }
  };
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.toy = { hook: 'KIA_TOY_III4', missions: [
    { id: 'M1', answer: 'ANAEROBIC (OFF) + SUGAR ≥ 4 g + 35 °C gives gas + ethanol + 2 ATP/glucose.' },
    { id: 'M2', answer: 'Aerobic yields 30 ATP/glucose vs 2 ATP/glucose anaerobically (15× ratio).' },
    { id: 'M3', answer: '0 g sugar gives 0 cm³ gas and 0 ATP.' },
    { id: 'M4', answer: 'At 60+ °C yeast enzymes denature and gas drops to 0.' }
  ] };
  refs.pick('M1');
})();
