(function () {
  var st = { adh: 'low', reabs: 'ok', sample: 'A', done: false };
  var refs = KIACH.toyShell({
    onReset: function () { st.adh = 'low'; st.reabs = 'ok'; st.sample = 'A'; render(); }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Kidney nephron and colorimetric calibration curve');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 440);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 440);
    var ok = st.adh === 'high' && st.reabs === 'ok';
    c.strokeStyle = ok ? '#5be08c' : '#f2b84b'; c.lineWidth = 2;
    c.strokeRect(18, 16, 604, 44);
    c.font = 'bold 17px "Plex Mono", monospace';
    c.fillStyle = ok ? '#5be08c' : '#f2b84b';
    c.fillText('NEPHRON · ADH: ' + st.adh.toUpperCase() + ' · REABSORPTION: ' + (st.reabs === 'ok' ? '100%' : 'SPILL'), 30, 44);

    // Left: Calibration curve plot (0..10 mM vs A=0..0.80)
    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 76, 300, 260);
    c.font = 'bold 16px "Plex Mono", monospace'; c.fillStyle = '#3fe0cf';
    c.fillText('CALIBRATION CURVE (mM)', 34, 104);
    c.strokeStyle = '#88b3b8'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(56, 300); c.lineTo(296, 300); c.moveTo(56, 300); c.lineTo(56, 126); c.stroke();
    c.strokeStyle = '#5be08c'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(56, 300); c.lineTo(280, 140); c.stroke();
    // Sample marker
    var sm = st.sample === 'A' ? { mM: 2.5, A: '0.20', x: 112, y: 260 } : { mM: 5.0, A: '0.40', x: 168, y: 220 };
    c.fillStyle = '#f2b84b'; c.beginPath(); c.arc(sm.x, sm.y, 7, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#f2b84b'; c.fillText('SAMPLE ' + st.sample + ': A=' + sm.A + ' → ' + sm.mM + ' mM', 32, 326);

    // Right: Urine tube & status
    c.strokeStyle = ok ? '#5be08c' : '#ff6b6b'; c.lineWidth = 2;
    c.strokeRect(334, 76, 288, 260);
    c.fillStyle = st.adh === 'high' ? '#d98a1f' : '#e6e39a';
    c.fillRect(360, 120, 56, 160);
    c.strokeStyle = '#eaf4f4'; c.strokeRect(360, 120, 56, 160);
    c.fillStyle = '#eaf4f4'; c.fillText(st.adh === 'high' ? 'CONCENTRATED' : 'DILUTE URINE', 432, 148);
    c.fillStyle = st.adh === 'high' ? '#5be08c' : '#f2b84b';
    c.fillText('H₂O SAVED: ' + (st.adh === 'high' ? '99%' : '82%'), 432, 184);
    c.fillStyle = st.reabs === 'ok' ? '#5be08c' : '#ff6b6b';
    c.fillText('URINE GLUCOSE:', 432, 224);
    c.fillText(st.reabs === 'ok' ? '0 mM (CLEAN)' : '5.0 mM (SPILL!)', 432, 254);

    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 352, 604, 70);
    c.fillStyle = '#eaf4f4';
    var msg = st.reabs === 'fail' ? 'FAULT: Glucose in urine signals reabsorption failure!'
      : st.adh === 'low' ? 'Low ADH loses water — raise ADH to conserve on land.'
      : 'ADH conserves water; Sample ' + st.sample + ' reads ' + sm.mM + ' mM on curve.';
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
    seg('ADH', st.adh, [['low', 'LOW'], ['high', 'HIGH']], function (v) { st.adh = v; if (v === 'high') refs.pass('M1'); });
    seg('GLUCOSE', st.reabs, [['ok', 'INTACT'], ['fail', 'SPILL']], function (v) { st.reabs = v; if (v === 'fail') refs.pass('M2'); if (v === 'ok') refs.pass('M3'); });
    seg('UNKNOWN', st.sample, [['A', 'SAMPLE A'], ['B', 'SAMPLE B']], function (v) { st.sample = v; });

    var acts = document.createElement('div'); acts.className = 'ctl-acts';
    acts.innerHTML = '<button type="button" class="btn amber" id="lck">LOCK IN</button>';
    refs.controls.appendChild(acts);
    acts.querySelector('#lck').onclick = function () {
      if (st.adh === 'high' && st.reabs === 'ok' && st.sample === 'B') {
        refs.pass('M1'); refs.pass('M2'); refs.pass('M3'); refs.pass('M4');
        KIACH.win(st, refs, 'Verified: HIGH ADH conserves water, 100% glucose reabsorbed, Sample B = 5.0 mM!');
      } else {
        refs.log('Set ADH=HIGH, GLUCOSE=INTACT, UNKNOWN=SAMPLE B, then LOCK IN.');
      }
      draw();
    };
    var fail = document.createElement('label'); fail.className = 'fail-tog';
    fail.innerHTML = '<input type="checkbox" ' + (st.reabs === 'fail' ? 'checked' : '') + '><span>WHAT IF IT FAILS? GLUCOSE SPILL</span>';
    fail.querySelector('input').onchange = function (e) { st.reabs = e.target.checked ? 'fail' : 'ok'; if (e.target.checked) refs.pass('M2'); render(); };
    refs.controls.appendChild(fail);
    draw();
  }
  render();
})();
