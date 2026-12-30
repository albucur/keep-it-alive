(function () {
  var st = { ph: '', sig: '', mem: '' };
  var R = KIACH.fieldShell({ onReset: function () { st.ph = ''; st.sig = ''; st.mem = ''; render(); } });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Innate barrier and phagocyte audit');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 400);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 400);
    c.font = 'bold 18px "Plex Mono", monospace'; c.fillStyle = '#3fe0cf';
    c.fillText('BARRIER & PHAGOCYTE AUDIT', 36, 46);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#eaf4f4'; c.fillText('1. Approximate pH of stomach acid barrier:', 36, 108);
    c.fillStyle = '#5be08c'; c.fillText('Answer: ' + (st.ph ? 'pH ' + st.ph : '—'), 56, 138);
    c.fillStyle = '#eaf4f4'; c.fillText('2. Chemical alarm widening vessels at a scrape:', 36, 196);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.sig || '—'), 56, 226);
    c.fillStyle = '#eaf4f4'; c.fillText('3. Does innate immunity keep specific memory?', 36, 284);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.mem || '—'), 56, 314);
  }

  function render() {
    R.ctrl.innerHTML =
      '<div class="f-row"><label>1. Stomach acid pH (typical integer 1–3)<input type="number" id="f1" value="' + st.ph + '" placeholder="2"></label></div>' +
      '<div class="f-row"><label>2. Inflammation alarm signal?<select id="f2"><option value="">Pick…</option><option value="hist">Histamine (vasodilation + phagocyte influx)</option><option value="ins">Insulin</option><option value="mye">Myelin</option></select></label></div>' +
      '<div class="f-row"><label>3. Innate memory?<select id="f3"><option value="">Pick…</option><option value="no">No — fast and general, same speed each time</option><option value="yes">Yes — phagocytes store antigen memory</option></select></label></div>' +
      '<button type="button" class="btn amber" id="go">LOCK IN</button>';
    R.ctrl.querySelector('#f2').value = st.sig;
    R.ctrl.querySelector('#f3').value = st.mem;
    R.ctrl.querySelector('#f1').oninput = function (e) { st.ph = e.target.value; draw(); };
    R.ctrl.querySelector('#f2').onchange = function (e) { st.sig = e.target.value; draw(); };
    R.ctrl.querySelector('#f3').onchange = function (e) { st.mem = e.target.value; draw(); };
    R.ctrl.querySelector('#go').onclick = function () {
      var phv = parseFloat(st.ph);
      var n = (phv >= 1 && phv <= 3 ? 1 : 0) + (st.sig === 'hist' ? 1 : 0) + (st.mem === 'no' ? 1 : 0);
      KIACH.fieldDone(st, R, n === 3 ? 'Verified: stomach pH ~2, histamine vasodilation, fast non-specific innate defence!' : 'Check: pH ~2, histamine alarm, innate immunity has no memory.', 'Innate defence holds the line while adaptive immunity prepares.', n);
    };
    draw();
  }
  render();
})();
