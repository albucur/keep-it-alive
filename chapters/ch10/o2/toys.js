/* Keep It Alive · X.2 · GILL DISSECTION VIEW (window.KIA_TOY_X2). */
(function () {
  'use strict';
  var E = { mission: 'M1', flow: 'counter', med: 'water', didCnt: false, didCon: false, didDry: false };

  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.flow = on ? 'concurrent' : 'counter';
      sync();
      refs.console(on ? 'CONCURRENT FLOW: Water & blood equilibrate at 50% — half the O₂ wasted!' : 'Countercurrent flow restored (~80% O₂ extraction).', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Fish gill countercurrent vs concurrent oxygen exchange simulation');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>FLOW</label><div class="seg"><button type="button" data-fl="counter">COUNTERCURRENT</button><button type="button" data-fl="concurrent">CONCURRENT</button></div></div>' +
    '<div class="ctrl-row"><label>MEDIUM</label><div class="seg"><button type="button" data-md="water">WATER</button><button type="button" data-md="air">DRY AIR</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>RUN FLOW</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-fl]').forEach(function (b) {
    b.onclick = function () { E.flow = b.getAttribute('data-fl'); refs.breakInput.checked = (E.flow === 'concurrent'); sync(); };
  });
  c.querySelectorAll('[data-md]').forEach(function (b) { b.onclick = function () { E.med = b.getAttribute('data-md'); sync(); }; });

  c.querySelector('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    if (E.med === 'air') {
      E.didDry = true; refs.pass('M3');
      refs.console('GILLS COLLAPSED: Exposed filaments dry out & stick together in air!', 'bad');
    } else if (E.flow === 'counter') {
      E.didCnt = true; refs.pass('M1');
      refs.console('COUNTERCURRENT (~80% O₂): Opposing flow keeps ΔO₂ positive end-to-end!', 'good');
    } else {
      E.didCon = true; refs.pass('M2');
      refs.console('CONCURRENT CAP (50% O₂): Gradient vanishes halfway along the lamella!', 'bad');
    }
    if (E.didCnt && E.didCon && E.didDry) refs.pass('M4');
    sync();
  };

  c.querySelector('[data-lock]').onclick = function () {
    var st = (E.didCnt && E.didCon && E.didDry) ? 3 : (E.didCnt && E.didCon) ? 2 : E.didCnt ? 1 : 0;
    if (st > 0) KIACH.win(st, refs, 'Gas exchange verified: countercurrent gills ~80%, land lungs stay internal & moist!');
    else refs.console('Run COUNTERCURRENT in WATER (M1) first.', 'bad');
  };

  function draw() {
    ctx.fillStyle = '#061820'; ctx.fillRect(0, 0, 640, 440);
    var dry = E.med === 'air';
    var cnt = E.flow === 'counter';
    var col = dry ? '#ff6b6b' : (cnt ? '#5be08c' : '#f2b84b');
    var pct = dry ? '8% (COLLAPSED)' : (cnt ? '80% O₂' : '50% CAP');

    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 14, 608, 48);
    ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(16, 14, 608, 48);
    txt('GILL LAMELLA · ' + (dry ? 'DRY AIR COLLAPSE' : (cnt ? 'COUNTERCURRENT' : 'CONCURRENT')), 28, 44, col, 18);

    // Water channel
    ctx.fillStyle = dry ? '#291a16' : '#0b2d3c'; ctx.fillRect(28, 86, 584, 72);
    ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 2; ctx.strokeRect(28, 86, 584, 72);
    txt('WATER →', 44, 128, '#3fe0cf', 17);
    var wVals = dry ? ['DRY', 'DRY', 'DRY', 'DRY'] : (cnt ? ['100%', '70%', '40%', '15%'] : ['100%', '75%', '55%', '50%']);
    for (var i = 0; i < 4; i++) txt(wVals[i], 184 + i * 116, 128, '#eaf4f4', 18);

    // Diffusion arrows
    for (var j = 0; j < 4; j++) {
      var ax = 204 + j * 116;
      var okArrow = !dry && (cnt || j < 2);
      txt(okArrow ? '↓ O₂' : '—', ax - 14, 188, okArrow ? '#5be08c' : '#ff6b6b', 16);
    }

    // Blood channel
    ctx.fillStyle = '#2d181b'; ctx.fillRect(28, 206, 584, 72);
    ctx.strokeStyle = '#ff6b6b'; ctx.lineWidth = 2; ctx.strokeRect(28, 206, 584, 72);
    txt(cnt ? '← BLOOD' : 'BLOOD →', 44, 248, '#ff6b6b', 17);
    var bVals = dry ? ['8%', '8%', '8%', '8%'] : (cnt ? ['80%', '55%', '25%', '5%'] : ['5%', '35%', '48%', '50%']);
    for (var k = 0; k < 4; k++) txt(bVals[k], 184 + k * 116, 248, col, 18);

    // Extraction banner
    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 298, 608, 126);
    ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(16, 298, 608, 126);
    txt('O₂ EXTRACTION: ' + pct, 28, 336, col, 22);
    txt(dry ? 'Land animals keep lungs internal & moist.' : (cnt ? 'Opposing flow keeps a gradient end to end.' : 'Same-direction flow stalls at 50% equilibrium.'), 28, 386, '#eaf4f4', 16);
  }

  function sync() {
    c.querySelectorAll('[data-fl]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-fl') === E.flow ? 'true' : 'false'); });
    c.querySelectorAll('[data-md]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-md') === E.med ? 'true' : 'false'); });
    c.querySelector('[data-read]').textContent = E.flow.toUpperCase() + ' · ' + E.med.toUpperCase();
    draw();
  }
  window.KIA_TOY_X2 = { state: E, sync: sync };
  sync();
})();
