/* Keep It Alive · VI.1 · ROOT-TIP SQUASH (window.KIA_TOY_VI1). */
(function () {
  'use strict';
  var E = { mission: 'M1', stain: 5, gentle: true, field: 'meristem', didClean: false, didEdge: false, didPale: false, didBurst: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.gentle = !on;
      sync();
      refs.console(on ? 'OVER-SQUASH: cell walls burst and chromosomes scatter across the slide.' : 'Gentle thumb-press squash restored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Onion root-tip squash microscope and mitotic index tally');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label for="k1-st">STAIN (min)</label><input id="k1-st" type="range" min="1" max="8" step="1"><output data-o="st"></output></div>' +
    '<div class="ctrl-row"><label>SQUASH</label><div class="seg"><button type="button" data-sq="1">GENTLE</button><button type="button" data-sq="0">HARD</button></div></div>' +
    '<div class="ctrl-row"><label>FIELD</label><div class="seg"><button type="button" data-fl="meristem">MERISTEM</button><button type="button" data-fl="edge">OUTER EDGE</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>SCAN</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  $('#k1-st').oninput = function () { E.stain = +this.value; sync(); };
  c.querySelectorAll('[data-sq]').forEach(function (b) { b.onclick = function () { E.gentle = b.getAttribute('data-sq') === '1'; refs.breakInput.checked = !E.gentle; sync(); }; });
  c.querySelectorAll('[data-fl]').forEach(function (b) { b.onclick = function () { E.field = b.getAttribute('data-fl'); sync(); }; });

  function counts() {
    if (!E.gentle) return { status: 'BURST', p: 0, m: 0, a: 0, t: 0, inter: 0, mi: 0 };
    if (E.stain < 3) return { status: 'PALE', p: 2, m: 1, a: 0, t: 0, inter: 97, mi: 0.03 };
    if (E.field === 'edge') return { status: 'EDGE BIAS', p: 4, m: 2, a: 1, t: 1, inter: 92, mi: 0.08 };
    return { status: 'CLEAN MERISTEM', p: 13, m: 6, a: 5, t: 4, inter: 72, mi: 0.28 };
  }

  $('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    var d = counts();
    if (d.status === 'CLEAN MERISTEM') { E.didClean = true; refs.console('Clean squash! 28 dividing / 100 cells → Mitotic Index = 0.28 (28%).', 'good'); }
    else if (d.status === 'EDGE BIAS') { E.didEdge = true; refs.console('Edge bias! Outer zone has few dividing cells (MI = 0.08) — scan the meristem!', 'bad'); }
    else if (d.status === 'PALE') { E.didPale = true; refs.console('Under-stained (' + E.stain + ' min): chromosomes too faint to tally accurately.', 'bad'); }
    else { E.didBurst = true; refs.console('Over-squashed! Burst cells scatter chromatids — cannot count stages.', 'bad'); }
    sync();
  };

  function checkMissions() {
    if (E.didClean) refs.pass('M1');
    if (E.didEdge) refs.pass('M2');
    if (E.didPale) refs.pass('M3');
    if (E.didBurst) refs.pass('M4');
    return (E.didClean ? 1 : 0) + (E.didEdge ? 1 : 0) + (E.didPale ? 1 : 0) + (E.didBurst ? 1 : 0);
  }

  $('[data-lock]').onclick = function () {
    var n = checkMissions();
    var st = n === 4 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0;
    KIACH.win(st, refs, st === 3 ? 'All 4 missions cleared — root-tip squash & mitotic index mastered.' : 'Pass M1–M3 for ★★, plus M4 BONUS for ★★★.');
  };

  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    var d = counts();
    txt('ONION ROOT-TIP SQUASH', 24, 34, '#f2b84b', 18);
    txt('MI = ' + d.mi.toFixed(2), 616, 34, d.status === 'CLEAN MERISTEM' ? '#5be08c' : '#ff6b6b', 18, 'right');

    // Microscope circular field (left)
    ctx.fillStyle = '#09202a'; ctx.strokeStyle = d.status === 'CLEAN MERISTEM' ? '#3fe0cf' : '#f2b84b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(178, 232, 134, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    if (d.status === 'BURST') {
      txt('CELLS BURST', 178, 224, '#ff6b6b', 18, 'center');
      txt('REDUCE SQUASH', 178, 256, '#93aeb6', 16, 'center');
    } else {
      // Draw 4 representative cells (P, M, A, T) inside field
      var stages = [
        { x: 118, y: 175, lbl: 'P', col: E.stain < 3 ? '#3b5c66' : '#f2b84b' },
        { x: 238, y: 175, lbl: 'M', col: E.stain < 3 ? '#3b5c66' : '#3fe0cf' },
        { x: 118, y: 288, lbl: 'A', col: E.stain < 3 ? '#3b5c66' : '#5be08c' },
        { x: 238, y: 288, lbl: 'T', col: E.stain < 3 ? '#3b5c66' : '#eaf4f4' }
      ];
      for (var i = 0; i < stages.length; i++) {
        var st = stages[i];
        ctx.strokeStyle = '#4e7d8a'; ctx.lineWidth = 2;
        ctx.strokeRect(st.x - 36, st.y - 28, 72, 56);
        ctx.fillStyle = st.col;
        ctx.beginPath(); ctx.arc(st.x, st.y, 14, 0, Math.PI * 2); ctx.fill();
        txt(st.lbl, st.x, st.y + 6, '#061820', 16, 'center');
      }
    }

    // Tally table (right)
    txt('STAGE TALLY (N = 100)', 346, 102, '#3fe0cf', 16);
    txt('PROPHASE (P):    ' + d.p, 346, 146, '#f2b84b', 16);
    txt('METAPHASE (M):   ' + d.m, 346, 180, '#3fe0cf', 16);
    txt('ANAPHASE (A):    ' + d.a, 346, 214, '#5be08c', 16);
    txt('TELOPHASE (T):   ' + d.t, 346, 248, '#eaf4f4', 16);
    txt('INTERPHASE:      ' + d.inter, 346, 282, '#93aeb6', 16);
    txt('STATUS: ' + d.status, 346, 336, d.status === 'CLEAN MERISTEM' ? '#5be08c' : '#ff6b6b', 16);
    txt('MI = (P+M+A+T) / 100', 346, 376, '#93aeb6', 16);
  }

  function sync() {
    $('#k1-st').value = String(E.stain);
    $('[data-o="st"]').textContent = E.stain + ' min';
    c.querySelectorAll('[data-sq]').forEach(function (b) { b.setAttribute('aria-pressed', (b.getAttribute('data-sq') === '1') === E.gentle ? 'true' : 'false'); });
    c.querySelectorAll('[data-fl]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-fl') === E.field ? 'true' : 'false'); });
    var d = counts();
    $('[data-read]').textContent = d.status + ' · MI = ' + d.mi.toFixed(2);
    checkMissions();
    draw();
  }

  window.KIA_TOY_VI1 = { solve: function () { E.didClean = E.didEdge = E.didPale = E.didBurst = true; E.stain = 5; E.gentle = true; E.field = 'meristem'; sync(); $('[data-lock]').click(); } };
  sync();
})();
