/* Keep It Alive · II.1 · WATER BENCH (window.KIA_TOY_II1). Deterministic bench model: contact angles, pH strips, ice density, needle on the surface skin. */
(function () {
  'use strict';
  var C = KIACH.cfg, K = KIA, el = KIACH.el;
  /* contact angle (degrees) of each liquid on each surface: larger angle = more beading */
  var ANGLE = { water: { wax: 108, glass: 25, leaf: 90 }, oil: { wax: 50, glass: 35, leaf: 40 }, alcohol: { wax: 30, glass: 10, leaf: 20 } };
  var LIQ = { water: { name: 'WATER', col: '#7fd4ff' }, oil: { name: 'OIL', col: '#f2b84b' }, alcohol: { name: 'ALCOHOL', col: '#d8c8ff' } };
  var SURF = { wax: 'WAX PAPER', glass: 'GLASS', leaf: 'LEAF' };
  var PH = { tide: { name: 'TIDE POOL', ph: 8.1 }, rain: { name: 'RAIN', ph: 5.6 }, tank: { name: 'TANK', ph: 7.2 } };
  function stripColor(ph) { /* universal-indicator colours: red-orange acid, green neutral, blue alkaline */
    var stops = [[3, [230, 60, 50]], [5, [240, 140, 50]], [6, [235, 200, 70]], [7, [110, 190, 90]], [8, [50, 160, 150]], [9, [40, 110, 180]]];
    for (var i = 1; i < stops.length; i++) { if (ph <= stops[i][0]) { var a = stops[i - 1], b = stops[i], f = (ph - a[0]) / (b[0] - a[0]); return 'rgb(' + a[1].map(function (v, j) { return Math.round(v + (b[1][j] - v) * f); }).join(',') + ')'; } }
    return 'rgb(40,110,180)';
  }
  var E = { mission: 'M1', liq: 'water', surf: 'wax', temp: 20, sample: 'tide', zoom: false, needle: 'dry', drops: {}, dipped: {}, pred: null, acidic: null, why: null, sink: null, t: 0, wrong: 0 };
  var refs = KIACH.toyShell({ fx: 'log', onMission: function (id) { setMission(id); }, onBreak: function (on) { E.needle = on ? 'oily' : 'dry'; sync(); refs.console(on ? 'OILY NEEDLE: the oil breaks the surface skin; the needle sinks.' : 'Needle dry again. It can rest on the surface skin.', on ? 'bad' : 'good'); } });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'WATER BENCH: drops on surfaces, an ice beaker, a needle on water, pH strips and a hydrogen-bond hologram');
  var ctx = cv.ctx;
  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row" data-row="drop"><label>LIQUID</label><div class="seg" data-liq><button type="button" data-l="water">WATER</button><button type="button" data-l="oil">OIL</button><button type="button" data-l="alcohol">ALCOHOL</button></div></div>' +
    '<div class="ctrl-row" data-row="drop"><label>SURFACE</label><div class="seg" data-surf><button type="button" data-s="wax">WAX</button><button type="button" data-s="glass">GLASS</button><button type="button" data-s="leaf">LEAF</button></div><button type="button" class="btn teal small" data-drop>DROP</button></div>' +
    '<div class="ctrl-row" data-row="temp"><label for="g1-t">BEAKER °C</label><input id="g1-t" type="range" min="-10" max="40" step="1"><output data-o="t"></output></div>' +
    '<div class="ctrl-row" data-row="ph"><label>pH SAMPLE</label><div class="seg"><button type="button" data-p="tide">TIDE POOL</button><button type="button" data-p="rain">RAIN</button><button type="button" data-p="tank">TANK</button></div><button type="button" class="btn teal small" data-dip>DIP STRIP</button></div>' +
    '<div class="ctrl-row" data-row="view"><label>VIEW</label><button type="button" class="btn ghost small" data-zoom aria-pressed="false">ZOOM: MOLECULES</button><button type="button" class="btn ghost small" data-needle>LAY NEEDLE</button></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row" data-q></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button><button type="button" class="btn ghost" data-clear>CLEAR BENCH</button></div>';
  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  function seg(attr, val) { c.querySelectorAll('[' + attr + ']').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute(attr) === val ? 'true' : 'false'); }); }
  c.querySelectorAll('[data-l]').forEach(function (b) { b.onclick = function () { E.liq = b.getAttribute('data-l'); sync(); }; });
  c.querySelectorAll('[data-s]').forEach(function (b) { b.onclick = function () { E.surf = b.getAttribute('data-s'); sync(); }; });
  c.querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () { E.sample = b.getAttribute('data-p'); sync(); }; });
  $('#g1-t').oninput = function () { E.temp = +this.value; sync(); };
  $('[data-drop]').onclick = function () { E.drops[E.liq + '/' + E.surf] = ANGLE[E.liq][E.surf]; refs.console(LIQ[E.liq].name + ' on ' + SURF[E.surf] + ': contact angle ' + ANGLE[E.liq][E.surf] + '°. ' + (ANGLE[E.liq][E.surf] >= 90 ? 'It beads up.' : 'It spreads out.'), 'good'); sync(); };
  $('[data-dip]').onclick = function () { E.dipped[E.sample] = PH[E.sample].ph; refs.console(PH[E.sample].name + ' strip reads pH ' + PH[E.sample].ph.toFixed(1) + ' · ' + (PH[E.sample].ph < 7 ? 'acidic' : PH[E.sample].ph > 7 ? 'alkaline' : 'neutral') + '.', 'good'); sync(); };
  $('[data-zoom]').onclick = function () { E.zoom = !E.zoom; this.setAttribute('aria-pressed', E.zoom ? 'true' : 'false'); sync(); };
  $('[data-needle]').onclick = function () { E.laid = true; refs.console(E.needle === 'dry' ? 'DRY NEEDLE: it rests on the surface skin, held by cohesion.' : 'The needle is ' + E.needle + ': the skin is broken and it sinks.', E.needle === 'dry' ? 'good' : 'bad'); sync(); };
  $('[data-clear]').onclick = function () { E.drops = {}; E.dipped = {}; E.laid = false; sync(); };

  var Q = {
    M1: { label: 'PREDICT: BEADS MOST ON WAX', opts: [['water', 'WATER'], ['oil', 'OIL'], ['alcohol', 'ALCOHOL']], get: function () { return E.pred; }, set: function (v) { E.pred = v; } },
    M2: { label: 'WHICH SAMPLE IS ACIDIC?', opts: [['tide', 'TIDE POOL'], ['rain', 'RAIN'], ['tank', 'TANK']], get: function () { return E.acidic; }, set: function (v) { E.acidic = v; } },
    M3: { label: 'WHY DOES ICE FLOAT?', opts: [['dense', 'LESS DENSE: OPEN LATTICE'], ['light', 'ICE IS WARMER'], ['air', 'ICE HOLDS AIR BUBBLES']], get: function () { return E.why; }, set: function (v) { E.why = v; } },
    M4: { label: 'WHAT MAKES THE NEEDLE SINK?', opts: [['skin', 'A BROKEN SURFACE SKIN'], ['heavy', 'THE NEEDLE GETS HEAVIER'], ['cold', 'COLD WATER']], get: function () { return E.sink; }, set: function (v) { E.sink = v; } }
  };
  function renderQ() {
    var q = Q[E.mission], host = $('[data-q]');
    host.innerHTML = '<label>' + q.label + '</label><div class="seg wrapseg">' + q.opts.map(function (o) { return '<button type="button" data-ans="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>';
    host.querySelectorAll('[data-ans]').forEach(function (b) { b.onclick = function () { q.set(b.getAttribute('data-ans')); renderQ(); }; b.setAttribute('aria-pressed', q.get() === b.getAttribute('data-ans') ? 'true' : 'false'); });
  }
  function setMission(id) {
    E.mission = id;
    var show = { M1: ['drop', 'view'], M2: ['ph'], M3: ['temp', 'view'], M4: ['view'] }[id] || ['drop', 'temp', 'ph', 'view'];
    c.querySelectorAll('[data-row]').forEach(function (r) { r.hidden = show.indexOf(r.getAttribute('data-row')) < 0; });
    renderQ(); sync();
  }
  function sync() {
    seg('data-l', E.liq); seg('data-s', E.surf); seg('data-p', E.sample);
    $('#g1-t').value = E.temp; $('[data-o="t"]').textContent = E.temp + ' °C';
    var ice = E.temp <= 0;
    $('[data-read]').textContent = 'Drop: ' + LIQ[E.liq].name + ' on ' + SURF[E.surf] + (E.drops[E.liq + '/' + E.surf] != null ? ' · ' + ANGLE[E.liq][E.surf] + '°' : '') + ' · Beaker ' + (ice ? 'ICE FLOATING (0.917 g/cm³)' : 'LIQUID (≈1.000 g/cm³)') + ' · Needle ' + E.needle.toUpperCase();
    draw();
  }

  function passedCount() { return ['M1', 'M2', 'M3', 'M4'].filter(function (m) { return refs.passed(m); }).length; }
  function finish() {
    var n = passedCount();
    if (refs.passed('M3')) { var st = n === 4 ? 3 : (refs.passed('M1') && refs.passed('M2')) ? 2 : 1; KIACH.win(st, refs, 'Water bench complete: polarity, hydrogen bonds and cohesion explain the beads, the skin, the slow heating and the floating ice.'); }
  }
  function fail(msg) { E.wrong++; K.toyMission(C.id, E.mission, false); refs.console(msg, 'bad'); }
  $('[data-lock]').onclick = function () { lockIn(); };
  function lockIn() {
    var m = E.mission;
    if (m === 'M1') {
      var seen = ['water', 'oil', 'alcohol'].every(function (l) { return E.drops[l + '/wax'] != null; });
      if (!E.pred) return fail('Pick a prediction first.');
      if (!seen) return fail('Drop all three liquids on wax first, then compare. Prediction noted: ' + LIQ[E.pred].name + '.');
      if (E.pred === 'water') { refs.pass('M1'); refs.console('Correct: water beads most on wax (108°), oil 50°, alcohol 30°. Water’s cohesion pulls the drop into a ball.', 'good'); }
      else return fail('Prediction ' + LIQ[E.pred].name + ' vs result WATER: water 108°, oil 50°, alcohol 30° on wax. Water’s hydrogen bonds pull it together hardest.');
    } else if (m === 'M2') {
      if (Object.keys(E.dipped).length < 3) return fail('Dip a strip in all three samples first.');
      if (!E.acidic) return fail('Choose which sample is acidic.');
      if (E.acidic === 'rain') { refs.pass('M2'); refs.console('Correct: rain pH 5.6 is acidic (dissolved CO₂ makes carbonic acid). Tide pool 8.1, tank 7.2.', 'good'); }
      else return fail('Not that one: ' + PH[E.acidic].name + ' reads pH ' + PH[E.acidic].ph.toFixed(1) + '. Acidic means below 7.');
    } else if (m === 'M3') {
      if (E.temp > 0) return fail('Cool the beaker to 0 °C or below so ice forms.');
      if (!E.why) return fail('Choose an explanation.');
      if (E.why === 'dense') { refs.pass('M3'); refs.console('Correct: ice 0.917 g/cm³ vs liquid water 1.000 g/cm³. The open hydrogen-bond lattice holds molecules farther apart.', 'good'); }
      else return fail('Ice floats because it is less dense: its hydrogen bonds lock an open lattice.');
    } else if (m === 'M4') {
      if (!E.laid) return fail('Lay the needle on the water first.');
      if (E.needle === 'dry') return fail('The dry needle floats. Switch on WHAT IF IT FAILS? to wet or oil it, lay it again, then explain.');
      if (!E.sink) return fail('Choose an explanation.');
      if (E.sink === 'skin') { refs.pass('M4'); refs.console('Correct: wetting or oiling breaks the cohesive surface skin, so the needle sinks.', 'good'); }
      else return fail('The needle’s weight did not change. The surface skin was broken.');
    }
    finish();
  }

  /* ---------- drawing ---------- */
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function drop(x, y, ang, col, w) {
    var a = ang * Math.PI / 180, R = w / (2 * Math.sin(Math.min(a, Math.PI - 0.01)) || 1);
    R = Math.max(12, Math.min(46, w / 2 / Math.max(0.25, Math.sin(Math.min(a, 2.9)))));
    var h = R * (1 - Math.cos(a));
    ctx.save(); ctx.beginPath(); ctx.rect(x - 70, y - 120, 140, 120); ctx.clip();
    ctx.fillStyle = col; ctx.globalAlpha = 0.85;
    ctx.beginPath(); ctx.arc(x, y - (R - h), R, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1; ctx.restore();
  }
  function draw() {
    var t = E.t;
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    if (E.zoom) { drawNetwork(); return; }
    /* bench top */
    ctx.fillStyle = '#143743'; ctx.fillRect(0, 330, 640, 110);
    /* three surfaces with drops */
    var xs = { wax: 90, glass: 230, leaf: 370 };
    Object.keys(xs).forEach(function (s) {
      var x = xs[s];
      ctx.fillStyle = s === 'wax' ? '#e8dcb8' : s === 'glass' ? 'rgba(180,220,230,.35)' : '#3f8f4f';
      ctx.fillRect(x - 62, 318, 124, 12);
      txt(SURF[s], x, 352, '#93aeb6', 16, 'center');
      ['water', 'oil', 'alcohol'].forEach(function (l, i) {
        if (E.drops[l + '/' + s] == null) return;
        drop(x - 36 + i * 36, 318, ANGLE[l][s], LIQ[l].col, 40);
      });
    });
    /* ice beaker */
    var bx = 520, by = 190;
    ctx.strokeStyle = '#cfe9ea'; ctx.lineWidth = 3; ctx.strokeRect(bx - 60, by, 120, 140);
    ctx.fillStyle = 'rgba(80,170,200,.45)'; ctx.fillRect(bx - 57, by + 25, 114, 112);
    var ice = E.temp <= 0;
    if (ice) { ctx.fillStyle = 'rgba(225,245,250,.9)'; ctx.fillRect(bx - 28, by + 14, 56, 40); ctx.fillStyle = 'rgba(160,210,230,.7)'; ctx.fillRect(bx - 28, by + 30, 56, 24); }
    else { ctx.fillStyle = 'rgba(225,245,250,.25)'; }
    txt('BEAKER ' + E.temp + ' °C', bx, by - 12, '#eaf4f4', 16, 'center');
    txt(ice ? 'ICE FLOATS' : 'LIQUID', bx, 352, ice ? '#3fe0cf' : '#93aeb6', 16, 'center');
    /* needle dish */
    ctx.strokeStyle = '#cfe9ea'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(300, 120, 150, 34, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(80,170,200,.45)'; ctx.beginPath(); ctx.ellipse(300, 120, 146, 30, 0, 0, Math.PI * 2); ctx.fill();
    if (E.laid) {
      var sink = E.needle !== 'dry';
      ctx.strokeStyle = '#dfe7ea'; ctx.lineWidth = 4; ctx.beginPath();
      if (sink) { ctx.moveTo(270, 140); ctx.lineTo(330, 146); } else { ctx.moveTo(250, 112); ctx.lineTo(350, 112); }
      ctx.stroke();
      if (!sink) { ctx.strokeStyle = 'rgba(63,224,207,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(160, 118); ctx.quadraticCurveTo(300, 128, 440, 118); ctx.stroke(); }
    }
    txt(E.laid ? (E.needle === 'dry' ? 'NEEDLE ON THE SKIN' : 'NEEDLE SANK') : 'NEEDLE DISH', 300, 70, '#eaf4f4', 16, 'center');
    /* pH strips */
    ['tide', 'rain', 'tank'].forEach(function (s, i) {
      var x = 30 + i * 62;
      ctx.fillStyle = '#efe6c8'; ctx.fillRect(x, 30, 22, 110);
      if (E.dipped[s] != null) { ctx.fillStyle = stripColor(E.dipped[s]); ctx.fillRect(x, 100, 22, 40); txt(E.dipped[s].toFixed(1), x + 11, 160, '#eaf4f4', 16, 'center'); }
      txt(['TIDE', 'RAIN', 'TANK'][i], x + 11, 22, '#93aeb6', 16, 'center');
    });
  }
  function drawNetwork() {
    var t = E.t, pts = [];
    for (var i = 0; i < 18; i++) { var x = 70 + (i % 6) * 100 + Math.sin(t * 1.3 + i) * 4, y = 80 + Math.floor(i / 6) * 120 + Math.cos(t * 1.1 + i * 0.7) * 4; pts.push([x, y]); }
    ctx.strokeStyle = 'rgba(63,224,207,.55)'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
    pts.forEach(function (p, i) { [1, 6].forEach(function (d) { var q = pts[i + d]; if (!q) return; if (d === 1 && i % 6 === 5) return; if (Math.sin(t * 0.9 + i * 2 + d) < -0.6) return; ctx.beginPath(); ctx.moveTo(p[0] + 12, p[1]); ctx.lineTo(q[0] - 12, q[1]); ctx.stroke(); }); });
    ctx.setLineDash([]);
    pts.forEach(function (p) {
      ctx.fillStyle = '#e2554b'; ctx.beginPath(); ctx.arc(p[0], p[1], 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#eaf4f4'; [-1, 1].forEach(function (s) { ctx.beginPath(); ctx.arc(p[0] + s * 13, p[1] + 10, 6, 0, Math.PI * 2); ctx.fill(); });
    });
    txt('HYDROGEN-BOND NETWORK · DASHED BONDS FLICKER', 320, 420, '#3fe0cf', 16, 'center');
    txt('OXYGEN (RED) · HYDROGEN (WHITE)', 320, 30, '#93aeb6', 16, 'center');
  }
  (function loop() { E.t += 1 / 30; if (E.zoom) draw(); requestAnimationFrame(loop); })();

  var API = {
    state: function () { return JSON.parse(JSON.stringify({ mission: E.mission, drops: E.drops, dipped: E.dipped, temp: E.temp, needle: E.needle, angles: ANGLE, ph: PH })); },
    set: function (o) { Object.keys(o || {}).forEach(function (k) { E[k] = o[k]; }); sync(); return API.state(); },
    drop: function (l, s) { E.drops[l + '/' + s] = ANGLE[l][s]; sync(); return ANGLE[l][s]; },
    solve: function (id) {
      refs.pick(id);
      if (id === 'M1') { ['water', 'oil', 'alcohol'].forEach(function (l) { E.drops[l + '/wax'] = ANGLE[l].wax; }); E.pred = 'water'; }
      if (id === 'M2') { Object.keys(PH).forEach(function (s) { E.dipped[s] = PH[s].ph; }); E.acidic = 'rain'; }
      if (id === 'M3') { E.temp = -4; E.why = 'dense'; }
      if (id === 'M4') { E.laid = true; E.needle = 'oily'; E.sink = 'skin'; }
      renderQ(); sync(); lockIn();
    }
  };
  window.KIA_TOY_II1 = API;
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.toy = { hook: 'KIA_TOY_II1', missions: [
    { id: 'M1', answer: 'Water beads most on wax: contact angle 108°, oil 50°, alcohol 30°.' },
    { id: 'M2', answer: 'Rain is acidic: pH 5.6 (tide pool 8.1, tank 7.2).' },
    { id: 'M3', answer: 'Ice floats: 0.917 g/cm³ vs 1.000 g/cm³, an open hydrogen-bond lattice.' },
    { id: 'M4', answer: 'A wet or oily needle sinks because the cohesive surface skin is broken.' }] };
  refs.pick('M1');
})();
