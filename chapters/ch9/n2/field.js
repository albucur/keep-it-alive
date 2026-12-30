/* Keep It Alive · IX.2 · FIELD TRIAL (window.KIA_FIELD_IX2). Clade & Sequence Check. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Cladogram synapomorphy count and speciation check');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  var tries = 0, sisAns = null, isoAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="n2f-s">DERIVED STEPS (LIMBS + AMNIOTE + MILK)</label><input id="n2f-s" class="inp" type="text" inputmode="numeric" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>DOLPHIN CLOSEST KIN</label><div class="seg"><button type="button" data-si="mam">MAMMALS</button><button type="button" data-si="shk">SHARKS</button></div></div>' +
    '<div class="ctrl-row"><label>WHAT STARTS SPECIATION</label><div class="seg"><button type="button" data-is="iso">CUT GENE FLOW</button><button type="button" data-is="look">SIMILAR LOOKS</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  c.querySelectorAll('[data-si]').forEach(function (b) { b.onclick = function () { sisAns = b.getAttribute('data-si'); sync(); }; });
  c.querySelectorAll('[data-is]').forEach(function (b) { b.onclick = function () { isoAns = b.getAttribute('data-is'); sync(); }; });
  function sync() {
    c.querySelectorAll('[data-si]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-si') === sisAns ? 'true' : 'false'); });
    c.querySelectorAll('[data-is]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-is') === isoAns ? 'true' : 'false'); });
    draw();
  }
  function draw() {
    bg();
    txt('CLADE & SPECIATION AUDIT', 320, 44, '#f2b84b', 18, 'center');
    txt('1. How many derived steps separate Shark from Dolphin?', 36, 114, '#eaf4f4', 16);
    txt('   (4 Limbs → Amniote Egg → Milk/Hair)', 36, 142, '#93aeb6', 16);
    txt('2. Dolphin’s true sister clade by DNA & traits:', 36, 204, '#eaf4f4', 16);
    txt('   Selection: ' + (sisAns === 'mam' ? 'MAMMALS' : sisAns ? 'SHARKS' : '—'), 36, 232, '#3fe0cf', 16);
    txt('3. What allows two separated populations to diverge?', 36, 290, '#eaf4f4', 16);
    txt('   Selection: ' + (isoAns === 'iso' ? 'CUT GENE FLOW' : isoAns ? 'SIMILAR LOOKS' : '—'), 36, 318, '#5be08c', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#n2f-s').value = '3'; sisAns = 'mam'; isoAns = 'iso'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#n2f-s').value);
    var n = (g1 === 3 ? 1 : 0) + (sisAns === 'mam' ? 1 : 0) + (isoAns === 'iso' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Verified: 3 derived steps, Dolphins cluster with Mammals, cutting gene flow drives speciation!' : 'Check: 3 steps, Mammals, cut gene flow.', 'Read shared derived characters, not convergent shapes.');
    sync();
  }
  window.KIA_FIELD_IX2 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_IX2', answer: '3 steps; Mammals; Cut gene flow.' };
  sync();
})();
