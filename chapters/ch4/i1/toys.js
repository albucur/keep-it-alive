/* Keep It Alive · IV.1 · LEAF SECTION MICROSCOPE (window.KIA_TOY_IV1). */
(function () {
  'use strict';
  var E = { mission: 'M1', thick: 30, wet: true, stain: true, focus: 50, layer: 'palisade', willow: false, counted: { palisade: false, spongy: false }, didClean: false, didFault: false };
  var refs = KIACH.toyShell({
    fx: 'lin',
    onMission: function (id) { E.mission = id; sync(); },
    onBreak: function (on) {
      E.wet = !on; if (on) E.thick = 110; else E.thick = 30;
      sync();
      refs.console(on ? 'THICK DRY MOUNT: layers blur and air bubbles mimic cells.' : 'Thin wet mount restored.', on ? 'bad' : 'good');
    }
  });
  var cv = KIACH.canvas(refs.stage, 640, 440, 'Leaf cross-section microscope and van Helmont willow ledger');
  var ctx = cv.ctx;
  function txt(s, x, y, col, size, align) { ctx.font = '700 ' + (size || 16) + 'px "Plex Mono", monospace'; ctx.fillStyle = col || '#eaf4f4'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }

  var c = refs.controls;
  c.innerHTML =
    '<div class="ctrl-row"><label for="i1-th">SLICE (µm)</label><input id="i1-th" type="range" min="20" max="120" step="10"><output data-o="th"></output></div>' +
    '<div class="ctrl-row"><label for="i1-fo">FOCUS</label><input id="i1-fo" type="range" min="0" max="100" step="10"><output data-o="fo"></output></div>' +
    '<div class="ctrl-row"><label>MOUNT</label><div class="seg"><button type="button" data-wet>WET: ON</button><button type="button" data-st>STAIN: ON</button></div></div>' +
    '<div class="ctrl-row"><label>COUNT LAYER</label><div class="seg"><button type="button" data-ly="palisade">PALISADE</button><button type="button" data-ly="spongy">SPONGY</button><button type="button" data-wl>WILLOW</button></div></div>' +
    '<div class="ctrl-row readout" data-read></div>' +
    '<div class="ctrl-row"><button type="button" class="btn teal" data-run>INSPECT</button><button type="button" class="btn amber" data-lock>LOCK IN</button></div>';

  var $ = function (s) { return c.querySelector(s) || document.querySelector('#toy-root ' + s); };
  $('#i1-th').oninput = function () { E.thick = +this.value; sync(); };
  $('#i1-fo').oninput = function () { E.focus = +this.value; sync(); };
  $('[data-wet]').onclick = function () { E.wet = !E.wet; refs.breakInput.checked = !E.wet; sync(); };
  $('[data-st]').onclick = function () { E.stain = !E.stain; sync(); };
  c.querySelectorAll('[data-ly]').forEach(function (b) { b.onclick = function () { E.willow = false; E.layer = b.getAttribute('data-ly'); sync(); }; });
  $('[data-wl]').onclick = function () { E.willow = !E.willow; sync(); };

  function isSharp() { return E.thick <= 40 && E.wet && E.stain && Math.abs(E.focus - 50) <= 10; }
  $('[data-run]').onclick = function () {
    KIA.toyRun(KIACH.cfg.id);
    if (E.willow) { refs.console('Willow 5-yr ledger: Tree +164 lb · Soil −2 oz (0.08%). Carbon came from air CO₂.', 'good'); sync(); return; }
    if (isSharp()) {
      E.didClean = true; E.counted[E.layer] = true;
      var cnt = E.layer === 'palisade' ? 42 : 14;
      refs.console('Sharp ' + E.layer.toUpperCase() + ' view: ' + cnt + ' chloroplasts / cell.', 'good');
    } else {
      E.didFault = true;
      refs.console(!E.wet ? 'Dry mount: dark-ringed air bubbles hide real cells.' : E.thick > 40 ? 'Slice too thick (' + E.thick + ' µm): opaque green blur.' : 'Adjust STAIN ON and FOCUS to 50% for sharp layers.', 'bad');
    }
    sync();
  };
  $('[data-lock]').onclick = function () {
    var ok = false, why = '';
    if (E.mission === 'M1') { ok = E.didClean && isSharp(); why = ok ? 'Clean stained wet mount (≤40 µm): cuticle, epidermis, palisade, spongy air spaces resolved.' : 'Set slice ≤40 µm, WET ON, STAIN ON, FOCUS 50%, then INSPECT.'; }
    else if (E.mission === 'M2') { ok = E.counted.palisade && E.counted.spongy; why = ok ? 'Palisade (42/cell) packs 3× more chloroplasts near the sunlit top than spongy mesophyll (14/cell).' : 'Inspect BOTH PALISADE and SPONGY layers on a sharp mount.'; }
    else if (E.mission === 'M3') { ok = E.willow; why = ok ? 'Van Helmont verified: soil lost 2 oz vs 164 lb tree gain — atmospheric CO₂ built the dry mass.' : 'Switch to WILLOW ledger and INSPECT.'; }
    else if (E.mission === 'M4') { ok = E.didFault; why = ok ? 'Fault logged: thick or dry sections hide cell layers behind blur or air bubbles.' : 'Run INSPECT on a thick (≥100 µm) or dry mount first.'; }
    if (ok) {
      refs.pass(E.mission); refs.console(why, 'good');
      if (refs.passed('M1')) {
        var st = refs.passed('M4') && refs.passed('M2') && refs.passed('M3') ? 3 : (refs.passed('M2') && refs.passed('M3')) ? 2 : 1;
        KIACH.win(st, refs, 'Leaf Section Microscope complete: chloroplasts crowd the sunlit palisade layer, and air CO₂ — not soil — builds the tree.');
      }
    } else { KIA.toyMission(KIACH.cfg.id, E.mission, false); refs.console(why, 'bad'); }
  };

  function sync() {
    $('#i1-th').value = E.thick; $('[data-o="th"]').textContent = E.thick + ' µm';
    $('#i1-fo').value = E.focus; $('[data-o="fo"]').textContent = E.focus + '%';
    $('[data-wet]').textContent = 'WET: ' + (E.wet ? 'ON' : 'OFF'); $('[data-wet]').setAttribute('aria-pressed', E.wet ? 'true' : 'false');
    $('[data-st]').textContent = 'STAIN: ' + (E.stain ? 'ON' : 'OFF'); $('[data-st]').setAttribute('aria-pressed', E.stain ? 'true' : 'false');
    c.querySelectorAll('[data-ly]').forEach(function (b) { b.setAttribute('aria-pressed', !E.willow && b.getAttribute('data-ly') === E.layer ? 'true' : 'false'); });
    $('[data-wl]').setAttribute('aria-pressed', E.willow ? 'true' : 'false');
    $('[data-read]').textContent = E.willow ? 'WILLOW: +164 lb · SOIL: −2 oz (0.08%)' : (isSharp() ? 'SHARP · PALISADE 42 / SPONGY 14' : 'BLURRY · FIX SLICE / MOUNT / FOCUS');
    draw();
  }
  function draw() {
    var g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#0c2630'); g.addColorStop(1, '#061820'); ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 440);
    if (E.willow) {
      txt('VAN HELMONT FIVE-YEAR WILLOW (1648)', 320, 44, '#f2b84b', 18, 'center');
      ctx.fillStyle = '#153944'; ctx.fillRect(60, 84, 240, 250); ctx.strokeStyle = '#3fe0cf'; ctx.lineWidth = 2; ctx.strokeRect(60, 84, 240, 250);
      txt('WILLOW MASS', 180, 118, '#3fe0cf', 16, 'center');
      ctx.fillStyle = '#3fe0cf'; ctx.fillRect(110, 140, 140, 160);
      txt('+164 lb', 180, 324, '#eaf4f4', 18, 'center');
      ctx.fillStyle = '#153944'; ctx.fillRect(340, 84, 240, 250); ctx.strokeStyle = '#f2b84b'; ctx.strokeRect(340, 84, 240, 250);
      txt('DRY SOIL LOSS', 460, 118, '#f2b84b', 16, 'center');
      ctx.fillStyle = '#f2b84b'; ctx.fillRect(410, 294, 100, 6);
      txt('−2 oz (0.08%)', 460, 324, '#eaf4f4', 18, 'center');
      txt('MISSING CARBON SOURCE: ATMOSPHERIC CO₂', 320, 392, '#3fe0cf', 16, 'center');
      return;
    }
    txt('LEAF CROSS-SECTION · ' + E.thick + ' µm', 320, 38, '#3fe0cf', 18, 'center');
    var sharp = isSharp();
    ctx.fillStyle = sharp ? '#0d2e28' : '#123d2a'; ctx.fillRect(50, 64, 540, 310);
    ctx.strokeStyle = sharp ? '#3fe0cf' : '#93aeb6'; ctx.lineWidth = 2; ctx.strokeRect(50, 64, 540, 310);
    if (!sharp) {
      txt(!E.wet ? 'DRY MOUNT · AIR BUBBLES' : E.thick > 40 ? 'THICK SLICE · DARK BLUR' : 'OUT OF FOCUS / UNSTAINED', 320, 210, '#f2b84b', 18, 'center');
      if (!E.wet) { for (var b = 0; b < 5; b++) { ctx.beginPath(); ctx.arc(140 + b * 90, 265, 22, 0, Math.PI * 2); ctx.strokeStyle = '#eaf4f4'; ctx.lineWidth = 4; ctx.stroke(); } }
      return;
    }
    /* Upper epidermis */
    ctx.fillStyle = '#1b4954'; ctx.fillRect(60, 74, 520, 34); txt('UPPER EPIDERMIS + CUTICLE', 74, 97, '#eaf4f4', 16);
    /* Palisade mesophyll */
    ctx.fillStyle = E.layer === 'palisade' ? '#1a5a44' : '#134234'; ctx.fillRect(60, 114, 520, 108);
    for (var i = 0; i < 10; i++) {
      ctx.strokeStyle = '#3fe0cf'; ctx.strokeRect(68 + i * 50, 122, 42, 92);
      ctx.fillStyle = '#4ef2a1';
      for (var k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(79 + i * 50 + (k % 2) * 18, 136 + Math.floor(k / 2) * 28, 5, 0, Math.PI * 2); ctx.fill(); }
    }
    txt('PALISADE (42/cell)', 74, 214, '#f2b84b', 16);
    /* Spongy mesophyll */
    ctx.fillStyle = E.layer === 'spongy' ? '#164642' : '#0f3033'; ctx.fillRect(60, 228, 520, 96);
    for (var j = 0; j < 6; j++) { ctx.beginPath(); ctx.arc(110 + j * 84, 272, 22, 0, Math.PI * 2); ctx.fillStyle = '#1c5c4a'; ctx.fill(); ctx.strokeStyle = '#3fe0cf'; ctx.stroke(); }
    txt('SPONGY + AIR SPACES (14/cell)', 74, 314, '#93aeb6', 16);
    /* Lower epidermis + stoma */
    ctx.fillStyle = '#1b4954'; ctx.fillRect(60, 330, 220, 34); ctx.fillRect(340, 330, 240, 34);
    txt('LOWER EPIDERMIS · STOMA (CO₂ IN)', 74, 353, '#eaf4f4', 16);
    txt('SUNLIGHT FROM ABOVE ↓', 320, 412, '#f2b84b', 16, 'center');
  }
  window.KIA_TOY_IV1 = { state: E, sync: sync };
  sync();
})();
