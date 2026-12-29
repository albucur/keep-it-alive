/* Keep It Alive · III.2 · ATP GLOW TEST (window.KIA_TOY_III2). Deterministic firefly luciferase + coupled pump model. */
(function () {
  'use strict';
  var NATIVE = { fresh: 20, old: 5, boiled: 20, blank: 0 };
  var E = { mission: 'M1', sample: 'fresh', spike: 0, coupled: false, heat: false, triedHeat: false, sawFresh: false, sawBlank: false, t: 0, wrong: 0 };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { setMission(id); },
    onBreak: function (on) {
      E.sample = on ? 'boiled' : 'fresh';
      sync();
      refs.console(on ? 'BOILED EXTRACT: luciferase denatured (callback II.3). Zero glow even with ATP!' : 'Fresh luciferase extract restored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'ATP GLOW TEST: firefly luciferase vials, luminometer and coupled ATP pump');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  function rlu(sample, spike) {
    if (sample === 'boiled') return 0;
    return Math.round(((NATIVE[sample] || 0) + spike) * 12);
  }
  function pumpWorks(coupled, sample, spike) {
    return coupled && ((NATIVE[sample] || 0) + spike) >= 40;
  }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>SAMPLE</label><div class="seg"><button type="button" data-s="fresh">FRESH</button><button type="button" data-s="old">OLD</button><button type="button" data-s="boiled">BOILED</button><button type="button" data-s="blank">BLANK</button></div></div>' +
    '<div class="ctrl-row"><label for="h2-sp">ATP SPIKE</label><input id="h2-sp" type="range" min="0" max="100" step="10"><output data-o="sp"></output></div>' +
    '<div class="ctrl-row"><label>UPHILL JOB</label><div class="seg"><button type="button" data-cp="0">JOB ALONE</button><button type="button" data-cp="1">JOB + ATP</button></div></div>' +
    '<div class="ctrl-row"><label>HEAT TEST</label><button type="button" class="btn ghost small" data-heat aria-pressed="false">WARM HEAT: OFF</button></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>MEASURE</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  c.querySelectorAll('[data-s]').forEach(function (b) { b.onclick = function () { E.sample = b.getAttribute('data-s'); refs.breakInput.checked = E.sample === 'boiled'; sync(); }; });
  $('#h2-sp').oninput = function () { E.spike = +this.value; sync(); };
  c.querySelectorAll('[data-cp]').forEach(function (b) { b.onclick = function () { E.coupled = b.getAttribute('data-cp') === '1'; sync(); }; });
  $('[data-heat]').onclick = function () { E.heat = !E.heat; if (E.heat && !E.coupled) E.triedHeat = true; sync(); };

  function measure() {
    var g = rlu(E.sample, E.spike);
    KIA.toyRun(KIACH.cfg.id);
    if (E.sample === 'fresh' && E.spike === 0) E.sawFresh = true;
    if (E.sample === 'blank' && E.spike === 0) E.sawBlank = true;
    if (E.heat && !E.coupled) { E.triedHeat = true; refs.console('Heat applied to JOB ALONE: thermometer climbs, uphill pump stays stalled (0 work).', 'bad'); }
    else if (E.sample === 'boiled') refs.console('BOILED EXTRACT: 0 RLU despite ' + E.spike + ' µmol/L ATP — luciferase is denatured.', 'bad');
    else refs.console('Luminometer: ' + g + ' RLU · Uphill pump: ' + (pumpWorks(E.coupled, E.sample, E.spike) ? 'RUNNING ✓' : 'STALLED'), g > 0 ? 'good' : 'info');
    sync();
  }
  $('[data-run]').onclick = measure;
  $('[data-lock]').onclick = lockIn;

  function setMission(id) { E.mission = id; sync(); }

  function lockIn() {
    var g = rlu(E.sample, E.spike), ok = false, why = '';
    if (E.mission === 'M1') {
      ok = E.sample === 'fresh' && E.spike >= 40 && g >= 720;
      why = ok ? 'Strong glow (' + g + ' RLU) — luciferase turns ATP hydrolysis into measurable light.' : 'Pick FRESH extract, spike ATP to at least 40 µmol/L, and LOCK IN.';
    } else if (E.mission === 'M2') {
      ok = E.triedHeat && pumpWorks(E.coupled, E.sample, E.spike);
      why = ok ? 'Heat alone failed; coupling the pump to ATP (≥40 µmol/L) drives the uphill job!' : 'First test WARM HEAT with JOB ALONE (click MEASURE), then switch to JOB + ATP with ≥40 µmol/L ATP.';
    } else if (E.mission === 'M3') {
      ok = E.sawFresh && E.sawBlank;
      why = ok ? 'Fresh living extract holds native ATP (240 RLU at 0 spike); blank reads 0 RLU.' : 'Measure both FRESH and BLANK at 0 µmol/L ATP spike using MEASURE, then LOCK IN.';
    } else if (E.mission === 'M4') {
      ok = E.sample === 'boiled' && E.spike >= 60 && g === 0;
      why = ok ? 'Confirmed: boiled luciferase reads 0 RLU even at ' + E.spike + ' µmol/L ATP — enzyme denatured!' : 'Select BOILED extract, spike ATP to 60+ µmol/L, and LOCK IN.';
    }
    if (ok) {
      refs.pass(E.mission);
      refs.console(why, 'good');
      if (refs.passed('M1')) {
        var st = refs.passed('M4') && refs.passed('M2') && refs.passed('M3') ? 3 : (refs.passed('M2') && refs.passed('M3')) ? 2 : 1;
        KIACH.win(st, refs, "ATP Glow Test complete: luciferase reads ATP linearly, coupled ATP pays for uphill work where heat fails, and boiling denatures the enzyme.");
      }
    } else {
      E.wrong++;
      KIA.toyMission(KIACH.cfg.id, E.mission, false);
      refs.console(why, 'bad');
    }
  }

  function sync() {
    c.querySelectorAll('[data-s]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-s') === E.sample ? 'true' : 'false'); });
    c.querySelectorAll('[data-cp]').forEach(function (b) { b.setAttribute('aria-pressed', (b.getAttribute('data-cp') === '1') === E.coupled ? 'true' : 'false'); });
    $('#h2-sp').value = E.spike;
    $('[data-o="sp"]').textContent = E.spike + ' µmol/L';
    $('[data-heat]').textContent = 'WARM HEAT: ' + (E.heat ? 'ON' : 'OFF');
    $('[data-heat]').setAttribute('aria-pressed', E.heat ? 'true' : 'false');
    var g = rlu(E.sample, E.spike), pw = pumpWorks(E.coupled, E.sample, E.spike);
    $('[data-read]').textContent = 'GLOW: ' + g + ' RLU · PUMP: ' + (pw ? 'RUNNING' : 'STALLED');
    draw();
  }

  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    var val = rlu(E.sample, E.spike), glow = Math.min(1, val / 1200), pw = pumpWorks(E.coupled, E.sample, E.spike);
    /* Left: Dark-box vial + Luminometer */
    txt('LUMINOMETER', 165, 34, '#f2b84b', 16, 'center');
    ctx.strokeStyle = '#93aeb6'; ctx.lineWidth = 2; ctx.strokeRect(50, 56, 230, 270);
    /* Vial */
    if (glow > 0.02) {
      var rg = ctx.createRadialGradient(165, 200, 8, 165, 200, 85);
      rg.addColorStop(0, 'rgba(242,184,75,' + (0.75 * glow) + ')');
      rg.addColorStop(1, 'rgba(242,184,75,0)');
      ctx.fillStyle = rg; ctx.fillRect(60, 70, 210, 240);
    }
    ctx.strokeStyle = '#cfe9ea'; ctx.lineWidth = 3; ctx.strokeRect(130, 100, 70, 170);
    ctx.fillStyle = glow > 0.02 ? 'rgba(242,184,75,' + (0.25 + 0.65 * glow) + ')' : 'rgba(147,174,182,.2)';
    ctx.fillRect(133, 155, 64, 112);
    txt(val + ' RLU', 165, 308, glow > 0 ? '#f2b84b' : '#93aeb6', 18, 'center');
    txt('SAMPLE: ' + E.sample.toUpperCase(), 165, 360, '#eaf4f4', 16, 'center');
    txt(E.sample === 'boiled' ? 'ENZYME DENATURED' : '12 RLU / µmol/L', 165, 388, E.sample === 'boiled' ? '#f2a3c0' : '#93aeb6', 16, 'center');

    /* Right: Coupled Pump Hologram */
    txt('COUPLED PUMP', 470, 34, '#3fe0cf', 16, 'center');
    ctx.fillStyle = 'rgba(20,55,67,.85)'; ctx.fillRect(330, 175, 270, 32);
    /* Pump protein */
    ctx.fillStyle = pw ? '#3fe0cf' : '#93aeb6'; ctx.fillRect(435, 145, 60, 90);
    txt(pw ? 'PUMP ON' : 'STALLED', 465, 198, '#061820', 16, 'center');
    if (pw) {
      var off = (E.t * 45) % 80;
      ctx.fillStyle = '#6fdc9e';
      ctx.beginPath(); ctx.arc(465, 140 - off, 8, 0, Math.PI * 2); ctx.fill();
      txt('ATP → ADP + Pᵢ', 465, 274, '#f2b84b', 16, 'center');
      txt('UPHILL WORK DONE ✓', 465, 308, '#6fdc9e', 16, 'center');
    } else {
      txt(E.heat ? 'HEAT WASTED (0 WORK)' : 'NO ATP COUPLED', 465, 274, '#f2a3c0', 16, 'center');
      txt('UPHILL JOB STALLED', 465, 308, '#93aeb6', 16, 'center');
    }
    txt(E.coupled ? 'MODE: JOB + ATP' : 'MODE: JOB ALONE', 465, 360, '#eaf4f4', 16, 'center');
  }
  (function loop() { E.t += 1 / 30; if (pumpWorks(E.coupled, E.sample, E.spike)) draw(); requestAnimationFrame(loop); })();

  window.KIA_TOY_III2 = {
    rlu: rlu, pumpWorks: pumpWorks,
    state: function () { return { sample: E.sample, spike: E.spike, coupled: E.coupled, rlu: rlu(E.sample, E.spike), pump: pumpWorks(E.coupled, E.sample, E.spike) }; },
    solve: function (id) {
      refs.pick(id);
      if (id === 'M1') { E.sample = 'fresh'; E.spike = 50; measure(); }
      if (id === 'M2') { E.sample = 'fresh'; E.coupled = false; E.heat = true; measure(); E.coupled = true; E.spike = 50; measure(); }
      if (id === 'M3') { E.spike = 0; E.sample = 'fresh'; measure(); E.sample = 'blank'; measure(); }
      if (id === 'M4') { E.sample = 'boiled'; E.spike = 60; measure(); }
      sync(); lockIn();
    }
  };
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.toy = { hook: 'KIA_TOY_III2', missions: [
    { id: 'M1', answer: 'FRESH extract + ≥40 µmol/L ATP spike gives ≥720 RLU.' },
    { id: 'M2', answer: 'WARM HEAT on JOB ALONE stalls; JOB + ATP with ≥40 µmol/L runs the pump.' },
    { id: 'M3', answer: 'At 0 spike, FRESH reads 240 RLU (native ATP) while BLANK reads 0 RLU.' },
    { id: 'M4', answer: 'BOILED extract reads 0 RLU even at 60+ µmol/L ATP because luciferase is denatured.' }
  ] };
  refs.pick('M1');
})();
