(function () {
  var st = { lag: '', clone: '', vax: '' };
  var R = KIACH.fieldShell({ onReset: function () { st.lag = ''; st.clone = ''; st.vax = ''; render(); } });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Clonal selection and immune memory audit');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 400);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 400);
    c.font = 'bold 18px "Plex Mono", monospace'; c.fillStyle = '#3fe0cf';
    c.fillText('CLONAL SELECTION & MEMORY AUDIT', 36, 46);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#eaf4f4'; c.fillText('1. If 1st peak = 100 units and 2nd = 1000, fold boost:', 36, 108);
    c.fillStyle = '#5be08c'; c.fillText('Answer: ' + (st.lag ? st.lag + '×' : '—'), 56, 138);
    c.fillStyle = '#eaf4f4'; c.fillText('2. How does clonal selection produce matching clones?', 36, 196);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.clone || '—'), 56, 226);
    c.fillStyle = '#eaf4f4'; c.fillText('3. What happens when self-tolerance fails?', 36, 284);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.vax || '—'), 56, 314);
  }

  function render() {
    R.ctrl.innerHTML =
      '<div class="f-row"><label>1. Fold boost from 100 to 1000 units<input type="number" id="f1" value="' + st.lag + '" placeholder="10"></label></div>' +
      '<div class="f-row"><label>2. Clonal selection mechanism?<select id="f2"><option value="">Pick…</option><option value="sel">Matching pre-existing lymphocyte divides into effectors + memory</option><option value="mold">Pathogen reshapes any random red cell</option></select></label></div>' +
      '<div class="f-row"><label>3. Self-tolerance breakdown?<select id="f3"><option value="">Pick…</option><option value="auto">Autoimmune attack on healthy host cells</option><option value="fast">Stronger barriers against viruses only</option></select></label></div>' +
      '<button type="button" class="btn amber" id="go">LOCK IN</button>';
    R.ctrl.querySelector('#f2').value = st.clone;
    R.ctrl.querySelector('#f3').value = st.vax;
    R.ctrl.querySelector('#f1').oninput = function (e) { st.lag = e.target.value; draw(); };
    R.ctrl.querySelector('#f2').onchange = function (e) { st.clone = e.target.value; draw(); };
    R.ctrl.querySelector('#f3').onchange = function (e) { st.vax = e.target.value; draw(); };
    R.ctrl.querySelector('#go').onclick = function () {
      var n = (Math.abs(parseFloat(st.lag) - 10) < 0.5 ? 1 : 0) + (st.clone === 'sel' ? 1 : 0) + (st.vax === 'auto' ? 1 : 0);
      KIACH.fieldDone(st, R, n === 3 ? 'Verified: 10× memory surge, clonal selection, and self-tolerance!' : 'Check: 10× boost, pre-existing lymphocyte selection, autoimmune attack.', 'Memory cells turn a dangerous second round into a rapid clearance.', n);
    };
    draw();
  }
  render();
})();
