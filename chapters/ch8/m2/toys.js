/* Keep It Alive · VIII.2 · EVIDENCE TABLE (window.KIA_TOY_VIII2). */
(function () {
  'use strict';
  var E = { mission: 'M1', org: 'mito', clues: [true, true, true, true, true], didMito: false, didWeak: false, didChloro: false, didPair: false };
  var CLUES = [
    '1. Double membrane (engulfment)',
    '2. Circular naked bacterial DNA',
    '3. Bacterial 70S ribosomes',
    '4. Divides by binary fission',
    '5. Bacterial rRNA sequence match'
  ];

  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.clues = on ? [true, false, false, false, false] : [true, true, true, true, true];
      sync();
      refs.console(on ? 'SINGLE-CLUE CASE (20%): One clue alone is too weak!' : 'All 5 independent clues restored (100%).', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Endosymbiosis evidence sorting table for mitochondria and chloroplasts');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>ORGANELLE</label><div class="seg"><button type="button" data-org="mito">MITOCHONDRION</button><button type="button" data-org="chloro">CHLOROPLAST</button></div></div>' +
    '<div class="ctrl-row"><label>CLUES</label><div class="seg"><button type="button" data-set="all">ALL 5 (100%)</button><button type="button" data-set="one">ONLY 1 (20%)</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>EVALUATE</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  function countOn() { var n = 0; for (var i = 0; i < 5; i++) if (E.clues[i]) n++; return n; }

  c.querySelectorAll('[data-org]').forEach(function (b) { b.onclick = function () { E.org = b.getAttribute('data-org'); sync(); }; });
  c.querySelectorAll('[data-set]').forEach(function (b) {
    b.onclick = function () {
      var one = b.getAttribute('data-set') === 'one';
      E.clues = one ? [true, false, false, false, false] : [true, true, true, true, true];
      refs.breakInput.checked = one;
      sync();
    };
  });

  var cvEl = refs.stage.querySelector('canvas');
  if (cvEl) cvEl.addEventListener('click', function (e) {
    var r = cvEl.getBoundingClientRect();
    var x = (e.clientX - r.left) * (640 / r.width);
    var y = (e.clientY - r.top) * (440 / r.height);
    if (x >= 16 && x <= 412) {
      for (var i = 0; i < 5; i++) {
        var ry = 76 + i * 48;
        if (y >= ry && y <= ry + 40) { E.clues[i] = !E.clues[i]; sync(); break; }
      }
    }
  });

  c.querySelector('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    var n = countOn();
    if (n === 1) {
      E.didWeak = true; refs.pass('M2');
      refs.console('WEAK CASE (20%): One clue alone never proves endosymbiosis.', 'bad');
    } else if (n === 5 && E.org === 'mito') {
      E.didMito = true; E.didPair = true; refs.pass('M1'); refs.pass('M4');
      refs.console('100% LOCKED: Mitochondria descend from aerobic α-proteobacteria!', 'good');
    } else if (n === 5 && E.org === 'chloro') {
      E.didChloro = true; E.didPair = true; refs.pass('M3'); refs.pass('M4');
      refs.console('100% LOCKED: Chloroplasts descend from photosynthetic cyanobacteria!', 'good');
    } else {
      refs.console(n + '/5 clues active (' + (n * 20) + '%). Gather all 5 for an airtight case!', 'bad');
    }
    sync();
  };

  c.querySelector('[data-lock]').onclick = function () {
    var st = (E.didMito && E.didWeak && E.didChloro && E.didPair) ? 3 : (E.didMito && E.didWeak && E.didChloro) ? 2 : E.didMito ? 1 : 0;
    if (st > 0) KIACH.win(st, refs, 'Endosymbiosis proven with 5 independent structural + molecular clues!');
    else refs.console('Evaluate all 5 clues on MITOCHONDRION (M1) first.', 'bad');
  };

  function draw() {
    ctx.fillStyle = '#061820'; ctx.fillRect(0, 0, 640, 440);
    var n = countOn(), pct = n * 20;
    var isMito = E.org === 'mito';
    var acc = isMito ? '#f2b84b' : '#5be08c';

    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 14, 608, 48);
    ctx.strokeStyle = acc; ctx.lineWidth = 2; ctx.strokeRect(16, 14, 608, 48);
    txt(isMito ? 'MITOCHONDRION · α-PROTEOBACTERIA' : 'CHLOROPLAST · CYANOBACTERIA', 28, 44, acc, 18);

    for (var i = 0; i < 5; i++) {
      var y = 76 + i * 48, on = E.clues[i];
      ctx.fillStyle = on ? '#103442' : '#081d26';
      ctx.fillRect(16, y, 396, 40);
      ctx.strokeStyle = on ? '#3fe0cf' : '#1f4454'; ctx.lineWidth = 2;
      ctx.strokeRect(16, y, 396, 40);
      txt((on ? '[✓] ' : '[ ] ') + CLUES[i], 28, y + 26, on ? '#eaf4f4' : '#7e99a2', 16);
    }

    var mCol = pct === 100 ? '#5be08c' : (pct <= 20 ? '#ff6b6b' : '#f2b84b');
    ctx.fillStyle = '#0b2531'; ctx.fillRect(426, 76, 198, 232);
    ctx.strokeStyle = mCol; ctx.lineWidth = 2; ctx.strokeRect(426, 76, 198, 232);
    txt('CASE STRENGTH', 525, 108, '#93aeb6', 16, 'center');
    txt(pct + '%', 525, 158, mCol, 34, 'center');
    ctx.fillStyle = '#061820'; ctx.fillRect(446, 180, 158, 24);
    ctx.fillStyle = mCol; ctx.fillRect(446, 180, Math.round(158 * pct / 100), 24);
    txt(pct === 100 ? 'AIRTIGHT' : (pct <= 20 ? 'WEAK (1 CLUE)' : 'PARTIAL'), 525, 240, '#eaf4f4', 16, 'center');
    txt(n + ' / 5 CLUES', 525, 274, '#93aeb6', 16, 'center');

    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 328, 608, 96);
    ctx.strokeStyle = '#1f5468'; ctx.strokeRect(16, 328, 608, 96);
    txt('Click any clue row or toggle presets, then press EVALUATE.', 28, 362, '#3fe0cf', 16);
    txt('Five independent lines of evidence lock the endosymbiosis case.', 28, 398, '#eaf4f4', 16);
  }

  function sync() {
    c.querySelectorAll('[data-org]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-org') === E.org ? 'true' : 'false'); });
    var n = countOn();
    c.querySelector('[data-read]').textContent = (E.org === 'mito' ? 'Mitochondrion' : 'Chloroplast') + ' · ' + n + '/5 clues (' + (n * 20) + '%)';
    draw();
  }
  window.KIA_TOY_VIII2 = { state: E, sync: sync };
  sync();
})();
