(function () {
  var st = { exp: '', fb: '', small: '' };
  var R = KIACH.fieldShell({ onReset: function () { st.exp = ''; st.fb = ''; st.small = ''; render(); } });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Thermoregulation and Kleiber scaling audit');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 400);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 400);
    c.font = 'bold 18px "Plex Mono", monospace'; c.fillStyle = '#f2b84b';
    c.fillText('THERMOREGULATION & KLEIBER AUDIT', 36, 46);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#eaf4f4'; c.fillText('1. Kleiber scaling exponent (BMR ∝ M^x):', 36, 108);
    c.fillStyle = '#5be08c'; c.fillText('Answer: ' + (st.exp || '—'), 56, 138);
    c.fillStyle = '#eaf4f4'; c.fillText('2. What does negative feedback do to a drift?', 36, 196);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.fb || '—'), 56, 226);
    c.fillStyle = '#eaf4f4'; c.fillText('3. Why do small endotherms eat more per kg?', 36, 284);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.small || '—'), 56, 314);
  }

  function render() {
    R.ctrl.innerHTML =
      '<div class="f-row"><label>1. Kleiber exponent x (decimal)<input type="number" step="0.01" id="f1" value="' + st.exp + '" placeholder="0.75"></label></div>' +
      '<div class="f-row"><label>2. Negative feedback action?<select id="f2"><option value="">Pick…</option><option value="opp">Opposes drift to restore set point</option><option value="amp">Amplifies drift away from set point</option><option value="none">Ignores receptors</option></select></label></div>' +
      '<div class="f-row"><label>3. Why small animals burn more per kg?<select id="f3"><option value="">Pick…</option><option value="sav">Higher SA:V loses heat faster</option><option value="cold">They have no enzymes</option><option value="bone">Heavier bones</option></select></label></div>' +
      '<button type="button" class="btn amber" id="go">LOCK IN</button>';
    R.ctrl.querySelector('#f2').value = st.fb;
    R.ctrl.querySelector('#f3').value = st.small;
    R.ctrl.querySelector('#f1').oninput = function (e) { st.exp = e.target.value; draw(); };
    R.ctrl.querySelector('#f2').onchange = function (e) { st.fb = e.target.value; draw(); };
    R.ctrl.querySelector('#f3').onchange = function (e) { st.small = e.target.value; draw(); };
    R.ctrl.querySelector('#go').onclick = function () {
      var n = (Math.abs(parseFloat(st.exp) - 0.75) < 0.02 ? 1 : 0) + (st.fb === 'opp' ? 1 : 0) + (st.small === 'sav' ? 1 : 0);
      KIACH.fieldDone(st, R, n === 3 ? 'Verified: M^0.75 Kleiber scaling, opposing negative feedback, high SA:V heat loss!' : 'Check: 0.75, opposes drift, higher SA:V loses heat faster.', 'Negative feedback constantly corrects drift around a set point.', n);
    };
    draw();
  }
  render();
})();
