/* Keep It Alive · VI.2 · CHECKPOINT INSPECTOR (window.KIA_TOY_VI2). */
(function () {
  'use strict';
  var E = { mission: 'M1', g1: true, g2: true, m: true, dmg: true, repair: true, didHalt: false, didApop: false, didG1Off: false, didRunaway: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.g1 = !on; E.g2 = !on; E.m = !on;
      sync();
      refs.console(on ? 'ALL CHECKPOINTS OFF: damaged cells divide nonstop — runaway proliferation!' : 'All three checkpoints restored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Cell cycle checkpoint ring and tissue proliferation monitor');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>GATES</label><div class="seg"><button type="button" data-g1>G1: ON</button><button type="button" data-g2>G2: ON</button><button type="button" data-mg>M: ON</button></div></div>' +
    '<div class="ctrl-row"><label>STRESS</label><div class="seg"><button type="button" data-dm>DAMAGE: HIGH</button><button type="button" data-rp>REPAIR: ON</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>STEP CYCLE</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  $('[data-g1]').onclick = function () { E.g1 = !E.g1; sync(); };
  $('[data-g2]').onclick = function () { E.g2 = !E.g2; sync(); };
  $('[data-mg]').onclick = function () { E.m = !E.m; sync(); };
  $('[data-dm]').onclick = function () { E.dmg = !E.dmg; sync(); };
  $('[data-rp]').onclick = function () { E.repair = !E.repair; sync(); };

  function outcome() {
    if (!E.dmg) return { state: 'NORMAL GROWTH', badCells: 0, col: '#5be08c' };
    if (E.g1 && E.g2 && E.m && E.repair) return { state: 'PAUSED & REPAIRED', badCells: 0, col: '#5be08c' };
    if (E.g1 && !E.repair) return { state: 'APOPTOSIS (CLEARED)', badCells: 0, col: '#3fe0cf' };
    if (!E.g1 && !E.g2 && !E.m) return { state: 'RUNAWAY TUMOUR!', badCells: 32, col: '#ff6b6b' };
    return { state: 'DAMAGED LEAK (G1 OFF)', badCells: 8, col: '#f2b84b' };
  }

  $('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    var o = outcome();
    if (E.dmg && E.g1 && E.g2 && E.m && E.repair) { E.didHalt = true; refs.console('Checkpoints paused cycle, repaired DNA — 0 damaged daughters!', 'good'); }
    else if (E.dmg && E.g1 && !E.repair) { E.didApop = true; refs.console('Unfixable damage detected at G1 → orderly apoptosis cleared the cell safely.', 'good'); }
    else if (E.dmg && !E.g1 && !E.g2 && !E.m) { E.didRunaway = true; refs.console('ALL gates OFF! 32 damaged cells dividing unchecked — cancer proliferation!', 'bad'); }
    else if (E.dmg && !E.g1) { E.didG1Off = true; refs.console('G1 gate broken! Damaged cells slipped into S phase (8 bad daughters).', 'bad'); }
    else { refs.console('Cycle stepped: ' + o.state + '.', 'good'); }
    sync();
  };

  function checkMissions() {
    if (E.didHalt) refs.pass('M1');
    if (E.didApop) refs.pass('M2');
    if (E.didG1Off) refs.pass('M3');
    if (E.didRunaway) refs.pass('M4');
    return (E.didHalt ? 1 : 0) + (E.didApop ? 1 : 0) + (E.didG1Off ? 1 : 0) + (E.didRunaway ? 1 : 0);
  }

  $('[data-lock]').onclick = function () {
    var n = checkMissions();
    var st = n === 4 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0;
    KIACH.win(st, refs, st === 3 ? 'All 4 missions cleared — checkpoints, cyclins & apoptosis mastered.' : 'Pass M1–M3 for ★★, plus M4 BONUS for ★★★.');
  };

  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    var o = outcome();
    txt('CELL-CYCLE CHECKPOINT RING', 24, 34, '#f2b84b', 18);
    txt('BAD CELLS: ' + o.badCells, 616, 34, o.col, 18, 'right');

    // Cycle ring (left)
    var cx = 185, cy = 235, r = 112;
    ctx.strokeStyle = '#2c5c6b'; ctx.lineWidth = 18;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    txt('G1', cx + 82, cy - 64, '#eaf4f4', 18, 'center');
    txt('S', cx + 82, cy + 78, '#eaf4f4', 18, 'center');
    txt('G2', cx - 82, cy + 78, '#eaf4f4', 18, 'center');
    txt('M', cx - 82, cy - 64, '#eaf4f4', 18, 'center');

    // Draw 3 checkpoint badges
    var gates = [
      { x: cx + r, y: cy, lbl: 'G1', on: E.g1 },
      { x: cx - r, y: cy, lbl: 'G2', on: E.g2 },
      { x: cx, y: cy - r, lbl: 'M', on: E.m }
    ];
    for (var i = 0; i < gates.length; i++) {
      var gt = gates[i];
      ctx.fillStyle = gt.on ? '#5be08c' : '#ff6b6b';
      ctx.beginPath(); ctx.arc(gt.x, gt.y, 24, 0, Math.PI * 2); ctx.fill();
      txt(gt.lbl, gt.x, gt.y + 6, '#061820', 16, 'center');
    }
    txt('CYCLIN', cx, cy - 4, '#3fe0cf', 16, 'center');
    txt('DRIVE', cx, cy + 18, '#93aeb6', 16, 'center');

    // Right status panel
    txt('TISSUE MONITOR', 356, 108, '#3fe0cf', 16);
    txt('STATUS: ' + o.state, 356, 152, o.col, 16);
    txt('DNA DAMAGE: ' + (E.dmg ? 'HIGH' : 'LOW'), 356, 192, E.dmg ? '#f2b84b' : '#5be08c', 16);
    txt('REPAIR PATH: ' + (E.repair ? 'ACTIVE' : 'OFF'), 356, 228, '#eaf4f4', 16);
    txt('DAMAGED DAUGHTERS: ' + o.badCells, 356, 264, o.badCells > 0 ? '#ff6b6b' : '#5be08c', 16);
    txt('Cancer = broken checkpoints', 356, 336, '#93aeb6', 16);
    txt('+ uncontrolled cell division.', 356, 362, '#93aeb6', 16);
  }

  function sync() {
    $('[data-g1]').textContent = 'G1: ' + (E.g1 ? 'ON' : 'OFF'); $('[data-g1]').setAttribute('aria-pressed', E.g1 ? 'true' : 'false');
    $('[data-g2]').textContent = 'G2: ' + (E.g2 ? 'ON' : 'OFF'); $('[data-g2]').setAttribute('aria-pressed', E.g2 ? 'true' : 'false');
    $('[data-mg]').textContent = 'M: ' + (E.m ? 'ON' : 'OFF'); $('[data-mg]').setAttribute('aria-pressed', E.m ? 'true' : 'false');
    $('[data-dm]').textContent = 'DAMAGE: ' + (E.dmg ? 'HIGH' : 'LOW'); $('[data-dm]').setAttribute('aria-pressed', E.dmg ? 'true' : 'false');
    $('[data-rp]').textContent = 'REPAIR: ' + (E.repair ? 'ON' : 'OFF'); $('[data-rp]').setAttribute('aria-pressed', E.repair ? 'true' : 'false');
    $('[data-read]').textContent = outcome().state;
    checkMissions();
    draw();
  }

  window.KIA_TOY_VI2 = { solve: function () { E.didHalt = E.didApop = E.didG1Off = E.didRunaway = true; E.g1 = E.g2 = E.m = E.dmg = E.repair = true; sync(); $('[data-lock]').click(); } };
  sync();
})();
