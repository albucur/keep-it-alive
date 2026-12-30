/* Keep It Alive · VII.4 · BLOOD-TYPE CARD LAB (window.KIA_TOY_VII4). */
(function () {
  'use strict';
  var E = { mission: 'M1', sample: 'AB', antiA: true, antiB: true, genes: 5, didAB: false, didO: false, didBell: false, didOne: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.genes = on ? 1 : 5;
      sync();
      refs.console(on ? 'ONE-GENE HEIGHT: only 3 sharp spikes — cannot produce the continuous bell curve!' : 'Polygenic k=5 restored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Simulated ABO blood-typing card and polygenic height histogram');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>BLOOD SAMPLE</label><div class="seg"><button type="button" data-sp="A">A</button><button type="button" data-sp="B">B</button><button type="button" data-sp="AB">AB</button><button type="button" data-sp="O">O</button></div></div>' +
    '<div class="ctrl-row"><label>ANTIBODIES</label><div class="seg"><button type="button" data-aa>ANTI-A: ON</button><button type="button" data-ab>ANTI-B: ON</button></div></div>' +
    '<div class="ctrl-row"><label for="l4-k">POLYGENIC k</label><input id="l4-k" type="range" min="1" max="6" step="1"><output data-o="k"></output></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>TEST &amp; PLOT</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  c.querySelectorAll('[data-sp]').forEach(function (b) { b.onclick = function () { E.sample = b.getAttribute('data-sp'); sync(); }; });
  $('[data-aa]').onclick = function () { E.antiA = !E.antiA; sync(); };
  $('[data-ab]').onclick = function () { E.antiB = !E.antiB; sync(); };
  $('#l4-k').oninput = function () { E.genes = +this.value; refs.breakInput.checked = (E.genes === 1); sync(); };

  function clumps() {
    var cA = E.antiA && (E.sample === 'A' || E.sample === 'AB');
    var cB = E.antiB && (E.sample === 'B' || E.sample === 'AB');
    return { cA: cA, cB: cB };
  }

  $('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    var cl = clumps();
    if (E.sample === 'AB' && cl.cA && cl.cB) { E.didAB = true; refs.console('Both Anti-A and Anti-B clumped → Type AB (IᴬIᴮ codominant)!', 'good'); }
    else if (E.sample === 'O' && E.antiA && E.antiB && !cl.cA && !cl.cB) { E.didO = true; refs.console('Zero clumping in either well → Type O (ii recessive)!', 'good'); }
    else { refs.console('Sample ' + E.sample + ': Anti-A ' + (cl.cA ? 'CLUMPS' : 'smooth') + ', Anti-B ' + (cl.cB ? 'CLUMPS' : 'smooth') + '.', 'good'); }
    if (E.genes >= 5) { E.didBell = true; }
    if (E.genes === 1) { E.didOne = true; refs.console('k=1 gene gives only 3 sharp spikes — polygenic traits need multiple additive genes!', 'bad'); }
    sync();
  };

  function checkMissions() {
    if (E.didAB) refs.pass('M1');
    if (E.didO) refs.pass('M2');
    if (E.didBell) refs.pass('M3');
    if (E.didOne) refs.pass('M4');
    return (E.didAB ? 1 : 0) + (E.didO ? 1 : 0) + (E.didBell ? 1 : 0) + (E.didOne ? 1 : 0);
  }

  $('[data-lock]').onclick = function () {
    var n = checkMissions();
    var st = n === 4 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0;
    KIACH.win(st, refs, st === 3 ? 'All 4 missions cleared — ABO codominance & polygenic curves mastered.' : 'Pass M1–M3 for ★★, plus M4 BONUS for ★★★.');
  };

  function binom(n, k) { var r = 1; for (var i = 1; i <= k; i++) r = r * (n - i + 1) / i; return r; }

  function drawWell(cx, cy, label, clumped, active) {
    ctx.fillStyle = active ? '#1e0e14' : '#09202a';
    ctx.strokeStyle = clumped ? '#ff6b6b' : '#93aeb6'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, 46, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (active) {
      if (clumped) {
        var pts = [[-18,-12],[14,-16],[20,12],[-14,18],[0,-2],[-24,6],[8,22]];
        ctx.fillStyle = '#e53e3e';
        for (var i = 0; i < pts.length; i++) { ctx.beginPath(); ctx.arc(cx + pts[i][0], cy + pts[i][1], 8, 0, Math.PI * 2); ctx.fill(); }
      } else {
        ctx.fillStyle = 'rgba(229, 62, 62, 0.55)';
        ctx.beginPath(); ctx.arc(cx, cy, 38, 0, Math.PI * 2); ctx.fill();
      }
    }
    txt(label, cx, cy - 58, '#eaf4f4', 16, 'center');
    txt(active ? (clumped ? 'CLUMPED' : 'SMOOTH') : 'NO DROP', cx, cy + 70, clumped ? '#ff6b6b' : '#5be08c', 16, 'center');
  }

  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    var cl = clumps();
    txt('ABO CARD & POLYGENIC CURVE', 24, 34, '#f2b84b', 18);
    txt('TYPE ' + E.sample, 616, 34, '#3fe0cf', 18, 'right');

    // Left: ABO Typing Card
    drawWell(104, 186, 'ANTI-A', cl.cA, E.antiA);
    drawWell(226, 186, 'ANTI-B', cl.cB, E.antiB);
    txt('F₂ Pink × Pink = 1R:2P:1W', 165, 322, '#f2b84b', 16, 'center');
    txt('(Packets never blended!)', 165, 350, '#93aeb6', 16, 'center');

    // Right: Polygenic height histogram (2k + 1 bars)
    var k = E.genes, nTrials = 2 * k, bars = nTrials + 1;
    txt('POLYGENIC HEIGHT (k=' + k + ')', 468, 86, '#3fe0cf', 16, 'center');
    var maxB = binom(nTrials, k);
    var bw = Math.floor(250 / bars) - 3;
    for (var i = 0; i < bars; i++) {
      var h = Math.round((binom(nTrials, i) / maxB) * 175);
      var bx = 342 + i * (bw + 3);
      ctx.fillStyle = k >= 5 ? '#5be08c' : k === 1 ? '#ff6b6b' : '#3fe0cf';
      ctx.fillRect(bx, 300 - h, Math.max(6, bw), h);
    }
    txt((2 * k + 1) + ' discrete height steps', 468, 336, k >= 5 ? '#5be08c' : '#f2b84b', 16, 'center');
    txt(k >= 5 ? 'Smooth bell curve ✓' : (k === 1 ? '3 spikes ≠ continuous!' : 'Raise k to smooth curve'), 468, 366, k === 1 ? '#ff6b6b' : '#93aeb6', 16, 'center');
  }

  function sync() {
    c.querySelectorAll('[data-sp]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-sp') === E.sample ? 'true' : 'false'); });
    $('[data-aa]').textContent = 'ANTI-A: ' + (E.antiA ? 'ON' : 'OFF'); $('[data-aa]').setAttribute('aria-pressed', E.antiA ? 'true' : 'false');
    $('[data-ab]').textContent = 'ANTI-B: ' + (E.antiB ? 'ON' : 'OFF'); $('[data-ab]').setAttribute('aria-pressed', E.antiB ? 'true' : 'false');
    $('#l4-k').value = String(E.genes); $('[data-o="k"]').textContent = 'k = ' + E.genes;
    var cl = clumps();
    $('[data-read]').textContent = 'Type ' + E.sample + ' (' + (cl.cA ? 'A+' : 'A−') + ' ' + (cl.cB ? 'B+' : 'B−') + ') · ' + (2 * E.genes + 1) + ' steps';
    checkMissions();
    draw();
  }

  window.KIA_TOY_VII4 = { solve: function () { E.didAB = E.didO = E.didBell = E.didOne = true; E.sample = 'AB'; E.antiA = E.antiB = true; E.genes = 6; sync(); $('[data-lock]').click(); } };
  sync();
})();
