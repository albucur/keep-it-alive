(function () {
  var st = { area: '', sel: '', vir: '' };
  var R = KIACH.fieldShell({ onReset: function () { st.area = ''; st.sel = ''; st.vir = ''; render(); } });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Antibiotic resistance and clear-zone audit');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 400);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 400);
    c.font = 'bold 18px "Plex Mono", monospace'; c.fillStyle = '#3fe0cf';
    c.fillText('RESISTANCE & SELECTION AUDIT', 36, 46);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#eaf4f4'; c.fillText('1. Clear zone diameter d = 20 mm → Area πr² (mm²):', 36, 108);
    c.fillStyle = '#5be08c'; c.fillText('Answer: ' + (st.area ? st.area + ' mm²' : '—'), 56, 138);
    c.fillStyle = '#eaf4f4'; c.fillText('2. Why does resistance rise under heavy antibiotic use?', 36, 196);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.sel || '—'), 56, 226);
    c.fillStyle = '#eaf4f4'; c.fillText('3. Will penicillin cure a viral cold?', 36, 284);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.vir || '—'), 56, 314);
  }

  function render() {
    R.ctrl.innerHTML =
      '<div class="f-row"><label>1. Clear zone area for d = 20 mm (nearest mm²)<input type="number" id="f1" value="' + st.area + '" placeholder="314"></label></div>' +
      '<div class="f-row"><label>2. Cause of rising resistance?<select id="f2"><option value="">Pick…</option><option value="sel">Susceptible bacteria die; pre-existing resistant variants survive &amp; multiply</option><option value="want">Bacteria intentionally design new genes on demand</option></select></label></div>' +
      '<div class="f-row"><label>3. Penicillin vs viral cold?<select id="f3"><option value="">Pick…</option><option value="no">No — antibiotics target bacteria, not viruses</option><option value="yes">Yes — double the dose clears viruses</option></select></label></div>' +
      '<button type="button" class="btn amber" id="go">LOCK IN</button>';
    R.ctrl.querySelector('#f2').value = st.sel;
    R.ctrl.querySelector('#f3').value = st.vir;
    R.ctrl.querySelector('#f1').oninput = function (e) { st.area = e.target.value; draw(); };
    R.ctrl.querySelector('#f2').onchange = function (e) { st.sel = e.target.value; draw(); };
    R.ctrl.querySelector('#f3').onchange = function (e) { st.vir = e.target.value; draw(); };
    R.ctrl.querySelector('#go').onclick = function () {
      var av = parseFloat(st.area);
      var n = (Math.abs(av - 314.16) <= 4 ? 1 : 0) + (st.sel === 'sel' ? 1 : 0) + (st.vir === 'no' ? 1 : 0);
      KIACH.fieldDone(st, R, n === 3 ? 'Verified: A ≈ 314 mm², natural selection for resistance, antibiotics do not treat viruses!' : 'Check: r = 10 → π(10)² ≈ 314 mm², selection of survivors, no effect on viruses.', 'Use antibiotics wisely, or natural selection takes them away.', n);
    };
    draw();
  }
  render();
})();
