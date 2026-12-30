(function () {
  var st = { light: 'day', decomp: true, logged: false, m1: false, m2: false, done: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function () { draw(); },
    onBreak: function (on) {
      st.decomp = !on; render();
      refs.console(on ? 'DECOMPOSERS LOST: Dead matter locks up minerals — producers starve!' : 'Decomposers active — carbon & nitrogen cycle restored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Food web energy pyramid and day-night dissolved oxygen lab');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 440);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 440);
    c.strokeStyle = !st.decomp ? '#ff6b6b' : '#3fe0cf'; c.lineWidth = 2;
    c.strokeRect(18, 14, 604, 42);
    c.font = 'bold 17px "Plex Mono", monospace';
    c.fillStyle = !st.decomp ? '#ff6b6b' : '#3fe0cf';
    c.fillText('FOOD WEB & O₂ · ' + st.light.toUpperCase() + ' · DECOMPOSERS: ' + (st.decomp ? 'ON' : 'OFF'), 30, 41);

    // Left: 10% Energy Pyramid
    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 70, 290, 296);
    c.fillStyle = '#f2b84b'; c.font = 'bold 16px "Plex Mono", monospace';
    c.fillText('10% ENERGY PYRAMID', 48, 98);
    c.fillStyle = '#5be08c'; c.fillRect(46, 286, 234, 48);
    c.fillStyle = '#071b24'; c.fillText('PRODUCERS: 20,000 kJ', 60, 316);
    c.fillStyle = '#3fe0cf'; c.fillRect(80, 222, 166, 48);
    c.fillStyle = '#071b24'; c.fillText('1° CONS: 2,000 kJ', 88, 252);
    c.fillStyle = '#f2b84b'; c.fillRect(112, 158, 102, 48);
    c.fillStyle = '#071b24'; c.fillText('2°: 200', 126, 188);
    c.fillStyle = '#ff6b6b'; c.fillText('~90% heat lost / step', 56, 134);

    // Right: Day-Night Dissolved O2 curve
    c.strokeStyle = '#1b4a5e'; c.strokeRect(322, 70, 300, 296);
    c.fillStyle = '#3fe0cf'; c.fillText('DISSOLVED O₂ (mg/L)', 352, 98);
    c.strokeStyle = '#8fb8c9'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(352, 330); c.lineTo(600, 330); c.moveTo(352, 330); c.lineTo(352, 120); c.stroke();
    c.strokeStyle = st.light === 'day' ? '#5be08c' : '#f2b84b'; c.lineWidth = 4;
    c.beginPath();
    c.moveTo(352, 260); c.quadraticCurveTo(430, 146, 476, 156); c.quadraticCurveTo(540, 276, 598, 286);
    c.stroke();
    var o2 = !st.decomp ? '2.8 mg/L (COLLAPSE)' : st.light === 'day' ? '10.5 mg/L (HIGH)' : '4.2 mg/L (NIGHT DIP)';
    c.fillStyle = !st.decomp ? '#ff6b6b' : st.light === 'day' ? '#5be08c' : '#f2b84b';
    c.fillText('NOW: ' + o2, 356, 354);

    c.strokeStyle = '#1b4a5e'; c.lineWidth = 2; c.strokeRect(18, 382, 604, 44);
    c.fillStyle = '#eaf4f4';
    var msg = !st.decomp ? 'FAULT: No decomposers — nutrients locked, producers failing!'
      : st.light === 'night' ? 'Night: photosynthesis stops; respiration alone drains O₂!'
      : 'Day: photosynthesis > respiration → O₂ climbs; matter cycles.';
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
    seg('LIGHT', st.light, [['day', 'DAY (SUN)'], ['night', 'NIGHT (DARK)']], function (v) { st.light = v; });
    seg('DECOMPOSERS', st.decomp ? 'on' : 'off', [['on', 'ACTIVE'], ['off', 'REMOVED']], function (v) { st.decomp = v === 'on'; });

    var acts = document.createElement('div'); acts.className = 'ctl-acts';
    acts.innerHTML = '<button type="button" class="btn teal" id="logr">LOG READING</button><button type="button" class="btn amber" id="lck">LOCK IN</button>';
    refs.controls.appendChild(acts);
    acts.querySelector('#logr').onclick = function () {
      st.logged = true;
      if (!st.decomp) { refs.console('Decomposers removed — nutrients locked in detritus! Restore ACTIVE.', 'bad'); draw(); return; }
      refs.pass('M3');
      if (st.light === 'day') { st.m1 = true; refs.pass('M1'); refs.console('Daytime logged: O₂ = 10.5 mg/L, 10% trophic transfer active.', 'good'); }
      else { st.m2 = true; refs.pass('M2'); refs.console('Night logged: O₂ drops to 4.2 mg/L as respiration continues without light.', 'good'); }
      draw();
    };
    acts.querySelector('#lck').onclick = function () {
      if (st.decomp && st.light === 'day' && st.logged) {
        refs.pass('M1'); refs.pass('M2'); refs.pass('M3'); refs.pass('M4');
        KIACH.win(st, refs, 'Verified: energy flows one way (~10%/step), matter cycles via decomposers, O₂ dips at night!');
      } else {
        refs.console('Set LIGHT=DAY, DECOMPOSERS=ACTIVE, click LOG READING, then LOCK IN.', 'bad');
      }
      draw();
    };
    draw();
  }
  render();
})();
