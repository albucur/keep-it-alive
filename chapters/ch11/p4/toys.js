(function () {
  var st = { loop: 'on', rec: 'match', quorum: 'high', done: false };
  var refs = KIACH.toyShell({
    onReset: function () { st.loop = 'on'; st.rec = 'match'; st.quorum = 'high'; render(); }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Hormone feedback, receptor binding and quorum sensing lab');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 440);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 440);
    var glucOk = st.loop === 'on' && st.rec === 'match';
    var ok = glucOk && st.quorum === 'high';
    c.strokeStyle = ok ? '#5be08c' : '#f2b84b'; c.lineWidth = 2;
    c.strokeRect(18, 16, 604, 44);
    c.font = 'bold 17px "Plex Mono", monospace';
    c.fillStyle = ok ? '#5be08c' : '#f2b84b';
    c.fillText('SIGNALLING · LOOP: ' + st.loop.toUpperCase() + ' · RECEPTOR: ' + st.rec.toUpperCase(), 30, 44);

    // Left: Blood glucose curve after meal
    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 76, 300, 260);
    c.font = 'bold 16px "Plex Mono", monospace'; c.fillStyle = '#3fe0cf';
    c.fillText('BLOOD GLUCOSE (mM)', 34, 104);
    c.strokeStyle = '#5be08c'; c.setLineDash([6, 4]);
    c.beginPath(); c.moveTo(36, 250); c.lineTo(298, 250); c.stroke();
    c.setLineDash([]);
    c.strokeStyle = glucOk ? '#5be08c' : '#ff6b6b'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(38, 250); c.lineTo(118, 140);
    if (glucOk) c.lineTo(294, 250); else c.lineTo(294, 144);
    c.stroke();
    c.fillStyle = glucOk ? '#5be08c' : '#ff6b6b';
    c.fillText(glucOk ? 'RESTORED: 5.0 mM' : 'STUCK HIGH: 11.5 mM', 36, 322);

    // Right: Quorum plate & seedling bend
    c.strokeStyle = ok ? '#5be08c' : '#f2b84b'; c.lineWidth = 2;
    c.strokeRect(334, 76, 288, 260);
    c.fillStyle = '#a9d1d1'; c.fillText('QUORUM PLATE:', 350, 108);
    var glow = st.quorum === 'high';
    c.fillStyle = glow ? '#3fe0cf' : '#2a4a54';
    for (var i = 0; i < (glow ? 9 : 3); i++) {
      c.beginPath(); c.arc(366 + (i % 3) * 32, 138 + Math.floor(i / 3) * 26, 9, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = glow ? '#5be08c' : '#f2b84b';
    c.fillText(glow ? 'GLOW: ON (CROWDED)' : 'GLOW: OFF (SPARSE)', 350, 232);
    c.fillStyle = '#a9d1d1'; c.fillText('AUXIN SHOOT:', 350, 270);
    c.fillStyle = '#5be08c'; c.fillText('BENDS → LAMP (TIP OPEN)', 350, 300);

    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 352, 604, 70);
    c.fillStyle = '#eaf4f4';
    var msg = st.loop === 'off' ? 'FAULT: Feedback OFF — post-meal glucose stays dangerously high!'
      : st.rec === 'mismatch' ? 'FAULT: Mismatched receptor — target cells ignore insulin!'
      : !glow ? 'Low density: below quorum threshold. Raise density to HIGH!'
      : 'All signals online: 5.0 mM glucose, matched receptor, quorum glow ON!';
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
    seg('INSULIN', st.loop, [['on', 'LOOP ON'], ['off', 'LOOP OFF']], function (v) { st.loop = v; if (v === 'off') refs.pass('M1'); });
    seg('RECEPTOR', st.rec, [['match', 'MATCH'], ['mismatch', 'MISMATCH']], function (v) { st.rec = v; if (v === 'match') refs.pass('M2'); });
    seg('QUORUM', st.quorum, [['low', 'SPARSE'], ['high', 'CROWDED']], function (v) { st.quorum = v; if (v === 'high') refs.pass('M3'); });

    var acts = document.createElement('div'); acts.className = 'ctl-acts';
    acts.innerHTML = '<button type="button" class="btn amber" id="lck">LOCK IN</button>';
    refs.controls.appendChild(acts);
    acts.querySelector('#lck').onclick = function () {
      if (st.loop === 'on' && st.rec === 'match' && st.quorum === 'high') {
        refs.pass('M1'); refs.pass('M2'); refs.pass('M3'); refs.pass('M4');
        KIACH.win(st, refs, 'Verified: insulin feedback + matching receptors restore 5.0 mM and quorum glow switches ON!');
      } else {
        refs.log('Set INSULIN=LOOP ON, RECEPTOR=MATCH, QUORUM=CROWDED, then LOCK IN.');
      }
      draw();
    };
    var fail = document.createElement('label'); fail.className = 'fail-tog';
    fail.innerHTML = '<input type="checkbox" ' + (st.loop === 'off' ? 'checked' : '') + '><span>WHAT IF IT FAILS? INSULIN LOOP OFF</span>';
    fail.querySelector('input').onchange = function (e) { st.loop = e.target.checked ? 'off' : 'on'; if (e.target.checked) refs.pass('M1'); render(); };
    refs.controls.appendChild(fail);
    draw();
  }
  render();
})();
