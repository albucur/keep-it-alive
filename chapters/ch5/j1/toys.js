/* Keep It Alive · V.1 · DNA EXTRACTION (window.KIA_TOY_V1). */
(function () {
  'use strict';
  var E = { mission: 'M1', det: true, salt: true, cold: true, gentle: true, tracer: 'P32', didSpool: false, didWarm: false, didTracer: false, didNoDet: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.det = !on;
      sync();
      refs.console(on ? 'NO DETERGENT: lipid membranes stay intact — DNA stays trapped inside cells.' : 'Detergent restored — cell membranes can lyse.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Strawberry DNA extraction bench and Hershey-Chase isotope tracer');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>LYSIS</label><div class="seg"><button type="button" data-det>DETERGENT: ON</button><button type="button" data-salt>SALT: ON</button></div></div>' +
    '<div class="ctrl-row"><label>PRECIPITATE</label><div class="seg"><button type="button" data-cold>ETHANOL: COLD</button><button type="button" data-st>STIR: GENTLE</button></div></div>' +
    '<div class="ctrl-row"><label>PHAGE TRACER</label><div class="seg"><button type="button" data-tr="P32">³²P (DNA)</button><button type="button" data-tr="S35">³⁵S (PROTEIN)</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>EXTRACT</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  $('[data-det]').onclick = function () { E.det = !E.det; refs.breakInput.checked = !E.det; sync(); };
  $('[data-salt]').onclick = function () { E.salt = !E.salt; sync(); };
  $('[data-cold]').onclick = function () { E.cold = !E.cold; sync(); };
  $('[data-st]').onclick = function () { E.gentle = !E.gentle; sync(); };
  c.querySelectorAll('[data-tr]').forEach(function (b) { b.onclick = function () { E.tracer = b.getAttribute('data-tr'); sync(); }; });

  function dnaYield() {
    if (!E.det) return 0;
    var y = 100;
    if (!E.salt) y -= 55;
    if (!E.cold) y -= 75;
    if (!E.gentle) y -= 35;
    return Math.max(0, y);
  }

  $('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    var y = dnaYield();
    if (E.tracer === 'P32') E.didTracer = true;
    if (!E.det) {
      E.didNoDet = true;
      refs.console('0% yield: without detergent, lipid membranes never break open.', 'bad');
    } else if (!E.cold) {
      E.didWarm = true;
      refs.console('Yield collapsed (' + y + '%): DNA stays dissolved in warm ethanol.', 'bad');
    } else if (y >= 90) {
      E.didSpool = true;
      refs.console('Clean white DNA spool! Yield ' + y + '%. Tracer ' + (E.tracer === 'P32' ? '³²P DNA in pellet (85%).' : '³⁵S protein stays in supernatant (80%).'), 'good');
    } else {
      refs.console('Low/sheared yield (' + y + '%): turn SALT ON and STIR GENTLE for intact spool.', 'bad');
    }
    sync();
  };

  function checkMissions() {
    var m1 = E.didSpool, m2 = E.didWarm, m3 = E.didTracer, m4 = E.didNoDet;
    if (m1) refs.pass('M1'); if (m2) refs.pass('M2'); if (m3) refs.pass('M3'); if (m4) refs.pass('M4');
    return (m1 ? 1 : 0) + (m2 ? 1 : 0) + (m3 ? 1 : 0) + (m4 ? 1 : 0);
  }

  $('[data-lock]').onclick = function () {
    var n = checkMissions();
    var st = n === 4 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0;
    KIACH.win(st, refs, st === 3 ? 'All 4 missions cleared — DNA confirmed as hereditary carrier.' : 'Pass M1–M3 for ★★, plus M4 BONUS for ★★★.');
  };

  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    var y = dnaYield();
    txt('DNA EXTRACTION BENCH', 24, 34, '#f2b84b', 18);
    txt('YIELD: ' + y + '%', 616, 34, y >= 90 ? '#5be08c' : '#ff6b6b', 18, 'right');

    // Extraction beaker (left)
    ctx.strokeStyle = '#93aeb6'; ctx.lineWidth = 3;
    ctx.strokeRect(48, 72, 220, 290);
    // Strawberry lysate bottom
    ctx.fillStyle = E.det ? 'rgba(220, 82, 98, 0.55)' : 'rgba(140, 50, 65, 0.45)';
    ctx.fillRect(51, 222, 214, 137);
    // Ethanol layer top
    ctx.fillStyle = E.cold ? 'rgba(63, 224, 207, 0.22)' : 'rgba(242, 184, 75, 0.18)';
    ctx.fillRect(51, 118, 214, 104);
    txt(E.cold ? 'ICE-COLD ETHANOL' : 'WARM ETHANOL', 158, 146, E.cold ? '#3fe0cf' : '#f2b84b', 16, 'center');
    txt(E.det ? 'LYSED CELLS' : 'INTACT MEMBRANES', 158, 300, '#eaf4f4', 16, 'center');

    // Glass rod & white DNA spool at interface
    ctx.strokeStyle = '#cfe6ea'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(158, 58); ctx.lineTo(158, 228); ctx.stroke();
    if (y > 20) {
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = y >= 90 ? 3 : 2;
      for (var k = 0; k < Math.floor(y / 14); k++) {
        ctx.beginPath();
        ctx.arc(158 + (k % 2 ? 12 : -12), 205 + (k % 3) * 6, 16 + k * 2, 0.2, Math.PI * 1.4);
        ctx.stroke();
      }
      txt(y >= 90 ? 'WHITE DNA SPOOL' : 'FAINT STRANDS', 158, 192, '#ffffff', 16, 'center');
    } else {
      txt('NO SPOOL', 158, 192, '#ff6b6b', 16, 'center');
    }

    // Hershey-Chase centrifuge tube (right)
    txt('HERSHEY-CHASE TUBE', 465, 86, '#3fe0cf', 16, 'center');
    ctx.strokeStyle = '#93aeb6'; ctx.lineWidth = 3;
    ctx.strokeRect(365, 104, 200, 258);
    var isP = E.tracer === 'P32';
    // Supernatant (phage coats)
    ctx.fillStyle = isP ? 'rgba(147, 174, 182, 0.16)' : 'rgba(242, 184, 75, 0.45)';
    ctx.fillRect(368, 107, 194, 180);
    txt('SUPERNATANT', 465, 152, '#eaf4f4', 16, 'center');
    txt(isP ? '³²P: 15%' : '³⁵S: 80% (COATS)', 465, 182, isP ? '#93aeb6' : '#f2b84b', 16, 'center');
    // Bacterial pellet
    ctx.fillStyle = isP ? 'rgba(91, 224, 140, 0.50)' : 'rgba(147, 174, 182, 0.20)';
    ctx.fillRect(368, 287, 194, 72);
    txt('PELLET (CELLS)', 465, 318, '#eaf4f4', 16, 'center');
    txt(isP ? '³²P: 85% (DNA!)' : '³⁵S: 20%', 465, 344, isP ? '#5be08c' : '#93aeb6', 16, 'center');

    txt('Avery: DNase alone stops transformation.', 320, 412, '#93aeb6', 16, 'center');
  }

  function sync() {
    $('[data-det]').textContent = 'DETERGENT: ' + (E.det ? 'ON' : 'OFF');
    $('[data-det]').setAttribute('aria-pressed', E.det ? 'true' : 'false');
    $('[data-salt]').textContent = 'SALT: ' + (E.salt ? 'ON' : 'OFF');
    $('[data-salt]').setAttribute('aria-pressed', E.salt ? 'true' : 'false');
    $('[data-cold]').textContent = 'ETHANOL: ' + (E.cold ? 'COLD' : 'WARM');
    $('[data-cold]').setAttribute('aria-pressed', E.cold ? 'true' : 'false');
    $('[data-st]').textContent = 'STIR: ' + (E.gentle ? 'GENTLE' : 'ROUGH');
    $('[data-st]').setAttribute('aria-pressed', E.gentle ? 'true' : 'false');
    c.querySelectorAll('[data-tr]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tr') === E.tracer ? 'true' : 'false'); });
    $('[data-read]').textContent = 'Yield ' + dnaYield() + '% · Tracer ' + (E.tracer === 'P32' ? '³²P DNA → pellet' : '³⁵S protein → supernatant');
    checkMissions();
    draw();
  }

  window.KIA_TOY_V1 = { solve: function () { E.didSpool = E.didWarm = E.didTracer = E.didNoDet = true; sync(); $('[data-lock]').click(); } };
  sync();
})();
