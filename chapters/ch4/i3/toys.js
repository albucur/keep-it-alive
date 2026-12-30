/* Keep It Alive · IV.3 · STARCH TEST ON LEAVES (window.KIA_TOY_IV3). */
(function () {
  'use strict';
  var E = { mission: 'M1', destarch: 24, foil: true, co2: 'normal', ethanol: true, didClean: false, didUndestarch: false, didLimit: false, didNoEth: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) { E.ethanol = !on; sync(); refs.console(on ? 'ETHANOL SKIPPED: green chlorophyll masks iodine.' : 'Ethanol bath restored.', on ? 'bad' : 'good'); }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Leaf iodine starch test and limiting factors bench');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label for="i3-ds">DESTARCH (h)</label><input id="i3-ds" type="range" min="0" max="48" step="12"><output data-o="ds"></output></div>' +
    '<div class="ctrl-row"><label>STENCIL</label><div class="seg"><button type="button" data-fl="1">FOIL: ON</button><button type="button" data-fl="0">NO FOIL</button></div></div>' +
    '<div class="ctrl-row"><label>CO₂ SUPPLY</label><div class="seg"><button type="button" data-co="normal">NORMAL</button><button type="button" data-co="low">LOW CO₂</button></div></div>' +
    '<div class="ctrl-row"><label>ETHANOL</label><button type="button" class="btn ghost small" data-et aria-pressed="true">ETHANOL: ON</button></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>STAIN LEAF</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  $('#i3-ds').oninput = function () { E.destarch = +this.value; sync(); };
  c.querySelectorAll('[data-fl]').forEach(function (b) { b.onclick = function () { E.foil = b.getAttribute('data-fl') === '1'; sync(); }; });
  c.querySelectorAll('[data-co]').forEach(function (b) { b.onclick = function () { E.co2 = b.getAttribute('data-co'); sync(); }; });
  $('[data-et]').onclick = function () { E.ethanol = !E.ethanol; refs.breakInput.checked = !E.ethanol; sync(); };

  $('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    if (!E.ethanol) { E.didNoEth = true; refs.console('Ethanol skipped: chlorophyll still masks the iodine colour!', 'bad'); }
    else if (E.destarch < 24) { E.didUndestarch = true; refs.console('Not destarched (0–12 h): old starch turned the entire leaf blue-black even under foil!', 'bad'); }
    else if (E.co2 === 'low') { E.didLimit = true; refs.console('CO₂ limiting: bright light alone cannot fix carbon — pale amber across the leaf.', 'info'); }
    else if (E.foil) { E.didClean = true; refs.console('Clean proof: lit regions turned blue-black; foil-covered stripe stayed pale amber!', 'good'); }
    else { refs.console('No foil stencil: whole lit blade turned blue-black.', 'info'); }
    sync();
  };
  $('[data-lock]').onclick = function () {
    var ok = false, why = '';
    if (E.mission === 'M1') { ok = E.didClean && E.destarch >= 24 && E.foil && E.ethanol && E.co2 === 'normal'; why = ok ? 'Foil stencil proof verified: starch forms only where light hits destarched chloroplasts.' : 'Set DESTARCH ≥24 h, FOIL ON, NORMAL CO₂, ETHANOL ON, then STAIN LEAF.'; }
    else if (E.mission === 'M2') { ok = E.didUndestarch; why = ok ? 'Trap caught: skipping destarching leaves pre-existing starch everywhere.' : 'Set DESTARCH to 0 h (ETHANOL ON) and click STAIN LEAF.'; }
    else if (E.mission === 'M3') { ok = E.didLimit; why = ok ? 'Limiting factor confirmed: low CO₂ caps carbon fixation even under bright light.' : 'Select LOW CO₂ (DESTARCH ≥24 h, ETHANOL ON) and click STAIN LEAF.'; }
    else if (E.mission === 'M4') { ok = E.didNoEth; why = ok ? 'Fault logged: hot ethanol is required to remove green chlorophyll before iodine.' : 'Turn ETHANOL OFF and click STAIN LEAF.'; }
    if (ok) {
      refs.pass(E.mission); refs.console(why, 'good');
      if (refs.passed('M1')) {
        var st = refs.passed('M4') && refs.passed('M2') && refs.passed('M3') ? 3 : (refs.passed('M2') && refs.passed('M3')) ? 2 : 1;
        KIACH.win(st, refs, 'Starch Test complete: light + CO₂ + destarching + ethanol extraction prove patch-by-patch carbon fixation.');
      }
    } else { KIA.toyMission(KIACH.cfg.id, E.mission, false); refs.console(why, 'bad'); }
  };

  function sync() {
    $('#i3-ds').value = E.destarch; $('[data-o="ds"]').textContent = E.destarch + ' h';
    c.querySelectorAll('[data-fl]').forEach(function (b) { b.setAttribute('aria-pressed', (b.getAttribute('data-fl') === '1') === E.foil ? 'true' : 'false'); });
    c.querySelectorAll('[data-co]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-co') === E.co2 ? 'true' : 'false'); });
    $('[data-et]').textContent = 'ETHANOL: ' + (E.ethanol ? 'ON' : 'OFF'); $('[data-et]').setAttribute('aria-pressed', E.ethanol ? 'true' : 'false');
    var st = !E.ethanol ? 'MASKED GREEN' : E.destarch < 24 ? 'OLD STARCH EVERYWHERE' : E.co2 === 'low' ? 'CO₂ LIMITED (AMBER)' : E.foil ? 'BLUE-BLACK + AMBER STRIPE' : 'ALL BLUE-BLACK';
    $('[data-read]').textContent = 'RESULT: ' + st;
    draw();
  }
  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    txt('IODINE STARCH TILE', 320, 42, '#f2b84b', 18, 'center');
    ctx.fillStyle = '#dce7e8'; ctx.fillRect(90, 74, 460, 260); ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 2; ctx.strokeRect(90, 74, 460, 260);
    var leafCol = !E.ethanol ? '#1f6e3d' : (E.co2 === 'low' && E.destarch >= 24) ? '#c9933b' : '#182442';
    ctx.fillStyle = leafCol;
    ctx.beginPath(); ctx.ellipse(320, 204, 175, 86, 0, 0, Math.PI * 2); ctx.fill();
    if (E.foil && E.ethanol && E.destarch >= 24 && E.co2 === 'normal') {
      ctx.fillStyle = '#d49d42'; ctx.fillRect(280, 118, 80, 172);
      txt('FOIL STRIPE', 320, 210, '#061820', 16, 'center');
    } else if (!E.ethanol) {
      txt('CHLOROPHYLL MASKS IODINE', 320, 210, '#eaf4f4', 16, 'center');
    } else if (E.destarch < 24) {
      txt('OLD STARCH EVERYWHERE', 320, 210, '#f2b84b', 16, 'center');
    } else if (E.co2 === 'low') {
      txt('CO₂ LIMITED · NO NEW STARCH', 320, 210, '#061820', 16, 'center');
    }
    txt('DESTARCH ' + E.destarch + ' h · CO₂ ' + E.co2.toUpperCase() + ' · ETHANOL ' + (E.ethanol ? 'ON' : 'OFF'), 320, 384, '#3fe0cf', 16, 'center');
  }
  window.KIA_TOY_IV3 = { state: E, sync: sync };
  sync();
})();
