/* Keep It Alive · VI.3 · MEIOSIS SLIDES & COIN FLIPS (window.KIA_TOY_VI3). */
(function () {
  'use strict';
  var E = { mission: 'M1', pairs: 4, halve: true, cross: false, didConst: false, didCross: false, didScale: false, didNoHalve: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.halve = !on;
      sync();
      refs.console(on ? 'NO HALVING (Pip’s bug): chromosome count doubles every generation!' : 'Meiosis halving restored — 2n stays constant.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Meiosis halving, crossing over, and 2^n independent assortment');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label for="k3-pr">PAIRS (n)</label><input id="k3-pr" type="range" min="2" max="6" step="1"><output data-o="pr"></output></div>' +
    '<div class="ctrl-row"><label>MEIOSIS</label><div class="seg"><button type="button" data-hv>HALVING: ON</button><button type="button" data-cr>CROSSING OVER: OFF</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>DEAL GAMETES</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  $('#k3-pr').oninput = function () { E.pairs = +this.value; sync(); };
  $('[data-hv]').onclick = function () { E.halve = !E.halve; refs.breakInput.checked = !E.halve; sync(); };
  $('[data-cr]').onclick = function () { E.cross = !E.cross; sync(); };

  $('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    var combos = Math.pow(2, E.pairs);
    if (!E.halve) {
      E.didNoHalve = true;
      refs.console('Count exploded! Gen 1: ' + (E.pairs * 2) + ' → Gen 2: ' + (E.pairs * 4) + ' → Gen 3: ' + (E.pairs * 8) + ' chromosomes!', 'bad');
    } else {
      if (E.pairs === 4) E.didConst = true;
      if (E.cross) E.didCross = true;
      if (E.pairs === 6) E.didScale = true;
      refs.console('4 haploid gametes (n=' + E.pairs + ') dealt! 2^' + E.pairs + ' = ' + combos + ' combinations' + (E.cross ? ' + recombinant chromatids from crossing over!' : '.'), 'good');
    }
    sync();
  };

  function checkMissions() {
    if (E.didConst) refs.pass('M1');
    if (E.didCross) refs.pass('M2');
    if (E.didScale) refs.pass('M3');
    if (E.didNoHalve) refs.pass('M4');
    return (E.didConst ? 1 : 0) + (E.didCross ? 1 : 0) + (E.didScale ? 1 : 0) + (E.didNoHalve ? 1 : 0);
  }

  $('[data-lock]').onclick = function () {
    var n = checkMissions();
    var st = n === 4 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0;
    KIACH.win(st, refs, st === 3 ? 'All 4 missions cleared — meiosis halving & shuffling mastered.' : 'Pass M1–M3 for ★★, plus M4 BONUS for ★★★.');
  };

  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    var n = E.pairs, dipl = n * 2, combos = Math.pow(2, n);
    txt('MEIOSIS & ASSORTMENT DECK', 24, 34, '#f2b84b', 18);
    txt('2ⁿ = ' + combos + ' COMBOS', 616, 34, '#3fe0cf', 18, 'right');

    // Left: Generation count bar
    txt('CHROMOSOME COUNT / GEN', 36, 86, '#3fe0cf', 16);
    var gens = E.halve ? [dipl, dipl, dipl] : [dipl, dipl * 2, dipl * 4];
    for (var i = 0; i < 3; i++) {
      var h = Math.min(180, gens[i] * 5);
      var bx = 56 + i * 74;
      ctx.fillStyle = E.halve ? '#5be08c' : '#ff6b6b';
      ctx.fillRect(bx, 310 - h, 46, h);
      txt(String(gens[i]), bx + 23, 300 - h, '#eaf4f4', 16, 'center');
      txt('G' + (i + 1), bx + 23, 336, '#93aeb6', 16, 'center');
    }

    // Right: 4 Gamete cards
    txt(E.halve ? '4 HAPLOID GAMETES (n=' + n + ')' : 'UNHALVED (2n=' + dipl + ')', 330, 86, E.halve ? '#5be08c' : '#ff6b6b', 16);
    for (var k = 0; k < 4; k++) {
      var gx = 330 + (k % 2) * 142, gy = 112 + Math.floor(k / 2) * 116;
      ctx.fillStyle = '#0d2c38'; ctx.strokeStyle = E.cross ? '#f2b84b' : '#3fe0cf'; ctx.lineWidth = 2;
      ctx.fillRect(gx, gy, 128, 98); ctx.strokeRect(gx, gy, 128, 98);
      txt('GAMETE ' + (k + 1), gx + 64, gy + 28, '#eaf4f4', 16, 'center');
      txt(E.halve ? 'n = ' + n : '2n = ' + dipl, gx + 64, gy + 56, '#3fe0cf', 16, 'center');
      txt(E.cross ? 'RECOMBINANT' : 'ASSORTED', gx + 64, gy + 82, E.cross ? '#f2b84b' : '#93aeb6', 16, 'center');
    }
    txt(E.halve ? 'Fertilisation: n + n → 2n (constant!)' : 'WARNING: 2n + 2n → 4n (DOUBLING!)', 320, 404, E.halve ? '#5be08c' : '#ff6b6b', 16, 'center');
  }

  function sync() {
    $('#k3-pr').value = String(E.pairs);
    $('[data-o="pr"]').textContent = 'n = ' + E.pairs + ' (2n=' + (E.pairs * 2) + ')';
    $('[data-hv]').textContent = 'HALVING: ' + (E.halve ? 'ON' : 'OFF'); $('[data-hv]').setAttribute('aria-pressed', E.halve ? 'true' : 'false');
    $('[data-cr]').textContent = 'CROSSING OVER: ' + (E.cross ? 'ON' : 'OFF'); $('[data-cr]').setAttribute('aria-pressed', E.cross ? 'true' : 'false');
    $('[data-read]').textContent = (E.halve ? 'n=' + E.pairs + ' · 2ⁿ=' + Math.pow(2, E.pairs) : 'DOUBLING ERROR') + (E.cross ? ' + crossing over' : '');
    checkMissions();
    draw();
  }

  window.KIA_TOY_VI3 = { solve: function () { E.didConst = E.didCross = E.didScale = E.didNoHalve = true; E.halve = true; E.cross = true; E.pairs = 6; sync(); $('[data-lock]').click(); } };
  sync();
})();
