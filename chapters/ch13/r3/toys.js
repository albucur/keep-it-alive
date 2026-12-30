(function () {
  var st = { disk: 'A', regime: 'wise', gen: 1, viral: false, measured: false, m1: false, m2: false, m3: false, m4: false, done: false };
  var DISKS = {
    A: { name: 'DISK A', d: 24, res: false },
    B: { name: 'DISK B', d: 14, res: false },
    C: { name: 'DISK C', d: 20, res: true }
  };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function () { draw(); },
    onBreak: function (on) {
      st.viral = on; render();
      refs.console(on ? 'VIRAL MISUSE: Antibiotics do nothing to viruses, while selecting resistant bystander bacteria!' : 'Bacterial target restored (observed results only).', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Observed antimicrobial agar plate and resistance selection model');
  var c = cv.ctx;

  function resPct() {
    if (st.regime === 'wise') return st.gen === 1 ? 5 : st.gen === 5 ? 12 : 18;
    return st.gen === 1 ? 8 : st.gen === 5 ? 54 : 92;
  }

  function draw() {
    c.clearRect(0, 0, 640, 440);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 440);
    var dk = DISKS[st.disk];
    var area = Math.round(Math.PI * (dk.d / 2) * (dk.d / 2));
    var rp = resPct();

    c.strokeStyle = st.viral ? '#ff6b6b' : '#3fe0cf'; c.lineWidth = 2;
    c.strokeRect(18, 14, 604, 42);
    c.font = 'bold 17px "Plex Mono", monospace';
    c.fillStyle = st.viral ? '#ff6b6b' : '#3fe0cf';
    c.fillText('OBSERVED PLATE · ' + dk.name + ' · ' + st.regime.toUpperCase() + ' · GEN ' + st.gen, 30, 41);

    // Left: Observed agar plate
    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 70, 290, 296);
    c.beginPath(); c.arc(163, 218, 118, 0, Math.PI * 2);
    c.fillStyle = '#c9c49e'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#8fb8c9'; c.stroke();
    // Clear zone of inhibition
    var zr = st.viral ? 16 : dk.d * 3.1;
    c.beginPath(); c.arc(163, 218, zr, 0, Math.PI * 2);
    c.fillStyle = '#2c3d49'; c.fill();
    c.strokeStyle = '#3fe0cf'; c.lineWidth = 2; c.setLineDash([6, 4]); c.stroke(); c.setLineDash([]);
    // White antimicrobial disk
    c.beginPath(); c.arc(163, 218, 16, 0, Math.PI * 2);
    c.fillStyle = '#f8fafc'; c.fill();
    // Resistant colony inside clear zone on Disk C or high-gen overuse
    if (dk.res || (st.regime === 'overuse' && st.gen >= 5)) {
      c.beginPath(); c.arc(196, 198, 8, 0, Math.PI * 2);
      c.fillStyle = '#ffd166'; c.fill();
      c.strokeStyle = '#ff6b6b'; c.lineWidth = 2; c.stroke();
    }
    // Ruler line across clear zone
    if (st.measured && !st.viral) {
      c.strokeStyle = '#f2b84b'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(163 - zr, 218); c.lineTo(163 + zr, 218); c.stroke();
      c.fillStyle = '#f2b84b'; c.font = 'bold 16px "Plex Mono", monospace';
      c.fillText('d = ' + dk.d + ' mm', 112, 354);
    }

    // Right: Zone area & Resistant share bar
    c.strokeStyle = '#1b4a5e'; c.lineWidth = 2; c.strokeRect(322, 70, 300, 296);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#a9d1d1'; c.fillText('ZONE DIAMETER:', 340, 108);
    c.fillStyle = '#3fe0cf'; c.fillText(st.viral ? '0 mm (VIRUS!)' : dk.d + ' mm (r=' + (dk.d / 2) + ' mm)', 340, 134);
    c.fillStyle = '#a9d1d1'; c.fillText('CLEAR AREA (πr²):', 340, 174);
    c.fillStyle = '#5be08c'; c.fillText(st.viral ? '0 mm²' : '≈ ' + area + ' mm²', 340, 200);
    c.fillStyle = '#a9d1d1'; c.fillText('RESISTANT SHARE:', 340, 244);
    c.fillStyle = rp > 50 ? '#ff6b6b' : '#f2b84b'; c.fillText(rp + '% (Gen ' + st.gen + ')', 340, 270);
    c.fillStyle = '#143040'; c.fillRect(340, 290, 250, 28);
    c.fillStyle = rp > 50 ? '#ff6b6b' : '#5be08c'; c.fillRect(340, 290, Math.round(2.5 * rp), 28);

    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 382, 604, 44);
    c.fillStyle = '#eaf4f4';
    var msg = st.viral ? 'FAULT: Antibiotics do not kill viruses — misuse only selects resistance!'
      : dk.res ? 'Colony inside clear zone = resistant variant surviving the drug!'
      : st.regime === 'overuse' && st.gen === 10 ? 'Overuse selected 92% resistant bacteria by Gen 10!'
      : 'Measure clear zones (A = πr²) and test OVERUSE at GEN 10.';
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
    seg('DISK', st.disk, [['A', 'A (24mm)'], ['B', 'B (14mm)'], ['C', 'C (RESIST)']], function (v) { st.disk = v; });
    seg('REGIME', st.regime, [['wise', 'WISE USE'], ['overuse', 'OVERUSE']], function (v) { st.regime = v; });
    seg('GENERATION', String(st.gen), [['1', 'GEN 1'], ['5', 'GEN 5'], ['10', 'GEN 10']], function (v) { st.gen = +v; });

    var acts = document.createElement('div'); acts.className = 'ctl-acts';
    acts.innerHTML = '<button type="button" class="btn teal" id="meas">MEASURE</button><button type="button" class="btn amber" id="lck">LOCK IN</button>';
    refs.controls.appendChild(acts);
    acts.querySelector('#meas').onclick = function () {
      st.measured = true;
      if (st.viral) { refs.console('Antibiotics have zero effect on viruses! Turn off Break Rule.', 'bad'); draw(); return; }
      var dk = DISKS[st.disk];
      var area = Math.round(Math.PI * (dk.d / 2) * (dk.d / 2));
      if (st.disk === 'A') { st.m1 = true; refs.pass('M1'); refs.console('Disk A: d = 24 mm → A = π(12)² ≈ ' + area + ' mm²!', 'good'); }
      if (st.disk === 'B') { st.m2 = true; refs.pass('M2'); refs.console('Disk B: d = 14 mm → A = π(7)² ≈ ' + area + ' mm² (much smaller)!', 'good'); }
      if (st.disk === 'C') { st.m3 = true; refs.pass('M3'); refs.console('Disk C: resistant colony spotted growing right inside the clear zone!', 'good'); }
      if (st.regime === 'overuse' && st.gen === 10) { st.m4 = true; refs.pass('M4'); refs.console('Overuse at Gen 10: natural selection drives resistance to 92%!', 'good'); }
      draw();
    };
    acts.querySelector('#lck').onclick = function () {
      if (!st.viral && st.regime === 'overuse' && st.gen === 10 && st.measured) {
        refs.pass('M1'); refs.pass('M2'); refs.pass('M3'); refs.pass('M4');
        KIACH.win(st, refs, 'Verified: clear-zone area A = πr² and antibiotic overuse selects resistant strains!');
      } else {
        refs.console('Set REGIME=OVERUSE and GEN=10, click MEASURE, then LOCK IN.', 'bad');
      }
      draw();
    };
    draw();
  }
  render();
})();
