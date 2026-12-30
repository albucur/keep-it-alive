(function () {
  var st = { ab: 'B', exp: '1', selfOn: false, tested: false, m1: false, m2: false, m3: false, m4: false, done: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function () { draw(); },
    onBreak: function (on) {
      st.selfOn = on; render();
      refs.console(on ? 'AUTOIMMUNE FRIENDLY FIRE: Self-reactive receptor attacks host tissue!' : 'Self-tolerance restored — host antigens ignored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Antibody shape-matching and primary vs secondary curve');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 440);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 440);
    c.strokeStyle = st.selfOn ? '#ff6b6b' : '#3fe0cf'; c.lineWidth = 2;
    c.strokeRect(18, 14, 604, 42);
    c.font = 'bold 17px "Plex Mono", monospace';
    c.fillStyle = st.selfOn ? '#ff6b6b' : '#3fe0cf';
    c.fillText('SHAPE MODEL · AB=' + st.ab + ' · EXP=' + (st.exp === 'vac' ? 'VACCINE' : st.exp + 'X') + (st.selfOn ? ' · SELF-ATTACK!' : ''), 30, 41);

    // Left box: Antigen & Y-antibody
    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 70, 276, 296);
    c.beginPath(); c.arc(156, 150, 44, 0, Math.PI * 2);
    c.fillStyle = st.selfOn ? '#3e7cb1' : '#8b5cf6'; c.fill();
    c.fillStyle = '#ffffff'; c.font = 'bold 16px "Plex Mono", monospace';
    c.fillText(st.selfOn ? 'SELF' : (st.exp === 'vac' ? 'VAX' : 'SPORE'), 132, 156);
    c.fillStyle = '#f2b84b';
    c.beginPath(); c.moveTo(140, 194); c.lineTo(172, 194); c.lineTo(156, 218); c.closePath(); c.fill();

    var yOff = st.tested && (st.ab === 'A' || st.selfOn) ? 222 : 262;
    c.strokeStyle = st.selfOn ? '#ff6b6b' : st.ab === 'A' ? '#5be08c' : '#f2b84b';
    c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(156, yOff + 76); c.lineTo(156, yOff + 32); c.lineTo(132, yOff);
    c.moveTo(156, yOff + 32); c.lineTo(180, yOff); c.stroke();

    // Right box: Antibody graph
    c.strokeStyle = '#1b4a5e'; c.lineWidth = 2; c.strokeRect(308, 70, 314, 296);
    c.fillStyle = '#f2b84b'; c.font = 'bold 16px "Plex Mono", monospace';
    c.fillText('ANTIBODY LEVEL vs DAYS', 330, 98);
    c.strokeStyle = '#8fb8c9'; c.beginPath(); c.moveTo(336, 336); c.lineTo(602, 336); c.moveTo(336, 336); c.lineTo(336, 120); c.stroke();
    if (st.tested && st.ab === 'A' && !st.selfOn) {
      c.strokeStyle = '#3fe0cf'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(336, 336); c.quadraticCurveTo(380, 334, 412, 266); c.quadraticCurveTo(444, 326, 476, 322); c.stroke();
      c.fillStyle = '#3fe0cf'; c.fillText('1st (~7d)', 352, 250);
      if (st.exp === '2' || st.exp === 'vac') {
        c.strokeStyle = '#f2b84b'; c.lineWidth = 5;
        c.beginPath(); c.moveTo(476, 322); c.quadraticCurveTo(498, 134, 526, 140); c.quadraticCurveTo(560, 158, 598, 214); c.stroke();
        c.fillStyle = '#f2b84b'; c.fillText(st.exp === 'vac' ? 'Vax Memory' : '2nd (~2d, 10×)', 456, 132);
      }
    }

    c.strokeStyle = '#1b4a5e'; c.lineWidth = 2; c.strokeRect(18, 382, 604, 44);
    c.fillStyle = '#eaf4f4'; c.font = 'bold 16px "Plex Mono", monospace';
    var msg = st.selfOn ? 'FAULT: Autoimmune friendly fire — host cell targeted!'
      : !st.tested ? 'Pick ANTIBODY & EXPOSURE, then click TEST BIND.'
      : st.ab === 'B' ? 'Mismatch: Shape B cannot bind Antigen A.'
      : st.exp === '1' ? 'Primary match: clonal selection builds memory after ~7d lag.'
      : st.exp === '2' ? 'Secondary surge: memory cells respond in ~2d at 10× height!'
      : 'Vaccine primes memory safely with zero disease!';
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
    seg('ANTIBODY', st.ab, [['A', 'MATCH A'], ['B', 'MISMATCH B']], function (v) { st.ab = v; st.tested = false; });
    seg('EXPOSURE', st.exp, [['1', '1ST'], ['2', '2ND'], ['vac', 'VACCINE']], function (v) { st.exp = v; st.tested = false; });

    var acts = document.createElement('div'); acts.className = 'ctl-acts';
    acts.innerHTML = '<button type="button" class="btn teal" id="bind">TEST BIND</button><button type="button" class="btn amber" id="lck">LOCK IN</button>';
    refs.controls.appendChild(acts);
    acts.querySelector('#bind').onclick = function () {
      st.tested = true;
      if (st.selfOn) { refs.console('Autoimmune friendly fire! Turn off Break Rule first.', 'bad'); draw(); return; }
      if (st.ab === 'B') { st.m1 = true; refs.pass('M1'); refs.console('Shape B fails to bind Antigen A — specificity confirmed!', 'good'); }
      else if (st.exp === '1') { st.m2 = true; refs.pass('M2'); refs.console('Primary clonal selection: slow ~7d lag, memory cells formed.', 'good'); }
      else if (st.exp === '2') { st.m3 = true; refs.pass('M3'); refs.console('Secondary response: memory cells launch fast 10× surge!', 'good'); }
      else { st.m4 = true; refs.pass('M4'); refs.console('Vaccine builds memory safely without disease!', 'good'); }
      draw();
    };
    acts.querySelector('#lck').onclick = function () {
      if (!st.selfOn && st.ab === 'A' && st.exp === 'vac' && st.tested) {
        refs.pass('M1'); refs.pass('M2'); refs.pass('M3'); refs.pass('M4');
        KIACH.win(st, refs, 'Verified: complementary antibodies, clonal selection, fast memory, and safe vaccination!');
      } else {
        refs.console('Select MATCH A + VACCINE, click TEST BIND, then LOCK IN.', 'bad');
      }
      draw();
    };
    draw();
  }
  render();
})();
