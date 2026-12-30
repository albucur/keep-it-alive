(function () {
  var st = { focus: 'sharp', mag: 400, view: 'smear', sel: 0, hist: false, blurry: false, rbc: false, phag: false, done: false };
  var cells = [
    { id: 'A', type: 'RBC', x: 165, y: 185, r: 22 },
    { id: 'B', type: 'PHAG', x: 325, y: 205, r: 34 },
    { id: 'C', type: 'LYMPH', x: 470, y: 180, r: 29 },
    { id: 'D', type: 'RBC', x: 245, y: 290, r: 22 }
  ];
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function () { draw(); },
    onBreak: function (on) {
      st.blurry = on; st.focus = on ? 'blur' : 'sharp'; render();
      refs.console(on ? 'BLURRY OPTICS: Purple nuclei disappear — cannot separate white cells from red discs!' : 'Sharp focus restored at ' + st.mag + '×.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Stained blood smear and inflammation lab');
  var c = cv.ctx;

  function draw() {
    c.clearRect(0, 0, 640, 440);
    c.fillStyle = '#071b24'; c.fillRect(0, 0, 640, 440);
    var sharp = st.focus === 'sharp' && !st.blurry;
    c.strokeStyle = sharp ? '#3fe0cf' : '#ff6b6b'; c.lineWidth = 2;
    c.strokeRect(18, 14, 604, 42);
    c.font = 'bold 17px "Plex Mono", monospace';
    c.fillStyle = sharp ? '#3fe0cf' : '#ff6b6b';
    c.fillText('BLOOD SMEAR · ' + st.view.toUpperCase() + ' · ' + st.mag + '× · ' + (sharp ? 'SHARP' : 'BLURRY'), 30, 41);

    if (st.view === 'smear') {
      c.save();
      c.beginPath(); c.arc(320, 224, 152, 0, Math.PI * 2);
      c.fillStyle = '#182436'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#3fe0cf'; c.stroke(); c.clip();
      var sc = st.mag === 400 ? 1 : 0.72;
      cells.forEach(function (cl, i) {
        var cx = 320 + (cl.x - 320) * sc, cy = 224 + (cl.y - 224) * sc, r = cl.r * sc;
        c.save(); if (!sharp) c.globalAlpha = 0.45;
        if (cl.type === 'RBC') {
          c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fillStyle = '#d98a96'; c.fill();
          c.beginPath(); c.arc(cx, cy, r * 0.45, 0, Math.PI * 2); c.fillStyle = '#f2bcc4'; c.fill();
        } else if (cl.type === 'PHAG') {
          c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fillStyle = '#cbd9ee'; c.fill();
          if (sharp) {
            c.fillStyle = '#6f42c1';
            c.beginPath(); c.arc(cx - r * 0.28, cy - r * 0.14, r * 0.27, 0, Math.PI * 2);
            c.arc(cx + r * 0.24, cy - r * 0.18, r * 0.25, 0, Math.PI * 2);
            c.arc(cx + r * 0.04, cy + r * 0.26, r * 0.26, 0, Math.PI * 2); c.fill();
          }
        } else {
          c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fillStyle = '#cbd9ee'; c.fill();
          if (sharp) { c.fillStyle = '#5a2ea6'; c.beginPath(); c.arc(cx, cy, r * 0.72, 0, Math.PI * 2); c.fill(); }
        }
        c.restore();
        if (i === st.sel) { c.strokeStyle = '#f2b84b'; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, r + 6, 0, Math.PI * 2); c.stroke(); }
        c.fillStyle = '#eaf4f4'; c.font = 'bold 16px "Plex Mono", monospace';
        c.fillText(cl.id, cx - 6, cy + r + 20);
      });
      c.restore();
    } else {
      c.fillStyle = '#294052'; c.fillRect(18, 72, 236, 40); c.fillRect(386, 72, 236, 40);
      c.fillStyle = '#ff6b6b'; c.font = 'bold 16px "Plex Mono", monospace'; c.fillText('SKIN BREACH', 262, 98);
      var capH = st.hist ? 72 : 40;
      c.fillStyle = st.hist ? '#7a2232' : '#4a1b26'; c.fillRect(18, 290 - capH / 2, 604, capH);
      c.strokeStyle = st.hist ? '#ff8a65' : '#8d4b58'; c.lineWidth = 2; c.strokeRect(18, 290 - capH / 2, 604, capH);
      c.fillStyle = '#9be564';
      [290, 320, 350].forEach(function (sx, idx) { c.beginPath(); c.arc(sx, 146 + (idx % 2) * 18, 12, 0, Math.PI * 2); c.fill(); });
      var py = st.hist ? 186 : 290;
      [240, 320, 400].forEach(function (px) {
        c.beginPath(); c.arc(px, py, 22, 0, Math.PI * 2); c.fillStyle = '#3fe0cf'; c.fill();
        c.fillStyle = '#071b24'; c.font = 'bold 16px "Plex Mono", monospace'; c.fillText('P', px - 5, py + 6);
      });
    }

    c.strokeStyle = '#1b4a5e'; c.strokeRect(18, 382, 604, 44);
    c.fillStyle = '#eaf4f4'; c.font = 'bold 16px "Plex Mono", monospace';
    var msg = !sharp ? 'FAULT: Blurry focus hides nuclei — set SHARP 400×!'
      : st.view === 'breach' ? (st.hist ? 'Histamine widened vessels — phagocytes engulf Spore!' : 'Breach open — press HISTAMINE to trigger inflammation.')
      : 'Selected Cell ' + cells[st.sel].id + ' · RBC:' + (st.rbc ? 'OK' : '—') + ' · PHAG:' + (st.phag ? 'OK' : '—');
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
    seg('OPTICS', st.mag + ':' + st.focus, [['100:sharp', '100×'], ['400:sharp', '400× SHARP'], ['400:blur', 'BLURRY']], function (v) {
      var p = v.split(':'); st.mag = +p[0]; st.focus = p[1]; st.blurry = p[1] === 'blur';
      if (st.mag === 400 && st.focus === 'sharp') { refs.pass('M1'); refs.console('400× sharp optics locked — purple nuclei resolved!', 'good'); }
    });
    seg('VIEW', st.view, [['smear', 'SMEAR'], ['breach', 'BREACH']], function (v) { st.view = v; });
    seg('CELL', String(st.sel), [['0', 'CELL A'], ['1', 'CELL B'], ['2', 'CELL C']], function (v) { st.sel = +v; });

    var acts = document.createElement('div'); acts.className = 'ctl-acts';
    acts.innerHTML = '<button type="button" class="btn teal" id="c-rbc">RED CELL</button><button type="button" class="btn teal" id="c-ph">PHAGOCYTE</button><button type="button" class="btn teal" id="c-hi">HISTAMINE</button><button type="button" class="btn amber" id="lck">LOCK IN</button>';
    refs.controls.appendChild(acts);
    acts.querySelector('#c-rbc').onclick = function () {
      if (st.focus !== 'sharp' || st.blurry) { refs.console('Focus SHARP first!', 'bad'); return; }
      if (cells[st.sel].type === 'RBC') { st.rbc = true; refs.pass('M1'); refs.pass('M2'); refs.console('Cell ' + cells[st.sel].id + ' is a pale anucleate Red Blood Cell!', 'good'); }
      else refs.console('Not a red cell — check for a purple nucleus!', 'bad');
      draw();
    };
    acts.querySelector('#c-ph').onclick = function () {
      if (st.focus !== 'sharp' || st.blurry) { refs.console('Focus SHARP first!', 'bad'); return; }
      if (cells[st.sel].type === 'PHAG') { st.phag = true; refs.pass('M1'); refs.pass('M3'); refs.console('Cell ' + cells[st.sel].id + ' has a multi-lobed purple nucleus — Phagocyte!', 'good'); }
      else refs.console('Look for the large cell with a multi-lobed purple nucleus (Cell B).', 'bad');
      draw();
    };
    acts.querySelector('#c-hi').onclick = function () {
      st.view = 'breach'; st.hist = true; refs.pass('M4');
      refs.console('Histamine released: vessels dilate and phagocytes swarm the breach!', 'good');
      render();
    };
    acts.querySelector('#lck').onclick = function () {
      if (!st.blurry && st.mag === 400 && st.rbc && st.phag && st.hist) {
        refs.pass('M1'); refs.pass('M2'); refs.pass('M3'); refs.pass('M4');
        KIACH.win(st, refs, 'Innate line verified: barriers, histamine inflammation, and phagocytosis online!');
      } else {
        refs.console('Verify 400× SHARP, classify Cell A (RED CELL) & Cell B (PHAGOCYTE), and trigger HISTAMINE.', 'bad');
      }
      draw();
    };
    draw();
  }
  render();
})();
