(function () {
  var st = { fault: 'lung', fix: 'none', pip: false, ran: false, done: false };
  var MAPS = {
    lung: { label: 'BLOCKED GAS EXCHANGE', fix: 'o2', steps: ['1. Alveolar O₂ intake drops', '2. Arterial O₂ delivery falls', '3. Cellular ATP drops → kidneys & nerves falter'] },
    decomp: { label: 'DECOMPOSERS LOST', fix: 'min', steps: ['1. Dead matter piles up unrecycled', '2. Mineral ions lock out producers', '3. Producer O₂ & consumer biomass crash'] },
    key: { label: 'KEYSTONE REMOVED', fix: 'pred', steps: ['1. Dominant competitor/grazer explodes', '2. Habitat producers get overrun', '3. Community diversity collapses'] }
  };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function () { draw(); },
    onBreak: function (on) {
      st.pip = on; render();
      refs.console(on ? 'PIP’S SINGLE-KNOB FIX: Turning an unrelated dial ignores the root link — cascade spreads!' : 'Root-cause intervention console restored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Biodome and body-systems cascade predictor');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 440);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 440);
    var mp = MAPS[st.fault];
    var solved = !st.pip && st.ran && st.fix === mp.fix;
    c.strokeStyle = st.pip ? '#ff6b6b' : solved ? '#5be08c' : '#3fe0cf'; c.lineWidth = 2;
    c.strokeRect(18, 14, 604, 42);
    c.font = 'bold 17px "Plex Mono", monospace';
    c.fillStyle = st.pip ? '#ff6b6b' : solved ? '#5be08c' : '#3fe0cf';
    c.fillText('CASCADE PREDICTOR · ' + (solved ? 'DAWN ✓ STABLE' : mp.label), 30, 41);

    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 70, 604, 296);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#f2b84b';
    c.fillText('ORDERED FAILURE CASCADE:', 38, 106);

    for (var i = 0; i < 3; i++) {
      var y = 132 + i * 74;
      c.fillStyle = solved ? '#103b31' : '#1f1620';
      c.fillRect(38, y, 564, 54);
      c.strokeStyle = solved ? '#5be08c' : '#ff6b6b'; c.lineWidth = 2;
      c.strokeRect(38, y, 564, 54);
      c.fillStyle = '#eaf4f4';
      c.fillText(mp.steps[i], 54, y + 33);
    }

    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 382, 604, 44);
    c.fillStyle = solved ? '#5be08c' : '#eaf4f4';
    var msg = st.pip ? 'FAULT: Random knob failed — match the root biological intervention!'
      : solved ? 'STABILISED! Root link restored — all 5 biodome zones hold till Dawn!'
      : 'Pick the matching INTERVENTION for ' + mp.label + ' & click SIMULATE.';
    c.fillText(msg, 30, 410);
  }

  function render() {
    refs.controls.innerHTML = '';
    function seg(lbl, val, opts, cb) {
      var r = document.createElement('div'); r.className = 'ctl-row';
      r.innerHTML = '<span class="ctl-lbl">' + lbl + '</span><div class="seg">' +
        opts.map(function (o) { return '<button type="button" data-v="' + o[0] + '" class="' + (val === o[0] ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div>';
      refs.controls.appendChild(r);
      r.querySelectorAll('button').forEach(function (b) { b.onclick = function () { cb(b.dataset.v); render(); }; });
    }
    seg('FAULT', st.fault, [['lung', 'LUNG O₂'], ['decomp', 'DECOMPOSERS'], ['key', 'KEYSTONE']], function (v) { st.fault = v; st.ran = false; });
    seg('INTERVENTION', st.fix, [['o2', 'RESTORE O₂'], ['min', 'RESTORE DECOMP'], ['pred', 'RESTORE KEYSTONE']], function (v) { st.fix = v; });

    var acts = document.createElement('div'); acts.className = 'ctl-acts';
    acts.innerHTML = '<button type="button" class="btn teal" id="sim">SIMULATE</button><button type="button" class="btn amber" id="lck">LOCK IN</button>';
    refs.controls.appendChild(acts);
    acts.querySelector('#sim').onclick = function () {
      st.ran = true;
      if (st.pip) { refs.console('Unrelated knob turned — cascade worsens! Disable Break Rule.', 'bad'); draw(); return; }
      if (st.fault === 'lung') refs.pass('M1');
      if (st.fault === 'decomp') refs.pass('M2');
      if (st.fault === 'key') refs.pass('M3');
      if (st.fix === MAPS[st.fault].fix) {
        refs.pass('M4');
        refs.console('Root link restored! Cascade halted — biodome stabilising toward Dawn!', 'good');
      } else {
        refs.console('Cascade logged — now pick the matching root INTERVENTION to stop it.', 'bad');
      }
      draw();
    };
    acts.querySelector('#lck').onclick = function () {
      if (!st.pip && st.ran && st.fix === MAPS[st.fault].fix) {
        refs.pass('M1'); refs.pass('M2'); refs.pass('M3'); refs.pass('M4');
        KIACH.win(st, refs, 'Dawn breaks! All organ systems and all five biodome zones are ✓ STABLE!');
      } else {
        refs.console('Match the root INTERVENTION to the active FAULT, click SIMULATE, then LOCK IN.', 'bad');
      }
      draw();
    };
    draw();
  }
  render();
})();
