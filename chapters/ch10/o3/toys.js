/* Keep It Alive · X.3 · HEART SPECIMEN & PULSE (window.KIA_TOY_X3). */
(function () {
  'use strict';
  var E = { mission: 'M1', valves: 'ok', state: 'rest', didRest: false, didSprint: false, didBroken: false };

  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.valves = on ? 'broken' : 'ok';
      sync();
      refs.console(on ? 'BROKEN VALVES: Blood sloshes backwards — net delivery drops to 0!' : 'One-way heart valves restored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Closed circulation heart pump, valves, and Harvey cardiac output monitor');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>VALVES</label><div class="seg"><button type="button" data-vl="ok">ONE-WAY</button><button type="button" data-vl="broken">BROKEN</button></div></div>' +
    '<div class="ctrl-row"><label>EFFORT</label><div class="seg"><button type="button" data-st="rest">REST (70 bpm)</button><button type="button" data-st="sprint">SPRINT (140 bpm)</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>PUMP</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-vl]').forEach(function (b) {
    b.onclick = function () { E.valves = b.getAttribute('data-vl'); refs.breakInput.checked = (E.valves === 'broken'); sync(); };
  });
  c.querySelectorAll('[data-st]').forEach(function (b) { b.onclick = function () { E.state = b.getAttribute('data-st'); sync(); }; });

  c.querySelector('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    if (E.valves === 'broken') {
      E.didBroken = true; refs.pass('M3');
      refs.console('BACKFLOW STALL: Without valves, blood sloshes — zero net delivery!', 'bad');
    } else if (E.state === 'rest') {
      E.didRest = true; refs.pass('M1');
      refs.console('RESTING LOOP: 70 bpm × 70 mL = 4.9 L/min (147 L in 30 min)!', 'good');
    } else {
      E.didSprint = true; refs.pass('M2');
      refs.console('SHIFT SPRINT: 140 bpm × 70 mL = 9.8 L/min — O₂ delivery doubles!', 'good');
    }
    if (E.didRest && E.didSprint && E.didBroken) refs.pass('M4');
    sync();
  };

  c.querySelector('[data-lock]').onclick = function () {
    var st = (E.didRest && E.didSprint && E.didBroken) ? 3 : (E.didRest && E.didSprint) ? 2 : E.didRest ? 1 : 0;
    if (st > 0) KIACH.win(st, refs, 'Circulation online! Harvey’s arithmetic + valves prove one-way closed flow.');
    else refs.console('Pump RESTING circulation with ONE-WAY valves (M1) first.', 'bad');
  };

  function draw() {
    ctx.fillStyle = '#061820'; ctx.fillRect(0, 0, 640, 440);
    var ok = E.valves === 'ok';
    var hr = E.state === 'rest' ? 70 : 140;
    var qL = ok ? (hr * 70 / 1000).toFixed(1) : '0.0';
    var q30 = ok ? Math.round(hr * 70 * 30 / 1000) : 0;
    var col = ok ? '#5be08c' : '#ff6b6b';

    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 14, 608, 48);
    ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(16, 14, 608, 48);
    txt('CLOSED CIRCULATION · HARVEY OUTPUT MONITOR', 28, 44, col, 18);

    // Loop diagram
    ctx.fillStyle = '#071f29'; ctx.fillRect(16, 76, 336, 266);
    ctx.strokeStyle = '#1f5468'; ctx.lineWidth = 2; ctx.strokeRect(16, 76, 336, 266);
    ctx.strokeStyle = col; ctx.lineWidth = 4;
    ctx.strokeRect(72, 114, 224, 190);

    // Heart box
    ctx.fillStyle = '#2d181b'; ctx.fillRect(126, 94, 116, 44);
    ctx.strokeStyle = '#f2b84b'; ctx.lineWidth = 2; ctx.strokeRect(126, 94, 116, 44);
    txt('HEART', 184, 122, '#f2b84b', 17, 'center');

    // Capillaries box
    ctx.fillStyle = '#103442'; ctx.fillRect(102, 282, 164, 42);
    ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 2; ctx.strokeRect(102, 282, 164, 42);
    txt('CAPILLARIES', 184, 309, '#3fe0cf', 16, 'center');

    txt(ok ? 'ARTERIES ↓' : 'SLOSH ↕', 240, 214, '#ff6b6b', 16);
    txt(ok ? '↑ VEINS' : '↕ SLOSH', 28, 214, '#3fe0cf', 16);

    // Readout box
    ctx.fillStyle = '#0b2531'; ctx.fillRect(366, 76, 258, 266);
    ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(366, 76, 258, 266);
    txt('HEART RATE (HR):', 382, 112, '#93aeb6', 16);
    txt(hr + ' bpm', 382, 140, '#eaf4f4', 20);
    txt('OUTPUT Q = HR×SV:', 382, 184, '#93aeb6', 16);
    txt(qL + ' L/min', 382, 214, col, 24);
    txt('IN 30 MINUTES:', 382, 258, '#93aeb6', 16);
    txt(q30 + ' L (vs 5 L body)', 382, 288, '#f2b84b', 18);

    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 356, 608, 68);
    ctx.strokeStyle = '#1f5468'; ctx.strokeRect(16, 356, 608, 68);
    txt(ok ? 'One-way valves drive continuous closed-loop flow.' : 'Broken valves cause backflow — circulation stalls!', 28, 396, '#eaf4f4', 16);
  }

  function sync() {
    c.querySelectorAll('[data-vl]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-vl') === E.valves ? 'true' : 'false'); });
    c.querySelectorAll('[data-st]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-st') === E.state ? 'true' : 'false'); });
    c.querySelector('[data-read]').textContent = (E.valves === 'ok' ? 'ONE-WAY' : 'BROKEN') + ' · ' + (E.state === 'rest' ? '70 bpm' : '140 bpm');
    draw();
  }
  window.KIA_TOY_X3 = { state: E, sync: sync };
  sync();
})();
