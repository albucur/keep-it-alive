(function () {
  var st = { fb: 'on', ins: 'bare', size: 'mouse', disturbed: false, done: false };
  var refs = KIACH.toyShell({
    onReset: function () { st.fb = 'on'; st.ins = 'bare'; st.size = 'mouse'; st.disturbed = false; render(); }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Thermostat negative-feedback and insulation lab');
  var c = cv.ctx;

  function coreTemp() {
    if (!st.disturbed) return 37.0;
    if (st.fb === 'off') return st.ins === 'bare' ? (st.size === 'mouse' ? 31.2 : 33.4) : 34.5;
    return st.ins === 'wool' ? 37.0 : (st.size === 'mouse' ? 36.4 : 36.8);
  }

  function draw() {
    c.clearRect(0, 0, 640, 440);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 440);
    var t = coreTemp();
    var ok = st.fb === 'on' && Math.abs(t - 37.0) < 0.2;
    c.strokeStyle = ok ? '#5be08c' : '#ff6b6b'; c.lineWidth = 2;
    c.strokeRect(18, 16, 604, 44);
    c.font = 'bold 17px "Plex Mono", monospace';
    c.fillStyle = ok ? '#5be08c' : '#ff6b6b';
    c.fillText('THERMOSTAT · FEEDBACK: ' + st.fb.toUpperCase() + ' · ' + st.ins.toUpperCase() + ' · ' + st.size.toUpperCase(), 30, 44);

    // Left: Temperature trace vs 37 °C set point
    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 76, 300, 260);
    c.font = 'bold 16px "Plex Mono", monospace'; c.fillStyle = '#3fe0cf';
    c.fillText('CORE TEMP vs 37 °C SET POINT', 30, 104);
    // Set point dashed line
    c.strokeStyle = '#5be08c'; c.setLineDash([6, 4]);
    c.beginPath(); c.moveTo(36, 178); c.lineTo(300, 178); c.stroke();
    c.setLineDash([]);
    // Curve
    c.strokeStyle = ok ? '#5be08c' : '#ff6b6b'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(40, 178);
    if (!st.disturbed) {
      c.lineTo(294, 178);
    } else if (st.fb === 'on') {
      c.lineTo(130, st.ins === 'wool' ? 204 : 232);
      c.lineTo(294, 178 + Math.round((37.0 - t) * 18));
    } else {
      c.lineTo(150, 240); c.lineTo(294, 294);
    }
    c.stroke();
    c.fillStyle = '#eaf4f4'; c.fillText('CORE: ' + t.toFixed(1) + ' °C', 36, 322);

    // Right: Kleiber scaling & effector readout
    c.strokeStyle = ok ? '#5be08c' : '#f2b84b'; c.lineWidth = 2;
    c.strokeRect(334, 76, 288, 260);
    c.fillStyle = '#a9d1d1'; c.fillText('EFFECTOR RESPONSE:', 350, 110);
    c.fillStyle = st.fb === 'on' ? '#5be08c' : '#ff6b6b';
    c.fillText(st.fb === 'on' ? 'SHIVER + CONSTRICT' : 'NONE (LOOP BROKEN)', 350, 140);
    c.fillStyle = '#a9d1d1'; c.fillText('HEAT LOSS RATE:', 350, 184);
    c.fillStyle = st.ins === 'wool' ? '#5be08c' : '#f2b84b';
    c.fillText(st.ins === 'wool' ? 'LOW (INSULATED)' : 'HIGH (BARE SKIN)', 350, 214);
    c.fillStyle = '#a9d1d1'; c.fillText('KLEIBER BMR / kg:', 350, 258);
    c.fillStyle = '#3fe0cf';
    c.fillText(st.size === 'mouse' ? 'HIGH (SMALL SA:V)' : 'LOWER (BIGGER M)', 350, 288);

    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 352, 604, 70);
    c.fillStyle = '#eaf4f4';
    var msg = st.fb === 'off' ? 'FAULT: Feedback OFF — core temperature drifts unchecked!'
      : st.disturbed && st.ins === 'wool' ? 'Disturbance opposed — core snapped back to 37.0 °C!'
      : 'Click DISTURB (-10 °C) to test negative-feedback recovery.';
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
    seg('FEEDBACK', st.fb, [['on', 'ON'], ['off', 'OFF']], function (v) { st.fb = v; if (v === 'on') refs.pass('M2'); });
    seg('WRAP', st.ins, [['bare', 'BARE'], ['wool', 'WOOL']], function (v) { st.ins = v; if (v === 'wool') refs.pass('M3'); });
    seg('BODY', st.size, [['mouse', 'MOUSE'], ['deer', 'DEER']], function (v) { st.size = v; });

    var acts = document.createElement('div'); acts.className = 'ctl-acts';
    acts.innerHTML = '<button type="button" class="btn teal" id="dst">DISTURB (-10 °C)</button><button type="button" class="btn amber" id="lck">LOCK IN</button>';
    refs.controls.appendChild(acts);
    acts.querySelector('#dst').onclick = function () {
      st.disturbed = true;
      if (st.fb === 'off') refs.pass('M1');
      refs.log('Cold pulse applied → core temp ' + coreTemp().toFixed(1) + ' °C.');
      draw();
    };
    acts.querySelector('#lck').onclick = function () {
      if (st.fb === 'on' && st.ins === 'wool' && st.disturbed) {
        refs.pass('M1'); refs.pass('M2'); refs.pass('M3'); refs.pass('M4');
        KIACH.win(st, refs, 'Verified: negative feedback + insulation restore 37.0 °C after cold shock!');
      } else {
        refs.log('Set FEEDBACK=ON, WRAP=WOOL, click DISTURB (-10 °C), then LOCK IN.');
      }
      draw();
    };
    var fail = document.createElement('label'); fail.className = 'fail-tog';
    fail.innerHTML = '<input type="checkbox" ' + (st.fb === 'off' ? 'checked' : '') + '><span>WHAT IF IT FAILS? FEEDBACK OFF</span>';
    fail.querySelector('input').onchange = function (e) { st.fb = e.target.checked ? 'off' : 'on'; st.disturbed = true; if (e.target.checked) refs.pass('M1'); render(); };
    refs.controls.appendChild(fail);
    draw();
  }
  render();
})();
