(function () {
  var st = { effort: '', pair: '', filament: '' };
  var R = KIACH.fieldShell({ onReset: function () { st.effort = ''; st.pair = ''; st.filament = ''; render(); } });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Lever torque and muscle audit');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 400);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 400);
    c.font = 'bold 18px "Plex Mono", monospace'; c.fillStyle = '#f2b84b';
    c.fillText('LEVER TORQUE & ANTAGONISTIC PAIR AUDIT', 36, 46);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#eaf4f4'; c.fillText('1. Load = 20 N at 30 cm; effort arm = 5 cm. Effort (N):', 36, 108);
    c.fillStyle = '#5be08c'; c.fillText('Answer: ' + (st.effort || '—'), 56, 138);
    c.fillStyle = '#eaf4f4'; c.fillText('2. Why must skeletal muscles work in opposing pairs?', 36, 196);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.pair || '—'), 56, 226);
    c.fillStyle = '#eaf4f4'; c.fillText('3. What powers myosin pulling actin in sarcomeres?', 36, 284);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.filament || '—'), 56, 314);
  }

  function render() {
    R.ctrl.innerHTML = '';
    R.ctrl.innerHTML =
      '<div class="f-row"><label>1. Effort force F (N) = (20 × 30) / 5<input type="number" id="f1" value="' + st.effort + '" placeholder="N"></label></div>' +
      '<div class="f-row"><label>2. Why opposing pairs?<select id="f2"><option value="">Pick…</option><option value="pull">Muscles can only pull, never push</option><option value="push">Muscles push bones open</option><option value="warm">One stays asleep</option></select></label></div>' +
      '<div class="f-row"><label>3. Sliding filament energy source?<select id="f3"><option value="">Pick…</option><option value="atp">ATP hydrolysis + Ca²⁺ trigger</option><option value="osm">Osmosis of water</option><option value="dna">DNA replication</option></select></label></div>' +
      '<button type="button" class="btn amber" id="go">LOCK IN</button>';
    R.ctrl.querySelector('#f2').value = st.pair;
    R.ctrl.querySelector('#f3').value = st.filament;
    R.ctrl.querySelector('#f1').oninput = function (e) { st.effort = e.target.value; draw(); };
    R.ctrl.querySelector('#f2').onchange = function (e) { st.pair = e.target.value; draw(); };
    R.ctrl.querySelector('#f3').onchange = function (e) { st.filament = e.target.value; draw(); };
    R.ctrl.querySelector('#go').onclick = function () {
      var n = (Math.abs(parseFloat(st.effort) - 120) < 0.5 ? 1 : 0) + (st.pair === 'pull' ? 1 : 0) + (st.filament === 'atp' ? 1 : 0);
      KIACH.fieldDone(st, R, n === 3 ? 'Verified: 120 N effort, pull-only antagonistic pairs, ATP-driven sliding filaments!' : 'Check: 20×30/5 = 120 N; muscles only pull; ATP powers myosin.', 'Torque balance: F_effort × d_effort = F_load × d_load.', n);
    };
    draw();
  }
  render();
})();
