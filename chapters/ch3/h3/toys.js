/* Keep It Alive · III.3 · PROTON DAM (window.KIA_TOY_III3). Deterministic chemiosmosis simulation. */
(function () {
  'use strict';
  var E = { mission: 'M1', pumps: 2, feed: 80, turbines: 2, leaks: 0, o2: true, t: 0, wrong: 0 };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { setMission(id); },
    onBreak: function (on) {
      E.leaks = on ? 3 : 0;
      sync();
      refs.console(on ? 'MEMBRANE LEAKS OPENED: protons bypass ATP synthase and dump energy as heat!' : 'Membrane sealed: proton gradient restored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'PROTON DAM: inner mitochondrial membrane with electron transport pumps, leaks and ATP synthase turbines');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  function sim(o) {
    var pumpFlux = o.o2 ? (o.pumps / 4) * (o.feed / 100) : 0;
    var leakFactor = 1 / (1 + o.leaks * 0.9);
    var dpH = Math.round(pumpFlux * 1.8 * leakFactor * 100) / 100;
    var turbCap = o.turbines / 4;
    var eff = o.o2 && o.pumps > 0 && o.turbines > 0 ? Math.round(leakFactor * (0.65 + 0.35 * Math.min(1, o.turbines / Math.max(1, o.pumps))) * 100) : 0;
    /* Sugar budget = 4 glucose -> max 120 ATP when pumps=4, feed=100, turbines=4, leaks=0, o2=true */
    var atp = Math.round(120 * pumpFlux * Math.min(1, turbCap / Math.max(0.25, pumpFlux * 0.85)) * leakFactor);
    if (!o.o2 || o.turbines === 0 || o.pumps === 0 || o.feed === 0) atp = 0;
    var heatWaste = Math.round(pumpFlux * (1 - leakFactor) * 100);
    return { dpH: dpH, atp: atp, eff: eff, heatWaste: heatWaste };
  }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label for="h3-p">ETC PUMPS</label><input id="h3-p" type="range" min="0" max="4" step="1"><output data-o="p"></output></div>' +
    '<div class="ctrl-row"><label for="h3-f">e⁻ FEED</label><input id="h3-f" type="range" min="0" max="100" step="10"><output data-o="f"></output></div>' +
    '<div class="ctrl-row"><label for="h3-tb">TURBINES</label><input id="h3-tb" type="range" min="0" max="4" step="1"><output data-o="tb"></output></div>' +
    '<div class="ctrl-row"><label for="h3-lk">LEAKS</label><input id="h3-lk" type="range" min="0" max="4" step="1"><output data-o="lk"></output></div>' +
    '<div class="ctrl-row"><label>OXYGEN</label><button type="button" class="btn ghost small" data-o2 aria-pressed="true">O₂ SUPPLY: ON</button></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  [['h3-p', 'pumps'], ['h3-f', 'feed'], ['h3-tb', 'turbines'], ['h3-lk', 'leaks']].forEach(function (q) {
    $('#' + q[0]).oninput = function () { E[q[1]] = +this.value; if (q[1] === 'leaks') refs.breakInput.checked = E.leaks > 0; sync(); };
  });
  $('[data-o2]').onclick = function () { E.o2 = !E.o2; sync(); refs.console(E.o2 ? 'Oxygen restored: electrons flow and proton pumping resumes.' : 'Oxygen OFF: electron chain backs up and proton pumping halts!', E.o2 ? 'good' : 'bad'); };
  $('[data-lock]').onclick = lockIn;

  function setMission(id) { E.mission = id; sync(); }

  function lockIn() {
    var st = sim(E), ok = false, why = '';
    KIA.toyRun(KIACH.cfg.id);
    if (E.mission === 'M1') {
      ok = E.o2 && E.leaks === 0 && st.dpH >= 1.2;
      why = ok ? 'Strong proton dam built (ΔpH ' + st.dpH.toFixed(2) + ') across a leak-free inner membrane!' : 'Turn O₂ ON, set LEAKS = 0, and raise PUMPS/e⁻ FEED until ΔpH ≥ 1.20.';
    } else if (E.mission === 'M2') {
      ok = E.o2 && E.leaks === 0 && st.atp >= 100 && st.eff >= 85;
      why = ok ? 'Target hit: ' + st.atp + ' ATP at ' + st.eff + '% efficiency from one sugar budget!' : 'Reach ≥100 ATP and ≥85% efficiency with O₂ ON and 0 LEAKS (raise pumps, e⁻ feed, and turbines).';
    } else if (E.mission === 'M3') {
      ok = !E.o2 && E.pumps >= 2 && E.feed >= 50 && st.atp === 0;
      why = ok ? 'Without O₂ as the final electron acceptor, the ETC backs up, ΔpH collapses to 0, and ATP drops to 0.' : 'Keep PUMPS ≥ 2 and e⁻ FEED ≥ 50%, switch O₂ SUPPLY OFF, then LOCK IN.';
    } else if (E.mission === 'M4') {
      ok = E.o2 && E.pumps >= 3 && E.turbines >= 2 && E.leaks >= 2 && st.eff <= 45;
      why = ok ? 'Uncoupled: ' + E.leaks + ' leaks drain protons straight to heat (efficiency crashed to ' + st.eff + '%).' : 'With O₂ ON, PUMPS ≥ 3, TURBINES ≥ 2, poke at least 2 LEAKS and LOCK IN.';
    }
    if (ok) {
      refs.pass(E.mission);
      refs.console(why, 'good');
      if (refs.passed('M1')) {
        var st = refs.passed('M4') && refs.passed('M2') && refs.passed('M3') ? 3 : (refs.passed('M2') && refs.passed('M3')) ? 2 : 1;
        KIACH.win(st, refs, "Proton Dam complete: ETC pumps + oxygen build ΔpH across a leak-free inner membrane and spin ATP synthase to 100+ ATP.");
      }
    } else {
      E.wrong++;
      KIA.toyMission(KIACH.cfg.id, E.mission, false);
      refs.console(why, 'bad');
    }
  }

  function sync() {
    $('#h3-p').value = E.pumps; $('#h3-f').value = E.feed; $('#h3-tb').value = E.turbines; $('#h3-lk').value = E.leaks;
    $('[data-o="p"]').textContent = String(E.pumps); $('[data-o="f"]').textContent = E.feed + '%';
    $('[data-o="tb"]').textContent = String(E.turbines); $('[data-o="lk"]').textContent = String(E.leaks);
    $('[data-o2]').textContent = 'O₂ SUPPLY: ' + (E.o2 ? 'ON' : 'OFF');
    $('[data-o2]').setAttribute('aria-pressed', E.o2 ? 'true' : 'false');
    var st = sim(E);
    $('[data-read]').textContent = 'ΔpH ' + st.dpH.toFixed(2) + ' · ' + st.atp + ' ATP · EFF ' + st.eff + '%';
    draw();
  }

  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    var st = sim(E);
    /* Intermembrane space glow proportional to proton gradient */
    ctx.fillStyle = 'rgba(63,224,207,' + (0.06 + 0.24 * Math.min(1, st.dpH / 1.8)) + ')';
    ctx.fillRect(24, 52, 592, 138);
    txt('INTERMEMBRANE SPACE (HIGH H⁺)', 320, 36, '#3fe0cf', 16, 'center');
    /* Inner membrane bilayer */
    ctx.fillStyle = '#143743'; ctx.fillRect(24, 190, 592, 46);
    ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 2; ctx.strokeRect(24, 190, 592, 46);
    /* ETC Pumps */
    for (var i = 0; i < E.pumps; i++) {
      var px = 70 + i * 74;
      ctx.fillStyle = E.o2 ? '#f2b84b' : '#93aeb6'; ctx.fillRect(px, 176, 36, 74);
      txt('P', px + 18, 219, '#061820', 16, 'center');
    }
    /* Leaks */
    for (var k = 0; k < E.leaks; k++) {
      var lx = 360 + k * 24;
      ctx.fillStyle = '#f2a3c0'; ctx.fillRect(lx, 188, 12, 50);
    }
    /* ATP Synthase Turbines */
    for (var j = 0; j < E.turbines; j++) {
      var tx = 468 + j * 36;
      ctx.fillStyle = st.atp > 0 ? '#6fdc9e' : '#93aeb6';
      ctx.fillRect(tx, 180, 22, 66);
      ctx.beginPath(); ctx.arc(tx + 11, 256, 13, 0, Math.PI * 2); ctx.fill();
    }
    /* Animated proton dots */
    var nH = Math.round(st.dpH * 28);
    ctx.fillStyle = '#3fe0cf';
    for (var p = 0; p < nH; p++) {
      var hx = 40 + ((p * 47 + E.t * 35) % 560);
      var hy = 66 + ((p * 29) % 112);
      ctx.beginPath(); ctx.arc(hx, hy, 4, 0, Math.PI * 2); ctx.fill();
    }
    /* Bottom matrix readouts (well clear of bottom-right f button) */
    txt('MATRIX (ATP SYNTHESIS)', 260, 304, '#93aeb6', 16, 'center');
    txt('ATP: ' + st.atp + ' / 120', 40, 356, st.atp >= 100 ? '#6fdc9e' : '#f2b84b', 18);
    txt('EFFICIENCY: ' + st.eff + '%', 235, 356, st.eff >= 85 ? '#3fe0cf' : '#f2a3c0', 18);
    txt('ΔpH: ' + st.dpH.toFixed(2) + (E.o2 ? '' : ' · NO O₂') + (E.leaks ? ' · HEAT LEAK' : ''), 40, 396, '#eaf4f4', 16);
  }
  (function loop() { E.t += 1 / 30; draw(); requestAnimationFrame(loop); })();

  window.KIA_TOY_III3 = {
    sim: sim,
    state: function () { var s = sim(E); return { pumps: E.pumps, feed: E.feed, turbines: E.turbines, leaks: E.leaks, o2: E.o2, dpH: s.dpH, atp: s.atp, eff: s.eff }; },
    solve: function (id) {
      refs.pick(id);
      if (id === 'M1') { E.o2 = true; E.leaks = 0; E.pumps = 4; E.feed = 100; }
      if (id === 'M2') { E.o2 = true; E.leaks = 0; E.pumps = 4; E.feed = 100; E.turbines = 4; }
      if (id === 'M3') { E.pumps = 4; E.feed = 100; E.o2 = false; }
      if (id === 'M4') { E.o2 = true; E.pumps = 4; E.feed = 100; E.turbines = 4; E.leaks = 3; }
      sync(); lockIn();
    }
  };
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.toy = { hook: 'KIA_TOY_III3', missions: [
    { id: 'M1', answer: 'O₂ ON, LEAKS 0, PUMPS 4, e⁻ FEED 100% → ΔpH 1.80.' },
    { id: 'M2', answer: 'O₂ ON, LEAKS 0, PUMPS 4, FEED 100%, TURBINES 4 → 120 ATP at 100% efficiency.' },
    { id: 'M3', answer: 'O₂ OFF collapses ΔpH and ATP to 0.' },
    { id: 'M4', answer: 'Opening ≥2 leaks crashes efficiency to ≤45% as protons drain as heat.' }
  ] };
  refs.pick('M1');
})();
