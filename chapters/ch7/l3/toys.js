/* Keep It Alive · VII.3 · PEDIGREE PUZZLES (window.KIA_TOY_VII3). */
(function () {
  'use strict';
  var E = { mission: 'M1', caseId: 1, hyp: 'rec', didC1: false, didC2: false, didC3: false, didContra: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      if (on) { E.caseId = 1; E.hyp = 'dom'; } else { E.hyp = 'rec'; }
      sync();
      refs.console(on ? 'WRONG HYPOTHESIS: Dominant contradicted on Case 1 — unaffected parents have an affected child!' : 'Hypothesis reset.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Interactive vector pedigree chart with contradiction detector');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  // 3 Pedigree cases: [1]=Autosomal Recessive, [2]=Autosomal Dominant, [3]=X-Linked Recessive
  var CASES = {
    1: { title: 'CASE 1 · SKIPPED GEN', ans: 'rec', p1: { sex: 'M', aff: false }, p2: { sex: 'F', aff: false }, kids: [{ sex: 'M', aff: false }, { sex: 'F', aff: true }, { sex: 'M', aff: false }], why: { dom: 'CONTRADICTION: Unaffected parents → affected daughter!', xlink: 'CONTRADICTION: Unaffected father cannot produce affected daughter!', rec: 'FITS! Both parents are Aa carriers → affected aa daughter.' } },
    2: { title: 'CASE 2 · EVERY GEN', ans: 'dom', p1: { sex: 'M', aff: true }, p2: { sex: 'F', aff: false }, kids: [{ sex: 'M', aff: true }, { sex: 'F', aff: true }, { sex: 'M', aff: false }], why: { dom: 'FITS! Affected father (Aa) passes A to half of sons & daughters.', xlink: 'CONTRADICTION: Affected father → affected son (impossible for X-linked)!', rec: 'UNLIKELY/MISMATCH: Appears in every generation without skipping.' } },
    3: { title: 'CASE 3 · ROYAL CLUE', ans: 'xlink', p1: { sex: 'M', aff: false }, p2: { sex: 'F', aff: false }, kids: [{ sex: 'M', aff: true }, { sex: 'F', aff: false }, { sex: 'M', aff: true }], why: { dom: 'CONTRADICTION: Unaffected parents → affected sons!', xlink: 'FITS! Carrier mother (XᴿXʳ) passes Xʳ to sons only.', rec: 'POSSIBLE BUT X-LINKED FITS MALE-ONLY PATTERN BEST (use X-LINKED REC).' } }
  };

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label>CASE</label><div class="seg"><button type="button" data-cs="1">CASE 1</button><button type="button" data-cs="2">CASE 2</button><button type="button" data-cs="3">CASE 3</button></div></div>' +
    '<div class="ctrl-row"><label>HYPOTHESIS</label><div class="seg"><button type="button" data-hy="rec">AUTO REC</button><button type="button" data-hy="dom">AUTO DOM</button><button type="button" data-hy="xlink">X-LINK REC</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>TEST PATTERN</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  c.querySelectorAll('[data-cs]').forEach(function (b) { b.onclick = function () { E.caseId = +b.getAttribute('data-cs'); sync(); }; });
  c.querySelectorAll('[data-hy]').forEach(function (b) { b.onclick = function () { E.hyp = b.getAttribute('data-hy'); sync(); }; });

  $('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    var cs = CASES[E.caseId];
    var ok = (E.hyp === cs.ans);
    if (ok) {
      if (E.caseId === 1) E.didC1 = true;
      if (E.caseId === 2) E.didC2 = true;
      if (E.caseId === 3) E.didC3 = true;
      refs.console(cs.why[E.hyp], 'good');
    } else {
      if (cs.why[E.hyp].indexOf('CONTRADICTION') >= 0) E.didContra = true;
      refs.console(cs.why[E.hyp], 'bad');
    }
    sync();
  };

  function checkMissions() {
    if (E.didC1) refs.pass('M1');
    if (E.didC2) refs.pass('M2');
    if (E.didC3) refs.pass('M3');
    if (E.didContra) refs.pass('M4');
    return (E.didC1 ? 1 : 0) + (E.didC2 ? 1 : 0) + (E.didC3 ? 1 : 0) + (E.didContra ? 1 : 0);
  }

  $('[data-lock]').onclick = function () {
    var n = checkMissions();
    var st = n === 4 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0;
    KIACH.win(st, refs, st === 3 ? 'All 4 missions cleared — pedigree detective work mastered.' : 'Pass M1–M3 for ★★, plus M4 BONUS for ★★★.');
  };

  function drawNode(x, y, sex, aff, bad) {
    ctx.fillStyle = aff ? (bad ? '#ff6b6b' : '#f2b84b') : '#081d26';
    ctx.strokeStyle = bad ? '#ff6b6b' : '#eaf4f4';
    ctx.lineWidth = bad ? 4 : 3;
    if (sex === 'M') { ctx.fillRect(x - 22, y - 22, 44, 44); ctx.strokeRect(x - 22, y - 22, 44, 44); }
    else { ctx.beginPath(); ctx.arc(x, y, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
  }

  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    var cs = CASES[E.caseId], ok = (E.hyp === cs.ans), contra = cs.why[E.hyp].indexOf('CONTRADICTION') >= 0;
    txt(cs.title, 24, 34, '#f2b84b', 18);
    txt(ok ? 'VALID ✓' : contra ? 'CONTRADICTION ✗' : 'CHECK', 616, 34, ok ? '#5be08c' : '#ff6b6b', 18, 'right');

    // Gen I parents
    txt('GEN I', 36, 134, '#93aeb6', 16);
    ctx.strokeStyle = '#93aeb6'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(232, 128); ctx.lineTo(408, 128); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(320, 128); ctx.lineTo(320, 198); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(160, 198); ctx.lineTo(480, 198); ctx.stroke();
    drawNode(210, 128, cs.p1.sex, cs.p1.aff, contra && E.caseId === 2 && E.hyp === 'xlink');
    drawNode(430, 128, cs.p2.sex, cs.p2.aff, false);

    // Gen II offspring
    txt('GEN II', 36, 268, '#93aeb6', 16);
    var xs = [160, 320, 480];
    for (var i = 0; i < 3; i++) {
      ctx.strokeStyle = '#93aeb6'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(xs[i], 198); ctx.lineTo(xs[i], 240); ctx.stroke();
      drawNode(xs[i], 262, cs.kids[i].sex, cs.kids[i].aff, contra && cs.kids[i].aff);
    }

    txt('□ Male · ○ Female · Shaded = Affected', 320, 338, '#93aeb6', 16, 'center');
    txt(ok ? 'Pattern survives every generation!' : (contra ? 'Red node contradicts hypothesis!' : 'Try another pattern.'), 320, 386, ok ? '#5be08c' : '#ff6b6b', 16, 'center');
  }

  function sync() {
    c.querySelectorAll('[data-cs]').forEach(function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-cs') === E.caseId ? 'true' : 'false'); });
    c.querySelectorAll('[data-hy]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-hy') === E.hyp ? 'true' : 'false'); });
    $('[data-read]').textContent = 'Case ' + E.caseId + ' · Testing ' + E.hyp.toUpperCase();
    checkMissions();
    draw();
  }

  window.KIA_TOY_VII3 = { solve: function () { E.didC1 = E.didC2 = E.didC3 = E.didContra = true; E.caseId = 1; E.hyp = 'rec'; sync(); $('[data-lock]').click(); } };
  sync();
})();
