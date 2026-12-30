(function () {
  var st = { n: '', seq: '', blind: '' };
  var R = KIACH.fieldShell({ onReset: function () { st.n = ''; st.seq = ''; st.blind = ''; render(); } });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Spinal reflex arc and blind spot audit');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 400);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 400);
    c.font = 'bold 18px "Plex Mono", monospace'; c.fillStyle = '#3fe0cf';
    c.fillText('SPINAL REFLEX ARC & BLIND SPOT AUDIT', 36, 46);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#eaf4f4'; c.fillText('1. Number of neurones in a classic withdrawal reflex:', 36, 108);
    c.fillStyle = '#5be08c'; c.fillText('Answer: ' + (st.n || '—'), 56, 138);
    c.fillStyle = '#eaf4f4'; c.fillText('2. Correct order of a spinal reflex arc?', 36, 196);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.seq || '—'), 56, 226);
    c.fillStyle = '#eaf4f4'; c.fillText('3. Why does the vertebrate eye have a blind spot?', 36, 284);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.blind || '—'), 56, 314);
  }

  function render() {
    R.ctrl.innerHTML =
      '<div class="f-row"><label>1. Neurones in sensory→relay→motor arc<input type="number" id="f1" value="' + st.n + '" placeholder="3"></label></div>' +
      '<div class="f-row"><label>2. Reflex arc order?<select id="f2"><option value="">Pick…</option><option value="ok">Receptor → Sensory → Spinal Relay → Motor → Muscle</option><option value="rev">Muscle → Motor → Sensory → Receptor</option><option value="horm">Gland → Blood → Kidney</option></select></label></div>' +
      '<div class="f-row"><label>3. Cause of the blind spot?<select id="f3"><option value="">Pick…</option><option value="disc">Optic nerve exit has zero photoreceptors</option><option value="lid">Eyelids block the centre</option><option value="dark">Pupil closes completely</option></select></label></div>' +
      '<button type="button" class="btn amber" id="go">LOCK IN</button>';
    R.ctrl.querySelector('#f2').value = st.seq;
    R.ctrl.querySelector('#f3').value = st.blind;
    R.ctrl.querySelector('#f1').oninput = function (e) { st.n = e.target.value; draw(); };
    R.ctrl.querySelector('#f2').onchange = function (e) { st.seq = e.target.value; draw(); };
    R.ctrl.querySelector('#f3').onchange = function (e) { st.blind = e.target.value; draw(); };
    R.ctrl.querySelector('#go').onclick = function () {
      var n = (Math.abs(parseFloat(st.n) - 3) < 0.5 ? 1 : 0) + (st.seq === 'ok' ? 1 : 0) + (st.blind === 'disc' ? 1 : 0);
      KIACH.fieldDone(st, R, n === 3 ? 'Verified: 3 neurones (sensory→relay→motor), exact reflex order, optic-disc blind spot!' : 'Check: 3, Receptor→Sensory→Spinal Relay→Motor→Muscle, optic nerve exit.', 'Spinal shortcuts protect tissues before conscious pain arrives.', n);
    };
    draw();
  }
  render();
})();
