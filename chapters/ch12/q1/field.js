(function () {
  var st = { rest: '', code: '', myelin: '' };
  var R = KIACH.fieldShell({ onReset: function () { st.rest = ''; st.code = ''; st.myelin = ''; render(); } });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Action potential and myelin audit');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 400);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 400);
    c.font = 'bold 18px "Plex Mono", monospace'; c.fillStyle = '#3fe0cf';
    c.fillText('ACTION POTENTIAL & MYELIN AUDIT', 36, 46);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#eaf4f4'; c.fillText('1. Typical resting membrane potential (mV):', 36, 108);
    c.fillStyle = '#5be08c'; c.fillText('Answer: ' + (st.rest ? st.rest + ' mV' : '—'), 56, 138);
    c.fillStyle = '#eaf4f4'; c.fillText('2. How does an axon encode a stronger stimulus?', 36, 196);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.code || '—'), 56, 226);
    c.fillStyle = '#eaf4f4'; c.fillText('3. How does myelin speed up nerve impulses?', 36, 284);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.myelin || '—'), 56, 314);
  }

  function render() {
    R.ctrl.innerHTML =
      '<div class="f-row"><label>1. Resting potential (mV, include minus)<input type="number" id="f1" value="' + st.rest + '" placeholder="-70"></label></div>' +
      '<div class="f-row"><label>2. Stronger stimulus coding?<select id="f2"><option value="">Pick…</option><option value="freq">Higher firing frequency (same +40 mV height)</option><option value="tall">Taller voltage spikes</option><option value="fluid">Faster fluid flow</option></select></label></div>' +
      '<div class="f-row"><label>3. Myelin mechanism?<select id="f3"><option value="">Pick…</option><option value="jump">Impulses jump node-to-node (saltatory)</option><option value="heat">Heats the axon</option><option value="horm">Releases insulin</option></select></label></div>' +
      '<button type="button" class="btn amber" id="go">LOCK IN</button>';
    R.ctrl.querySelector('#f2').value = st.code;
    R.ctrl.querySelector('#f3').value = st.myelin;
    R.ctrl.querySelector('#f1').oninput = function (e) { st.rest = e.target.value; draw(); };
    R.ctrl.querySelector('#f2').onchange = function (e) { st.code = e.target.value; draw(); };
    R.ctrl.querySelector('#f3').onchange = function (e) { st.myelin = e.target.value; draw(); };
    R.ctrl.querySelector('#go').onclick = function () {
      var n = (Math.abs(parseFloat(st.rest) - (-70)) < 1 ? 1 : 0) + (st.code === 'freq' ? 1 : 0) + (st.myelin === 'jump' ? 1 : 0);
      KIACH.fieldDone(st, R, n === 3 ? 'Verified: −70 mV rest, frequency coding, saltatory myelin conduction!' : 'Check: −70 mV, higher frequency, node-to-node jumps.', 'All-or-nothing spikes always peak at +40 mV.', n);
    };
    draw();
  }
  render();
})();
