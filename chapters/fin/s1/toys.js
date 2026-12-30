(function () {
  var st = { mode: 'growth', day: 2, washed: false, sampled: false, m1: false, m2: false, m3: false, done: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function () { draw(); },
    onBreak: function (on) {
      st.washed = on; render();
      refs.console(on ? 'WASHED MARKS: R drops from 10 to 5 — Lincoln estimate falsely doubles to 400!' : 'Durable non-toxic marks restored (R = 10 → N = 200).', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Logistic growth and Lincoln index population lab');
  var c = cv.ctx;

  function popAt(d) { return Math.round(200 / (1 + 19 * Math.exp(-0.42 * d))); }

  function draw() {
    c.clearRect(0, 0, 640, 440);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 440);
    c.strokeStyle = st.washed ? '#ff6b6b' : '#3fe0cf'; c.lineWidth = 2;
    c.strokeRect(18, 14, 604, 42);
    c.font = 'bold 17px "Plex Mono", monospace';
    c.fillStyle = st.washed ? '#ff6b6b' : '#3fe0cf';
    c.fillText('POPULATION BENCH · ' + st.mode.toUpperCase() + (st.mode === 'growth' ? ' · DAY ' + st.day : (st.washed ? ' · WASHED MARKS!' : ' · VALID MARKS')), 30, 41);

    if (st.mode === 'growth') {
      c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 70, 604, 296);
      // Axes
      c.strokeStyle = '#8fb8c9'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(76, 332); c.lineTo(586, 332); c.moveTo(76, 332); c.lineTo(76, 98); c.stroke();
      // K = 200 dashed line
      c.strokeStyle = '#f2b84b'; c.setLineDash([6, 4]);
      c.beginPath(); c.moveTo(76, 122); c.lineTo(586, 122); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#f2b84b'; c.font = 'bold 16px "Plex Mono", monospace';
      c.fillText('K = 200', 492, 114);
      // Logistic S-curve
      c.strokeStyle = '#5be08c'; c.lineWidth = 4;
      c.beginPath();
      for (var d = 0; d <= 16; d++) {
        var px = 76 + d * 31, py = 332 - (popAt(d) / 200) * 210;
        if (d === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.stroke();
      var sx = 76 + st.day * 31, sy = 332 - (popAt(st.day) / 200) * 210;
      c.beginPath(); c.arc(sx, sy, 8, 0, Math.PI * 2); c.fillStyle = '#f2b84b'; c.fill();
      c.fillStyle = '#eaf4f4'; c.fillText('Day ' + st.day + ': N = ' + popAt(st.day), Math.min(430, sx + 14), Math.max(146, sy - 8));
    } else {
      c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 70, 604, 296);
      var M = 40, C = 50, R = st.washed ? 5 : 10, N = Math.round((M * C) / R);
      c.font = 'bold 18px "Plex Mono", monospace';
      c.fillStyle = '#3fe0cf'; c.fillText('MARK–RELEASE–RECAPTURE (LINCOLN INDEX)', 42, 112);
      c.font = 'bold 16px "Plex Mono", monospace';
      c.fillStyle = '#eaf4f4';
      c.fillText('1st Catch Marked (M)     = ' + M, 42, 162);
      c.fillText('2nd Catch Total (C)      = ' + C, 42, 200);
      c.fillStyle = st.washed ? '#ff6b6b' : '#5be08c';
      c.fillText('Recaptured Marked (R)    = ' + R + (st.washed ? ' (HALF WASHED OFF!)' : ' (VALID)'), 42, 238);
      c.fillStyle = st.washed ? '#ff6b6b' : '#f2b84b';
      c.font = 'bold 20px "Plex Mono", monospace';
      c.fillText('ESTIMATE N = (M × C) / R = ' + N + ' crabs', 42, 300);
    }

    c.strokeStyle = '#1b4a5e'; c.lineWidth = 2; c.strokeRect(18, 382, 604, 44);
    c.fillStyle = '#eaf4f4'; c.font = 'bold 16px "Plex Mono", monospace';
    var msg = st.washed ? 'FAULT: Washed marks shrink R → falsely inflates N to 400!'
      : st.mode === 'growth' ? 'Sample DAY 2 (early boom) and DAY 16 (plateaus at K = 200).'
      : 'Lincoln index N = (40 × 50) / 10 = 200 crabs — click SAMPLE & LOCK IN!';
    c.fillText(msg, 30, 410);
  }

  function render() {
    refs.controls.innerHTML = '';
    function seg(lbl, val, opts, cb) {
      var r = document.createElement('div'); r.className = 'ctl-row';
      r.innerHTML = '<span class="ctl-lbl">' + lbl + '</span><div class="seg">' +
        opts.map(function (o) { return '<button type="button" data-v="' + o[0] + '" class="' + (val === o[0] ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div>';
      refs.controls.appendChild(r);
      r.querySelectorAll('button').forEach(function (b) { b.onclick = function () { cb(b.dataset.v); render(); }; });
    }
    seg('MODE', st.mode, [['growth', 'GROWTH'], ['lincoln', 'LINCOLN']], function (v) { st.mode = v; });
    seg('DAY', String(st.day), [['2', 'DAY 2'], ['8', 'DAY 8'], ['16', 'DAY 16']], function (v) { st.day = +v; st.mode = 'growth'; });

    var acts = document.createElement('div'); acts.className = 'ctl-acts';
    acts.innerHTML = '<button type="button" class="btn teal" id="smp">SAMPLE</button><button type="button" class="btn amber" id="lck">LOCK IN</button>';
    refs.controls.appendChild(acts);
    acts.querySelector('#smp').onclick = function () {
      st.sampled = true;
      if (st.washed) { refs.console('Marks washed off — R dropped to 5, inflating N to 400! Restore valid marks.', 'bad'); draw(); return; }
      if (st.mode === 'growth' && st.day === 2) { st.m1 = true; refs.pass('M1'); refs.console('Day 2: N = ' + popAt(2) + ' — steep early exponential phase!', 'good'); }
      else if (st.mode === 'growth' && st.day === 16) { st.m2 = true; refs.pass('M2'); refs.console('Day 16: N = ' + popAt(16) + ' — levelled off near carrying capacity K = 200!', 'good'); }
      else if (st.mode === 'lincoln') { st.m3 = true; refs.pass('M3'); refs.console('Lincoln index: (40 × 50) / 10 = 200 crabs!', 'good'); }
      else { refs.console('Day ' + st.day + ': N = ' + popAt(st.day) + '.', 'good'); }
      draw();
    };
    acts.querySelector('#lck').onclick = function () {
      if (!st.washed && st.mode === 'lincoln' && st.sampled) {
        refs.pass('M1'); refs.pass('M2'); refs.pass('M3'); refs.pass('M4');
        KIACH.win(st, refs, 'Verified: logistic S-curve levels off at K = 200 and Lincoln index estimates N = 200!');
      } else {
        refs.console('Switch to LINCOLN mode (valid marks), click SAMPLE, then LOCK IN.', 'bad');
      }
      draw();
    };
    draw();
  }
  render();
})();
