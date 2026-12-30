(function () {
  var st = { route: 'spinal', dist: 15, torch: false, done: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function () { draw(); },
    onBreak: function (on) {
      st.route = on ? 'brain' : 'spinal'; render();
      refs.console(on ? 'BRAIN ROUTE: Conscious delay jumps from ~35 ms to ~240 ms!' : 'Spinal reflex shortcut restored (~35 ms).', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Spinal reflex arc, optic blind-spot and pupil reflex bench');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 440);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 440);
    var fast = st.route === 'spinal', blind = st.dist === 25;
    var ok = fast && blind && st.torch;
    c.strokeStyle = ok ? '#5be08c' : fast ? '#3fe0cf' : '#ff6b6b'; c.lineWidth = 2;
    c.strokeRect(18, 16, 604, 44);
    c.font = 'bold 17px "Plex Mono", monospace';
    c.fillStyle = ok ? '#5be08c' : fast ? '#3fe0cf' : '#ff6b6b';
    c.fillText('REFLEX & SENSES · ' + (fast ? 'SPINAL (~35 ms)' : 'BRAIN (~240 ms)') + ' · ' + st.dist + ' cm', 30, 44);

    // Left: Reflex loop readout
    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 76, 300, 260);
    c.font = 'bold 16px "Plex Mono", monospace'; c.fillStyle = '#3fe0cf';
    c.fillText('WITHDRAWAL PATH:', 34, 108);
    c.fillStyle = '#f2b84b'; c.fillText('1. RECEPTOR (SKIN)', 34, 146);
    c.fillStyle = '#3fe0cf'; c.fillText('2. SENSORY NEURON', 34, 180);
    c.fillStyle = fast ? '#5be08c' : '#ff6b6b';
    c.fillText(fast ? '3. SPINAL RELAY (FAST)' : '3. CORTEX (SLOW!)', 34, 214);
    c.fillStyle = '#3fe0cf'; c.fillText('4. MOTOR NEURON', 34, 248);
    c.fillStyle = '#ff6b6b'; c.fillText('5. MUSCLE JERKS BACK', 34, 282);
    c.fillStyle = fast ? '#5be08c' : '#ff6b6b';
    c.fillText('TIME: ' + (fast ? '35 ms' : '240 ms'), 34, 318);

    // Right: Blind spot & pupil
    c.strokeStyle = ok ? '#5be08c' : '#1b4a5e'; c.lineWidth = 2;
    c.strokeRect(334, 76, 288, 260);
    c.fillStyle = '#3fe0cf'; c.fillText('BLIND-SPOT CARD:', 350, 108);
    c.fillStyle = '#eaf4f4'; c.fillText('+', 370, 152);
    if (!blind) { c.fillStyle = '#f2b84b'; c.beginPath(); c.arc(468, 146, 8, 0, Math.PI * 2); c.fill(); }
    c.fillStyle = blind ? '#5be08c' : '#f2b84b';
    c.fillText(blind ? 'DOT VANISHED (OPTIC DISC)' : 'DOT VISIBLE (TRY 25 cm)', 350, 190);
    c.fillStyle = '#3fe0cf'; c.fillText('PUPIL REFLEX:', 350, 236);
    c.fillStyle = '#eaf4f4'; c.beginPath(); c.arc(400, 286, 26, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#071b24'; c.beginPath(); c.arc(400, 286, st.torch ? 9 : 19, 0, Math.PI * 2); c.fill();
    c.fillStyle = st.torch ? '#5be08c' : '#a9d1d1';
    c.fillText(st.torch ? 'CONSTRICTED' : 'DILATED', 442, 292);

    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 352, 604, 70);
    c.fillStyle = '#eaf4f4';
    var msg = !fast ? 'FAULT: Conscious brain route takes 240 ms — too slow!'
      : ok ? 'Spinal reflex (~35 ms), blind spot mapped, pupil reflex ON!'
      : 'Align card at 25 cm and turn TORCH ON to complete audit.';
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
    seg('PATH', st.route, [['spinal', 'SPINAL'], ['brain', 'BRAIN']], function (v) { st.route = v; if (v === 'brain') refs.pass('M3'); });
    seg('CARD', st.dist, [[15, '15 cm'], [25, '25 cm'], [40, '40 cm']], function (v) { st.dist = +v; if (+v === 25) refs.pass('M1'); });
    seg('TORCH', st.torch ? 'on' : 'off', [['off', 'OFF'], ['on', 'ON']], function (v) { st.torch = v === 'on'; if (st.torch) refs.pass('M2'); });

    var acts = document.createElement('div'); acts.className = 'ctl-acts';
    acts.innerHTML = '<button type="button" class="btn amber" id="lck">LOCK IN</button>';
    refs.controls.appendChild(acts);
    acts.querySelector('#lck').onclick = function () {
      if (st.route === 'spinal' && st.dist === 25 && st.torch) {
        refs.pass('M1'); refs.pass('M2'); refs.pass('M3'); refs.pass('M4');
        KIACH.win(st, refs, 'Verified: 35 ms spinal reflex arc, 25 cm blind spot, and automatic pupil constriction!');
      } else {
        refs.console('Set PATH=SPINAL, CARD=25 cm, TORCH=ON, then LOCK IN.', 'bad');
      }
      draw();
    };
    draw();
  }
  render();
})();
