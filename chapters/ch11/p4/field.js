(function () {
  var st = { sp: '', horm: '', auxin: '' };
  var R = KIACH.fieldShell({ onReset: function () { st.sp = ''; st.horm = ''; st.auxin = ''; render(); } });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Blood glucose and auxin phototropism audit');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 400);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 400);
    c.font = 'bold 18px "Plex Mono", monospace'; c.fillStyle = '#5be08c';
    c.fillText('BLOOD GLUCOSE & PHOTOTROPISM AUDIT', 36, 46);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#eaf4f4'; c.fillText('1. Normal blood glucose set point (mM):', 36, 108);
    c.fillStyle = '#5be08c'; c.fillText('Answer: ' + (st.sp ? st.sp + ' mM' : '—'), 56, 138);
    c.fillStyle = '#eaf4f4'; c.fillText('2. Which hormone lowers high post-meal glucose?', 36, 196);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.horm || '—'), 56, 226);
    c.fillStyle = '#eaf4f4'; c.fillText('3. How does auxin bend a seedling toward light?', 36, 284);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.auxin || '—'), 56, 314);
  }

  function render() {
    R.ctrl.innerHTML =
      '<div class="f-row"><label>1. Blood glucose set point (mM)<input type="number" id="f1" value="' + st.sp + '" placeholder="5"></label></div>' +
      '<div class="f-row"><label>2. Hormone lowering high glucose?<select id="f2"><option value="">Pick…</option><option value="ins">Insulin (from pancreas)</option><option value="glu">Glucagon</option><option value="aux">Auxin</option></select></label></div>' +
      '<div class="f-row"><label>3. Auxin mechanism in phototropism?<select id="f3"><option value="">Pick…</option><option value="shade">Elongates cells on shaded side</option><option value="nerve">Fires plant nerves</option><option value="heat">Melts the stem</option></select></label></div>' +
      '<button type="button" class="btn amber" id="go">LOCK IN</button>';
    R.ctrl.querySelector('#f2').value = st.horm;
    R.ctrl.querySelector('#f3').value = st.auxin;
    R.ctrl.querySelector('#f1').oninput = function (e) { st.sp = e.target.value; draw(); };
    R.ctrl.querySelector('#f2').onchange = function (e) { st.horm = e.target.value; draw(); };
    R.ctrl.querySelector('#f3').onchange = function (e) { st.auxin = e.target.value; draw(); };
    R.ctrl.querySelector('#go').onclick = function () {
      var n = (Math.abs(parseFloat(st.sp) - 5) < 0.5 ? 1 : 0) + (st.horm === 'ins' ? 1 : 0) + (st.auxin === 'shade' ? 1 : 0);
      KIACH.fieldDone(st, R, n === 3 ? 'Verified: 5 mM set point, insulin lowers glucose, auxin elongates shaded cells!' : 'Check: 5 mM, insulin, elongates cells on shaded side.', 'Hormones coordinate distant cells without wires.', n);
    };
    draw();
  }
  render();
})();
