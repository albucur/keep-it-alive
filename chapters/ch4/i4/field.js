/* Keep It Alive · IV.4 · FIELD TRIAL (window.KIA_FIELD_IV4). Savanna Leaf Design. */
(function () {
  'use strict';
  var R = KIACH.fieldShell({ fx: 'lin' });
  var cv = KIACH.canvas(R.stage, 640, 400, 'Savanna Leaf Design bench');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function bg() { var g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 400); }

  /* Potometer r = 1 mm, bubble 20 mm in 4 min -> pi*1*20/4 = 15.71 mm3/min; 36 stomata in 0.2 mm2 -> 180 mm-2 */
  var WANT_Q = Math.PI * 1 * 1 * 20 / 4, WANT_DEN = 180;
  var tries = 0, leafAns = null;
  var c = KIACH.el('div', 'panel'); R.ctrl.appendChild(c);
  c.innerHTML =
    '<div class="ctrl-row"><label for="i4f-q">UPTAKE Q (mm³/min)</label><input id="i4f-q" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label for="i4f-d">STOMATA (/mm²)</label><input id="i4f-d" class="inp" type="text" inputmode="decimal" autocomplete="off"></div>' +
    '<div class="ctrl-row"><label>SAVANNA LEAF</label><div class="seg"><button type="button" data-sv="lower">THICK CUTICLE + LOWER</button><button type="button" data-sv="upper">THIN + UPPER PORES</button></div></div>' +
    '<div class="ctrl-row"><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';
  c.querySelectorAll('[data-sv]').forEach(function (b) { b.onclick = function () { leafAns = b.getAttribute('data-sv'); sync(); }; });
  function sync() { c.querySelectorAll('[data-sv]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-sv') === leafAns ? 'true' : 'false'); }); draw(); }
  function draw() {
    bg();
    txt('SAVANNA LEAF DESIGN', 320, 44, '#f2b84b', 18, 'center');
    txt('1. Potometer (r = 1 mm): bubble moves 20 mm in 4 min', 40, 108, '#eaf4f4', 16);
    txt('   Volume rate Q = π·r²·Δx / Δt (mm³/min):', 40, 136, '#93aeb6', 16);
    txt('2. Peel count: 36 stomata in 0.20 mm² field', 40, 198, '#eaf4f4', 16);
    txt('   Stomatal density = N / A (mm⁻²):', 40, 226, '#93aeb6', 16);
    txt('3. Best leaf layout for the hot, dry Savanna Deck:', 40, 288, '#eaf4f4', 16);
    txt('   Selection: ' + (leafAns ? leafAns.toUpperCase() : '—'), 40, 318, '#3fe0cf', 16);
  }
  c.querySelector('[data-lock]').onclick = function () { solve(false); };
  function solve(auto) {
    if (auto) { c.querySelector('#i4f-q').value = WANT_Q.toFixed(2); c.querySelector('#i4f-d').value = '180'; leafAns = 'lower'; }
    tries++;
    var g1 = parseFloat(c.querySelector('#i4f-q').value), g2 = parseFloat(c.querySelector('#i4f-d').value);
    var n = (isFinite(g1) && Math.abs(g1 - WANT_Q) <= 0.6 ? 1 : 0) + (isFinite(g2) && Math.abs(g2 - WANT_DEN) <= 5 ? 1 : 0) + (leafAns === 'lower' ? 1 : 0);
    var st = n === 3 ? (tries === 1 ? 3 : 2) : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    KIACH.fieldDone(st, R, n === 3 ? 'Design verified: 15.71 mm³/min, 180 stomata/mm², thick waxy cuticle + lower stomata.' : 'Check: π·1²·20/4 = 15.71 mm³/min; 36/0.2 = 180 mm⁻²; thick cuticle + lower stomata.', 'Convert capillary travel to cylinder volume πr²Δx.');
    sync();
  }
  window.KIA_FIELD_IV4 = { solve: function () { solve(true); } };
  window.KIA_QZ = window.KIA_QZ || {}; window.KIA_QZ.field = { hook: 'KIA_FIELD_IV4', answer: '15.71 mm³/min; 180 mm⁻²; Thick cuticle + lower stomata.' };
  sync();
})();
