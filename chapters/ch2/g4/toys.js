/* Keep It Alive · II.4 · MEMBRANE PERMEABILITY RIG (window.KIA_TOY_II4). Beetroot model:
   absorbance A = A_cut·(1 − rinsed) + A_max · damage(T, alcohol) · (1 − exp(−time/τ)),
   damage = clamp(0.04 + 0.96/(1 + exp(−(T − 55)/4)) + 0.012·alcohol, 0, 1). Hologram: doors and a pump with an ATP budget. Deterministic. */
(function () {
  'use strict';
  var C = KIACH.cfg, K = KIA;
  var AMAX = 1.2, ACUT = 0.55, TAU = 6;
  function damage(T, alc) { return Math.max(0, Math.min(1, 0.04 + 0.96 / (1 + Math.exp(-(T - 55) / 4)) + 0.012 * alc)); }
  function absorb(o) { var base = o.rinsed ? 0 : ACUT; return Math.min(AMAX + ACUT, base + AMAX * damage(o.temp, o.alc) * (1 - Math.exp(-o.time / TAU))); }
  var E = { mission: 'M1', rinsed: false, temp: 20, alc: 0, time: 10, reads: [], unrinsed: false, doors: { bilayer: false, aqua: false, carrier: false, channel: false, pump: false }, atp: 3, route: {}, pumpRan: false, t: 0 };
  var refs = KIACH.toyShell({ fx: 'exp', onMission: function (id) { setMission(id); }, onBreak: function (on) { E.unrinsed = on; if (on) E.rinsed = false; sync(); refs.console(on ? 'UNRINSED BEETROOT: pigment from cut cells on the surface raises every reading, even in the cold.' : 'Rinse allowed again.', on ? 'bad' : 'good'); } });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'MEMBRANE PERMEABILITY RIG: beetroot cylinders in water baths, a colorimeter, and a hologram of channels, carriers and pumps');
  var ctx = cv.ctx;
  var c = refs.controls;
  var CARGO = [['o2', 'OXYGEN'], ['water', 'WATER'], ['gluc', 'GLUCOSE IN'], ['ion', 'ION'], ['up', 'GLUCOSE UPHILL']];
  var DOORS = [['bilayer', 'BILAYER'], ['aqua', 'AQUAPORIN'], ['carrier', 'CARRIER'], ['channel', 'CHANNEL'], ['pump', 'PUMP']];
  var RIGHT = { o2: 'bilayer', water: 'aqua', gluc: 'carrier', ion: 'channel', up: 'pump' };
  c.innerHTML =
    '<div class="ctrl-row" data-bench><label>BEETROOT</label><button type="button" class="btn ghost small" data-rinse>RINSE</button><button type="button" class="btn teal small" data-read>READ COLORIMETER</button></div>' +
    '<div class="ctrl-row" data-bench><label for="g4-T">BATH °C</label><input id="g4-T" type="range" min="0" max="80" step="1"><output data-o="T"></output></div>' +
    '<div class="ctrl-row" data-bench><label for="g4-a">ALCOHOL %</label><input id="g4-a" type="range" min="0" max="60" step="5"><output data-o="a"></output></div>' +
    '<div class="ctrl-row" data-bench><label for="g4-m">TIME min</label><input id="g4-m" type="range" min="1" max="30" step="1"><output data-o="m"></output></div>' +
    '<div class="ctrl-row" data-holo hidden><label>CARGO</label><div class="seg wrapseg">' + CARGO.map(function (x) { return '<button type="button" data-c="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div></div>' +
    '<div class="ctrl-row" data-holo hidden><label>DOOR</label><div class="seg wrapseg">' + DOORS.map(function (x) { return '<button type="button" data-d="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div></div>' +
    '<div class="ctrl-row" data-holo hidden><label>ATP</label><span class="stepper"><button type="button" class="btn ghost small" data-atp="-1" aria-label="Less ATP">−</button><output data-o="atp">3</output><button type="button" class="btn ghost small" data-atp="1" aria-label="More ATP">+</button></span><button type="button" class="btn teal small" data-route>ROUTE</button></div>' +
    '<div class="ctrl-row readout" data-readout></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button><button type="button" class="btn ghost" data-clear>CLEAR</button></div>';
  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  [['g4-T', 'temp'], ['g4-a', 'alc'], ['g4-m', 'time']].forEach(function (p) { $('#' + p[0]).oninput = function () { E[p[1]] = +this.value; sync(); }; });
  $('[data-rinse]').onclick = function () { if (E.unrinsed) { refs.console('WHAT IF IT FAILS? is on: the beetroot stays unrinsed.', 'bad'); return; } E.rinsed = true; refs.console('Rinsed: surface pigment from cutting washed away.', 'good'); sync(); };
  function cur() { return { rinsed: E.rinsed && !E.unrinsed, temp: E.temp, alc: E.alc, time: E.time }; }
  $('[data-read]').onclick = function () { var o = cur(); o.A = absorb(o); E.reads.push(o); K.toyRun(C.id); refs.console('Colorimeter at ' + o.temp + ' °C, ' + o.alc + '% alcohol, ' + o.time + ' min: absorbance ' + o.A.toFixed(2) + (o.rinsed ? '' : ' (unrinsed: surface pigment included)') + '.', o.rinsed ? 'good' : 'bad'); sync(); };
  var cargo = 'o2', door = 'bilayer';
  c.querySelectorAll('[data-c]').forEach(function (b) { b.onclick = function () { cargo = b.getAttribute('data-c'); sync(); }; });
  c.querySelectorAll('[data-d]').forEach(function (b) { b.onclick = function () { door = b.getAttribute('data-d'); sync(); }; });
  c.querySelectorAll('[data-atp]').forEach(function (b) { b.onclick = function () { E.atp = Math.max(0, Math.min(6, E.atp + (+b.getAttribute('data-atp')))); sync(); }; });
  $('[data-route]').onclick = function () {
    var ok = RIGHT[cargo] === door;
    if (door === 'pump' && E.atp <= 0) { E.route[cargo] = false; refs.console('PUMP WITHOUT ATP: the pump stops and cargo drifts back down its gradient.', 'bad'); sync(); return; }
    E.route[cargo] = ok;
    if (ok && door === 'pump') { E.pumpRan = true; E.atp--; }
    refs.console((ok ? 'ROUTED: ' : 'WRONG DOOR: ') + CARGO.filter(function (x) { return x[0] === cargo; })[0][1] + ' via ' + DOORS.filter(function (x) { return x[0] === door; })[0][1] + (ok ? '.' : '. Try another door.'), ok ? 'good' : 'bad');
    sync();
  };
  $('[data-clear]').onclick = function () { E.reads = []; E.route = {}; sync(); };
  function setMission(id) {
    E.mission = id;
    var holo = id === 'M4';
    c.querySelectorAll('[data-bench]').forEach(function (r) { r.hidden = holo; });
    c.querySelectorAll('[data-holo]').forEach(function (r) { r.hidden = !holo; });
    sync();
  }
  function sync() {
    $('#g4-T').value = E.temp; $('#g4-a').value = E.alc; $('#g4-m').value = E.time;
    $('[data-o="T"]').textContent = E.temp + ' °C'; $('[data-o="a"]').textContent = E.alc + '%'; $('[data-o="m"]').textContent = E.time + ' min'; $('[data-o="atp"]').textContent = E.atp;
    c.querySelectorAll('[data-c]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-c') === cargo ? 'true' : 'false'); });
    c.querySelectorAll('[data-d]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-d') === door ? 'true' : 'false'); });
    $('[data-rinse]').textContent = E.rinsed && !E.unrinsed ? 'RINSED ✓' : 'RINSE';
    if (E.mission === 'M4') $('[data-readout]').textContent = 'Routed ' + Object.keys(E.route).filter(function (k) { return E.route[k]; }).length + ' / 5 · ATP ' + E.atp;
    else $('[data-readout]').textContent = 'Live absorbance ' + absorb(cur()).toFixed(2) + ' · ' + E.reads.length + ' readings · ' + (E.rinsed && !E.unrinsed ? 'rinsed' : 'not rinsed');
    draw();
  }
  function fail(msg) { K.toyMission(C.id, E.mission, false); refs.console(msg, 'bad'); }
  function finish() { if (refs.passed('M2')) { var st = refs.passed('M4') && refs.passed('M3') && refs.passed('M1') ? 3 : refs.passed('M3') ? 2 : 1; KIACH.win(st, refs, 'Membrane rig complete: leakage tracks membrane damage, and each cargo has its own door.'); } }
  function lockIn() {
    var m = E.mission, R = E.reads;
    if (m === 'M1') {
      if (R.some(function (x) { return x.rinsed && x.temp <= 30; })) { refs.pass('M1'); refs.console('Rinsed and cold: low reading. The membrane is intact.', 'good'); } else return fail('Rinse the beetroot, keep the bath at 30 °C or below, and READ COLORIMETER.');
    } else if (m === 'M2') {
      var cool = R.some(function (x) { return x.rinsed && x.temp <= 40; }), hot = R.some(function (x) { return x.rinsed && x.temp >= 60; });
      if (cool && hot) { refs.pass('M2'); refs.console('Leakage rises sharply past about 50 °C: heat disrupts the membrane and proteins.', 'good'); } else return fail('Record rinsed readings at 40 °C or below and at 60 °C or above.');
    } else if (m === 'M3') {
      var low = R.some(function (x) { return x.rinsed && x.alc <= 10 && x.temp <= 30; }), high = R.some(function (x) { return x.rinsed && x.alc >= 40 && x.temp <= 30; });
      if (low && high) { refs.pass('M3'); refs.console('More alcohol, more leakage: alcohol dissolves membrane lipids.', 'good'); } else return fail('At 30 °C or below, record rinsed readings at 10% alcohol or less and at 40% or more.');
    } else if (m === 'M4') {
      var all = Object.keys(RIGHT).every(function (k) { return E.route[k]; });
      if (all && E.pumpRan) { refs.pass('M4'); refs.console('Every cargo routed: oxygen through the bilayer, water through aquaporins, glucose downhill by carrier, ions by channel, uphill glucose by the ATP pump.', 'good'); } else return fail('Route all five cargoes through the right doors, including uphill glucose with a pump and ATP.');
    }
    finish();
  }
  $('[data-lock]').onclick = lockIn;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    if (E.mission === 'M4') { drawHolo(); return; }
    var A = absorb(cur());
    [0, 1, 2].forEach(function (i) {
      var x = 70 + i * 130, T = i === 0 ? Math.min(E.temp, 30) : i === 1 ? E.temp : Math.max(E.temp, 60);
      var a = absorb({ rinsed: E.rinsed && !E.unrinsed, temp: i === 1 ? E.temp : T, alc: E.alc, time: E.time });
      if (i === 1) a = A;
      ctx.fillStyle = 'rgba(120,190,210,' + (0.15 + 0.1 * i) + ')'; ctx.fillRect(x - 45, 150, 90, 190);
      ctx.fillStyle = 'rgba(190,30,80,' + Math.min(0.9, 0.08 + a * 0.5).toFixed(2) + ')'; ctx.fillRect(x - 43, 170, 86, 168);
      ctx.fillStyle = '#7a1f3d'; ctx.fillRect(x - 10, 200, 20, 110);
      ctx.strokeStyle = '#cfe9ea'; ctx.lineWidth = 3; ctx.strokeRect(x - 45, 150, 90, 190);
      txt((i === 1 ? E.temp : T) + ' °C', x, 370, '#eaf4f4', 16, 'center');
    });
    /* colorimeter */
    ctx.fillStyle = '#143743'; ctx.fillRect(470, 170, 140, 150); ctx.strokeStyle = '#93aeb6'; ctx.strokeRect(470, 170, 140, 150);
    ctx.fillStyle = 'rgba(190,30,80,' + Math.min(0.9, 0.08 + A * 0.5).toFixed(2) + ')'; ctx.fillRect(520, 200, 36, 70);
    txt('ABS ' + A.toFixed(2), 540, 300, '#3fe0cf', 18, 'center');
    txt('COLORIMETER', 540, 345, '#93aeb6', 16, 'center');
    /* graph of readings */
    txt(E.reads.length ? 'READINGS: ' + E.reads.map(function (r) { return r.A.toFixed(2); }).join(' · ') : 'NO READINGS YET', 320, 40, '#eaf4f4', 16, 'center');
    txt(E.rinsed && !E.unrinsed ? 'RINSED' : 'NOT RINSED', 320, 415, E.rinsed && !E.unrinsed ? '#6fdc9e' : '#f2a3c0', 16, 'center');
  }
  function drawHolo() {
    ctx.fillStyle = 'rgba(242,184,75,.55)';
    for (var x = 20; x < 630; x += 16) { ctx.beginPath(); ctx.arc(x, 190, 6, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(x, 250, 6, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = 'rgba(242,184,75,.45)'; ctx.lineWidth = 2;
    for (var x2 = 20; x2 < 630; x2 += 16) { ctx.beginPath(); ctx.moveTo(x2, 196); ctx.lineTo(x2, 214); ctx.moveTo(x2, 244); ctx.lineTo(x2, 226); ctx.stroke(); }
    var spots = [['bilayer', 70], ['aqua', 200], ['carrier', 330], ['channel', 450], ['pump', 570]];
    spots.forEach(function (s) {
      ctx.fillStyle = s[0] === door ? '#3fe0cf' : '#1f7f86';
      if (s[0] === 'bilayer') return;
      ctx.fillRect(s[1] - 22, 176, 44, 88);
      txt(DOORS.filter(function (d) { return d[0] === s[0]; })[0][1], s[1], 290, '#eaf4f4', 16, 'center');
    });
    txt('OUTSIDE', 320, 120, '#93aeb6', 16, 'center'); txt('INSIDE', 320, 340, '#93aeb6', 16, 'center');
    txt('ROUTED ' + Object.keys(E.route).filter(function (k) { return E.route[k]; }).length + ' / 5 · ATP ' + E.atp, 320, 40, '#3fe0cf', 18, 'center');
    var routed = Object.keys(E.route).filter(function (k) { return E.route[k]; }).map(function (k) { return CARGO.filter(function (x) { return x[0] === k; })[0][1]; });
    txt(routed.length ? routed.join(' · ') : 'PICK A CARGO AND A DOOR, THEN ROUTE', 320, 400, '#eaf4f4', 16, 'center');
  }
  window.KIA_TOY_II4 = { absorb: absorb, damage: damage, model: { AMAX: AMAX, ACUT: ACUT, TAU: TAU },
    state: function () { var o = cur(); o.A = absorb(o); o.reads = E.reads.length; o.route = E.route; return o; },
    solve: function (id) {
      refs.pick(id);
      function rd(o) { for (var k in o) E[k] = o[k]; var q = cur(); q.A = absorb(q); E.reads.push(q); }
      if (id !== 'M4') { E.unrinsed = false; E.rinsed = true; }
      if (id === 'M1') rd({ temp: 20, alc: 0 });
      if (id === 'M2') { rd({ temp: 20, alc: 0 }); rd({ temp: 70, alc: 0 }); }
      if (id === 'M3') { rd({ temp: 20, alc: 0 }); rd({ temp: 20, alc: 50 }); }
      if (id === 'M4') { Object.keys(RIGHT).forEach(function (k) { E.route[k] = true; }); E.pumpRan = true; }
      sync(); lockIn();
    } };
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.toy = { hook: 'KIA_TOY_II4', missions: [
    { id: 'M1', answer: 'Rinse, cold bath (≤ 30 °C): low absorbance, intact membrane.' },
    { id: 'M2', answer: 'Rinsed readings at ≤ 40 °C and ≥ 60 °C: leakage rises sharply past about 50 °C.' },
    { id: 'M3', answer: 'Cold rinsed readings at ≤ 10% and ≥ 40% alcohol: leakage rises with alcohol.' },
    { id: 'M4', answer: 'Oxygen → bilayer; water → aquaporin; glucose downhill → carrier; ion → channel; glucose uphill → pump using ATP.' }] };
  refs.pick('M1');
})();
