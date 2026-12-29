/* Keep It Alive · III.1 · CALORIMETER REPLAY (window.KIA_TOY_III1). Deterministic ice calorimeter + seed respirometer. */
(function () {
  'use strict';
  var ICE_PER_G_CO2 = 27.0; /* g ice melted per g CO2 for both combustion and resting respiration */
  var E = { mission: 'M1', src: 'carbon', co2: 6, temp: 25, soda: true, runs: { carbon: null, animal: null }, respRuns: [], anim: 1, wrong: 0 };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { setMission(id); },
    onBreak: function (on) {
      E.soda = !on;
      sync();
      refs.console(on ? 'SODA LIME REMOVED: CO₂ breathed out replaces O₂ taken in — drop barely moves.' : 'Soda lime restored: CO₂ absorbed, capillary tracks O₂ uptake.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'CALORIMETER REPLAY: 1780s ice calorimeter and germinating-seed respirometer');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  function meltwater(co2) { return Math.round(co2 * ICE_PER_G_CO2 * 10) / 10; }
  function respRate(temp, soda) {
    var base = temp >= 20 ? 18.0 : 6.0; /* mm/min capillary travel with soda lime */
    return soda ? base : 0.6;
  }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>CALORIMETER</label><div class="seg"><button type="button" data-src="carbon">CARBON</button><button type="button" data-src="animal">ANIMAL</button></div></div>' +
    '<div class="ctrl-row"><label for="h1-co2">CO₂ MASS (g)</label><input id="h1-co2" type="range" min="2" max="12" step="1"><output data-o="co2"></output></div>' +
    '<div class="ctrl-row"><label>SEED TEMP</label><div class="seg"><button type="button" data-t="10">COLD 10°C</button><button type="button" data-t="25">WARM 25°C</button></div></div>' +
    '<div class="ctrl-row"><label>CO₂ TRAP</label><button type="button" class="btn ghost small" data-soda aria-pressed="true">SODA LIME: ON</button></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>RUN BENCH</button><button type="button" class="btn amber" data-lock>LOCK IN</button><button type="button" class="btn ghost" data-clear>CLEAR</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  c.querySelectorAll('[data-src]').forEach(function (b) { b.onclick = function () { E.src = b.getAttribute('data-src'); sync(); }; });
  $('#h1-co2').oninput = function () { E.co2 = +this.value; sync(); };
  c.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { E.temp = +b.getAttribute('data-t'); sync(); }; });
  $('[data-soda]').onclick = function () { E.soda = !E.soda; refs.breakInput.checked = !E.soda; sync(); };

  function runBench() {
    var m = meltwater(E.co2);
    E.runs[E.src] = { co2: E.co2, melt: m, ratio: Math.round((m / E.co2) * 10) / 10 };
    var rr = respRate(E.temp, E.soda);
    E.respRuns.push({ temp: E.temp, soda: E.soda, rate: rr });
    if (E.respRuns.length > 8) E.respRuns.shift();
    E.anim = 0.05;
    KIA.toyRun(KIACH.cfg.id);
    if (!E.soda) refs.console('Soda lime OFF: CO₂ replaces O₂, so the meniscus moved only ' + rr.toFixed(1) + ' mm/min.', 'bad');
    else if (E.runs.carbon && E.runs.animal && E.runs.carbon.co2 !== E.runs.animal.co2) refs.console('Unmatched CO₂ totals — compare per gram of CO₂: both equal 27.0 g ice/g CO₂.', 'info');
    else refs.console('Logged ' + E.src.toUpperCase() + ' (' + m.toFixed(0) + ' g ice / ' + E.co2 + ' g CO₂) & seeds at ' + E.temp + ' °C (' + rr.toFixed(1) + ' mm/min).', 'info');
    sync();
  }
  $('[data-run]').onclick = runBench;
  $('[data-clear]').onclick = function () { E.runs = { carbon: null, animal: null }; E.respRuns = []; refs.console('Bench cleared.', 'info'); sync(); };
  $('[data-lock]').onclick = lockIn;

  function setMission(id) {
    E.mission = id;
    if (id === 'M4') { E.temp = 25; }
    sync();
  }

  function lockIn() {
    var ok = false, why = '';
    var rc = E.runs.carbon, ra = E.runs.animal;
    if (E.mission === 'M1') {
      ok = !!(rc && ra && rc.co2 === ra.co2);
      why = ok ? 'Matched CO₂ (' + rc.co2 + ' g): both melted ' + rc.melt + ' g of ice (27.0 g/g CO₂). Respiration is slow combustion!' : 'Run BOTH Carbon and Animal at the same CO₂ mass, then LOCK IN.';
    } else if (E.mission === 'M2') {
      var hasCold = E.respRuns.some(function (r) { return r.soda && r.temp === 10; });
      var hasWarm = E.respRuns.some(function (r) { return r.soda && r.temp === 25; });
      ok = hasCold && hasWarm;
      why = ok ? 'Warm seeds (18.0 mm/min) consume O₂ 3× faster than cold seeds (6.0 mm/min) with soda lime ON.' : 'Run seeds with SODA LIME ON at both COLD 10 °C and WARM 25 °C.';
    } else if (E.mission === 'M3') {
      ok = !!(rc && ra && rc.co2 !== ra.co2);
      why = ok ? 'Raw totals differed (' + rc.melt + ' g vs ' + ra.melt + ' g), but per gram of CO₂ both equal 27.0 g/g. Always normalise!' : 'Run Carbon and Animal at two DIFFERENT CO₂ masses to see why raw totals mislead.';
    } else if (E.mission === 'M4') {
      ok = E.respRuns.some(function (r) { return !r.soda; });
      why = ok ? 'Confirmed: without soda lime, CO₂ replaces O₂ and the meniscus stalls at 0.6 mm/min.' : 'Toggle SODA LIME OFF and click RUN BENCH to observe the stalled meniscus.';
    }
    if (ok) {
      refs.pass(E.mission);
      refs.console(why, 'good');
      if (refs.passed('M1')) {
        var st = refs.passed('M4') && refs.passed('M2') && refs.passed('M3') ? 3 : (refs.passed('M2') && refs.passed('M3')) ? 2 : 1;
        KIACH.win(st, refs, "Calorimeter Replay complete: respiration releases the same 27 g ice/g CO₂ as slow combustion, and warm seeds pull O₂ faster with soda lime trapping CO₂.");
      }
    } else {
      E.wrong++;
      KIA.toyMission(KIACH.cfg.id, E.mission, false);
      refs.console(why, 'bad');
    }
  }

  function sync() {
    c.querySelectorAll('[data-src]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-src') === E.src ? 'true' : 'false'); });
    c.querySelectorAll('[data-t]').forEach(function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-t') === E.temp ? 'true' : 'false'); });
    $('#h1-co2').value = E.co2;
    $('[data-o="co2"]').textContent = E.co2 + ' g';
    $('[data-soda]').textContent = 'SODA LIME: ' + (E.soda ? 'ON' : 'OFF');
    $('[data-soda]').setAttribute('aria-pressed', E.soda ? 'true' : 'false');
    var m = meltwater(E.co2), rr = respRate(E.temp, E.soda);
    $('[data-read]').textContent = 'ICE: ' + m.toFixed(0) + ' g (27 g/g CO₂) · O₂ DROP: ' + rr.toFixed(1) + ' mm/min';
    draw();
  }

  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    if (E.anim < 1) E.anim = Math.min(1, E.anim + 0.05);
    /* Left half: Ice Calorimeter */
    txt('ICE CALORIMETER', 155, 34, '#f2b84b', 16, 'center');
    ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 3; ctx.strokeRect(55, 58, 200, 145);
    ctx.fillStyle = 'rgba(180,235,245,.22)'; ctx.fillRect(58, 61, 194, 139);
    ctx.fillStyle = '#0c2630'; ctx.fillRect(90, 88, 130, 85); ctx.strokeStyle = '#93aeb6'; ctx.strokeRect(90, 88, 130, 85);
    txt(E.src === 'carbon' ? 'CARBON' : 'ANIMAL', 155, 136, E.src === 'carbon' ? '#f2b84b' : '#3fe0cf', 16, 'center');
    /* Meltwater cylinder */
    var m = meltwater(E.co2) * E.anim, fillH = Math.min(120, (m / 324) * 120);
    ctx.strokeStyle = '#cfe9ea'; ctx.lineWidth = 2; ctx.strokeRect(120, 230, 70, 125);
    ctx.fillStyle = 'rgba(63,224,207,.55)'; ctx.fillRect(122, 353 - fillH, 66, fillH);
    txt(m.toFixed(0) + ' g ICE', 155, 384, '#eaf4f4', 16, 'center');
    txt('27.0 g / g CO₂', 155, 412, '#6fdc9e', 16, 'center');

    /* Right half: Seed Respirometer */
    txt('SEED RESPIROMETER', 465, 34, '#3fe0cf', 16, 'center');
    ctx.strokeStyle = '#cfe9ea'; ctx.lineWidth = 2; ctx.strokeRect(350, 72, 95, 140);
    ctx.fillStyle = 'rgba(242,184,75,.35)'; ctx.fillRect(353, 152, 89, 57);
    txt('SEEDS', 397, 186, '#eaf4f4', 16, 'center');
    if (E.soda) {
      ctx.fillStyle = 'rgba(234,244,244,.82)'; ctx.fillRect(360, 118, 75, 22);
      txt('SODA', 397, 135, '#061820', 16, 'center');
    } else {
      txt('NO TRAP', 397, 135, '#f2a3c0', 16, 'center');
    }
    /* Capillary tube */
    ctx.strokeStyle = '#cfe9ea'; ctx.lineWidth = 2; ctx.strokeRect(445, 110, 165, 18);
    var rr = respRate(E.temp, E.soda);
    var dropX = 590 - Math.min(130, rr * 6.5 * E.anim);
    ctx.fillStyle = E.soda ? '#3fe0cf' : '#f2a3c0'; ctx.fillRect(dropX, 112, 16, 14);
    txt('O₂ DROP', 528, 98, '#93aeb6', 16, 'center');
    /* Comparison bars (clear of bottom-right f button) */
    var rc = E.runs.carbon, ra = E.runs.animal;
    txt('CARBON: ' + (rc ? rc.melt + 'g/' + rc.co2 + 'g' : '—'), 350, 266, '#f2b84b', 16);
    txt('ANIMAL: ' + (ra ? ra.melt + 'g/' + ra.co2 + 'g' : '—'), 350, 296, '#3fe0cf', 16);
    txt('RATE: ' + rr.toFixed(1) + ' mm/min', 350, 336, E.soda ? '#6fdc9e' : '#f2a3c0', 16);
    txt(E.temp + ' °C · ' + (E.soda ? 'TRAP ON' : 'TRAP OFF'), 350, 366, '#93aeb6', 16);
  }
  (function loop() { if (E.anim < 1) draw(); requestAnimationFrame(loop); })();

  window.KIA_TOY_III1 = {
    meltwater: meltwater, respRate: respRate, ICE_PER_G_CO2: ICE_PER_G_CO2,
    state: function () { return { src: E.src, co2: E.co2, temp: E.temp, soda: E.soda, melt: meltwater(E.co2), rate: respRate(E.temp, E.soda) }; },
    solve: function (id) {
      refs.pick(id);
      if (id === 'M1') { E.co2 = 6; E.soda = true; E.src = 'carbon'; runBench(); E.src = 'animal'; runBench(); }
      if (id === 'M2') { E.soda = true; E.temp = 10; runBench(); E.temp = 25; runBench(); }
      if (id === 'M3') { E.src = 'carbon'; E.co2 = 4; runBench(); E.src = 'animal'; E.co2 = 9; runBench(); }
      if (id === 'M4') { E.temp = 25; E.soda = false; runBench(); }
      sync(); lockIn();
    }
  };
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.toy = { hook: 'KIA_TOY_III1', missions: [
    { id: 'M1', answer: 'Run Carbon and Animal at the same CO₂ mass (e.g. 6 g → 162 g ice each, 27 g/g CO₂).' },
    { id: 'M2', answer: 'Warm seeds (18.0 mm/min) use O₂ 3× faster than cold seeds (6.0 mm/min).' },
    { id: 'M3', answer: 'Different CO₂ totals still give the same 27.0 g ice per g CO₂.' },
    { id: 'M4', answer: 'With soda lime OFF, CO₂ replaces O₂ and the drop stalls at 0.6 mm/min.' }
  ] };
  refs.pick('M1');
})();
