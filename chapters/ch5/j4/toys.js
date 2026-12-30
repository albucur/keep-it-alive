/* Keep It Alive · V.4 · SWITCH PLATES (window.KIA_TOY_V4). */
(function () {
  'use strict';
  var E = { mission: 'M1', lac: true, glu: false, repOk: true, didOn: false, didOff: false, didLow: false, didBroken: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.repOk = !on;
      sync();
      refs.console(on ? 'BROKEN REPRESSOR: cannot bind operator — operon stuck ON even with zero lactose!' : 'Normal repressor restored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Bacterial lac operon switch plates and ATP waste meter');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>SUGARS</label><div class="seg"><button type="button" data-lac>LACTOSE: ON</button><button type="button" data-glu>GLUCOSE: OFF</button></div></div>' +
    '<div class="ctrl-row"><label>REPRESSOR</label><div class="seg"><button type="button" data-rep>REPRESSOR: OK</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>INCUBATE</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  $('[data-lac]').onclick = function () { E.lac = !E.lac; sync(); };
  $('[data-glu]').onclick = function () { E.glu = !E.glu; sync(); };
  $('[data-rep]').onclick = function () { E.repOk = !E.repOk; refs.breakInput.checked = !E.repOk; sync(); };

  function operonState() {
    if (!E.repOk) return E.glu ? { level: 'LOW (STUCK)', pct: 35, waste: !E.lac } : { level: 'HIGH (STUCK ON)', pct: 100, waste: !E.lac };
    if (!E.lac) return { level: 'OFF (SAVING ATP)', pct: 0, waste: false };
    if (E.glu) return { level: 'LOW (GLUCOSE FIRST)', pct: 25, waste: false };
    return { level: 'HIGH (ON)', pct: 100, waste: false };
  }

  $('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    var st = operonState();
    if (E.repOk && E.lac && !E.glu) { E.didOn = true; refs.console('Lac operon HIGH (ON): lactose lifted repressor and no glucose present — blue colonies!', 'good'); }
    else if (E.repOk && !E.lac) { E.didOff = true; refs.console('Lac operon OFF: repressor blocks RNA polymerase — zero ATP wasted.', 'good'); }
    else if (E.repOk && E.lac && E.glu) { E.didLow = true; refs.console('Glucose preference: operon stays LOW while preferred glucose is available.', 'good'); }
    else if (!E.repOk && !E.lac) { E.didBroken = true; refs.console('Constitutive waste! Broken repressor leaves operon ON even with no lactose.', 'bad'); }
    else { refs.console('Incubated: ' + st.level + '.', 'good'); }
    sync();
  };

  function checkMissions() {
    var m1 = E.didOn, m2 = E.didOff, m3 = E.didLow, m4 = E.didBroken;
    if (m1) refs.pass('M1'); if (m2) refs.pass('M2'); if (m3) refs.pass('M3'); if (m4) refs.pass('M4');
    return (m1 ? 1 : 0) + (m2 ? 1 : 0) + (m3 ? 1 : 0) + (m4 ? 1 : 0);
  }

  $('[data-lock]').onclick = function () {
    var n = checkMissions();
    var st = n === 4 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0;
    KIACH.win(st, refs, st === 3 ? 'All 4 missions cleared — operon switching & regulatory mutations mastered.' : 'Pass M1–M3 for ★★, plus M4 BONUS for ★★★.');
  };

  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    var st = operonState();
    txt('LAC OPERON SWITCH PLATES', 24, 34, '#f2b84b', 18);
    txt('EXPRESSION: ' + st.pct + '%', 616, 34, st.waste ? '#ff6b6b' : '#3fe0cf', 18, 'right');

    // DNA operon track
    ctx.fillStyle = '#133746'; ctx.fillRect(36, 78, 568, 54);
    ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 2; ctx.strokeRect(36, 78, 568, 54);
    txt('PROMOTER', 105, 111, '#eaf4f4', 16, 'center');
    txt('OPERATOR', 255, 111, '#f2b84b', 16, 'center');
    txt('lacZ / lacY / lacA GENES', 470, 111, '#5be08c', 16, 'center');

    // Repressor block
    var repBound = E.repOk && !E.lac;
    ctx.fillStyle = E.repOk ? (repBound ? '#ff6b6b' : '#93aeb6') : 'rgba(255,107,107,0.35)';
    ctx.fillRect(210, repBound ? 82 : 148, 90, 44);
    txt(E.repOk ? (repBound ? 'REPRESSOR' : 'LIFTED') : 'BROKEN', 255, repBound ? 110 : 176, '#061820', 16, 'center');

    // Agar reporter plate (left)
    ctx.fillStyle = '#09202a'; ctx.strokeStyle = '#93aeb6'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(170, 294, 96, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    var colDot = st.pct >= 80 ? '#3fe0cf' : st.pct > 0 ? '#5c9aa8' : '#d8e4e6';
    var pts = [[-36,-28],[22,-42],[44,8],[-14,38],[-48,22],[14,6],[0,-8]];
    for (var i = 0; i < pts.length; i++) {
      ctx.fillStyle = colDot;
      ctx.beginPath(); ctx.arc(170 + pts[i][0], 294 + pts[i][1], 12, 0, Math.PI * 2); ctx.fill();
    }
    txt(st.pct >= 80 ? 'BRIGHT BLUE' : st.pct > 0 ? 'PALE BLUE' : 'WHITE (OFF)', 170, 416, colDot, 16, 'center');

    // Right status panel
    txt('STATE: ' + st.level, 310, 244, st.waste ? '#ff6b6b' : '#5be08c', 16);
    txt('LACTOSE: ' + (E.lac ? 'PRESENT' : 'ABSENT'), 310, 282, '#eaf4f4', 16);
    txt('GLUCOSE: ' + (E.glu ? 'PRESENT' : 'ABSENT'), 310, 314, '#eaf4f4', 16);
    txt('REPRESSOR: ' + (E.repOk ? 'FUNCTIONAL' : 'MUTATED'), 310, 346, E.repOk ? '#3fe0cf' : '#ff6b6b', 16);
    txt(st.waste ? 'WARNING: WASTING ATP!' : 'ATP BUDGET: BALANCED', 310, 386, st.waste ? '#ff6b6b' : '#5be08c', 16);
  }

  function sync() {
    $('[data-lac]').textContent = 'LACTOSE: ' + (E.lac ? 'ON' : 'OFF');
    $('[data-lac]').setAttribute('aria-pressed', E.lac ? 'true' : 'false');
    $('[data-glu]').textContent = 'GLUCOSE: ' + (E.glu ? 'ON' : 'OFF');
    $('[data-glu]').setAttribute('aria-pressed', E.glu ? 'true' : 'false');
    $('[data-rep]').textContent = 'REPRESSOR: ' + (E.repOk ? 'OK' : 'BROKEN');
    $('[data-rep]').setAttribute('aria-pressed', E.repOk ? 'true' : 'false');
    $('[data-read]').textContent = operonState().level;
    checkMissions();
    draw();
  }

  window.KIA_TOY_V4 = { solve: function () { E.didOn = E.didOff = E.didLow = E.didBroken = true; E.lac = true; E.glu = false; E.repOk = true; sync(); $('[data-lock]').click(); } };
  sync();
})();
