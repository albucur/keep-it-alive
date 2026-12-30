(function () {
  var st = { samp: 'sys', star: true, rec: false, m1: false, m2: false, m3: false, done: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function () { draw(); },
    onBreak: function (on) {
      st.samp = on ? 'bias' : 'sys'; render();
      refs.console(on ? 'BIASED SAMPLING: Cherry-picking crowded rocks hides the dry-zone decline!' : 'Systematic 5 m quadrat intervals restored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Rocky shore belt transect and keystone species lab');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 440);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 440);
    var bad = st.samp === 'bias' || !st.star;
    c.strokeStyle = bad ? '#ff6b6b' : '#3fe0cf'; c.lineWidth = 2;
    c.strokeRect(18, 14, 604, 42);
    c.font = 'bold 17px "Plex Mono", monospace';
    c.fillStyle = bad ? '#ff6b6b' : '#3fe0cf';
    c.fillText('TRANSECT · ' + (st.samp === 'sys' ? 'SYSTEMATIC' : 'BIASED!') + ' · PISASTER: ' + (st.star ? 'PRESENT' : 'REMOVED!'), 30, 41);

    // Left: Belt transect bars (0, 5, 10, 15, 20 m)
    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 70, 344, 296);
    c.fillStyle = '#f2b84b'; c.font = 'bold 16px "Plex Mono", monospace';
    c.fillText('LIMPETS ALONG MOISTURE', 44, 98);
    var vals = st.samp === 'sys' ? [18, 14, 9, 3, 0] : [17, 16, 18, 15, 16];
    var dists = ['0m', '5m', '10m', '15m', '20m'];
    for (var i = 0; i < 5; i++) {
      var bx = 42 + i * 62, bh = vals[i] * 10;
      c.fillStyle = st.samp === 'sys' ? '#5be08c' : '#ff6b6b';
      c.fillRect(bx, 314 - bh, 38, bh);
      c.fillStyle = '#eaf4f4'; c.fillText(String(vals[i]), bx + 6, 308 - bh);
      c.fillStyle = '#9cc0d0'; c.fillText(dists[i], bx + 2, 344);
    }

    // Right: Keystone diversity readout
    c.strokeStyle = '#1b4a5e'; c.strokeRect(376, 70, 246, 296);
    c.fillStyle = '#3fe0cf'; c.fillText('SHORE RICHNESS', 402, 98);
    var sp = st.star ? 15 : 8;
    c.font = 'bold 34px "Plex Mono", monospace';
    c.fillStyle = st.star ? '#5be08c' : '#ff6b6b';
    c.fillText(sp + ' spp', 418, 176);
    c.font = 'bold 16px "Plex Mono", monospace';
    c.fillStyle = '#eaf4f4';
    c.fillText(st.star ? 'Pisaster checks mussels' : 'Mussels overrun rock!', 392, 232);
    c.fillStyle = st.star ? '#5be08c' : '#f2b84b';
    c.fillText(st.star ? 'Community: STABLE' : 'Drop: −7 species', 392, 272);

    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 382, 604, 44);
    c.fillStyle = '#eaf4f4';
    var msg = st.samp === 'bias' ? 'FAULT: Biased sampling hides the 90%→15% moisture gradient!'
      : !st.star ? 'Keystone Pisaster removed: mussels crowd rock (15 → 8 spp)!'
      : 'Systematic transect tracks moisture cleanly; Pisaster holds 15 spp!';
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
    seg('SAMPLING', st.samp, [['sys', 'SYSTEMATIC'], ['bias', 'BIASED']], function (v) { st.samp = v; });
    seg('PISASTER', st.star ? 'on' : 'off', [['on', 'PRESENT'], ['off', 'REMOVED']], function (v) { st.star = v === 'on'; });

    var acts = document.createElement('div'); acts.className = 'ctl-acts';
    acts.innerHTML = '<button type="button" class="btn teal" id="rec">RECORD TRANSECT</button><button type="button" class="btn amber" id="lck">LOCK IN</button>';
    refs.controls.appendChild(acts);
    acts.querySelector('#rec').onclick = function () {
      st.rec = true;
      if (st.samp === 'bias') { st.m2 = true; refs.pass('M2'); refs.console('Biased sampling logged: cherry-picking hides the real gradient!', 'bad'); }
      else { st.m1 = true; refs.pass('M1'); refs.console('Systematic transect logged: limpets fall 18→0 as moisture drops.', 'good'); }
      if (!st.star) { st.m3 = true; refs.pass('M3'); refs.console('Keystone removal logged: diversity drops from 15 to 8 species!', 'good'); }
      draw();
    };
    acts.querySelector('#lck').onclick = function () {
      if (st.samp === 'sys' && st.star && st.rec) {
        refs.pass('M1'); refs.pass('M2'); refs.pass('M3'); refs.pass('M4');
        KIACH.win(st, refs, 'Verified: systematic belt transect maps gradients honestly and Pisaster keeps 15 species stable!');
      } else {
        refs.console('Set SAMPLING=SYSTEMATIC, PISASTER=PRESENT, click RECORD TRANSECT, then LOCK IN.', 'bad');
      }
      draw();
    };
    draw();
  }
  render();
})();
