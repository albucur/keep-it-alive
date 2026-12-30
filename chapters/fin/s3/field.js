(function () {
  var st = { drop: '', warb: '', tran: '' };
  var R = KIACH.fieldShell({ onReset: function () { st.drop = ''; st.warb = ''; st.tran = ''; render(); } });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Niches, transects, and keystone species audit');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 400);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 400);
    c.font = 'bold 18px "Plex Mono", monospace'; c.fillStyle = '#3fe0cf';
    c.fillText('NICHE & KEYSTONE AUDIT', 36, 46);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#eaf4f4'; c.fillText('1. Paine’s Pisaster removal (15 → 8 spp) lost:', 36, 108);
    c.fillStyle = '#5be08c'; c.fillText('Answer: ' + (st.drop ? st.drop + ' species' : '—'), 56, 138);
    c.fillStyle = '#eaf4f4'; c.fillText('2. How did MacArthur’s 5 warblers share one tree?', 36, 196);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.warb || '—'), 56, 226);
    c.fillStyle = '#eaf4f4'; c.fillText('3. Best way to sample a shore moisture gradient:', 36, 284);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.tran || '—'), 56, 314);
  }

  function render() {
    R.ctrl.innerHTML =
      '<div class="f-row"><label>1. Species lost (15 − 8)<input type="number" id="f1" value="' + st.drop + '" placeholder="7"></label></div>' +
      '<div class="f-row"><label>2. Warbler coexistence?<select id="f2"><option value="">Pick…</option><option value="part">Resource partitioning across different tree zones</option><option value="none">None of them needed food</option></select></label></div>' +
      '<div class="f-row"><label>3. Transect sampling method?<select id="f3"><option value="">Pick…</option><option value="sys">Systematic quadrats at regular tape intervals</option><option value="pick">Pick only the most crowded rocks</option></select></label></div>' +
      '<button type="button" class="btn amber" id="go">LOCK IN</button>';
    R.ctrl.querySelector('#f2').value = st.warb;
    R.ctrl.querySelector('#f3').value = st.tran;
    R.ctrl.querySelector('#f1').oninput = function (e) { st.drop = e.target.value; draw(); };
    R.ctrl.querySelector('#f2').onchange = function (e) { st.warb = e.target.value; draw(); };
    R.ctrl.querySelector('#f3').onchange = function (e) { st.tran = e.target.value; draw(); };
    R.ctrl.querySelector('#go').onclick = function () {
      var n = (Math.abs(parseFloat(st.drop) - 7) < 0.5 ? 1 : 0) + (st.warb === 'part' ? 1 : 0) + (st.tran === 'sys' ? 1 : 0);
      KIACH.fieldDone(st, R, n === 3 ? 'Verified: 7 species lost, warbler resource partitioning, systematic belt transect!' : 'Check: 7 species, resource partitioning, systematic intervals.', 'Remove one keystone link, and the whole web shifts.', n);
    };
    draw();
  }
  render();
})();
