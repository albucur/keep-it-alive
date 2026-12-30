/* Keep It Alive · IV.2 · CHROMATOGRAPHY & LEAF DISKS (window.KIA_TOY_IV2). */
(function () {
  'use strict';
  var E = { mission: 'M1', solv: 'below', light: 'blue', tracer: 'none', ranLight: {}, didSep: false, didTracer: false, didDrown: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) { E.solv = on ? 'above' : 'below'; sync(); refs.console(on ? 'SOLVENT ABOVE ORIGIN: pigment washes into jar.' : 'Solvent below origin line.', on ? 'bad' : 'good'); }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Leaf pigment chromatography and leaf-disk flotation bench');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var RATES = { blue: 9.0, red: 8.5, green: 1.5 };
  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>SOLVENT</label><div class="seg"><button type="button" data-sv="below">BELOW LINE</button><button type="button" data-sv="above">ABOVE LINE</button></div></div>' +
    '<div class="ctrl-row"><label>LAMP COLOUR</label><div class="seg"><button type="button" data-lt="blue">BLUE</button><button type="button" data-lt="red">RED</button><button type="button" data-lt="green">GREEN</button></div></div>' +
    '<div class="ctrl-row"><label>¹⁸O TRACER</label><div class="seg"><button type="button" data-tr="none">OFF</button><button type="button" data-tr="h2o">H₂¹⁸O</button><button type="button" data-tr="co2">C¹⁸O₂</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>RUN ASSAY</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  c.querySelectorAll('[data-sv]').forEach(function (b) { b.onclick = function () { E.solv = b.getAttribute('data-sv'); refs.breakInput.checked = E.solv === 'above'; sync(); }; });
  c.querySelectorAll('[data-lt]').forEach(function (b) { b.onclick = function () { E.light = b.getAttribute('data-lt'); sync(); }; });
  c.querySelectorAll('[data-tr]').forEach(function (b) { b.onclick = function () { E.tracer = b.getAttribute('data-tr'); sync(); }; });

  $('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    if (E.solv === 'above') { E.didDrown = true; refs.console('Fault: solvent above origin washed the pigment spot into the jar!', 'bad'); }
    else { E.didSep = true; E.ranLight[E.light] = true; refs.console('Bands separated (Rf 0.30–0.90) · ' + E.light.toUpperCase() + ' disks rose at ' + RATES[E.light] + '/10 min.', 'good'); }
    if (E.tracer === 'h2o') { E.didTracer = true; refs.console('H₂¹⁸O tracer: heavy ¹⁸O₂ detected! Oxygen comes from splitting water.', 'good'); }
    else if (E.tracer === 'co2') { refs.console('C¹⁸O₂ tracer: normal ¹⁶O₂ released — CO₂ is NOT the O₂ source.', 'info'); }
    sync();
  };
  $('[data-lock]').onclick = function () {
    var ok = false, why = '';
    if (E.mission === 'M1') { ok = E.didSep && E.solv === 'below'; why = ok ? 'Four pigment bands cleanly separated (chl b 0.30, chl a 0.45, xanthophyll 0.65, carotene 0.90).' : 'Keep solvent BELOW line and click RUN ASSAY.'; }
    else if (E.mission === 'M2') { ok = !!(E.ranLight.blue && E.ranLight.red && E.ranLight.green); why = ok ? 'Action spectrum confirmed: BLUE (9.0) & RED (8.5) far outpace GREEN (1.5).' : 'Run BLUE, RED, and GREEN light assays.'; }
    else if (E.mission === 'M3') { ok = E.didTracer; why = ok ? 'Ruben & Kamen confirmed: ¹⁸O₂ came only from H₂¹⁸O (photolysis of water).' : 'Select H₂¹⁸O tracer and click RUN ASSAY.'; }
    else if (E.mission === 'M4') { ok = E.didDrown; why = ok ? 'Fault logged: submerging the origin line dissolves the spot into the solvent.' : 'Set solvent ABOVE LINE and click RUN ASSAY.'; }
    if (ok) {
      refs.pass(E.mission); refs.console(why, 'good');
      if (refs.passed('M1')) {
        var st = refs.passed('M4') && refs.passed('M2') && refs.passed('M3') ? 3 : (refs.passed('M2') && refs.passed('M3')) ? 2 : 1;
        KIACH.win(st, refs, 'Chromatography & Leaf Disks complete: pigments separate by Rf, red & blue drive flotation, and O₂ comes from water.');
      }
    } else { KIA.toyMission(KIACH.cfg.id, E.mission, false); refs.console(why, 'bad'); }
  };

  function sync() {
    c.querySelectorAll('[data-sv]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-sv') === E.solv ? 'true' : 'false'); });
    c.querySelectorAll('[data-lt]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lt') === E.light ? 'true' : 'false'); });
    c.querySelectorAll('[data-tr]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tr') === E.tracer ? 'true' : 'false'); });
    $('[data-read]').textContent = 'LAMP: ' + E.light.toUpperCase() + ' (' + RATES[E.light] + ' disks) · TRACER: ' + E.tracer.toUpperCase();
    draw();
  }
  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    txt('CHROMATOGRAPHY', 160, 38, '#f2b84b', 16, 'center');
    ctx.fillStyle = '#0e2c36'; ctx.fillRect(70, 56, 180, 320); ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 2; ctx.strokeRect(70, 56, 180, 320);
    ctx.fillStyle = '#eaf4f4'; ctx.fillRect(110, 74, 100, 270);
    ctx.fillStyle = 'rgba(63,224,207,0.35)'; ctx.fillRect(72, E.solv === 'above' ? 300 : 342, 176, E.solv === 'above' ? 74 : 32);
    if (E.solv === 'below') {
      var bands = [['CAROTENE 0.90', 100, '#f2b84b'], ['XANTHO 0.65', 155, '#e8d44d'], ['CHL A 0.45', 205, '#1ea866'], ['CHL B 0.30', 245, '#558b2f']];
      bands.forEach(function (b) { ctx.fillStyle = b[2]; ctx.fillRect(118, b[1], 84, 14); });
      txt('Rf = 0.30..0.90', 160, 408, '#3fe0cf', 16, 'center');
    } else {
      txt('WASHED OUT!', 160, 210, '#e85d5d', 18, 'center');
      txt('ORIGIN DROWNED', 160, 408, '#e85d5d', 16, 'center');
    }
    txt('LEAF-DISK BEAKER', 465, 38, '#3fe0cf', 16, 'center');
    var col = E.light === 'blue' ? '#4aa8ff' : E.light === 'red' ? '#ff6b6b' : '#4ee080';
    ctx.fillStyle = '#0e2c36'; ctx.fillRect(340, 86, 250, 260); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.strokeRect(340, 86, 250, 260);
    var nUp = Math.round(RATES[E.light]);
    for (var i = 0; i < 10; i++) {
      var up = i < nUp;
      ctx.fillStyle = '#36c978'; ctx.beginPath(); ctx.ellipse(372 + (i % 5) * 46, up ? 122 + Math.floor(i / 5) * 26 : 316, 14, 7, 0, 0, Math.PI * 2); ctx.fill();
    }
    txt('FLOATING: ' + nUp + ' / 10', 465, 378, col, 18, 'center');
    var tMsg = E.tracer === 'h2o' ? 'H₂¹⁸O → ¹⁸O₂ DETECTED' : E.tracer === 'co2' ? 'C¹⁸O₂ → ¹⁶O₂ ONLY' : 'TRACER: OFF';
    txt(tMsg, 465, 410, E.tracer === 'h2o' ? '#3fe0cf' : '#93aeb6', 16, 'center');
  }
  window.KIA_TOY_IV2 = { state: E, sync: sync };
  sync();
})();
