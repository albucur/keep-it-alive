(function () {
  var st = { n: 12, tap: 1, done: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function () { draw(); },
    onBreak: function (on) {
      st.n = on ? 2 : 12; if (on) refs.pass('M1'); render();
      refs.console(on ? 'TINY SAMPLE (N=2): 1 damp vs 1 dry — noisy, inconclusive!' : 'N=12 restored (10 damp vs 2 dry).', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Woodlice choice chamber, habituation and circadian rhythm bench');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 440);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 440);
    var big = st.n === 12, hab = st.tap === 5;
    var ok = big && hab;
    c.strokeStyle = ok ? '#5be08c' : big ? '#3fe0cf' : '#ff6b6b'; c.lineWidth = 2;
    c.strokeRect(18, 16, 604, 44);
    c.font = 'bold 17px "Plex Mono", monospace';
    c.fillStyle = ok ? '#5be08c' : big ? '#3fe0cf' : '#ff6b6b';
    c.fillText('CHOICE CHAMBER · N=' + st.n + ' · TAP #' + st.tap + ' · CLOCK ~24 h', 30, 44);

    // Left: Damp vs Dry dish
    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 76, 300, 260);
    c.fillStyle = '#0d3140'; c.fillRect(28, 114, 138, 174);
    c.fillStyle = '#1e2420'; c.fillRect(168, 114, 138, 174);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#3fe0cf'; c.fillText('DAMP: ' + (big ? 10 : 1), 46, 102);
    c.fillStyle = '#f2b84b'; c.fillText('DRY: ' + (big ? 2 : 1), 196, 102);
    // Dots
    var dampN = big ? 10 : 1, dryN = big ? 2 : 1;
    c.fillStyle = '#5be08c';
    for (var i = 0; i < dampN; i++) {
      c.beginPath(); c.arc(54 + (i % 2) * 52, 138 + Math.floor(i / 2) * 30, 7, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = '#f2b84b';
    for (var j = 0; j < dryN; j++) {
      c.beginPath(); c.arc(220, 160 + j * 50, 7, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = big ? '#5be08c' : '#ff6b6b';
    c.fillText(big ? 'CLEAR DAMP PREFERENCE' : 'NOISY (TOO FEW!)', 34, 318);

    // Right: Habituation & Clock
    c.strokeStyle = ok ? '#5be08c' : '#1b4a5e'; c.lineWidth = 2;
    c.strokeRect(334, 76, 288, 260);
    c.fillStyle = '#3fe0cf'; c.fillText('HABITUATION:', 350, 108);
    c.fillStyle = hab ? '#5be08c' : '#f2b84b';
    c.fillText(hab ? 'TAP #5: 15% (FILTERED)' : 'TAP #1: 100% RETRACT', 350, 144);
    c.fillStyle = '#eaf4f4'; c.fillText('NOVEL CUE: 100% (READY)', 350, 180);
    c.fillStyle = '#3fe0cf'; c.fillText('CAVE CLOCK (DARK):', 350, 232);
    c.fillStyle = '#5be08c'; c.fillText('PERIOD ≈ 24.4 h', 350, 268);
    c.fillStyle = '#a9d1d1'; c.fillText('ENDOGENOUS RHYTHM', 350, 300);

    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 352, 604, 70);
    c.fillStyle = '#eaf4f4';
    var msg = !big ? 'FAULT: N=2 is too small — raise sample to N=12!'
      : hab ? '10/12 choose damp + habituation verified + 24 h clock!'
      : 'Woodlice prefer damp! Repeat tap (#5) to test habituation.';
    c.fillText(msg, 30, 394);
  }

  function render() {
    refs.controls.innerHTML = '';
    function seg(lbl, val, opts, cb) {
      var r = document.createElement('div'); r.className = 'ctl-row';
      r.innerHTML = '<span class="ctl-lbl">' + lbl + '</span><div class="seg">' +
        opts.map(function (o) { return '<button type="button" data-v="' + o[0] + '" class="' + (String(val) === String(o[0]) ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div>';
      refs.controls.appendChild(r);
      r.querySelectorAll('button').forEach(function (b) { b.onclick = function () { cb(b.dataset.v); render(); }; });
    }
    seg('SAMPLE', st.n, [[2, 'N=2'], [12, 'N=12']], function (v) { st.n = +v; if (+v === 2) refs.pass('M1'); if (+v === 12) refs.pass('M2'); });
    seg('TAP', st.tap, [[1, '1st TAP'], [5, '5th TAP']], function (v) { st.tap = +v; if (+v === 5) refs.pass('M3'); });

    var acts = document.createElement('div'); acts.className = 'ctl-acts';
    acts.innerHTML = '<button type="button" class="btn amber" id="lck">LOCK IN</button>';
    refs.controls.appendChild(acts);
    acts.querySelector('#lck').onclick = function () {
      if (st.n === 12 && st.tap === 5) {
        refs.pass('M1'); refs.pass('M2'); refs.pass('M3'); refs.pass('M4');
        KIACH.win(st, refs, 'Verified: N=12 damp preference, synaptic habituation, and ~24 h circadian clock!');
      } else {
        refs.console('Set SAMPLE=N=12 and TAP=5th TAP, then LOCK IN.', 'bad');
      }
      draw();
    };
    draw();
  }
  render();
})();
