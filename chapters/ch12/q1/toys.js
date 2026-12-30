(function () {
  var st = { stim: 'sub', myelin: false, flat: false, fired: false, done: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function () { draw(); },
    onBreak: function (on) {
      st.flat = on; render();
      refs.console(on ? 'FLAT ION GRADIENT: No Na+/K+ gradient — axon cannot spike!' : 'Ion gradients restored (−70 mV rest).', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Oscilloscope action potential and myelinated axon bench');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 440);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 440);
    var fires = !st.flat && st.stim !== 'sub';
    var ok = fires && st.myelin && st.stim === 'strong';
    c.strokeStyle = st.flat ? '#ff6b6b' : ok ? '#5be08c' : '#3fe0cf'; c.lineWidth = 2;
    c.strokeRect(18, 16, 604, 44);
    c.font = 'bold 17px "Plex Mono", monospace';
    c.fillStyle = st.flat ? '#ff6b6b' : ok ? '#5be08c' : '#3fe0cf';
    c.fillText('OSCILLOSCOPE · ' + (st.flat ? 'GRADIENT FLAT' : st.stim.toUpperCase()) + ' · ' + (st.myelin ? 'MYELINATED' : 'UNMYELINATED'), 30, 44);

    // Left: Voltage trace (-70 to +40 mV)
    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 76, 350, 260);
    c.font = 'bold 16px "Plex Mono", monospace'; c.fillStyle = '#a9d1d1';
    c.fillText('+40 mV', 26, 110); c.fillText('−55 mV', 26, 240); c.fillText('−70 mV', 26, 290);
    // Threshold dashed line
    c.strokeStyle = '#f2b84b'; c.setLineDash([6, 4]);
    c.beginPath(); c.moveTo(96, 236); c.lineTo(354, 236); c.stroke(); c.setLineDash([]);
    // Trace
    c.strokeStyle = st.flat ? '#ff6b6b' : fires ? '#5be08c' : '#3fe0cf'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(96, st.flat ? 210 : 284);
    if (st.flat) {
      c.lineTo(354, 210);
    } else if (st.stim === 'sub') {
      c.lineTo(170, 284); c.lineTo(210, 254); c.lineTo(250, 284); c.lineTo(354, 284);
    } else {
      var nSpikes = st.stim === 'strong' ? 3 : 1;
      var x = 110;
      for (var i = 0; i < nSpikes; i++) {
        c.lineTo(x, 284); c.lineTo(x + 14, 108); c.lineTo(x + 30, 300); c.lineTo(x + 48, 284);
        x += 78;
      }
      c.lineTo(354, 284);
    }
    c.stroke();

    // Right: Speed & readout
    c.strokeStyle = ok ? '#5be08c' : '#1b4a5e'; c.lineWidth = 2;
    c.strokeRect(382, 76, 240, 260);
    c.fillStyle = '#a9d1d1'; c.fillText('SPIKE PEAK:', 398, 112);
    c.fillStyle = fires ? '#5be08c' : '#ff6b6b';
    c.fillText(fires ? '+40 mV (FIXED)' : '0 SPIKES', 398, 142);
    c.fillStyle = '#a9d1d1'; c.fillText('FREQUENCY:', 398, 184);
    c.fillStyle = '#3fe0cf';
    c.fillText(!fires ? '0 Hz' : st.stim === 'strong' ? '180 Hz (HIGH)' : '40 Hz', 398, 214);
    c.fillStyle = '#a9d1d1'; c.fillText('SPEED:', 398, 256);
    c.fillStyle = st.myelin ? '#5be08c' : '#f2b84b';
    c.fillText(st.myelin ? '100 m/s (FAST)' : '2 m/s (SLOW)', 398, 286);

    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 352, 604, 70);
    c.fillStyle = '#eaf4f4';
    var msg = st.flat ? 'FAULT: Flat ion gradient — no action potential can fire!'
      : st.stim === 'sub' ? 'Below −55 mV threshold — all-or-nothing means zero spike.'
      : ok ? 'Strong stimulus = higher Hz (same +40 mV) at 100 m/s!'
      : 'Full +40 mV spike fired! Try STRONG + MYELIN ON.';
    c.fillText(msg, 30, 394);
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
    seg('STIMULUS', st.stim, [['sub', 'SUB'], ['thresh', 'THRESH'], ['strong', 'STRONG']], function (v) { st.stim = v; });
    seg('AXON', st.myelin ? 'my' : 'bare', [['bare', 'BARE'], ['my', 'MYELIN']], function (v) { st.myelin = v === 'my'; });

    var acts = document.createElement('div'); acts.className = 'ctl-acts';
    acts.innerHTML = '<button type="button" class="btn teal" id="fire">FIRE PULSE</button><button type="button" class="btn amber" id="lck">LOCK IN</button>';
    refs.controls.appendChild(acts);
    acts.querySelector('#fire').onclick = function () {
      st.fired = true;
      if (st.stim === 'sub') refs.pass('M1');
      if (st.stim === 'thresh' && !st.flat) refs.pass('M2');
      if (st.stim === 'strong' && !st.flat) refs.pass('M3');
      refs.console('Pulse fired (' + st.stim.toUpperCase() + ', ' + (st.myelin ? '100 m/s' : '2 m/s') + ').', 'good');
      draw();
    };
    acts.querySelector('#lck').onclick = function () {
      if (!st.flat && st.stim === 'strong' && st.myelin && st.fired) {
        refs.pass('M1'); refs.pass('M2'); refs.pass('M3'); refs.pass('M4');
        KIACH.win(st, refs, 'Verified: all-or-nothing +40 mV spikes code strength by frequency at 100 m/s!');
      } else {
        refs.console('Set STIMULUS=STRONG, AXON=MYELIN, click FIRE PULSE, then LOCK IN.', 'bad');
      }
      draw();
    };
    draw();
  }
  render();
})();
