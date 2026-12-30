(function () {
  var st = { hrs: '', gull: '', hab: '' };
  var R = KIACH.fieldShell({ onReset: function () { st.hrs = ''; st.gull = ''; st.hab = ''; render(); } });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Behaviour and circadian clock audit');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 400);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 400);
    c.font = 'bold 18px "Plex Mono", monospace'; c.fillStyle = '#5be08c';
    c.fillText('BEHAVIOUR & CIRCADIAN CLOCK AUDIT', 36, 46);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#eaf4f4'; c.fillText('1. Approximate human circadian period (hours):', 36, 108);
    c.fillStyle = '#5be08c'; c.fillText('Answer: ' + (st.hrs ? st.hrs + ' h' : '—'), 56, 138);
    c.fillStyle = '#eaf4f4'; c.fillText('2. Why do gull chicks peck a red bill spot?', 36, 196);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.gull || '—'), 56, 226);
    c.fillStyle = '#eaf4f4'; c.fillText('3. How does habituation differ from fatigue?', 36, 284);
    c.fillStyle = '#5be08c'; c.fillText('Selection: ' + (st.hab || '—'), 56, 314);
  }

  function render() {
    R.ctrl.innerHTML =
      '<div class="f-row"><label>1. Circadian period (hours)<input type="number" id="f1" value="' + st.hrs + '" placeholder="24"></label></div>' +
      '<div class="f-row"><label>2. Gull-chick red-spot pecking?<select id="f2"><option value="">Pick…</option><option value="inn">Innate behaviour released by a sign stimulus</option><option value="math">Learned from calculus</option><option value="rand">Random wandering</option></select></label></div>' +
      '<div class="f-row"><label>3. Habituation vs fatigue?<select id="f3"><option value="">Pick…</option><option value="nov">A novel stimulus still triggers full response</option><option value="same">Muscles are completely out of ATP</option><option value="sleep">Animal falls asleep</option></select></label></div>' +
      '<button type="button" class="btn amber" id="go">LOCK IN</button>';
    R.ctrl.querySelector('#f2').value = st.gull;
    R.ctrl.querySelector('#f3').value = st.hab;
    R.ctrl.querySelector('#f1').oninput = function (e) { st.hrs = e.target.value; draw(); };
    R.ctrl.querySelector('#f2').onchange = function (e) { st.gull = e.target.value; draw(); };
    R.ctrl.querySelector('#f3').onchange = function (e) { st.hab = e.target.value; draw(); };
    R.ctrl.querySelector('#go').onclick = function () {
      var n = (Math.abs(parseFloat(st.hrs) - 24) <= 1 ? 1 : 0) + (st.gull === 'inn' ? 1 : 0) + (st.hab === 'nov' ? 1 : 0);
      KIACH.fieldDone(st, R, n === 3 ? 'Verified: ~24 h circadian rhythm, innate sign stimulus, novel cue restores response!' : 'Check: ~24 h, innate sign stimulus, novel stimulus still fires.', 'Behaviour combines pre-wired instincts, learning, and internal clocks.', n);
    };
    draw();
  }
  render();
})();
