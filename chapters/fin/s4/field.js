(function () {
  var st = { sav: '', ord: '', mu: '' };
  var R = KIACH.fieldShell({ onReset: function () { st.sav = ''; st.ord = ''; st.mu = ''; render(); } });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Whole-course systems synthesis audit');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 400);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 400);
    c.font = 'bold 18px "Plex Mono", monospace'; c.fillStyle = '#3fe0cf';
    c.fillText('SYSTEMS SYNTHESIS AUDIT', 36, 46);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#eaf4f4'; c.fillText('1. Cube side doubles (1→2 cm): SA:V drops to factor:', 36, 108);
    c.fillStyle = '#5be08c'; c.fillText('Answer: ' + (st.sav ? st.sav + '×' : '—'), 56, 138);
    c.fillStyle = '#eaf4f4'; c.fillText('2. First physiological cascade after blocked lung O₂:', 36, 196);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.ord || '—'), 56, 226);
    c.fillStyle = '#eaf4f4'; c.fillText('3. What did Miller & Urey (1953) demonstrate?', 36, 284);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.mu || '—'), 56, 314);
  }

  function render() {
    R.ctrl.innerHTML =
      '<div class="f-row"><label>1. New SA:V / Old SA:V when side doubles (decimal)<input type="number" step="0.1" id="f1" value="' + st.sav + '" placeholder="0.5"></label></div>' +
      '<div class="f-row"><label>2. Lung O₂ failure cascade?<select id="f2"><option value="">Pick…</option><option value="atp">Low blood O₂ → ATP drop → active transport fails in kidneys &amp; nerves</option><option value="bone">Bones double in mass</option></select></label></div>' +
      '<div class="f-row"><label>3. Miller–Urey 1953?<select id="f3"><option value="">Pick…</option><option value="aa">Amino-acid building blocks form from simple gases + energy</option><option value="bird">Built a living warbler in glass</option></select></label></div>' +
      '<button type="button" class="btn amber" id="go">LOCK IN</button>';
    R.ctrl.querySelector('#f2').value = st.ord;
    R.ctrl.querySelector('#f3').value = st.mu;
    R.ctrl.querySelector('#f1').oninput = function (e) { st.sav = e.target.value; draw(); };
    R.ctrl.querySelector('#f2').onchange = function (e) { st.ord = e.target.value; draw(); };
    R.ctrl.querySelector('#f3').onchange = function (e) { st.mu = e.target.value; draw(); };
    R.ctrl.querySelector('#go').onclick = function () {
      var n = (Math.abs(parseFloat(st.sav) - 0.5) < 0.05 ? 1 : 0) + (st.ord === 'atp' ? 1 : 0) + (st.mu === 'aa' ? 1 : 0);
      KIACH.fieldDone(st, R, n === 3 ? 'Dawn certified! SA:V halves, O₂→ATP cascade locked, Miller–Urey verified!' : 'Check: 0.5× SA:V, blood O₂→ATP→kidneys/nerves, amino acids from simple chemistry.', 'Alive — and part of something that keeps it alive.', n);
    };
    draw();
  }
  render();
})();
