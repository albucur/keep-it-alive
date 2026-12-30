(function () {
  var st = { net: '', cross: '', loewi: '' };
  var R = KIACH.fieldShell({ onReset: function () { st.net = ''; st.cross = ''; st.loewi = ''; render(); } });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Synapse summation and Loewi audit');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 400);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 400);
    c.font = 'bold 18px "Plex Mono", monospace'; c.fillStyle = '#f2b84b';
    c.fillText('SYNAPSE & SUMMATION AUDIT', 36, 46);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#eaf4f4'; c.fillText('1. Rest −70 mV + EPSP 25 mV − IPSP 10 mV (mV):', 36, 108);
    c.fillStyle = '#5be08c'; c.fillText('Answer: ' + (st.net ? st.net + ' mV' : '—'), 56, 138);
    c.fillStyle = '#eaf4f4'; c.fillText('2. What crosses a chemical synaptic cleft?', 36, 196);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.cross || '—'), 56, 226);
    c.fillStyle = '#eaf4f4'; c.fillText('3. What did Loewi’s second frog heart prove?', 36, 284);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.loewi || '—'), 56, 314);
  }

  function render() {
    R.ctrl.innerHTML =
      '<div class="f-row"><label>1. Net voltage (mV, include minus)<input type="number" id="f1" value="' + st.net + '" placeholder="-55"></label></div>' +
      '<div class="f-row"><label>2. Signal carrier across cleft?<select id="f2"><option value="">Pick…</option><option value="nt">Neurotransmitter molecules</option><option value="spark">Electric spark</option><option value="blood">Red blood cells</option></select></label></div>' +
      '<div class="f-row"><label>3. Loewi’s fluid transfer proved?<select id="f3"><option value="">Pick…</option><option value="chem">Chemical messenger slowed Heart 2</option><option value="wire">Hearts touched by wire</option><option value="heat">Hot water stopped both</option></select></label></div>' +
      '<button type="button" class="btn amber" id="go">LOCK IN</button>';
    R.ctrl.querySelector('#f2').value = st.cross;
    R.ctrl.querySelector('#f3').value = st.loewi;
    R.ctrl.querySelector('#f1').oninput = function (e) { st.net = e.target.value; draw(); };
    R.ctrl.querySelector('#f2').onchange = function (e) { st.cross = e.target.value; draw(); };
    R.ctrl.querySelector('#f3').onchange = function (e) { st.loewi = e.target.value; draw(); };
    R.ctrl.querySelector('#go').onclick = function () {
      var n = (Math.abs(parseFloat(st.net) - (-55)) < 1 ? 1 : 0) + (st.cross === 'nt' ? 1 : 0) + (st.loewi === 'chem' ? 1 : 0);
      KIACH.fieldDone(st, R, n === 3 ? 'Verified: −55 mV hits threshold, neurotransmitters cross cleft, Loewi proved chemical handoff!' : 'Check: −55 mV, neurotransmitters, chemical messenger slowed Heart 2.', 'Sum EPSPs (+) and IPSPs (−) from −70 mV.', n);
    };
    draw();
  }
  render();
})();
