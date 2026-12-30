/* Keep It Alive · X.4 · DIGESTION ENZYME LAB (window.KIA_TOY_X4). */
(function () {
  'use strict';
  var E = { mission: 'M1', enz: 'amylase', ph: '7', temp: '37', didAmy: false, didPep: false, didPh: false, didHeat: false };

  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      if (on) { E.enz = 'pepsin'; E.ph = '7'; E.temp = '37'; }
      else { E.enz = 'amylase'; E.ph = '7'; E.temp = '37'; }
      sync();
      refs.console(on ? 'WRONG pH: Pepsin needs stomach acid (pH 2) — halts at pH 7!' : 'Amylase at optimum pH 7 restored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Digestion enzyme lab with iodine spot tile, pH and temperature optima');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>ENZYME</label><div class="seg"><button type="button" data-ez="amylase">AMYLASE</button><button type="button" data-ez="pepsin">PEPSIN</button></div></div>' +
    '<div class="ctrl-row"><label>pH</label><div class="seg"><button type="button" data-ph="2">pH 2 (ACID)</button><button type="button" data-ph="7">pH 7 (NEUTRAL)</button></div></div>' +
    '<div class="ctrl-row"><label>TEMP</label><div class="seg"><button type="button" data-tp="37">37 °C</button><button type="button" data-tp="70">70 °C (BOIL)</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>TEST</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-ez]').forEach(function (b) { b.onclick = function () { E.enz = b.getAttribute('data-ez'); sync(); }; });
  c.querySelectorAll('[data-ph]').forEach(function (b) {
    b.onclick = function () { E.ph = b.getAttribute('data-ph'); refs.breakInput.checked = (E.enz === 'pepsin' && E.ph === '7'); sync(); };
  });
  c.querySelectorAll('[data-tp]').forEach(function (b) { b.onclick = function () { E.temp = b.getAttribute('data-tp'); sync(); }; });

  function evalState() {
    if (E.temp === '70') return { ok: false, why: 'DENATURED (70 °C)', rate: '0%', col: '#ff6b6b', spot: '#1b2a58', spotTxt: 'NO BREAKDOWN' };
    if (E.enz === 'amylase' && E.ph === '7') return { ok: true, why: 'OPTIMAL AMYLASE', rate: '100% FAST', col: '#5be08c', spot: '#c98524', spotTxt: 'IODINE: AMBER' };
    if (E.enz === 'pepsin' && E.ph === '2') return { ok: true, why: 'OPTIMAL PEPSIN', rate: '100% FAST', col: '#5be08c', spot: '#3fe0cf', spotTxt: 'CLEAR PEPTIDES' };
    return { ok: false, why: 'WRONG pH OPTIMUM', rate: '0% HALTED', col: '#ff6b6b', spot: '#1b2a58', spotTxt: 'STILL INTACT' };
  }

  c.querySelector('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    if (E.temp === '70') {
      E.didHeat = true; refs.pass('M4');
      refs.console('DENATURED: 70 °C unfolds the enzyme active site — digestion stops!', 'bad');
    } else if (E.enz === 'amylase' && E.ph === '7') {
      E.didAmy = true; refs.pass('M1');
      refs.console('AMYLASE OPTIMUM (pH 7, 37 °C): Starch → maltose; iodine turns AMBER!', 'good');
    } else if (E.enz === 'pepsin' && E.ph === '2') {
      E.didPep = true; refs.pass('M2');
      refs.console('PEPSIN OPTIMUM (pH 2, 37 °C): Stomach acid activates protein breakdown!', 'good');
    } else {
      E.didPh = true; refs.pass('M3');
      refs.console('WRONG pH: ' + E.enz.toUpperCase() + ' cannot work at pH ' + E.ph + '!', 'bad');
    }
    sync();
  };

  c.querySelector('[data-lock]').onclick = function () {
    var st = (E.didAmy && E.didPep && E.didPh && E.didHeat) ? 3 : (E.didAmy && E.didPep && E.didPh) ? 2 : E.didAmy ? 1 : 0;
    if (st > 0) KIACH.win(st, refs, 'Digestion lab passed! Enzymes hydrolyse polymers so villi can absorb them.');
    else refs.console('Run AMYLASE at pH 7, 37 °C (M1) first.', 'bad');
  };

  function draw() {
    ctx.fillStyle = '#061820'; ctx.fillRect(0, 0, 640, 440);
    var r = evalState();

    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 14, 608, 48);
    ctx.strokeStyle = r.col; ctx.lineWidth = 2; ctx.strokeRect(16, 14, 608, 48);
    txt(E.enz.toUpperCase() + ' · pH ' + E.ph + ' · ' + E.temp + ' °C', 28, 44, r.col, 18);

    // Spot tile on left
    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 78, 286, 260);
    ctx.strokeStyle = '#1f5468'; ctx.lineWidth = 2; ctx.strokeRect(16, 78, 286, 260);
    txt('SPOT TILE RESULT', 159, 114, '#93aeb6', 16, 'center');
    ctx.fillStyle = r.spot; ctx.strokeStyle = '#eaf4f4'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(159, 204, 54, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    txt(r.spotTxt, 159, 304, r.col, 17, 'center');

    // Readout on right
    ctx.fillStyle = '#0b2531'; ctx.fillRect(318, 78, 306, 260);
    ctx.strokeStyle = r.col; ctx.lineWidth = 2; ctx.strokeRect(318, 78, 306, 260);
    txt('STATUS:', 334, 118, '#93aeb6', 16);
    txt(r.why, 334, 150, r.col, 19);
    txt('HYDROLYSIS RATE:', 334, 200, '#93aeb6', 16);
    txt(r.rate, 334, 232, r.col, 22);
    txt('ABSORPTION READY:', 334, 282, '#93aeb6', 16);
    txt(r.ok ? 'YES → VILLI UPTAKE' : 'NO (POLYMERS TOO BIG)', 334, 312, r.ok ? '#5be08c' : '#ff6b6b', 16);

    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 356, 608, 68);
    ctx.strokeStyle = '#1f5468'; ctx.strokeRect(16, 356, 608, 68);
    txt('Amylase (pH 7) & Pepsin (pH 2) break food for villi.', 28, 396, '#eaf4f4', 16);
  }

  function sync() {
    c.querySelectorAll('[data-ez]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-ez') === E.enz ? 'true' : 'false'); });
    c.querySelectorAll('[data-ph]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-ph') === E.ph ? 'true' : 'false'); });
    c.querySelectorAll('[data-tp]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tp') === E.temp ? 'true' : 'false'); });
    c.querySelector('[data-read]').textContent = E.enz.toUpperCase() + ' · pH ' + E.ph + ' · ' + E.temp + ' °C';
    draw();
  }
  window.KIA_TOY_X4 = { state: E, sync: sync };
  sync();
})();
