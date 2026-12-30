/* Keep It Alive · V.2 · DIFFRACTION & DENSITY BANDS (window.KIA_TOY_V2). */
(function () {
  'use strict';
  var E = { mission: 'M1', gen: 1, model: 'semi', pitch: 3.4, didSemi1: false, didSemi2: false, didCons: false, didDisp: false, didPitch: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.model = on ? 'cons' : 'semi';
      sync();
      refs.console(on ? 'WRONG MODEL OVERLAY: conservative copying predicts heavy+light at Gen 1 — never observed.' : 'Semi-conservative model restored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Photo 51 X-ray diffraction X-cross and Meselson-Stahl density bands');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>GENERATION</label><div class="seg"><button type="button" data-g="0">GEN 0</button><button type="button" data-g="1">GEN 1</button><button type="button" data-g="2">GEN 2</button></div></div>' +
    '<div class="ctrl-row"><label>MODEL</label><div class="seg"><button type="button" data-m="cons">CONSERVATIVE</button><button type="button" data-m="semi">SEMI-CONS</button><button type="button" data-m="disp">DISPERSIVE</button></div></div>' +
    '<div class="ctrl-row"><label for="j2-pi">PITCH (nm)</label><input id="j2-pi" type="range" min="2.4" max="4.4" step="0.2"><output data-o="pi"></output></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>RUN</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  c.querySelectorAll('[data-g]').forEach(function (b) { b.onclick = function () { E.gen = +b.getAttribute('data-g'); sync(); }; });
  c.querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { E.model = b.getAttribute('data-m'); refs.breakInput.checked = (E.model !== 'semi'); sync(); }; });
  $('#j2-pi').oninput = function () { E.pitch = +this.value; sync(); };

  // Band positions: heavy=320, hybrid=245, light=170
  function realBands(gen) { return gen === 0 ? [320] : gen === 1 ? [245] : [245, 170]; }
  function modelBands(gen, m) {
    if (gen === 0) return [320];
    if (m === 'semi') return gen === 1 ? [245] : [245, 170];
    if (m === 'cons') return [320, 170];
    return gen === 1 ? [245] : [207]; // dispersive single shifted band at gen 2
  }
  function bandsMatch() {
    var r = realBands(E.gen), p = modelBands(E.gen, E.model);
    if (r.length !== p.length) return false;
    for (var i = 0; i < r.length; i++) if (Math.abs(r[i] - p[i]) > 2) return false;
    return true;
  }

  $('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    if (Math.abs(E.pitch - 3.4) < 0.05) E.didPitch = true;
    if (E.model === 'semi' && E.gen === 1) E.didSemi1 = true;
    if (E.model === 'semi' && E.gen === 2) E.didSemi2 = true;
    if (E.model === 'cons' && E.gen === 1) E.didCons = true;
    if (E.model === 'disp' && E.gen === 2) E.didDisp = true;
    if (bandsMatch()) {
      refs.console('MATCH at Gen ' + E.gen + ': ' + E.model.toUpperCase() + ' matches real Meselson–Stahl bands.' + (Math.abs(E.pitch - 3.4) < 0.05 ? ' Photo 51 pitch 3.4 nm aligned!' : ''), 'good');
    } else {
      refs.console('MISMATCH at Gen ' + E.gen + ': ' + E.model.toUpperCase() + ' clashes with real tube — ruled out!', 'bad');
    }
    sync();
  };

  function checkMissions() {
    var m1 = E.didSemi1 && E.didSemi2, m2 = E.didCons, m3 = E.didDisp, m4 = E.didPitch;
    if (m1) refs.pass('M1'); if (m2) refs.pass('M2'); if (m3) refs.pass('M3'); if (m4) refs.pass('M4');
    return (m1 ? 1 : 0) + (m2 ? 1 : 0) + (m3 ? 1 : 0) + (m4 ? 1 : 0);
  }

  $('[data-lock]').onclick = function () {
    var n = checkMissions();
    var st = n === 4 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0;
    KIACH.win(st, refs, st === 3 ? 'All 4 missions cleared — double helix & semi-conservative copying proven.' : 'Pass M1–M3 for ★★, plus M4 BONUS for ★★★.');
  };

  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    txt('PHOTO 51 & DENSITY BANDS', 24, 34, '#f2b84b', 18);
    txt('GEN ' + E.gen, 616, 34, '#3fe0cf', 18, 'right');

    // Left: Photo 51 X-cross light box
    ctx.fillStyle = '#081b23'; ctx.strokeStyle = Math.abs(E.pitch - 3.4) < 0.05 ? '#5be08c' : '#3fe0cf'; ctx.lineWidth = 3;
    ctx.fillRect(36, 70, 220, 280); ctx.strokeRect(36, 70, 220, 280);
    var cx = 146, cy = 210, ang = 0.58 + (E.pitch - 3.4) * 0.22;
    ctx.strokeStyle = 'rgba(234,244,244,0.85)'; ctx.lineWidth = 4;
    for (var k = -4; k <= 4; k++) {
      if (k === 0) continue;
      var dx = k * 14 * Math.cos(ang), dy = k * 14 * Math.sin(ang);
      ctx.beginPath(); ctx.moveTo(cx + dx - 7, cy + dy); ctx.lineTo(cx + dx + 7, cy + dy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - dx - 7, cy + dy); ctx.lineTo(cx - dx + 7, cy + dy); ctx.stroke();
    }
    txt('PHOTO 51 X-CROSS', 146, 98, '#eaf4f4', 16, 'center');
    txt('PITCH: ' + E.pitch.toFixed(1) + ' nm', 146, 334, Math.abs(E.pitch - 3.4) < 0.05 ? '#5be08c' : '#f2b84b', 16, 'center');

    // Right: Real tube vs Model tube
    var tubes = [
      { x: 320, label: 'REAL TUBE', bands: realBands(E.gen), col: '#5be08c' },
      { x: 486, label: E.model.toUpperCase(), bands: modelBands(E.gen, E.model), col: bandsMatch() ? '#3fe0cf' : '#ff6b6b' }
    ];
    for (var t = 0; t < tubes.length; t++) {
      var tb = tubes[t];
      txt(tb.label, tb.x + 52, 90, tb.col, 16, 'center');
      ctx.strokeStyle = '#93aeb6'; ctx.lineWidth = 3;
      ctx.strokeRect(tb.x, 108, 104, 244);
      for (var b = 0; b < tb.bands.length; b++) {
        ctx.fillStyle = tb.col;
        ctx.fillRect(tb.x + 6, tb.bands[b] - 7, 92, 14);
      }
    }
    txt('LIGHT ¹⁴N', 310, 174, '#93aeb6', 16, 'right');
    txt('HYBRID', 310, 250, '#93aeb6', 16, 'right');
    txt('HEAVY ¹⁵N', 310, 325, '#93aeb6', 16, 'right');
    txt(bandsMatch() ? 'PREDICTION MATCHES REAL TUBE' : 'PREDICTION CLASHES — RULED OUT', 454, 394, bandsMatch() ? '#5be08c' : '#ff6b6b', 16, 'center');
  }

  function sync() {
    c.querySelectorAll('[data-g]').forEach(function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-g') === E.gen ? 'true' : 'false'); });
    c.querySelectorAll('[data-m]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-m') === E.model ? 'true' : 'false'); });
    $('#j2-pi').value = String(E.pitch);
    $('[data-o="pi"]').textContent = E.pitch.toFixed(1) + ' nm';
    $('[data-read]').textContent = 'Gen ' + E.gen + ' · ' + E.model.toUpperCase() + (bandsMatch() ? ' ✓ MATCH' : ' ✗ CLASH');
    checkMissions();
    draw();
  }

  window.KIA_TOY_V2 = { solve: function () { E.didSemi1 = E.didSemi2 = E.didCons = E.didDisp = E.didPitch = true; E.pitch = 3.4; E.model = 'semi'; E.gen = 2; sync(); $('[data-lock]').click(); } };
  sync();
})();
