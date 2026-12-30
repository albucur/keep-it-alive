/* Keep It Alive · X.1 · AGAR CUBE DIFFUSION (window.KIA_TOY_X1). */
(function () {
  'use strict';
  var E = { mission: 'M1', shape: 'c1', did1: false, did2: false, did4: false, didFold: false };
  var SHAPES = {
    c1:   { name: '1 cm CUBE',    sa: 6,   v: 1,  sav: '6.0:1', reach: 100, col: '#5be08c', desc: '5-min soak reaches 100% of the core!' },
    c2:   { name: '2 cm CUBE',    sa: 24,  v: 8,  sav: '3.0:1', reach: 88,  col: '#f2b84b', desc: 'SA:V halves to 3:1 — small pale core.' },
    c4:   { name: '4 cm CUBE',    sa: 96,  v: 64, sav: '1.5:1', reach: 58,  col: '#ff6b6b', desc: 'Big pale starved core — diffusion fails!' },
    fold: { name: 'FOLDED SHEET', sa: 128, v: 64, sav: '4.0:1', reach: 100, col: '#3fe0cf', desc: 'Folding restores thin walls & 100% reach!' }
  };

  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.shape = on ? 'c4' : 'c1';
      sync();
      refs.console(on ? 'GIANT 4 cm CUBE: Core starves — diffusion cannot reach the middle!' : '1 cm cube restored (100% reached).', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Indicator agar cube diffusion cutaways comparing 1 cm, 2 cm, 4 cm cubes and a folded sheet');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>SHAPE</label><div class="seg"><button type="button" data-sh="c1">1 cm</button><button type="button" data-sh="c2">2 cm</button><button type="button" data-sh="c4">4 cm</button><button type="button" data-sh="fold">FOLDED</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>SOAK &amp; CUT</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-sh]').forEach(function (b) {
    b.onclick = function () { E.shape = b.getAttribute('data-sh'); refs.breakInput.checked = (E.shape === 'c4'); sync(); };
  });

  c.querySelector('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    if (E.shape === 'c1') { E.did1 = true; refs.pass('M1'); refs.console('1 cm CUBE: SA:V = 6:1 → 100% purple through the centre!', 'good'); }
    else if (E.shape === 'c2') { E.did2 = true; refs.pass('M2'); refs.console('2 cm CUBE: SA:V halves to 3:1 → pale centre begins!', 'good'); }
    else if (E.shape === 'c4') { E.did4 = true; refs.pass('M3'); refs.console('4 cm CUBE: SA:V drops to 1.5:1 → huge starved pale core!', 'bad'); }
    else { E.didFold = true; refs.pass('M4'); refs.console('FOLDED SHEET: Huge surface, thin wall → 100% reached!', 'good'); }
    sync();
  };

  c.querySelector('[data-lock]').onclick = function () {
    var st = (E.did1 && E.did2 && E.did4 && E.didFold) ? 3 : (E.did1 && E.did2 && E.did4) ? 2 : E.did1 ? 1 : 0;
    if (st > 0) KIACH.win(st, refs, 'Square-cube wall mapped! Folding and transport beat diffusion limits.');
    else refs.console('Soak & cut the 1 cm CUBE (M1) first.', 'bad');
  };

  function draw() {
    ctx.fillStyle = '#061820'; ctx.fillRect(0, 0, 640, 440);
    var d = SHAPES[E.shape];
    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 14, 608, 48);
    ctx.strokeStyle = d.col; ctx.lineWidth = 2; ctx.strokeRect(16, 14, 608, 48);
    txt('AGAR DIFFUSION CUTAWAY · ' + d.name, 28, 44, d.col, 18);

    // Cutaway graphic on left
    ctx.fillStyle = '#071f29'; ctx.fillRect(16, 78, 294, 260);
    ctx.strokeStyle = '#1f5468'; ctx.lineWidth = 2; ctx.strokeRect(16, 78, 294, 260);

    if (E.shape === 'fold') {
      // Folded frilled sheet all purple
      ctx.fillStyle = '#b448d6'; ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 2.5;
      for (var f = 0; f < 5; f++) {
        ctx.fillRect(46 + f * 48, 114, 30, 188);
        ctx.strokeRect(46 + f * 48, 114, 30, 188);
      }
      txt('ALL REACHED', 163, 326, '#3fe0cf', 16, 'center');
    } else {
      var sz = E.shape === 'c1' ? 68 : E.shape === 'c2' ? 124 : 196;
      var x0 = 163 - sz / 2, y0 = 208 - sz / 2;
      ctx.fillStyle = '#b448d6'; ctx.fillRect(x0, y0, sz, sz);
      ctx.strokeStyle = '#eaf4f4'; ctx.lineWidth = 2; ctx.strokeRect(x0, y0, sz, sz);
      if (E.shape !== 'c1') {
        var rim = 28;
        var inSz = sz - rim * 2;
        ctx.fillStyle = '#e7dfd5'; ctx.fillRect(x0 + rim, y0 + rim, inSz, inSz);
        txt('PALE CORE', 163, 214, '#061820', 16, 'center');
      } else {
        txt('100%', 163, 214, '#eaf4f4', 16, 'center');
      }
    }

    // Right readout
    ctx.fillStyle = '#0b2531'; ctx.fillRect(326, 78, 298, 260);
    ctx.strokeStyle = d.col; ctx.lineWidth = 2; ctx.strokeRect(326, 78, 298, 260);
    txt('SURFACE AREA:', 342, 116, '#93aeb6', 16);
    txt(d.sa + ' cm²', 506, 116, '#eaf4f4', 18);
    txt('VOLUME:', 342, 158, '#93aeb6', 16);
    txt(d.v + ' cm³', 506, 158, '#eaf4f4', 18);
    txt('SA:V RATIO:', 342, 200, '#93aeb6', 16);
    txt(d.sav, 506, 200, d.col, 20);
    txt('VOLUME REACHED:', 342, 250, '#93aeb6', 16);
    txt(d.reach + '%', 342, 286, d.col, 28);

    ctx.fillStyle = '#0b2531'; ctx.fillRect(16, 356, 608, 68);
    ctx.strokeStyle = '#1f5468'; ctx.strokeRect(16, 356, 608, 68);
    txt(d.desc, 28, 396, '#eaf4f4', 16);
  }

  function sync() {
    c.querySelectorAll('[data-sh]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-sh') === E.shape ? 'true' : 'false'); });
    var d = SHAPES[E.shape];
    c.querySelector('[data-read]').textContent = d.name + ' · SA:V ' + d.sav + ' · ' + d.reach + '% reached';
    draw();
  }
  window.KIA_TOY_X1 = { state: E, sync: sync };
  sync();
})();
