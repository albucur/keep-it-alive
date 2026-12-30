(function () {
  var st = { epsp: 20, ipsp: 0, loewi: false, blocked: false, done: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function () { draw(); },
    onBreak: function (on) {
      st.blocked = on; render();
      refs.console(on ? 'CLEFT BLOCKED: Neurotransmitter cannot bind receptors!' : 'Synaptic receptors unblocked.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Synapse summation and Loewi two-heart chamber bench');
  var c = cv.ctx;

  function netV() { return st.blocked ? -70 : (-70 + st.epsp + st.ipsp); }

  function draw() {
    c.clearRect(0, 0, 640, 440);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 440);
    var v = netV(), fires = !st.blocked && v >= -55;
    c.strokeStyle = st.blocked ? '#ff6b6b' : fires ? '#5be08c' : '#f2b84b'; c.lineWidth = 2;
    c.strokeRect(18, 16, 604, 44);
    c.font = 'bold 17px "Plex Mono", monospace';
    c.fillStyle = st.blocked ? '#ff6b6b' : fires ? '#5be08c' : '#f2b84b';
    c.fillText('SYNAPSE SUMMATION · NET: ' + v + ' mV → ' + (fires ? 'FIRES!' : 'NO FIRE'), 30, 44);

    // Left: Summation meter
    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 76, 300, 260);
    c.font = 'bold 16px "Plex Mono", monospace'; c.fillStyle = '#3fe0cf';
    c.fillText('POSTSYNAPTIC SUM', 34, 108);
    c.fillStyle = '#5be08c'; c.fillText('EPSP: +' + st.epsp + ' mV', 34, 152);
    c.fillStyle = '#ff6b6b'; c.fillText('IPSP: ' + st.ipsp + ' mV', 34, 186);
    c.fillStyle = '#f2b84b'; c.fillText('THRESHOLD: −55 mV', 34, 224);
    c.font = 'bold 22px "Plex Mono", monospace';
    c.fillStyle = fires ? '#5be08c' : '#ff6b6b';
    c.fillText(v + ' mV', 34, 276);

    // Right: Loewi two-heart chamber
    c.strokeStyle = st.loewi ? '#5be08c' : '#1b4a5e'; c.lineWidth = 2;
    c.strokeRect(334, 76, 288, 260);
    c.font = 'bold 16px "Plex Mono", monospace'; c.fillStyle = '#3fe0cf';
    c.fillText('LOEWI 1921 HEARTS', 350, 108);
    c.fillStyle = '#eaf4f4'; c.fillText('HEART 1 (VAGUS): 35 bpm', 350, 158);
    c.fillStyle = st.loewi ? '#5be08c' : '#f2b84b';
    c.fillText('FLUID TUBE: ' + (st.loewi ? 'TRANSFERRED' : 'CLOSED'), 350, 204);
    c.fillStyle = st.loewi ? '#5be08c' : '#a9d1d1';
    c.fillText('HEART 2: ' + (st.loewi ? '35 bpm (SLOWED!)' : '60 bpm (NORMAL)'), 350, 250);

    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 352, 604, 70);
    c.fillStyle = '#eaf4f4';
    var msg = st.blocked ? 'FAULT: Cleft blocked — neurotransmitter cannot cross!'
      : fires && st.loewi ? 'Sum ≥ −55 mV fires + Loewi fluid proved chemical handoff!'
      : !fires ? 'Below −55 mV — inhibition blocked firing. Raise EPSP!'
      : 'Neurone fires! Turn LOEWI TRANSFER ON to verify chemical cue.';
    c.fillText(msg, 30, 394);
  }

  function render() {
    refs.controls.innerHTML = '';
    function seg(lbl, val, opts, cb) {
      var r = document.createElement('div'); r.className = 'ctl-row';
      r.innerHTML = '<span class="ctl-lbl">' + lbl + '</span><div class="seg">' +
        opts.map(function (o) { return '<button type="button" data-v="' + o[0] + '" class="' + (String(val) === String(o[0]) ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div>';
      refs.controls.appendChild(r);
      r.querySelectorAll('button').forEach(function (b) { b.onclick = function () { cb(b.dataset.v); render(); }; });
    }
    seg('EPSP', st.epsp, [[10, '+10'], [20, '+20'], [30, '+30']], function (v) { st.epsp = +v; if (netV() >= -55 && st.ipsp === -15) refs.pass('M3'); });
    seg('IPSP', st.ipsp, [[0, '0'], [-15, '−15']], function (v) { st.ipsp = +v; if (st.epsp === 20 && st.ipsp === -15) refs.pass('M2'); if (netV() >= -55 && st.ipsp === -15) refs.pass('M3'); });
    seg('LOEWI', st.loewi ? 'on' : 'off', [['off', 'CLOSED'], ['on', 'TRANSFER']], function (v) { st.loewi = v === 'on'; if (st.loewi) refs.pass('M1'); });

    var acts = document.createElement('div'); acts.className = 'ctl-acts';
    acts.innerHTML = '<button type="button" class="btn amber" id="lck">LOCK IN</button>';
    refs.controls.appendChild(acts);
    acts.querySelector('#lck').onclick = function () {
      if (!st.blocked && netV() >= -55 && st.loewi) {
        refs.pass('M1'); refs.pass('M2'); refs.pass('M3'); refs.pass('M4');
        KIACH.win(st, refs, 'Verified: EPSP+IPSP summation crosses −55 mV & Loewi’s transfer proves chemical synapses!');
      } else {
        refs.console('Sum ≥ −55 mV with LOEWI=TRANSFER (and cleft unblocked), then LOCK IN.', 'bad');
      }
      draw();
    };
    draw();
  }
  render();
})();
