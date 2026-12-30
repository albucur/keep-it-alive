(function () {
  var st = { n: '', k: '', gause: '' };
  var R = KIACH.fieldShell({ onReset: function () { st.n = ''; st.k = ''; st.gause = ''; render(); } });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Population limits and Lincoln index audit');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 400);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 400);
    c.font = 'bold 18px "Plex Mono", monospace'; c.fillStyle = '#3fe0cf';
    c.fillText('POPULATION & LINCOLN AUDIT', 36, 46);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#eaf4f4'; c.fillText('1. Lincoln index (M=40, C=50, R=10) → N:', 36, 108);
    c.fillStyle = '#5be08c'; c.fillText('Answer: ' + (st.n || '—'), 56, 138);
    c.fillStyle = '#eaf4f4'; c.fillText('2. Why does logistic growth level off at K?', 36, 196);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.k || '—'), 56, 226);
    c.fillStyle = '#eaf4f4'; c.fillText('3. Gause’s rule for two species in one exact niche:', 36, 284);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.gause || '—'), 56, 314);
  }

  function render() {
    R.ctrl.innerHTML =
      '<div class="f-row"><label>1. Estimated population N = (40 × 50) / 10<input type="number" id="f1" value="' + st.n + '" placeholder="200"></label></div>' +
      '<div class="f-row"><label>2. Cause of carrying capacity K?<select id="f2"><option value="">Pick…</option><option value="lim">Limiting resources/space/waste balance births &amp; deaths</option><option value="inf">Infinite food everywhere</option></select></label></div>' +
      '<div class="f-row"><label>3. Gause’s competitive exclusion?<select id="f3"><option value="">Pick…</option><option value="one">Cannot coexist indefinitely in the exact same limiting niche</option><option value="both">Both double forever together</option></select></label></div>' +
      '<button type="button" class="btn amber" id="go">LOCK IN</button>';
    R.ctrl.querySelector('#f2').value = st.k;
    R.ctrl.querySelector('#f3').value = st.gause;
    R.ctrl.querySelector('#f1').oninput = function (e) { st.n = e.target.value; draw(); };
    R.ctrl.querySelector('#f2').onchange = function (e) { st.k = e.target.value; draw(); };
    R.ctrl.querySelector('#f3').onchange = function (e) { st.gause = e.target.value; draw(); };
    R.ctrl.querySelector('#go').onclick = function () {
      var n = (Math.abs(parseFloat(st.n) - 200) < 1 ? 1 : 0) + (st.k === 'lim' ? 1 : 0) + (st.gause === 'one' ? 1 : 0);
      KIACH.fieldDone(st, R, n === 3 ? 'Verified: N = 200, limiting resources set K, and Gause’s competitive exclusion!' : 'Check: N = 200, limiting resources set K, one niche cannot hold two identical competitors.', 'Limits always arrive.', n);
    };
    draw();
  }
  render();
})();
