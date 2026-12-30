/* Keep It Alive · VII.1 · COUNTING BENCH (window.KIA_TOY_VII1). */
(function () {
  'use strict';
  var E = { mission: 'M1', cross: '3to1', n: 400, didLarge: false, didSmall: false, didTest: false, didChi: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.n = on ? 8 : 400;
      sync();
      refs.console(on ? 'TINY SAMPLE (N=8): random draws give noisy ratios like 7:1 or 1:1!' : 'Large sample (N=400) restored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Corn kernel counting bench, Punnett square, and chi-square check');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>CROSS</label><div class="seg"><button type="button" data-cr="3to1">Pp × Pp (3:1)</button><button type="button" data-cr="1to1">Pp × pp (1:1)</button></div></div>' +
    '<div class="ctrl-row"><label for="l1-n">SAMPLE N</label><input id="l1-n" type="range" min="12" max="400" step="4"><output data-o="n"></output></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>TALLY</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  c.querySelectorAll('[data-cr]').forEach(function (b) { b.onclick = function () { E.cross = b.getAttribute('data-cr'); sync(); }; });
  $('#l1-n').oninput = function () { E.n = +this.value; refs.breakInput.checked = (E.n <= 12); sync(); };

  function simCounts() {
    var expP = E.cross === '3to1' ? 0.75 : 0.5;
    // Deterministic realistic sample with small-N noise
    var obsP = E.n <= 12 ? (E.cross === '3to1' ? Math.round(E.n * 0.83) : Math.round(E.n * 0.33))
      : Math.round(E.n * expP + (E.cross === '3to1' ? Math.round(E.n * 0.02) : Math.round(E.n * 0.015)));
    if (obsP > E.n) obsP = E.n;
    var obsY = E.n - obsP;
    var eP = E.n * expP, eY = E.n * (1 - expP);
    var chi2 = Math.pow(obsP - eP, 2) / eP + Math.pow(obsY - eY, 2) / eY;
    var ratio = obsY > 0 ? (obsP / obsY).toFixed(2) + ':1' : obsP + ':0';
    return { obsP: obsP, obsY: obsY, eP: eP, eY: eY, chi2: chi2, ratio: ratio };
  }

  $('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    var d = simCounts();
    if (E.cross === '3to1' && E.n >= 200) {
      E.didLarge = true;
      if (d.chi2 < 3.84) E.didChi = true;
      refs.console('Large cob (N=' + E.n + '): ' + d.obsP + ' purple : ' + d.obsY + ' yellow (' + d.ratio + ') · χ² = ' + d.chi2.toFixed(2) + ' < 3.84 ✓', 'good');
    } else if (E.cross === '3to1' && E.n <= 20) {
      E.didSmall = true;
      refs.console('Small sample noise (N=' + E.n + '): ratio jumped to ' + d.ratio + '! Count more kernels.', 'bad');
    } else if (E.cross === '1to1' && E.n >= 200) {
      E.didTest = true;
      refs.console('Test cross Pp × pp (N=' + E.n + '): ' + d.obsP + ' purple : ' + d.obsY + ' yellow (' + d.ratio + ') — 1:1 confirmed!', 'good');
    } else {
      refs.console('Tallied N=' + E.n + ': ' + d.ratio + ' (χ² = ' + d.chi2.toFixed(2) + ').', 'good');
    }
    sync();
  };

  function checkMissions() {
    if (E.didLarge) refs.pass('M1');
    if (E.didSmall) refs.pass('M2');
    if (E.didTest) refs.pass('M3');
    if (E.didChi) refs.pass('M4');
    return (E.didLarge ? 1 : 0) + (E.didSmall ? 1 : 0) + (E.didTest ? 1 : 0) + (E.didChi ? 1 : 0);
  }

  $('[data-lock]').onclick = function () {
    var n = checkMissions();
    var st = n === 4 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0;
    KIACH.win(st, refs, st === 3 ? 'All 4 missions cleared — Mendelian ratios & chi-square mastered.' : 'Pass M1–M3 for ★★, plus M4 BONUS for ★★★.');
  };

  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    var d = simCounts();
    txt('CORN KERNEL COUNTING BENCH', 24, 34, '#f2b84b', 18);
    txt('RATIO ' + d.ratio, 616, 34, d.chi2 < 3.84 ? '#5be08c' : '#ff6b6b', 18, 'right');

    // Left: Punnett Square (vector diagram!)
    txt(E.cross === '3to1' ? 'PUNNETT: Pp × Pp' : 'PUNNETT: Pp × pp', 155, 78, '#3fe0cf', 16, 'center');
    var topG = ['P', 'p'], sideG = E.cross === '3to1' ? ['P', 'p'] : ['p', 'p'];
    txt(topG[0], 118, 108, '#f2b84b', 18, 'center');
    txt(topG[1], 218, 108, '#f2b84b', 18, 'center');
    txt(sideG[0], 48, 162, '#f2b84b', 18, 'center');
    txt(sideG[1], 48, 242, '#f2b84b', 18, 'center');
    for (var r = 0; r < 2; r++) {
      for (var col = 0; col < 2; col++) {
        var gt = (topG[col] === 'P' || sideG[r] === 'P') ? (topG[col] === 'P' && sideG[r] === 'P' ? 'PP' : 'Pp') : 'pp';
        var x = 68 + col * 100, y = 118 + r * 80;
        ctx.fillStyle = gt === 'pp' ? 'rgba(242,184,75,0.22)' : 'rgba(138,92,246,0.28)';
        ctx.strokeStyle = gt === 'pp' ? '#f2b84b' : '#b794f4';
        ctx.lineWidth = 2;
        ctx.fillRect(x, y, 96, 76); ctx.strokeRect(x, y, 96, 76);
        txt(gt, x + 48, y + 36, '#eaf4f4', 18, 'center');
        txt(gt === 'pp' ? 'YELLOW' : 'PURPLE', x + 48, y + 60, gt === 'pp' ? '#f2b84b' : '#d6bcfa', 16, 'center');
      }
    }

    // Right: Kernel Tally & Chi-Square
    txt('TALLY (N = ' + E.n + ')', 330, 86, '#3fe0cf', 16);
    var pW = Math.round((d.obsP / E.n) * 240), yW = Math.round((d.obsY / E.n) * 240);
    ctx.fillStyle = '#9f7aea'; ctx.fillRect(330, 114, pW, 34);
    txt('PURPLE: ' + d.obsP + ' (exp ' + d.eP.toFixed(0) + ')', 330, 174, '#d6bcfa', 16);
    ctx.fillStyle = '#f2b84b'; ctx.fillRect(330, 198, yW, 34);
    txt('YELLOW: ' + d.obsY + ' (exp ' + d.eY.toFixed(0) + ')', 330, 258, '#f2b84b', 16);

    txt('χ² = ' + d.chi2.toFixed(2) + ' (crit 3.84)', 330, 316, d.chi2 < 3.84 ? '#5be08c' : '#ff6b6b', 16);
    txt(d.chi2 < 3.84 ? 'FITS EXPECTED RATIO ✓' : 'DEVIATES FROM RATIO', 330, 346, d.chi2 < 3.84 ? '#5be08c' : '#ff6b6b', 16);
    txt(E.n <= 20 ? 'WARNING: Small N = noisy ratio!' : 'Large N settles onto probability.', 320, 404, E.n <= 20 ? '#ff6b6b' : '#93aeb6', 16, 'center');
  }

  function sync() {
    c.querySelectorAll('[data-cr]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-cr') === E.cross ? 'true' : 'false'); });
    $('#l1-n').value = String(E.n);
    $('[data-o="n"]').textContent = 'N = ' + E.n;
    var d = simCounts();
    $('[data-read]').textContent = d.obsP + ' P : ' + d.obsY + ' Y (' + d.ratio + ') · χ²=' + d.chi2.toFixed(2);
    checkMissions();
    draw();
  }

  window.KIA_TOY_VII1 = { solve: function () { E.didLarge = E.didSmall = E.didTest = E.didChi = true; E.cross = '3to1'; E.n = 400; sync(); $('[data-lock]').click(); } };
  sync();
})();
