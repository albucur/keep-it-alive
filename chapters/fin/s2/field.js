(function () {
  var st = { eff: '', night: '', matter: '' };
  var R = KIACH.fieldShell({ onReset: function () { st.eff = ''; st.night = ''; st.matter = ''; render(); } });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Energy flow and nutrient cycles audit');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 400);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 400);
    c.font = 'bold 18px "Plex Mono", monospace'; c.fillStyle = '#3fe0cf';
    c.fillText('ENERGY & CYCLES AUDIT', 36, 46);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#eaf4f4'; c.fillText('1. 20,000 kJ → 2,000 kJ trophic efficiency (%):', 36, 108);
    c.fillStyle = '#5be08c'; c.fillText('Answer: ' + (st.eff ? st.eff + '%' : '—'), 56, 138);
    c.fillStyle = '#eaf4f4'; c.fillText('2. Why does dissolved O₂ drop at night?', 36, 196);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.night || '—'), 56, 226);
    c.fillStyle = '#eaf4f4'; c.fillText('3. Energy vs Matter in ecosystems:', 36, 284);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.matter || '—'), 56, 314);
  }

  function render() {
    R.ctrl.innerHTML =
      '<div class="f-row"><label>1. Trophic efficiency % (2,000 / 20,000 × 100)<input type="number" id="f1" value="' + st.eff + '" placeholder="10"></label></div>' +
      '<div class="f-row"><label>2. Cause of night O₂ drop?<select id="f2"><option value="">Pick…</option><option value="resp">Photosynthesis stops in dark; respiration keeps consuming O₂</option><option value="heat">Fish stop breathing at night</option></select></label></div>' +
      '<div class="f-row"><label>3. Energy vs Matter?<select id="f3"><option value="">Pick…</option><option value="flow">Energy flows one way (heat lost); matter cycles via decomposers</option><option value="both">Energy cycles endlessly without sunlight</option></select></label></div>' +
      '<button type="button" class="btn amber" id="go">LOCK IN</button>';
    R.ctrl.querySelector('#f2').value = st.night;
    R.ctrl.querySelector('#f3').value = st.matter;
    R.ctrl.querySelector('#f1').oninput = function (e) { st.eff = e.target.value; draw(); };
    R.ctrl.querySelector('#f2').onchange = function (e) { st.night = e.target.value; draw(); };
    R.ctrl.querySelector('#f3').onchange = function (e) { st.matter = e.target.value; draw(); };
    R.ctrl.querySelector('#go').onclick = function () {
      var n = (Math.abs(parseFloat(st.eff) - 10) < 0.5 ? 1 : 0) + (st.night === 'resp' ? 1 : 0) + (st.matter === 'flow' ? 1 : 0);
      KIACH.fieldDone(st, R, n === 3 ? 'Verified: 10% trophic transfer, night respiration O₂ dip, one-way energy & cyclic matter!' : 'Check: 10%, respiration continues in dark, energy flows while matter cycles.', 'Energy flows through. Matter goes round.', n);
    };
    draw();
  }
  render();
})();
