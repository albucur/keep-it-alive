(function () {
  var st = { mode: 'flex', squeezes: 0, angle: 42, done: false, log: 'ready.' };
  var refs = KIACH.toyShell({
    onReset: function () { st.mode = 'flex'; st.squeezes = 0; st.angle = 42; render(); }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Bone, joint lever and grip fatigue bench');
  var c = cv.ctx;

  function gripForce() { return Math.max(18, 52 - st.squeezes * 7); }

  function draw() {
    c.clearRect(0, 0, 640, 440);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 440);
    var ok = st.mode === 'pair';
    c.strokeStyle = ok ? '#5be08c' : '#f2b84b'; c.lineWidth = 2;
    c.strokeRect(18, 16, 604, 44);
    c.font = 'bold 17px "Plex Mono", monospace';
    c.fillStyle = ok ? '#5be08c' : '#f2b84b';
    var lbl = st.mode === 'flex' ? 'FLEXOR ONLY · STUCK BENT' : st.mode === 'ext' ? 'EXTENSOR ONLY · STUCK STRAIGHT' : 'ANTAGONISTIC PAIR · REVERSIBLE';
    c.fillText('JOINT LEVER · ' + lbl, 30, 44);

    // Left: hinge lever diagram
    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 76, 300, 260);
    c.strokeStyle = '#eaf4f4'; c.lineWidth = 10; c.lineCap = 'round';
    c.beginPath(); c.moveTo(74, 240); c.lineTo(168, 240); c.stroke(); // upper bone
    var rad = (-st.angle * Math.PI) / 180;
    var ex = 168 + Math.cos(rad) * 108, ey = 240 + Math.sin(rad) * 108;
    c.beginPath(); c.moveTo(168, 240); c.lineTo(ex, ey); c.stroke(); // forearm lever
    // Fulcrum dot
    c.fillStyle = '#3fe0cf'; c.beginPath(); c.arc(168, 240, 10, 0, Math.PI * 2); c.fill();
    // Flexor band (top)
    c.strokeStyle = (st.mode === 'flex' || st.mode === 'pair') ? '#5be08c' : '#355c6a';
    c.lineWidth = 6; c.beginPath(); c.moveTo(96, 224); c.lineTo(168 + Math.cos(rad) * 44, 240 + Math.sin(rad) * 44 - 6); c.stroke();
    // Extensor band (bottom)
    c.strokeStyle = (st.mode === 'ext' || st.mode === 'pair') ? '#3fe0cf' : '#355c6a';
    c.beginPath(); c.moveTo(96, 258); c.lineTo(168, 260); c.stroke();
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#5be08c'; c.fillText('FLEXOR (PULLS ↑)', 32, 108);
    c.fillStyle = '#3fe0cf'; c.fillText('EXTENSOR (PULLS ↓)', 32, 316);
    c.fillStyle = '#f2b84b'; c.fillText('ANGLE: ' + st.angle + '°', 196, 316);

    // Right: Grip fatigue readout
    c.strokeStyle = ok ? '#5be08c' : '#f2b84b'; c.lineWidth = 2;
    c.strokeRect(334, 76, 288, 260);
    c.fillStyle = '#a9d1d1'; c.fillText('GRIP DYNAMOMETER:', 352, 112);
    c.fillStyle = gripForce() < 30 ? '#ff6b6b' : '#5be08c';
    c.font = 'bold 24px "Plex Mono", monospace';
    c.fillText(gripForce() + ' kgf', 352, 148);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#a9d1d1'; c.fillText('SQUEEZES LOGGED: ' + st.squeezes, 352, 186);
    // Fatigue bars
    for (var i = 0; i < 6; i++) {
      var f = Math.max(18, 52 - i * 7);
      var h = Math.round(f * 1.8);
      c.fillStyle = i < st.squeezes ? '#3fe0cf' : '#163846';
      c.fillRect(354 + i * 40, 314 - h, 28, h);
    }

    // Bottom status bar
    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 352, 604, 70);
    c.fillStyle = '#eaf4f4';
    var msg = st.mode === 'flex' ? 'Flexor pulled it bent — cannot push back open!'
      : st.mode === 'ext' ? 'Extensor pulled it straight — needs flexor to bend!'
      : st.squeezes >= 4 ? 'Paired pull reversible + fatigue curve logged!'
      : 'Pair cycles smoothly — squeeze grip 4+ times to log fatigue.';
    c.fillText(msg, 30, 394);
  }

  function render() {
    refs.controls.innerHTML = '';
    var modes = [['flex', 'FLEXOR'], ['ext', 'EXTENSOR'], ['pair', 'PAIR CYCLE']];
    var row = document.createElement('div'); row.className = 'ctl-row';
    row.innerHTML = '<span class="ctl-lbl">MUSCLE</span><div class="seg">' +
      modes.map(function (m) { return '<button type="button" data-m="' + m[0] + '" class="' + (st.mode === m[0] ? 'on' : '') + '">' + m[1] + '</button>'; }).join('') + '</div>';
    refs.controls.appendChild(row);
    row.querySelectorAll('button').forEach(function (b) {
      b.onclick = function () {
        st.mode = b.dataset.m;
        st.angle = st.mode === 'flex' ? 115 : st.mode === 'ext' ? 10 : 65;
        if (st.mode === 'flex') refs.pass('M1');
        if (st.mode === 'ext') refs.pass('M2');
        if (st.mode === 'pair') refs.pass('M3');
        render();
      };
    });

    var acts = document.createElement('div'); acts.className = 'ctl-acts';
    acts.innerHTML = '<button type="button" class="btn teal" id="sqz">SQUEEZE GRIP</button><button type="button" class="btn amber" id="lck">LOCK IN</button>';
    refs.controls.appendChild(acts);
    acts.querySelector('#sqz').onclick = function () {
      st.squeezes = Math.min(6, st.squeezes + 1);
      if (st.mode === 'pair') st.angle = st.angle === 65 ? 115 : 65;
      refs.log('Squeeze #' + st.squeezes + ': ' + gripForce() + ' kgf (ATP depleting).');
      draw();
    };
    acts.querySelector('#lck').onclick = function () {
      if (st.mode === 'pair' && st.squeezes >= 4) {
        refs.pass('M1'); refs.pass('M2'); refs.pass('M3'); refs.pass('M4');
        KIACH.win(st, refs, 'Verified: muscles only pull (antagonistic pairs required) and repeated contractions fatigue!');
      } else {
        refs.log('Switch to PAIR CYCLE and squeeze grip 4+ times, then LOCK IN.');
      }
      draw();
    };

    var fail = document.createElement('label'); fail.className = 'fail-tog';
    fail.innerHTML = '<input type="checkbox" ' + (st.mode === 'flex' ? 'checked' : '') + '><span>WHAT IF IT FAILS? FLEXOR ONLY (STUCK)</span>';
    fail.querySelector('input').onchange = function (e) { st.mode = e.target.checked ? 'flex' : 'pair'; st.angle = e.target.checked ? 115 : 65; render(); };
    refs.controls.appendChild(fail);
    draw();
  }
  render();
})();
