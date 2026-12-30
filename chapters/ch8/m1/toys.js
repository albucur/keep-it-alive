/* Keep It Alive · VIII.1 · SCALE COMPARISON (window.KIA_TOY_VIII1). */
(function () {
  'use strict';
  var E = { mission: 'M1', cal: true, cell: 'bact', didBact: false, didGiant: false, didEuk: false, didFault: false };
  var CELLS = {
    bact:  { name: 'BACTERIUM (2 µm)',   diam: 2,  sav: 3.0,  epg: '1× (OPTIMAL)',   col: '#3fe0cf', desc: 'Outer membrane powers ~4,000 genes cleanly.' },
    giant: { name: 'GIANT BACT (20 µm)', diam: 20, sav: 0.3,  epg: '0.1× (STARVED)', col: '#ff6b6b', desc: '10× wider → 1,000× volume, only 100× membrane!' },
    euk:   { name: 'EUKARYOTE (20 µm)',  diam: 20, sav: 18.0, epg: '5,000× (RICH)',  col: '#5be08c', desc: 'Internal mitochondria fold huge cristae area!' }
  };

  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.cal = !on;
      sync();
      refs.console(on ? 'UNCALIBRATED: eyepiece graticule readings are off by 10×!' : 'Graticule calibrated (1 unit = 2.5 µm).', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Graticule calibration and prokaryotic vs eukaryotic scale comparison');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>CELL</label><div class="seg"><button type="button" data-cell="bact">BACT 2µm</button><button type="button" data-cell="giant">GIANT 20µm</button><button type="button" data-cell="euk">EUK 20µm</button></div></div>' +
    '<div class="ctrl-row"><label>CALIBRATE</label><div class="seg"><button type="button" data-cal="1">ON (2.5 µm)</button><button type="button" data-cal="0">OFF (10× ERR)</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>MEASURE</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-cell]').forEach(function (b) { b.onclick = function () { E.cell = b.getAttribute('data-cell'); sync(); }; });
  c.querySelectorAll('[data-cal]').forEach(function (b) {
    b.onclick = function () {
      E.cal = b.getAttribute('data-cal') === '1';
      refs.breakInput.checked = !E.cal;
      sync();
    };
  });

  c.querySelector('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    if (!E.cal) {
      E.didFault = true; refs.pass('M4');
      refs.console('FAULT CAUGHT: Uncalibrated graticule is off by 10×!', 'bad');
    } else if (E.cell === 'bact') {
      E.didBact = true; refs.pass('M1');
      refs.console('CALIBRATED: 2 µm bacterium keeps high SA:V and full ATP/gene.', 'good');
    } else if (E.cell === 'giant') {
      E.didGiant = true; refs.pass('M2');
      refs.console('WALL HIT: 20 µm bacterium drops SA:V 10× — energy/gene starves!', 'bad');
    } else {
      E.didEuk = true; refs.pass('M3');
      refs.console('WALL BROKEN: Internal mitochondria deliver 5,000× energy/gene!', 'good');
    }
    sync();
  };

  c.querySelector('[data-lock]').onclick = function () {
    var st = (E.didBact && E.didGiant && E.didEuk && E.didFault) ? 3 : (E.didBact && E.didGiant && E.didEuk) ? 2 : E.didBact ? 1 : 0;
    if (st > 0) KIACH.win(st, refs, 'Scale & energy-per-gene ceiling mapped! Internal mitochondria break the SA:V wall.');
    else refs.console('Measure calibrated BACT 2µm (M1) first before locking in.', 'bad');
  };

  function draw() {
    ctx.fillStyle = '#061820'; ctx.fillRect(0, 0, 640, 440);
    var d = CELLS[E.cell];
    var shown = E.cal ? d.diam : d.diam * 10;

    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 16, 608, 48);
    ctx.strokeStyle = '#1f5468'; ctx.lineWidth = 2; ctx.strokeRect(16, 16, 608, 48);
    txt('GRATICULE SCALE LAB', 30, 46, '#3fe0cf', 18);
    txt(E.cal ? 'CAL: 1 UNIT = 2.5 µm' : 'UNCALIBRATED (10× ERR)', 610, 46, E.cal ? '#5be08c' : '#ff6b6b', 16, 'right');

    ctx.save();
    ctx.beginPath(); ctx.arc(176, 224, 122, 0, Math.PI * 2);
    ctx.fillStyle = '#071f29'; ctx.fill();
    ctx.strokeStyle = '#2c6d84'; ctx.lineWidth = 3; ctx.stroke();
    ctx.clip();
    ctx.strokeStyle = '#3fe0cf66'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(54, 224); ctx.lineTo(298, 224); ctx.stroke();
    for (var i = 0; i <= 10; i++) {
      var gx = 76 + i * 20;
      ctx.beginPath(); ctx.moveTo(gx, 214); ctx.lineTo(gx, 234); ctx.stroke();
    }
    if (E.cell === 'bact') {
      ctx.fillStyle = '#3fe0cf44'; ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(154, 212, 44, 24, 12); ctx.fill(); ctx.stroke();
    } else if (E.cell === 'giant') {
      ctx.fillStyle = '#ff6b6b28'; ctx.strokeStyle = '#ff6b6b'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(176, 224, 80, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      txt('LOW SA:V', 176, 230, '#ff6b6b', 16, 'center');
    } else {
      ctx.fillStyle = '#5be08c22'; ctx.strokeStyle = '#5be08c'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(176, 224, 80, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f2b84b44'; ctx.strokeStyle = '#f2b84b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(154, 206, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      var mpos = [[212, 188], [216, 246], [150, 264], [124, 234], [196, 216]];
      for (var k = 0; k < mpos.length; k++) {
        ctx.fillStyle = '#ff6b6b88'; ctx.strokeStyle = '#f2b84b'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(mpos[k][0], mpos[k][1], 14, 7, 0.4 * k, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }
    ctx.restore();

    ctx.fillStyle = '#0b2531'; ctx.fillRect(326, 86, 298, 268);
    ctx.strokeStyle = d.col; ctx.lineWidth = 2; ctx.strokeRect(326, 86, 298, 268);
    txt(d.name, 342, 120, '#eaf4f4', 18);
    txt('MEASURED DIAMETER:', 342, 160, '#93aeb6', 16);
    txt(shown + ' µm' + (E.cal ? '' : ' (10× OFF)'), 342, 188, E.cal ? '#eaf4f4' : '#ff6b6b', 20);
    txt('EFFECTIVE MEMBRANE SA:V:', 342, 228, '#93aeb6', 16);
    txt(d.sav.toFixed(1) + ' µm⁻¹', 342, 256, d.col, 20);
    txt('ENERGY PER GENE:', 342, 296, '#93aeb6', 16);
    txt(d.epg, 342, 324, d.col, 20);

    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 370, 608, 54);
    ctx.strokeStyle = '#1f5468'; ctx.strokeRect(16, 370, 608, 54);
    txt(d.desc, 28, 403, '#eaf4f4', 16);
  }

  function sync() {
    c.querySelectorAll('[data-cell]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-cell') === E.cell ? 'true' : 'false'); });
    c.querySelectorAll('[data-cal]').forEach(function (b) { b.setAttribute('aria-pressed', (b.getAttribute('data-cal') === '1') === E.cal ? 'true' : 'false'); });
    var d = CELLS[E.cell];
    c.querySelector('[data-read]').textContent = d.name + ' · SA:V ' + d.sav.toFixed(1) + ' · ' + d.epg;
    draw();
  }
  window.KIA_TOY_VIII1 = { state: E, sync: sync };
  sync();
})();
