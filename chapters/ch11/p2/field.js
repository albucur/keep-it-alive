(function () {
  var st = { pct: '', adh: '', diag: '' };
  var R = KIACH.fieldShell({ onReset: function () { st.pct = ''; st.adh = ''; st.diag = ''; render(); } });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Nephron reabsorption and ADH audit');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 400);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 400);
    c.font = 'bold 18px "Plex Mono", monospace'; c.fillStyle = '#3fe0cf';
    c.fillText('NEPHRON REABSORPTION & ADH AUDIT', 36, 46);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#eaf4f4'; c.fillText('1. % of filtered glucose reabsorbed in healthy kidney:', 36, 108);
    c.fillStyle = '#5be08c'; c.fillText('Answer: ' + (st.pct ? st.pct + '%' : '—'), 56, 138);
    c.fillStyle = '#eaf4f4'; c.fillText('2. How does ADH conserve water when dehydrated?', 36, 196);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.adh || '—'), 56, 226);
    c.fillStyle = '#eaf4f4'; c.fillText('3. Glucose appearing in urine signals what?', 36, 284);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.diag || '—'), 56, 314);
  }

  function render() {
    R.ctrl.innerHTML =
      '<div class="f-row"><label>1. % glucose reabsorbed (healthy)<input type="number" id="f1" value="' + st.pct + '" placeholder="%"></label></div>' +
      '<div class="f-row"><label>2. ADH action on collecting duct?<select id="f2"><option value="">Pick…</option><option value="perm">Raises water permeability (aquaporins)</option><option value="stop">Stops kidney filtration</option><option value="salt">Pumps glucose into urine</option></select></label></div>' +
      '<div class="f-row"><label>3. Glucose in urine indicates?<select id="f3"><option value="">Pick…</option><option value="spill">Reabsorption capacity exceeded / failed</option><option value="hyd">Good hydration</option><option value="cold">Low body temperature</option></select></label></div>' +
      '<button type="button" class="btn amber" id="go">LOCK IN</button>';
    R.ctrl.querySelector('#f2').value = st.adh;
    R.ctrl.querySelector('#f3').value = st.diag;
    R.ctrl.querySelector('#f1').oninput = function (e) { st.pct = e.target.value; draw(); };
    R.ctrl.querySelector('#f2').onchange = function (e) { st.adh = e.target.value; draw(); };
    R.ctrl.querySelector('#f3').onchange = function (e) { st.diag = e.target.value; draw(); };
    R.ctrl.querySelector('#go').onclick = function () {
      var n = (Math.abs(parseFloat(st.pct) - 100) < 0.5 ? 1 : 0) + (st.adh === 'perm' ? 1 : 0) + (st.diag === 'spill' ? 1 : 0);
      KIACH.fieldDone(st, R, n === 3 ? 'Verified: 100% glucose reabsorbed, ADH opens aquaporins, glucose in urine signals spill!' : 'Check: 100%, raises permeability, reabsorption exceeded.', 'Healthy nephrons reclaim all glucose and tune water via ADH.', n);
    };
    draw();
  }
  render();
})();
