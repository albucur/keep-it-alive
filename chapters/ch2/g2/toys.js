/* Keep It Alive · II.2 · FOOD TEST BENCH (window.KIA_TOY_II2). Deterministic colour-test model: iodine, Benedict's (needs heat), Biuret, ethanol emulsion; condensation/hydrolysis hologram. */
(function () {
  'use strict';
  var C = KIACH.cfg, K = KIA, el = KIACH.el;
  var SAMPLES = {
    pondweed: { name: 'PONDWEED', mol: 'starch', job: 'energy store' },
    oil: { name: 'SEED OIL', mol: 'lipid', job: 'dense energy store and wall' },
    egg: { name: 'EGG WHITE', mol: 'protein', job: 'folded shapes that do jobs' },
    glucose: { name: 'GLUCOSE SOLUTION', mol: 'glucose', job: 'fast fuel' },
    mystery: { name: 'MYSTERY TUBE', mol: 'protein', job: 'folded shapes that do jobs' }
  };
  var REAG = { iodine: 'IODINE', benedict: 'BENEDICT’S', biuret: 'BIURET', ethanol: 'ETHANOL' };
  var MOL = { starch: 'STARCH', lipid: 'LIPID', protein: 'PROTEIN', glucose: 'GLUCOSE (SUGAR)' };
  var JOBS = [['store', 'ENERGY'], ['dense', 'DENSE / WALL'], ['jobs', 'DOES JOBS'], ['fuel', 'FAST FUEL']];
  var JOBKEY = { starch: 'store', lipid: 'dense', protein: 'jobs', glucose: 'fuel' };
  var BLUE = '#2f6fd6', BRICK = '#b5432a', VIOLET = '#8a4fc4', PALEBLUE = '#7fb3e6', YBROWN = '#b07a2a', PALE = '#dfe9ea';
  function result(sample, reag, heat) {
    var m = SAMPLES[sample].mol;
    if (reag === 'iodine') return m === 'starch' ? { col: '#141a3a', txt: 'BLUE-BLACK', pos: true } : { col: YBROWN, txt: 'YELLOW-BROWN', pos: false };
    if (reag === 'benedict') {
      if (m !== 'glucose') return { col: BLUE, txt: 'BLUE', pos: false };
      return heat ? { col: BRICK, txt: 'BRICK-RED', pos: true } : { col: BLUE, txt: 'BLUE (NO HEAT)', pos: false, falseNeg: true };
    }
    if (reag === 'biuret') return m === 'protein' ? { col: VIOLET, txt: 'VIOLET', pos: true } : { col: PALEBLUE, txt: 'PALE BLUE', pos: false };
    return m === 'lipid' ? { col: '#f1f1ea', txt: 'CLOUDY WHITE EMULSION', pos: true } : { col: PALE, txt: 'CLEAR', pos: false };
  }
  var E = { mission: 'M1', sample: 'pondweed', reag: 'iodine', heat: false, tube: null, log: [], chain: 1, call: null, job: null, wrong: 0, t: 0 };
  var refs = KIACH.toyShell({ fx: 'log', onMission: function (id) { setMission(id); }, onBreak: function (on) { E.heat = !on && E.heat; E.noheat = on; sync(); refs.console(on ? 'BENEDICT’S WITHOUT HEAT: the tube stays blue even if sugar is present. A false negative.' : 'Heat available again for Benedict’s.', on ? 'bad' : 'good'); } });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'FOOD TEST BENCH: test tubes in a rack, a water bath, colour-test results and a monomer-chain hologram');
  var ctx = cv.ctx;
  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>SAMPLE</label><div class="seg wrapseg"><button type="button" data-s="pondweed">PONDWEED</button><button type="button" data-s="oil">OIL</button><button type="button" data-s="egg">EGG</button><button type="button" data-s="glucose">GLUCOSE</button><button type="button" data-s="mystery">MYSTERY</button></div></div>' +
    '<div class="ctrl-row"><label>REAGENT</label><div class="seg wrapseg"><button type="button" data-r="iodine">IODINE</button><button type="button" data-r="benedict">BENEDICT’S</button><button type="button" data-r="biuret">BIURET</button><button type="button" data-r="ethanol">ETHANOL</button></div></div>' +
    '<div class="ctrl-row"><label>WATER BATH</label><button type="button" class="btn ghost small" data-heat aria-pressed="false">HEAT: OFF</button><button type="button" class="btn teal small" data-test>RUN TEST</button></div>' +
    '<div class="ctrl-row" data-row="chain"><label>HOLOGRAM CHAIN</label><span class="stepper"><button type="button" class="btn ghost small" data-pull>PULL (HYDROLYSIS)</button><output data-o="chain">1</output><button type="button" class="btn ghost small" data-snap>SNAP (CONDENSATION)</button></span></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row" data-q></div>' +
    '<div class="ctrl-row" data-jobrow><label>ITS JOB</label><div class="seg wrapseg" data-jobs></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button><button type="button" class="btn ghost" data-clear>CLEAR RACK</button></div>';
  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  $('[data-jobs]').innerHTML = JOBS.map(function (j) { return '<button type="button" data-j="' + j[0] + '">' + j[1] + '</button>'; }).join('');
  function seg(attr, val) { c.querySelectorAll('[' + attr + ']').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute(attr) === val ? 'true' : 'false'); }); }
  c.querySelectorAll('[data-s]').forEach(function (b) { b.onclick = function () { E.sample = b.getAttribute('data-s'); sync(); }; });
  c.querySelectorAll('[data-r]').forEach(function (b) { b.onclick = function () { E.reag = b.getAttribute('data-r'); sync(); }; });
  $('[data-heat]').onclick = function () { if (E.noheat) { refs.console('Heat is off: WHAT IF IT FAILS? keeps the water bath cold.', 'bad'); return; } E.heat = !E.heat; sync(); };
  $('[data-test]').onclick = function () {
    var r = result(E.sample, E.reag, E.heat && !E.noheat);
    E.tube = { sample: E.sample, reag: E.reag, r: r };
    E.log.push(E.tube); if (E.log.length > 5) E.log.shift();
    refs.console(SAMPLES[E.sample].name + ' + ' + REAG[E.reag] + (E.reag === 'benedict' ? (E.heat && !E.noheat ? ' + HEAT' : ' (NO HEAT)') : '') + ': ' + r.txt + (r.falseNeg ? '. Benedict’s needs heat; sugar can be present and still look blue.' : '.'), r.falseNeg ? 'bad' : 'good');
    sync();
  };
  $('[data-snap]').onclick = function () { E.chain = Math.min(8, E.chain + 1); refs.console('CONDENSATION: two units joined, one water released. Chain length ' + E.chain + ' (' + (E.chain - 1) + ' water released in total).', 'good'); sync(); };
  $('[data-pull]').onclick = function () { E.chain = Math.max(1, E.chain - 1); refs.console('HYDROLYSIS: a bond split by adding water. Chain length ' + E.chain + '.', 'good'); sync(); };
  $('[data-clear]').onclick = function () { E.log = []; E.tube = null; sync(); };
  var TARGET = { M1: 'pondweed', M2: 'glucose', M3: 'egg', M4: 'mystery' };
  function renderQ() {
    var host = $('[data-q]');
    var opts = E.mission === 'M3' ? [['protein', 'PROTEIN'], ['lipid', 'LIPID'], ['both', 'BOTH']] : [['starch', 'STARCH'], ['glucose', 'GLUCOSE'], ['protein', 'PROTEIN'], ['lipid', 'LIPID']];
    host.innerHTML = '<label>' + (E.mission === 'M4' ? 'MYSTERY TUBE IS…' : 'YOUR CALL') + '</label><div class="seg wrapseg">' + opts.map(function (o) { return '<button type="button" data-ans="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>';
    host.querySelectorAll('[data-ans]').forEach(function (b) { b.onclick = function () { E.call = b.getAttribute('data-ans'); renderQ(); }; b.setAttribute('aria-pressed', E.call === b.getAttribute('data-ans') ? 'true' : 'false'); });
    c.querySelectorAll('[data-j]').forEach(function (b) { b.onclick = function () { E.job = b.getAttribute('data-j'); seg('data-j', E.job); }; });
  }
  function setMission(id) {
    E.mission = id; E.call = null; E.job = null;
    c.querySelectorAll('[data-row="chain"]').forEach(function (r) { r.hidden = !(id === 'M1' || id === 'M2'); });
    renderQ(); seg('data-j', null); sync();
  }
  function sync() {
    seg('data-s', E.sample); seg('data-r', E.reag);
    $('[data-heat]').textContent = 'HEAT: ' + (E.heat && !E.noheat ? 'ON (80 °C)' : 'OFF');
    $('[data-heat]').setAttribute('aria-pressed', E.heat && !E.noheat ? 'true' : 'false');
    $('[data-o="chain"]').textContent = E.chain;
    $('[data-read]').textContent = E.tube ? SAMPLES[E.tube.sample].name + ' + ' + REAG[E.tube.reag] + ' → ' + E.tube.r.txt : 'Pick a sample and a reagent, then RUN TEST.';
    $('[data-jobrow]').hidden = !(E.mission === 'M4' || E.mission === 'M3');
    draw();
  }
  function tested(sample, reag, needHeat) { return E.log.some(function (x) { return x.sample === sample && x.reag === reag && (!needHeat || !x.r.falseNeg); }); }
  function fail(msg) { E.wrong++; K.toyMission(C.id, E.mission, false); refs.console(msg, 'bad'); }
  function finish() {
    if (refs.passed('M1') && refs.passed('M2') && refs.passed('M3')) { var st = refs.passed('M4') ? (E.wrong === 0 ? 3 : 2) : 1; KIACH.win(st, refs, 'Food test bench complete: four kinds of brick, each with its own colour test and its own job.'); }
  }
  function lockIn() {
    var m = E.mission;
    if (!E.call) return fail('Choose your call first.');
    if (m === 'M1') {
      if (!tested('pondweed', 'iodine')) return fail('Test pondweed with iodine first.');
      if (E.call === 'starch') { refs.pass('M1'); refs.console('Correct: iodine turns starch blue-black. Pondweed stores starch.', 'good'); } else return fail('Iodine on pondweed went blue-black: starch.');
    } else if (m === 'M2') {
      if (!tested('glucose', 'benedict', true)) return fail('Test glucose with Benedict’s and heat first. Without heat it stays blue.');
      if (E.call === 'glucose') { refs.pass('M2'); refs.console('Correct: Benedict’s turns brick-red with reducing sugar after heating.', 'good'); } else return fail('Benedict’s went brick-red: reducing sugar (glucose).');
    } else if (m === 'M3') {
      if (!tested('egg', 'biuret') || !tested('oil', 'ethanol')) return fail('Test egg white with Biuret and seed oil with ethanol first.');
      if (!E.job) return fail('Pick the job of the protein or lipid too.');
      if (E.call === 'both' && (E.job === 'jobs' || E.job === 'dense')) { refs.pass('M3'); refs.console('Correct: Biuret violet = protein (folded shapes that do jobs); cloudy emulsion = lipid (dense store, walls).', 'good'); } else return fail('Call both: egg white is protein (Biuret violet), seed oil is lipid (cloudy emulsion).');
    } else if (m === 'M4') {
      if (!tested('mystery', 'biuret')) return fail('Test the mystery tube with Biuret first.');
      if (!E.job) return fail('Pick its job.');
      if (E.call === 'protein' && E.job === 'jobs') { refs.pass('M4'); refs.console('Correct: the mystery tube turns Biuret violet: protein, folded into shapes that do jobs.', 'good'); } else return fail('The mystery tube turns Biuret violet and stays negative with the other tests: protein.');
    }
    finish();
  }
  $('[data-lock]').onclick = lockIn;

  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function tube(x, y, col, label) {
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - 20, y); ctx.lineTo(x - 20, y + 150); ctx.arc(x, y + 150, 20, Math.PI, 0, true); ctx.lineTo(x + 20, y); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#cfe9ea'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 22, y); ctx.lineTo(x - 22, y + 150); ctx.arc(x, y + 150, 22, Math.PI, 0, true); ctx.lineTo(x + 22, y); ctx.stroke();
    if (label) txt(label, x, y + 200, '#93aeb6', 16, 'center');
  }
  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    /* water bath */
    ctx.fillStyle = E.heat && !E.noheat ? 'rgba(242,184,75,.25)' : 'rgba(80,170,200,.18)'; ctx.fillRect(20, 250, 600, 120);
    ctx.strokeStyle = '#93aeb6'; ctx.lineWidth = 2; ctx.strokeRect(20, 250, 600, 120);
    if (E.heat && !E.noheat) { ctx.strokeStyle = 'rgba(242,184,75,.7)'; for (var b = 0; b < 8; b++) { var bx = 50 + b * 75, yy = 350 - ((E.t * 40 + b * 17) % 80); ctx.beginPath(); ctx.arc(bx, yy, 4, 0, Math.PI * 2); ctx.stroke(); } }
    var labels = ['', '', '', '', ''];
    for (var i = 0; i < 5; i++) {
      var x = 80 + i * 120, L = E.log[i];
      tube(x, 120, L ? L.r.col : 'rgba(200,230,235,.18)', L ? SAMPLES[L.sample].name : 'EMPTY');
    }
    ctx.fillStyle = '#143743'; ctx.fillRect(0, 330, 640, 14);
    txt(E.heat && !E.noheat ? 'WATER BATH 80 °C' : 'WATER BATH COLD', 320, 366, '#eaf4f4', 16, 'center');
    /* hologram chain */
    ctx.fillStyle = 'rgba(63,224,207,.08)'; ctx.fillRect(20, 384, 600, 48);
    for (var k = 0; k < E.chain; k++) { var cx = 320 - (E.chain - 1) * 24 + k * 48; ctx.fillStyle = '#3fe0cf'; ctx.beginPath(); ctx.arc(cx, 408, 14, 0, Math.PI * 2); ctx.fill(); if (k) { ctx.strokeStyle = '#f2b84b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx - 34, 408); ctx.lineTo(cx - 14, 408); ctx.stroke(); } }
    txt('CHAIN ' + E.chain + ' · WATER RELEASED ' + (E.chain - 1), 320, 30, '#3fe0cf', 16, 'center');
    if (E.tube) txt(E.tube.r.txt, 320, 58, '#eaf4f4', 18, 'center');
  }
  (function loop() { E.t += 1 / 30; if (E.heat && !E.noheat) draw(); requestAnimationFrame(loop); })();
  window.KIA_TOY_II2 = {
    result: result,
    state: function () { return { mission: E.mission, log: E.log, chain: E.chain }; },
    solve: function (id) {
      refs.pick(id);
      function run(s, r, h) { E.sample = s; E.reag = r; E.heat = h; var rr = result(s, r, h && !E.noheat); E.tube = { sample: s, reag: r, r: rr }; E.log.push(E.tube); }
      if (id === 'M1') { run('pondweed', 'iodine', false); E.call = 'starch'; }
      if (id === 'M2') { E.noheat = false; run('glucose', 'benedict', true); E.call = 'glucose'; }
      if (id === 'M3') { run('egg', 'biuret', false); run('oil', 'ethanol', false); E.call = 'both'; E.job = 'jobs'; }
      if (id === 'M4') { run('mystery', 'biuret', false); E.call = 'protein'; E.job = 'jobs'; }
      renderQ(); sync(); seg('data-j', E.job); lockIn();
    }
  };
  window.KIA_QZ = window.KIA_QZ || {};
  window.KIA_QZ.toy = { hook: 'KIA_TOY_II2', missions: [
    { id: 'M1', answer: 'Pondweed + iodine → blue-black: starch, an energy store.' },
    { id: 'M2', answer: 'Glucose + Benedict’s + heat → brick-red: reducing sugar, fast fuel. Without heat it stays blue.' },
    { id: 'M3', answer: 'Egg white + Biuret → violet (protein); seed oil + ethanol + water → cloudy emulsion (lipid).' },
    { id: 'M4', answer: 'Mystery tube + Biuret → violet: protein, folded shapes that do jobs.' }] };
  refs.pick('M1');
})();
